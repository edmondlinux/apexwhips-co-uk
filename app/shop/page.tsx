'use client';

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Zap, MapPin, ChevronRight, ChevronLeft, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import Link from 'next/link';
import Image from 'next/image';
import { pickTaggedPhoto } from '@/lib/photo-catalog';
import { Logo } from '@/components/layout/Logo';
import { Footer } from '@/components/layout/Footer';
import { searchTowns } from '@/services/town.service';
import { PRICES, TOWNS_PER_PAGE_SHOP } from '@/constants';
import { isUKPostcode, postcodeToSlug, placeToSlug } from '@/lib/postcode';
import { useUKPlacesSearch } from '@/hooks/useUKPlacesSearch';

export default function ShopPage() {
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState('');

  const towns = useMemo(() => searchTowns(searchQuery), [searchQuery]);

  const postcodeMatch = useMemo(() => {
    if (!searchQuery) return null;
    const q = searchQuery.trim();
    if (isUKPostcode(q)) {
      return { slug: postcodeToSlug(q), label: q.toUpperCase() };
    }
    return null;
  }, [searchQuery]);

  const { places: apiPlaces } = useUKPlacesSearch(postcodeMatch ? '' : searchQuery);

  const totalPages = Math.ceil(towns.length / TOWNS_PER_PAGE_SHOP);
  const displayedTowns = towns.slice(
    (currentPage - 1) * TOWNS_PER_PAGE_SHOP,
    currentPage * TOWNS_PER_PAGE_SHOP
  );

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
    setCurrentPage(1);
  };

  return (
    <div className="flex flex-col min-h-screen bg-ink-900 selection:bg-brand-500/15 selection:text-brand-300">
      <header className="border-b border-ink-700 bg-ink-900/85 backdrop-blur-xl sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex justify-between items-center">
          <Logo />
          <div className="flex items-center gap-6">
            <Link
              href="/"
              className="text-sm font-bold text-ink-400 hover:text-brand-500 transition-colors uppercase tracking-widest"
            >
              Home
            </Link>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        <section className="py-16 bg-ink-950">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div className="flex-1">
                <h1 className="text-5xl font-display font-extrabold text-ink-50 tracking-tight uppercase">
                  Shop SmartWhips UK
                </h1>
                <p className="text-ink-400 font-bold uppercase tracking-widest text-xs mt-2">
                  Premium Nitrous Oxide Cream Chargers - Wholesale & Retail
                </p>

                <div className="mt-8 max-w-md relative group">
                  <div className="absolute inset-y-0 left-5 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-ink-400 group-focus-within:text-brand-500 transition-colors" />
                  </div>
                  <Input
                    type="text"
                    placeholder="Search by city (e.g. London, Manchester)..."
                    className="w-full pl-14 h-14 bg-ink-850 border-2 border-ink-700 rounded-md font-bold text-ink-50 focus:border-brand-500 focus:ring-brand-500/20 transition-all placeholder:text-ink-400 placeholder:font-bold placeholder:uppercase placeholder:tracking-widest placeholder:text-[10px]"
                    value={searchQuery}
                    onChange={handleSearch}
                  />
                </div>
              </div>
              <div className="text-right hidden md:block">
                <span className="text-5xl font-black text-brand-500/10 tracking-tight leading-none select-none">
                  BEST PRICING
                </span>
              </div>
            </div>

            <div className="mb-12 bg-ink-850 p-8 rounded-xl shadow-sm border border-ink-700">
              <h2 className="text-2xl font-black text-ink-50 mb-4">
                The Best Cream Charger Brands in the UK
              </h2>
              <p className="text-ink-300 mb-6">
                Browse our complete inventory of cream chargers including SmartWhip, Cream Deluxe,
                FastGas, and GoldWhip. We offer next-day delivery and local dispatch for all major
                UK cities.
              </p>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                {['SmartWhip', 'Cream Deluxe', 'FastGas', 'GoldWhip'].map((brand) => (
                  <div key={brand} className="p-4 border border-ink-800 rounded-md">
                    <span className="font-black text-ink-50">{brand}</span>
                  </div>
                ))}
              </div>
            </div>

            {postcodeMatch && (
              <div className="mb-8">
                <Link href={`/towns/${postcodeMatch.slug}`} className="group block">
                  <div className="flex items-center gap-4 bg-brand-500/10 border border-brand-700/40 rounded-lg px-8 py-6 hover:bg-brand-500/15 transition-colors">
                    <div className="bg-brand-500 rounded-xl p-3 shrink-0">
                      <MapPin className="h-5 w-5 text-ink-50" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[10px] font-black text-brand-400 uppercase tracking-widest mb-1">UK Postcode Area</div>
                      <div className="text-xl font-black text-ink-50 tracking-tight uppercase">{postcodeMatch.label}</div>
                    </div>
                    <ChevronRight className="h-5 w-5 text-brand-400 group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </Link>
              </div>
            )}

            {apiPlaces.length > 0 && !postcodeMatch && (
              <div className="mb-8 space-y-3">
                {apiPlaces.map((place) => (
                  <Link key={place.code} href={`/towns/${placeToSlug(place)}`} className="group block">
                    <div className="flex items-center gap-4 bg-ink-850 border border-ink-700 rounded-lg px-8 py-5 hover:bg-brand-500/10 hover:border-brand-700/40 transition-colors">
                      <div className="bg-ink-700 group-hover:bg-brand-500 rounded-xl p-3 shrink-0 transition-colors">
                        <MapPin className="h-5 w-5 text-ink-400 group-hover:text-ink-50 transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-[10px] font-black text-ink-400 uppercase tracking-widest mb-1">{place.county_unitary || place.region}</div>
                        <div className="text-lg font-black text-ink-50 tracking-tight uppercase">{place.name_1}</div>
                      </div>
                      <ChevronRight className="h-5 w-5 text-ink-400 group-hover:text-brand-400 group-hover:translate-x-1 transition-all shrink-0" />
                    </div>
                  </Link>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {displayedTowns.map((town) => (
                <Link href={`/towns/${town.id}`} key={town.id} className="group">
                  <Card className="h-full overflow-hidden border-none shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 rounded-xl bg-ink-850 relative">
                    <div className="product-media aspect-[4/5] relative overflow-hidden">
                      <Image
                        // Seeded by town id so each card keeps a distinct,
                        // stable photo instead of one image repeated down the grid.
                        src={pickTaggedPhoto(town.id, { brand: 'smartwhip' })}
                        alt={`SmartWhip cylinders delivered in ${town.name}`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-linear-to-t from-ink-950/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />

                      <div className="absolute top-6 right-6 bg-ink-850/95 backdrop-blur-sm px-4 py-2 rounded-md font-black text-xs uppercase tracking-widest shadow-xl flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
                        In Stock
                      </div>

                      <div className="absolute bottom-8 left-8 right-8 text-ink-50">
                        <div className="flex items-center gap-2 text-brand-400 mb-2">
                          <MapPin className="h-4 w-4 fill-current" />
                          <span className="text-[10px] font-black uppercase tracking-[0.3em]">
                            {town.admin}
                          </span>
                        </div>
                        <h3 className="text-3xl font-black italic uppercase tracking-tight leading-none mb-4">
                          {town.name}
                        </h3>
                      </div>
                    </div>

                    <CardContent className="p-8">
                      <div className="flex flex-col gap-1 mb-6">
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-black text-ink-400 uppercase tracking-widest">
                            Single Canister
                          </span>
                          <span className="text-xl font-black text-ink-50">{PRICES.single}</span>
                        </div>
                        <div className="h-px bg-ink-800 my-2" />
                        <div className="flex justify-between items-center">
                          <span className="text-[10px] font-black text-brand-400 uppercase tracking-widest">
                            Case Pack
                          </span>
                          <span className="text-xl font-black text-brand-500">{PRICES.case}</span>
                        </div>
                      </div>
                      <Button className="w-full bg-brand-500 hover:bg-brand-400 text-ink-900 rounded-md h-14 text-sm font-black uppercase tracking-widest transition-colors flex items-center justify-center gap-2">
                        View Products
                        <ChevronRight className="h-4 w-4" />
                      </Button>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>

            <div className="mt-16 flex justify-center items-center gap-4">
              <Button
                variant="outline"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((prev) => Math.max(1, prev - 1))}
                className="rounded-xl h-12 px-6 font-bold uppercase tracking-widest text-xs border-2"
              >
                <ChevronLeft className="h-4 w-4 mr-2" />
                Prev
              </Button>
              <div className="flex items-center gap-2 px-4">
                <span className="text-sm font-black text-ink-50">Page {currentPage}</span>
                <span className="text-sm font-bold text-ink-400">of {totalPages}</span>
              </div>
              <Button
                variant="outline"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((prev) => Math.min(totalPages, prev + 1))}
                className="rounded-xl h-12 px-6 font-bold uppercase tracking-widest text-xs border-2"
              >
                Next
                <ChevronRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer variant="compact" />
    </div>
  );
}
