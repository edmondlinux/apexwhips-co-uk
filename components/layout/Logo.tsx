import Link from 'next/link';
import { cn } from '@/lib/utils';

interface LogoProps {
  href?: string;
  className?: string;
  /** Hides the wordmark, leaving only the apex mark. */
  markOnly?: boolean;
  /** Use on dark `inverse` bands. */
  inverse?: boolean;
}

/**
 * ApexWhips wordmark — set in the display family with a small apex chevron.
 *
 * Deliberately typographic rather than a badge-in-a-box: the design system is
 * restrained and photography-led, so a loud logo lockup would fight it.
 */
export function Logo({ href = '/', className = '', markOnly = false, inverse = false }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="ApexWhips — home"
      className={cn(
        'group inline-flex min-h-11 items-center gap-2',
        inverse ? 'text-background' : 'text-foreground',
        className,
      )}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="h-[18px] w-[18px] shrink-0 transition-transform duration-250 ease-standard group-hover:-translate-y-0.5 motion-reduce:transition-none"
      >
        <path
          d="M3 17 12 5l9 12"
          stroke="currentColor"
          strokeWidth="2.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {!markOnly && (
        <span className="text-[1.0625rem] font-semibold leading-none tracking-[-0.02em]">
          ApexWhips
        </span>
      )}
    </Link>
  );
}
