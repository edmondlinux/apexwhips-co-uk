'use client';

import { useEffect, useState } from 'react';

type LocalDateTimeVariant = 'datetime' | 'time';

function buildOptions(variant: LocalDateTimeVariant): Intl.DateTimeFormatOptions {
  return variant === 'datetime'
    ? {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZoneName: 'short',
      }
    : { hour: '2-digit', minute: '2-digit', timeZoneName: 'short' };
}

/**
 * Renders a timestamp in the viewer's own local timezone rather than a fixed
 * one, so the same instant reads correctly whether it's being checked by the
 * admin, the server, or the customer. The server-rendered pass (and the
 * client's very first paint, before hydration) always show UTC so there is
 * no hydration mismatch; the browser's local time swaps in immediately after.
 */
export function LocalDateTime({ iso, variant = 'time' }: { iso: string; variant?: LocalDateTimeVariant }) {
  const [local, setLocal] = useState<string | null>(null);

  useEffect(() => {
    setLocal(new Intl.DateTimeFormat('en-GB', buildOptions(variant)).format(new Date(iso)));
  }, [iso, variant]);

  if (local === null) {
    return <>{new Intl.DateTimeFormat('en-GB', { ...buildOptions(variant), timeZone: 'UTC' }).format(new Date(iso))}</>;
  }

  return <>{local}</>;
}
