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

export const metadata: Metadata = {
  title: 'Buy FastGas UK — 640g & 2kg Cylinders | Same-Day Delivery',
  description:
    'Buy genuine FastGas 640g and 2kg cream charger cylinders in the UK. TUV-certified food-grade N2O, wholesale pricing available, ordered via Live Chat.',
  alternates: {
    canonical: '/buy/fast-gas',
  },
  keywords: [
    'fastgas',
    'fast gas',
    'buy fast gas',
    'fastgas price',
    '2kg fast gas',
    'fast gas wholesale',
    'fastgas canister',
    'fastgas next day delivery',
  ],
  openGraph: {
    title: 'Buy FastGas UK — 640g & 2kg Cylinders | Same-Day Delivery',
    description:
      'Buy genuine FastGas 640g and 2kg cream charger cylinders in the UK with same-day delivery.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const faqs = [
  {
    q: 'What is FastGas?',
    a: 'FastGas is a high-capacity nitrous oxide (N2O) cylinder, available in 640g and 2kg sizes, used to charge professional cream whippers. It is a direct alternative to SmartWhip, built to the same food-grade purity standard.',
  },
  {
    q: 'Is FastGas the same as SmartWhip?',
    a: 'They serve the same purpose and hold the same food-grade N2O standard, but are different brands. Some kitchens prefer FastGas for its pricing on bulk orders, others prefer SmartWhip — we stock both so you can choose, or ask our team which is in stock fastest for your area.',
  },
  {
    q: 'What sizes does FastGas come in?',
    a: 'FastGas is available as a 640g cylinder and a 2kg cylinder, with case and pallet quantities available for businesses — see our Wholesale & Bulk guide.',
  },
  {
    q: 'Where in the UK do you deliver FastGas?',
    a: 'We deliver FastGas, SmartWhip and Cream Deluxe to hundreds of towns and cities across the UK. Use our town finder to check coverage and typical ETAs for your postcode, or ask our team in Live Chat.',
  },
  {
    q: 'Is FastGas food-grade and legal to buy?',
    a: 'Yes. Every FastGas cylinder we supply contains 99.9% pure, food-grade nitrous oxide, is TUV certified, and is sold for legitimate culinary use such as whipping cream, in compliance with UK food safety regulations.',
  },
  {
    q: 'How do I order FastGas?',
    a: 'Orders are placed via Live Chat. Tell our team the size and quantity you need along with your delivery address, and we will confirm pricing and ETA directly in the chat.',
  },
];

export default async function BuyFastGasPage() {
  const reviewStats = await getReviewStatsSummary().catch(() => null);
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'FastGas', path: '/buy/fast-gas' },
  ]);
  const productJsonLd = buildBuyProductJsonLd({
    name: 'FastGas 640g Cream Charger Cylinder',
    description:
      'Genuine FastGas 640g nitrous oxide cylinder for professional cream whippers. TUV certified, food-grade N2O, the UK delivery.',
    path: '/buy/fast-gas',
    price: PRICES.single.replace('£', ''),
    sku: 'FG-640G-BUY',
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
            { label: 'FastGas' },
          ]}
        />

        {/* ── HERO ── */}
        <div className="relative mb-14 sm:mb-16">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/15 blur-[100px] rounded-full -z-10 opacity-50" />
          <div className="grid grid-cols-1 lg:grid-cols-[1.15fr_1fr] gap-8 lg:gap-12 items-center">
            <div>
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
                  <ShieldCheck className="h-3.5 w-3.5" />
                  TUV Certified
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
                BUY FASTGAS <br />
                <span className="text-foreground italic">640G & 2KG</span>
              </h1>
              <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed mb-8">
                Genuine FastGas cylinders for professional cream whippers, in single, case
                and bulk quantities. Same-day delivery across the UK.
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
            <div className="relative aspect-[4/3] lg:aspect-square rounded-lg sm:rounded-xl overflow-hidden shadow-2xl/60">
              <Image
                src="/IMG_1867.jpeg"
                alt="FastGas 640g nitrous oxide cylinder"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/50 via-foreground/0 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 bg-card/95 backdrop-blur-sm text-foreground px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                  In Stock
                </span>
                <span className="bg-primary text-primary-foreground px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                  From {PRICES.single}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── WHAT IS FASTGAS / VS SMARTWHIP ── */}
        <section className="mb-16 sm:mb-20 bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            FastGas vs SmartWhip
          </h2>
          <div className="space-y-4 text-muted-foreground font-medium leading-relaxed max-w-3xl">
            <p>
              FastGas and SmartWhip are both high-capacity nitrous oxide cylinders built for
              professional cream whippers, and both meet the same 99.9% pure, food-grade N2O
              standard, TUV certified and quality-tested before dispatch. The difference comes
              down to brand and, at times, pricing on bulk orders.
            </p>
            <p>
              We stock both, so if one brand is temporarily out of stock in your area, we can
              usually offer the other with no delay to your delivery. Just let us know your
              preference — or ask which is fastest to dispatch — via Live Chat.
            </p>
          </div>
        </section>

        {/* ── SIZES / PRICING ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Sizes & Pricing
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {[
              { name: 'Single 640g', desc: 'One cylinder, ready for immediate use.', price: PRICES.single },
              { name: 'Case (6x)', desc: 'Six-cylinder master case for regular use.', price: PRICES.case },
              { name: 'Pallet / Bulk', desc: 'Wholesale pallet pricing for businesses.', price: 'Ask via chat' },
            ].map((tier) => (
              <div key={tier.name} className="bg-card border border-border rounded-[1.5rem] p-6 sm:p-8 shadow-sm">
                <Package className="h-7 w-7 text-foreground mb-4" />
                <h3 className="text-lg font-black uppercase tracking-tight text-foreground mb-1">{tier.name}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed mb-4">{tier.desc}</p>
                <div className="text-2xl font-black text-foreground tracking-tight">{tier.price}</div>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground font-medium mt-6">
            Ordering for a cafe, restaurant or event?{' '}
            <Link href="/buy/wholesale" className="text-foreground font-bold hover:underline">
              See wholesale &amp; bulk pricing
            </Link>
            .
          </p>
        </section>

        {/* ── TRUST STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16 sm:mb-20">
          {[
            { icon: Truck, label: 'Same-Day Dispatch', sub: '25–45 min average' },
            { icon: ShieldCheck, label: 'TUV Certified', sub: '100% genuine stock' },
            { icon: Clock, label: '24/7 Ordering', sub: 'Via Live Chat' },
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
            FastGas FAQs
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
            <Link href="/buy/smartwhip" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              SmartWhip <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/cream-chargers" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Cream Chargers <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/delivery" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              UK Delivery <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/compare" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Compare Brands <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="bg-secondary rounded-lg sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[150px] rounded-full opacity-20 -mr-48 -mt-48" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            Ready to order FastGas?
          </h2>
          <p className="text-muted-foreground font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Orders are placed via Live Chat only. Tell us the size and quantity you need,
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
