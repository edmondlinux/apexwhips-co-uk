import type { Metadata } from 'next';
import Link from 'next/link';
import {
  MessageCircle,
  ChevronRight,
  ShieldCheck,
  Truck,
  Clock,
  Star,
  Package,
  Wind,
  Layers,
  Beaker,
  ArrowLeftRight,
  Scale,
  ChefHat,
} from 'lucide-react';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { buildBuyFaqJsonLd } from '@/lib/buy-seo';
import { getReviewStatsSummary } from '@/lib/reviews/repository';

const BASE_URL = process.env.BASE_URL || 'https://www.apexwhips.co.uk';

export const metadata: Metadata = {
  title: 'Buy SmartWhip, FastGas & Cream Chargers UK | ApexWhips',
  description:
    'Genuine SmartWhip, FastGas, Cream Deluxe and wholesale cream chargers with UK-wide same-day delivery. Compare products, sizes and bulk pricing, then order via Live Chat.',
  alternates: {
    canonical: '/buy',
  },
  keywords: [
    'buy smartwhip',
    'smartwhip uk',
    'smartwhips uk',
    'buy cream chargers',
    'cream chargers uk',
    'buy fast gas',
    'nitrous oxide uk',
    'cream charger wholesale',
  ],
  openGraph: {
    title: 'Buy SmartWhip, FastGas & Cream Chargers UK | ApexWhips',
    description:
      'Genuine SmartWhip, FastGas, Cream Deluxe and wholesale cream chargers with UK-wide same-day delivery.',
    images: ['/og_image/og_image.jpeg'],
  },
};

const guides = [
  {
    href: '/buy/smartwhip',
    icon: Package,
    title: 'SmartWhip',
    text: 'The industry-leading 640g & 2kg canister. Sizes, pricing and where to buy genuine stock.',
  },
  {
    href: '/buy/fast-gas',
    icon: Wind,
    title: 'FastGas',
    text: 'FastGas 640g & 2kg cylinders compared to SmartWhip, with the UK delivery.',
  },
  {
    href: '/buy/cream-chargers',
    icon: Beaker,
    title: 'Cream Chargers',
    text: 'Every brand we stock explained — SmartWhip, FastGas, Cream Deluxe and GoldWhip.',
  },
  {
    href: '/buy/nitrous-oxide',
    icon: ShieldCheck,
    title: 'Nitrous Oxide (N2O)',
    text: 'What food-grade N2O is, how it is regulated in the UK, and how we stay compliant.',
  },
  {
    href: '/buy/wholesale',
    icon: Layers,
    title: 'Wholesale & Bulk',
    text: 'Pallet and case pricing for cafes, restaurants, event caterers and resellers.',
  },
];

const resources = [
  {
    href: '/buy/reviews',
    icon: Star,
    title: 'Reviews',
    text: 'Rated 4.9/5 by UK customers — see why.',
  },
  {
    href: '/buy/compare',
    icon: ArrowLeftRight,
    title: 'Compare Brands',
    text: 'SmartWhip vs FastGas vs Cream Deluxe vs GoldWhip.',
  },
  {
    href: '/buy/delivery',
    icon: Truck,
    title: 'Delivery Info',
    text: 'Coverage, timing and how ordering via Live Chat works.',
  },
  {
    href: '/buy/is-smartwhip-legal',
    icon: Scale,
    title: 'Is It Legal?',
    text: 'UK nitrous oxide law and our compliance process, explained.',
  },
  {
    href: '/buy/how-to-use-a-cream-whipper',
    icon: ChefHat,
    title: 'How To Use A Cream Whipper',
    text: 'Step-by-step charging guide, plus uses beyond whipped cream.',
  },
];

