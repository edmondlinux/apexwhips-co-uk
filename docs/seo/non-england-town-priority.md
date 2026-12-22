# Non-England Town Expansion Plan — Scotland, Wales & Northern Ireland

**Source data:** Google Search Console export `apexwhips.com-Performance-on-Search-2026-12-03 (1)`
**Window:** Last 16 months · Search type: Web (text-based)
**Compiled:** 2026-12-17
**Scope:** The 30 highest-traffic England town pages are the calibration baseline. This document
then ranks the priority towns for every **non-England** region so the same page pattern can be
rolled out to Scotland, Wales and Northern Ireland.

---

## 1. How this list was built

1. Pulled all 686 `/towns/*` rows from `Pages.csv` and **merged the `www` and non-`www`
   duplicates** (GSC reports them as separate URLs — ignoring this undercounts every town).
   That collapses to **436 unique town pages**.
2. Classified every page into England / Scotland / Wales / Northern Ireland using the
   `admin_name` council area in `data/gb.json`.
3. Ranked England by clicks → the top 30 baseline in §2.
4. Mined `Queries.csv` for every query containing a place name, stripped the place name out, and
   counted the remaining **keyword templates** by impressions → §3. These are the patterns that
   demonstrably earn clicks, so they are what the new regional pages should target.
5. For Scotland / Wales / NI, combined **measured GSC performance** (§4) with settlement
   population as the demand proxy for towns that have no page or no data yet → §5–§7.

### Traffic split by region (16 months, merged URLs)

| Region | Town pages with data | Clicks | Impressions | CTR | Share of town clicks |
|---|---:|---:|---:|---:|---:|
| **England** | 410 | 7,728 | 95,629 | 8.08% | 94.2% |
| **Wales** | 11 | 204 | 2,015 | 10.12% | 2.5% |
| **Scotland** | 10 | 156 | 1,554 | 10.04% | 1.9% |
| **Northern Ireland** | 5 | 116 | 1,383 | 8.39% | 1.4% |

**The headline:** non-England pages are **5.8% of town clicks from 6.0% of the pages** — and they
convert *better* than England on CTR (10.1% for Wales and Scotland vs 8.1% for England). The
ceiling here is coverage, not demand.

### Two cross-cutting facts from the same export

- **Mobile is effectively the whole channel.** Mobile 9,459 clicks @ 12.02% CTR · Desktop 325
  @ 1.98% · Tablet 22 @ 6.88%. **96.5% of clicks are mobile.** Every new regional page must be
  judged on a phone first.
- **Rich results carry the SERP.** Product snippets 2,281 clicks @ 8.08% and Review snippets
  1,461 @ 8.06% — together **38% of all clicks**. New regional pages must ship the same
  Product + AggregateRating structured data on day one, or they start handicapped.

---

## 2. Baseline — England top 30 town pages

The volume and CTR shape the non-England targets are measured against.

| # | Town | Page | Clicks | Impr. | CTR |
|---:|---|---|---:|---:|---:|
| 1 | London | `/towns/london` | 881 | 13,146 | 6.70% |
| 2 | Manchester | `/towns/manchester` | 806 | 12,240 | 6.58% |
| 3 | Bristol | `/towns/bristol` | 538 | 4,310 | 12.48% |
| 4 | Birmingham | `/towns/birmingham` | 289 | 3,013 | 9.59% |
| 5 | Newcastle upon Tyne | `/towns/newcastle-upon-tyne` | 282 | 2,017 | 13.98% |
| 6 | Liverpool | `/towns/liverpool` | 237 | 2,394 | 9.90% |
| 7 | Southall | `/towns/southall` | 131 | 1,337 | 9.80% |
| 8 | Barking | `/towns/barking` | 127 | 1,172 | 10.84% |
| 9 | Leicester | `/towns/leicester` | 113 | 1,074 | 10.52% |
| 10 | Blackpool | `/towns/blackpool` | 108 | 825 | 13.09% |
| 11 | Chelmsford | `/towns/chelmsford` | 102 | 1,039 | 9.82% |
| 12 | Farnworth | `/towns/farnworth` | 97 | 1,497 | 6.48% |
| 13 | Warrington | `/towns/warrington` | 88 | 771 | 11.41% |
| 14 | Bradford | `/towns/bradford` | 84 | 751 | 11.19% |
| 15 | Hove | `/towns/hove` | 83 | 1,724 | 4.81% |
| 16 | Basildon | `/towns/basildon` | 82 | 641 | 12.79% |
| 17 | Blackburn | `/towns/blackburn` | 80 | 944 | 8.47% |
| 18 | Nottingham | `/towns/nottingham` | 80 | 910 | 8.79% |
| 19 | Maidstone | `/towns/maidstone` | 77 | 656 | 11.74% |
| 20 | Slough | `/towns/slough` | 75 | 531 | 14.12% |
| 21 | Rochdale | `/towns/rochdale` | 72 | 994 | 7.24% |
| 22 | Coventry | `/towns/coventry` | 71 | 673 | 10.55% |
| 23 | Bletchley | `/towns/bletchley` | 69 | 634 | 10.88% |
| 24 | Northampton | `/towns/northampton` | 68 | 589 | 11.54% |
| 25 | Norwich | `/towns/norwich` | 68 | 548 | 12.41% |
| 26 | Watford | `/towns/watford` | 65 | 486 | 13.37% |
| 27 | Wembley | `/towns/wembley` | 64 | 806 | 7.94% |
| 28 | Cambridge | `/towns/cambridge` | 64 | 537 | 11.92% |
| 29 | Chester | `/towns/chester` | 61 | 718 | 8.50% |
| 30 | Portsmouth | `/towns/portsmouth` | 59 | 961 | 6.14% |

