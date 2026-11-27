// Filtering and sorting. One job: take the full deal list plus the
// shopper's controls and return the deals to show, in order. Pure
// functions — no DOM here — so the same rules drive the page, the result
// count and the shareable URL.

import { discountPct } from "./verdict.js";

export function uniqueValues(list, key) {
  return [...new Set(list.map((d) => d[key]))].sort();
}

export function applyFilters(list, controls) {
  const q = (controls.q || "").trim().toLowerCase();
  let out = list.filter((d) => {
    if (controls.category && controls.category !== "all" && d.category !== controls.category) return false;
    if (controls.store && controls.store !== "all" && d.store !== controls.store) return false;
    if (controls.lowsOnly && d.verdict !== "low") return false;
    const pct = discountPct(d);
    if (controls.minDiscount && pct < Number(controls.minDiscount)) return false;
    if (q) {
      const hay = (d.title + " " + d.store + " " + d.category).toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });
  return sortDeals(out, controls.sort || "best");
}

export function sortDeals(list, sort) {
  const rows = [...list];
  const rank = { low: 0, strong: 1, modest: 2 };
  if (sort === "discount") {
    rows.sort((a, b) => discountPct(b) - discountPct(a) || b.was - b.price - (a.was - a.price));
  } else if (sort === "saving") {
    rows.sort((a, b) => b.was - b.price - (a.was - a.price));
  } else if (sort === "price-asc") {
    rows.sort((a, b) => a.price - b.price);
  } else if (sort === "price-desc") {
    rows.sort((a, b) => b.price - a.price);
  } else {
    // "best": true lows first, then biggest discount, then biggest saving.
    rows.sort(
      (a, b) =>
        rank[a.verdict] - rank[b.verdict] ||
        discountPct(b) - discountPct(a) ||
        (b.was - b.price) - (a.was - a.price),
    );
  }
  return rows;
}

export function readControlsFromUrl() {
  const p = new URLSearchParams(window.location.search);
  return {
    q: p.get("q") || "",
    category: p.get("cat") || "all",
    store: p.get("store") || "all",
    minDiscount: p.get("min") || "",
    sort: p.get("sort") || "best",
    lowsOnly: p.get("lows") === "1",
  };
}

export function controlsToQuery(controls) {
  const p = new URLSearchParams();
  if (controls.q) p.set("q", controls.q);
  if (controls.category && controls.category !== "all") p.set("cat", controls.category);
  if (controls.store && controls.store !== "all") p.set("store", controls.store);
  if (controls.minDiscount) p.set("min", controls.minDiscount);
  if (controls.sort && controls.sort !== "best") p.set("sort", controls.sort);
  if (controls.lowsOnly) p.set("lows", "1");
  const s = p.toString();
  return s ? "?" + s : "";
}
