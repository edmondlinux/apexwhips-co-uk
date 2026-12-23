import { cn } from '@/lib/utils';

export interface ImagePlaceholderProps {
  /** Shot reference from docs/photography-brief.md, e.g. "HERO-01". */
  slot?: string;
  /** What the shot should contain, for whoever fills it. */
  note?: string;
  className?: string;
}

/**
 * Stand-in for a photograph that has not been shot yet.
 *
 * Renders as a deliberate neutral panel rather than a broken image, so pages
 * stay presentable while the catalogue is reshot. Each instance names the slot
 * from `docs/photography-brief.md`, so dropping the real files in is a
 * search-and-replace rather than a hunt.
 */
export function ImagePlaceholder({ slot, note, className }: ImagePlaceholderProps) {
  return (
    <div
      className={cn(
        'flex h-full w-full flex-col items-center justify-center gap-3 bg-secondary p-8 text-center',
        className,
      )}
      role="img"
      aria-label={note ? `Placeholder: ${note}` : 'Photography placeholder'}
    >
      {/* Concentric rings — reads as an intentional pattern at any size. */}
      <svg
        viewBox="0 0 120 120"
        className="h-16 w-16 text-muted-foreground/35"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="60" cy="60" r="52" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="34" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="60" cy="60" r="16" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      {slot ? (
        <p className="text-eyebrow uppercase text-muted-foreground">{slot}</p>
      ) : null}
      {note ? <p className="max-w-xs text-sm text-muted-foreground">{note}</p> : null}
    </div>
  );
}
