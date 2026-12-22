export interface OrderLinks {
  whatsapp: string | null;
  telegram: string | null;
}

function getFallbackLinks(): OrderLinks {
  return {
    whatsapp: process.env.NEXT_PUBLIC_WHATSAPP_URL || null,
    telegram: process.env.NEXT_PUBLIC_TELEGRAM_URL || null,
  };
}

/**
 * Fetches the active WhatsApp/Telegram order links for this site from the
 * Link Manager app's public API. Falls back to the static
 * NEXT_PUBLIC_WHATSAPP_URL / NEXT_PUBLIC_TELEGRAM_URL env vars if the Link
 * Manager isn't configured or the request fails, so the site never breaks.
 *
 * Requires LINK_MANAGER_URL (base URL of the deployed Link Manager app) and
 * optionally LINK_MANAGER_SLUG (defaults to "apexwhips").
 */
// TEMPORARY BYPASS: The Link Manager API is currently down, so we skip the
// remote fetch entirely and always return the env-configured links.
// To re-enable the Link Manager integration, set this flag to false.
const LINK_MANAGER_DISABLED = true;

export async function getOrderLinks(): Promise<OrderLinks> {
  const baseUrl = process.env.LINK_MANAGER_URL;
  const fallback = getFallbackLinks();

  // TEMPORARY: short-circuit while the Link Manager API is down.
  if (LINK_MANAGER_DISABLED) {
    return fallback;
  }

  if (!baseUrl) {
    return fallback;
  }

  const slug = process.env.LINK_MANAGER_SLUG || 'apexwhips';
  const url = `${baseUrl.replace(/\/$/, '')}/api/public/websites/${slug}/links`;

  try {
    const res = await fetch(url, { next: { revalidate: 60 } });
    if (!res.ok) {
      return fallback;
    }
    const data = await res.json();
    return {
      whatsapp: data.whatsapp || fallback.whatsapp,
      telegram: data.telegram || fallback.telegram,
    };
  } catch {
    return fallback;
  }
}
