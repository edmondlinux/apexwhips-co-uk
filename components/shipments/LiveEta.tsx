'use client';

import { useEffect, useState } from 'react';

const OPTIONS: Intl.DateTimeFormatOptions = { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' };
const REFRESH_INTERVAL_MS = 30_000;

/**
 * Shows a rolling "etaMinutes from right now" estimate rather than a fixed
 * clock time. Used while a shipment is still "Created" (dispatch hasn't
 * actually started), so the estimate keeps sliding forward with the
 * viewer's clock instead of quietly going stale the longer it waits.
 *
 * `serverNowMs` is a single instant captured once by the server component
 * that renders this — reusing it for the pre-hydration paint keeps the
 * server-rendered HTML and the client's first paint identical, so React
 * doesn't flag a hydration mismatch before the live clock takes over.
 */
export function LiveEta({ etaMinutes, serverNowMs }: { etaMinutes: number; serverNowMs: number }) {
  const [liveNowMs, setLiveNowMs] = useState<number | null>(null);

  useEffect(() => {
    setLiveNowMs(Date.now());
    const interval = setInterval(() => setLiveNowMs(Date.now()), REFRESH_INTERVAL_MS);
    return () => clearInterval(interval);
  }, []);

  if (liveNowMs === null) {
    return (
      <>
        {new Intl.DateTimeFormat('en-GB', { ...OPTIONS, timeZone: 'UTC' }).format(
          new Date(serverNowMs + etaMinutes * 60_000)
        )}
      </>
    );
  }

  return <>{new Intl.DateTimeFormat('en-GB', OPTIONS).format(new Date(liveNowMs + etaMinutes * 60_000))}</>;
}
