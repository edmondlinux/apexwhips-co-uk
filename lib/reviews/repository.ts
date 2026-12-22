import { createHash, createHmac } from 'node:crypto';
import { cache } from 'react';
import { getMongoClientPromise, getMongoDatabase } from '@/lib/mongodb';
import type {
  ModerationReason,
  PublicReview,
  ReviewDocument,
  ReviewsPageData,
  ReviewStats,
} from '@/lib/reviews/types';

const REVIEWS_COLLECTION = 'reviews';
const SUBMISSION_LIMITS_COLLECTION = 'review_submission_limits';
const ADMIN_LOGIN_LIMITS_COLLECTION = 'review_admin_login_limits';
const MODERATION_EVENTS_COLLECTION = 'review_moderation_events';

export const reviewCollectionValidator = {
  $jsonSchema: {
    bsonType: 'object',
    required: [
      'publicId',
      'displayName',
      'location',
      'product',
      'orderType',
      'rating',
      'deliveryRating',
      'title',
      'body',
      'wouldRecommend',
      'createdAt',
      'integrity',
      'schemaVersion',
      'source',
    ],
    properties: {
      publicId: { bsonType: 'string', pattern: '^review_[A-Za-z0-9_-]+$' },
      displayName: { bsonType: 'string', minLength: 2, maxLength: 80 },
      location: { bsonType: 'string', minLength: 2, maxLength: 80 },
      product: { enum: ['SmartWhip', 'FastGas', 'Cream Deluxe'] },
      orderType: { enum: ['Local delivery'] },
      rating: { bsonType: 'int', minimum: 1, maximum: 5 },
      deliveryRating: { bsonType: 'int', minimum: 1, maximum: 5 },
      title: { bsonType: 'string', minLength: 3, maxLength: 100 },
      body: { bsonType: 'string', minLength: 20, maxLength: 1500 },
      wouldRecommend: { bsonType: 'bool' },
      createdAt: { bsonType: 'date' },
      integrity: { enum: ['verified', 'customer-submitted'] },
      schemaVersion: { enum: [1] },
      source: { enum: ['historic-import', 'website'] },
      adminReply: {
        bsonType: 'object',
        required: ['body', 'repliedAt'],
        additionalProperties: false,
        properties: {
          body: { bsonType: 'string', minLength: 2, maxLength: 1200 },
          repliedAt: { bsonType: 'date' },
        },
      },
    },
  },
};

export async function setupReviewsDatabase() {
  const database = await getMongoDatabase();
  const exists = await database
    .listCollections({ name: REVIEWS_COLLECTION }, { nameOnly: true })
    .hasNext();

  if (exists) {
    await database.command({
      collMod: REVIEWS_COLLECTION,
      validator: reviewCollectionValidator,
      validationLevel: 'strict',
      validationAction: 'error',
    });
  } else {
    await database.createCollection(REVIEWS_COLLECTION, {
      validator: reviewCollectionValidator,
      validationLevel: 'strict',
      validationAction: 'error',
    });
  }

  const reviews = database.collection<ReviewDocument>(REVIEWS_COLLECTION);
  await Promise.all([
    reviews.createIndex({ publicId: 1 }, { unique: true, name: 'unique_public_id' }),
    reviews.createIndex({ createdAt: -1 }, { name: 'newest_reviews' }),
    reviews.createIndex({ product: 1, rating: -1 }, { name: 'product_rating' }),
    database
      .collection(SUBMISSION_LIMITS_COLLECTION)
      .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0, name: 'expire_submission_limits' }),
    database
      .collection(ADMIN_LOGIN_LIMITS_COLLECTION)
      .createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0, name: 'expire_admin_login_limits' }),
    database
      .collection(MODERATION_EVENTS_COLLECTION)
      .createIndex({ occurredAt: -1 }, { name: 'newest_moderation_events' }),
    database
      .collection(MODERATION_EVENTS_COLLECTION)
      .createIndex({ publicId: 1, occurredAt: -1 }, { name: 'review_moderation_history' }),
  ]);

  return reviews;
}

