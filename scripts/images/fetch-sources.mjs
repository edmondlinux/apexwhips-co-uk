/**
 * Re-downloads the original photos the image build works from.
 *
 *   node scripts/images/fetch-sources.mjs
 *
 * Originals are gitignored (assets-src/), so this is how a fresh clone — or
 * CI — gets them back. Only fetches what is missing unless --force is passed.
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { IMAGES, SOURCE_DIR } from './manifest.mjs';

const root = process.cwd();
const force = process.argv.includes('--force');
const dir = path.join(root, SOURCE_DIR);

await fs.mkdir(dir, { recursive: true });

for (const entry of IMAGES) {
  if (!entry.sourceUrl) continue;
  const dest = path.join(dir, entry.source);

  if (!force) {
    try {
      await fs.access(dest);
      console.log(`ok       ${entry.source} (already present)`);
      continue;
    } catch {
      /* fall through and download */
    }
  }

  const res = await fetch(entry.sourceUrl, {
    headers: { 'User-Agent': 'apexwhips-image-build' },
  });
  if (!res.ok) {
    console.error(`FAILED   ${entry.source}: HTTP ${res.status}`);
    process.exitCode = 1;
    continue;
  }

  const buf = Buffer.from(await res.arrayBuffer());
  await fs.writeFile(dest, buf);
  console.log(`fetched  ${entry.source}  ${Math.round(buf.length / 1024)}KB`);
}
