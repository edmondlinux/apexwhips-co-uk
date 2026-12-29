/**
 * Hand-tagged index of every file in public/product-photos/.
 *
 * Replaces the old brand-only PHOTO_POOLS (lib/product-photos.ts). Every entry
 * carries pack-type, size and suitability tags so a caller can ask for exactly
 * the kind of shot a section needs — e.g. "a single canister" and "a case of
 * six, same brand" for a bundle — instead of a blind pick out of a whole
 * brand's photos, which previously let a bundle's images contradict its own
 * caption.
 */

import { photoImageUrl } from './image-url';

export type CatalogBrand =
  | 'smartwhip'
  | 'cream-deluxe'
  | 'fastgas'
  | 'goldwhip'
  | 'mosa'
  | 'comparison'
  | 'generic';

export type SubBrand = 'cream-cream' | 'instant-cream' | 'supremewhip';

export type PackType =
  | 'single'
  | 'multi-pack'
  | 'case-six'
  | 'bulk-group'
  | 'pallet'
  | 'warehouse-bulk'
  | 'logistics'
  | 'comparison'
  | 'accessory'
  | 'label-closeup'
  | 'boxes';

export interface PhotoEntry {
  /** Path relative to /product-photos/ */
  file: string;
  brand: CatalogBrand;
  subBrand?: SubBrand;
  packType: PackType;
  sizeGrams?: 580 | 615 | 640 | 2000;
  /** Clean, presentable shot — safe default for a hero/tile. */
  heroCandidate?: boolean;
  /** Unambiguously one canister — safe for the "single" side of a bundle. */
  bundleSingle?: boolean;
  /** Unambiguously a case/six-pack — safe for the "case" side of a bundle. */
  bundleCase?: boolean;
  /** Good fit for a dedicated pallet product page gallery. */
  palletPage?: boolean;
  /** Lifestyle shot with a recreational connotation (balloons, etc) — kept
   *  out of default hero/bundle rotation pending a brand-safety pass. */
  lifestyleFlag?: boolean;
}

