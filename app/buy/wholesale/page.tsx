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
  Store,
  UtensilsCrossed,
  PartyPopper,
  Boxes,
} from 'lucide-react';
import { getReviewStatsSummary } from '@/lib/reviews/repository';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd, buildBuyBreadcrumbJsonLd } from '@/lib/buy-seo';
import { BRANDS } from '@/lib/brands';

const palletBrands = BRANDS.filter((b) => b.pallet);

export const metadata: Metadata = {
  title: 'Wholesale Cream Chargers & SmartWhip UK | Pallet Pricing From £3,800',
  description:
    'Real wholesale and pallet pricing on SmartWhip (£4,000) and Cream Deluxe (£3,800) — 84 boxes, 504 canisters per pallet. Case pricing on FastGas and GoldWhip. Ordered via Live Chat.',
  alternates: {
    canonical: '/buy/wholesale',
  },
  keywords: [
    'smartwhip wholesale',
    'cream chargers wholesale',
    'fast gas wholesale uk',
    'fast gas bulk',
    'smartwhip pallet',
    'pallet of smart whips',
    'smartwhip bulk',
    'cream chargers bulk',
  ],
  openGraph: {
    title: 'Wholesale Cream Chargers & SmartWhip UK | Pallet Pricing From £3,800',
    description:
      'Real pallet pricing on SmartWhip and Cream Deluxe, plus case pricing on FastGas and GoldWhip, for cafes, restaurants, caterers and resellers.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const buyers = [
  { icon: Store, title: 'Cafes & Restaurants', text: 'Regular case deliveries to keep your kitchen stocked without gaps.' },
  { icon: UtensilsCrossed, title: 'Caterers', text: 'Bulk quantities scheduled around events, weddings and large functions.' },
  { icon: PartyPopper, title: 'Event Suppliers', text: 'Pallet quantities for festivals, pop-ups and one-off large orders.' },
  { icon: Boxes, title: 'Resellers', text: 'Wholesale rates for businesses selling cream chargers on to their own customers.' },
];

const faqs = [
  {
    q: 'How much is a pallet of SmartWhip or Cream Deluxe?',
    a: 'A SmartWhip 640g pallet is £4,000 (84 boxes, 6 canisters per box, 504 canisters total). A Cream Deluxe 615g pallet is £3,800 (same 84×6 breakdown, 504 canisters total). See the full specs on our SmartWhip Pallet and Cream Deluxe Pallet pages. FastGas and GoldWhip pallet pricing depends on current stock — message us via Live Chat for a quote.',
  },
  {
    q: 'Is there a minimum order for wholesale pricing?',
    a: 'Case quantities (6x, £130) already receive a better per-unit rate than a single canister (£30). Pallet pricing is the next tier — £4,000 for SmartWhip, £3,800 for Cream Deluxe — and works out to under £8 per canister at that volume. Tell us the volume you are considering via Live Chat and we will confirm where the best pricing tier starts.',
  },
  {
    q: 'Can I get a pallet of SmartWhip or FastGas delivered?',
    a: 'Yes, we supply pallet quantities of SmartWhip, FastGas and Cream Deluxe across the UK. Pallet orders go by scheduled freight rather than the 25–45 minute courier used for singles and cases — confirm your delivery address in Live Chat and we will give you a real dispatch window.',
  },
  {
    q: 'Do you supply ongoing stock to catering businesses?',
    a: 'Yes. Many of our wholesale customers order on a recurring basis — weekly or monthly case deliveries — so their kitchen never runs short. Set this up directly with our team via Live Chat.',
  },
  {
    q: 'Is wholesale stock the same quality as retail?',
    a: 'Yes. Every canister we supply, at any order size, contains 99.9% pure, food-grade nitrous oxide, is TUV certified, and is quality-tested before dispatch. There is no lower-grade wholesale tier — it is the same genuine stock throughout.',
  },
  {
    q: 'How do I place a wholesale or bulk order?',
    a: 'All orders, including wholesale and bulk, are placed via Live Chat. Tell our team your business type, the brand and quantity you need, and your delivery address — we will confirm pricing and dispatch time directly in the conversation.',
  },
];

export default async function BuyWholesalePage() {
  const reviewStats = await getReviewStatsSummary().catch(() => null);
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'Wholesale & Bulk', path: '/buy/wholesale' },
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
            { label: 'Wholesale & Bulk' },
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
                  <Boxes className="h-3.5 w-3.5" />
                  Case & Pallet Quantities
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
                WHOLESALE & BULK <br />
                <span className="text-foreground italic">CREAM CHARGERS</span>
              </h1>
              <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed mb-8">
                Real pallet pricing: SmartWhip from £4,000, Cream Deluxe from £3,800 — 504
                canisters per pallet, under £8 each. Case and pallet pricing on FastGas and
                GoldWhip available on request, all the same TUV-certified stock.
              </p>
              <a
                href={LIVE_CHAT_PATH}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-3 bg-primary hover:bg-primary text-primary-foreground rounded-md px-8 h-14 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl w-full sm:w-auto"
              >
                <MessageCircle className="h-5 w-5" />
                Get a Wholesale Quote
              </a>
            </div>
            <div className="relative aspect-[4/3] lg:aspect-square rounded-lg sm:rounded-xl overflow-hidden shadow-2xl/60">
              <Image
                src="/IMG_1867.jpeg"
                alt="Wholesale pallet of cream charger canisters"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-foreground/50 via-foreground/0 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5">
                <span className="inline-flex items-center gap-1.5 bg-card/95 backdrop-blur-sm text-foreground px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest shadow-lg">
                  <span className="h-1.5 w-1.5 rounded-full bg-success animate-pulse" />
                  Business Pricing Available
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── WHO THIS IS FOR ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Built For Your Business
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {buyers.map((b) => (
              <div key={b.title} className="bg-card border border-border rounded-[1.5rem] p-6 shadow-sm">
                <b.icon className="h-7 w-7 text-foreground mb-4" />
                <h3 className="font-black text-foreground uppercase tracking-tight text-base mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── PALLET PRICING ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-2">
            Pallet Pricing
          </h2>
          <p className="text-muted-foreground font-medium mb-8 max-w-2xl">
            Real pallet pricing — no "message us to find out." Each pallet is built from the same
            6-canister box sold as a case elsewhere on this site, just at freight-amortised volume.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse">
              <thead>
                <tr className="text-left">
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Brand</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Size</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Boxes</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Canisters</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Pallet Price</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Per Canister</th>
                </tr>
              </thead>
              <tbody>
                {palletBrands.map((brand) => (
                  <tr key={brand.name} className="hover:bg-card transition-colors">
                    <td className="p-4 border-b border-border font-black text-foreground uppercase tracking-tight">
                      <Link href={brand.pallet ? `/buy/${brand.name === 'SmartWhip' ? 'smartwhip' : 'cream-deluxe'}-pallet` : brand.href} className="hover:text-foreground transition-colors">
                        {brand.name}
                      </Link>
                    </td>
                    <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium">{brand.pallet?.sizeGrams}g</td>
                    <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium">{brand.pallet?.boxes}</td>
                    <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium">{brand.pallet?.totalCanisters}</td>
                    <td className="p-4 border-b border-border text-sm font-black text-foreground">{brand.pallet?.price}</td>
                    <td className="p-4 border-b border-border text-sm font-black text-foreground">{brand.pallet?.pricePerCanister}</td>
                  </tr>
                ))}
                <tr className="hover:bg-card transition-colors">
                  <td className="p-4 border-b border-border font-black text-foreground uppercase tracking-tight">FastGas / GoldWhip</td>
                  <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium" colSpan={4}>
                    Pallet quantities available — current stock dependent, request a quote via Live Chat.
                  </td>
                  <td className="p-4 border-b border-border text-sm font-black text-foreground">Ask</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground font-medium mt-6">
            Full breakdown of what&apos;s on each pallet:{' '}
            <Link href="/buy/smartwhip-pallet" className="text-foreground font-bold hover:underline">
              SmartWhip Pallet
            </Link>{' '}
            ·{' '}
            <Link href="/buy/cream-deluxe-pallet" className="text-foreground font-bold hover:underline">
              Cream Deluxe Pallet
            </Link>
          </p>
        </section>

        {/* ── HOW IT WORKS ── */}
        <section className="mb-16 sm:mb-20 bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            How Wholesale Ordering Works
          </h2>
          <div className="space-y-4 text-muted-foreground font-medium leading-relaxed max-w-3xl">
            <p>
              There is no separate account or sign-up process. Open Live Chat, tell our team
              you are ordering for a business, and share the brand (SmartWhip, FastGas or
              Cream Deluxe), quantity and your delivery address.
            </p>
            <p>
              Case (6x, £130) pricing applies as standard. At pallet volume, SmartWhip is £4,000
              and Cream Deluxe is £3,800 — both work out to under £8 per canister. Recurring
              weekly or monthly deliveries can be arranged directly with our team so your stock
              never runs low.
            </p>
          </div>
        </section>

        {/* ── TRUST STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16 sm:mb-20">
          {[
            { icon: Truck, label: 'Scheduled Dispatch', sub: 'UK-wide' },
            { icon: ShieldCheck, label: 'TUV Certified', sub: 'Same stock, any order size' },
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
            Wholesale FAQs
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
            <Link href="/buy/smartwhip-pallet" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              SmartWhip Pallet <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/cream-deluxe-pallet" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Cream Deluxe Pallet <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/smartwhip" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              SmartWhip <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/fast-gas" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              FastGas <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/cream-chargers" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Cream Chargers <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/delivery" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              Delivery Info <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="bg-secondary rounded-lg sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[150px] rounded-full opacity-20 -mr-48 -mt-48" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            Ready for a wholesale quote?
          </h2>
          <p className="text-muted-foreground font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Orders are placed via Live Chat only. Tell us your business type, brand and
            quantity, and we&apos;ll confirm pricing and dispatch time right there.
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
