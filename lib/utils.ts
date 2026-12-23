import { clsx, type ClassValue } from 'clsx';
import { extendTailwindMerge } from 'tailwind-merge';

/**
 * The semantic type scale (`text-display`, `text-h1`, …) is a font-SIZE scale,
 * but tailwind-merge has no way to know that: `text-*` is ambiguous, so it
 * classifies these as text-COLOUR utilities. The result is silent and nasty —
 * `cn('text-display', 'text-foreground')` drops `text-display` as a conflicting
 * colour and the heading renders at body size.
 *
 * Registering them under `font-size` makes the conflict resolution correct:
 * they now collide with `text-sm`/`text-xl` (as intended) and coexist with
 * colour utilities.
 */
const twMerge = extendTailwindMerge({
  extend: {
    classGroups: {
      'font-size': [
        { text: ['display', 'h1', 'h2', 'h3', 'lead', 'eyebrow'] },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
