# Friday Lantern — build notes

Entry for make.fun `black-friday-deal-finder-01` ($250 pot, deadline
29 Nov 2026 00:42 UTC). Built in this session by the agent, under zalana's
standing order to build and submit make.fun bounties.

## What it is

A static deal finder ("Friday Lantern") with **40 real Black Friday /
Cyber Monday deals** in 6 categories (TVs 11, Apple 10, Kitchen 8, Audio 4,
Gaming & Tech 4, Home 3) from 4 stores (Amazon 32, Target 4, Best Buy 3,
Walmart 1). Average discount 36%; total possible saving $11,328.56.

Every card shows product, store, store link, sale price, usual price,
discount %, amount saved, check time, source, and an honest verdict:

- **Lowest price ever** (13 deals) — a source tracked it as a record low
- **Strong cut** (25 deals) — a big saving off the list price, no record-low claim
- **Modest cut** (2 deals) — a real but small saving (MacBook Neo, Switch 2 bundle)

Where the "usual" price is a three-month average rather than a list price,
the card says so ("3-month average price"). Discount percentages are
computed in code from each deal's two prices, so they always add up.

## Deal sources

All 40 prices were read by the agent on **27 Nov 2026, 07:00 UTC** from
deals sources that name the store and the price. No product, store, price
or link was invented. Sources, by deal count:

- 9to5Mac (25 Nov) — AirPods Pro 3, AirPods Max 2, Watch SE 3, AirTag 2, Beats 360
- MacRumors (26 Nov) — MacBook Pro M6, MacBook Neo
- AppleInsider (21–27 Nov) — LG B6E 55, Samsung S90H, iPad A16, Mac mini M6
- TechSpot (26 Nov) — MacBook Air M5
- BeastCompare (15 Nov, vs 3-month Keepa averages) — Sony BRAVIA 6 65/55, LG C6 65/55, Samsung M70H 85
- The Gadgeteer (20 Nov) — LG B6 65
- Interfiction (17 Nov) — Hisense U7 75
- Best Buy Black Friday release via BeeBulletin (17–24 Nov) — TCL Fire TV 65, Switch 2 bundle
- ProductBible (19 Nov) — Sony XM6, Dyson V15, eufy C28, Vitamix 5200
- PopSci (25 Nov) — Dyson V9, Bose SoundLink Flex, Beats Studio Pro
- Mashable (22 Nov) — Bose QuietComfort, KitchenAid Classic, Ninja Blender, Breville Barista Pro, Keurig K-Duo
- TechRadar (22 Nov) — Fire TV Stick 4K
- Top 10 Best (Nov 2026) — Ninja Air Fryer Pro
- DealNews (25 Nov) — HP OmniBook 5
- RetailShout (20 Nov) — Target deals: Mario Odyssey, KitchenAid Bowl-Lift, Ninja Duo, LEGO Avengers Tower

Store links are each store's own search for the product (same pattern the
kit's starter uses for Amazon / Best Buy / Walmart, plus Target's
`target.com/s?searchTerm=` search). Two prices disagreed between sources
and the more recent / better-corroborated figure was used: AirPods Pro 3
$149 (9to5Mac + MacRumors + AppleInsider agree), MacBook Air M5 $999.99
(TechSpot + MacRumors), MacBook Neo $599.99 (MacRumors + TechSpot),
Bose QuietComfort $169 (Mashable, 22 Nov).

## Verification (27 Nov 2026, ~07:00–07:10 UTC)

- **Headless browser probe** (Playwright stock Chromium, local static
  server): 40 cards render; search "airpods" returns 2 cards; category
  filter TVs returns 11; min-discount 50% returns 10; phone viewport
  (390×844) renders all 40; **zero console errors, zero page errors,
  zero external network requests**.
- **Double-run**: `main.ts` run twice into two fresh dirs —
  `diff -r` reports **byte-identical outputs**. Dossier text 39,131 bytes
  (cap 160 KiB); first load 6 files, 9,848 bytes gzip-9.
- **Screenshots** (real renders of this site, JPEG q80):
  - `1-desktop.jpg` — 1280×800, 108,620 bytes — full grid, all filters visible
  - `2-desktop-tvs.jpg` — 1280×800, 111,449 bytes — TVs filtered, biggest % off first
  - `3-desktop-search.jpg` — 1280×800, 90,163 bytes — search "airpods"
  - `4-phone.jpg` — 390×844, 41,917 bytes — phone layout
- **Deal data check**: all 40 deals have price < was, an https store
  link, a source and an evidence string (0 invalid).
- **Vendor file**: `vendor/makefun-frontend.ts` copied unchanged from the
  kit (sha256 `4c8da1c8e76490b3a847670f49137d3ec23953e3c988fe6a6cb320fce5739240`,
  matches kit.json).
- **Badges**: `https://make.fun/badge/black-friday-deal-finder-01.svg` and
  the `.../zalana28/black-friday-deal-finder-01/rank.svg` +
  `reward.svg` badges verified live (HTTP 200) before use in README.md.
- No `.makefun/freshness.json` in the repo. No GitHub repo created, no
  bundle/check/submit run — those are the parent's steps.

## Files

- `main.ts` — hand-in program (Node 22, stdlib only), fresh-authored
- `app/index.html`, `app/style.css` — page + look
- `app/deals.js` — the 40 deals; `app/verdict.js` — discount maths;
  `app/filters.js` — filter/sort + URL params; `app/main.js` — rendering
- `vendor/makefun-frontend.ts` — kit copy, unchanged
- `screenshots/` — 4 JPEGs above
- `README.md`, `LICENSE` (MIT, first line `SPDX-License-Identifier: MIT`),
  `.makefun/owner.json` (wallet `9UUSuZVY8tTuAuUs2tr93miyp6fQb7vFhCvQXZyo3fcg`)
