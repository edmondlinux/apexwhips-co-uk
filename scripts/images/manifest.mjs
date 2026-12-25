/**
 * Image build manifest.
 *
 * Every derived image the site uses is declared here with its source, its
 * crop, and the exact output sizes from docs/photography-brief.md. The build
 * (scripts/build-images.mjs) is the only thing that writes to the output
 * directory, so a derived image is never hand-edited and never drifts from
 * the spec.
 *
 * Sources live in assets-src/ and are gitignored — they are large originals,
 * and the whole point of the R2 move is to keep binaries out of the repo and
 * off the Vercel deploy. `sourceUrl` records where each one came from so the
 * set can be rebuilt from scratch: `node scripts/images/fetch-sources.mjs`.
 */

/** Where the build writes. Served from /images/... until R2 takes over. */
export const OUTPUT_DIR = 'public/images';

/** Where originals are expected to sit locally (gitignored). */
export const SOURCE_DIR = 'assets-src';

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
];
