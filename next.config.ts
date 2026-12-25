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
  if (!base) return [];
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
