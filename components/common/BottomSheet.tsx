'use client';

import { useState, useEffect, useMemo } from 'react';
import { Search, X, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';
import { BOTTOM_SHEET_SCROLL_THRESHOLD, BOTTOM_SHEET_RESULTS_LIMIT } from '@/constants';
import { searchTownsSuggestions } from '@/services/town.service';
import { isUKPostcode, postcodeToSlug, placeToSlug } from '@/lib/postcode';
import { useUKPlacesSearch } from '@/hooks/useUKPlacesSearch';
import Link from 'next/link';

export function BottomSheet() {
  const [isOpen, setIsOpen] = useState(false);
  const [search, setSearch] = useState('');
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > BOTTOM_SHEET_SCROLL_THRESHOLD && !hasScrolled) {
        setIsOpen(true);
        setHasScrolled(true);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [hasScrolled]);

  // Escape dismisses the sheet.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  const filteredTowns = useMemo(
    () => searchTownsSuggestions(search, BOTTOM_SHEET_RESULTS_LIMIT),
    [search]
  );

  const postcodeMatch = useMemo(() => {
    if (!search) return null;
    const q = search.trim();
    return isUKPostcode(q) ? { slug: postcodeToSlug(q), label: q.toUpperCase() } : null;
  }, [search]);

  const { places: apiPlaces } = useUKPlacesSearch(postcodeMatch ? '' : search);

  if (!isOpen && !hasScrolled) return null;

  const hasNoResults =
    filteredTowns.length === 0 && apiPlaces.length === 0 && !postcodeMatch;

  return (
    <div
      role="region"
      aria-label="Find your town"
      // Once dismissed the sheet stays mounted so the slide-down can animate,
      // so it must be fully neutralised when closed:
      //   opacity-0       - a translated-off-screen panel still paints its
      //                     box-shadow back INTO the viewport. With the old
      //                     `0 -16px 50px rgba(0,0,0,.6)` that left a ~41px
      //                     dark band pinned to the bottom of every page.
      //   pointer-events  - stops the off-screen panel swallowing clicks.
      //   inert           - takes its input and links out of the tab order
      //                     and the accessibility tree.
      aria-hidden={!isOpen}
      inert={!isOpen}
      className={cn(
        'fixed inset-x-0 bottom-0 z-40 transform transition-[transform,opacity] duration-300 ease-out',
        isOpen ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-full opacity-0'
      )}
    >
      {/* pb-28 clears the floating nav pill that sits above this sheet. */}
      <div className="rounded-t-2xl border-t border-border bg-card p-5 pb-28 shadow-overlay sm:p-6 sm:pb-28">
        <div className="shell">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div className="flex-1">
              <h2 className="text-h3 mb-1 text-foreground">Find your town</h2>
              <p className="text-sm text-muted-foreground">
                Search your town or UK postcode to see local delivery times.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Dismiss town finder"
              className="-mr-1 flex h-11 w-11 shrink-0 items-center justify-center rounded-md text-muted-foreground transition-colors duration-150 hover:bg-muted hover:text-foreground"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div className="relative">
            <Search
              className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
              aria-hidden="true"
            />
            <input
              type="text"
              placeholder="e.g. Manchester or M1 2AB"
              aria-label="Search for your town or postcode"
              className="field pl-11"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {search && (
            <div className="mt-4 max-h-[40vh] overflow-y-auto rounded-md border border-border bg-background">
              {postcodeMatch && (
                <Link
                  href={`/towns/${postcodeMatch.slug}`}
                  className="flex min-h-[56px] items-center gap-3 border-b border-border px-4 py-3 transition-colors duration-150 hover:bg-secondary"
                  onClick={() => setIsOpen(false)}
                >
                  <MapPin className="h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-foreground">
                      {postcodeMatch.label}
                    </span>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-foreground">
                      UK postcode area
                    </span>
                  </span>
                </Link>
              )}

              {filteredTowns.map((town) => (
                <Link
                  key={town.id}
                  href={`/towns/${town.id}`}
                  className="flex min-h-[52px] items-center border-b border-border px-4 py-3 text-sm font-medium text-foreground transition-colors duration-150 last:border-b-0 hover:bg-secondary hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {town.name}
                </Link>
              ))}

              {apiPlaces.map((place) => (
                <Link
                  key={place.code}
                  href={`/towns/${placeToSlug(place)}`}
                  className="flex min-h-[56px] items-center gap-3 border-b border-border px-4 py-3 transition-colors duration-150 last:border-b-0 hover:bg-secondary"
                  onClick={() => setIsOpen(false)}
                >
                  <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-medium text-foreground">
                      {place.name_1}
                    </span>
                    <span className="block text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
                      {place.county_unitary || place.region}
                    </span>
                  </span>
                </Link>
              ))}

              {hasNoResults && (
                <p className="px-4 py-4 text-center text-sm text-muted-foreground">
                  No towns found matching &quot;{search}&quot;
                </p>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