const libraryGroups = [
  {
    icon: Package,
    title: 'Products & Comparisons',
    text: 'Brand, size, regulator and value guides for informed culinary purchasing.',
    links: [
      { href: '/buy/cream-deluxe', label: 'Cream Deluxe' },
      { href: '/buy/goldwhip', label: 'GoldWhip' },
      { href: '/buy/cream-charger-sizes', label: 'Charger sizes' },
      { href: '/buy/best-cream-chargers-uk', label: 'Best cream chargers UK' },
      { href: '/buy/cream-charger-regulator-compatibility', label: 'Regulator compatibility' },
      { href: '/buy/how-many-cream-chargers-do-i-need', label: 'Yield & cost planning' },
    ],
  },
  {
    icon: ChefHat,
    title: 'Kitchen Knowledge',
    text: 'Practical culinary education, recipes, techniques and fault-finding.',
    links: [
      { href: '/buy/what-are-cream-chargers', label: 'What are cream chargers?' },
      { href: '/buy/n2o-vs-co2', label: 'N2O vs CO2' },
      { href: '/buy/cream-whipper-troubleshooting', label: 'Whipper troubleshooting' },
      { href: '/buy/cream-charger-recipes', label: 'Recipe hub' },
      { href: '/buy/cocktail-foam-recipes', label: 'Cocktail foams' },
      { href: '/buy/espuma-and-molecular-gastronomy', label: 'Espumas & molecular gastronomy' },
    ],
  },
  {
    icon: ShieldCheck,
    title: 'Safety & Responsibility',
    text: 'Food-grade specifications, secure storage, recycling and current UK terminology.',
    links: [
      { href: '/buy/food-grade-nitrous-oxide-e942', label: 'Food-grade N2O & E942' },
      { href: '/buy/store-cream-chargers-safely', label: 'Safe storage' },
      { href: '/buy/recycle-cream-chargers', label: 'Recycling & disposal' },
      { href: '/buy/nitrous-oxide-terms-and-uk-law', label: 'Nangs, NOS, whippets & UK law' },
    ],
  },
  {
    icon: Layers,
    title: 'Business Use Cases',
    text: 'Planning and procurement guides for legitimate professional food-service buyers.',
    links: [
      { href: '/buy/cream-chargers-for-catering', label: 'For caterers' },
      { href: '/buy/cream-chargers-for-cafes', label: 'For cafés' },
      { href: '/buy/cream-chargers-for-restaurants', label: 'For restaurants' },
      { href: '/buy/cream-chargers-for-bars', label: 'For cocktail bars' },
    ],
  },
];

const faqs = [
  {
    q: 'Is ApexWhips a legitimate supplier?',
    a: 'Yes. ApexWhips is a UK-based supplier of genuine, TUV-certified food-grade nitrous oxide cream chargers, rated 4.9/5 by customers. We operate a dedicated dispatch network and every order is confirmed directly with our team before it ships.',
  },
  {
    q: 'How do I place an order?',
    a: 'Every order is placed via Live Chat. Open the chat, tell our team what you would like to order and your delivery address, and we will confirm pricing, availability and your ETA directly in the conversation.',
  },
  {
    q: 'Which areas do you deliver to?',
    a: 'We deliver same-day across the whole of the UK. Use our town finder to check delivery times for your specific area, or just ask via Live Chat.',
  },
  {
    q: 'Do you offer wholesale or bulk pricing?',
    a: 'Yes. Cafes, restaurants, caterers and resellers can order cases and pallets at wholesale rates — see our Wholesale & Bulk guide for details, or ask our team directly via Live Chat.',
  },
];

