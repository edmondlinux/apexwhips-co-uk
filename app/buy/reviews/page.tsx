import type { Metadata } from 'next';
import Link from 'next/link';
import {
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  CircleUserRound,
  Database,
  MapPin,
  MessageCircle,
  MessageSquareReply,
  Star,
  ThumbsUp,
  Truck,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { ReviewForm } from '@/components/reviews/ReviewForm';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyBreadcrumbJsonLd, buildBuyFaqJsonLd } from '@/lib/buy-seo';
import { getReviewsPage } from '@/lib/reviews/repository';
import type { PublicReview, ReviewsPageData } from '@/lib/reviews/types';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Real ApexWhips Customer Reviews',
  description:
    'Read genuine ApexWhips customer reviews for SmartWhip, FastGas and Cream Deluxe deliveries, or share your own delivery experience.',
  alternates: {
    canonical: '/buy/reviews',
  },
  keywords: [
    'apex whips reviews',
    'apexwhips reviews',
    'is apexwhips legit',
    'smartwhip supplier reviews',
  ],
  openGraph: {
    title: 'Real ApexWhips Customer Reviews',
    description: 'Read genuine customer experiences and share your own ApexWhips review.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const faqs = [
  {
    q: 'Does ApexWhips edit or moderate customer reviews?',
    a: 'We do not rewrite customer review wording. Reviews are displayed as submitted, but an administrator may remove content that is offensive or abusive, exposes personal information, is spam or fraudulent, promotes unlawful or unsafe activity, or is not a customer review. Company replies are shown separately and clearly labelled.',
  },
  {
    q: 'What does the Verified customer label mean?',
    a: 'The Verified customer label is reserved for feedback collected from past customers through the order and delivery process. Reviews submitted directly on this page are clearly labelled Customer submitted.',
  },
  {
    q: 'What should I do if I have an unresolved order issue?',
    a: 'Contact the team through Live Chat first so they have a chance to identify and resolve the delivery or product issue. The review form is for an honest account of your experience, not a support request.',
  },
  {
    q: 'How can I leave a review?',
    a: 'Use the form on this page to rate your order and delivery and describe your experience. You must confirm that the review is genuine and understand that it will be published and stored as submitted.',
  },
];

const emptyReviewsData: ReviewsPageData = {
  reviews: [],
  stats: {
    total: 0,
    averageRating: 0,
    averageDeliveryRating: 0,
    recommendationRate: 0,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  },
  currentPage: 1,
  totalPages: 1,
};

