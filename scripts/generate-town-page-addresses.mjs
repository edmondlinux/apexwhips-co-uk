import { readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = join(dirname(fileURLToPath(import.meta.url)), '..');
const baseUrl = (process.env.BASE_URL || 'https://www.apexwhips.com').replace(/\/$/, '');

const [greatBritainTowns, irelandCities] = await Promise.all([
  readFile(join(projectRoot, 'data', 'gb.json'), 'utf8').then(JSON.parse),
  readFile(join(projectRoot, 'data', 'ireland.json'), 'utf8').then(JSON.parse),
]);

const toSlug = (town) => town.toLowerCase().replace(/\s+/g, '-');
const toAddress = (route, town) => `${baseUrl}/${route}/${encodeURIComponent(toSlug(town))}`;

const generatedPages = [
  ...greatBritainTowns.map(({ city }) => ({
    town: city,
    address: toAddress('towns', city),
  })),
  ...irelandCities.map(({ city }) => ({
    town: city,
    address: toAddress('cream-chargers/smartwhip', city),
  })),
];

// The source data contains both "Barrow in Furness" and "Barrow-in-Furness",
// which resolve to the same route. Keep the first record for each real page URL.
const pagesByAddress = new Map();
for (const page of generatedPages) {
  if (!pagesByAddress.has(page.address)) pagesByAddress.set(page.address, page);
}

const pages = [...pagesByAddress.values()].sort((left, right) =>
  left.town.localeCompare(right.town, 'en', { sensitivity: 'base' }) ||
  left.address.localeCompare(right.address)
);

const outputPath = join(projectRoot, 'town-pages-addresses.json');
await writeFile(outputPath, `${JSON.stringify(pages, null, 2)}\n`, 'utf8');

process.stdout.write(
  `Generated ${pages.length} unique town page addresses from ${generatedPages.length} source records.\n`
);
