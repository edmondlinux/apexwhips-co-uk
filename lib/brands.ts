import type { CatalogBrand } from '@/lib/photo-catalog';
import { PRICES } from '@/constants';

/**
 * Confirmed pallet-tier facts for a brand. Only set this for brands with a
 * real, confirmed pallet price — never invent one. Brands without a
 * confirmed pallet (FastGas, GoldWhip today) should route to a quote CTA
 * instead of a number.
 */
export interface PalletInfo {
  price: string;
  boxes: number;
  canistersPerBox: number;
  totalCanisters: number;
  sizeGrams: 580 | 615 | 640 | 2000;
  netWeightKg: number;
  pricePerBox: string;
  pricePerCanister: string;
}

/**
 * Single source of truth for brand comparison facts — reused by /buy/compare
 * and the town-page comparison sections so both show the same real claims.
 */
export interface BrandInfo {
  name: string;
  sizes: string;
  bestFor: string;
  /** Short, factual stock-availability line — distinct from `bestFor`. */
  availability: string;
  href: string;
  /** Brand key in the tagged photo catalog (lib/photo-catalog.ts). */
  catalogBrand: CatalogBrand;
  /** Retail single-canister price. Every brand we stock sells at the same
   *  published retail tier today — see PRICES in constants/index.ts. */
  price: string;
  casePrice: string;
  /** Only set for brands with a confirmed pallet price. */
  pallet?: PalletInfo;
}

export const BRANDS: BrandInfo[] = [
  {
    name: 'SmartWhip',
    sizes: '640g, 2kg',
    bestFor: 'Most popular — widest stock availability',
    availability: 'In stock — widest availability',
    href: '/buy/smartwhip',
    catalogBrand: 'smartwhip',
    price: PRICES.single,
    casePrice: PRICES.case,
    pallet: {
      price: '£4,000',
      boxes: 84,
      canistersPerBox: 6,
      totalCanisters: 504,
      sizeGrams: 640,
      netWeightKg: 322.6,
      pricePerBox: '£47.62',
      pricePerCanister: '£7.94',
    },
  },
  {
    name: 'FastGas',
    sizes: '640g, 2kg',
    bestFor: 'Direct alternative when SmartWhip is low on stock',
    availability: 'In stock — secondary supply line',
    href: '/buy/fast-gas',
    catalogBrand: 'fastgas',
    price: PRICES.single,
    casePrice: PRICES.case,
  },
  {
    name: 'Cream Deluxe',
    sizes: '615g, 640g',
    bestFor: 'Popular with cafes and restaurants',
    availability: 'In stock — cafe & restaurant favourite',
    href: '/buy/cream-chargers',
    catalogBrand: 'cream-deluxe',
    price: PRICES.single,
    casePrice: PRICES.case,
    pallet: {
      price: '£3,800',
      boxes: 84,
      canistersPerBox: 6,
      totalCanisters: 504,
      sizeGrams: 615,
      netWeightKg: 310.0,
      pricePerBox: '£45.24',
      pricePerCanister: '£7.54',
    },
  },
  {
    name: 'GoldWhip',
    sizes: '640g, 2kg',
    bestFor: 'Available on request',
    availability: 'Available on request',
    href: '/buy/cream-chargers',
    catalogBrand: 'goldwhip',
    price: PRICES.single,
    casePrice: PRICES.case,
  },
];
