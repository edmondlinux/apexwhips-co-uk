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
