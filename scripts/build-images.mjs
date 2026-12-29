/**
 * Builds every image the site serves, into the tree described in
 * scripts/images/manifest.mjs.
 *
 *   npm run images:build            build anything missing or stale
 *   npm run images:build -- --force rebuild everything
 *
 * Two passes: the hand-declared images in IMAGES (heroes, section art, brand
 * assets) go to <out>/site/, and the product-photo catalogue goes to
 * <out>/photos/ mirroring its source layout. Each output gets a .jpg and a
 * .webp — Next's optimiser still runs on top, but shipping both means the R2
 * origin serves something sensible when a request bypasses the optimiser.
 *
 * Runs under tsx so the catalogue can be read straight out of
 * lib/photo-catalog.ts rather than duplicating the file list here.
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import {
  IMAGES,
  OUTPUT_DIR,
  PHOTO_OUTPUT,
  PHOTO_PREFIX,
  PHOTO_SOURCE_DIR,
  SITE_PREFIX,
  SOURCE_DIR,
} from './images/manifest.mjs';
import { PHOTO_CATALOG } from '../lib/photo-catalog.ts';

const root = process.cwd();
const force = process.argv.includes('--force');

async function exists(p) {
  try {
    await fs.access(p);
    return true;
  } catch {
    return false;
  }
}

/** Fingerprints the source bytes + output spec, so a changed crop rebuilds. */
async function fingerprint(sourcePath, spec) {
  const buf = await fs.readFile(sourcePath);
  return createHash('sha256')
    .update(buf)
    .update(JSON.stringify(spec))
    .digest('hex')
    .slice(0, 16);
}

/**
 * Writes a .jpg/.webp pair from an already-configured sharp pipeline, unless
 * the stamp says the inputs have not moved. Returns a one-line result for the
 * build summary.
 */
async function emit({
  pipeline,
  outDir,
  name,
  stamp,
  jpegQuality,
  webpQuality,
  // 4:4:4 keeps chroma detail on flat-background product shots and the logo,
  // where 4:2:0 smears the edge between subject and ground. Photographs do
  // not benefit and pay ~20% for it, so they take the JPEG default.
  chromaSubsampling = '4:2:0',
  label,
}) {
  await fs.mkdir(outDir, { recursive: true });

  const stampPath = path.join(outDir, `.${name}.stamp`);
  const jpgPath = path.join(outDir, `${name}.jpg`);

  const current = (await exists(stampPath)) ? await fs.readFile(stampPath, 'utf8') : null;
  if (!force && current === stamp && (await exists(jpgPath))) {
    return { name: label, status: 'up-to-date' };
  }

  await pipeline
    .clone()
    .jpeg({ quality: jpegQuality, mozjpeg: true, chromaSubsampling })
    .toFile(jpgPath);

  await pipeline
    .clone()
    .webp({ quality: webpQuality })
    .toFile(path.join(outDir, `${name}.webp`));

  await fs.writeFile(stampPath, stamp, 'utf8');

  const { size } = await fs.stat(jpgPath);
  return { name: label, status: 'built', kb: Math.round(size / 1024) };
}

/** One hand-declared entry from IMAGES. */
async function buildDeclared(entry) {
  // A source either lives in the gitignored originals folder, or is already
  // in the repo (an existing catalogue photo) and is given as a repo path.
  const sourcePath = entry.source.startsWith('public/')
    ? path.join(root, entry.source)
    : path.join(root, SOURCE_DIR, entry.source);

  if (!(await exists(sourcePath))) {
    return {
      id: entry.id,
      skipped: true,
      reason: `source missing: ${SOURCE_DIR}/${entry.source} — run scripts/images/fetch-sources.mjs`,
    };
  }

  const outDir = path.join(root, OUTPUT_DIR, SITE_PREFIX);
  const results = [];

  for (const out of entry.outputs) {
    let pipeline = sharp(sourcePath).rotate(); // honour EXIF orientation

    if (entry.crop?.extract) {
      pipeline = pipeline.extract(entry.crop.extract);
    }

    pipeline = entry.pad
      ? // Letterbox onto a flat background instead of cropping — for product
        // shots already lit on a colour, so frame and panel merge seamlessly.
        pipeline.resize(out.width, out.height, {
          fit: entry.pad.fit ?? 'contain',
          background: entry.pad.background ?? '#ffffff',
          withoutEnlargement: false,
        })
      : pipeline.resize(out.width, out.height, {
          fit: 'cover',
          position: entry.crop?.strategy ?? 'centre',
          withoutEnlargement: false,
        });

    // Upscaled sources lose micro-contrast; a light unsharp mask recovers it
    // without the halos a heavier pass would introduce.
    if (entry.sharpen) {
      pipeline = pipeline.sharpen({ sigma: 1, m1: 0.5, m2: 2 });
    }

    results.push(
      await emit({
        pipeline,
        outDir,
        name: out.name,
        stamp: await fingerprint(sourcePath, { crop: entry.crop, pad: entry.pad, out }),
        jpegQuality: 88,
        webpQuality: 82,
        chromaSubsampling: '4:4:4',
        label: `${SITE_PREFIX}/${out.name}`,
      }),
    );
    const last = results[results.length - 1];
    if (last.status === 'built') last.dims = `${out.width}x${out.height}`;
  }

  return { id: entry.id, results };
}

