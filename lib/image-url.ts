/**
 * Resolves a built image name to the URL the site should request.
 *
 * With `NEXT_PUBLIC_IMAGE_BASE_URL` set, images come from the R2 bucket's
 * public hostname. Without it they come from `/images/...` in `public/`, so
 * local development and preview builds work with no bucket and no
 * credentials.
 *
 * Call it with the bare file name the build produced:
 *
 *   imageUrl('hero-01-cylinders.jpg')
 *     -> https://cdn.apexwhips.co.uk/images/hero-01-cylinders.jpg
 *     -> /images/hero-01-cylinders.jpg          (no base URL configured)
 */
const base = process.env.NEXT_PUBLIC_IMAGE_BASE_URL?.replace(/\/+$/, '');

export function imageUrl(name: string): string {
  const file = name.replace(/^\/+/, '');
  return base ? `${base}/${file}` : `/images/${file}`;
}

/** True when images are being served from the bucket rather than `public/`. */
export const imagesAreRemote = Boolean(base);
