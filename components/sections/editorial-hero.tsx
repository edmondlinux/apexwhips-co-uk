import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SPLIT_PANEL_IMAGE_SIZES } from '@/lib/images';
import { cn } from '@/lib/utils';
import { buttonClassName } from '@/components/ui/button';

export interface EditorialHeroCta {
  label: string;
  href: string;
  variant?: 'primary' | 'secondary';
  /** External links (live chat, WhatsApp) open in a new tab. */
  external?: boolean;
}

export interface EditorialHeroProps {
  /** Short uppercase overline above the heading. */
  eyebrow?: string;
  heading: ReactNode;
  subheading?: string;
  primaryCta?: EditorialHeroCta;
  secondaryCta?: EditorialHeroCta;
  /** Large product image shown on the soft panel beside the copy. */
  image?: string | null;
  imageAlt?: string;
  /** `contain` suits studio packshots on the panel; `cover` suits lifestyle shots. */
  imageFit?: 'cover' | 'contain';
  /** Skip Next's optimiser — for images already composited by our own API route. */
  unoptimized?: boolean;
  /** Rendered on the image panel when no image is provided. */
  placeholder?: ReactNode;
  /** Overrides the panel background — e.g. black behind a shot lit on black. */
  panelClassName?: string;
  /** Extra content below the CTAs — e.g. the town/postcode finder. */
  children?: ReactNode;
  /** Unique heading id for `aria-labelledby`. */
  id?: string;
  className?: string;
}

function HeroCtaLink({ cta, className }: { cta: EditorialHeroCta; className: string }) {
  if (cta.external) {
    return (
      <a href={cta.href} target="_blank" rel="noopener noreferrer" className={className}>
        {cta.label}
      </a>
    );
  }
  return (
    <Link href={cta.href} className={className}>
      {cta.label}
    </Link>
  );
}

/**
 * Full-bleed editorial hero — confident type on a clean canvas beside a large
 * product image on a soft neutral panel. Stacks to a single column on mobile
 * (copy first, image second).
 *
 * Ported from the Saleor Storefront design system.
 */
export function EditorialHero({
  eyebrow,
  heading,
  subheading,
  primaryCta,
  secondaryCta,
  image,
  imageAlt = '',
  imageFit = 'contain',
  unoptimized = false,
  placeholder,
  panelClassName,
  children,
  id = 'hero-heading',
  className,
}: EditorialHeroProps) {
  return (
    <section className={cn('border-b border-border bg-background', className)} aria-labelledby={id}>
      <div className="grid items-stretch lg:grid-cols-2">
        <div className="order-2 flex flex-col justify-center px-4 py-section-md sm:px-6 lg:order-1 lg:py-section-lg lg:pl-8 lg:pr-12 xl:pl-16">
          <div className="mx-auto w-full max-w-xl lg:mx-0">
            {eyebrow ? <p className="text-eyebrow uppercase text-muted-foreground">{eyebrow}</p> : null}
            <h1 id={id} className={cn('text-balance text-display text-foreground', eyebrow && 'mt-4')}>
              {heading}
            </h1>
            {subheading ? (
              <p className="mt-6 max-w-prose text-pretty text-lead text-muted-foreground">{subheading}</p>
            ) : null}

            {children ? <div className="mt-9">{children}</div> : null}

            {(primaryCta || secondaryCta) && (
              <div className={cn('flex flex-wrap gap-3', children ? 'mt-6' : 'mt-9')}>
                {primaryCta ? (
                  <HeroCtaLink
                    cta={primaryCta}
                    className={buttonClassName({
                      asLink: true,
                      size: 'lg',
                      variant: primaryCta.variant === 'secondary' ? 'secondary' : 'default',
                    })}
                  />
                ) : null}
                {secondaryCta ? (
                  <HeroCtaLink
                    cta={secondaryCta}
                    className={buttonClassName({
                      asLink: true,
                      size: 'lg',
                      variant: secondaryCta.variant === 'primary' ? 'default' : 'outline-solid',
                    })}
                  />
                ) : null}
              </div>
            )}
          </div>
        </div>

        <div
          className={cn(
            'relative order-1 min-h-[52vh] overflow-hidden bg-secondary lg:order-2 lg:min-h-[80vh]',
            panelClassName,
          )}
        >
          {image ? (
            <Image
              src={image}
              alt={imageAlt}
              fill
              priority
              unoptimized={unoptimized}
              sizes={SPLIT_PANEL_IMAGE_SIZES}
              className={cn(
                imageFit === 'contain' ? 'object-contain p-10 sm:p-16 lg:p-20' : 'object-cover',
              )}
            />
          ) : (
            placeholder
          )}
        </div>
      </div>
    </section>
  );
}
