import { BUY_CONTENT_PAGE_PATHS } from '@/lib/buy-content-pages';

const BASE_URL = process.env.BASE_URL || 'https://www.apexwhips.co.uk';

const BUY_PATHS = [
  '/buy',
  '/buy/smartwhip',
  '/buy/fast-gas',
  '/buy/cream-chargers',
  '/buy/nitrous-oxide',
  '/buy/wholesale',
  '/buy/reviews',
  '/buy/compare',
  '/buy/delivery',
  '/buy/is-smartwhip-legal',
  '/buy/how-to-use-a-cream-whipper',
  ...BUY_CONTENT_PAGE_PATHS,
];

export async function GET() {
  const lastModified = new Date().toISOString();

  const urls = BUY_PATHS.map(
    (path) => `  <url>
    <loc>${BASE_URL}${path}</loc>
    <lastmod>${lastModified}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${path === '/buy' ? '0.9' : '0.8'}</priority>
  </url>`
  ).join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml',
    },
  });
}
