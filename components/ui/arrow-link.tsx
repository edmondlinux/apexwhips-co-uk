import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';

export interface ArrowLinkProps {
  href: string;
  children: ReactNode;
  className?: string;
}

/**
 * Text link with a trailing arrow that slides on hover — the recurring
 * "secondary CTA" affordance on editorial surfaces.
 *
 * Ported from the Saleor Storefront design system.
 */
export function ArrowLink({ href, children, className }: ArrowLinkProps) {
  const isExternal = /^https?:\/\//.test(href);

  const classes = cn(
    'group/arrow inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap text-sm font-medium text-foreground',
    'underline-offset-4 hover:underline',
    'focus-visible:outline-hidden focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    className,
  );

  const inner = (
    <>
      {children}
      <ArrowRight
        className="h-4 w-4 shrink-0 transition-transform duration-250 ease-standard group-hover/arrow:translate-x-1 motion-reduce:transition-none"
        aria-hidden="true"
      />
    </>
  );

  if (isExternal) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {inner}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {inner}
    </Link>
  );
}