export const PHOTO_CATALOG: PhotoEntry[] = [
  // ---------- SmartWhip ----------
  { file: 'smartwhip/single/smartwhip-silver-cylinder-held-in-hand.jpg', brand: 'smartwhip', packType: 'single', heroCandidate: true, bundleSingle: true },
  { file: 'smartwhip/single/smartwhip-silver-cylinder-closeup-in-box.jpg', brand: 'smartwhip', packType: 'single', bundleSingle: true },
  { file: 'smartwhip/single/smartwhip-silver-cylinder-in-box-closeup-angled.jpg', brand: 'smartwhip', packType: 'single', bundleSingle: true },
  { file: 'smartwhip/single/smartwhip-cylinder-held-dark-background.jpg', brand: 'smartwhip', packType: 'single', heroCandidate: true, bundleSingle: true },
  { file: 'smartwhip/single/smartwhip-cylinder-held-over-box-of-chargers.jpg', brand: 'smartwhip', packType: 'single' },
  { file: 'smartwhip/single/smartwhip-cylinder-on-box-of-cylinders.jpg', brand: 'smartwhip', packType: 'single' },
  { file: 'smartwhip/single/smartwhip-cylinder-on-box-with-bulbs.jpg', brand: 'smartwhip', packType: 'single' },
  { file: 'smartwhip/single/smartwhip-cylinder-on-boxes-top-down.jpg', brand: 'smartwhip', packType: 'single' },
  { file: 'smartwhip/single/smartwhip-cylinder-on-nitrous-oxide-boxes.jpg', brand: 'smartwhip', packType: 'single' },
  { file: 'smartwhip/single/smartwhip-cylinder-with-dispenser-nozzle-attached.jpg', brand: 'smartwhip', packType: 'single' },

  { file: 'smartwhip/multi-pack/smartwhip-silver-five-cylinders-with-nozzles-on-boxes.jpg', brand: 'smartwhip', packType: 'multi-pack' },
  { file: 'smartwhip/multi-pack/smartwhip-cylinders-group-with-crackers-01.jpg', brand: 'smartwhip', packType: 'multi-pack' },
  { file: 'smartwhip/multi-pack/smartwhip-cylinders-group-with-crackers-02.jpg', brand: 'smartwhip', packType: 'multi-pack' },
  { file: 'smartwhip/multi-pack/smartwhip-four-cylinders-car-trunk.jpg', brand: 'smartwhip', packType: 'multi-pack', heroCandidate: true },
  { file: 'smartwhip/multi-pack/smartwhip-four-cylinders-not-for-medical-use.jpg', brand: 'smartwhip', packType: 'multi-pack' },
  { file: 'smartwhip/multi-pack/smartwhip-four-cylinders-with-cracker-tools.jpg', brand: 'smartwhip', packType: 'multi-pack' },
  { file: 'smartwhip/multi-pack/smartwhip-three-cylinders-with-boxes.jpg', brand: 'smartwhip', packType: 'multi-pack' },

  { file: 'smartwhip/case-six/smartwhip-silver-cylinders-stacked-six-upside-down.jpg', brand: 'smartwhip', packType: 'case-six', bundleCase: true },
  { file: 'smartwhip/case-six/smartwhip-silver-six-cylinders-stacked.jpg', brand: 'smartwhip', packType: 'case-six', heroCandidate: true, bundleCase: true },
  { file: 'smartwhip/case-six/smartwhip-six-cylinders-group-on-boxes.jpg', brand: 'smartwhip', packType: 'case-six', bundleCase: true },
  { file: 'smartwhip/case-six/smartwhip-six-cylinders-not-for-medical-use-boxes.jpg', brand: 'smartwhip', packType: 'case-six' },

  { file: 'smartwhip/pallet/smartwhip-silver-wholesale-pallet-wrapped.jpg', brand: 'smartwhip', packType: 'pallet', palletPage: true },
  { file: 'smartwhip/pallet/smartwhip-wholesale-pallets-in-warehouse.jpg', brand: 'smartwhip', packType: 'pallet', palletPage: true },
  { file: 'smartwhip/pallet/smartwhip-wholesale-pallets-in-warehouse-2.jpg', brand: 'smartwhip', packType: 'pallet', palletPage: true, heroCandidate: true },

  { file: 'smartwhip/warehouse-bulk/smartwhip-silver-boxes-stacked-storage-room.jpg', brand: 'smartwhip', packType: 'warehouse-bulk' },
  { file: 'smartwhip/logistics/smartwhip-boxes-loaded-in-delivery-van.jpg', brand: 'smartwhip', packType: 'logistics' },

  // ---------- Cream Deluxe ----------
  { file: 'cream-deluxe/single/cream-deluxe-615g-cylinder-car-trunk-with-nozzle-box.jpg', brand: 'cream-deluxe', packType: 'single', sizeGrams: 615 },
  { file: 'cream-deluxe/single/cream-deluxe-cylinder-with-balloons.jpg', brand: 'cream-deluxe', packType: 'single', lifestyleFlag: true },
  { file: 'cream-deluxe/single/cream-deluxe-gold-cylinder-held-in-car.jpg', brand: 'cream-deluxe', packType: 'single', heroCandidate: true, bundleSingle: true },
  { file: 'cream-deluxe/single/cream-deluxe-gold-cylinder-held-over-open-box.jpg', brand: 'cream-deluxe', packType: 'single', bundleSingle: true },
  // cream-deluxe-gold-cylinder-in-kitchen-cupboard.jpg intentionally excluded —
  // has a visible unrelated phone number/business sticker in the background.
  { file: 'cream-deluxe/single/cream-deluxe-gold-cylinder-with-box-warehouse.jpg', brand: 'cream-deluxe', packType: 'single' },
  { file: 'cream-deluxe/single/cream-deluxe-single-box-on-carpet.jpg', brand: 'cream-deluxe', packType: 'single' },
  { file: 'cream-deluxe/single/cream-deluxe-large-tank-with-carry-handle.jpg', brand: 'cream-deluxe', packType: 'single', sizeGrams: 2000 },

  { file: 'cream-deluxe/multi-pack/cream-deluxe-615g-bulk-cylinders-carpet-layout.jpg', brand: 'cream-deluxe', packType: 'multi-pack', sizeGrams: 615 },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-615g-cylinders-bunch-closeup.jpg', brand: 'cream-deluxe', packType: 'multi-pack', sizeGrams: 615 },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-four-cylinders-kitchen-counter.jpg', brand: 'cream-deluxe', packType: 'multi-pack', heroCandidate: true },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-cylinders-group-on-desk.jpg', brand: 'cream-deluxe', packType: 'multi-pack' },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-cylinders-group-red-black-design.jpg', brand: 'cream-deluxe', packType: 'multi-pack' },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-cylinders-on-balcony-with-gold-box.jpg', brand: 'cream-deluxe', packType: 'multi-pack' },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-group-cylinders-against-wall.jpg', brand: 'cream-deluxe', packType: 'multi-pack' },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-gold-cylinders-pair-01.jpg', brand: 'cream-deluxe', packType: 'multi-pack' },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-gold-cylinders-pair-02.jpg', brand: 'cream-deluxe', packType: 'multi-pack' },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-cylinders-with-mosa-chargers-box-01.jpg', brand: 'cream-deluxe', packType: 'multi-pack' },
  { file: 'cream-deluxe/multi-pack/cream-deluxe-cylinders-with-mosa-chargers-box-02.jpg', brand: 'cream-deluxe', packType: 'multi-pack' },

  { file: 'cream-deluxe/case-six/cream-deluxe-cylinder-and-6pack-box.jpg', brand: 'cream-deluxe', packType: 'case-six', heroCandidate: true, bundleCase: true },
  { file: 'cream-deluxe/case-six/cream-deluxe-cylinders-standing-and-lying-in-box.jpg', brand: 'cream-deluxe', packType: 'case-six', bundleCase: true },

  { file: 'cream-deluxe/bulk-group/cream-deluxe-wholesale-group-twenty-cylinders.jpg', brand: 'cream-deluxe', packType: 'bulk-group' },

  { file: 'cream-deluxe/pallet/cream-deluxe-615g-pallet-with-cylinders-display.jpg', brand: 'cream-deluxe', packType: 'pallet', sizeGrams: 615, palletPage: true },
  { file: 'cream-deluxe/pallet/cream-deluxe-640g-pallet-crate-overpack.jpg', brand: 'cream-deluxe', packType: 'pallet', sizeGrams: 640, palletPage: true, heroCandidate: true },
  { file: 'cream-deluxe/pallet/cream-deluxe-pallet-crate-with-boxes-below.jpg', brand: 'cream-deluxe', packType: 'pallet', palletPage: true },
  { file: 'cream-deluxe/pallet/cream-deluxe-pallet-stacked-this-side-up-boxes.jpg', brand: 'cream-deluxe', packType: 'pallet', palletPage: true },
  { file: 'cream-deluxe/pallet/cream-deluxe-pallets-in-shipping-container.jpg', brand: 'cream-deluxe', packType: 'pallet', palletPage: true },
  { file: 'cream-deluxe/pallet/cream-deluxe-wholesale-pallets-on-truck.jpg', brand: 'cream-deluxe', packType: 'pallet', palletPage: true },

  { file: 'cream-deluxe/warehouse-bulk/cream-deluxe-gold-box-closeup-warehouse.jpg', brand: 'cream-deluxe', packType: 'warehouse-bulk' },
  { file: 'cream-deluxe/warehouse-bulk/cream-deluxe-gold-box-in-warehouse-stack.jpg', brand: 'cream-deluxe', packType: 'warehouse-bulk' },
  { file: 'cream-deluxe/warehouse-bulk/cream-deluxe-gold-boxes-warehouse-closeup.jpg', brand: 'cream-deluxe', packType: 'warehouse-bulk' },

  { file: 'cream-deluxe/accessories/cream-deluxe-carrying-pouch-with-strap.jpg', brand: 'cream-deluxe', packType: 'accessory' },
  { file: 'cream-deluxe/accessories/cream-deluxe-flatlay-with-flavor-pouches-and-nozzles.jpg', brand: 'cream-deluxe', packType: 'accessory' },

  { file: 'cream-deluxe/sub-brands/cream-cream/cream-c-r-e-a-m-cylinders-trio-royal-quality-01.jpg', brand: 'cream-deluxe', subBrand: 'cream-cream', packType: 'multi-pack' },
  { file: 'cream-deluxe/sub-brands/cream-cream/cream-c-r-e-a-m-cylinders-trio-royal-quality-02.jpg', brand: 'cream-deluxe', subBrand: 'cream-cream', packType: 'multi-pack' },
  { file: 'cream-deluxe/sub-brands/cream-cream/cream-c-r-e-a-m-yellow-nozzle-tips-bag.jpg', brand: 'cream-deluxe', subBrand: 'cream-cream', packType: 'accessory' },

  { file: 'cream-deluxe/sub-brands/instant-cream/instant-cream-640g-cylinder-with-regulator.jpg', brand: 'cream-deluxe', subBrand: 'instant-cream', packType: 'single', sizeGrams: 640 },
  { file: 'cream-deluxe/sub-brands/instant-cream/instant-cream-two-cylinders-640g-with-regulator.jpg', brand: 'cream-deluxe', subBrand: 'instant-cream', packType: 'multi-pack', sizeGrams: 640 },

  // ---------- FastGas ----------
  { file: 'fastgas/single/fastgas-cream-charger-cylinder-closeup.jpg', brand: 'fastgas', packType: 'single' },
  { file: 'fastgas/multi-pack/fastgas-cream-charger-cylinders-pair-studio.jpg', brand: 'fastgas', packType: 'multi-pack', heroCandidate: true },
  { file: 'fastgas/multi-pack/fastgas-cream-charger-cylinders-trio-615g.jpg', brand: 'fastgas', packType: 'multi-pack', sizeGrams: 615 },
  { file: 'fastgas/pallet/fastgas-boxes-wholesale-pallet-warehouse.jpg', brand: 'fastgas', packType: 'pallet', palletPage: true },
  { file: 'fastgas/warehouse-bulk/fastgas-cylinder-on-wholesale-boxes-warehouse.jpg', brand: 'fastgas', packType: 'warehouse-bulk' },
  { file: 'fastgas/labels/fastgas-cream-charger-box-label-closeup-01.jpg', brand: 'fastgas', packType: 'label-closeup' },
  { file: 'fastgas/labels/fastgas-cream-charger-box-label-closeup-02.jpg', brand: 'fastgas', packType: 'label-closeup' },

  // ---------- GoldWhip ----------
  { file: 'goldwhip/multi-pack/goldwhip-cylinders-back-label-pair.jpg', brand: 'goldwhip', packType: 'multi-pack' },
  { file: 'goldwhip/multi-pack/goldwhip-premium-n2o-cylinders-group-five.jpg', brand: 'goldwhip', packType: 'multi-pack', heroCandidate: true },
  { file: 'goldwhip/multi-pack/goldwhip-premium-n2o-cylinders-trio-01.jpg', brand: 'goldwhip', packType: 'multi-pack' },
  { file: 'goldwhip/multi-pack/goldwhip-premium-n2o-cylinders-trio-02.jpg', brand: 'goldwhip', packType: 'multi-pack' },
  { file: 'goldwhip/boxes/goldwhip-8g-chargers-bulk-box.jpg', brand: 'goldwhip', packType: 'boxes' },
  { file: 'goldwhip/boxes/goldwhip-cream-chargers-boxes-with-cylinder.jpg', brand: 'goldwhip', packType: 'boxes' },
  { file: 'goldwhip/boxes/goldwhip-premium-cream-chargers-boxes-with-cylinder-closeup.jpg', brand: 'goldwhip', packType: 'boxes' },

  // ---------- Mosa ----------
  { file: 'mosa/mosa-cream-chargers-box-in-carton.jpg', brand: 'mosa', packType: 'boxes' },
  { file: 'mosa/mosa-cream-chargers-bulk-boxes-open-case.jpg', brand: 'mosa', packType: 'bulk-group' },

  // ---------- Multi-brand comparison ----------
  { file: 'comparison-multibrand/cream-deluxe-and-smartwhip-group-office-desk.jpg', brand: 'comparison', packType: 'comparison' },
  { file: 'comparison-multibrand/fastgas-smartwhip-mosa-comparison.jpg', brand: 'comparison', packType: 'comparison' },
  { file: 'comparison-multibrand/smartwhip-and-cream-deluxe-cylinders-with-balloon.jpg', brand: 'comparison', packType: 'comparison', lifestyleFlag: true },
  { file: 'comparison-multibrand/smartwhip-and-cream-deluxe-pallets-warehouse-corner.jpg', brand: 'comparison', packType: 'comparison' },
  { file: 'comparison-multibrand/smartwhip-and-cream-deluxe-stacked-alternating.jpg', brand: 'comparison', packType: 'comparison' },
  { file: 'comparison-multibrand/smartwhip-silver-cream-deluxe-615g-gold-comparison.jpg', brand: 'comparison', packType: 'comparison' },
  { file: 'comparison-multibrand/smartwhip-silver-vs-cream-deluxe-615g-comparison.jpg', brand: 'comparison', packType: 'comparison', heroCandidate: true },

  // ---------- Generic / unbranded ----------
  { file: 'generic-unbranded/nitrous-oxide-bulbs-open-box-pink-nozzles.jpg', brand: 'generic', packType: 'boxes' },
  { file: 'generic-unbranded/nitrous-oxide-cylinder-back-label-580g.jpg', brand: 'generic', packType: 'label-closeup', sizeGrams: 580 },
  { file: 'generic-unbranded/unbranded-blue-bulbs-box-top-view-01.jpg', brand: 'generic', packType: 'boxes' },
  { file: 'generic-unbranded/unbranded-blue-bulbs-box-top-view-02.jpg', brand: 'generic', packType: 'boxes' },
  { file: 'generic-unbranded/unbranded-blue-bulbs-box-top-view-03.jpg', brand: 'generic', packType: 'boxes' },
  { file: 'generic-unbranded/unbranded-blue-bulbs-box-top-view-04.jpg', brand: 'generic', packType: 'boxes' },
  { file: 'generic-unbranded/unbranded-blue-bulbs-box-with-cartons-behind.jpg', brand: 'generic', packType: 'boxes' },
  { file: 'generic-unbranded/unbranded-bulbs-with-cracker-tools-multi-box.jpg', brand: 'generic', packType: 'accessory' },
  { file: 'generic-unbranded/blue-bulbs-box-with-pink-nozzle-attachments.jpg', brand: 'generic', packType: 'accessory' },
  { file: 'generic-unbranded/bulk-2kg-nitrous-tank-yellow-handle.jpg', brand: 'generic', packType: 'single', sizeGrams: 2000, heroCandidate: true },
  { file: 'generic-unbranded/caliper-measuring-charger-nozzle-component.jpg', brand: 'generic', packType: 'accessory' },
  { file: 'generic-unbranded/supremewhip-ultra-pure-boxes-with-cracker-tool.jpg', brand: 'generic', subBrand: 'supremewhip', packType: 'boxes' },
  { file: 'generic-unbranded/ultra-pure-cream-chargers-bulk-pile.jpg', brand: 'generic', packType: 'bulk-group' },

  // ---------- Warehouse (unbranded) ----------
  { file: 'warehouse-generic/warehouse-factory-floor-mass-cylinders-01.jpg', brand: 'generic', packType: 'warehouse-bulk' },
  { file: 'warehouse-generic/warehouse-factory-floor-mass-cylinders-02.jpg', brand: 'generic', packType: 'warehouse-bulk' },
  { file: 'warehouse-generic/warehouse-wrapped-pallets-overview-01.jpg', brand: 'generic', packType: 'pallet', palletPage: true },
  { file: 'warehouse-generic/warehouse-wrapped-pallets-overview-02.jpg', brand: 'generic', packType: 'pallet', palletPage: true },
];