**Top 30 = 5,021 clicks (65% of all England town clicks).** Note the long tail: Farnworth (pop.
~27k) outperforms Nottingham, and Bletchley beats Cambridge. **Population is a weak predictor;
having an indexed page with the right keyword template is the strong one.** That is the single
most important reason to close the non-England coverage gap below.

---

## 3. Keyword templates that actually earn clicks

Derived by stripping place names out of every geo query in `Queries.csv`. Use these verbatim as
the on-page H1/H2/meta pattern for every new regional page.

| Template | Clicks | Impr. | Towns seen | Priority |
|---|---:|---:|---:|---|
| `smartwhip {town}` | 97 | 1,120 | 8 | **P0 — best converter** |
| `smart whips {town}` | 86 | 967 | 5 | **P0** |
| `cream chargers {town}` | 34 | 669 | 9 | **P0 — widest reach** |
| `smart whip {town}` | 33 | 189 | 3 | P1 |
| `nos delivery {town}` | 16 | 270 | 1 | P1 |
| `smartwhips {town}` | 13 | 280 | 3 | P1 |
| `nitrous oxide canisters for {town}` | 11 | 60 | 1 | P2 |
| `24 hour cream chargers {town}` | 9 | 155 | 1 | **P1 — 5.81% CTR @ pos 4.8** |
| `fast gas {town}` | 6 | 110 | 2 | P2 |
| `fastgas {town}` | 4 | 118 | 2 | P2 |
| `nitrous oxide for {town}` | 4 | 46 | 1 | P2 |
| `fast gas same day delivery {town}` | 3 | 47 | 1 | P2 |
| `nos {town}` | 3 | 40 | 2 | P2 |
| `{town} cream chargers` | 1 | 157 | 4 | P1 (reversed order) |
| `cream charger {town}` | 1 | 37 | 3 | P2 |
| `smartwhip wholesale {town}` | 1 | 33 | 1 | P2 — B2B |
| **`cream chargers in {town}`** | **0** | **1,143** | **2** | **CRITICAL GAP** |
| `whip {town}` | 0 | 129 | 2 | gap |
| `nitrogen generator {town}` | 0 | 101 | 3 | irrelevant traffic |
| `cream chargers {town} 24/7` | 0 | 77 | 1 | gap |
| `where to get cream chargers {town}` | 0 | 45 | 1 | gap |
| `shops in {town} that sell smart whip` | 0 | 42 | 1 | gap |
| `are smart whips illegal {town}` | 0 | 37 | 1 | gap — informational |

### The single biggest fixable loss in the whole export

**`cream chargers in {town}` — 1,143 impressions, 0 clicks.** Broken down:
`cream chargers in manchester` 811 impr @ pos 8.88 → **0 clicks**, and
`cream chargers in leeds` 332 impr @ pos 10.95 → **0 clicks**.

The pages rank on page 1 and get *nothing*. The preposition variant **"in {town}"** is almost
certainly not in any title or H1, so the SERP snippet doesn't match the query. Fix this on the
England pages and replicate the fixed pattern to Scotland/Wales/NI — do **not** copy the current
broken pattern outward.

**Recommended title pattern for every new regional page:**

```
Cream Chargers in {Town} | Smartwhip Delivery {Town} | 24/7 | ApexWhips
```

