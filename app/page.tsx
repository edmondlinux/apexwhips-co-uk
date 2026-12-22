'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import {
  MapPin,
  Search,
  ChevronRight,
  Truck,
  ShieldCheck,
  Clock,
  PackageCheck,
  ArrowRight,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Logo } from '@/components/layout/Logo';
import { Footer } from '@/components/layout/Footer';
import { getAllTowns, getTownRecommendations } from '@/services/town.service';
import { pickTaggedPhoto, photoUrl } from '@/lib/photo-catalog';
import { PRICES, TOWNS_PER_PAGE_HOME } from '@/constants';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import type { Town } from '@/types';
import { isUKPostcode, postcodeToSlug, placeToSlug } from '@/lib/postcode';
import { useUKPlacesSearch } from '@/hooks/useUKPlacesSearch';

const ASSURANCES = [
  { icon: Truck, label: 'Rapid dispatch', sub: 'Typically 25–45 min' },
  { icon: ShieldCheck, label: 'TÜV certified', sub: '99.9% food grade' },
  { icon: Clock, label: '24/7 ordering', sub: 'Including bank holidays' },
  { icon: PackageCheck, label: 'UK stock', sub: 'Held in UK warehouses' },
];

const RANGE = [
  {
    name: 'SmartWhip 640g',
    blurb: 'The industry-standard high-capacity cylinder for professional whippers.',
    href: '/buy/smartwhip',
    price: PRICES.single,
    priceLabel: 'per cylinder',
    query: { brand: 'smartwhip', packType: 'single', heroCandidate: true } as const,
  },
  {
    name: 'FastGas 640g',
    blurb: 'Same food-grade standard, often keener pricing on bulk quantities.',
    href: '/buy/fast-gas',
    price: PRICES.single,
    priceLabel: 'per cylinder',
    query: { brand: 'fastgas' } as const,
  },
  {
    name: 'Wholesale pallets',
    blurb: 'Pallet quantities on scheduled freight for kitchens and distributors.',
    href: '/buy/wholesale',
    price: 'POA',
    priceLabel: 'trade pricing',
    query: { packType: 'pallet' } as const,
  },
];

/** One row in the town/postcode suggestion dropdown. */
function SuggestionRow({
  href,
  title,
  meta,
  onNavigate,
}: {
  href: string;
  title: string;
  meta: string;
  onNavigate: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onNavigate}
      className="flex min-h-[52px] items-center gap-3 border-b border-ink-800 px-4 py-2.5 transition-colors duration-150 last:border-b-0 hover:bg-ink-800"
    >
      <MapPin className="h-4 w-4 shrink-0 text-brand-500" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block truncate text-sm font-semibold text-ink-50">{title}</span>
        <span className="block truncate text-[10px] font-bold uppercase tracking-widest text-ink-500">
          {meta}
        </span>
      </span>
    </Link>
  );
}

