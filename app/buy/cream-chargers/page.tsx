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
  MapPin,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd, buildBuyBreadcrumbJsonLd, buildBuyProductJsonLd } from '@/lib/buy-seo';
import { getReviewStatsSummary } from '@/lib/reviews/repository';
import { PRICES } from '@/constants';

export const metadata: Metadata = {
  title: 'Buy Cream Chargers UK — Genuine N2O Chargers Near You',
  description:
    'Buy genuine cream chargers in the UK — SmartWhip, FastGas, Cream Deluxe and GoldWhip. TUV-certified food-grade N2O, same-day local delivery, ordered via Live Chat.',
  alternates: {
    canonical: '/buy/cream-chargers',
  },
  keywords: [
    'cream chargers',
    'cream chargers near me',
    'cream charger',
    'whipped cream chargers',
    'buy cream chargers',
    'cream chargers uk',
  ],
  openGraph: {
    title: 'Buy Cream Chargers UK — Genuine N2O Chargers Near You',
    description:
      'Buy genuine cream chargers in the UK — SmartWhip, FastGas, Cream Deluxe and GoldWhip, delivered same-day.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const brands = [
  { name: 'SmartWhip', href: '/buy/smartwhip', text: 'The industry-leading 640g & 2kg canister.' },
  { name: 'FastGas', href: '/buy/fast-gas', text: 'A direct alternative to SmartWhip, same purity standard.' },
  { name: 'Cream Deluxe', href: '/buy', text: '640g cylinders, popular with cafes and restaurants.' },
  { name: 'GoldWhip', href: '/buy', text: '640g and 2kg cylinders, available on request.' },
];

const faqs = [
  {
    q: 'What are cream chargers?',
    a: 'Cream chargers are small steel canisters filled with nitrous oxide (N2O), used to pressurise a cream whipper for making whipped cream, mousses, foams and infusions. ApexWhips supplies high-capacity 640g and 2kg versions rather than the small single-use 8g chargers, which work out far more cost-effective for regular use.',
  },
  {
    q: 'Where can I find cream chargers near me?',
    a: 'We deliver cream chargers same-day across the whole of the UK. Use our town finder to see delivery times for your specific area, or message us via Live Chat with your postcode and we will confirm coverage instantly.',
  },
  {
    q: 'Which cream charger brands do you stock?',
    a: 'We stock SmartWhip, FastGas, Cream Deluxe and GoldWhip, all in 640g and 2kg sizes. All are genuine, food-grade certified, and dispatched from our UK hubs.',
  },
  {
    q: 'Are your cream chargers food-grade and genuine?',
    a: 'Yes. Every cream charger we sell contains 99.9% pure, food-grade nitrous oxide, is TUV certified, and is quality-tested before dispatch. We never sell unverified imports.',
  },
  {
    q: 'Can I buy cream chargers in bulk?',
    a: 'Yes — cases and pallets are available for cafes, restaurants, event caterers and resellers. See our Wholesale & Bulk guide, or ask directly via Live Chat.',
  },
  {
    q: 'How do I order cream chargers?',
    a: 'All orders are placed via Live Chat. Tell our team which brand and quantity you would like along with your delivery address, and we will confirm pricing and ETA in the conversation.',
  },
];

export default async function BuyCreamChargersPage() {
  const reviewStats = await getReviewStatsSummary().catch(() => null);
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'Cream Chargers', path: '/buy/cream-chargers' },
  ]);
  const productJsonLd = buildBuyProductJsonLd({
    name: 'Cream Chargers — 640g N2O Canister',
    description:
      'Genuine cream chargers — SmartWhip, FastGas, Cream Deluxe and GoldWhip — food-grade N2O with UK-wide same-day delivery.',
    path: '/buy/cream-chargers',
    price: PRICES.single.replace('£', ''),
    sku: 'CC-640G-BUY',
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
            { label: 'Cream Chargers' },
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
                  <Clock className="h-3.5 w-3.5" />
                  25–45 min delivery
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
                BUY CREAM CHARGERS <br />
                <span className="text-foreground italic">NEAR YOU</span>
              </h1>
              <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed mb-8">
                Genuine SmartWhip, FastGas, Cream Deluxe and GoldWhip cream chargers, delivered
                same-day across the UK. Ordered directly via Live Chat.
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
                alt="Genuine cream chargers for professional cream whippers"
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

        {/* ── FIND YOUR TOWN ── */}
        <section className="mb-16 sm:mb-20 bg-primary/10 border border-border/40 rounded-lg sm:rounded-xl p-6 sm:p-10 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground tracking-tight uppercase mb-2">
              Cream Chargers Near You
            </h2>
            <p className="text-muted-foreground font-medium">
              We cover hundreds of UK towns and cities with same-day delivery. Find your area
              for local pricing and delivery estimates.
            </p>
          </div>
          <Link
            href="/shop"
            className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary text-primary-foreground rounded-md px-6 h-12 text-sm font-black uppercase tracking-widest transition-colors shrink-0 w-full sm:w-auto"
          >
            <MapPin className="h-4 w-4" />
            Find Your Town
          </Link>
        </section>

        {/* ── BRANDS WE STOCK ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Brands We Stock
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {brands.map((brand) => (
              <Link
                key={brand.name}
                href={brand.href}
                className="group bg-card border border-border rounded-[1.5rem] p-6 hover:border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
              >
                <h3 className="font-black text-foreground uppercase tracking-tight text-lg mb-2">{brand.name}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed mb-4">{brand.text}</p>
                <div className="flex items-center gap-1 text-foreground text-xs font-black uppercase tracking-widest">
                  Learn more
                  <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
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
            Cream Charger FAQs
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
            <Link href="/buy/nitrous-oxide" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Nitrous Oxide (N2O) <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/wholesale" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Wholesale &amp; Bulk <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/how-to-use-a-cream-whipper" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              How To Use A Cream Whipper <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/reviews" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Reviews <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="bg-secondary rounded-lg sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[150px] rounded-full opacity-20 -mr-48 -mt-48" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            Ready to order cream chargers?
          </h2>
          <p className="text-muted-foreground font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Orders are placed via Live Chat only. Tell us which brand and quantity you need,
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