This single string covers `cream chargers in {town}`, `cream chargers {town}`,
`smartwhip {town}`, `smartwhip delivery {town}` and `cream chargers {town} 24/7` at once.

Also note the **"are smart whips illegal {town}"** cluster (37 + 48 impr, 0 clicks). An FAQ block
answering legality per nation is worth adding — and it matters *more* outside England, because
Scotland and Northern Ireland have genuinely different enforcement context under the
Psychoactive Substances Act. That is regionally distinct content, which is exactly what lifts
these pages above thin-duplicate risk.

---

## 4. Current non-England performance (every page with data)

All 26 non-England pages that registered impressions. `www` + non-`www` merged; position from
the primary `www` row.

### Wales — 204 clicks / 2,015 impr / 10.12% CTR

| Town | Page | Clicks | Impr. | CTR | Avg pos |
|---|---|---:|---:|---:|---:|
| **Cardiff** | `/towns/cardiff` | **146** | 1,205 | 12.12% | 8.60 |
| Newport | `/towns/newport` | 35 | 397 | 8.82% | 10.79 |
| Neath | `/towns/neath` | 15 | 226 | 6.64% | 16.61 |
| Barry | `/towns/barry` | 3 | 67 | 4.48% | 13.03 |
| Caerphilly | `/towns/caerphilly` | 2 | 5 | 40.00% | 1.80 |
| Wrecsam | `/towns/wrecsam` | 1 | 40 | 2.50% | 3.96 |
| Port Talbot | `/towns/port-talbot` | 1 | 31 | 3.23% | 4.16 |
| Wrexham | `/towns/wrexham` | 1 | 11 | 9.09% | 6.00 |
| Pontypridd | `/towns/pontypridd` | 0 | 27 | 0.00% | 10.50 |
| Swansea | `/towns/swansea` | 0 | 5 | 0.00% | 7.20 |
| Merthyr Tudful | `/towns/merthyr-tudful` | 0 | 1 | 0.00% | 4.00 |

### Scotland — 156 clicks / 1,554 impr / 10.04% CTR

| Town | Page | Clicks | Impr. | CTR | Avg pos |
|---|---|---:|---:|---:|---:|
| **Edinburgh** | `/towns/edinburgh` | **96** | 740 | 12.97% | 4.65 |
| Glasgow | `/towns/glasgow` | 35 | 421 | 8.31% | 5.95 |
| Dundee | `/towns/dundee` | 6 | 48 | 12.50% | 5.83 |
| Leith | `/towns/leith` | 5 | 98 | 5.10% | 8.23 |
| Aberdeen | `/towns/aberdeen` | 5 | 29 | 17.24% | 4.64 |
| East Kilbride | `/towns/east-kilbride` | 4 | 129 | 3.10% | 11.70 |
| Falkirk | `/towns/falkirk` | 4 | 39 | 10.26% | 8.26 |
| Hamilton | `/towns/hamilton` | 1 | 40 | 2.50% | 11.10 |
| Cumbernauld | `/towns/cumbernauld` | 0 | 8 | 0.00% | 9.38 |
| Rutherglen | `/towns/rutherglen` | 0 | 2 | 0.00% | 8.50 |

### Northern Ireland — 116 clicks / 1,383 impr / 8.39% CTR

| Town | Page | Clicks | Impr. | CTR | Avg pos |
|---|---|---:|---:|---:|---:|
| **Belfast** | `/towns/belfast` | **101** | 1,090 | 9.27% | 7.92 |
| Newtownabbey | `/towns/newtownabbey` | 9 | 182 | 4.95% | 12.84 |
| Lisburn | `/towns/lisburn` | 5 | 104 | 4.81% | 12.69 |
| Bangor | `/towns/bangor` | 1 | 2 | 50.00% | 2.00 |
| Craigavon | `/towns/craigavon` | 0 | 5 | 0.00% | 38.00 |

### What this table says

- **Glasgow is the clearest single opportunity in the dataset.** Scotland's largest city
  (pop. 633k) draws 35 clicks while Edinburgh (pop. 528k) draws 96. Glasgow sits at position
  5.95 with 8.31% CTR vs Edinburgh's 4.65 / 12.97%. Supporting query `cream chargers glasgow`
  has **34 impressions and 0 clicks**. Closing the gap to Edinburgh's rate is worth roughly
  **+60 clicks** from one existing page.
- **Aberdeen has the best CTR of any non-England page (17.24% @ pos 4.64) on only 29
  impressions.** The page converts; it just isn't being shown. Pure impression-supply problem —
  internal links and content depth, not ranking work.