function toPublicReview(review: ReviewDocument): PublicReview {
  return {
    publicId: review.publicId,
    displayName: review.displayName,
    location: review.location,
    product: review.product,
    orderType: review.orderType,
    rating: review.rating,
    deliveryRating: review.deliveryRating,
    title: review.title,
    body: review.body,
    wouldRecommend: review.wouldRecommend,
    createdAt: review.createdAt.toISOString(),
    integrity: review.integrity,
    schemaVersion: review.schemaVersion,
    adminReply: review.adminReply
      ? {
          body: review.adminReply.body,
          repliedAt: review.adminReply.repliedAt.toISOString(),
        }
      : undefined,
  };
}

interface StatsAggregation {
  summary: Array<{
    total: number;
    averageRating: number;
    averageDeliveryRating: number;
    recommendationCount: number;
  }>;
  distribution: Array<{ _id: 1 | 2 | 3 | 4 | 5; count: number }>;
}

export async function getReviewsPage(
  requestedPage: number,
  pageSize = 9
): Promise<ReviewsPageData> {
  const database = await getMongoDatabase();
  const reviews = database.collection<ReviewDocument>(REVIEWS_COLLECTION);

  const [aggregate] = await reviews
    .aggregate<StatsAggregation>([
      {
        $facet: {
          summary: [
            {
              $group: {
                _id: null,
                total: { $sum: 1 },
                averageRating: { $avg: '$rating' },
                averageDeliveryRating: { $avg: '$deliveryRating' },
                recommendationCount: {
                  $sum: { $cond: ['$wouldRecommend', 1, 0] },
                },
              },
            },
          ],
          distribution: [
            { $group: { _id: '$rating', count: { $sum: 1 } } },
            { $sort: { _id: -1 } },
          ],
        },
      },
    ])
    .toArray();

  const summary = aggregate?.summary[0];
  const total = summary?.total ?? 0;
  const totalPages = Math.max(1, Math.ceil(total / pageSize));
  const currentPage = Math.min(Math.max(1, requestedPage), totalPages);
  const documents = await reviews
    .find({}, { projection: { _id: 0, source: 0 } })
    .sort({ createdAt: -1, publicId: 1 })
    .skip((currentPage - 1) * pageSize)
    .limit(pageSize)
    .toArray();

  const distribution: ReviewStats['distribution'] = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  for (const item of aggregate?.distribution ?? []) {
    distribution[item._id] = item.count;
  }

  return {
    reviews: documents.map(toPublicReview),
    stats: {
      total,
      averageRating: Number((summary?.averageRating ?? 0).toFixed(1)),
      averageDeliveryRating: Number((summary?.averageDeliveryRating ?? 0).toFixed(1)),
      recommendationRate: total
        ? Math.round(((summary?.recommendationCount ?? 0) / total) * 100)
        : 0,
      distribution,
    },
    currentPage,
    totalPages,
  };
}

/** Sitewide rating summary used for Product structured data — never fabricate these numbers per-page. */
export const getReviewStatsSummary = cache(async function getReviewStatsSummary(): Promise<
  Pick<ReviewStats, 'total' | 'averageRating'>
> {
  const database = await getMongoDatabase();
  const reviews = database.collection<ReviewDocument>(REVIEWS_COLLECTION);

  const [summary] = await reviews
    .aggregate<{ total: number; averageRating: number }>([
      {
        $group: {
          _id: null,
          total: { $sum: 1 },
          averageRating: { $avg: '$rating' },
        },
      },
    ])
    .toArray();

  return {
    total: summary?.total ?? 0,
    averageRating: Number((summary?.averageRating ?? 0).toFixed(1)),
  };
});

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/** Real customer reviews whose self-reported location matches this town — never a substitute for fabricated content. */
export const getReviewsNearLocation = cache(async function getReviewsNearLocation(
  cityName: string,
  limit = 3
): Promise<PublicReview[]> {
  const database = await getMongoDatabase();
  const documents = await database
    .collection<ReviewDocument>(REVIEWS_COLLECTION)
    .find(
      { location: { $regex: `\\b${escapeRegExp(cityName)}\\b`, $options: 'i' } },
      { projection: { _id: 0, source: 0 } }
    )
    .sort({ createdAt: -1 })
    .limit(limit)
    .toArray();

  return documents.map(toPublicReview);
});

export async function insertCustomerReview(review: ReviewDocument) {
  const database = await getMongoDatabase();
  await database.collection<ReviewDocument>(REVIEWS_COLLECTION).insertOne(review);
}