/** One catalogue photo, kept at its source aspect under a long-edge cap. */
async function buildCatalogPhoto(file) {
  const sourcePath = path.join(root, PHOTO_SOURCE_DIR, file);

  if (!(await exists(sourcePath))) {
    return { id: file, skipped: true, reason: `source missing: ${PHOTO_SOURCE_DIR}/${file}` };
  }

  // Mirror the source layout, minus the extension — emit() adds .jpg/.webp.
  const relDir = path.dirname(file);
  const name = path.basename(file, path.extname(file));
  const outDir = path.join(root, OUTPUT_DIR, PHOTO_PREFIX, relDir);

  const pipeline = sharp(sourcePath)
    .rotate()
    .resize(PHOTO_OUTPUT.maxEdge, PHOTO_OUTPUT.maxEdge, {
      fit: 'inside',
      withoutEnlargement: true,
    });

  const result = await emit({
    pipeline,
    outDir,
    name,
    stamp: await fingerprint(sourcePath, PHOTO_OUTPUT),
    jpegQuality: PHOTO_OUTPUT.jpegQuality,
    webpQuality: PHOTO_OUTPUT.webpQuality,
    label: `${PHOTO_PREFIX}/${file.replace(/\\/g, '/')}`,
  });

  return { id: file, results: [result] };
}

async function writeCredits() {
  const lines = [
    '# Image credits',
    '',
    'Generated by `scripts/build-images.mjs` — do not edit by hand.',
    '',
    'Every third-party image used on the site, with the licence it is used under.',
    '',
  ];

  for (const entry of IMAGES) {
    if (!entry.credit) continue;
    lines.push(`## ${entry.id}`);
    lines.push('');
    lines.push(`- **Source:** ${entry.credit.platform} — ${entry.credit.page}`);
    lines.push(`- **Licence:** ${entry.credit.licence}`);
    lines.push(`- **Used as:** ${entry.outputs.map((o) => o.name).join(', ')}`);
    lines.push('');
  }

  await fs.writeFile(path.join(root, 'docs', 'image-credits.md'), lines.join('\n'), 'utf8');
}

const summary = [];

for (const entry of IMAGES) {
  summary.push(await buildDeclared(entry));
}

// The catalogue can list the same file twice only by mistake; dedupe so a
// duplicate entry does not turn into duplicate work.
const catalogFiles = [...new Set(PHOTO_CATALOG.map((entry) => entry.file))];
if (catalogFiles.length === 0) {
  console.error('lib/photo-catalog.ts exported an empty PHOTO_CATALOG — nothing to build.');
  process.exit(1);
}
for (const file of catalogFiles) {
  summary.push(await buildCatalogPhoto(file));
}

await writeCredits();

let failed = false;
let built = 0;
let upToDate = 0;

for (const s of summary) {
  if (s.skipped) {
    failed = true;
    console.error(`SKIPPED ${s.id}: ${s.reason}`);
    continue;
  }
  for (const r of s.results) {
    if (r.status === 'built') {
      built += 1;
      console.log(`built    ${r.name}  ${r.dims ? `${r.dims}  ` : ''}${r.kb}KB`);
    } else {
      upToDate += 1;
    }
  }
}

console.log(
  `\n${built} built, ${upToDate} up to date ` +
    `(${IMAGES.length} declared + ${catalogFiles.length} catalogue photos).`,
);
console.log(`output  -> ${OUTPUT_DIR}/`);
console.log(`credits -> docs/image-credits.md`);
if (failed) process.exitCode = 1;