- **Caerphilly: position 1.80, 40% CTR, 5 impressions.** Ranking #1 and invisible. Same story.
- **Wrexham is split across two slugs** — `/towns/wrexham` (11 impr) and `/towns/wrecsam`
  (40 impr), the Welsh spelling. Both exist in `gb.json` as separate cities with separate
  populations. They cannibalise each other; consolidate (see §8).
- **Craigavon at position 38** is effectively unranked, and the Craigavon urban area is really
  three towns — Portadown and Lurgan search independently and have no page at all.
- **Neath at position 16.61** is the weakest-ranked page with real volume. Note its 226
  impressions are partly polluted by `delivery service in neath` (55 impr, pos 36.93) and
  `fastener delivery neath` — irrelevant queries, so true commercial volume is lower.
- **Northern Ireland's 2nd city has no page at all.** See §7.

---

## 5. Scotland — top 30 priority towns

Population from `data/gb.json` where the town is already in the dataset; `~` marks an approximate
settlement estimate used as a demand proxy for towns not yet in the dataset.
**Page** = present in `data/gb.json`, therefore statically generated and in the sitemap.

| # | Town | Slug | Pop. | Page? | Clicks | Impr. | Tier |
|---:|---|---|---:|:-:|---:|---:|---|
| 1 | **Glasgow** | `glasgow` | 633,120 | yes | 35 | 421 | **A — fix, biggest win** |
| 2 | **Edinburgh** | `edinburgh` | 527,620 | yes | 96 | 740 | **A — protect** |
| 3 | Aberdeen | `aberdeen` | 200,680 | yes | 5 | 29 | **A — supply impressions** |
| 4 | Dundee | `dundee` | 148,270 | yes | 6 | 48 | A |
| 5 | Paisley | `paisley` | 77,220 | yes | — | — | **B — page exists, zero data** |
| 6 | East Kilbride | `east-kilbride` | 75,120 | yes | 4 | 129 | B — CTR 3.1%, weak snippet |
| 7 | Livingston | `livingston` | 56,000 | yes | — | — | B |
| 8 | Dunfermline | `dunfermline` | 53,100 | yes | — | — | B |
| 9 | Hamilton | `hamilton` | 53,000 | yes | 1 | 40 | B |
| 10 | Cumbernauld | `cumbernauld` | 50,920 | yes | 0 | 8 | B |
| 11 | Leith | `leith` | 50,030 | yes | 5 | 98 | B — Edinburgh district |
| 12 | **Kirkcaldy** | `kirkcaldy` | ~50,000 | **no** | — | — | **C — create** |
| 13 | **Perth** | `perth` | ~47,000 | **no** | — | — | **C — create** |
| 14 | **Inverness** | `inverness` | ~47,000 | **no** | — | — | **C — Highlands hub** |
| 15 | **Ayr** | `ayr` | ~47,000 | **no** | — | — | **C — create** |
| 16 | **Kilmarnock** | `kilmarnock` | ~46,000 | **no** | — | — | **C — create** |
| 17 | **Greenock** | `greenock` | ~44,000 | **no** | — | — | **C — create** |
| 18 | **Coatbridge** | `coatbridge` | ~44,000 | **no** | — | — | **C — create** |
| 19 | **Glenrothes** | `glenrothes` | ~39,000 | **no** | — | — | C |
| 20 | Airdrie | `airdrie` | 37,410 | yes | — | — | B |
| 21 | **Stirling** | `stirling` | ~37,000 | **no** | — | — | **C — student city** |
| 22 | Falkirk | `falkirk` | 35,850 | yes | 4 | 39 | B |
| 23 | **Irvine** | `irvine` | ~34,000 | **no** | — | — | C |
| 24 | **Dumfries** | `dumfries` | ~33,000 | **no** | — | — | C |
| 25 | **Motherwell** | `motherwell` | ~32,000 | **no** | — | — | C |
| 26 | Rutherglen | `rutherglen` | 31,190 | yes | 0 | 2 | B |
| 27 | Wishaw | `wishaw` | 30,290 | yes | — | — | B |
| 28 | **Clydebank** | `clydebank` | ~27,000 | **no** | — | — | C |
| 29 | **Bellshill** | `bellshill` | ~26,000 | **no** | — | — | C |
| 30 | **Elgin** | `elgin` | ~24,000 | **no** | — | — | C |

