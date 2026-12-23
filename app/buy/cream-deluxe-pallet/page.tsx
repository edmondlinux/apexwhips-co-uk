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
  Boxes,
  Package,
  Store,
  UtensilsCrossed,
  PartyPopper,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd, buildBuyBreadcrumbJsonLd, buildBuyProductJsonLd } from '@/lib/buy-seo';
import { getReviewStatsSummary } from '@/lib/reviews/repository';
import { photoUrl } from '@/lib/photo-catalog';
import { BRANDS } from '@/lib/brands';
import { PRICES } from '@/constants';

const creamDeluxe = BRANDS.find((b) => b.name === 'Cream Deluxe')!;
const pallet = creamDeluxe.pallet!;

// Hero/gallery are pinned to the confirmed 615g SKU only. A 640g-labeled
// pallet crate photo also exists in the catalog (cream-deluxe/pallet/
// cream-deluxe-640g-pallet-crate-overpack.jpg) but is deliberately excluded
// here — it would contradict this page's 615g size claim.
const heroPhoto = photoUrl('cream-deluxe/pallet/cream-deluxe-615g-pallet-with-cylinders-display.jpg');
const galleryPhotos = [
  photoUrl('cream-deluxe/pallet/cream-deluxe-pallet-crate-with-boxes-below.jpg'),
  photoUrl('cream-deluxe/pallet/cream-deluxe-pallet-stacked-this-side-up-boxes.jpg'),
  photoUrl('cream-deluxe/pallet/cream-deluxe-pallets-in-shipping-container.jpg'),
  photoUrl('cream-deluxe/pallet/cream-deluxe-wholesale-pallets-on-truck.jpg'),
];

export const metadata: Metadata = {
  title: 'Cream Deluxe Pallet Price — 615g, 504 Canisters | £3,800',
  description:
    'A full Cream Deluxe 615g pallet: 84 boxes, 6 canisters per box, 504 canisters total, £3,800. Real pallet pricing and specs for cafes, resellers and caterers — ordered via Live Chat.',
  alternates: {
    canonical: '/buy/cream-deluxe-pallet',
  },
  keywords: [
    'cream deluxe pallet',
    'cream deluxe wholesale',
    'cream chargers wholesale',
    'pallet of cream chargers',
    'cream deluxe bulk',
  ],
  openGraph: {
    title: 'Cream Deluxe Pallet Price — 615g, 504 Canisters | £3,800',
    description:
      'A full Cream Deluxe 615g pallet: 84 boxes, 6 canisters per box, 504 canisters total, £3,800.',
    images: [heroPhoto],
  },
};

const pricingSteps = [
  { tier: 'Single 615g canister', units: '1 canister', price: PRICES.single, perCanister: PRICES.single },
  { tier: 'Case of 6', units: '6 canisters', price: PRICES.case, perCanister: '£21.67' },
  { tier: 'Full pallet', units: `${pallet.totalCanisters} canisters`, price: pallet.price, perCanister: pallet.pricePerCanister },
];

const buyers = [
  { icon: Store, title: 'Cafes & Restaurants', text: 'Cream Deluxe is already popular on the counter — a pallet covers a high-turnover kitchen for months, not weeks.' },
  { icon: Boxes, title: 'Resellers', text: 'Buy at pallet rate, sell on as singles or cases — the per-canister cost only works at this volume.' },
  { icon: PartyPopper, title: 'Caterers & Event Suppliers', text: 'Weddings, festivals and multi-day events that go through hundreds of canisters in one booking.' },
];

