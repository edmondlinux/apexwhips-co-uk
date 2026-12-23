'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { ShieldAlert } from 'lucide-react';
import { buttonClassName } from '@/components/ui/button';

const STORAGE_KEY = 'apexwhips-age-verified-v1';
const EXIT_URL = 'https://www.google.com';

export function AgeGate() {
  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const confirmRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!window.localStorage.getItem(STORAGE_KEY)) setOpen(true);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Move focus into the gate so keyboard users start inside it.
    confirmRef.current?.focus();
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  // Keep focus inside the gate — it blocks the whole site, so tabbing out
  // would strand a keyboard user on inert content behind the overlay.
  const onKeyDown = useCallback((event: React.KeyboardEvent) => {
    if (event.key !== 'Tab') return;
    const focusables = panelRef.current?.querySelectorAll<HTMLElement>('button, a[href]');
    if (!focusables || focusables.length === 0) return;

    const first = focusables[0];
    const last = focusables[focusables.length - 1];

    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, []);

  if (!open) return null;

  const confirmAdult = () => {
    window.localStorage.setItem(STORAGE_KEY, '1');
    setOpen(false);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      aria-describedby="age-gate-body"
      onKeyDown={onKeyDown}
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-muted/92 p-4 backdrop-blur-md"
    >
      <div
        ref={panelRef}
        className="surface-raised w-full max-w-lg p-6 text-center sm:p-9"
      >
        {/* Plain wordmark, not the linked Logo — a link here would sit in the
            focus trap and lead nowhere. */}
        <p className="mb-6 font-display text-lg font-extrabold uppercase tracking-[-0.04em] text-foreground">
          Apex<span className="text-foreground">Whips</span>
        </p>

        <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-xl border border-border/50 bg-primary/10">
          <ShieldAlert className="h-7 w-7 text-foreground" aria-hidden="true" />
        </div>

        <h2 id="age-gate-title" className="text-h3 mb-4 text-foreground">
          Age Verification Required
        </h2>

        <div id="age-gate-body" className="space-y-3 text-left sm:text-center">
          <p className="text-sm leading-relaxed text-muted-foreground">
            ApexWhips supplies nitrous oxide (N<sub>2</sub>O) canisters strictly for lawful
            culinary and food-preparation use, such as charging professional cream whippers.
            These products are <span className="font-semibold text-foreground">not</span> sold or
            intended for inhalation or any recreational use.
          </p>
          <p className="text-sm leading-relaxed text-muted-foreground">
            You must be{' '}
            <span className="font-bold text-foreground">18 years or older</span> to enter this site
            or place an order.
          </p>
        </div>

        <div className="mt-7 flex flex-col gap-3">
          <button
            ref={confirmRef}
            onClick={confirmAdult}
            className={buttonClassName({ size: 'lg', className: 'w-full' })}
          >
            I am 18 or older — enter site
          </button>
          <a href={EXIT_URL} className={buttonClassName({ asLink: true, variant: 'outline-solid', size: 'lg', className: 'w-full' })}>
            I am under 18 — exit
          </a>
        </div>

        <p className="mt-6 text-[11px] leading-relaxed text-muted-foreground">
          Misuse of nitrous oxide is illegal in the UK and can cause serious, lasting harm.
          We supply trade and culinary customers only.
        </p>
      </div>
    </div>
  );
}