**Also worth adding:** Arbroath (~23k), Musselburgh (~22k), Bathgate (~22k), Renfrew (~21k),
Alloa (~20k), Dumbarton (~20k), Peterhead (~19k), St Andrews (~17k), Grangemouth (~17k).

**Coverage:** 15 of 30 have pages. **15 to create.** Greater Glasgow alone (Paisley, Coatbridge,
Clydebank, Motherwell, Bellshill, Rutherglen, Wishaw, Airdrie, East Kilbride, Hamilton) is a
dense ~400k-population cluster that can share one delivery-radius story — the same structure
that made the Greater Manchester satellites (Farnworth 97 clicks, Rochdale 72, Warrington 88)
outperform their size in England.

---

## 6. Wales — top 30 priority towns

| # | Town | Slug | Pop. | Page? | Clicks | Impr. | Tier |
|---:|---|---|---:|:-:|---:|---:|---|
| 1 | **Cardiff** | `cardiff` | 362,800 | yes | 146 | 1,205 | **A — best non-England page** |
| 2 | **Swansea** | `swansea` | 246,500 | yes | 0 | 5 | **A — biggest Welsh gap** |
| 3 | **Newport** | `newport` | 145,700 | yes | 35 | 397 | **A — pos 10.79, push to p1** |
| 4 | Wrexham | `wrexham` | 65,000 | yes | 1 | 11 | B — consolidate w/ `wrecsam` |
| 5 | Wrecsam | `wrecsam` | 61,603 | yes | 1 | 40 | B — duplicate of above |
| 6 | Barry | `barry` | 54,000 | yes | 3 | 67 | B |
| 7 | Neath | `neath` | 50,658 | yes | 15 | 226 | B — pos 16.6, needs ranking |
| 8 | **Bridgend** | `bridgend` | ~49,000 | **no** | — | — | **C — create** |
| 9 | **Cwmbran** | `cwmbran` | ~47,000 | **no** | — | — | **C — create** |
| 10 | Merthyr Tudful | `merthyr-tudful` | 43,820 | yes | 0 | 1 | B — add `merthyr-tydfil` alias |
| 11 | Caerphilly | `caerphilly` | 41,402 | yes | 2 | 5 | **B — pos 1.8, starved** |
| 12 | **Aberdare** | `aberdare` | ~39,000 | **no** | — | — | **C — create** |
| 13 | Llanelli | `llanelli` | 37,050 | yes | — | — | B |
| 14 | Port Talbot | `port-talbot` | 37,000 | yes | 1 | 31 | B |
| 15 | **Colwyn Bay** | `colwyn-bay` | ~34,000 | **no** | — | — | **C — North Wales** |
| 16 | **Ebbw Vale** | `ebbw-vale` | ~33,000 | **no** | — | — | C |
| 17 | Pontypridd | `pontypridd` | 31,206 | yes | 0 | 27 | B |
| 18 | Pont-y-pwl | `pont-y-pwl` | 29,062 | yes | — | — | B — add `pontypool` alias |
| 19 | Rhyl | `rhyl` | 25,149 | yes | — | — | B |
| 20 | **Blackwood** | `blackwood` | ~24,000 | **no** | — | — | C |
| 21 | **Penarth** | `penarth` | ~22,000 | **no** | — | — | C — Cardiff commuter |
| 22 | **Llandudno** | `llandudno` | ~21,000 | **no** | — | — | C |
| 23 | **Maesteg** | `maesteg` | ~20,000 | **no** | — | — | C |
| 24 | **Bangor (Gwynedd)** | `bangor-gwynedd` | ~19,000 | **no** | — | — | **C — slug clash** |
| 25 | **Prestatyn** | `prestatyn` | ~19,000 | **no** | — | — | C |
| 26 | **Buckley** | `buckley` | ~19,000 | **no** | — | — | C |
| 27 | **Connah's Quay** | `connahs-quay` | ~17,000 | **no** | — | — | C — Deeside |
| 28 | **Aberystwyth** | `aberystwyth` | ~16,000 | **no** | — | — | **C — student town** |
| 29 | **Carmarthen** | `carmarthen` | ~16,000 | **no** | — | — | C |
| 30 | **Haverfordwest** | `haverfordwest` | ~15,000 | **no** | — | — | C |

**Also worth adding:** Tredegar (~15k), Chepstow (~12k), Abergavenny (~12k), Risca (~12k),
Flint (~12k), Caldicot (~11k), Monmouth (~10k), Mold (~10k).

**Coverage:** 14 of 30 have pages. **16 to create.**

