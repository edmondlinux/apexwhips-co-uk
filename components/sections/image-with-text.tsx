import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SPLIT_PANEL_IMAGE_SIZES } from '@/lib/images';
import { cn } from '@/lib/utils';
import { buttonClassName } from '@/components/ui/button';
import type { SectionTone } from '@/components/sections/section';

export type ImageWithTextPosition = 'left' | 'right';
export type ImageWithTextFit = 'cover' | 'contain';
export type ImageWithTextWidth = 'content' | 'wide' | 'full';

export interface ImageWithTextCta {
  label: string;
  href: string;
  external?: boolean;
}

export interface ImageWithTextProps {
  heading: string;
  paragraphs?: readonly string[];
  eyebrow?: string;
  image?: string | null;
  imageAlt?: string;
  imagePosition?: ImageWithTextPosition;
  /** `contain` (on a soft panel) suits studio packshots; `cover` suits lifestyle. */
  imageFit?: ImageWithTextFit;
  cta?: ImageWithTextCta;
  tone?: SectionTone;
  width?: ImageWithTextWidth;
  /** Unique heading id — pass a distinct value when stacking instances. */
  id?: string;
  /** Shown when `image` is absent. */
  placeholder?: ReactNode;
  /** Extra content under the paragraphs — spec lists, chips. */
  children?: ReactNode;
  className?: string;
}

const toneClassName: Record<SectionTone, string> = {
  default: 'bg-background text-foreground',
  muted: 'bg-muted text-foreground',
  inverse: 'bg-foreground text-inverse',
};

const widthClassName: Record<ImageWithTextWidth, string> = {
  content: 'max-w-content',
  wide: 'max-w-wide',
  full: 'max-w-full',
};

/**
 * Split band: a large image on one side, copy on the other. Alternate
 * `imagePosition` down a page to build editorial rhythm.
 *
 * Ported from the Saleor Storefront design system.
 */
export function ImageWithText({
  heading,
  paragraphs = [],
  eyebrow,
  image,
  imageAlt = '',
  imagePosition = 'left',
  imageFit = 'cover',
  cta,
  tone = 'default',
  width = 'content',
  id = 'image-with-text-heading',
  placeholder,
  children,
  className,
}: ImageWithTextProps) {
  const isContain = imageFit === 'contain';
  const isInverse = tone === 'inverse';

  return (
    <section className={cn(toneClassName[tone], className)} aria-labelledby={id}>
      <div className={cn('mx-auto grid lg:grid-cols-2', widthClassName[width])}>
        <div
          className={cn(
            'relative min-h-[320px] overflow-hidden lg:min-h-[480px]',
            isContain ? 'bg-secondary' : 'bg-secondary',
            imagePosition === 'right' && 'lg:order-2',
          )}
        >
          {image ? (
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes={SPLIT_PANEL_IMAGE_SIZES}
              className={cn(isContain ? 'object-contain p-10 sm:p-14 lg:p-16' : 'object-cover')}
            />
          ) : (
            placeholder
          )}
        </div>

        <div
          className={cn(
            'flex flex-col justify-center px-4 py-section-md sm:px-6 lg:px-12 lg:py-section-lg',
            imagePosition === 'right' && 'lg:order-1',
          )}
        >
          {eyebrow ? (
            <p
              className={cn(
                'mb-3 text-eyebrow uppercase',
                isInverse ? 'text-inverse-muted' : 'text-muted-foreground',
              )}
            >
              {eyebrow}
            </p>
          ) : null}

          <h2 id={id} className="text-balance text-h2">
            {heading}
          </h2>

          {paragraphs.length > 0 ? (
            <div
              className={cn(
                'mt-5 space-y-5 text-pretty text-lead',
                isInverse ? 'text-inverse-subtle' : 'text-muted-foreground',
              )}
            >
              {paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          ) : null}

          {children ? <div className="mt-7">{children}</div> : null}

          {cta ? (
            <div className="mt-8">
              {cta.external ? (
                <a
                  href={cta.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={buttonClassName({
                    asLink: true,
                    size: 'lg',
                    variant: isInverse ? 'inverse' : 'default',
                  })}
                >
                  {cta.label}
                </a>
              ) : (
                <Link
                  href={cta.href}
                  className={buttonClassName({
                    asLink: true,
                    size: 'lg',
                    variant: isInverse ? 'inverse' : 'default',
                  })}
                >
                  {cta.label}
                </Link>
              )}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
