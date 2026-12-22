import 'server-only';
import { createHash, createHmac, timingSafeEqual } from 'node:crypto';
import { cookies } from 'next/headers';

const ADMIN_COOKIE = 'apexwhips_review_admin';
const SESSION_DURATION_SECONDS = 8 * 60 * 60;

function getAdminPassword() {
  const password = process.env.REVIEWS_ADMIN_PASSWORD;

  if (!password || password.length < 12) {
    throw new Error('REVIEWS_ADMIN_PASSWORD must be set to at least 12 characters');
  }

  return password;
}

function digest(value: string) {
  return createHash('sha256').update(value).digest();
}

function sessionSignature(expiresAt: string) {
  const key = createHash('sha256')
    .update(`apexwhips-review-admin:${getAdminPassword()}`)
    .digest();
  return createHmac('sha256', key).update(expiresAt).digest('base64url');
}

export function isReviewAdminConfigured() {
  try {
    getAdminPassword();
    return true;
  } catch {
    return false;
  }
}

export function verifyReviewAdminPassword(candidate: string) {
  const expected = digest(getAdminPassword());
  const received = digest(candidate);
  return timingSafeEqual(expected, received);
}

export async function createReviewAdminSession() {
  const expiresAt = Math.floor(Date.now() / 1000) + SESSION_DURATION_SECONDS;
  const expiry = String(expiresAt);
  const cookieStore = await cookies();

  cookieStore.set(ADMIN_COOKIE, `${expiry}.${sessionSignature(expiry)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/buy/reviews',
    maxAge: SESSION_DURATION_SECONDS,
  });
}

export async function destroyReviewAdminSession() {
  const cookieStore = await cookies();
  cookieStore.set(ADMIN_COOKIE, '', {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/buy/reviews',
    maxAge: 0,
  });
}

export async function isReviewAdminAuthenticated() {
  if (!isReviewAdminConfigured()) return false;

  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE)?.value;
  if (!token) return false;

  const [expiry, signature, ...extra] = token.split('.');
  if (!expiry || !signature || extra.length) return false;

  const expiresAt = Number.parseInt(expiry, 10);
  if (!Number.isFinite(expiresAt) || expiresAt <= Math.floor(Date.now() / 1000)) {
    return false;
  }

  const expected = Buffer.from(sessionSignature(expiry));
  const received = Buffer.from(signature);
  return expected.length === received.length && timingSafeEqual(expected, received);
}
