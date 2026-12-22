import { historicReviews } from '@/data/reviews';
import { closeMongoConnection } from '@/lib/mongodb';
import {
  getModeratedDeletedReviewIds,
  setupReviewsDatabase,
} from '@/lib/reviews/repository';
import type { ReviewDocument } from '@/lib/reviews/types';

async function seedReviews() {
  const collection = await setupReviewsDatabase();
  const deletedIds = new Set(
    await getModeratedDeletedReviewIds(historicReviews.map((review) => review.publicId))
  );
  const reviewsToSeed = historicReviews.filter((review) => !deletedIds.has(review.publicId));
  const operations = reviewsToSeed.map((review) => ({
    updateOne: {
      filter: { publicId: review.publicId },
      update: {
        $setOnInsert: {
          ...review,
          createdAt: new Date(review.createdAt),
          source: 'historic-import' as const,
        } satisfies ReviewDocument,
      },
      upsert: true,
    },
  }));

  const result = operations.length
    ? await collection.bulkWrite(operations, { ordered: true })
    : { upsertedCount: 0, matchedCount: 0 };
  const total = await collection.countDocuments();

  console.log(
    `Reviews ready: ${result.upsertedCount} inserted, ${result.matchedCount} already present, ${deletedIds.size} intentionally deleted, ${total} total.`
  );
}

seedReviews()
  .catch((error) => {
    console.error('Review seed failed:', error instanceof Error ? error.message : error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await closeMongoConnection();
  });
