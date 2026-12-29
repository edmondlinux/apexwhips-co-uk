/**
 * Pushes the built image tree to Cloudflare R2.
 *
 *   npm run images                      build, then push
 *   npm run images:push -- --dry-run    list what would upload
 *   npm run images:push -- --force      re-upload everything
 *
 * R2 speaks the S3 API, so this is a plain S3 client pointed at the R2
 * endpoint. The build writes a tree whose shape is already the key layout, so
 * each file's path relative to the output directory *is* its object key —
 * `public/images/photos/mosa/foo.jpg` becomes `photos/mosa/foo.jpg`. Nothing
 * here rewrites or assembles keys, which is what keeps the URLs the site
 * requests and the objects in the bucket from drifting apart.
 *
 * Objects go up with a long immutable cache header. The build never mutates
 * a file in place — a changed source produces changed bytes under the same
 * key, and the ETag check below re-uploads it — so a cached copy is only ever
 * stale between a rebuild and the next push.
 *
 * Credentials come from the environment and are never written to disk:
 *   R2_ACCOUNT_ID         Cloudflare account id
 *   R2_ACCESS_KEY_ID      R2 API token key id
 *   R2_SECRET_ACCESS_KEY  R2 API token secret
 *   R2_BUCKET             bucket name
 *   R2_PREFIX             optional key prefix applied to every object
 */
import { createHash } from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import {
  S3Client,
  PutObjectCommand,
  HeadObjectCommand,
} from '@aws-sdk/client-s3';
import { OUTPUT_DIR } from './images/manifest.mjs';

const dryRun = process.argv.includes('--dry-run');
const force = process.argv.includes('--force');

const {
  R2_ACCOUNT_ID,
  R2_ACCESS_KEY_ID,
  R2_SECRET_ACCESS_KEY,
  R2_BUCKET,
  // Defaults to empty: the build tree already carries its own `site/` and
  // `photos/` prefixes, so a bucket dedicated to this site needs no extra
  // nesting. Set it only when sharing a bucket with something else.
  R2_PREFIX = '',
} = process.env;

const missing = Object.entries({
  R2_ACCOUNT_ID,
  R2_ACCESS_KEY_ID,
  R2_SECRET_ACCESS_KEY,
  R2_BUCKET,
})
  .filter(([, v]) => !v)
  .map(([k]) => k);

if (missing.length && !dryRun) {
  console.error(`Missing environment variables: ${missing.join(', ')}`);
  console.error('See .env.example. Nothing was uploaded.');
  process.exit(1);
}

const CONTENT_TYPES = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.png': 'image/png',
  '.avif': 'image/avif',
  '.svg': 'image/svg+xml',
};

const dir = path.join(process.cwd(), OUTPUT_DIR);

/** Every uploadable file under the build output, as posix-style key paths. */
async function collect(absDir, relDir = '') {
  let entries;
  try {
    entries = await fs.readdir(absDir, { withFileTypes: true });
  } catch {
    console.error(`No build output at ${OUTPUT_DIR}. Run \`npm run images:build\` first.`);
    process.exit(1);
  }

  const found = [];
  for (const entry of entries) {
    // Skips the build's own fingerprint files, which start with a dot.
    if (entry.name.startsWith('.')) continue;

    const rel = relDir ? `${relDir}/${entry.name}` : entry.name;
    if (entry.isDirectory()) {
      found.push(...(await collect(path.join(absDir, entry.name), rel)));
    } else if (CONTENT_TYPES[path.extname(entry.name).toLowerCase()]) {
      found.push(rel);
    }
  }
  return found;
}

const files = (await collect(dir)).sort();

if (files.length === 0) {
  console.error(`Nothing to upload from ${OUTPUT_DIR}. Run \`npm run images:build\` first.`);
  process.exit(1);
}

const prefix = R2_PREFIX ? `${R2_PREFIX.replace(/^\/+|\/+$/g, '')}/` : '';

if (dryRun) {
  console.log(`Would upload ${files.length} object(s) to r2://${R2_BUCKET ?? '<bucket>'}/${prefix}`);
  for (const f of files) console.log(`  ${prefix}${f}`);
  process.exit(0);
}

const s3 = new S3Client({
  region: 'auto',
  endpoint: `https://${R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: R2_ACCESS_KEY_ID,
    secretAccessKey: R2_SECRET_ACCESS_KEY,
  },
});

/** R2 returns the MD5 of the object as its ETag for single-part uploads. */
function md5(buf) {
  return createHash('md5').update(buf).digest('hex');
}

/**
 * Uploads one file unless the bucket already holds identical bytes. Returns
 * 'uploaded' or 'unchanged' so the caller can tally without each worker
 * racing to print interleaved progress.
 */
async function pushOne(rel) {
  const body = await fs.readFile(path.join(dir, rel));
  const key = `${prefix}${rel}`;

  if (!force) {
    try {
      const head = await s3.send(new HeadObjectCommand({ Bucket: R2_BUCKET, Key: key }));
      if (head.ETag?.replaceAll('"', '') === md5(body)) {
        return { key, status: 'unchanged' };
      }
    } catch {
      /* not there yet — upload it */
    }
  }

  await s3.send(
    new PutObjectCommand({
      Bucket: R2_BUCKET,
      Key: key,
      Body: body,
      ContentType: CONTENT_TYPES[path.extname(rel).toLowerCase()],
      CacheControl: 'public, max-age=31536000, immutable',
    }),
  );

  return { key, status: 'uploaded', kb: Math.round(body.length / 1024) };
}

// A few hundred small objects over one round trip each is minutes of pure
// latency; a bounded pool keeps that to seconds without hammering the API.
const CONCURRENCY = 8;
const queue = [...files];
const results = [];

await Promise.all(
  Array.from({ length: Math.min(CONCURRENCY, queue.length) }, async () => {
    for (let rel = queue.shift(); rel !== undefined; rel = queue.shift()) {
      const result = await pushOne(rel);
      results.push(result);
      if (result.status === 'uploaded') {
        console.log(`uploaded ${result.key}  ${result.kb}KB`);
      }
    }
  }),
);

const uploaded = results.filter((r) => r.status === 'uploaded').length;
console.log(`\n${uploaded} uploaded, ${results.length - uploaded} unchanged.`);
console.log(`bucket  -> r2://${R2_BUCKET}/${prefix}`);
