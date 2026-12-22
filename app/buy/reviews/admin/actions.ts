'use server';

import { headers } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import { z } from 'zod';
import {
  createReviewAdminSession,
  destroyReviewAdminSession,
  isReviewAdminAuthenticated,
  isReviewAdminConfigured,
  verifyReviewAdminPassword,
} from '@/lib/reviews/admin-auth';
import {
  deleteReviewForModeration,
  isAdminLoginRateLimited,
  recordFailedAdminLogin,
  saveReviewAdminReply,
} from '@/lib/reviews/repository';
import { moderationReasons } from '@/lib/reviews/types';

export interface AdminActionState {
  status: 'idle' | 'success' | 'error';
  message: string;
}

function stringValue(formData: FormData, key: string) {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

async function requestIpAddress() {
  const requestHeaders = await headers();
  return (
    requestHeaders.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    requestHeaders.get('x-real-ip') ||
    'unknown'
  );
}

export async function loginReviewAdmin(
  _previousState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  if (!isReviewAdminConfigured()) {
    return {
      status: 'error',
      message: 'Review administration is not configured. Set REVIEWS_ADMIN_PASSWORD and restart the app.',
    };
  }

  const password = stringValue(formData, 'password');
  if (!password) {
    return { status: 'error', message: 'Enter the administrator password.' };
  }

  try {
    const ipAddress = await requestIpAddress();
    if (await isAdminLoginRateLimited(ipAddress)) {
      return {
        status: 'error',
        message: 'Too many unsuccessful sign-in attempts. Try again later.',
      };
    }

    if (!verifyReviewAdminPassword(password)) {
      await recordFailedAdminLogin(ipAddress);
      return { status: 'error', message: 'The administrator password is incorrect.' };
    }

    await createReviewAdminSession();
  } catch (error) {
    console.error('Review admin sign-in failed', error);
    return {
      status: 'error',
      message: 'Sign-in is temporarily unavailable. Check the database connection and try again.',
    };
  }

  redirect('/buy/reviews/admin');
}

export async function logoutReviewAdmin() {
  await destroyReviewAdminSession();
  redirect('/buy/reviews/admin');
}

const replySchema = z.object({
  publicId: z.string().regex(/^review_[A-Za-z0-9_-]+$/),
  body: z
    .string()
    .trim()
    .min(2, 'Write at least 2 characters before publishing the reply.')
    .max(1200, 'Keep the reply under 1,200 characters.'),
});

export async function replyToReview(
  _previousState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  if (!(await isReviewAdminAuthenticated())) {
    return { status: 'error', message: 'Your admin session expired. Sign in again.' };
  }

  const parsed = replySchema.safeParse({
    publicId: stringValue(formData, 'publicId'),
    body: stringValue(formData, 'body'),
  });
  if (!parsed.success) {
    return { status: 'error', message: parsed.error.issues[0]?.message || 'Check the reply.' };
  }

  try {
    const saved = await saveReviewAdminReply(parsed.data.publicId, parsed.data.body);
    if (!saved) {
      return { status: 'error', message: 'That review no longer exists.' };
    }
    revalidatePath('/buy/reviews');
    revalidatePath('/buy/reviews/admin');
    return { status: 'success', message: 'The public reply has been saved.' };
  } catch (error) {
    console.error('Review admin reply failed', error);
    return { status: 'error', message: 'The reply could not be saved. Try again.' };
  }
}

const deleteSchema = z.object({
  publicId: z.string().regex(/^review_[A-Za-z0-9_-]+$/),
  reason: z.enum(moderationReasons),
  confirmation: z.literal('DELETE'),
});

export async function deleteReview(
  _previousState: AdminActionState,
  formData: FormData
): Promise<AdminActionState> {
  if (!(await isReviewAdminAuthenticated())) {
    return { status: 'error', message: 'Your admin session expired. Sign in again.' };
  }

  const parsed = deleteSchema.safeParse({
    publicId: stringValue(formData, 'publicId'),
    reason: stringValue(formData, 'reason'),
    confirmation: stringValue(formData, 'confirmation'),
  });
  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Choose a reason and type DELETE exactly to confirm permanent removal.',
    };
  }

  try {
    const deleted = await deleteReviewForModeration(parsed.data.publicId, parsed.data.reason);
    if (!deleted) {
      return { status: 'error', message: 'That review was already removed or no longer exists.' };
    }
    revalidatePath('/buy/reviews');
    revalidatePath('/buy/reviews/admin');
    return { status: 'success', message: 'The review was permanently removed and logged.' };
  } catch (error) {
    console.error('Review deletion failed', error);
    return { status: 'error', message: 'The review could not be removed. Try again.' };
  }
}