export default function HomePage() {
  const [visibleTowns, setVisibleTowns] = useState(TOWNS_PER_PAGE_HOME);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const towns: Town[] = useMemo(() => getAllTowns(), []);

  const filteredTowns = useMemo(
    () => towns.filter((t) => t.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery, towns]
  );

  const recommendations = useMemo(() => getTownRecommendations(searchQuery), [searchQuery]);

  const postcodeMatch = useMemo(() => {
    const q = searchQuery.trim();
    if (!q || !isUKPostcode(q)) return null;
    return { slug: postcodeToSlug(q), label: q.toUpperCase() };
  }, [searchQuery]);

  const { places: apiPlaces, isLoading: placesLoading } = useUKPlacesSearch(
    postcodeMatch ? '' : searchQuery
  );

  // Infinite scroll for the town grid.
  useEffect(() => {
    let rafId: number;
    const handleScroll = () => {
      rafId = requestAnimationFrame(() => {
        const nearBottom =
          window.innerHeight + document.documentElement.scrollTop + 300 >=
          document.documentElement.offsetHeight;
        if (nearBottom && visibleTowns < filteredTowns.length && !loading) {
          setLoading(true);
          window.setTimeout(() => {
            setVisibleTowns((prev) => prev + TOWNS_PER_PAGE_HOME);
            setLoading(false);
          }, 350);
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [visibleTowns, loading, filteredTowns.length]);

  // Dismiss the suggestion dropdown on outside click / Escape.
  useEffect(() => {
    if (!showSuggestions) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!searchWrapRef.current?.contains(e.target as Node)) setShowSuggestions(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowSuggestions(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKey);
    };
  }, [showSuggestions]);

  const displayedTowns = filteredTowns.slice(0, visibleTowns);
  // The only studio-lit shot in the catalogue — shot on black, so it reads
  // as one piece with the dark canvas instead of a pasted-in rectangle.
  const heroPhoto = photoUrl('fastgas/multi-pack/fastgas-cream-charger-cylinders-pair-studio.jpg');

  const hasSuggestions =
    recommendations.length > 0 || apiPlaces.length > 0 || !!postcodeMatch || placesLoading;

  return (
    <div className="flex min-h-screen flex-col bg-ink-900">
      {/* ─────────────────────────── Header ─────────────────────────── */}
      <header className="sticky top-0 z-50 border-b border-ink-800 bg-ink-900/85 backdrop-blur-xl">
        <div className="shell flex h-20 items-center justify-between gap-4">
          <Logo />

          <nav aria-label="Primary" className="hidden items-center gap-7 lg:flex">
            {[
              { label: 'Shop', href: '/shop' },
              { label: 'Products', href: '/buy' },
              { label: 'Wholesale', href: '/buy/wholesale' },
              { label: 'Delivery', href: '/buy/delivery' },
              { label: 'Track', href: '/track' },
            ].map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-xs font-bold uppercase tracking-[0.18em] text-ink-400 transition-colors duration-150 hover:text-brand-500"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <div className="hidden flex-col items-end sm:flex">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-ink-500">
                From
              </span>
              <span className="text-sm font-bold text-ink-50">
                {PRICES.single}
                <span className="font-medium text-ink-500"> single</span>
                <span className="mx-1.5 text-ink-700">/</span>
                <span className="text-brand-500">{PRICES.case}</span>
                <span className="font-medium text-ink-500"> case</span>
              </span>
            </div>

            <a
              href={LIVE_CHAT_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-accent hidden sm:inline-flex"
            >
              Order now
            </a>
          </div>
        </div>
      </header>

      <main id="main" className="flex-grow">
        {/* ─────────────────────────── Hero ─────────────────────────── */}
        <section className="bg-grid relative overflow-hidden border-b border-ink-800">
          {/* Warm ambient wash behind the product. */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-[-10%] top-[-20%] h-[55%] w-[55%] rounded-full bg-brand-500/10 blur-[140px]"
          />

          <div className="shell relative grid items-center gap-12 py-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-24">
            <div data-reveal>
              <p className="eyebrow mb-6">
                <span className="relative flex h-2 w-2" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-500" />
                </span>
                UK dispatch active
              </p>

              <h1 className="display-1 mb-6 text-ink-50">
                Same-day
                <br />
                cylinder
                <br />
                <span className="text-gradient-brand">delivery.</span>
              </h1>

              <p className="mb-9 max-w-xl text-lg leading-relaxed text-ink-400">
                ApexWhips supplies genuine SmartWhip, FastGas and Cream Deluxe cylinders to
                professional kitchens across the UK — single canisters through to wholesale
                pallets, dispatched from UK stock.
              </p>

              {/* Town / postcode finder — the primary action on this page. */}
              <div ref={searchWrapRef} className="relative mb-8 max-w-xl">
                <label htmlFor="town-search" className="sr-only">
                  Search your town or UK postcode
                </label>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <div className="relative flex-1">
                    <Search
                      className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-ink-500"
                      aria-hidden="true"
                    />
                    <input
                      id="town-search"
                      type="text"
                      autoComplete="off"
                      placeholder="Your town or postcode"
                      value={searchQuery}
                      onChange={(e) => {
                        setSearchQuery(e.target.value);
                        setShowSuggestions(true);
                      }}
                      onFocus={() => setShowSuggestions(true)}
                      className="field pl-11"
                    />
                  </div>
                  <Link href="/shop" className="btn btn-accent shrink-0">
                    Find my town
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {showSuggestions && searchQuery && hasSuggestions && (
                  <div className="surface-raised absolute left-0 right-0 top-full z-50 mt-2 max-h-80 overflow-y-auto p-0">
                    {postcodeMatch && (
                      <SuggestionRow
                        href={`/towns/${postcodeMatch.slug}`}
                        title={postcodeMatch.label}
                        meta="UK postcode area"
                        onNavigate={() => setShowSuggestions(false)}
                      />
                    )}
                    {recommendations.map((rec) => (
                      <SuggestionRow
                        key={rec.id}
                        href={`/towns/${rec.id}`}
                        title={rec.name}
                        meta={rec.admin}
                        onNavigate={() => setShowSuggestions(false)}
                      />
                    ))}
                    {apiPlaces.map((place) => (
                      <SuggestionRow
                        key={place.code}
                        href={`/towns/${placeToSlug(place)}`}
                        title={place.name_1}
                        meta={place.county_unitary || place.region}
                        onNavigate={() => setShowSuggestions(false)}
                      />
                    ))}
                    {placesLoading && recommendations.length === 0 && (
                      <p className="px-4 py-3 text-center text-xs text-ink-500">
                        Searching UK locations…
                      </p>
                    )}
                  </div>
                )}
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="chip chip-accent">18+ trade &amp; culinary only</span>
                <span className="chip">Food-grade N₂O</span>
                <span className="chip">No account needed</span>
              </div>
            </div>

            {/* Product hero */}
            <div className="relative" data-reveal data-reveal-delay="120">
              <div className="product-media product-media--studio glow-brand relative mx-auto aspect-square w-full max-w-lg overflow-hidden rounded-2xl border border-ink-700 bg-ink-950">
                <Image
                  src={heroPhoto}
                  alt="A pair of FastGas 640g food-grade nitrous oxide cylinders"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-contain p-6"
                />
                <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-500">
                      In stock now
                    </p>
                    <p className="font-display text-2xl font-extrabold tracking-tight text-ink-50">
                      FastGas 640g
                    </p>
                  </div>
                  <p className="font-display text-3xl font-extrabold text-ink-50">
                    {PRICES.single}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ──────────────────────── Assurances ──────────────────────── */}
        <section className="border-b border-ink-800 bg-ink-950">
          <div className="shell grid grid-cols-2 gap-x-6 gap-y-8 py-12 md:grid-cols-4">
            {ASSURANCES.map(({ icon: Icon, label, sub }) => (
              <div key={label} className="flex flex-col gap-3" data-reveal>
                <Icon className="h-6 w-6 text-brand-500" aria-hidden="true" />
                <div>
                  <p className="text-sm font-bold text-ink-50">{label}</p>
                  <p className="text-xs text-ink-500">{sub}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ────────────────────────── Range ─────────────────────────── */}
        <section className="border-b border-ink-800 py-20 lg:py-24">
          <div className="shell">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-3">The range</p>
                <h2 className="display-2 text-ink-50">Choose your cylinder</h2>
              </div>
              <Link
                href="/buy"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-500 transition-colors duration-150 hover:text-brand-400"
              >
                All products
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid gap-6 md:grid-cols-3">
              {RANGE.map((item, i) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="surface card-interactive group flex flex-col overflow-hidden"
                  data-reveal
                  data-reveal-delay={i * 80}
                >
                  <div className="product-media relative aspect-[4/3] overflow-hidden border-b border-ink-700">
                    <Image
                      src={pickTaggedPhoto(item.name, item.query)}
                      alt={item.name}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="display-3 mb-2 text-ink-50">{item.name}</h3>
                    <p className="mb-6 flex-1 text-sm leading-relaxed text-ink-400">
                      {item.blurb}
                    </p>
                    <div className="flex items-end justify-between border-t border-ink-700 pt-5">
                      <span>
                        <span className="block font-display text-2xl font-extrabold text-ink-50">
                          {item.price}
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-widest text-ink-500">
                          {item.priceLabel}
                        </span>
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-brand-500">
                        View
                        <ChevronRight
                          className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* ───────────────────── Why SmartWhip ──────────────────────── */}
        <section className="border-b border-ink-800 bg-ink-950 py-20 lg:py-24">
          <div className="shell grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div data-reveal>
              <p className="eyebrow mb-3">Specification</p>
              <h2 className="display-2 mb-6 text-ink-50">Why SmartWhip?</h2>
              <p className="mb-6 leading-relaxed text-ink-400">
                SmartWhip is the industry standard for high-capacity cream chargers. A single
                640g cylinder replaces roughly 80 traditional 8g bulbs — far less packaging
                waste, far fewer changeovers mid-service.
              </p>
              <ul className="space-y-3">
                {[
                  '99.9% pure, food-grade nitrous oxide (E942)',
                  '640g and 2kg cylinders, cases and pallets',
                  'Compatible with all standard pressure regulators',
                  'TÜV certified and fully traceable batches',
                ].map((point) => (
                  <li key={point} className="flex gap-3 text-sm text-ink-300">
                    <ShieldCheck
                      className="mt-0.5 h-4 w-4 shrink-0 text-brand-500"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface p-7" data-reveal data-reveal-delay="100">
              <h3 className="display-3 mb-3 text-ink-50">FastGas &amp; Cream Deluxe</h3>
              <p className="mb-7 text-sm leading-relaxed text-ink-400">
                Alongside SmartWhip we stock FastGas and Cream Deluxe. From single canisters to
                wholesale pallets, ask our team which brand is in stock fastest for your area.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { size: '640g', label: 'Standard size' },
                  { size: '2kg', label: 'Master size' },
                ].map((s) => (
                  <div
                    key={s.size}
                    className="rounded-md border border-ink-700 bg-ink-900 p-5 text-center"
                  >
                    <span className="block font-display text-3xl font-extrabold text-brand-500">
                      {s.size}
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-ink-500">
                      {s.label}
                    </span>
                  </div>
                ))}
              </div>
              <Link href="/buy/compare" className="btn btn-ghost mt-6 w-full">
                Compare brands
              </Link>
            </div>
          </div>
        </section>

        {/* ──────────────────────── Town grid ───────────────────────── */}
        <section className="py-20 lg:py-24">
          <div className="shell">
            <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="eyebrow mb-3">Local supply</p>
                <h2 className="display-2 text-ink-50">Delivery locations</h2>
              </div>
              <p className="text-sm text-ink-500">
                {filteredTowns.length.toLocaleString()} UK towns and cities covered
              </p>
            </div>

            {postcodeMatch && (
              <Link
                href={`/towns/${postcodeMatch.slug}`}
                className="surface card-interactive group mb-8 flex items-center gap-4 p-5"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-md bg-brand-500">
                  <MapPin className="h-5 w-5 text-ink-900" aria-hidden="true" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block text-[10px] font-bold uppercase tracking-widest text-brand-500">
                    UK postcode area
                  </span>
                  <span className="block font-display text-xl font-extrabold text-ink-50">
                    {postcodeMatch.label}
                  </span>
                </span>
                <ChevronRight
                  className="h-5 w-5 shrink-0 text-brand-500 transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            )}

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {displayedTowns.map((town, i) => (
                <Link
                  href={`/towns/${town.id}`}
                  key={town.id}
                  className="surface card-interactive group flex flex-col overflow-hidden"
                  data-reveal
                  data-reveal-delay={(i % 4) * 70}
                >
                  <div className="product-media relative aspect-[4/5] overflow-hidden">
                    <Image
                      // Seeded by town id so each town keeps a distinct, stable photo.
                      src={pickTaggedPhoto(town.id, { brand: 'smartwhip' })}
                      alt={`SmartWhip cylinders delivered in ${town.name}`}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/35 to-transparent"
                    />

                    <span className="chip chip-accent absolute right-4 top-4 backdrop-blur-sm">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-success"
                        aria-hidden="true"
                      />
                      In stock
                    </span>

                    <span className="absolute inset-x-5 bottom-5">
                      <span className="mb-1.5 flex items-center gap-1.5 text-brand-500">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        <span className="text-[10px] font-bold uppercase tracking-[0.25em]">
                          {town.admin}
                        </span>
                      </span>
                      <span className="block font-display text-2xl font-extrabold uppercase leading-none tracking-[-0.03em] text-ink-50">
                        {town.name}
                      </span>
                    </span>
                  </div>

                  <div className="flex flex-col gap-3 p-5">
                    <span className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-ink-500">
                        Single
                      </span>
                      <span className="font-display text-lg font-extrabold text-ink-50">
                        {PRICES.single}
                      </span>
                    </span>
                    <span className="hairline" />
                    <span className="flex items-center justify-between">
                      <span className="text-[10px] font-bold uppercase tracking-widest text-ink-500">
                        Case pack
                      </span>
                      <span className="font-display text-lg font-extrabold text-brand-500">
                        {PRICES.case}
                      </span>
                    </span>

                    {/* Visual CTA only — the whole card is already the link, so
                        a nested <button> here would be invalid markup. */}
                    <span className="btn btn-accent mt-2 w-full">
                      Order now
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            {displayedTowns.length === 0 && (
              <p className="py-12 text-center text-ink-400">
                No towns match &quot;{searchQuery}&quot;. Try a different name or postcode.
              </p>
            )}

            {loading && (
              <div className="mt-16 flex justify-center gap-2" aria-live="polite">
                <span className="sr-only">Loading more towns</span>
                <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-brand-500" />
                <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-brand-500 [animation-delay:-.15s]" />
                <span className="h-2.5 w-2.5 animate-bounce rounded-full bg-brand-500 [animation-delay:-.3s]" />
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer variant="full" />
    </div>
  );
}
