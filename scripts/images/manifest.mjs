/**
 * Image build manifest.
 *
 * Every image the site serves is produced by scripts/build-images.mjs and
 * uploaded to Cloudflare R2 by scripts/push-images.mjs. Nothing under the
 * build output directory is ever hand-edited, so a served image can always
 * be reproduced from its source.
 *
 * The build writes a tree whose shape IS the R2 key layout — the push script
 * walks it and uses each file's relative path as the object key, so there is
 * no second place where keys are assembled and nothing can drift:
 *
 *   public/images/site/hero-01-cylinders.jpg   ->  site/hero-01-cylinders.jpg
 *   public/images/photos/mosa/foo.jpg          ->  photos/mosa/foo.jpg
 *
 * Two kinds of image go in:
 *
 *   1. Hand-declared images (IMAGES below) — heroes, section art and brand
 *      assets, each with an explicit crop and output size.
 *   2. The product-photo catalogue — every file listed in lib/photo-catalog.ts,
 *      rebuilt to a consistent ceiling. That file is the single source of
 *      truth for which photos the site may use, so the build reads it rather
 *      than walking the directory; photos deliberately excluded there (e.g.
 *      the one with an unrelated business sticker in shot) stay off the CDN.
 */

/** Where the build writes. Mirrors the R2 key layout exactly. */
export const OUTPUT_DIR = 'public/images';

/** Where hand-fetched originals sit locally (gitignored). */
export const SOURCE_DIR = 'assets-src';

/** Key prefix for hand-declared images. */
export const SITE_PREFIX = 'site';

/** Key prefix for the product-photo catalogue. */
export const PHOTO_PREFIX = 'photos';

/** Catalogue originals, relative to the repo root. */
export const PHOTO_SOURCE_DIR = 'public/product-photos';

/**
 * Catalogue renditions. The originals top out around 1035x1280, so the cap
 * only ever trims an oversized frame — `withoutEnlargement` keeps the build
 * from inventing pixels, and next/image still resizes on top of this.
 */
export const PHOTO_OUTPUT = {
  maxEdge: 1600,
  jpegQuality: 82,
  webpQuality: 80,
};

export const IMAGES = [
  {
    id: 'hero-01-cylinders',
    // INTERIM. The only real product photography that exists is the
    // catalogue's one studio-lit frame, and it is 641x1024 — well under the
    // 2600x3250 the hero slot wants, so it is upscaled ~2x and sharpened.
    // It reads acceptably at viewing distance on a dark panel, and it is at
    // least the actual product. Replace with HERO-01 from the brief.
    //
    // Rejected alternative: Pexels 35727294 (a whipper in use) is sharp and
    // correctly licensed, but the full frame is a street-food stall — corn
    // dogs, ketchup, bubble tea. Wrong register for a trade supplier, and no
    // crop fixes the context.
    source: 'public/product-photos/fastgas/multi-pack/fastgas-cream-charger-cylinders-pair-studio.jpg',
    interim: true,
    alt: 'A pair of FastGas 640g food-grade nitrous oxide cylinders',
    // Source is lit on black; pad onto black so the frame and the panel merge.
    pad: { background: '#000000', fit: 'contain' },
    sharpen: true,
    outputs: [{ name: 'hero-01-cylinders', width: 1600, height: 2000 }],
  },
  {
    id: 'spec-01-kitchen-prep',
    source: 'pexels-5908008-kitchen-prep.jpg',
    sourceUrl: 'https://images.pexels.com/photos/5908008/pexels-photo-5908008.jpeg',
    credit: {
      platform: 'Pexels',
      licence: 'Pexels License — free for commercial use, modification allowed, attribution not required',
      page: 'https://www.pexels.com/photo/crop-unrecognizable-woman-beating-eggs-with-mixer-5908008/',
    },
    alt: 'A professional kitchen worktop with whisk, eggs and a mixing bowl',
    // Source is 5040x3360. The hand mixer dominates the upper frame, and the
    // copy beside this image is about cylinders removing manual whisking —
    // so crop to the lower-left prep surface and leave the mixer out.
    crop: { extract: { left: 300, top: 1500, width: 2790, height: 1860 } },
    outputs: [{ name: 'spec-01-kitchen-prep', width: 3000, height: 2000 }],
  },
  {
    id: 'buy-hero-canister',
    // Was public/IMG_1867.jpeg, referenced by that camera filename from five
    // buy pages. Same frame, named for the slot it fills.
    source: 'public/IMG_1867.jpeg',
    alt: 'SmartWhip 640g nitrous oxide canister',
    outputs: [{ name: 'buy-hero-canister', width: 1000, height: 1000 }],
  },
  {
    id: 'og-image',
    // Open Graph card. Already authored at the 1.91:1 Facebook/X size, so
    // this is a straight re-encode rather than a crop.
    source: 'public/og_image/og_image.jpeg',
    alt: 'ApexWhips — premium SmartWhip cream chargers, UK delivery',
    outputs: [{ name: 'og-image', width: 1200, height: 630 }],
  },
  {
    id: 'logo',
    // Referenced as an absolute URL from the Organization JSON-LD. Google
    // wants at least 112x112; 512 square leaves room without shipping the
    // full 856px original.
    source: 'public/logo/logo.jpeg',
    alt: 'ApexWhips logo',
    outputs: [{ name: 'logo', width: 512, height: 512 }],
  },
  {
    id: 'town-base-default',
    // Base plates for /api/town-image. Satori cannot decode WebP, and the
    // route composites over these with sharp, so both are plain JPEG.
    source: 'public/smartwhip-6pcs.jpg',
    alt: 'Six SmartWhip cylinders',
    outputs: [{ name: 'town-base-default', width: 1000, height: 1000 }],
  },
  {
    id: 'town-base-single',
    source: 'public/smartwhip-silver.jpg',
    alt: 'A single SmartWhip silver cylinder',
    outputs: [{ name: 'town-base-single', width: 1000, height: 1000 }],
  },
];
