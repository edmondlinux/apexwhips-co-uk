# ApexWhips — photography brief

The design system is built and waiting on these shots. Every `ImagePlaceholder`
in the codebase names a slot below, so filling a slot is a drop-in: save the
file to the given path and swap the placeholder for `<Image>`.

## Why this matters more than any further CSS

The existing catalogue is phone photography on uncontrolled backgrounds — a dark
room, a wooden floor, a brown warehouse, a pure-black studio sweep. Placed side
by side in a grid they read as a patchwork, and no amount of styling fixes that,
because the inconsistency *is* the problem. The current site looks like a
template because the images look unrelated to each other.

One consistent ground across every shot will do more for perceived quality than
anything else on this list.

## Non-negotiables

| Rule | Why |
|---|---|
| **One background for the whole set** — seamless light grey, approx. `#F2F2F2` | Tiles sit on a `--secondary` panel of almost exactly this value, so the product appears to float on the page rather than sit in a box |
| Soft, large, diffused key light; no hard shadows | Hard shadows date instantly and fight the flat UI |
| Product upright and level; label facing camera, readable | Several current shots have the branding upside-down |
| No hands, no cars, no balloons, no party context | The site's legal position is culinary/trade use only — lifestyle framing contradicts it and creates real exposure |
| Shoot 3:2 landscape and 4:5 portrait of every hero item | The grid uses 4:5, split panels use landscape; cropping one from the other loses resolution |
| sRGB colour profile, JPEG quality 90 | The build converts to WebP/AVIF automatically |

## Exact pixel sizes

Measured from the built layouts, then doubled for retina with headroom for
crops. **Deliver at these sizes or larger** — never smaller.

| Slot type | Renders at (CSS px, desktop) | Aspect | **Deliver** |
|---|---|---|---|
| Hero panel (`HERO-01`) | 744 × 818, up to 1280 × 1150 on a 2560px display | 4:5 | **2600 × 3250** |
| Split panel (`SPEC-01`, `TRADE-01`) | 744 × 480–600 | 3:2 | **3000 × 2000** |
| Portrait tile (towns, products) | 389 × 475, max ~400 wide | 4:5 | **1600 × 2000** |
| Square tile (range row) | ~410 × 410 | 1:1 | **1600 × 1600** |
| Detail macro (`DETAIL-*`) | ~400 × 400 | 1:1 | **1600 × 1600** |

Shoot each hero item **both** 4:5 and 3:2 rather than cropping one from the
other — the portrait tile and the landscape split panel both use the full
frame, so a crop loses resolution exactly where the product sits.

The hero panel is near-square (0.91:1) at common desktop widths but goes taller
on large screens. A 4:5 frame with generous headroom covers both: the layout
pads it by 80px and uses `object-contain`, so nothing is cropped — but a tight
frame will look cramped inside that padding.

## Shot list

### Required — the site has visible placeholders for these

| Slot | Shot | Ratio | Notes |
|---|---|---|---|
| `HERO-01` | Single SmartWhip 640g cylinder, three-quarter angle | 4:5 portrait | The homepage hero. Give generous headroom — the layout pads it by 80px |
| `SPEC-01` | Cylinder attached to a cream whipper, mid-use, clean worktop | 3:2 landscape | The one "in context" shot. A real kitchen surface, no people |

### Product range — one per SKU, replacing the current catalogue

| Slot | Shot | Ratio |
|---|---|---|
| `PROD-SW-640` | SmartWhip 640g, single, upright | 4:5 + 3:2 |
| `PROD-SW-2K` | SmartWhip 2kg, single, upright | 4:5 + 3:2 |
| `PROD-FG-640` | FastGas 640g, single, upright | 4:5 + 3:2 |
| `PROD-CD-640` | Cream Deluxe 640g, single, upright | 4:5 + 3:2 |
| `PROD-CASE-6` | Case of six, box open, cylinders visible | 4:5 + 3:2 |
| `PROD-PALLET` | Single wrapped pallet, straight on, plain ground | 3:2 |

### Supporting

| Slot | Shot | Ratio |
|---|---|---|
| `DETAIL-VALVE` | Macro of the valve and regulator thread | 1:1 |
| `DETAIL-LABEL` | Macro of the food-grade / E942 / TÜV marks | 1:1 |
| `TRADE-01` | Neat warehouse racking, cylinders in stock | 3:2 |

## Naming and placement

```
public/product-photos/<brand>/<pack-type>/<slug>.jpg
```

Match the existing convention, e.g.
`public/product-photos/smartwhip/single/smartwhip-640g-studio-front.jpg`.

Then add the entry to `lib/photo-catalog.ts` with its `brand`, `packType` and
`heroCandidate: true` where appropriate — the town pages and grids pick from
that catalogue automatically, seeded per town, so new photos spread across the
517 town pages without any page edits.

## What to retire once the new set lands

Everything currently tagged `lifestyleFlag: true` in `lib/photo-catalog.ts`, plus
the flavoured-cylinder renders (the "WATERMELON" SmartWhip stock image used as
the town-page base). Flavoured N₂O reads as a recreational product and
contradicts the culinary-use-only position stated in the age gate and footer.