export function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export interface PhotoQuery {
  brand?: CatalogBrand;
  subBrand?: SubBrand;
  packType?: PackType | PackType[];
  sizeGrams?: number;
  heroCandidate?: boolean;
  bundleSingle?: boolean;
  bundleCase?: boolean;
  palletPage?: boolean;
  /** Set false to allow lifestyle-flagged photos through. Default: excluded. */
  includeLifestyleFlagged?: boolean;
}

function matches(entry: PhotoEntry, query: PhotoQuery): boolean {
  if (query.brand && entry.brand !== query.brand) return false;
  if (query.subBrand && entry.subBrand !== query.subBrand) return false;
  if (query.packType) {
    const types = Array.isArray(query.packType) ? query.packType : [query.packType];
    if (!types.includes(entry.packType)) return false;
  }
  if (query.sizeGrams && entry.sizeGrams !== query.sizeGrams) return false;
  if (query.heroCandidate && !entry.heroCandidate) return false;
  if (query.bundleSingle && !entry.bundleSingle) return false;
  if (query.bundleCase && !entry.bundleCase) return false;
  if (query.palletPage && !entry.palletPage) return false;
  if (!query.includeLifestyleFlagged && entry.lifestyleFlag) return false;
  return true;
}

/** All catalog entries matching a query, in catalog order (stable). */
export function queryPhotos(query: PhotoQuery): PhotoEntry[] {
  return PHOTO_CATALOG.filter((entry) => matches(entry, query));
}

