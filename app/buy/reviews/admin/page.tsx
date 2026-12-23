import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, BadgeCheck, LogOut, MapPin, ShieldCheck, Star, Truck } from 'lucide-react';
import { AdminLoginForm } from '@/components/reviews/AdminLoginForm';
import { AdminReviewControls } from '@/components/reviews/AdminReviewControls';
import {
  isReviewAdminAuthenticated,
  isReviewAdminConfigured,
} from '@/lib/reviews/admin-auth';
import { getReviewsPage } from '@/lib/reviews/repository';
import type { PublicReview } from '@/lib/reviews/types';
import { logoutReviewAdmin } from './actions';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Review Administration',
  robots: { index: false, follow: false },
};

function pageHref(page: number) {
  return page === 1 ? '/buy/reviews/admin' : `/buy/reviews/admin?page=${page}`;
}

function Stars({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={`h-4 w-4 ${
            star <= rating ? 'fill-orange-500 text-foreground' : 'fill-gray-100 text-foreground'
          }`}
        />
      ))}
    </div>
  );
}

function AdminReviewCard({ review }: { review: PublicReview }) {
  const date = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(review.createdAt));

  return (
    <article className="rounded-[1.5rem] border border-border bg-card p-5 shadow-sm sm:p-7">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <Stars rating={review.rating} />
          <h2 className="mt-3 text-xl font-semibold tracking-tight text-foreground">{review.title}</h2>
        </div>
        <time dateTime={review.createdAt} className="text-xs font-bold text-muted-foreground">{date}</time>
      </div>
      <p className="mt-4 whitespace-pre-line text-sm font-medium leading-7 text-foreground">“{review.body}”</p>
      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-bold text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <BadgeCheck aria-hidden="true" className="h-4 w-4 text-success" />
          {review.displayName} · {review.integrity === 'verified' ? 'Verified customer' : 'Customer submitted'}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin aria-hidden="true" className="h-4 w-4" /> {review.location}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <Truck aria-hidden="true" className="h-4 w-4" /> Delivery {review.deliveryRating}/5
        </span>
        <span>{review.product}</span>
      </div>
      <AdminReviewControls review={review} />
    </article>
  );
}

interface AdminReviewsPageProps {
  searchParams: Promise<{ page?: string | string[] }>;
}

export default async function AdminReviewsPage({ searchParams }: AdminReviewsPageProps) {
  const configured = isReviewAdminConfigured();
  const authenticated = configured && (await isReviewAdminAuthenticated());

  if (!authenticated) {
    return (
      <div className="min-h-dvh bg-card px-4 py-12 sm:px-6 sm:py-20">
        <div className="mx-auto max-w-md">
          <Link
            href="/buy/reviews"
            className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25"
          >
            <ArrowLeft aria-hidden="true" className="h-4 w-4" /> Public reviews
          </Link>
          <section className="mt-6 rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8">
            <div className="inline-flex h-12 w-12 items-center justify-center rounded-md bg-primary/15 text-foreground">
              <ShieldCheck aria-hidden="true" className="h-6 w-6" />
            </div>
            <h1 className="mt-5 text-3xl font-semibold uppercase tracking-tight text-foreground">
              Review administration
            </h1>
            <p className="mt-3 text-sm font-medium leading-6 text-muted-foreground">
              Sign in to publish company replies or remove reviews that violate the moderation policy.
            </p>
            <div className="mt-7">
              <AdminLoginForm configured={configured} />
            </div>
          </section>
        </div>
      </div>
    );
  }

  const params = await searchParams;
  const rawPage = Array.isArray(params.page) ? params.page[0] : params.page;
  const parsedPage = Number.parseInt(rawPage || '1', 10);
  const requestedPage = Number.isFinite(parsedPage) ? parsedPage : 1;
  const data = await getReviewsPage(requestedPage, 12);

  return (
    <div className="min-h-dvh bg-card px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <header className="rounded-lg bg-muted p-6 text-foreground sm:p-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-start">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-foreground">Private workspace</p>
              <h1 className="mt-2 text-3xl font-semibold uppercase tracking-tight sm:text-4xl">Review administration</h1>
              <p className="mt-3 max-w-2xl text-sm font-medium leading-6 text-muted-foreground">
                Reply publicly or remove policy-violating content. Customer wording is never edited.
              </p>
            </div>
            <form action={logoutReviewAdmin}>
              <button
                type="submit"
                className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 text-xs font-semibold uppercase tracking-widest text-foreground transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20 sm:w-auto"
              >
                <LogOut aria-hidden="true" className="h-4 w-4" /> Sign out
              </button>
            </form>
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-5 text-sm font-bold text-muted-foreground">
            <span>{data.stats.total} published {data.stats.total === 1 ? 'review' : 'reviews'}</span>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href="/buy/reviews/admin/shipments"
                className="inline-flex min-h-11 items-center gap-1.5 text-foreground underline underline-offset-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30"
              >
                <Truck aria-hidden="true" className="h-4 w-4" /> Shipment administration
              </Link>
              <Link href="/buy/reviews" className="inline-flex min-h-11 items-center text-foreground underline underline-offset-4 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30">
                View public page
              </Link>
            </div>
          </div>
        </header>

        <section className="mt-8 space-y-6" aria-label="Published reviews">
          {data.reviews.length ? (
            data.reviews.map((review) => <AdminReviewCard key={review.publicId} review={review} />)
          ) : (
            <div className="rounded-md border border-border bg-card p-8 text-center font-bold text-muted-foreground">No published reviews.</div>
          )}
        </section>

        {data.totalPages > 1 && (
          <nav aria-label="Admin review pages" className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {Array.from({ length: data.totalPages }, (_, index) => index + 1).map((page) => (
              <Link
                key={page}
                href={pageHref(page)}
                aria-current={page === data.currentPage ? 'page' : undefined}
                aria-label={`Admin review page ${page}`}
                className={`inline-flex h-11 min-w-11 items-center justify-center rounded-xl border text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25 ${
                  page === data.currentPage
                    ? 'border-foreground bg-primary text-white'
                    : 'border-border bg-card text-foreground hover:border-foreground hover:text-foreground'
                }`}
              >
                {page}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </div>
  );
}
