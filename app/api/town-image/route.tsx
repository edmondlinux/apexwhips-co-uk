import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import fs from 'fs/promises';
import path from 'path';
import { imageUrl, photoImageUrl, imagesAreRemote } from '@/lib/image-url';
import { PHOTO_CATALOG } from '@/lib/photo-catalog';

export const runtime = 'nodejs';

const SIZE = 1000;

// Satori (next/og's ImageResponse) can't decode WebP, and sharp composites
// over these, so the build emits both base plates as plain JPEG.
const BASE_IMAGES = {
  default: 'town-base-default.jpg',
  single: 'town-base-single.jpg',
} as const;

type BaseKey = keyof typeof BASE_IMAGES;

/** Allowlist of catalogue photos — `photo` arrives on a public query string. */
const CATALOG_FILES = new Set(PHOTO_CATALOG.map((entry) => entry.file));

const bufferCache = new Map<string, Buffer>();

/**
 * Loads a built image by the URL the site would request for it. With images
 * on R2 that is a fetch against the bucket's public hostname; locally it is a
 * read out of `public/`. Either way the bytes are memoised, so a cold start
 * pays for each distinct photo once and every later request composites from
 * memory.
 */
async function loadImage(url: string): Promise<Buffer | null> {
  const cached = bufferCache.get(url);
  if (cached) return cached;

  let buffer: Buffer;
  try {
    if (imagesAreRemote) {
      const response = await fetch(url, { cache: 'force-cache' });
      if (!response.ok) return null;
      buffer = Buffer.from(await response.arrayBuffer());
    } else {
      buffer = await fs.readFile(path.join(process.cwd(), 'public', url.replace(/^\/+/, '')));
    }
  } catch {
    return null;
  }

  bufferCache.set(url, buffer);
  return buffer;
}

function baseImageBuffer(key: BaseKey): Promise<Buffer | null> {
  return loadImage(imageUrl(BASE_IMAGES[key]));
}

/** Loads a catalogue photo, rejecting anything not actually in the catalogue. */
function productPhotoBuffer(relativePath: string): Promise<Buffer | null> {
  if (!CATALOG_FILES.has(relativePath)) return Promise.resolve(null);
  return loadImage(photoImageUrl(relativePath));
}

function sanitizeBase(raw: string | null): BaseKey {
  return raw === 'single' ? 'single' : 'default';
}

function sanitizeCity(raw: string | null) {
  const cleaned = (raw || '').replace(/[^\w\s'-]/g, '').trim();
  return cleaned.slice(0, 40) || 'Your Area';
}

function fontSizeFor(text: string) {
  if (text.length > 34) return 32;
  if (text.length > 28) return 38;
  if (text.length > 22) return 46;
  if (text.length > 16) return 52;
  return 58;
}

/**
 * Per-city banner + watermark overlay (transparent everywhere else),
 * rendered once per unique city name via Satori/ImageResponse and cached —
 * Satori's text rendering is the slow part (hundreds of ms to seconds) but
 * is identical for every photo slot of a given city, so it only needs to
 * run once per city rather than once per (city x photo) combination. The
 * actual per-request photo loading/resizing/compositing below is handled
 * by sharp (native, fast) instead.
 */
const overlayCache = new Map<string, Buffer>();

async function getCityOverlay(city: string): Promise<Buffer> {
  const cached = overlayCache.get(city);
  if (cached) return cached;

  const text = `Buy Smartwhip in ${city}`;
  const response = new ImageResponse(
    (
      <div style={{ width: SIZE, height: SIZE, display: 'flex', position: 'relative' }}>
        {/* Light scrim to settle the photo's own background against the
            near-white page ground. Satori does not implement `inset`, so the
            box needs explicit offsets and dimensions or it collapses. */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: SIZE,
            height: SIZE,
            display: 'flex',
            background:
              'linear-gradient(180deg, rgba(23,23,23,0.18) 0%, rgba(23,23,23,0.02) 35%, rgba(23,23,23,0.04) 65%, rgba(23,23,23,0.3) 100%)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: '42%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '26px 24px',
            background: 'rgba(23,23,23,0.92)',
          }}
        >
          <span
            style={{
              color: '#ffffff',
              fontSize: fontSizeFor(text),
              fontWeight: 800,
              letterSpacing: '-0.02em',
              textTransform: 'uppercase',
              textAlign: 'center',
            }}
          >
            {text}
          </span>
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 18,
            right: 22,
            display: 'flex',
            padding: '6px 14px',
            background: 'rgba(23,23,23,0.8)',
            borderRadius: 999,
          }}
        >
          <span
            style={{
              color: 'white',
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '-0.01em',
              textShadow: '0 1px 4px rgba(0,0,0,0.5)',
            }}
          >
            ApexWhips.co.uk
          </span>
        </div>
      </div>
    ),
    { width: SIZE, height: SIZE }
  );

  const arrayBuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arrayBuffer);
  overlayCache.set(city, buffer);
  return buffer;
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const city = sanitizeCity(searchParams.get('name'));
  const photoParam = searchParams.get('photo');

  const photoBuffer =
    (photoParam ? await productPhotoBuffer(photoParam) : null) ??
    (await baseImageBuffer(sanitizeBase(searchParams.get('base'))));

  if (!photoBuffer) {
    // Only reachable if the bucket is unreachable or the base plate was never
    // pushed; a 502 beats compositing onto nothing and caching the result.
    return new Response('Base image unavailable', { status: 502 });
  }

  const overlay = await getCityOverlay(city);

  const composited = await sharp(photoBuffer)
    .resize(SIZE, SIZE, { fit: 'cover' })
    .composite([{ input: overlay, top: 0, left: 0 }])
    .jpeg({ quality: 85 })
    .toBuffer();

  return new Response(new Uint8Array(composited), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
