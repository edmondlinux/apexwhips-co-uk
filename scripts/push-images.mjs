/**
 * Pushes built images to Cloudflare R2.
 *
 *   node scripts/build-images.mjs && node scripts/push-images.mjs
 *   node scripts/push-images.mjs --dry-run    list what would upload
 *   node scripts/push-images.mjs --force      re-upload everything
 *
 * R2 speaks the S3 API, so this is a plain S3 client pointed at the R2
 * endpoint. Objects are uploaded with a long immutable cache header — the
 * build writes content-addressed-ish names and never mutates a file in place,
 * so anything already uploaded is safe to cache forever.
 *
 * Credentials come from the environment and are never written to disk:
 *   R2_ACCOUNT_ID         Cloudflare account id
 *   R2_ACCESS_KEY_ID      R2 API token key id
 *   R2_SECRET_ACCESS_KEY  R2 API token secret
 *   R2_BUCKET             bucket name
 *   R2_PREFIX             optional key prefix, e.g. "images"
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
  R2_PREFIX = 'images',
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
};

const dir = path.join(process.cwd(), OUTPUT_DIR);
let names;
try {
  names = await fs.readdir(dir);
} catch {
  console.error(`No build output at ${OUTPUT_DIR}. Run scripts/build-images.mjs first.`);
  process.exit(1);
}

// Skip the build's own fingerprint files.
const files = names.filter((n) => !n.startsWith('.') && CONTENT_TYPES[path.extname(n)]);

if (files.length === 0) {
  console.error(`Nothing to upload from ${OUTPUT_DIR}.`);
  process.exit(1);
}

if (dryRun) {
  console.log(`Would upload ${files.length} object(s) to r2://${R2_BUCKET ?? '<bucket>'}/${R2_PREFIX}/`);
  for (const f of files) console.log(`  ${R2_PREFIX}/${f}`);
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

let uploaded = 0;
let skipped = 0;

for (const name of files) {
  const body = await fs.readFile(path.join(dir, name));
  const key = `${R2_PREFIX}/${name}`;

  if (!force) {
    try {
      const head = await s3.send(new HeadObjectCommand({ Bucket: R2_BUCKET, Key: key }));
      if (head.ETag?.replaceAll('"', '') === md5(body)) {
        console.log(`ok       ${key} (unchanged)`);
        skipped += 1;
        continue;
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
      ContentType: CONTENT_TYPES[path.extname(name)],
      CacheControl: 'public, max-age=31536000, immutable',
    }),
  );

  console.log(`uploaded ${key}  ${Math.round(body.length / 1024)}KB`);
  uploaded += 1;
}

console.log(`\n${uploaded} uploaded, ${skipped} unchanged.`);
