export const reviewProducts = ['SmartWhip', 'FastGas', 'Cream Deluxe'] as const;

export type ReviewProduct = (typeof reviewProducts)[number];
export type ReviewIntegrity = 'verified' | 'customer-submitted';
export const moderationReasons = [
  'offensive-or-abusive',
  'personal-information',
  'spam-or-fraudulent',
  'unlawful-or-unsafe',
  'not-a-customer-review',
] as const;
export type ModerationReason = (typeof moderationReasons)[number];

export interface AdminReplyDocument {
  body: string;
  repliedAt: Date;
}

export interface PublicAdminReply {
  body: string;
  repliedAt: string;
}

export interface ReviewDocument {
  publicId: string;
  displayName: string;
  location: string;
  product: ReviewProduct;
  orderType: 'Local delivery';
  rating: number;
  deliveryRating: number;
  title: string;
  body: string;
  wouldRecommend: boolean;
  createdAt: Date;
  integrity: ReviewIntegrity;
  schemaVersion: 1;
  source: 'historic-import' | 'website';
  adminReply?: AdminReplyDocument;
}

export interface PublicReview
  extends Omit<ReviewDocument, 'createdAt' | 'source' | 'adminReply'> {
  createdAt: string;
  adminReply?: PublicAdminReply;
}

export interface ReviewStats {
  total: number;
  averageRating: number;
  averageDeliveryRating: number;
  recommendationRate: number;
  distribution: Record<1 | 2 | 3 | 4 | 5, number>;
}

export interface ReviewsPageData {
  reviews: PublicReview[];
  stats: ReviewStats;
  currentPage: number;
  totalPages: number;
}
