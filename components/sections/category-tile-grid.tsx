import { ArrowRight } from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { TILE_IMAGE_SIZES, TILE_IMAGE_SIZES_4UP } from '@/lib/images';
import { cn } from '@/lib/utils';
import { Section, type SectionTone, type SectionWidth } from '@/components/sections/section';
import { SectionHeader, type SectionHeaderCta } from '@/components/sections/section-header';

export interface CategoryTile {
  title: string;
  href: string;
  image?: string | null;
  imageAlt?: string;
  /** Small overline above the title — region, price, item count. */
  subtitle?: string;
  /** Optional trailing detail shown under the title (e.g. "from £30"). */
  meta?: string;
}

export type CategoryTileColumns = 2 | 3 | 4;
export type CategoryTileFit = 'cover' | 'contain';
export type CategoryTileAspect = 'portrait' | 'square' | 'landscape';

export interface CategoryTileGridProps {
  heading?: string;
  eyebrow?: string;
  intro?: string;
  cta?: SectionHeaderCta;
  tiles: readonly CategoryTile[];
  columns?: CategoryTileColumns;
  /** `cover` overlays the label on a photo; `contain` suits packshots (label below). */
  imageFit?: CategoryTileFit;
  aspect?: CategoryTileAspect;
  tone?: SectionTone;
  width?: SectionWidth;
  /** Unique id — pass a distinct value when the grid repeats on a page. */
  headingId?: string;
  /** Rendered after the grid (pagination, loader). */
  footer?: ReactNode;
  className?: string;
}

const columnsClassName: Record<CategoryTileColumns, string> = {
  2: 'sm:grid-cols-2',
  3: 'sm:grid-cols-2 lg:grid-cols-3',
  4: 'grid-cols-2 lg:grid-cols-4',
};

const aspectClassName: Record<CategoryTileAspect, string> = {
  portrait: 'aspect-[4/5]',
  square: 'aspect-square',
  landscape: 'aspect-[4/3]',
};

/**
 * Grid of linked tiles — used for the product range and the UK town index.
 *
 * Ported from the Saleor Storefront design system.
 */
export function CategoryTileGrid({
  heading,
  eyebrow,
  intro,
  cta,
  tiles,
  columns = 3,
  imageFit = 'cover',
  aspect = 'portrait',
  tone = 'default',
  width = 'content',
  headingId = 'category-tile-grid-heading',
  footer,
  className,
}: CategoryTileGridProps) {
  if (tiles.length === 0) {
    return null;
  }

  const isContain = imageFit === 'contain';
  const sizes = columns === 4 ? TILE_IMAGE_SIZES_4UP : TILE_IMAGE_SIZES;

  return (
    <Section
      tone={tone}
      width={width}
      className={className}
      aria-labelledby={heading ? headingId : undefined}
    >
      <SectionHeader
        id={headingId}
        eyebrow={eyebrow}
        heading={heading}
        intro={intro}
        cta={cta}
        className="mb-10"
      />

      <ul className={cn('grid list-none gap-4 lg:gap-6', columnsClassName[columns])}>
        {tiles.map((tile) => (
          <li key={tile.href}>
            {isContain ? (
              <Link href={tile.href} className="group block no-underline hover:no-underline">
                <div
                  className={cn(
                    'relative overflow-hidden rounded-card bg-secondary',
                    aspectClassName[aspect],
                  )}
                >
                  {tile.image ? (
                    <Image
                      src={tile.image}
                      alt={tile.imageAlt || tile.title}
                      fill
                      sizes={sizes}
                      className="object-contain p-8 transition-transform duration-400 ease-standard motion-reduce:transition-none md:group-hover:scale-105"
                    />
                  ) : null}
                </div>
                <div className="mt-4 flex items-center justify-between gap-3">
                  <div>
                    {tile.subtitle ? (
                      <p className="text-eyebrow uppercase text-muted-foreground">{tile.subtitle}</p>
                    ) : null}
                    <h3 className="text-h3 text-foreground">{tile.title}</h3>
                    {tile.meta ? (
                      <p className="mt-1 text-sm text-muted-foreground">{tile.meta}</p>
                    ) : null}
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-muted-foreground transition-transform duration-250 ease-standard motion-reduce:transition-none md:group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ) : (
              <Link
                href={tile.href}
                className={cn(
                  'group relative block overflow-hidden rounded-card bg-secondary no-underline hover:no-underline',
                  aspectClassName[aspect],
                )}
              >
                {tile.image ? (
                  <Image
                    src={tile.image}
                    alt={tile.imageAlt || tile.title}
                    fill
                    sizes={sizes}
                    className="object-cover transition-transform duration-400 ease-standard motion-reduce:transition-none md:group-hover:scale-105"
                  />
                ) : null}
                <div
                  className="absolute inset-0 bg-gradient-to-t from-foreground/90 via-foreground/45 to-foreground/10"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-6">
                  <div>
                    {tile.subtitle ? (
                      <p className="text-eyebrow uppercase text-background/80">{tile.subtitle}</p>
                    ) : null}
                    <h3 className="text-h3 text-background">{tile.title}</h3>
                    {tile.meta ? (
                      <p className="mt-1 text-sm text-background/80">{tile.meta}</p>
                    ) : null}
                  </div>
                  <ArrowRight
                    className="h-5 w-5 shrink-0 text-background transition-transform duration-250 ease-standard motion-reduce:transition-none md:group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            )}
          </li>
        ))}
      </ul>

      {footer ? <div className="mt-12">{footer}</div> : null}
    </Section>
  );
}
