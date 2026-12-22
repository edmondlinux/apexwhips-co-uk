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
  Package,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd, buildBuyBreadcrumbJsonLd, buildBuyProductJsonLd } from '@/lib/buy-seo';
import { getReviewStatsSummary } from '@/lib/reviews/repository';
import { PRICES } from '@/constants';
import { BRANDS } from '@/lib/brands';

const smartwhipPallet = BRANDS.find((b) => b.name === 'SmartWhip')!.pallet!;

export const metadata: Metadata = {
  title: 'Buy SmartWhip UK — 640g & 2kg Canisters | Same-Day Delivery',
  description:
    'Buy genuine SmartWhip 640g and 2kg canisters in the UK. Single, case (6x) and pallet pricing, TUV-certified food-grade N2O, and same-day delivery via Live Chat.',
  alternates: {
    canonical: '/buy/smartwhip',
  },
  keywords: [
    'smartwhip',
    'smartwhips',
    'buy smartwhip',
    'smartwhip uk',
    'smartwhips uk',
    '2kg smartwhip',
    'smartwhip canister',
    'smartwhip crate',
    'smartwhip case',
  ],
  openGraph: {
    title: 'Buy SmartWhip UK — 640g & 2kg Canisters | Same-Day Delivery',
    description:
      'Buy genuine SmartWhip 640g and 2kg canisters in the UK. TUV-certified food-grade N2O with same-day delivery.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const faqs = [
  {
    q: 'What is SmartWhip?',
    a: 'SmartWhip is a high-capacity nitrous oxide (N2O) canister used to charge professional cream whippers. Each 640g canister holds the equivalent of roughly 80 individual 8g cream chargers, making it the standard choice for cafes, restaurants and catering businesses that go through cream chargers quickly.',
  },
  {
    q: 'What sizes does SmartWhip come in?',
    a: 'SmartWhip is available as a single 640g canister, a 2kg canister for higher-volume use, and as a case of 6 canisters for businesses or regular users. Larger crate and pallet quantities are available on request — see our Wholesale & Bulk guide.',
  },
  {
    q: 'Is SmartWhip the same as a regular cream charger?',
    a: 'It serves the same purpose — charging a cream whipper with food-grade N2O — but at a much larger capacity than a standard 8g cream charger, so it works out cheaper per use and needs far less frequent replacing.',
  },
  {
    q: 'Is SmartWhip genuine and food-grade?',
    a: 'Yes. Every SmartWhip canister we supply contains 99.9% pure, food-grade nitrous oxide, is TUV certified, and is quality-tested before dispatch. We only stock authentic product, never unverified imports.',
  },
  {
    q: 'How do I buy SmartWhip from ApexWhips?',
    a: 'Orders are placed via Live Chat. Tell our team the size and quantity you need along with your delivery address, and we will confirm pricing and your estimated delivery time directly in the chat.',
  },
  {
    q: 'How fast can I get SmartWhip delivered?',
    a: 'Most UK orders are delivered within 25–45 minutes of confirmation. We operate 24/7, including bank holidays. Check our town pages for delivery estimates specific to your area.',
  },
];

export default async function BuySmartWhipPage() {
  const reviewStats = await getReviewStatsSummary().catch(() => null);
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'SmartWhip', path: '/buy/smartwhip' },
  ]);
  const productJsonLd = buildBuyProductJsonLd({
    name: 'SmartWhip 640g Cream Charger Canister',
    description:
      'Genuine SmartWhip 640g nitrous oxide canister for professional cream whippers. TUV certified, food-grade N2O, UK-wide same-day delivery.',
    path: '/buy/smartwhip',
    price: PRICES.single.replace('£', ''),
    sku: 'SW-640G-BUY',
    ...(reviewStats && reviewStats.total > 0
      ? { ratingValue: reviewStats.averageRating.toString(), reviewCount: reviewStats.total.toString() }
      : {}),
  });

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(productJsonLd) }} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'Buying Guide', href: '/buy' },
            { label: 'SmartWhip' },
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
                  TUV Certified
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-ink-50 tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
                BUY SMARTWHIP <br />
                <span className="text-brand-500 italic">640G & 2KG</span>
              </h1>
              <p className="text-base sm:text-xl text-ink-400 font-medium leading-relaxed mb-8">
                Genuine SmartWhip canisters for professional cream whippers, in single,
                case and bulk quantities. Same-day UK delivery, ordered directly via Live Chat.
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
                alt="SmartWhip 640g nitrous oxide canister"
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

        {/* ── WHAT IS SMARTWHIP ── */}
        <section className="mb-16 sm:mb-20 bg-ink-850 border border-ink-700 rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ink-50 tracking-tight uppercase mb-5 sm:mb-6">
            What Is SmartWhip?
          </h2>
          <div className="space-y-4 text-ink-300 font-medium leading-relaxed max-w-3xl">
            <p>
              SmartWhip is a high-capacity nitrous oxide (N2O) canister designed for professional
              cream whippers. Instead of loading a small 8g cream charger every few uses, a single
              640g SmartWhip canister delivers the equivalent of roughly 80 chargers — built for
              cafes, restaurants and caterers that need consistent pressure without constant reloading.
            </p>
            <p>
              Every canister we supply is 99.9% pure, food-grade N2O, TUV certified and
              quality-tested before it leaves our hub — the same standard whether you order a
              single canister or a full pallet.
            </p>
          </div>
        </section>

        {/* ── SIZES / PRICING ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ink-50 tracking-tight uppercase mb-6 sm:mb-8">
            Sizes & Pricing
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { name: 'Single 640g', desc: 'One canister, ready for immediate use.', price: PRICES.single, href: undefined },
              { name: 'Case (6x)', desc: 'Six-canister master case for regular use.', price: PRICES.case, href: undefined },
              {
                name: 'Pallet (504x)',
                desc: `${smartwhipPallet.boxes} boxes, ${smartwhipPallet.totalCanisters} canisters — for resellers and high-volume buyers.`,
                price: smartwhipPallet.price,
                href: '/buy/smartwhip-pallet',
              },
            ].map((tier) => (
              <div key={tier.name} className="bg-ink-850 border border-ink-700 rounded-[1.5rem] p-6 sm:p-8 shadow-sm">
                <Package className="h-7 w-7 text-brand-500 mb-4" />
                <h3 className="text-lg font-black uppercase tracking-tight text-ink-50 mb-1">{tier.name}</h3>
                <p className="text-sm text-ink-400 font-medium leading-relaxed mb-4">{tier.desc}</p>
                <div className="text-2xl font-black text-ink-50 tracking-tight mb-2">{tier.price}</div>
                {tier.href && (
                  <Link href={tier.href} className="text-xs font-black text-brand-500 uppercase tracking-widest hover:underline">
                    Full pallet breakdown →
                  </Link>
                )}
              </div>
            ))}
          </div>
          <p className="text-sm text-ink-400 font-medium mt-6">
            Buying in bulk for a business? See our{' '}
            <Link href="/buy/wholesale" className="text-brand-500 font-bold hover:underline">
              Wholesale &amp; Bulk guide
            </Link>{' '}
            for the full pricing breakdown across every brand.
          </p>
        </section>

        {/* ── TRUST STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16 sm:mb-20">
          {[
            { icon: Truck, label: 'Same-Day Dispatch', sub: '25–45 min average' },
            { icon: ShieldCheck, label: 'TUV Certified', sub: '100% genuine stock' },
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
            SmartWhip FAQs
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
            <Link href="/buy/smartwhip-pallet" className="flex items-center gap-2 bg-ink-850 border border-ink-700 rounded-md px-5 py-3 text-sm font-black text-ink-200 hover:border-brand-600 hover:text-brand-500 transition-colors shadow-sm">
              SmartWhip Pallet <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/fast-gas" className="flex items-center gap-2 bg-ink-850 border border-ink-700 rounded-md px-5 py-3 text-sm font-black text-ink-200 hover:border-brand-600 hover:text-brand-500 transition-colors shadow-sm">
              FastGas <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/cream-chargers" className="flex items-center gap-2 bg-ink-850 border border-ink-700 rounded-md px-5 py-3 text-sm font-black text-ink-200 hover:border-brand-600 hover:text-brand-500 transition-colors shadow-sm">
              Cream Chargers <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/wholesale" className="flex items-center gap-2 bg-ink-850 border border-ink-700 rounded-md px-5 py-3 text-sm font-black text-ink-200 hover:border-brand-600 hover:text-brand-500 transition-colors shadow-sm">
              Wholesale &amp; Bulk <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/compare" className="flex items-center gap-2 bg-ink-850 border border-ink-700 rounded-md px-5 py-3 text-sm font-black text-ink-200 hover:border-brand-600 hover:text-brand-500 transition-colors shadow-sm">
              Compare Brands <ChevronRight className="h-3.5 w-3.5" />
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
            Ready to order SmartWhip?
          </h2>
          <p className="text-ink-400 font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Orders are placed via Live Chat only. Tell us the size and quantity you need,
            and we&apos;ll confirm pricing and ETA right there.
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
