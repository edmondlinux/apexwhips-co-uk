import { absoluteImageUrl } from '@/lib/image-url';

export const PRICES = {
  single: '£30',
  case: '£130',
} as const;

export const TOWNS_PER_PAGE_HOME = 12;
export const TOWNS_PER_PAGE_SHOP = 24;
export const BOTTOM_SHEET_SCROLL_THRESHOLD = 2500;
export const BOTTOM_SHEET_RESULTS_LIMIT = 10;

export const SITE_NAME = 'ApexWhips';
export const BASE_URL = process.env.BASE_URL || 'https://www.apexwhips.co.uk';

/**
 * Open Graph / Twitter card art. Crawlers require an absolute URL, so this
 * resolves to the R2 object when NEXT_PUBLIC_IMAGE_BASE_URL is set and to a
 * BASE_URL-qualified local path otherwise.
 */
export const OG_IMAGE = absoluteImageUrl('og-image.jpg', BASE_URL);

/** Organization logo for JSON-LD — absolute for the same reason. */
export const LOGO_IMAGE = absoluteImageUrl('logo.jpg', BASE_URL);
