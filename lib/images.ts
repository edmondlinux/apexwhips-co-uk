/**
 * Shared `sizes` strings for responsive images.
 *
 * Ported from the Saleor Storefront design system. Keeping these in one place
 * stops each call site inventing its own breakpoint maths, which is how images
 * end up downloading at 2x the width they render at.
 */

/** Half-width panel beside copy — editorial hero, image-with-text. */
export const SPLIT_PANEL_IMAGE_SIZES = '(max-width: 1024px) 100vw, 50vw';

/** Product/category tile in a 2–4 column grid. */
export const TILE_IMAGE_SIZES =
  '(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw';

/** Four-up grid (town cards). */
export const TILE_IMAGE_SIZES_4UP =
  '(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw';

/** Edge-to-edge band image. */
export const FULL_BLEED_IMAGE_SIZES = '100vw';
