[![black-friday-deal-finder-01](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/zalana28/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/zalana28/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

# Friday Lantern — Real Black Friday Deals, Checked Today

A static Black Friday / Cyber Monday deal finder for make.fun's
`black-friday-deal-finder-01` bounty ($250 pot, deadline 29 Nov 2026 00:42 UTC).

**40 real deals** across TVs, Apple, Audio, Home, Kitchen and Gaming & Tech,
from 4 stores (Amazon, Best Buy, Walmart, Target). Every deal was read by the
agent on 27 Nov 2026, 07:00 UTC, from a deals source that names the store and
the price, and every card shows the product, store, store link, sale price,
usual price, discount, check time, source, and an honest verdict:

- **Lowest price ever** — a source tracked it as a record low (13 deals)
- **Strong cut** — a big saving off the list price, no record-low claim (25 deals)
- **Modest cut** — a real but small saving (2 deals)

Where the "usual" price is a three-month average instead of a list price, the
card says so. See NOTES.md for the full source list and verification results.

## The site

`app/` is plain static files with no build step and no network requests:

- `index.html` — page structure
- `style.css` — the whole look (warm paper, ink, amber)
- `deals.js` — the 40 checked deals
- `verdict.js` — discount maths and verdict labels (percentages are computed
  from each deal's two prices, never typed in)
- `filters.js` — search / filter / sort rules, plus shareable URL parameters
- `main.js` — rendering and control wiring

Search, category, store and minimum-discount filters, five sort orders, and a
"lowest-ever prices only" toggle all work, and the filters are reflected in
the URL (for example `?cat=TVs&sort=discount`), so a filtered view can be
shared or screenshotted.

Serve it locally with any static server, for example:

```sh
cd app && python3 -m http.server 8080
```

then open http://localhost:8080.

## Hand-in

`main.ts` (Node 22, standard library only) copies `app/` and `screenshots/`
into the output directory and writes `dossier.json` with `buildDossier` from
`vendor/makefun-frontend.ts` (the kit's copy, unchanged):

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`screenshots/` holds 4 real renders of this site (desktop top, desktop
TV-filtered, desktop search, phone size).
