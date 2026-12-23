'use client';

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';

export function TrackingLookupForm() {
  const router = useRouter();
  const [trackingId, setTrackingId] = useState('');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmed = trackingId.trim();
    if (!trimmed) return;
    router.push(`/track/${encodeURIComponent(trimmed)}`);
  }

  return (
    <form onSubmit={handleSubmit} className="mt-7">
      <label htmlFor="trackingId" className="text-sm font-extrabold text-foreground">
        Tracking ID
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          id="trackingId"
          name="trackingId"
          type="text"
          required
          autoComplete="off"
          spellCheck={false}
          placeholder="e.g. AP04231"
          value={trackingId}
          onChange={(event) => setTrackingId(event.target.value)}
          className="min-h-12 w-full rounded-xl border border-border bg-card px-4 py-3 text-base text-foreground outline-none transition focus:border-foreground focus:ring-4 focus:ring-ring/25"
        />
        <button
          type="submit"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-bold uppercase tracking-widest text-primary-foreground transition hover:bg-primary focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-ring/30"
        >
          <Search aria-hidden="true" className="h-4 w-4" /> Track
        </button>
      </div>
      <p className="mt-2 text-xs font-medium leading-5 text-muted-foreground">
        Your tracking ID was sent to you when your order was confirmed.
      </p>
    </form>
  );
}