**Swansea is the standout failure.** Wales's second city, population 246,500 — comparable to
Bradford (84 clicks) or Nottingham (80 clicks) in England — has **0 clicks from 5 impressions**
at position 7.20. The page exists and ranks; it has essentially never been served. For scale,
Cardiff at 362,800 earns 146 clicks. On Cardiff's click-per-capita rate, Swansea should be
drawing roughly **90–100 clicks**. This is the largest single uncaptured figure anywhere in the
non-England data and it needs no new page — only content depth, internal links and the title fix
from §3.

---

## 7. Northern Ireland — top 30 priority towns

| # | Town | Slug | Pop. | Page? | Clicks | Impr. | Tier |
|---:|---|---|---:|:-:|---:|---:|---|
| 1 | **Belfast** | `belfast` | 345,006 | yes | 101 | 1,090 | **A — protect** |
| 2 | **Derry / Londonderry** | `derry` | ~85,000 | **no** | — | — | **C — TOP PRIORITY** |
| 3 | Lisburn | `lisburn` | 71,000 | yes | 5 | 104 | B — CTR 4.8%, weak |
| 4 | Newtownabbey | `newtownabbey` | 65,000 | yes | 9 | 182 | B |
| 5 | Craigavon | `craigavon` | 64,000 | yes | 0 | 5 | **B — pos 38, unranked** |
| 6 | Bangor (Co. Down) | `bangor` | 61,011 | yes | 1 | 2 | B — slug clash w/ Wales |
| 7 | Castlereagh | `castlereagh` | 55,000 | yes | — | — | B |
| 8 | **Ballymena** | `ballymena` | ~31,000 | **no** | — | — | **C — create** |
| 9 | Newtownards | `newtownards` | 29,677 | yes | — | — | B |
| 10 | **Newry** | `newry` | ~28,000 | **no** | — | — | **C — city status** |
| 11 | **Carrickfergus** | `carrickfergus` | ~28,000 | **no** | — | — | **C — create** |
| 12 | **Lurgan** | `lurgan` | ~25,000 | **no** | — | — | **C — Craigavon area** |
| 13 | **Coleraine** | `coleraine` | ~25,000 | **no** | — | — | **C — create** |
| 14 | **Antrim** | `antrim` | ~23,000 | **no** | — | — | C |
| 15 | **Portadown** | `portadown` | ~22,000 | **no** | — | — | **C — Craigavon area** |
| 16 | **Omagh** | `omagh` | ~20,000 | **no** | — | — | C |
| 17 | **Larne** | `larne` | ~19,000 | **no** | — | — | C |
| 18 | **Banbridge** | `banbridge` | ~17,000 | **no** | — | — | C |
| 19 | **Dungannon** | `dungannon` | ~15,000 | **no** | — | — | C |
| 20 | **Armagh** | `armagh` | ~15,000 | **no** | — | — | C — city status |
| 21 | **Enniskillen** | `enniskillen` | ~14,000 | **no** | — | — | C |
| 22 | **Strabane** | `strabane` | ~13,000 | **no** | — | — | C |
| 23 | **Holywood** | `holywood` | ~12,000 | **no** | — | — | C |
| 24 | **Limavady** | `limavady` | ~12,000 | **no** | — | — | C |
| 25 | **Cookstown** | `cookstown` | ~12,000 | **no** | — | — | C |
| 26 | **Downpatrick** | `downpatrick` | ~11,000 | **no** | — | — | C |
| 27 | **Ballymoney** | `ballymoney` | ~10,000 | **no** | — | — | C |
| 28 | **Comber** | `comber` | ~10,000 | **no** | — | — | C |
| 29 | **Magherafelt** | `magherafelt` | ~9,000 | **no** | — | — | C |
| 30 | **Warrenpoint** | `warrenpoint` | ~9,000 | **no** | — | — | C |

**Also worth adding:** Ballynahinch (~6k), Portstewart (~8k), Donaghadee (~7k), Kilkeel (~7k),
Portrush (~6k).

**Coverage:** only **7 of 30** have pages — **23 to create.** NI is the worst-covered region by a
wide margin and simultaneously the one with a proven anchor page (Belfast, 101 clicks).

**Derry/Londonderry is the most glaring single omission in the entire site.** Northern Ireland's
second city, ~85,000 people, and there is **no page** — it is absent from `data/gb.json`
entirely, so it is neither statically generated nor in the sitemap. For comparison, Belfast
(345k) earns 101 clicks, so Derry should plausibly support **20–25 clicks** on population share
alone. Create **both** `derry` and `londonderry` and canonicalise one to the other — the naming
is genuinely contested and real users search both spellings.