const faqs = [
  {
    q: 'How much is a pallet of Cream Deluxe?',
    a: `A full Cream Deluxe 615g pallet is ${pallet.price}. That's ${pallet.boxes} boxes of ${pallet.canistersPerBox} canisters each — ${pallet.totalCanisters} canisters in total, around ${pallet.netWeightKg}kg of net product.`,
  },
  {
    q: 'How many canisters are in a Cream Deluxe pallet?',
    a: `${pallet.totalCanisters} canisters — ${pallet.boxes} boxes, ${pallet.canistersPerBox} canisters (cases) per box, all 615g. That works out to roughly ${pallet.pricePerBox} per box, or ${pallet.pricePerCanister} per canister.`,
  },
  {
    q: 'Is pallet pricing actually cheaper per canister than a case?',
    a: `Yes — ${pallet.pricePerCanister} per canister at pallet volume versus roughly £21.67 per canister buying a Case of 6 (${PRICES.case}). A case and a pallet are built from the same 6-canister box; the pallet price spreads freight and packaging overhead across ${pallet.totalCanisters} canisters instead of 6, which is why the per-unit cost drops this much.`,
  },
  {
    q: 'How is a pallet delivered?',
    a: 'Pallet orders go by scheduled freight, not the 25–45 minute courier network used for single canisters and cases. Confirm your delivery address and timing directly in Live Chat and we\'ll give you a real dispatch window for your location.',
  },
  {
    q: 'Is pallet-quantity Cream Deluxe the same quality as a single canister?',
    a: 'Yes. Every canister we supply, at any order size, is 99.9% pure, food-grade nitrous oxide, TUV certified and quality-tested before it leaves our hub — the same standard whether you order one canister or a full pallet.',
  },
  {
    q: 'I don\'t need a full pallet — what else is available?',
    a: `If a full pallet is more than you need, the Case of 6 (${PRICES.case}) is the next tier down, or see our Wholesale & Bulk guide for quantities in between a case and a pallet.`,
  },
  {
    q: 'How do I order a Cream Deluxe pallet?',
    a: 'Pallet orders are placed via Live Chat. Tell our team you want a Cream Deluxe pallet and your delivery address, and we\'ll confirm pricing, payment and a dispatch window directly in the chat.',
  },
];

