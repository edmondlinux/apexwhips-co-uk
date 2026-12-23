import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  Truck,
  Clock,
  Star,
  MapPin,
  MessageSquare,
  CheckCircle2,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd, buildBuyBreadcrumbJsonLd } from '@/lib/buy-seo';
import { getReviewStatsSummary } from '@/lib/reviews/repository';

export const metadata: Metadata = {
  title: 'Same-Day Cream Charger Delivery UK | 24/7',
  description:
    'Same-day SmartWhip, FastGas and Cream Deluxe delivery across the UK, 24/7 including bank holidays. See coverage, typical ETAs and how ordering works.',
  alternates: {
    canonical: '/buy/delivery',
  },
  keywords: [
    'same day cream charger delivery',
    'smartwhip same day delivery',
    'nitrous oxide same day delivery',
    'cream chargers next day delivery',
    '24 hour cream chargers',
    'fast gas same day delivery',
  ],
  openGraph: {
    title: 'Same-Day Cream Charger Delivery UK | 24/7',
    description: 'Same-day SmartWhip, FastGas and Cream Deluxe delivery across the UK, 24/7.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const steps = [
  { title: 'Open Live Chat', text: 'Tap the Live Chat button — no account, sign-up or app download needed.' },
  { title: 'Tell us what you need', text: 'Share the product, quantity and your delivery address.' },
  { title: 'We confirm price & ETA', text: 'Our team confirms your order total and estimated arrival time directly in the chat.' },
  { title: 'Delivered same-day', text: 'Most orders arrive within 25–45 minutes, 24 hours a day, every day of the year.' },
];

const faqs = [
  {
    q: 'How fast is delivery?',
    a: 'Most orders across the UK are delivered within 25–45 minutes of confirmation. Exact timing depends on your location and current demand — our team will confirm your ETA directly in Live Chat before you commit to an order.',
  },
  {
    q: 'Do you deliver 24/7, including bank holidays?',
    a: 'Yes. Our dispatch team operates 24 hours a day, 365 days a year, with no reduced service on weekends or bank holidays.',
  },
  {
    q: 'What areas do you cover?',
    a: 'We cover hundreds of towns and cities right across the UK — England, Scotland, Wales and Northern Ireland. Use our town finder to check coverage and typical ETAs for your specific area.',
  },
  {
    q: 'Are there delivery charges?',
    a: 'Delivery rates depend on your location and order size — most local orders include free or low-cost delivery. Ask via Live Chat for an exact quote before you order.',
  },
  {
    q: 'Can I get a pallet or wholesale order delivered?',
    a: 'Yes — bulk and pallet orders are delivered on a scheduled basis rather than the same 25–45 minute window as retail orders. See our Wholesale & Bulk guide, or ask our team for a delivery timeline via Live Chat.',
  },
  {
    q: 'Do I need to create an account to order?',
    a: 'No. There is no checkout, account or app — every order is placed and confirmed directly through Live Chat.',
  },
];

export default async function BuyDeliveryPage() {
  const reviewStats = await getReviewStatsSummary().catch(() => null);
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'Delivery Info', path: '/buy/delivery' },
  ]);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Buying Guide', href: '/buy' },
            { label: 'Delivery Info' },
          ]}
        />

        {/* ── HERO ── */}
        <div className="relative mb-14 sm:mb-16 max-w-3xl">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/15 blur-[100px] rounded-full -z-10 opacity-50" />
          <div className="flex flex-wrap items-center gap-2 mb-5 sm:mb-6">
            {reviewStats && reviewStats.total > 0 && (
              <div className="flex items-center gap-1 bg-card border border-border shadow-sm rounded-full px-3 py-1.5">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`h-3.5 w-3.5 text-foreground ${
                      i < Math.round(reviewStats.averageRating) ? 'fill-orange-500' : ''
                    }`}
                  />
                ))}
                <span className="ml-1 text-xs font-black text-foreground">
                  {reviewStats.averageRating.toFixed(1)}
                </span>
              </div>
            )}
            <span className="inline-flex items-center gap-1.5 bg-primary/10 text-foreground border border-border/40 rounded-full px-3 py-1.5 text-[11px] font-black uppercase tracking-widest">
              <Clock className="h-3.5 w-3.5" />
              24/7 · 365 Days
            </span>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
            SAME-DAY DELIVERY <br />
            <span className="text-foreground italic">UK</span>
          </h1>
          <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed mb-8">
            25–45 minute average delivery, 24 hours a day, every day — including bank holidays.
            Here is exactly how it works and where we cover.
          </p>
          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary text-primary-foreground rounded-md px-8 h-14 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl w-full sm:w-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Order via Live Chat
          </a>
        </div>

        {/* ── HOW IT WORKS ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            How Ordering Works
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {steps.map((step, i) => (
              <div key={step.title} className="bg-card border border-border rounded-[1.5rem] p-6 shadow-sm">
                <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-black text-sm mb-4">
                  {i + 1}
                </div>
                <h3 className="font-black text-foreground uppercase tracking-tight text-base mb-2">{step.title}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── COVERAGE ── */}
        <section className="mb-16 sm:mb-20 bg-primary/10 border border-border/40 rounded-lg sm:rounded-xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground tracking-tight uppercase mb-2">
              Check Coverage For Your Area
            </h2>
            <p className="text-muted-foreground font-medium">
              We deliver to hundreds of towns and cities right across the UK, from
              England and Wales to Scotland and Northern Ireland.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0 w-full sm:w-auto">
            <Link
              href="/shop"
              className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary text-primary-foreground rounded-md px-6 h-12 text-sm font-black uppercase tracking-widest transition-colors w-full sm:w-auto"
            >
              <MapPin className="h-4 w-4" />
              UK Town Finder
            </Link>
          </div>
        </section>

        {/* ── TRUST STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 sm:mb-20">
          {[
            { icon: Truck, label: '25–45 Min', sub: 'Average delivery' },
            { icon: Clock, label: '24/7/365', sub: 'No days off' },
            { icon: MessageSquare, label: 'Live Chat Only', sub: 'No account needed' },
            { icon: CheckCircle2, label: 'Order Confirmed', sub: 'Before dispatch' },
          ].map((item, i) => (
            <div key={i} className="bg-card border border-border rounded-md p-5 sm:p-6 text-center">
              <item.icon className="h-6 w-6 text-foreground mx-auto mb-3" />
              <div className="text-xs font-black uppercase tracking-widest text-foreground">{item.label}</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* ── FAQ ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Delivery FAQs
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-card rounded-md border border-border open:border-border/50 open:shadow-sm transition-colors"
                open={i === 0}
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-black uppercase tracking-tight text-foreground text-sm sm:text-base marker:content-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronRight className="h-4 w-4 text-foreground shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <p className="text-muted-foreground font-medium leading-relaxed text-sm px-5 sm:px-6 pb-5 sm:pb-6">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── RELATED GUIDES ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6">
            Related Guides
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/buy/wholesale" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Wholesale &amp; Bulk <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/reviews" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Reviews <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Buying Guide <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="bg-secondary rounded-lg sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[150px] rounded-full opacity-20 -mr-48 -mt-48" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            Ready to order?
          </h2>
          <p className="text-muted-foreground font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Orders are placed via Live Chat only. Tell us what you need and your address,
            and we&apos;ll confirm pricing and ETA right there.
          </p>
          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary text-primary-foreground rounded-md px-10 h-14 sm:h-16 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] w-full sm:w-auto max-w-xs mx-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Order via Live Chat
          </a>
        </div>
      </div>
    </>
  );
}
