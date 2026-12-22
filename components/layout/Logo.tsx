import Link from 'next/link';

interface LogoProps {
  href?: string;
  className?: string;
  /** Hides the wordmark, leaving only the apex mark (tight headers, mobile). */
  markOnly?: boolean;
}

/**
 * ApexWhips mark — an apex (peak) chevron cut from a cylinder silhouette,
 * rendered in brand amber on the dark canvas.
 */
export function Logo({ href = '/', className = '', markOnly = false }: LogoProps) {
  return (
    <Link
      href={href}
      aria-label="ApexWhips — home"
      className={`group inline-flex items-center gap-3 cursor-pointer ${className}`}
    >
      <span className="relative inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-brand-700/60 bg-ink-850 transition-colors duration-200 group-hover:border-brand-500">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          aria-hidden="true"
          className="h-5 w-5 text-brand-500 transition-transform duration-300 group-hover:-translate-y-0.5"
        >
          {/* Stacked apex chevrons — peak + motion. Deliberately not an
              enclosed triangle, which reads as a hazard sign. */}
          <path
            d="M4 13.5 12 5l8 8.5"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M7 19.5 12 14l5 5.5"
            stroke="currentColor"
            strokeWidth="2.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.45"
          />
        </svg>
      </span>

      {!markOnly && (
        <span className="font-display text-xl font-extrabold uppercase leading-none tracking-[-0.04em] text-ink-50">
          Apex<span className="text-brand-500">Whips</span>
        </span>
      )}
    </Link>
  );
}