export default async function CreamDeluxePalletPage() {
  const reviewStats = await getReviewStatsSummary().catch(() => null);
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'Wholesale & Bulk', path: '/buy/wholesale' },
    { name: 'Cream Deluxe Pallet', path: '/buy/cream-deluxe-pallet' },
  ]);
  const productJsonLd = buildBuyProductJsonLd({
    name: `Cream Deluxe 615g Pallet (${pallet.totalCanisters} Canisters)`,
    description: `Full Cream Deluxe 615g pallet — ${pallet.boxes} boxes, ${pallet.canistersPerBox} canisters per box, ${pallet.totalCanisters} canisters total. TUV certified, food-grade N2O.`,
    path: '/buy/cream-deluxe-pallet',
    price: pallet.price.replace(/[^0-9.]/g, ''),
    sku: 'CDL-615G-PALLET-504',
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
            { label: 'Wholesale & Bulk', href: '/buy/wholesale' },
            { label: 'Cream Deluxe Pallet' },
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
                  {pallet.boxes} boxes · {pallet.totalCanisters} canisters
                </span>
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
                CREAM DELUXE 615G <br />
                <span className="text-foreground italic">PALLET</span>
              </h1>
              <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed mb-8">
                A full pallet of genuine Cream Deluxe 615g canisters — {pallet.boxes} boxes of{' '}
                {pallet.canistersPerBox}, {pallet.totalCanisters} canisters in total, for cafes,
                resellers and caterers ordering at volume.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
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
            </div>
            <div className="relative aspect-[4/3] lg:aspect-square rounded-lg sm:rounded-xl overflow-hidden shadow-2xl/60">
              <Image
                src={heroPhoto}
                alt="Cream Deluxe 615g wholesale pallet"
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
                  {pallet.price} / pallet
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* ── WHAT'S ON THE PALLET ── */}
        <section className="mb-16 sm:mb-20 bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            What&apos;s On The Pallet
          </h2>
          <p className="text-muted-foreground font-medium leading-relaxed max-w-3xl mb-8">
            One Cream Deluxe 615g pallet is {pallet.boxes} boxes, {pallet.canistersPerBox} canisters
            per box — {pallet.totalCanisters} canisters total, around {pallet.netWeightKg}kg of net
            product. Every canister is the same 615g Cream Deluxe sold as a single or in a case of 6
            elsewhere on this site, just packed and priced at pallet volume.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">
            <div className="bg-card p-4 sm:p-6 rounded-md shadow-sm border border-border text-center">
              <div className="text-2xl sm:text-3xl font-black text-foreground mb-1 leading-none">{pallet.boxes}</div>
              <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Boxes</div>
            </div>
            <div className="bg-card p-4 sm:p-6 rounded-md shadow-sm border border-border text-center">
              <div className="text-2xl sm:text-3xl font-black text-foreground mb-1 leading-none">{pallet.canistersPerBox}</div>
              <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Per Box</div>
            </div>
            <div className="bg-card p-4 sm:p-6 rounded-md shadow-sm border border-border text-center">
              <div className="text-2xl sm:text-3xl font-black text-foreground mb-1 leading-none">{pallet.totalCanisters}</div>
              <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Canisters</div>
            </div>
            <div className="bg-card p-4 sm:p-6 rounded-md shadow-sm border border-border text-center">
              <div className="text-2xl sm:text-3xl font-black text-foreground mb-1 leading-none">{pallet.netWeightKg}kg</div>
              <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Net Weight</div>
            </div>
          </div>
        </section>

        {/* ── PRICING BREAKDOWN ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-2">
            Why The Pallet Rate Is Lower Per Canister
          </h2>
          <p className="text-muted-foreground font-medium mb-8 max-w-2xl">
            Same 6-canister box at every tier — the pallet price spreads freight and packaging
            overhead across {pallet.totalCanisters} canisters instead of 6, which is what moves the
            per-canister cost down this much.
          </p>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse">
              <thead>
                <tr className="text-left">
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Tier</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Volume</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Price</th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Per Canister</th>
                </tr>
              </thead>
              <tbody>
                {pricingSteps.map((step) => (
                  <tr key={step.tier} className="hover:bg-card transition-colors">
                    <td className="p-4 border-b border-border font-black text-foreground uppercase tracking-tight">{step.tier}</td>
                    <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium">{step.units}</td>
                    <td className="p-4 border-b border-border text-sm font-black text-foreground">{step.price}</td>
                    <td className="p-4 border-b border-border text-sm font-black text-foreground">{step.perCanister}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ── WHO THIS IS FOR ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Built For Volume Buyers
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
            {buyers.map((b) => (
              <div key={b.title} className="bg-card border border-border rounded-[1.5rem] p-6 shadow-sm">
                <b.icon className="h-7 w-7 text-foreground mb-4" />
                <h3 className="font-black text-foreground uppercase tracking-tight text-base mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground font-medium leading-relaxed">{b.text}</p>
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground font-medium mt-6">
            Ordering for everyday individual use? A single canister ({PRICES.single}) or Case of 6
            ({PRICES.case}) is the better fit — see our{' '}
            <Link href="/buy/cream-chargers" className="text-foreground font-bold hover:underline">
              Cream Chargers buying guide
            </Link>
            .
          </p>
        </section>

        {/* ── GALLERY ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6">
            From Our Warehouse
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {galleryPhotos.map((photo) => (
              <div key={photo} className="relative aspect-square rounded-[1.25rem] overflow-hidden border border-border shadow-sm">
                <Image
                  src={photo}
                  alt="Cream Deluxe pallet and wholesale stock in our warehouse"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </section>

        {/* ── DELIVERY / COMPLIANCE ── */}
        <section className="mb-16 sm:mb-20 bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            Delivery &amp; Compliance
          </h2>
          <div className="space-y-4 text-muted-foreground font-medium leading-relaxed max-w-3xl">
            <p>
              Pallet orders are scheduled freight, not the 25–45 minute courier network we use for
              single canisters and cases. Confirm your delivery address in Live Chat and we&apos;ll
              give you a real dispatch window for your location before you commit.
            </p>
            <p>
              Every canister we supply, at any order size, is 99.9% pure, food-grade nitrous oxide,
              TUV certified and quality-tested before it leaves our hub — the same standard whether
              you order a single canister or a full pallet.
            </p>
          </div>
        </section>

        {/* ── TRUST STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16 sm:mb-20">
          {[
            { icon: Truck, label: 'Scheduled Freight', sub: 'UK-wide' },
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
            Cream Deluxe Pallet FAQs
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
            <Link href="/buy/cream-chargers" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              <Package className="h-3.5 w-3.5" /> Cream Chargers <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/smartwhip-pallet" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              SmartWhip Pallet <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/wholesale" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              <Store className="h-3.5 w-3.5" /> Wholesale &amp; Bulk <ChevronRight className="h-3.5 w-3.5" />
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
            Ready to order a pallet?
          </h2>
          <p className="text-muted-foreground font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            {pallet.price} for {pallet.totalCanisters} canisters. Confirm your delivery address and
            we&apos;ll give you a real dispatch window, right there in Live Chat.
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
