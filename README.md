# ApexWhips UK

Cream charger supply site for **apexwhips.co.uk** — UK only.

Food-grade nitrous oxide (N₂O) cylinders for professional kitchens and
catering: SmartWhip, FastGas and Cream Deluxe, from single canisters to
wholesale pallets. Orders are placed through live chat; there is no cart or
customer account.

> Products are supplied for lawful culinary use only. The site carries an 18+
> age gate and states the UK legal position in the footer. Misuse of nitrous
> oxide is a criminal offence in the UK.

## Stack

| Concern | Choice |
|---|---|
| Framework | Next.js 15 (App Router, Partial Prerendering) |
| UI | React 19, Tailwind CSS v4, Radix primitives |
| Reviews & shipments | MongoDB |
| Card payments | Postgres via Drizzle (`/api/pay` only) |
| Images | `sharp` — town-name banners composited server-side |
| Email | Nodemailer (Gmail SMTP) for shipment status |

## Design system

The visual system is **Midnight Trade**: a warm near-black canvas, a single
amber accent, and a tight industrial grotesque (Archivo display / Inter body).

- `design-system/apexwhips/MASTER.md` — the source of truth.
- `app/globals.css` — the `ink-*` and `brand-*` tokens every component uses.

Build against the tokens, not raw Tailwind palette colours. `bg-ink-850`,
`text-ink-400` and `bg-brand-500` carry the system; `bg-gray-100` and
`text-orange-500` do not.

Two rules worth knowing before editing:

- **Amber fills always take `text-ink-900`.** White on amber measures ~2:1.
- **`ink-600` is a border token, not a text token.** As body text on the dark
  ground it fails contrast; use `ink-500` or lighter for type.

## Routes

```
/                       home — hero, range, UK town grid
/shop                   town finder
/buy                    buying guides hub
/buy/[guide]            smartwhip, fast-gas, cream-chargers, wholesale,
                        pallets, compare, delivery, legality, how-to
/towns/[town]           ~517 prerendered UK town pages (+ postcode lookup)
/track, /track/[id]     shipment tracking
/pay                    card payment
/buy/reviews            customer reviews (+ /admin, /admin/shipments)
```

## Local development

```bash
npm install
cp .env.example .env    # then fill in the values
npm run dev             # http://localhost:3000
```

### Environment

`MONGODB_URI`, `REVIEWS_ADMIN_PASSWORD`, `GMAIL_USER`, `GMAIL_APP_PASSWORD`,
`JIVO_CHAT_WIDGET_ID`, and `BASE_URL` (defaults to
`https://www.apexwhips.co.uk`).

Card payments additionally need one of `NEON_DATABASE_URL`, `POSTGRES_URL` or
`DATABASE_URL`. The connection is lazy, so the rest of the site builds and runs
without it — only `/api/pay` fails, and only when actually called.

### Scripts

```bash
npm run build              # production build
npm run db:reviews:seed    # seed reviews
npm run db:shipments:setup # set up shipment collections
```

## Notes for maintainers

- **Product photography is the weak link.** Most of the catalogue is phone
  photography on mixed backgrounds. `.product-media` in `globals.css` applies a
  correction and vignette so those shots sit on the dark canvas as one set;
  `.product-media--studio` opts out for shots already lit on black. Replacing
  the catalogue with real studio photography would lift the whole site more
  than any further CSS.
- `lib/photo-catalog.ts` tags every photo. `lifestyleFlag` marks shots with a
  recreational connotation and they are **excluded by default** — keep it that
  way.
- Town imagery is seeded by town id, so each page keeps a stable, distinct
  photo across rebuilds.

## Design system provenance