export async function saveReviewAdminReply(publicId: string, body: string) {
  const database = await getMongoDatabase();
  const result = await database.collection<ReviewDocument>(REVIEWS_COLLECTION).updateOne(
    { publicId },
    {
      $set: {
        adminReply: {
          body,
          repliedAt: new Date(),
        },
      },
    }
  );

  return result.matchedCount === 1;
}

interface ModerationEventDocument {
  action: 'deleted';
  publicId: string;
  reason: ModerationReason;
  occurredAt: Date;
  contentHash: string;
}

export async function deleteReviewForModeration(
  publicId: string,
  reason: ModerationReason
) {
  const client = await getMongoClientPromise();
  const database = await getMongoDatabase();
  const session = client.startSession();
  let deleted = false;

  try {
    await session.withTransaction(async () => {
      const review = await database
        .collection<ReviewDocument>(REVIEWS_COLLECTION)
        .findOneAndDelete({ publicId }, { session });

      if (!review) return;

      const contentHash = createHash('sha256')
        .update(
          JSON.stringify({
            publicId: review.publicId,
            displayName: review.displayName,
            title: review.title,
            body: review.body,
            createdAt: review.createdAt,
          })
        )
        .digest('hex');

      await database.collection<ModerationEventDocument>(MODERATION_EVENTS_COLLECTION).insertOne(
        {
          action: 'deleted',
          publicId,
          reason,
          occurredAt: new Date(),
          contentHash,
        },
        { session }
      );
      deleted = true;
    });
  } finally {
    await session.endSession();
  }

  return deleted;
}

export async function getModeratedDeletedReviewIds(publicIds: string[]) {
  if (!publicIds.length) return [];

  const database = await getMongoDatabase();
  return database.collection<ModerationEventDocument>(MODERATION_EVENTS_COLLECTION).distinct(
    'publicId',
    {
      action: 'deleted',
      publicId: { $in: publicIds },
    }
  );
}

interface SubmissionLimitDocument {
  _id: string;
  count: number;
  expiresAt: Date;
}

function rateLimitKey(ipAddress: string, purpose: string, windowStart: Date) {
  const secret =
    process.env.AUTH_SECRET ||
    process.env.REVIEWS_ADMIN_PASSWORD ||
    process.env.MONGODB_PASSWORD ||
    'apexwhips-rate-limit';
  const ipHash = createHmac('sha256', secret)
    .update(`${purpose}:${ipAddress}`)
    .digest('hex');
  return `${ipHash}:${windowStart.toISOString()}`;
}

export async function isSubmissionRateLimited(ipAddress: string) {
  const database = await getMongoDatabase();
  const now = new Date();
  const windowStart = new Date(now);
  windowStart.setMinutes(0, 0, 0);

  const key = rateLimitKey(ipAddress, 'review-submission', windowStart);
  const expiresAt = new Date(windowStart.getTime() + 2 * 60 * 60 * 1000);
  const result = await database
    .collection<SubmissionLimitDocument>(SUBMISSION_LIMITS_COLLECTION)
    .findOneAndUpdate(
      { _id: key },
      {
        $inc: { count: 1 },
        $setOnInsert: { expiresAt },
      },
      { upsert: true, returnDocument: 'after' }
    );

  return (result?.count ?? 1) > 3;
}

export async function isAdminLoginRateLimited(ipAddress: string) {
  const database = await getMongoDatabase();
  const now = new Date();
  const windowStart = new Date(now);
  windowStart.setMinutes(0, 0, 0);
  const key = rateLimitKey(ipAddress, 'review-admin-login', windowStart);
  const collection = database.collection<SubmissionLimitDocument>(ADMIN_LOGIN_LIMITS_COLLECTION);
  const current = await collection.findOne({ _id: key });
  return (current?.count ?? 0) >= 8;
}

export async function recordFailedAdminLogin(ipAddress: string) {
  const database = await getMongoDatabase();
  const now = new Date();
  const windowStart = new Date(now);
  windowStart.setMinutes(0, 0, 0);
  const key = rateLimitKey(ipAddress, 'review-admin-login', windowStart);
  const expiresAt = new Date(windowStart.getTime() + 2 * 60 * 60 * 1000);

  await database.collection<SubmissionLimitDocument>(ADMIN_LOGIN_LIMITS_COLLECTION).updateOne(
    { _id: key },
    {
      $inc: { count: 1 },
      $setOnInsert: { expiresAt },
    },
    { upsert: true }
  );
}