Worth noting that NI's existing pages have the weakest CTRs of any region (Lisburn 4.81%,
Newtownabbey 4.95%) despite respectable impressions. Belfast is carrying the region on its own,
which points at thin per-town content rather than a demand problem.

---

## 8. Implementation notes

### Adding a town to `data/gb.json` is what makes it real

`services/town.service.ts` derives **both** `generateStaticParams()` and the sitemap from
`data/gb.json`:

```ts
export function getStaticTownParams() {
  return gbData.map((town) => ({
    town: town.city.toLowerCase().replace(/\s+/g, '-'),
  }));
}
```

and `app/sitemap.ts:8` emits `${baseUrl}/towns/${t.city.toLowerCase().replace(/\s+/g, '-')}`.

A town **not** in `gb.json` still renders — `lib/postcode.ts` falls back to `lookupPlaceBySlug()`
against postcodes.io — but it is **not statically generated and not in the sitemap**, so it is
effectively invisible to Google. Every "no" row above therefore needs a `gb.json` entry
(`city`, `lat`, `lng`, `country`, `iso2`, `admin_name`, `capital`, `population`,
`population_proper`), not just a URL.

Note the fallback also returns `population: '0'` and an `admin_name` that may be a county rather
than a nation, so any copy that renders population or region will degrade on fallback pages.
That is a second reason to add real entries rather than rely on the lookup.

### Slug collisions to resolve before building

| Collision | Problem | Suggested fix |
|---|---|---|
| **Bangor** | Bangor, Co. Down (NI, 61k) vs Bangor, Gwynedd (Wales, ~19k). `gb.json` has only the NI one; `/towns/bangor` currently resolves to NI. | Keep `/towns/bangor` as NI; add `/towns/bangor-gwynedd` for Wales. Disambiguate in both titles. |
| **Wrexham / Wrecsam** | Two `gb.json` entries for one town with different populations (65,000 / 61,603). Both rank, splitting 51 impressions. | Keep `wrexham` as canonical, `rel=canonical` `wrecsam` to `wrexham`. Keep the Welsh spelling as an on-page alias. |
| **Merthyr Tudful** | Dataset uses the Welsh spelling; English `merthyr-tydfil` is absent from the sitemap. | Add `merthyr-tydfil` canonicalised to `merthyr-tudful`, or switch primary to the English spelling (higher search volume). |
| **Pont-y-pwl** | Original dataset entry carries a non-ASCII character in the city name; English `pontypool` has no entry. | Add `pontypool` as canonical; verify the existing slug doesn't produce a broken URL. |
| **Newport** | Newport, Wales (145,700) vs Newport, Isle of Wight vs Newport, Shropshire. `gb.json` has the Welsh one. | Confirm `/towns/newport` targets Wales in copy and title; it ranks at 10.79 so the intent may be split. |
| **Newcastle** | If Newcastle, Co. Down is ever added it collides with `newcastle-upon-tyne` (282 clicks). | Use `newcastle-co-down`; never touch the Tyne slug. |
| **Perth / Hamilton** | Both exist outside the UK; `hamilton` already draws low-CTR traffic (2.50% @ pos 11.10) that may be partly non-UK intent. | Geo-qualify the titles: "Hamilton, South Lanarkshire". |

### Per-page content requirements

Replicate the structure of the top England pages, with genuinely region-specific substance so
these don't read as templated duplicates:

1. **Title** — the §3 pattern, which captures five templates at once.
2. **H1** — `Cream Chargers in {Town}` (the exact preposition form that earns 1,143 impressions
   and currently zero clicks).
3. **Product + AggregateRating structured data** — rich results are 38% of all clicks.
4. **Mobile-first layout** — 96.5% of clicks.
5. **Legality FAQ** — target `are smart whips illegal {town}`; write it per nation, since
   Scotland and NI differ from England in enforcement context. This is the strongest source of
   real regional differentiation.
6. **Nearby-town interlinking** — `getNearbyTownsByCoords()` already exists; the dense Greater
   Glasgow, South Wales Valleys and Belfast Metropolitan clusters benefit most, and this is the
   mechanism that fixes the "ranks but gets no impressions" problem on Aberdeen, Caerphilly and
   Swansea.
7. **Currency** — all three regions are GBP, so `PRICES` in `constants/index.ts` applies
   unchanged. (Contrast Ireland, which is already handled separately in EUR via
   `lib/ireland-seo.ts`.)

