import type { NextConfig } from 'next';

/**
 * Images are built locally (scripts/build-images.mjs) and pushed to a
 * Cloudflare R2 bucket (scripts/push-images.mjs) rather than shipped in the
 * Vercel deployment. `NEXT_PUBLIC_IMAGE_BASE_URL` points at the bucket's
 * public hostname; its host has to be allowed here before next/image will
 * optimise anything served from it.
 *
 * Derived from the env var rather than hardcoded, so moving the bucket or
 * putting a different CDN in front is a config change, not a code change.
 */
function remoteImageHost() {
  const base = process.env.NEXT_PUBLIC_IMAGE_BASE_URL;
  if (!base) {
    // The build output under public/images/ is gitignored, so on a deploy this
    // does not degrade gracefully: the site images 404 and only the committed
    // product-photo originals still resolve. Say so during the build rather
    // than letting it surface as missing heroes in production.
    if (process.env.NODE_ENV === 'production') {
      console.warn(
        [
          '',
          '  NEXT_PUBLIC_IMAGE_BASE_URL is not set for this production build.',
          '  Site images (hero, OG card, logo) will 404 — they are not in the deploy.',
          '  Set it to the R2 bucket hostname, e.g. https://images.apexwhips.co.uk',
          '',
        ].join('\n'),
      );
    }
    return [];
  }
  try {
    const { protocol, hostname } = new URL(base);
    return [
      {
        protocol: protocol.replace(':', '') as 'http' | 'https',
        hostname,
      },
    ];
  } catch {
    // A malformed value should not take the build down; images simply fall
    // back to the local `public/` copies.
    console.warn(`Ignoring malformed NEXT_PUBLIC_IMAGE_BASE_URL: ${base}`);
    return [];
  }
}

const nextConfig: NextConfig = {
  experimental: {
    ppr: true,
    clientSegmentCache: true,
  },
  images: {
    remotePatterns: remoteImageHost(),
  },
};

export default nextConfig;
