/**
 * Resolves a built image to the URL the site should request.
 *
 * Images are built locally (`npm run images:build`) and pushed to Cloudflare
 * R2 (`npm run images:push`). With `NEXT_PUBLIC_IMAGE_BASE_URL` set they come
 * from the bucket's public hostname; without it they come from the copies the
 * build leaves in `public/`, so local development works with no bucket and no
 * credentials.
 *
 * The two prefixes match the R2 key layout the build writes:
 *
 *   imageUrl('hero-01-cylinders.jpg')
 *     -> https://images.apexwhips.co.uk/site/hero-01-cylinders.jpg
 *     -> /images/site/hero-01-cylinders.jpg          (no base URL configured)
 *
 *   photoImageUrl('mosa/mosa-cream-chargers-box-in-carton.jpg')
 *     -> https://images.apexwhips.co.uk/photos/mosa/...
 *     -> /product-photos/mosa/...                    (no base URL configured)
 *
 * The catalogue's local fallback points at the committed originals rather than
 * the build output, so a fresh clone renders product photos before anything
 * has been built.
 */
const base = process.env.NEXT_PUBLIC_IMAGE_BASE_URL?.replace(/\/+$/, '');

function join(prefix: string, name: string): string {
  return `${prefix}/${name.replace(/^\/+/, '')}`;
}

/** A hand-declared image from the manifest, by its built file name. */
export function imageUrl(name: string): string {
  return base ? `${base}/${join('site', name)}` : `/images/${join('site', name)}`;
}

/** A product-photo catalogue entry, by its path under the catalogue root. */
export function photoImageUrl(file: string): string {
  return base ? `${base}/${join('photos', file)}` : `/product-photos/${file.replace(/^\/+/, '')}`;
}

/**
 * Absolute form of `imageUrl`, for metadata and JSON-LD that cannot use a
 * site-relative path. Falls back to `siteBaseUrl` when images are local.
 */
export function absoluteImageUrl(name: string, siteBaseUrl: string): string {
  const url = imageUrl(name);
  return url.startsWith('http') ? url : `${siteBaseUrl.replace(/\/+$/, '')}${url}`;
}

/** The configured image origin, or null when images are served locally. */
export const imageBaseUrl = base ?? null;

/** True when images are being served from the bucket rather than `public/`. */
export const imagesAreRemote = Boolean(base);
