import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  Truck,
  Clock,
  Star,
  ArrowLeftRight,
  Check,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd, buildBuyBreadcrumbJsonLd } from '@/lib/buy-seo';
import { BRANDS } from '@/lib/brands';
import { PRICES } from '@/constants';

export const metadata: Metadata = {
  title: 'SmartWhip vs FastGas vs Cream Deluxe vs GoldWhip — Compared',
  description:
    'SmartWhip, FastGas, Cream Deluxe and GoldWhip compared side by side — sizes, pricing and which to choose. All food-grade, TUV certified, same-day UK delivery.',
  alternates: {
    canonical: '/buy/compare',
  },
  keywords: [
    'smartwhip vs fastgas',
    'fast gas smartwhip',
    'smartwhip vs cream deluxe',
    'cream chargers compared',
    'best cream charger brand',
  ],
  openGraph: {
    title: 'SmartWhip vs FastGas vs Cream Deluxe vs GoldWhip — Compared',
    description: 'SmartWhip, FastGas, Cream Deluxe and GoldWhip compared side by side — sizes, pricing and which to choose.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const faqs = [
  {
    q: 'Is SmartWhip better than FastGas?',
    a: 'Not in any meaningful technical sense — both are 99.9% pure, food-grade N2O cylinders, TUV certified and quality-tested to the same standard. The practical difference is usually stock availability and, occasionally, price at bulk volumes. We stock both so you are never stuck waiting on one brand.',
  },
  {
    q: 'What is the difference between SmartWhip, FastGas, Cream Deluxe and GoldWhip?',
    a: 'They are different brands producing the same type of product: high-capacity nitrous oxide cylinders for professional cream whippers, in 640g and 2kg sizes. All the brands we stock meet the same food-grade purity and certification standard — the choice mostly comes down to availability and personal preference.',
  },
  {
    q: 'Which brand should I choose?',
    a: 'If you do not have a strong preference, ask our team via Live Chat which brand is fastest to dispatch in your area — that is usually the more practical deciding factor than the brand name itself.',
  },
  {
    q: 'Do all brands work with the same cream whipper?',
    a: 'Yes. All standard 640g and 2kg cream charger cylinders are compatible with standard professional cream whipper systems and pressure regulators, regardless of brand.',
  },
  {
    q: 'Is one brand cheaper than the others?',
    a: 'Pricing is broadly similar across brands at retail volume, single or case. At wholesale/pallet volumes, pricing can vary by brand and availability — ask via Live Chat for a like-for-like quote.',
  },
];

export default function BuyComparePage() {
  const faqJsonLd = buildBuyFaqJsonLd(faqs);
  const breadcrumbJsonLd = buildBuyBreadcrumbJsonLd([
    { name: 'Home', path: '/' },
    { name: 'Buying Guide', path: '/buy' },
    { name: 'Compare Brands', path: '/buy/compare' },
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
            { label: 'Compare Brands' },
          ]}
        />

        {/* ── HERO ── */}
        <div className="relative mb-14 sm:mb-16 max-w-3xl">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/15 blur-[100px] rounded-full -z-10 opacity-50" />
          <div className="inline-flex items-center gap-1.5 bg-primary/10 text-foreground border border-border/40 rounded-full px-3 py-1.5 text-[11px] font-black uppercase tracking-widest mb-6">
            <ArrowLeftRight className="h-3.5 w-3.5" />
            Brand Comparison
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-foreground tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
            SMARTWHIP VS FASTGAS <br />
            <span className="text-foreground italic">VS CREAM DELUXE</span>
          </h1>
          <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed mb-8">
            All the cream charger brands we stock meet the same food-grade purity standard.
            Here is how they actually compare, so you can choose with confidence.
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

        {/* ── COMPARISON TABLE ── */}
        <section className="mb-16 sm:mb-20 overflow-x-auto">
          <table className="w-full min-w-[560px] border-collapse">
            <thead>
              <tr className="text-left">
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Brand</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Sizes Available</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Food-Grade N2O</th>
                <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">Best For</th>
              </tr>
            </thead>
            <tbody>
              {BRANDS.map((b) => (
                <tr key={b.name} className="hover:bg-card transition-colors">
                  <td className="p-4 border-b border-border">
                    <Link href={b.href} className="font-black text-foreground uppercase tracking-tight hover:text-foreground transition-colors">
                      {b.name}
                    </Link>
                  </td>
                  <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium">{b.sizes}</td>
                  <td className="p-4 border-b border-border">
                    <Check className="h-4 w-4 text-foreground" />
                  </td>
                  <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium">{b.bestFor}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="text-sm text-muted-foreground font-medium mt-6">
            All brands: single from {PRICES.single}, case (6x) from {PRICES.case}. Wholesale and
            pallet pricing on our{' '}
            <Link href="/buy/wholesale" className="text-foreground font-bold hover:underline">
              Wholesale &amp; Bulk guide
            </Link>
            .
          </p>
        </section>

        {/* ── HOW TO CHOOSE ── */}
        <section className="mb-16 sm:mb-20 bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            How To Choose
          </h2>
          <div className="space-y-4 text-muted-foreground font-medium leading-relaxed max-w-3xl">
            <p>
              In practice, the brand matters less than you might expect. Every canister we
              supply — regardless of brand — is 99.9% pure, food-grade N2O, TUV certified and
              quality-tested to the same standard before dispatch.
            </p>
            <p>
              The more useful question is usually availability: some brands dispatch faster
              from certain hubs than others. If you are not particular about brand, just ask
              our team via Live Chat which one is fastest to reach you — that will get your
              order moving quicker than picking a brand first.
            </p>
          </div>
        </section>

        {/* ── TRUST STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-16 sm:mb-20">
          {[
            { icon: Truck, label: 'Same-Day Dispatch', sub: '25–45 min average' },
            { icon: ShieldCheck, label: 'TUV Certified', sub: 'Same standard, every brand' },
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
            Comparison FAQs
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
            <Link href="/buy/fast-gas" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              FastGas <ChevronRight className="h-3.5 w-3.5" />
            </Link>
            <Link href="/buy/how-to-use-a-cream-whipper" className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm">
              How To Use A Cream Whipper <ChevronRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </section>

        {/* ── CTA ── */}
        <div className="bg-secondary rounded-lg sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[150px] rounded-full opacity-20 -mr-48 -mt-48" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            Not sure which to pick?
          </h2>
          <p className="text-muted-foreground font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Ask our team via Live Chat — we&apos;ll recommend whichever brand is fastest to
            reach you.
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
