'use client';

import { useState, useEffect, useMemo, useRef } from 'react';
import { MapPin, Search, Truck, ShieldCheck, Clock, PackageCheck } from 'lucide-react';
import Link from 'next/link';

import { SiteHeader } from '@/components/layout/SiteHeader';
import { Footer } from '@/components/layout/Footer';
import { EditorialHero } from '@/components/sections/editorial-hero';
import { CategoryTileGrid, type CategoryTile } from '@/components/sections/category-tile-grid';
import { ImageWithText } from '@/components/sections/image-with-text';
import { MulticolumnSection } from '@/components/sections/multicolumn-section';
import { FaqSection } from '@/components/sections/faq-section';
import { buttonClassName } from '@/components/ui/button';

import { getAllTowns, getTownRecommendations } from '@/services/town.service';
import { pickTaggedPhoto, photoUrl } from '@/lib/photo-catalog';
import { PRICES, TOWNS_PER_PAGE_HOME } from '@/constants';
import { LIVE_CHAT_PATH } from '@/lib/jivo';
import { imageUrl } from '@/lib/image-url';
import type { Town } from '@/types';
import { isUKPostcode, postcodeToSlug, placeToSlug } from '@/lib/postcode';
import { useUKPlacesSearch } from '@/hooks/useUKPlacesSearch';

const ASSURANCES = [
  {
    icon: Truck,
    title: 'Rapid dispatch',
    body: 'Most UK orders land within 25–45 minutes of confirmation.',
  },
  {
    icon: ShieldCheck,
    title: 'TÜV certified',
    body: '99.9% pure, food-grade N₂O (E942) with traceable batches.',
  },
  {
    icon: Clock,
    title: 'Ordering around the clock',
    body: 'Our dispatch team runs 24/7, including bank holidays.',
  },
  {
    icon: PackageCheck,
    title: 'Held in UK stock',
    body: 'Stock sits in UK warehouses — no customs, no waiting.',
  },
];

const RANGE: CategoryTile[] = [
  {
    title: 'SmartWhip 640g',
    subtitle: 'Cylinder',
    meta: `From ${PRICES.single}`,
    href: '/buy/smartwhip',
    image: photoUrl('smartwhip/single/smartwhip-cylinder-held-dark-background.jpg'),
    imageAlt: 'SmartWhip 640g food-grade nitrous oxide cylinder',
  },
  {
    title: 'FastGas 640g',
    subtitle: 'Cylinder',
    meta: `From ${PRICES.single}`,
    href: '/buy/fast-gas',
    image: photoUrl('fastgas/multi-pack/fastgas-cream-charger-cylinders-pair-studio.jpg'),
    imageAlt: 'A pair of FastGas 640g nitrous oxide cylinders',
  },
  {
    title: 'Wholesale pallets',
    subtitle: 'Trade',
    meta: 'Pallet pricing',
    href: '/buy/wholesale',
    image: pickTaggedPhoto('home-range-pallet', { packType: 'pallet' }),
    imageAlt: 'Wrapped pallets of cream charger cylinders in a warehouse',
  },
];

const FAQS = [
  {
    question: 'How fast is delivery?',
    answer:
      'Most orders across the UK are delivered within 25–45 minutes of confirmation. Exact timing depends on your location and current demand — our team confirms your ETA in live chat before you commit.',
  },
  {
    question: 'Do I need an account to order?',
    answer:
      'No. Orders are placed directly through live chat, WhatsApp or Telegram. There is no cart, no sign-up and no stored card details.',
  },
  {
    question: 'What do you stock?',
    answer:
      'SmartWhip, FastGas, Cream Deluxe and GoldWhip in 640g and 2kg cylinders, from single canisters through to full pallets. All food-grade certified.',
  },
  {
    question: 'Is this legal to buy?',
    answer:
      'Yes, for culinary use. We supply food-grade nitrous oxide for charging professional cream whippers, to over-18s only. We do not supply for inhalation or any recreational purpose, which is a criminal offence in the UK.',
  },
];