export default async function BuyHubPage() {
  const reviewStats = await getReviewStatsSummary().catch(() => null);
  const faqJsonLd = buildBuyFaqJsonLd(faqs);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: BASE_URL },
              { '@type': 'ListItem', position: 2, name: 'Buying Guide', item: `${BASE_URL}/buy` },
            ],
          }),
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">
        <Breadcrumbs items={[{ label: 'Home', href: '/' }, { label: 'Buying Guide' }]} />

        {/* ── HERO ── */}
        <div className="relative mb-14 sm:mb-16">
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-brand-500/15 blur-[100px] rounded-full -z-10 opacity-50" />
          <div className="max-w-3xl">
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
                <Clock className="h-3.5 w-3.5" />
                Same-day UK delivery
              </span>
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-ink-50 tracking-tight leading-[0.95] sm:leading-[0.9] mb-5 sm:mb-6">
              BUY SMARTWHIP, FASTGAS <br />
              <span className="text-brand-500 italic">& CREAM CHARGERS</span>
            </h1>
            <p className="text-base sm:text-xl text-ink-400 font-medium leading-relaxed mb-8">
              ApexWhips supplies genuine, food-grade nitrous oxide cream chargers across the
              UK — from single canisters to wholesale pallets. Pick a guide below to
              compare sizes and pricing, then order directly via Live Chat.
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
        </div>

        {/* ── GUIDE CARDS ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16 sm:mb-20">
          {guides.map((guide) => (
            <Link
              key={guide.href}
              href={guide.href}
              className="group bg-ink-850 border border-ink-700 rounded-lg p-8 hover:border-brand-700/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="bg-brand-500/10 group-hover:bg-brand-500 rounded-md p-3 w-fit mb-6 transition-colors">
                <guide.icon className="h-6 w-6 text-brand-500 group-hover:text-ink-50 transition-colors" />
              </div>
              <h2 className="text-xl font-black uppercase tracking-tight text-ink-50 mb-2">
                {guide.title}
              </h2>
              <p className="text-sm text-ink-400 font-medium leading-relaxed mb-6">{guide.text}</p>
              <div className="flex items-center gap-1 text-brand-500 text-xs font-black uppercase tracking-widest">
                Read the guide
                <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          ))}
        </div>

        {/* ── BUYER RESOURCES ── */}
        <div className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ink-50 tracking-tight uppercase mb-6 sm:mb-8">
            Buyer Resources
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {resources.map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group bg-ink-850 border border-ink-700 rounded-lg p-8 hover:border-brand-700/50 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="bg-brand-500/10 group-hover:bg-brand-500 rounded-md p-3 w-fit mb-6 transition-colors">
                  <r.icon className="h-6 w-6 text-brand-500 group-hover:text-ink-50 transition-colors" />
                </div>
                <h2 className="text-xl font-black uppercase tracking-tight text-ink-50 mb-2">
                  {r.title}
                </h2>
                <p className="text-sm text-ink-400 font-medium leading-relaxed mb-6">{r.text}</p>
                <div className="flex items-center gap-1 text-brand-500 text-xs font-black uppercase tracking-widest">
                  Read more
                  <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* ── COMPLETE CONTENT LIBRARY ── */}
        <section className="mb-16 sm:mb-20">
          <div className="max-w-3xl mb-7 sm:mb-9">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-ink-50 tracking-tight uppercase">
              Complete Culinary Resource Library
            </h2>
            <p className="mt-3 text-sm sm:text-base font-medium leading-relaxed text-ink-400">
              Explore product comparisons, professional kitchen techniques, business planning
              and responsible-use guidance. Each topic has one dedicated page to avoid
              duplicate or competing search content.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6">
            {libraryGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-lg border border-ink-700 bg-ink-850 p-6 sm:p-8"
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 rounded-md bg-brand-500 p-3 text-ink-900">
                    <group.icon className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-black uppercase tracking-tight text-ink-50">
                      {group.title}
                    </h3>
                    <p className="mt-1 text-sm font-medium leading-relaxed text-ink-400">
                      {group.text}
                    </p>
                  </div>
                </div>
                <div className="mt-6 flex flex-wrap gap-2.5">
                  {group.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="inline-flex min-h-11 items-center gap-1.5 rounded-xl border border-ink-700 bg-ink-850 px-4 py-2 text-xs sm:text-sm font-bold text-ink-200 transition-colors hover:border-brand-600 hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                    >
                      {link.label}
                      <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── TRUST STRIP ── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16 sm:mb-20">
          {[
            { icon: Truck, label: 'Same-Day Dispatch', sub: '25–45 min average' },
            { icon: ShieldCheck, label: 'TUV Certified', sub: '100% genuine stock' },
            { icon: Clock, label: '24/7 Ordering', sub: 'Via Live Chat' },
            { icon: Star, label: '4.9/5 Rated', sub: 'By UK customers' },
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
            Common Questions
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
