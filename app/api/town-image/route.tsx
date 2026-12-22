import { ImageResponse } from 'next/og';
import sharp from 'sharp';
import fs from 'fs';
import path from 'path';

export const runtime = 'nodejs';

const SIZE = 1000;

// Satori (next/og's ImageResponse) can't decode WebP — these are
// pre-converted JPEG versions of smartwhip-6pcs.webp / Smartwhip-silver.png.webp.
const BASE_IMAGES = {
  default: 'smartwhip-6pcs.jpg',
  single: 'smartwhip-silver.jpg',
} as const;

type BaseKey = keyof typeof BASE_IMAGES;

const PRODUCT_PHOTOS_ROOT = path.join(process.cwd(), 'public', 'product-photos');

const bufferCache = new Map<string, Buffer>();

function readBuffer(absolutePath: string): Buffer {
  const cached = bufferCache.get(absolutePath);
  if (cached) return cached;
  const buffer = fs.readFileSync(absolutePath);
  bufferCache.set(absolutePath, buffer);
  return buffer;
}

function baseImageBuffer(key: BaseKey): Buffer {
  return readBuffer(path.join(process.cwd(), 'public', BASE_IMAGES[key]));
}

/** Reads a real catalog photo by its relative path under product-photos/, with
 *  path-traversal protection since `photo` comes from a public query string. */
function productPhotoBuffer(relativePath: string): Buffer | null {
  const resolved = path.resolve(PRODUCT_PHOTOS_ROOT, relativePath);
  if (!resolved.startsWith(PRODUCT_PHOTOS_ROOT + path.sep)) return null;
  try {
    return readBuffer(resolved);
  } catch {
    return null;
  }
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
        {/* Scrim so the photo edges resolve into the dark page ground
            instead of ending on a bright rectangle. */}
        {/* Satori does not implement `inset`; the box needs explicit
            offsets and dimensions or it collapses to zero size. */}
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: SIZE,
            height: SIZE,
            display: 'flex',
            background:
              'linear-gradient(180deg, rgba(12,10,9,0.55) 0%, rgba(12,10,9,0.18) 28%, rgba(12,10,9,0.25) 62%, rgba(12,10,9,0.8) 100%)',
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
            background:
              'linear-gradient(90deg, rgba(161,98,7,0.97) 0%, rgba(245,158,11,0.97) 50%, rgba(161,98,7,0.97) 100%)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.5)',
          }}
        >
          <span
            style={{
              color: '#0c0a09',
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
            background: 'rgba(12,10,9,0.72)',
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
    (photoParam && productPhotoBuffer(photoParam)) || baseImageBuffer(sanitizeBase(searchParams.get('base')));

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
