import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  Truck,
  Clock,
  Star,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd, buildBuyBreadcrumbJsonLd } from '@/lib/buy-seo';
import { getReviewStatsSummary } from '@/lib/reviews/repository';
import { PRICES } from '@/constants';

export const metadata: Metadata = {
  title: 'Food-Grade Nitrous Oxide (N2O) UK | Culinary Cream Chargers',
  description:
    'Food-grade nitrous oxide (N2O) cream chargers for professional culinary use, sold in compliance with UK regulations. TUV-certified, same-day UK delivery via Live Chat.',
  alternates: {
    canonical: '/buy/nitrous-oxide',
  },
  keywords: [
    'nitrous oxide',
    'nitrous oxide near me',
    'nitrous oxide uk',
    'buy nitrous oxide',
    'nitrous oxide wholesale',
    'n2o canisters',
    'nitrous oxide for sale',
  ],
  openGraph: {
    title: 'Food-Grade Nitrous Oxide (N2O) UK | Culinary Cream Chargers',
    description:
      'Food-grade nitrous oxide (N2O) cream chargers for professional culinary use, sold in compliance with UK regulations.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const faqs = [
  {
    q: 'What is nitrous oxide (N2O) used for at ApexWhips?',
    a: 'We supply nitrous oxide exclusively as a food-grade propellant for professional cream whippers — used to make whipped cream, mousses, foams and culinary infusions. It is not sold, marketed, or intended for any other purpose.',
  },
  {
    q: 'Is it legal to buy nitrous oxide in the UK?',
    a: 'Nitrous oxide is a controlled substance in the UK, and recreational possession or supply is against the law. However, legitimate uses — including culinary, catering, medical and industrial applications — remain lawful. ApexWhips sells exclusively for legitimate culinary use in professional and home kitchens, and expects customers to use our products accordingly.',
  },
  {
    q: 'Is your nitrous oxide food-grade and certified?',
    a: 'Yes. Every canister we supply — SmartWhip, FastGas, Cream Deluxe or GoldWhip — contains 99.9% pure, food-grade N2O, is TUV certified, and is quality-tested before dispatch.',
  },
  {
    q: 'Do you sell nitrous oxide wholesale?',
    a: 'Yes, for legitimate business use. Cafes, restaurants, caterers and other food businesses can order case and pallet quantities — see our Wholesale & Bulk guide.',
  },
  {
    q: 'How do I order?',
    a: 'All orders are placed via Live Chat. Tell our team what you need and your delivery address, and we will confirm pricing and ETA directly in the chat.',
  },
];

export default async function BuyNitrousOxidePage() {
  const reviewStats = await getReviewStatsSummary().catch(() => null);
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'Nitrous Oxide', path: '/buy/nitrous-oxide' },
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
            { label: 'Nitrous Oxide' },
          ]}
        />

        {/* ── HERO ── */}
        <div className="relative mb-14 sm:mb-16">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-brand-500/15 blur-[100px] rounded-full -z-10 opacity-50" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-5 sm:mb-6">
                {reviewStats && reviewStats.total > 0 && (
                  <div className="flex items-center gap-1 bg-ink-850 border border-ink-700 shadow-sm rounded-full px-3 py-1.5">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 text-brand-500 ${
                          i < Math.round(reviewStats.averageRating) ? 'fill-orange-500' : ''
                        }`}
                      />
                    ))}
                    <span className="ml-1 text-xs font-black text-ink-50">
                      {reviewStats.averageRating.toFixed(1)}
                    </span>
                  </div>
                )}
                <span className="inline-flex items-center gap-1.5 bg-brand-500/10 text-brand-500 border border-brand-700/40 rounded-full px-3 py-1.5 text-[11px] font-black uppercase tracking-widest">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Food-Grade · Culinary Use Only
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-ink-50 tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
                FOOD-GRADE <br />
                <span className="text-brand-500 italic">NITROUS OXIDE</span>
              </h1>
              <p className="text-base sm:text-xl text-ink-400 font-medium leading-relaxed mb-8">
                We supply 99.9% pure, food-grade nitrous oxide (N2O) for professional cream
                whippers — sold exclusively for legitimate culinary use, in compliance with
                UK regulations.
              </p>
              <a
                href={LIVE_CHAT_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-brand-500 hover:bg-brand-400 text-ink-900 rounded-md px-8 h-14 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                Order via Live Chat
              </a>
            </div>
            <div className="product-media relative aspect-[4/3] lg:aspect-square rounded-lg sm:rounded-xl overflow-hidden shadow-2xl/60">
              <Image
                src="/IMG_1867.jpeg"
                alt="Food-grade nitrous oxide canister for culinary use"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-ink-950/50 via-ink-950/0 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-ink-850/95 backdrop-blur-sm text-ink-50 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                  In Stock
                </span>
                <span className="bg-brand-500 text-ink-900 px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                  From {PRICES.single}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── COMPLIANCE / WHAT IT'S FOR ── */}
        <section className="mb-16 sm:mb-20 bg-ink-850 border border-ink-700 rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ink-50 tracking-tight uppercase mb-5 sm:mb-6">
            Culinary Use, Responsibly Supplied
          </h2>
          <div className="space-y-4 text-ink-300 font-medium leading-relaxed max-w-3xl">
            <p>
              Nitrous oxide (N2O) is the propellant gas used to pressurise cream whippers,
              enabling chefs, caterers and home cooks to make whipped cream, mousses, foams
              and infusions. ApexWhips supplies it exclusively in this context — as a
              food-grade ingredient gas for culinary preparation.
            </p>
            <p>
              Nitrous oxide is a controlled substance in the UK, and its recreational
              possession or supply is against the law. Legitimate culinary, catering,
              medical and industrial uses remain lawful, and every canister we sell is
              intended and sold for that legitimate culinary purpose only. We expect all
              customers to use our products accordingly.
            </p>
            <p>
              Every canister — whether SmartWhip, FastGas, Cream Deluxe or GoldWhip — contains
              99.9% pure, food-grade N2O, is TUV certified, and is quality-tested before it
              leaves our hub.
            </p>
          </div>
        </section>

        {/* ── TRUST STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16 sm:mb-20">
          {[
            { icon: Truck, label: 'Same-Day Dispatch', sub: '25–45 min average' },
            { icon: ShieldCheck, label: 'TUV Certified', sub: '99.9% pure N2O' },
            { icon: Clock, label: '24/7 Ordering', sub: 'Via Live Chat' },
          ].map((item, i) => (
            <div key={i} className="bg-ink-850 border border-ink-700 rounded-md p-5 sm:p-6 text-center">
              <item.icon className="h-6 w-6 text-brand-500 mx-auto mb-3" />
              <div className="text-xs font-black uppercase tracking-widest text-ink-50">{item.label}</div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-ink-400 mt-1">{item.sub}</div>
            </div>
          ))}
        </div>

        {/* ── FAQ ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ink-50 tracking-tight uppercase mb-6 sm:mb-8">
            Nitrous Oxide FAQs
          </h2>
          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <details
                key={i}
                className="group bg-ink-850 rounded-md border border-ink-700 open:border-brand-700/50 open:shadow-sm transition-colors"
                open={i === 0}
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-black uppercase tracking-tight text-ink-50 text-sm sm:text-base marker:content-none [&::-webkit-details-marker]:hidden">
                  {faq.q}
                  <ChevronRight className="h-4 w-4 text-brand-500 shrink-0 transition-transform group-open:rotate-90" />
                </summary>
                <p className="text-ink-400 font-medium leading-relaxed text-sm px-5 sm:px-6 pb-5 sm:pb-6">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* ── RELATED GUIDES ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-ink-50 tracking-tight uppercase mb-6">
            Related Guides
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/buy/cream-chargers" className="flex items-center gap-2 bg-ink-850 border border-ink-700 rounded-md px-5 py-3 text-sm font-black text-ink-200 hover:border-brand-600 hover:text-brand-500 transition-colors shadow-sm">
              Cream Chargers <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/smartwhip" className="flex items-center gap-2 bg-ink-850 border border-ink-700 rounded-md px-5 py-3 text-sm font-black text-ink-200 hover:border-brand-600 hover:text-brand-500 transition-colors shadow-sm">
              SmartWhip <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/wholesale" className="flex items-center gap-2 bg-ink-850 border border-ink-700 rounded-md px-5 py-3 text-sm font-black text-ink-200 hover:border-brand-600 hover:text-brand-500 transition-colors shadow-sm">
              Wholesale &amp; Bulk <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/is-smartwhip-legal" className="flex items-center gap-2 bg-ink-850 border border-ink-700 rounded-md px-5 py-3 text-sm font-black text-ink-200 hover:border-brand-600 hover:text-brand-500 transition-colors shadow-sm">
              Is SmartWhip Legal? <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="bg-ink-800 rounded-lg sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-brand-500 blur-[150px] rounded-full opacity-20 -mr-48 -mt-48" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-ink-50 tracking-tight uppercase mb-5 sm:mb-6">
            Ready to order?
          </h2>
          <p className="text-ink-400 font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Orders are placed via Live Chat only. Tell us what you need and your delivery
            address, and we&apos;ll confirm pricing and ETA right there.
          </p>
          <a
            href={LIVE_CHAT_PATH}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-brand-500 hover:bg-brand-400 text-ink-900 rounded-md px-10 h-14 sm:h-16 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] w-full sm:w-auto max-w-xs mx-auto"
          >
            <MessageCircle className="h-5 w-5" />
            Order via Live Chat
          </a>
        </div>
      </div>
    </>
  );
}
