import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import {
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  Truck,
  Clock,
  ChevronRight,
  Star,
  Users,
  Navigation,
  Building2,
  Check,
  ArrowLeftRight,
  TrendingUp,
  Sparkles,
  HelpCircle,
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';
import { Footer } from '@/components/layout/Footer';
import { Logo } from '@/components/layout/Logo';
import { getTownById, getStaticTownParams, getNearbyTownsByCoords } from '@/services/town.service';
import { PRICES } from '@/constants';
import { BRANDS } from '@/lib/brands';
import { pickTaggedPhoto, pickTaggedPhotoFile, hashString, type PhotoQuery } from '@/lib/photo-catalog';
import type { Product } from '@/types';
import {
  mightBePostcodeSlug,
  slugToPostcode,
  lookupPostcode,
  postcodeResultToTownDetail,
  lookupPlaceBySlug,
  placeResultToTownDetail,
} from '@/lib/postcode';
import { getWikipediaSummary, truncateExtract } from '@/lib/wikipedia';
import { getOrderLinks } from '@/lib/links';
import { getTownAddress } from '@/lib/town-address';
import { getReviewStatsSummary, getReviewsNearLocation } from '@/lib/reviews/repository';
import { Breadcrumbs } from '@/components/buy/Breadcrumbs';

interface Props {
  params: Promise<{ town: string }>;
}

export async function generateStaticParams() {
  return getStaticTownParams();
}

export default async function TownPage({ params }: Props) {
  const { town } = await params;
  const orderLinks = await getOrderLinks();
  let townData = getTownById(town);

  if (!townData && mightBePostcodeSlug(town)) {
    const postcode = slugToPostcode(town);
    const result = await lookupPostcode(postcode);
    if (result) {
      townData = postcodeResultToTownDetail(result);
    }
  }

  if (!townData) {
    const placeResult = await lookupPlaceBySlug(town);
    if (placeResult) {
      townData = placeResultToTownDetail(placeResult);
    }
  }

  if (!townData) {
    notFound();
  }

  const lat = parseFloat(townData.lat);
  const lng = parseFloat(townData.lng);
  const hasCoords = !isNaN(lat) && !isNaN(lng);

  const [wikiSummary, nearbyTowns, reviewStats, localReviews] = await Promise.all([
    getWikipediaSummary(townData.city),
    Promise.resolve(hasCoords ? getNearbyTownsByCoords(lat, lng, town, 8) : []),
    getReviewStatsSummary().catch(() => null),
    getReviewsNearLocation(townData.city).catch(() => []),
  ]);

  const wikiText = wikiSummary ? truncateExtract(wikiSummary.extract, 3) : null;

  const population = Number(townData.population);
  const hasPopulation = population > 0;
  const townAddress = getTownAddress(townData.city);

  const products: Product[] = [
    {
      id: 'single',
      name: 'Smartwhip 640g, 2kg',
      subtitle: 'Premium N2O Canister',
      description: `The industry leading 640g Smartwhip canister. Provides consistent pressure and high-purity N2O gas, fast delivery in ${townData.city}.`,
      price: PRICES.single,
      tag: 'Best Seller',
    },
    {
      id: 'case',
      name: 'Smartwhip Case (6x)',
      subtitle: 'Wholesale Bulk Pack',
      description: `Stock up with our 6-unit master case. The most cost-effective way to buy Smartwhip in ${townData.admin_name} for large events or business use.`,
      price: PRICES.case,
      tag: 'Best Value',
    },
  ];

  // Hero + product-card imagery — fixed base photos with the town-name
  // banner and watermark baked directly into the image server-side via
  // /api/town-image, not a CSS overlay. Same two files on every town page.
  const cityParam = encodeURIComponent(townData.city);
  const heroPhoto = `/api/town-image?name=${cityParam}&base=default`;
  const singleProductPhoto = `/api/town-image?name=${cityParam}&base=single`;
  const caseProductPhoto = `/api/town-image?name=${cityParam}&base=default`;
  const productPhotos: Record<string, string> = {
    single: singleProductPhoto,
    case: caseProductPhoto,
  };

  /** Routes a real catalog photo through /api/town-image so the banner +
   *  watermark get baked into the pixels, same as the hero/product shots. */
  const toBannerPhoto = (file: string | null) =>
    file ? `/api/town-image?name=${cityParam}&photo=${encodeURIComponent(file)}` : heroPhoto;

  const popularPhotos = BRANDS.map((brand) => ({
    ...brand,
    photo: toBannerPhoto(
      pickTaggedPhotoFile(`${townData.city}-popular-${brand.name}`, {
        brand: brand.catalogBrand,
        heroCandidate: true,
      })
    ),
  }));
  const comparePhotos = BRANDS.map((brand) => ({
    ...brand,
    photo: pickTaggedPhoto(`${townData.city}-compare-${brand.name}`, {
      brand: brand.catalogBrand,
      heroCandidate: true,
    }),
  }));
  const recommendPhoto = toBannerPhoto(
    pickTaggedPhotoFile(`${townData.city}-recommend`, {
      brand: 'smartwhip',
      packType: 'single',
      heroCandidate: true,
    })
  );

  const SHOP_TOPICS: Array<{ label: string; href: string; query: PhotoQuery; caption: string }> = [
    { label: 'SmartWhip', href: '/buy/smartwhip', query: { brand: 'smartwhip', heroCandidate: true }, caption: `From ${PRICES.single}` },
    { label: 'FastGas', href: '/buy/fast-gas', query: { brand: 'fastgas', heroCandidate: true }, caption: `From ${PRICES.single}` },
    { label: 'Cream Deluxe', href: '/buy/cream-chargers', query: { brand: 'cream-deluxe', heroCandidate: true }, caption: `From ${PRICES.single}` },
    { label: 'Wholesale & Bulk', href: '/buy/wholesale', query: { packType: 'pallet', heroCandidate: true }, caption: 'Pallets from £3,800' },
    { label: 'SmartWhip Pallet', href: '/buy/smartwhip-pallet', query: { brand: 'smartwhip', packType: 'pallet', heroCandidate: true }, caption: '£4,000 / pallet' },
    { label: 'Nitrous Oxide Guide', href: '/buy/nitrous-oxide', query: { brand: 'generic', packType: 'label-closeup' }, caption: 'Buying guide' },
    { label: 'Compare Brands', href: '/buy/compare', query: { packType: 'comparison', heroCandidate: true }, caption: 'Brand-by-brand' },
  ];
  const shopByTypePhotos = SHOP_TOPICS.map((topic) => ({
    ...topic,
    photo: toBannerPhoto(pickTaggedPhotoFile(`${townData.city}-shoptype-${topic.label}`, topic.query)),
  }));

  // Frequently Bought Together: pulled from the single/ and case-six/ buckets
  // specifically, so the two photos always match the "Single + Case of 6"
  // claim next to them — previously these came from the whole smartwhip
  // pool with no guarantee either photo showed the right pack size.
  const bundleSinglePhoto = toBannerPhoto(
    pickTaggedPhotoFile(`${townData.city}-bundle-single`, {
      brand: 'smartwhip',
      packType: 'single',
      bundleSingle: true,
    })
  );
  const bundleCasePhoto = toBannerPhoto(
    pickTaggedPhotoFile(`${townData.city}-bundle-case`, {
      brand: 'smartwhip',
      packType: 'case-six',
      bundleCase: true,
    })
  );
  const bundleTotal =
    Number(PRICES.single.replace(/[^0-9.]/g, '')) + Number(PRICES.case.replace(/[^0-9.]/g, ''));

  // "What We'd Order" — same real prices on every page, but the opening line
  // varies by town size so ~180 near-identical pages don't read as one
  // duplicated template.
  const recommendationTier: 'major' | 'mid' | 'small' = hasPopulation
    ? population > 300000
      ? 'major'
      : population > 50000
        ? 'mid'
        : 'small'
    : hashString(townData.city) % 2 === 0
      ? 'mid'
      : 'small';
  const recommendationIntro = {
    major: `${townData.city} moves a lot of volume, so the choice is mostly about frequency. For a single occasion, the SmartWhip 640g single canister (${PRICES.single}) is all most home users need. Running a cafe, event, or catering round through ${townData.city} regularly? The Case of 6 (${PRICES.case}) is the better rate per canister and means far fewer repeat orders.`,
    mid: `For most individual orders in ${townData.city}, the SmartWhip 640g single canister (${PRICES.single}) covers everyday cream whipper use. If you're catering, running a cafe, or ordering regularly, the Case of 6 (${PRICES.case}) works out cheaper per canister and means fewer repeat orders.`,
    small: `One-off order in ${townData.city}? The SmartWhip 640g single canister (${PRICES.single}) is the straightforward choice. If orders here are a regular thing for you — a cafe, an event series, a household that goes through them fast — the Case of 6 (${PRICES.case}) brings the per-canister cost down and cuts out repeat ordering.`,
  }[recommendationTier];

  const faqs = [
    {
      q: `How do I order SmartWhip in ${townData.city}?`,
      a: `Ordering is simple. Click the WhatsApp or Telegram buttons to connect directly with our dispatch team. Provide your address in ${townData.city} and we will confirm your order and ETA immediately.`,
    },
    {
      q: `How fast is delivery to ${townData.city}?`,
      a: `Most orders in ${townData.city} are delivered within 25 to 45 minutes of confirmation. We operate 24 hours a day, 7 days a week, including bank holidays. Our local courier network is built for speed.`,
    },
    {
      q: `Do you cover all postcodes in ${townData.admin_name}?`,
      a: `Yes. We serve the full ${townData.admin_name} region, including all surrounding areas. If you are unsure whether we cover your specific postcode, just message us on WhatsApp or Telegram and we will confirm instantly.`,
    },
    {
      q: 'What brands do you stock?',
      a: `We stock SmartWhip, FastGas, Cream Deluxe, and GoldWhip 640g and 2kg cylinders. All products are genuine, food-grade certified, and dispatched from our ${townData.admin_name} hub.`,
    },
    {
      q: `What areas near ${townData.city} do you also deliver to?`,
      a: nearbyTowns.length > 0
        ? `We also deliver to ${nearbyTowns.slice(0, 5).map((t) => t.name).join(', ')}, and many other towns across ${townData.admin_name}. If your area is not listed, contact us and we will advise.`
        : `We cover a wide radius around ${townData.city} and the full ${townData.admin_name} region. Contact us on WhatsApp for your specific area.`,
    },
    {
      q: 'Are there any delivery charges?',
      a: `Delivery rates in ${townData.city} are competitive and depend on your specific postcode and order size. Contact us on WhatsApp or Telegram for an exact quote — most local orders include free or low-cost delivery.`,
    },
    {
      q: 'Is there a minimum order?',
      a: `There is no strict minimum order. We cater to both individual retail customers and wholesale buyers across ${townData.city} and ${townData.admin_name}. Whether you need one canister or a full pallet, we can help.`,
    },
    {
      q: 'Is the product legal and food-grade?',
      a: `All of our products are 100% genuine and contain food-grade Nitrous Oxide (N2O) intended for culinary use such as whipping cream. SmartWhip and FastGas are TUV certified and comply with UK food safety standards.`,
    },
  ];

  return (
    <div className="min-h-screen bg-background selection:bg-primary/15 selection:text-foreground">
      <header className="sticky top-0 z-50 border-b border-border bg-background/85 backdrop-blur-xl">
        <div className="shell flex h-16 items-center justify-between gap-3 sm:h-20">
          <Logo />
          <span className="flex min-w-0 items-center gap-1.5 rounded-md border border-border bg-card py-2 pl-3 pr-3.5 text-foreground sm:pr-4">
            <MapPin className="h-4 w-4 shrink-0 text-foreground" aria-hidden="true" />
            <span className="truncate text-xs font-bold uppercase tracking-widest">
              {townData.city}
            </span>
          </span>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-16">

        <Breadcrumbs
          items={[
            { label: 'Home', href: '/' },
            { label: 'All Towns', href: '/shop' },
            { label: townData.city },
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
                <span className="inline-flex items-center gap-1.5 bg-secondary text-muted-foreground border border-border rounded-full px-3 py-1.5 text-[11px] font-black uppercase tracking-widest">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  24/7 · TUV Certified
                </span>
              </div>

              <h1 className="text-display mb-5 text-foreground sm:mb-6">
                SmartWhip in
                <br />
                <span className="text-foreground">{townData.city}</span>
              </h1>
              <p className="text-base sm:text-xl text-muted-foreground font-medium leading-relaxed mb-7 sm:mb-8">
                Premium Smartwhips available for immediate delivery across {townData.city} ({townData.admin_name}).
                {hasPopulation
                  ? ` With a local population of ${population.toLocaleString()}, we maintain high stock levels for rapid drops.`
                  : ' We maintain high stock levels for rapid drops across this area.'}
              </p>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={orderLinks.whatsapp || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-foreground rounded-md px-8 h-14 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl w-full sm:w-auto"
                >
                  <MessageCircle className="h-5 w-5" />
                  WhatsApp
                </a>
                <a
                  href={orderLinks.telegram || '#'}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-3 bg-[#0088cc] hover:bg-[#0077b5] text-foreground rounded-md px-8 h-14 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl w-full sm:w-auto"
                >
                  <Send className="h-5 w-5" />
                  Telegram
                </a>
              </div>
              <p className="text-[11px] font-bold text-muted-foreground uppercase tracking-widest mt-4">
                Orders placed via WhatsApp or Telegram — no account needed
              </p>
            </div>

            <div className="relative aspect-[4/3] lg:aspect-square rounded-lg sm:rounded-xl overflow-hidden shadow-2xl/60">
              <Image
                src={heroPhoto}
                alt={`Buy Smartwhip cream chargers now in ${townData.city}`}
                fill
                priority
                unoptimized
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

        {/* ── PRODUCTS ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 mb-16 sm:mb-20">
          {products.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden border-none shadow-2xl/50 bg-card rounded-lg sm:rounded-[3rem] group"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={productPhotos[product.id]}
                  alt={`Buy ${product.name} now in ${townData.city}`}
                  fill
                  unoptimized
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute top-4 left-4 sm:top-5 sm:left-5">
                  <span className="bg-primary text-primary-foreground px-3.5 py-1.5 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                    {product.tag}
                  </span>
                </div>
              </div>

              <CardContent className="p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-1">
                  <div className="min-w-0">
                    <h2 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-foreground leading-tight">
                      {product.name}
                    </h2>
                    <p className="text-foreground font-bold uppercase tracking-widest text-[10px] mt-1">
                      {product.subtitle}
                    </p>
                  </div>
                  <div className="text-2xl sm:text-3xl font-black text-foreground tracking-tight shrink-0">
                    {product.price}
                  </div>
                </div>

                <p className="text-muted-foreground font-medium leading-relaxed my-5 sm:my-6 text-sm sm:text-base">
                  {product.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <a
                    href={orderLinks.whatsapp || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-foreground py-4 sm:py-5 rounded-md text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl"
                  >
                    <MessageCircle className="h-5 w-5" />
                    WhatsApp
                  </a>
                  <a
                    href={orderLinks.telegram || '#'}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-3 bg-[#0088cc] hover:bg-[#0077b5] text-foreground py-4 sm:py-5 rounded-md text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] active:scale-95 shadow-xl"
                  >
                    <Send className="h-5 w-5" />
                    Telegram
                  </a>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* ── SERVING SECTION ── */}
        <section className="bg-card rounded-lg sm:rounded-[3rem] p-6 sm:p-12 md:p-20 mb-16 sm:mb-20 border border-border">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12 items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
                Serving {townData.city} & {townData.admin_name}
              </h2>
              <div className="space-y-4 text-muted-foreground font-medium leading-relaxed">
                <p>
                  ApexWhips is the leading supplier of premium SmartWhip, FastGas, and Cream Deluxe
                  cylinders in the {townData.admin_name} region. We operate a dedicated local
                  fulfilment network covering all postcodes in and around {townData.city}, ensuring
                  same-hour delivery day and night.
                </p>
                <p>
                  Whether you are a professional caterer, a restaurant, a cafe, or an individual
                  customer in {townData.city}, our dispatch team is available 24/7 on WhatsApp and
                  Telegram. Every order is handled discreetly, securely, and with total professionalism.
                </p>
                {nearbyTowns.length > 0 && (
                  <p>
                    Our coverage extends beyond {townData.city} into neighbouring towns such as{' '}
                    {nearbyTowns
                      .slice(0, 4)
                      .map((t) => t.name)
                      .join(', ')}{' '}
                    and the wider {townData.admin_name} area. One order, one call — we deliver anywhere.
                  </p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:gap-4">
              <div className="bg-card p-4 sm:p-6 rounded-md shadow-sm border border-border">
                <div className="text-2xl sm:text-3xl font-black text-foreground mb-1 leading-none">
                  {hasPopulation ? population.toLocaleString() : 'UK'}
                </div>
                <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                  {hasPopulation ? 'Local Population' : 'Coverage Area'}
                </div>
              </div>
              <div className="bg-card p-4 sm:p-6 rounded-md shadow-sm border border-border">
                <div className="text-2xl sm:text-3xl font-black text-foreground mb-1 leading-none">24/7</div>
                <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                  Support Hours
                </div>
              </div>
              <div className="bg-card p-4 sm:p-6 rounded-md shadow-sm border border-border">
                <div className="text-2xl sm:text-3xl font-black text-foreground mb-1 leading-none">
                  {nearbyTowns.length > 0 ? `${nearbyTowns.length}+` : 'UK'}
                </div>
                <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                  Nearby Towns
                </div>
              </div>
              <div className="bg-card p-4 sm:p-6 rounded-md shadow-sm border border-border">
                <div className="text-2xl sm:text-3xl font-black text-foreground mb-1 leading-none">PRO</div>
                <div className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                  Verified Tech
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── WIKIPEDIA TOWN PROFILE ── */}
        {wikiText && (
          <section className="mb-14 sm:mb-16 bg-card border border-border rounded-lg sm:rounded-xl p-6 sm:p-10 md:p-14">
            <div className="flex items-start gap-6">
              <div className="bg-primary rounded-md p-4 shrink-0 hidden sm:block">
                <Building2 className="h-6 w-6 text-foreground" />
              </div>
              <div>
                <p className="text-[10px] font-black text-foreground uppercase tracking-[0.3em] mb-3">
                  About {townData.city}
                </p>
                <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground tracking-tight uppercase mb-4">
                  {townData.city}, {townData.admin_name}
                </h2>
                <p className="text-muted-foreground font-medium leading-relaxed text-base sm:text-lg">{wikiText}</p>
                {hasPopulation && (
                  <div className="mt-6 flex flex-wrap gap-3 sm:gap-4">
                    <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2 shadow-sm">
                      <Users className="h-4 w-4 text-foreground" />
                      <span className="text-sm font-black text-foreground">
                        {population.toLocaleString()}
                      </span>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                        Population
                      </span>
                    </div>
                    <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2 shadow-sm">
                      <Navigation className="h-4 w-4 text-foreground" />
                      <span className="text-sm font-black text-foreground">
                        {townData.lat}, {townData.lng}
                      </span>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                        Coordinates
                      </span>
                    </div>
                    <div className="flex items-center gap-2 bg-card border border-border rounded-xl px-4 py-2 shadow-sm">
                      <MapPin className="h-4 w-4 text-foreground" />
                      <span className="text-sm font-black text-foreground">{townData.admin_name}</span>
                      <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                        Region
                      </span>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>
        )}


        {/* ── 3 FEATURE CARDS ── */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 mb-16 sm:mb-20">
          {[
            {
              icon: Truck,
              title: 'Rapid Dispatch',
              text: `Get your SmartWhip delivered in ${townData.city} within 25–45 minutes of placing your order. Our local courier network is built around speed and reliability, operating across all ${townData.admin_name} postcodes.`,
            },
            {
              icon: ShieldCheck,
              title: 'Premium Quality',
              text: `We only stock 100% genuine SmartWhip, FastGas, and Cream Deluxe cylinders containing high-purity, food-grade Nitrous Oxide. Every product is TUV certified and quality-tested before dispatch from our ${townData.city} hub.`,
            },
            {
              icon: Clock,
              title: '24/7 Availability',
              text: `Need cream chargers late at night or on a bank holiday? Our ${townData.city} dispatch team operates around the clock, every day of the year. No waiting, no delays — order at any hour.`,
            },
          ].map((item, i) => (
            <div key={i} className="bg-card p-6 sm:p-8 rounded-[1.5rem] sm:rounded-lg border border-border shadow-sm">
              <item.icon className="h-7 w-7 sm:h-8 sm:w-8 text-foreground mb-5 sm:mb-6" />
              <h3 className="text-lg font-black uppercase tracking-tight mb-2 italic">
                {item.title}
              </h3>
              <p className="text-sm text-muted-foreground font-medium leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* ── NEARBY DELIVERY AREAS ── */}
        {nearbyTowns.length > 0 && (
          <section className="mb-16 sm:mb-20">
            <div className="mb-8 sm:mb-10">
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase">
                Also Delivering Near {townData.city}
              </h2>
              <p className="text-muted-foreground font-medium mt-2">
                SmartWhip and FastGas delivery available across all surrounding towns in {townData.admin_name}.
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {nearbyTowns.map((nearby) => (
                <Link
                  key={nearby.id}
                  href={`/towns/${nearby.id}`}
                  className="group bg-card border border-border rounded-lg p-6 hover:border-border/50 hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="bg-primary/10 rounded-xl p-2.5 group-hover:bg-primary transition-colors">
                      <MapPin className="h-4 w-4 text-foreground group-hover:text-foreground transition-colors" />
                    </div>
                    <span className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                      {nearby.distanceMiles} mi
                    </span>
                  </div>
                  <h3 className="font-black text-foreground uppercase tracking-tight text-lg leading-tight mb-1">
                    {nearby.name}
                  </h3>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-4">
                    {nearby.admin}
                  </p>
                  <div className="flex items-center gap-1 text-foreground text-xs font-black uppercase tracking-widest">
                    Order Here
                    <ChevronRight className="h-3.5 w-3.5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── SMARTWHIP BRAND SECTION ── */}
        <section className="py-14 sm:py-24 bg-card">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 items-center">
              <div>
                <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
                  Premium SmartWhip Suppliers in {townData.city}
                </h2>
                <div className="prose prose-orange text-muted-foreground font-medium">
                  <p className="mb-4">
                    SmartWhip has revolutionized the catering industry with its high-capacity 640g
                    cylinders. Designed for efficiency and consistent pressure, it is the preferred
                    choice for cafes, restaurants, and professional kitchens in {townData.city} and
                    across {townData.admin_name}.
                  </p>
                  <p className="mb-4">
                    As an authorised stockist serving {townData.city}, ApexWhips guarantees 100%
                    authentic products at the best prices available in the UK. We hold stock locally
                    to ensure there is never a delay between your order and your delivery.
                  </p>
                  <ul className="space-y-2 list-disc pl-5">
                    <li>99.9% Pure Food-Grade Nitrous Oxide (N2O)</li>
                    <li>Compatible with all standard pressure regulators</li>
                    <li>Equal to 80+ individual 8g cream chargers</li>
                    <li>TUV Certified and quality tested</li>
                  </ul>
                </div>
              </div>
              <div className="bg-card p-6 sm:p-8 rounded-lg sm:rounded-xl border border-border">
                <h3 className="text-xl sm:text-2xl font-black text-foreground mb-4">
                  FastGas & Cream Deluxe in {townData.city}
                </h3>
                <p className="text-muted-foreground mb-6">
                  In addition to SmartWhip, we stock FastGas and Cream Deluxe 640g cylinders for
                  customers across {townData.city} and {townData.admin_name}. Whether you need
                  single canisters or wholesale pallets, ApexWhips guarantees the best pricing in
                  the UK with fast local dispatch.
                </p>
                <div className="flex gap-4">
                  <div className="bg-card p-4 rounded-md shadow-sm border border-border flex-1 text-center">
                    <span className="block text-2xl font-black text-foreground">640g</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      In Stock
                    </span>
                  </div>
                  <div className="bg-card p-4 rounded-md shadow-sm border border-border flex-1 text-center">
                    <span className="block text-2xl font-black text-foreground">24/7</span>
                    <span className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest">
                      Delivery
                    </span>
                  </div>
                </div>

                {/* Reviews */}
                {reviewStats && reviewStats.total > 0 && (
                  <div className="mt-6 pt-6 border-t border-border">
                    <div className="flex items-center gap-1 mb-2">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 text-foreground ${
                            i < Math.round(reviewStats.averageRating) ? 'fill-orange-500' : ''
                          }`}
                        />
                      ))}
                      <span className="ml-2 text-sm font-black text-foreground">
                        {reviewStats.averageRating.toFixed(1)} / 5
                      </span>
                    </div>
                    <p className="text-xs text-muted-foreground font-medium">
                      Based on {reviewStats.total} verified customer{' '}
                      {reviewStats.total === 1 ? 'review' : 'reviews'} across the UK.
                    </p>
                    <Link
                      href="/buy/reviews"
                      className="text-[10px] font-black text-foreground uppercase tracking-widest mt-1 inline-block hover:underline"
                    >
                      Read all reviews →
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ── REAL LOCAL REVIEWS ── */}
        {localReviews.length > 0 && (
          <section className="mb-16 sm:mb-20">
            <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
              Reviews From {townData.city} Customers
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
              {localReviews.map((review) => (
                <div
                  key={review.publicId}
                  className="bg-card p-6 rounded-[1.5rem] border border-border shadow-sm"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-3.5 w-3.5 text-foreground ${
                          i < review.rating ? 'fill-orange-500' : ''
                        }`}
                      />
                    ))}
                  </div>
                  <p className="text-sm font-black text-foreground mb-1">{review.title}</p>
                  <p className="text-sm text-muted-foreground font-medium leading-relaxed mb-4">
                    {review.body}
                  </p>
                  <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">
                    {review.displayName} — {review.location}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* ── MOST POPULAR IN TOWN ── */}
        <section className="mb-16 sm:mb-20">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="h-5 w-5 text-foreground" />
            <span className="text-[10px] font-black text-foreground uppercase tracking-[0.3em]">
              Most Popular
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-2">
            What {townData.city} Customers Order Most
          </h2>
          <p className="text-muted-foreground font-medium mb-8 max-w-2xl">
            Our best-selling brands, all available for same-day delivery across {townData.city}
            and {townData.admin_name}.
          </p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {popularPhotos.map((brand) => (
              <Link
                key={brand.name}
                href={brand.href}
                className="group bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={brand.photo}
                    alt={`Buy ${brand.name} in ${townData.city}`}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-4">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-black text-foreground uppercase tracking-tight text-sm">
                      {brand.name}
                    </p>
                    <p className="text-sm font-black text-foreground shrink-0">{brand.price}</p>
                  </div>
                  <p className="text-[11px] text-muted-foreground font-medium mt-1 leading-snug">
                    {brand.bestFor}
                  </p>
                  <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-2">
                    {brand.sizes} · Case of 6 {brand.casePrice}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── WHAT WE RECOMMEND ── */}
        <section className="mb-16 sm:mb-20 bg-card border border-border rounded-lg sm:rounded-[3rem] p-6 sm:p-12 md:p-16">
          <div className="grid grid-cols-1 md:grid-cols-[1fr_1.2fr] gap-8 sm:gap-12 items-center">
            <div className="relative aspect-[4/3] rounded-[1.5rem] sm:rounded-lg overflow-hidden shadow-xl order-2 md:order-1">
              <Image
                src={recommendPhoto}
                alt={`Buy SmartWhip in ${townData.city}`}
                fill
                unoptimized
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="order-1 md:order-2">
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="h-5 w-5 text-foreground" />
                <span className="text-[10px] font-black text-foreground uppercase tracking-[0.3em]">
                  Our Recommendation
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-4">
                What We&apos;d Order in {townData.city}
              </h2>
              <p className="text-muted-foreground font-medium leading-relaxed mb-3">
                {recommendationIntro}
              </p>
              <p className="text-muted-foreground font-medium leading-relaxed">
                Not fussed about brand? SmartWhip, FastGas, Cream Deluxe and GoldWhip are all
                99.9% pure, food-grade and TUV certified — message us on WhatsApp or Telegram and
                we&apos;ll confirm whichever is fastest to dispatch to {townData.city} right now.
              </p>
            </div>
          </div>
        </section>

        {/* ── BRAND COMPARISON ── */}
        <section className="mb-16 sm:mb-20">
          <div className="flex items-center gap-2 mb-2">
            <ArrowLeftRight className="h-5 w-5 text-foreground" />
            <span className="text-[10px] font-black text-foreground uppercase tracking-[0.3em]">
              Compare Brands
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Which Brand Should You Buy in {townData.city}?
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[520px] border-collapse">
              <thead>
                <tr className="text-left">
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">
                    Brand
                  </th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">
                    Sizes
                  </th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">
                    Food-Grade
                  </th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">
                    Price
                  </th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">
                    Case (6x)
                  </th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">
                    Availability
                  </th>
                  <th className="p-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground border-b border-border">
                    Best For
                  </th>
                </tr>
              </thead>
              <tbody>
                {comparePhotos.map((brand) => (
                  <tr key={brand.name} className="hover:bg-card transition-colors">
                    <td className="p-4 border-b border-border flex items-center gap-3">
                      <div className="relative h-10 w-10 rounded-xl overflow-hidden shrink-0 hidden sm:block">
                        <Image
                          src={brand.photo}
                          alt={`Buy ${brand.name} in ${townData.city}`}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <Link
                        href={brand.href}
                        className="inline-flex min-h-[44px] items-center font-bold uppercase tracking-tight text-foreground transition-colors duration-150 hover:text-foreground"
                      >
                        {brand.name}
                      </Link>
                    </td>
                    <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium">
                      {brand.sizes}
                    </td>
                    <td className="p-4 border-b border-border">
                      <Check className="h-4 w-4 text-foreground" />
                    </td>
                    <td className="p-4 border-b border-border text-sm font-black text-foreground">
                      {brand.price}
                    </td>
                    <td className="p-4 border-b border-border text-sm font-black text-foreground">
                      {brand.casePrice}
                    </td>
                    <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium">
                      {brand.availability}
                    </td>
                    <td className="p-4 border-b border-border text-sm text-muted-foreground font-medium">
                      {brand.bestFor}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-sm text-muted-foreground font-medium mt-6">
            Need pallet quantities? SmartWhip pallets start at{' '}
            <Link href="/buy/smartwhip-pallet" className="text-foreground font-bold hover:underline">
              £4,000
            </Link>{' '}
            and Cream Deluxe pallets at{' '}
            <Link href="/buy/cream-deluxe-pallet" className="text-foreground font-bold hover:underline">
              £3,800
            </Link>
            . See the full breakdown on our{' '}
            <Link href="/buy/compare" className="text-foreground font-bold hover:underline">
              brand comparison guide
            </Link>
            .
          </p>
        </section>

        {/* ── SHOP BY TYPE ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-2">
            Shop By Type in {townData.city}
          </h2>
          <p className="text-muted-foreground font-medium mb-8 max-w-2xl">
            Jump straight to the product or guide you need.
          </p>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3 sm:gap-4">
            {shopByTypePhotos.map((topic) => (
              <Link
                key={topic.label}
                href={topic.href}
                className="group bg-card border border-border rounded-[1.5rem] overflow-hidden shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={topic.photo}
                    alt={`Buy ${topic.label} in ${townData.city}`}
                    fill
                    unoptimized
                    sizes="(max-width: 1024px) 33vw, 16vw"
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3">
                  <p className="text-[11px] font-black text-foreground uppercase tracking-tight leading-snug">
                    {topic.label}
                  </p>
                  <p className="text-[10px] font-bold text-foreground uppercase tracking-widest mt-1">
                    {topic.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* ── FREQUENTLY BOUGHT TOGETHER ── */}
        <section className="mb-16 sm:mb-20 bg-card border border-border rounded-lg sm:rounded-[3rem] p-6 sm:p-12 md:p-16">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-2">
            Frequently Bought Together in {townData.city}
          </h2>
          <p className="text-muted-foreground font-medium mb-8 max-w-2xl">
            A single canister to get started, plus a case to avoid reordering.
          </p>
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <Link
              href="/buy/smartwhip"
              className="group relative w-32 sm:w-40 aspect-square rounded-[1.5rem] overflow-hidden shadow-sm border border-border bg-card shrink-0"
            >
              <Image
                src={bundleSinglePhoto}
                alt={`Buy SmartWhip single canister in ${townData.city}`}
                fill
                unoptimized
                sizes="160px"
                className="object-cover"
              />
            </Link>
            <span className="text-2xl font-black text-muted-foreground hidden sm:block">+</span>
            <Link
              href="/buy/smartwhip"
              className="group relative w-32 sm:w-40 aspect-square rounded-[1.5rem] overflow-hidden shadow-sm border border-border bg-card shrink-0"
            >
              <Image
                src={bundleCasePhoto}
                alt={`Buy SmartWhip case in ${townData.city}`}
                fill
                unoptimized
                sizes="160px"
                className="object-cover"
              />
            </Link>
            <div className="flex-1 sm:pl-4">
              <p className="text-sm text-muted-foreground font-medium mb-2">
                SmartWhip 640g Single + Case of 6 — delivered together to {townData.city}
              </p>
              <p className="text-2xl font-black text-foreground tracking-tight">
                £{bundleTotal} <span className="text-sm text-muted-foreground font-bold">combined</span>
              </p>
              <a
                href={orderLinks.whatsapp || '#'}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 mt-4 bg-primary hover:bg-primary text-primary-foreground rounded-xl px-6 h-11 text-xs font-black uppercase tracking-widest transition-all"
              >
                <MessageCircle className="h-4 w-4" />
                Order via WhatsApp
              </a>
            </div>
          </div>
        </section>

        {/* ── SHOULD YOU BUY THIS OR THAT ── */}
        <section className="mb-16 sm:mb-20">
          <div className="flex items-center gap-2 mb-2">
            <HelpCircle className="h-5 w-5 text-foreground" />
            <span className="text-[10px] font-black text-foreground uppercase tracking-[0.3em]">
              Quick Answers
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Ordering In {townData.city}? SmartWhip Or FastGas?
          </h2>
          <div className="space-y-3">
            {[
              {
                q: `Should I buy SmartWhip or FastGas for delivery in ${townData.city}?`,
                a: `Both are 99.9% pure, food-grade N2O cylinders, TUV certified to the same standard — there's no meaningful quality difference. The practical factor is usually which brand is fastest to dispatch to ${townData.city} that day. Message us on WhatsApp or Telegram and we'll tell you which one that is right now.`,
              },
              {
                q: `Is Cream Deluxe or SmartWhip better for cafes in ${townData.city}?`,
                a: `Cream Deluxe is popular with cafes and restaurants, while SmartWhip has the widest overall stock availability. Both work identically with standard cream whipper regulators, so it genuinely comes down to whichever you can get fastest — ask us for a same-day confirmation.`,
              },
              {
                q: `Should I order a single canister or a case for ${townData.city} delivery?`,
                a: `If this is a one-off order, the single 640g canister (${PRICES.single}) is the simpler choice. If you're ordering regularly — for a business, event, or household that goes through them quickly — the Case of 6 (${PRICES.case}) is better value per canister.`,
              },
            ].map((faq, i) => (
              <details
                key={i}
                className="group bg-card rounded-md border border-border open:border-border/50 open:shadow-sm transition-colors"
              >
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none p-5 sm:p-6 font-black uppercase tracking-tight text-foreground text-sm marker:content-none [&::-webkit-details-marker]:hidden">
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

        {/* ── AVAILABILITY IN TOWN ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Availability In {townData.city}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-card border border-border rounded-md p-6">
              <ShieldCheck className="h-6 w-6 text-foreground mb-3" />
              <p className="text-sm font-black text-foreground uppercase tracking-tight mb-1">
                SmartWhip
              </p>
              <p className="text-xs text-muted-foreground font-medium">
                Widest stock availability of any brand we stock in {townData.admin_name}.
              </p>
            </div>
            <div className="bg-card border border-border rounded-md p-6">
              <Truck className="h-6 w-6 text-foreground mb-3" />
              <p className="text-sm font-black text-foreground uppercase tracking-tight mb-1">
                Dispatch Speed
              </p>
              <p className="text-xs text-muted-foreground font-medium">
                Most {townData.city} orders dispatch within 25–45 minutes of confirmation, 24/7.
              </p>
            </div>
            <div className="bg-card border border-border rounded-md p-6">
              <MapPin className="h-6 w-6 text-foreground mb-3" />
              <p className="text-sm font-black text-foreground uppercase tracking-tight mb-1">
                Local Coverage
              </p>
              <p className="text-xs text-muted-foreground font-medium">
                {townAddress
                  ? `Dispatched from our local ${townData.city} hub.`
                  : `Covered by our wider ${townData.admin_name} delivery network.`}
              </p>
            </div>
          </div>
        </section>

        {/* ── EXPANDED FAQ ── */}
        <section className="mb-16 sm:mb-20">
          <h2 className="text-2xl sm:text-3xl font-display font-extrabold text-foreground tracking-tight uppercase mb-6 sm:mb-8">
            Frequently Asked Questions — {townData.city}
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

        {/* ── NEARBY TOWN LIST (SEO LINKS) ── */}
        {nearbyTowns.length > 0 && (
          <section className="mb-16 sm:mb-20 bg-card rounded-lg sm:rounded-[3rem] p-6 sm:p-12 md:p-16 border border-border">
            <h2 className="text-xl sm:text-2xl font-display font-extrabold text-foreground tracking-tight uppercase mb-2">
              SmartWhip Delivery Across {townData.admin_name}
            </h2>
            <p className="text-muted-foreground font-medium mb-8">
              We cover the full {townData.admin_name} region. Browse nearby delivery locations:
            </p>
            <div className="flex flex-wrap gap-3">
              {nearbyTowns.map((nearby) => (
                <Link
                  key={nearby.id}
                  href={`/towns/${nearby.id}`}
                  className="flex items-center gap-2 bg-card border border-border rounded-md px-5 py-3 text-sm font-black text-foreground hover:border-foreground hover:text-foreground transition-colors shadow-sm"
                >
                  <MapPin className="h-3.5 w-3.5 text-foreground" />
                  {nearby.name}
                  <span className="text-[10px] text-muted-foreground font-bold">
                    {nearby.distanceMiles}mi
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* ── CTA ── */}
        <div className="bg-secondary rounded-lg sm:rounded-[3rem] p-8 sm:p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary blur-[150px] rounded-full opacity-20 -mr-48 -mt-48" />
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-display font-extrabold text-foreground tracking-tight uppercase mb-5 sm:mb-6">
            Ready to order in {townData.city}?
          </h2>
          <p className="text-muted-foreground font-medium max-w-xl mx-auto mb-8 sm:mb-10">
            Our {townData.city} dispatch team is standing by 24/7. All orders are handled with
            total discretion and speed. Average delivery time: 25–45 minutes.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={orderLinks.whatsapp || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#25D366] hover:bg-[#128C7E] text-foreground rounded-md px-10 h-14 sm:h-16 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] w-full sm:w-auto"
            >
              <MessageCircle className="h-5 w-5" />
              Order via WhatsApp
            </a>
            <a
              href={orderLinks.telegram || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-[#0088cc] hover:bg-[#0077b5] text-foreground rounded-md px-10 h-14 sm:h-16 text-sm font-black uppercase tracking-widest transition-all hover:scale-[1.02] w-full sm:w-auto"
            >
              <Send className="h-5 w-5" />
              Order via Telegram
            </a>
            <Button
              asChild
              variant="outline"
              className="border-white/20 text-foreground hover:bg-white/10 rounded-md px-10 h-14 sm:h-16 text-sm font-black uppercase tracking-widest w-full sm:w-auto"
            >
              <Link href="/">Browse All Towns</Link>
            </Button>
          </div>
        </div>

        {townAddress && (
          <div className="mt-10 sm:mt-12 flex items-start gap-4 bg-card border border-border rounded-[1.5rem] sm:rounded-lg p-6 sm:p-7">
            <div className="bg-primary p-2.5 rounded-xl shrink-0">
              <MapPin className="h-5 w-5 text-foreground" />
            </div>
            <div>
              <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.3em] mb-1.5">
                {townData.city} Local Dispatch Address
              </p>
              <p className="text-sm sm:text-base font-bold text-foreground">{townAddress}</p>
            </div>
          </div>
        )}
      </main>

      <Footer
        variant="town"
        townName={townData.city}
        nearbyLocations={nearbyTowns.map((t) => ({ name: t.name, href: `/towns/${t.id}` }))}
      />
    </div>
  );
}
