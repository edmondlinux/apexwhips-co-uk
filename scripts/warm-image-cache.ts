/**
 * Warms the /api/town-image CDN cache for every town page so real visitors
 * never hit the on-demand generation delay — each URL only needs to be
 * requested once (ever, since the route sends an immutable Cache-Control
 * header) for Vercel's edge to serve it instantly from then on.
 *
 * Usage:
 *   npx tsx scripts/warm-image-cache.ts                 # warms production
 *   BASE_URL=http://localhost:3000 npx tsx scripts/warm-image-cache.ts
 *   CONCURRENCY=40 npx tsx scripts/warm-image-cache.ts
 */
import gbData from '../data/gb.json';

const BASE_URL = process.env.BASE_URL || 'https://www.apexwhips.co.uk';
const CONCURRENCY = Number(process.env.CONCURRENCY || 20);

function slugify(city: string) {
  return city.toLowerCase().replace(/\s+/g, '-');
}

function extractTownImageUrls(html: string): string[] {
  const matches = html.match(/\/api\/town-image\?[^"'\\)\s]+/g) || [];
  const unescaped = matches.map((m) => m.replace(/&amp;/g, '&'));
  return Array.from(new Set(unescaped));
}

async function pool<T>(items: T[], limit: number, fn: (item: T, index: number) => Promise<void>) {
  let next = 0;
  let done = 0;
  const workers = Array.from({ length: Math.min(limit, items.length) }, async () => {
    while (next < items.length) {
      const i = next++;
      await fn(items[i], i);
      done++;
      if (done % 50 === 0 || done === items.length) {
        process.stdout.write(`\r  progress: ${done}/${items.length}`);
      }
    }
  });
  await Promise.all(workers);
  process.stdout.write('\n');
}

async function main() {
  const limit = process.env.LIMIT ? Number(process.env.LIMIT) : undefined;
  let towns: string[] = (gbData as Array<{ city: string }>).map((t) => slugify(t.city));
  if (limit) towns = towns.slice(0, limit);
  console.log(`Loaded ${towns.length} towns. Base URL: ${BASE_URL}. Concurrency: ${CONCURRENCY}.`);

  console.log('\nStep 1/2 — fetching each town page and collecting its real /api/town-image URLs...');
  const allImageUrls = new Set<string>();
  let pageFailures = 0;

  await pool(towns, CONCURRENCY, async (slug) => {
    try {
      const res = await fetch(`${BASE_URL}/towns/${slug}`);
      if (!res.ok) {
        pageFailures++;
        return;
      }
      const html = await res.text();
      for (const url of extractTownImageUrls(html)) allImageUrls.add(url);
    } catch {
      pageFailures++;
    }
  });

  console.log(`Collected ${allImageUrls.size} distinct image URLs across ${towns.length} towns (${pageFailures} page fetch failures).`);

  console.log('\nStep 2/2 — warming each image URL (first hit generates + caches, rest are free)...');
  const imageList = Array.from(allImageUrls);
  let imageFailures = 0;
  const failedUrls: string[] = [];

  await pool(imageList, CONCURRENCY, async (url) => {
    try {
      const res = await fetch(`${BASE_URL}${url}`);
      if (!res.ok) {
        imageFailures++;
        failedUrls.push(url);
      }
    } catch {
      imageFailures++;
      failedUrls.push(url);
    }
  });

  console.log(`\nDone. ${imageList.length - imageFailures}/${imageList.length} images warmed successfully.`);
  if (failedUrls.length > 0) {
    console.log(`${failedUrls.length} failed:`);
    failedUrls.slice(0, 20).forEach((u) => console.log(`  ${u}`));
    if (failedUrls.length > 20) console.log(`  ...and ${failedUrls.length - 20} more`);
  }
}

main().catch((err) => {
  console.error('Fatal error:', err);
  process.exit(1);
});