export default function HomePage() {
  const [visibleTowns, setVisibleTowns] = useState(TOWNS_PER_PAGE_HOME);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const searchWrapRef = useRef<HTMLDivElement>(null);

  const towns: Town[] = useMemo(() => getAllTowns(), []);

  const filteredTowns = useMemo(
    () => towns.filter((t) => t.name.toLowerCase().includes(searchQuery.toLowerCase())),
    [searchQuery, towns],
  );

  const recommendations = useMemo(() => getTownRecommendations(searchQuery), [searchQuery]);

  const postcodeMatch = useMemo(() => {
    const q = searchQuery.trim();
    if (!q || !isUKPostcode(q)) return null;
    return { slug: postcodeToSlug(q), label: q.toUpperCase() };
  }, [searchQuery]);

  const { places: apiPlaces, isLoading: placesLoading } = useUKPlacesSearch(
    postcodeMatch ? '' : searchQuery,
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

  const townTiles: CategoryTile[] = useMemo(
    () =>
      filteredTowns.slice(0, visibleTowns).map((town) => ({
        title: town.name,
        subtitle: town.admin,
        href: `/towns/${town.id}`,
        // Seeded by town id so each tile keeps a stable, distinct photo.
        image: pickTaggedPhoto(town.id, { brand: 'smartwhip' }),
        imageAlt: `Cream charger cylinders delivered in ${town.name}`,
      })),
    [filteredTowns, visibleTowns],
  );

  const hasSuggestions =
    recommendations.length > 0 || apiPlaces.length > 0 || !!postcodeMatch || placesLoading;

  return (
    <>
      <SiteHeader />

      <main id="main">
        <EditorialHero
          eyebrow="UK-wide dispatch"
          heading="Cream chargers, delivered the same day."
          subheading="ApexWhips supplies genuine SmartWhip, FastGas and Cream Deluxe cylinders to professional kitchens across the UK — single canisters through to wholesale pallets."
          image={imageUrl('hero-01-cylinders.jpg')}
          imageAlt="A pair of FastGas 640g food-grade nitrous oxide cylinders"
          // The frame is already padded onto black, so contain shows the whole
          // product and its padding disappears into the black panel. cover
          // would crop the cylinders hard at narrow widths.
          imageFit="contain"
          panelClassName="bg-black"
          primaryCta={{ label: 'Order via live chat', href: LIVE_CHAT_PATH, external: true }}
          secondaryCta={{ label: 'Browse the range', href: '/buy' }}
        >
          {/* Town finder — the primary task on this page. */}
          <div ref={searchWrapRef} className="relative max-w-md">
            <label htmlFor="town-search" className="sr-only">
              Search your town or UK postcode
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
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
                className="h-12 w-full rounded-button border border-input bg-background pl-11 pr-4 text-base outline-none transition-colors duration-150 placeholder:text-muted-foreground focus-visible:border-ring"
              />
            </div>

            {showSuggestions && searchQuery && hasSuggestions && (
              <div className="absolute inset-x-0 top-full z-50 mt-2 max-h-80 overflow-y-auto rounded-card border border-border bg-popover shadow-overlay">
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
                  <p className="px-4 py-3 text-center text-sm text-muted-foreground">
                    Searching UK locations…
                  </p>
                )}
              </div>
            )}
          </div>
        </EditorialHero>

        <MulticolumnSection
          items={ASSURANCES}
          columns={4}
          tone="muted"
          spacing="md"
          headingId="home-assurances"
        />

        <CategoryTileGrid
          eyebrow="The range"
          heading="Choose your cylinder"
          cta={{ label: 'All products', href: '/buy' }}
          tiles={RANGE}
          columns={3}
          imageFit="contain"
          aspect="square"
          headingId="home-range"
        />

        <ImageWithText
          eyebrow="Specification"
          heading="One 640g cylinder replaces around 80 8g bulbs."
          paragraphs={[
            'SmartWhip is the industry standard for high-capacity cream chargers — far less packaging waste, and far fewer changeovers in the middle of service.',
            'Every cylinder we supply holds 99.9% pure, food-grade nitrous oxide, is TÜV certified, and fits all standard pressure regulators.',
          ]}
          image={imageUrl('spec-01-kitchen-prep.jpg')}
          imageAlt="A professional kitchen worktop with a whisk, eggs and a mixing bowl"
          imagePosition="right"
          cta={{ label: 'Compare brands', href: '/buy/compare' }}
          id="home-spec"
          width="full"
        />

        <CategoryTileGrid
          eyebrow="Local supply"
          heading="Delivery locations"
          intro={`${filteredTowns.length.toLocaleString()} UK towns and cities covered, from Cornwall to the Highlands.`}
          tiles={townTiles}
          columns={4}
          aspect="portrait"
          headingId="home-towns"
          footer={
            <>
              {loading && (
                <p className="text-center text-sm text-muted-foreground" aria-live="polite">
                  Loading more towns…
                </p>
              )}
              {townTiles.length === 0 && (
                <p className="text-center text-muted-foreground">
                  No towns match &quot;{searchQuery}&quot;. Try a different name or postcode.
                </p>
              )}
            </>
          }
        />

        <FaqSection
          eyebrow="Questions"
          heading="Ordering from ApexWhips"
          items={FAQS}
          tone="muted"
          headingId="home-faq"
        />

        {/* Closing CTA on an inverse band — the one dark moment on the page. */}
        <section className="bg-foreground py-section-md text-inverse" aria-labelledby="home-cta">
          <div className="container-content flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="home-cta" className="text-balance text-h2 text-background">
                Need cylinders today?
              </h2>
              <p className="mt-3 max-w-prose text-pretty text-inverse-subtle">
                Send us your postcode in live chat and we&apos;ll confirm your delivery window
                before you commit to anything.
              </p>
            </div>
            <a
              href={LIVE_CHAT_PATH}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName({ asLink: true, size: 'lg', variant: 'inverse' })}
            >
              Order via live chat
            </a>
          </div>
        </section>
      </main>

      <Footer variant="full" />
    </>
  );
}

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
      className="flex min-h-12 items-center gap-3 border-b border-border px-4 py-2.5 transition-colors duration-150 last:border-b-0 hover:bg-accent"
    >
      <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
      <span className="min-w-0">
        <span className="block truncate text-sm font-medium text-foreground">{title}</span>
        <span className="block truncate text-xs text-muted-foreground">{meta}</span>
      </span>
    </Link>
  );
}