function RatingStars({ rating, label }: { rating: number; label: string }) {
  return (
    <div className="flex items-center gap-1" aria-label={`${label}: ${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          aria-hidden="true"
          className={`h-4 w-4 ${star <= Math.round(rating)
              ? 'fill-orange-500 text-foreground'
              : 'fill-gray-100 text-foreground'
            }`}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: PublicReview }) {
  const date = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(new Date(review.createdAt));
  const replyDate = review.adminReply
    ? new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'UTC',
    }).format(new Date(review.adminReply.repliedAt))
    : null;

  return (
    <article className="flex h-full flex-col rounded-[1.5rem] border border-border bg-card p-6 shadow-sm sm:p-7">
      <div className="flex items-start justify-between gap-4">
        <RatingStars rating={review.rating} label="Overall rating" />
        <span className="whitespace-nowrap text-xs font-bold text-muted-foreground">{date}</span>
      </div>

      <h3 className="mt-5 text-lg font-black leading-snug tracking-tight text-foreground">
        {review.title}
      </h3>
      <p className="mt-3 grow whitespace-pre-line text-sm font-medium leading-7 text-muted-foreground">
        “{review.body}”
      </p>

      {review.adminReply && (
        <div className="mt-6 rounded-md border border-border/50 bg-primary/10 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h4 className="inline-flex items-center gap-2 text-xs font-black uppercase tracking-widest text-foreground">
              <MessageSquareReply aria-hidden="true" className="h-4 w-4" />
              ApexWhips response
            </h4>
            <time
              dateTime={review.adminReply.repliedAt}
              className="text-[10px] font-bold text-foreground/70"
            >
              {replyDate}
            </time>
          </div>
          <p className="mt-3 whitespace-pre-line text-sm font-semibold leading-6 text-foreground">
            {review.adminReply.body}
          </p>
        </div>
      )}

      <div className="mt-6 border-t border-border pt-5">
        <div className="flex items-start gap-3">
          <CircleUserRound aria-hidden="true" className="h-9 w-9 shrink-0 text-muted-foreground" />
          <div className="min-w-0 grow">
            <div className="flex flex-wrap items-center gap-2">
              <p className="font-black text-foreground">{review.displayName}</p>
              {review.integrity === 'verified' ? (
                <span className="inline-flex items-center gap-1 rounded-full bg-success/10 px-2 py-1 text-[10px] font-black uppercase tracking-wider text-success">
                  <BadgeCheck aria-hidden="true" className="h-3 w-3" />
                  Verified customer
                </span>
              ) : (
                <span className="rounded-full bg-secondary px-2 py-1 text-[10px] font-black uppercase tracking-wider text-muted-foreground">
                  Customer submitted
                </span>
              )}
            </div>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-bold text-muted-foreground">
              <span className="inline-flex items-center gap-1">
                <MapPin aria-hidden="true" className="h-3 w-3" />
                {review.location}
              </span>
              <span>{review.product}</span>
              <span className="inline-flex items-center gap-1">
                <Truck aria-hidden="true" className="h-3 w-3" />
                Delivery {review.deliveryRating}/5
              </span>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}

function pageHref(page: number) {
  return page === 1 ? '/buy/reviews#customer-reviews' : `/buy/reviews?page=${page}#customer-reviews`;
}

interface ReviewsPageProps {
  searchParams: Promise<{ page?: string | string[] }>;
}

export default async function BuyReviewsPage({ searchParams }: ReviewsPageProps) {
  const params = await searchParams;
  const pageValue = Array.isArray(params.page) ? params.page[0] : params.page;
  const parsedPage = Number.parseInt(pageValue || '1', 10);
  const requestedPage = Number.isFinite(parsedPage) ? parsedPage : 1;
  let data = emptyReviewsData;
  let reviewsUnavailable = false;

  try {
    data = await getReviewsPage(requestedPage);
  } catch (error) {
    reviewsUnavailable = true;
    console.error('Unable to load reviews from MongoDB', error);
  }

  const { stats } = data;
  const displayRating = stats.total ? stats.averageRating.toFixed(1) : '—';
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'Reviews', path: '/buy/reviews' },
  ]);
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16 lg:px-8">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Buying Guide', href: '/buy' },
            { label: 'Reviews' },
          ]}
        />

        <section className="relative mb-12 overflow-hidden rounded-lg bg-muted px-6 py-10 text-foreground sm:mb-16 sm:px-10 sm:py-14 lg:px-14">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-primary/20 blur-[100px]" />
          <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-black uppercase tracking-widest text-foreground">
                <Database aria-hidden="true" className="h-4 w-4" />
                Live customer record
              </div>
              <h1 className="max-w-3xl text-4xl font-black uppercase leading-[0.95] tracking-tight sm:text-5xl md:text-6xl">
                Real words. <span className="text-foreground italic">Real deliveries.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-base font-medium leading-relaxed text-muted-foreground sm:text-lg">
                Read the good, the average, and the things we need to improve. Every score below is
                calculated from reviews stored in our customer review database.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#leave-a-review"
                  className="inline-flex min-h-12 items-center justify-center rounded-xl bg-primary px-6 text-sm font-black uppercase tracking-widest text-primary-foreground transition hover:bg-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40"
                >
                  Leave a review
                </a>
                <a
                  href={LIVE_CHAT_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 text-sm font-black uppercase tracking-widest text-foreground transition hover:bg-white/10 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white/20"
                >
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Resolve an issue
                </a>
              </div>
            </div>

            <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.06] p-6 backdrop-blur sm:p-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <div className="text-5xl font-black tracking-tight sm:text-6xl">{displayRating}</div>
                  <div className="mt-2">
                    <RatingStars rating={stats.averageRating} label="Average overall rating" />
                  </div>
                </div>
                <p className="text-right text-xs font-bold uppercase tracking-widest text-muted-foreground">
                  {stats.total} customer {stats.total === 1 ? 'review' : 'reviews'}
                </p>
              </div>

              <div className="mt-7 space-y-2.5">
                {[5, 4, 3, 2, 1].map((rating) => {
                  const count = stats.distribution[rating as 1 | 2 | 3 | 4 | 5];
                  const percentage = stats.total ? (count / stats.total) * 100 : 0;
                  return (
                    <div key={rating} className="grid grid-cols-[2.5rem_1fr_1.5rem] items-center gap-3 text-xs font-bold text-muted-foreground">
                      <span>{rating} star</span>
                      <div className="h-2 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-primary"
                          style={{ width: `${percentage}%` }}
                        />
                      </div>
                      <span className="text-right text-muted-foreground">{count}</span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3 border-t border-white/10 pt-6">
                <div>
                  <div className="text-2xl font-black">{stats.averageDeliveryRating.toFixed(1)}</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Delivery score
                  </div>
                </div>
                <div>
                  <div className="text-2xl font-black">{stats.recommendationRate}%</div>
                  <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                    Would recommend
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <aside className="mb-12 rounded-[1.5rem] border border-border/50 bg-primary/10 p-5 sm:mb-16 sm:p-7">
          <div className="flex items-start gap-4">
            <Database aria-hidden="true" className="mt-0.5 h-6 w-6 shrink-0 text-foreground" />
            <div>
              <h2 className="font-black uppercase tracking-tight text-foreground">Our review record policy</h2>
              <p className="mt-2 max-w-4xl text-sm font-medium leading-7 text-foreground">
                Reviews are saved in a database and customer wording is published as submitted—we
                do not rewrite it. An administrator may only be able to reply to a review, We can not edit,remove or delete reviews. An unresolved order issue is best handled through{' '}
                <Link href="/live-chat" className="font-extrabold text-foreground underline underline-offset-2">
                  Live Chat
                </Link>{' '}
                before you publish.
              </p>
            </div>
          </div>
        </aside>

        <section id="customer-reviews" className="scroll-mt-28">
          <div className="mb-7 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-foreground">
                Stored customer feedback
              </p>
              <h2 className="mt-2 text-3xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
                Customer reviews
              </h2>
            </div>
            {stats.total > 0 && (
              <p className="text-sm font-bold text-muted-foreground">
                Page {data.currentPage} of {data.totalPages}
              </p>
            )}
          </div>

          {reviewsUnavailable ? (
            <div className="rounded-md border border-destructive/40 bg-destructive/10 p-6 text-sm font-bold text-destructive">
              Customer reviews are temporarily unavailable. Please try again shortly.
            </div>
          ) : data.reviews.length > 0 ? (
            <div className="grid items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3">
              {data.reviews.map((review) => (
                <ReviewCard key={review.publicId} review={review} />
              ))}
            </div>
          ) : (
            <div className="rounded-md border border-border bg-card p-8 text-center">
              <p className="font-bold text-foreground">No reviews have been published yet.</p>
            </div>
          )}

          {data.totalPages > 1 && (
            <nav aria-label="Review pages" className="mt-9 flex flex-wrap items-center justify-center gap-2">
              {data.currentPage > 1 && (
                <Link
                  href={pageHref(data.currentPage - 1)}
                  className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-border px-4 text-sm font-black text-foreground transition hover:border-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25"
                >
                  <ChevronLeft aria-hidden="true" className="h-4 w-4" />
                  Previous
                </Link>
              )}
              {Array.from({ length: data.totalPages }, (_, index) => index + 1).map((page) => (
                <Link
                  key={page}
                  href={pageHref(page)}
                  aria-current={page === data.currentPage ? 'page' : undefined}
                  aria-label={`Review page ${page}`}
                  className={`inline-flex h-11 min-w-11 items-center justify-center rounded-xl border text-sm font-black transition focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25 ${page === data.currentPage
                      ? 'border-border bg-secondary text-white'
                      : 'border-border text-foreground hover:border-foreground hover:text-foreground'
                    }`}
                >
                  {page}
                </Link>
              ))}
              {data.currentPage < data.totalPages && (
                <Link
                  href={pageHref(data.currentPage + 1)}
                  className="inline-flex min-h-11 items-center gap-1 rounded-xl border border-border px-4 text-sm font-black text-foreground transition hover:border-foreground hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25"
                >
                  Next
                  <ChevronRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              )}
            </nav>
          )}
        </section>

        <section id="leave-a-review" className="scroll-mt-28 py-16 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-12">
            <div>
              <p className="text-xs font-black uppercase tracking-[0.2em] text-foreground">
                Your experience matters
              </p>
              <h2 className="mt-2 text-3xl font-black uppercase leading-none tracking-tight text-foreground sm:text-4xl">
                Leave an honest review
              </h2>
              <p className="mt-5 text-sm font-medium leading-7 text-muted-foreground sm:text-base">
                Tell future customers what the order and delivery were really like. Balanced
                feedback helps people make informed choices and shows us where the service needs
                work.
              </p>
              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-3">
                  <BadgeCheck aria-hidden="true" className="mt-0.5 h-5 w-5 text-foreground" />
                  <p className="text-sm font-semibold leading-6 text-foreground">Use your own first-hand experience.</p>
                </div>
                <div className="flex items-start gap-3">
                  <ThumbsUp aria-hidden="true" className="mt-0.5 h-5 w-5 text-foreground" />
                  <p className="text-sm font-semibold leading-6 text-foreground">Positive and critical reviews are equally welcome.</p>
                </div>
                <div className="flex items-start gap-3">
                  <MessageCircle aria-hidden="true" className="mt-0.5 h-5 w-5 text-foreground" />
                  <p className="text-sm font-semibold leading-6 text-foreground">Use Live Chat when you need a response or resolution.</p>
                </div>
              </div>
            </div>

            <div className="rounded-lg border border-border bg-card p-5 shadow-xl sm:p-8">
              <ReviewForm />
            </div>
          </div>
        </section>

        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl font-black uppercase italic tracking-tight text-foreground sm:text-3xl">
            Common questions
          </h2>
          <div className="mt-7 space-y-3">
            {faqs.map((faq, index) => (
              <details
                key={faq.q}
                className="group rounded-md border border-border bg-card open:border-border/50 open:shadow-sm"
                open={index === 0}
              >
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 p-5 text-sm font-black uppercase tracking-tight text-foreground marker:content-none focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25 sm:p-6 sm:text-base [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronRight aria-hidden="true" className="h-4 w-4 shrink-0 text-foreground transition-transform group-open:rotate-90" />
                </summary>
                <p className="px-5 pb-5 text-sm font-medium leading-7 text-muted-foreground sm:px-6 sm:pb-6">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        <div className="relative overflow-hidden rounded-lg bg-secondary p-8 text-center sm:rounded-[3rem] sm:p-12 md:p-16">
          <div className="absolute right-0 top-0 -mr-48 -mt-48 h-96 w-96 rounded-full bg-primary opacity-20 blur-[150px]" />
          <h2 className="relative text-2xl font-black uppercase italic tracking-tight text-foreground sm:text-3xl md:text-4xl">
            Need help with an order?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl font-medium leading-7 text-muted-foreground">
            Reviews cannot resolve delivery or product issues. Speak to the team directly so we can
            look into what happened.
          </p>
          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="relative mt-8 inline-flex min-h-14 w-full max-w-xs items-center justify-center gap-3 rounded-md bg-primary px-8 text-sm font-black uppercase tracking-widest text-primary-foreground transition hover:bg-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/40 sm:w-auto"
          >
            <MessageCircle aria-hidden="true" className="h-5 w-5" />
            Open Live Chat
          </a>
        </div>

        <div className="mt-6 text-center">
          <Link
            href="/buy/reviews/admin"
            className="inline-flex min-h-11 items-center text-xs font-bold uppercase tracking-widest text-muted-foreground transition hover:text-foreground focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/25"
          >
            Review admin sign in
          </Link>
        </div>
      </div>
    </>
  );
}
