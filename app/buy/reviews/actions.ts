'use server';

import { randomUUID } from 'node:crypto';
import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import {
  insertCustomerReview,
  isSubmissionRateLimited,
} from '@/lib/reviews/repository';
import { reviewProducts, type ReviewDocument } from '@/lib/reviews/types';

const reviewSchema = z.object({
  displayName: z
    .string()
    .trim()
    .min(2, 'Enter the name you want shown with your review.')
    .max(80, 'Keep your display name under 80 characters.'),
  location: z
    .string()
    .trim()
    .min(2, 'Enter your town or city.')
    .max(80, 'Keep your location under 80 characters.'),
  product: z.enum(reviewProducts, {
    errorMap: () => ({ message: 'Choose the product you ordered.' }),
  }),
  rating: z.coerce
    .number()
    .int()
    .min(1, 'Choose an overall rating.')
    .max(5, 'Choose an overall rating.'),
  deliveryRating: z.coerce
    .number()
    .int()
    .min(1, 'Choose a delivery rating.')
    .max(5, 'Choose a delivery rating.'),
  title: z
    .string()
    .trim()
    .min(3, 'Add a short title of at least 3 characters.')
    .max(100, 'Keep the title under 100 characters.'),
  body: z
    .string()
    .trim()
    .min(20, 'Tell us a little more — use at least 20 characters.')
    .max(1500, 'Keep the review under 1,500 characters.'),
  wouldRecommend: z.enum(['yes', 'no'], {
    errorMap: () => ({ message: 'Choose whether you would recommend ApexWhips.' }),
  }),
  experienceTruth: z.literal('on', {
    errorMap: () => ({ message: 'Confirm that this is your own genuine experience.' }),
  }),
  publicationConsent: z.literal('on', {
    errorMap: () => ({ message: 'Confirm that you understand the publication policy.' }),
  }),
});

export interface ReviewFormState {
  status: 'idle' | 'success' | 'error';
  message: string;
  fieldErrors?: Record<string, string[]>;
  submissionId?: string;
}

function formValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

export async function submitReview(
  _previousState: ReviewFormState,
  formData: FormData
): Promise<ReviewFormState> {
  // Bots commonly fill this visually hidden field. Return a neutral response
  // without adding their content to the permanent reviews collection.
  if (formValue(formData, 'website')) {
    return {
      status: 'success',
      message: 'Thank you. Your review has been received.',
    };
  }

  const parsed = reviewSchema.safeParse({
    displayName: formValue(formData, 'displayName'),
    location: formValue(formData, 'location'),
    product: formValue(formData, 'product'),
    rating: formValue(formData, 'rating'),
    deliveryRating: formValue(formData, 'deliveryRating'),
    title: formValue(formData, 'title'),
    body: formValue(formData, 'body'),
    wouldRecommend: formValue(formData, 'wouldRecommend'),
    experienceTruth: formValue(formData, 'experienceTruth'),
    publicationConsent: formValue(formData, 'publicationConsent'),
  });

  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Check the highlighted fields and try again.',
      fieldErrors: parsed.error.flatten().fieldErrors,
    };
  }

  try {
    const requestHeaders = await headers();
    const forwardedFor = requestHeaders.get('x-forwarded-for');
    const ipAddress =
      forwardedFor?.split(',')[0]?.trim() ||
      requestHeaders.get('x-real-ip') ||
      'unknown';

    if (await isSubmissionRateLimited(ipAddress)) {
      return {
        status: 'error',
        message: 'Too many reviews were submitted from this connection. Please try again later.',
      };
    }

    const submissionId = `review_${Date.now()}_${randomUUID().slice(0, 8)}`;
    const review: ReviewDocument = {
      publicId: submissionId,
      displayName: parsed.data.displayName,
      location: parsed.data.location,
      product: parsed.data.product,
      orderType: 'Local delivery',
      rating: parsed.data.rating,
      deliveryRating: parsed.data.deliveryRating,
      title: parsed.data.title,
      body: parsed.data.body,
      wouldRecommend: parsed.data.wouldRecommend === 'yes',
      createdAt: new Date(),
      integrity: 'customer-submitted',
      schemaVersion: 1,
      source: 'website',
    };

    await insertCustomerReview(review);
    revalidatePath('/buy/reviews');

    return {
      status: 'success',
      message: 'Thank you — your review is now part of the public customer record.',
      submissionId,
    };
  } catch (error) {
    console.error('Review submission failed', error);
    return {
      status: 'error',
      message: 'We could not save your review right now. Please try again in a moment.',
    };
  }
}