The visual system is ported from the **Saleor Storefront**
(<https://github.com/saleor/storefront>), which is licensed
**FSL-1.1-ALv2** — source-available, not OSI open-source. Commercial use is
permitted; building a competing commerce platform is not. It converts to
Apache 2.0 two years after each release.

What was taken: the design tokens (`app/globals.css`), the section kit
(`components/sections/*`), and the button/arrow-link primitives. These carry
Saleor's structure and documentation. What was **not** taken: its GraphQL data
layer, checkout and multi-channel routing — ApexWhips has no cart.

Two things changed in the port:

- **Tailwind 3 → 4.** Saleor stores colours as bare OKLCH channels
  (`L C H`) and wraps them `oklch(var(--t) / <alpha-value>)`, because Tailwind 3
  could not otherwise apply opacity modifiers. Tailwind 4 uses `color-mix()`, so
  these are finished colours and `bg-foreground/40` still works.
- **`cn()` is extended.** The semantic type scale (`text-display`, `text-h1`, …)
  is a font-size scale, but `text-*` is ambiguous and tailwind-merge classifies
  it as a colour. Left alone, `cn('text-display', 'text-foreground')` silently
  drops the size and headings render at body size. `lib/utils.ts` registers them
  under `font-size` to fix the conflict resolution.

## Images

Every image the site serves is built locally and pushed to a Cloudflare R2
bucket. They are deliberately **not** served from the Vercel deployment:
binaries bloat the deploy, and R2 has no egress fee.

```bash
npm run images:fetch   # re-download originals into assets-src/ (gitignored)
npm run images:build   # build everything -> public/images/
npm run images:push    # upload public/images/ to R2
npm run images         # build + push
```

The build writes a tree whose shape **is** the R2 key layout, and the push
uses each file's relative path as the object key. There is no second place
where keys are assembled, so the URLs the site requests and the objects in the
bucket cannot drift apart:

```
public/images/site/hero-01-cylinders.jpg   ->  site/hero-01-cylinders.jpg
public/images/photos/mosa/foo.jpg          ->  photos/mosa/foo.jpg
```

Two kinds of image go in:

- **`site/`** — the hand-declared entries in `scripts/images/manifest.mjs`:
  heroes, section art, the OG card, the logo, and the base plates
  `/api/town-image` composites over. Each declares a source, a crop and its
  output sizes, which come from `docs/photography-brief.md`.
- **`photos/`** — the product-photo catalogue, rebuilt to a common ceiling.
  `lib/photo-catalog.ts` is the single source of truth for which photos the
  site may use, so the build reads it rather than walking the directory;
  photos deliberately excluded there stay off the CDN.

Every output gets a `.jpg` and a `.webp`. The build fingerprints source bytes
plus output spec, so changing a crop rebuilds only what it affects, and the
push compares ETags so an unchanged file is never re-uploaded. `public/images/`
is gitignored and build-owned — never hand-edit it, and run `images:build`
after a fresh clone.

Credits are generated into `docs/image-credits.md`; every third-party image's
licence is recorded there.

### Pointing the site at the bucket

`lib/image-url.ts` is the only place a URL is resolved:

```ts
imageUrl('hero-01-cylinders.jpg')
// set   -> https://images.apexwhips.co.uk/site/hero-01-cylinders.jpg
// unset -> /images/site/hero-01-cylinders.jpg

photoImageUrl('mosa/mosa-cream-chargers-box-in-carton.jpg')
// set   -> https://images.apexwhips.co.uk/photos/mosa/...
// unset -> /product-photos/mosa/...
```

Leaving `NEXT_PUBLIC_IMAGE_BASE_URL` unset serves local copies, so development
needs no bucket and no credentials. The catalogue's local fallback points at
the committed originals in `public/product-photos/` rather than the build
output, so a fresh clone renders product photos before anything is built.

`next.config.ts` derives its `images.remotePatterns` entry from the same
variable, so `next/image` optimises bucket-served files with no second place
to update. `absoluteImageUrl()` backs the `OG_IMAGE` and `LOGO_IMAGE`
constants, which metadata and JSON-LD use because crawlers require absolute
URLs.

`/api/town-image` fetches its base plate and catalogue photo over HTTP from
the bucket (and memoises the bytes per worker) rather than reading from disk,
so it works with the originals absent from the deploy. The `photo` query
parameter is checked against the catalogue rather than sanitised as a path.

### Current setup

| | |
|---|---|
| Bucket | `apexwhips-co-uk-images` (Western Europe) |
| Public origin | `https://images.apexwhips.co.uk` |
| Fallback origin | the bucket's `r2.dev` URL, in `.env` as `R2_PUBLIC_DEV_URL` |
| Token | `apexwhips-co-uk-images push` — Object Read & Write, this bucket only |

### Setting this up again

1. Create a bucket, then an R2 API token with **Object Read & Write** scoped
   to it.
2. Give the bucket a public hostname — a custom domain such as
   `images.<site>` for production, with `r2.dev` as a fallback.
3. Put the credentials in `.env` (see `.env.example`). They are build-time
   only: `npm run images:push` reads them, the running site never does, so
   they do not belong in Vercel's runtime environment.
4. Set `NEXT_PUBLIC_IMAGE_BASE_URL` to the public hostname **in Vercel**, since
   that one is read at build time by the site itself.

`npm run images:push -- --dry-run` lists what would upload without touching
the bucket or needing credentials.