/**
 * Deterministic single pick — same (seed, query) always returns the same
 * file, so re-renders and rebuilds stay stable. Falls back to `fallback`
 * (or /api/town-image) if nothing in the catalog matches the query.
 */
export function pickTaggedPhoto(seed: string, query: PhotoQuery, fallback?: string): string {
  const candidates = queryPhotos(query);
  if (candidates.length === 0) {
    if (fallback) return fallback;
    throw new Error(`pickTaggedPhoto: no photo matches query ${JSON.stringify(query)}`);
  }
  const index = hashString(seed) % candidates.length;
  return photoUrl(candidates[index].file);
}

/**
 * Same deterministic pick as pickTaggedPhoto, but returns the raw
 * catalog-relative path (e.g. "smartwhip/single/foo.jpg") instead of the
 * static /product-photos/ URL — for callers that route the photo through
 * /api/town-image?photo=... to get the baked town-name banner + watermark.
 */
export function pickTaggedPhotoFile(seed: string, query: PhotoQuery): string | null {
  const candidates = queryPhotos(query);
  if (candidates.length === 0) return null;
  const index = hashString(seed) % candidates.length;
  return candidates[index].file;
}

/** Deterministic picks across one query per slot (e.g. bundle single + case). */
export function pickTaggedPhotos(seed: string, queries: PhotoQuery[], fallback?: string): string[] {
  return queries.map((query, i) => pickTaggedPhoto(`${seed}:${i}`, query, fallback));
}

/**
 * Builds the public URL for a catalog-relative file path.
 *
 * Delegates to lib/image-url so the catalogue follows the same local/R2
 * switch as every other image: the bucket's `photos/` prefix when
 * NEXT_PUBLIC_IMAGE_BASE_URL is set, the committed originals otherwise.
 */
export function photoUrl(file: string): string {
  return photoImageUrl(file);
}