### Ireland is already separate — and is quietly the #2 country

`Countries.csv` puts **Ireland at 537 clicks / 6,140 impressions / 8.75% CTR**, second only to
the UK (9,069 / 82,457 / 11%). It runs on its own route (`/cream-chargers/smartwhip/{city}`),
its own dataset (`data/ireland.json`, 62 cities), its own sitemap (`app/ireland-sitemap.xml`)
and EUR pricing. **It is out of scope for this plan** — the towns above are all UK/GBP and
belong in the `/towns/` structure — but it is worth noting that Ireland already produces 2.6x
the clicks of all Scotland, Wales and NI town pages combined (537 vs 476). The regional pattern
clearly works when pages exist.

---

## 9. Suggested rollout order

### Phase 1 — Fix what already ranks (no new pages, highest ROI)

| Action | Target | Est. upside |
|---|---|---|
| Fix the `cream chargers in {town}` title/H1 gap sitewide | All pages | Unlocks 1,143 dead impressions |
| Deepen content + internal links for **Swansea** | `/towns/swansea` | +80–100 clicks |
| Close the **Glasgow** to Edinburgh CTR/position gap | `/towns/glasgow` | +60 clicks |
| Supply impressions to **Aberdeen** (pos 4.64, 17.24% CTR) and **Caerphilly** (pos 1.80, 40% CTR) | 2 pages | High CTR, starved of impressions |
| Push **Newport** (pos 10.79) and **Neath** (pos 16.61) onto page 1 | 2 pages | +30–50 clicks |
| Re-rank **Craigavon** from position 38 | `/towns/craigavon` | Currently ~zero |

### Phase 2 — Create the top missing pages

1. **`derry` + `londonderry`** — the single biggest omission on the site
2. **Scotland:** Kirkcaldy, Perth, Inverness, Ayr, Kilmarnock, Greenock, Coatbridge, Stirling
3. **Wales:** Bridgend, Cwmbran, Aberdare, Colwyn Bay, Ebbw Vale
4. **NI:** Ballymena, Newry, Carrickfergus, Coleraine, Lurgan, Portadown

### Phase 3 — Complete the long tail

The **54 "no" rows across §5–§7** (Scotland 15, Wales 16, NI 23) are the full build-out;
Phase 2 covers 20 of them, leaving **34 for Phase 3**, plus the "also worth adding" towns.
England's long tail proves the model: Farnworth (~27k people) outranks Nottingham on clicks, and
Bletchley beats Cambridge. Small towns with indexed pages win.

### Success metrics

Baseline to beat, 16 months: **Scotland 156 clicks · Wales 204 · NI 116 = 476 combined.**

- **Phase 1 target:** 476 to ~750 clicks with zero new pages.
- **Phase 2 target:** ~1,200 clicks.
- **Phase 3 target:** non-England share of town clicks from **5.8% to 15%**.

Re-pull the GSC export 8–12 weeks after each phase, merge `www`/non-`www` again, and re-run the
§1 region split to measure.

---

## Appendix — Data caveats

- **`www` and non-`www` must always be merged.** GSC lists them separately; 686 raw rows collapse
  to 436 unique town pages. Any analysis that skips this undercounts every town.
- **Only the top 1,000 queries are in the export.** Non-England keyword signal is consequently
  thin — only 6 non-England place queries surfaced at all (`whip belfast` 85 impr,
  `nitrogen generator cardiff` 47, `smartwhip cardiff` 14, `delivery service in neath` 55,
  `cream chargers glasgow` 34, `cream chargers hamilton` 3). **Page-level data in §4 is the
  reliable signal; the query table in §3 is reliable for templates, not for regional volume.**
- **Populations are not search volume.** Figures without `~` are the `population` field from
  `data/gb.json` (urban-area figures); `~` figures are approximate settlement estimates added
  here as a demand proxy. Both are ranking heuristics only — §2 shows population is a weak
  predictor of actual clicks. Verify against a keyword tool before committing spend.
- **Some impressions are irrelevant intent.** `nitrogen generator cardiff` (47 impr, pos 85.89),
  `delivery service in neath` (55 impr), `fastener delivery neath` and `vape shop` variants
  inflate Cardiff's and Neath's impression counts without any commercial relevance.
- **Region classification** was derived from `admin_name` council areas in `data/gb.json`, not
  from an explicit country field — that field does not exist in the dataset. Towns resolved via
  the postcodes.io fallback have no reliable region and are excluded from the §1 split.
