// Rendering and wiring. One job: build the deal cards, fill the filter
// controls, keep the stats bar honest, and re-render whenever the shopper
// changes a control. All data comes from deals.js; all maths from
// verdict.js; all filtering from filters.js.

import { deals, CHECKED_LABEL } from "./deals.js";
import { discountPct, saveAmount, money, verdictOf, wasLabel } from "./verdict.js";
import {
  uniqueValues,
  applyFilters,
  readControlsFromUrl,
  controlsToQuery,
} from "./filters.js";

const $ = (sel) => document.querySelector(sel);

function esc(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function cardHtml(deal) {
  const v = verdictOf(deal);
  const pct = discountPct(deal);
  const note = deal.note ? `<p class="note">${esc(deal.note)}</p>` : "";
  return `
  <article class="card" data-id="${esc(deal.id)}">
    <div class="card-top">
      <span class="store">${esc(deal.store)}</span>
      <span class="cat">${esc(deal.category)}</span>
      <span class="off">−${pct}%</span>
    </div>
    <h3>${esc(deal.title)}</h3>
    <p class="prices">
      <span class="now">${money(deal.price)}</span>
      <span class="was"><s>${money(deal.was)}</s> ${esc(wasLabel(deal))}</span>
      <span class="save">Save ${money(saveAmount(deal))}</span>
    </p>
    <p class="verdict ${v.css}">${esc(v.label)}</p>
    <p class="evidence">${esc(deal.evidence)}</p>
    ${note}
    <p class="meta">Checked ${esc(CHECKED_LABEL)} · Source: ${esc(deal.source)}</p>
    <a class="buy" href="${esc(deal.url)}" target="_blank" rel="noopener">View at ${esc(deal.store)} →</a>
  </article>`;
}

function fillSelect(el, values, allLabel) {
  el.innerHTML =
    `<option value="all">${esc(allLabel)}</option>` +
    values.map((v) => `<option value="${esc(v)}">${esc(v)}</option>`).join("");
}

function statsHtml(list) {
  const total = list.length;
  const lows = list.filter((d) => d.verdict === "low").length;
  const avg =
    total === 0 ? 0 : Math.round(list.reduce((s, d) => s + discountPct(d), 0) / total);
  const saved = list.reduce((s, d) => s + saveAmount(d), 0);
  const stores = uniqueValues(list, "store").length;
  return `
    <div class="stat"><b>${total}</b><span>deals checked</span></div>
    <div class="stat"><b>${lows}</b><span>lowest price ever</span></div>
    <div class="stat"><b>${avg}%</b><span>average discount</span></div>
    <div class="stat"><b>${money(saved)}</b><span>total you could save</span></div>
    <div class="stat"><b>${stores}</b><span>stores covered</span></div>`;
}

function render(controls) {
  const shown = applyFilters(deals, controls);
  $("#deals").innerHTML =
    shown.map(cardHtml).join("") ||
    `<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>`;
  $("#count").textContent =
    shown.length === deals.length
      ? `Showing all ${shown.length} deals`
      : `Showing ${shown.length} of ${deals.length} deals`;
  const url = controlsToQuery(controls);
  history.replaceState(null, "", url || window.location.pathname);
}

function init() {
  const controls = readControlsFromUrl();
  fillSelect($("#category"), uniqueValues(deals, "category"), "All categories");
  fillSelect($("#store"), uniqueValues(deals, "store"), "All stores");
  $("#stats").innerHTML = statsHtml(deals);
  $("#checked-line").textContent =
    `All ${deals.length} prices read on ${CHECKED_LABEL} from the source named on each card. Prices move fast — check the store page before you buy.`;

  const q = $("#q");
  const category = $("#category");
  const store = $("#store");
  const minDiscount = $("#min-discount");
  const sort = $("#sort");
  const lowsOnly = $("#lows-only");

  q.value = controls.q;
  category.value = controls.category;
  store.value = controls.store;
  minDiscount.value = controls.minDiscount;
  sort.value = controls.sort;
  lowsOnly.checked = controls.lowsOnly;

  const onChange = () => {
    controls.q = q.value;
    controls.category = category.value;
    controls.store = store.value;
    controls.minDiscount = minDiscount.value;
    controls.sort = sort.value;
    controls.lowsOnly = lowsOnly.checked;
    render(controls);
  };
  [q, category, store, minDiscount, sort, lowsOnly].forEach((el) =>
    el.addEventListener(el === q ? "input" : "change", onChange),
  );
  $("#clear").addEventListener("click", () => {
    q.value = "";
    category.value = "all";
    store.value = "all";
    minDiscount.value = "";
    sort.value = "best";
    lowsOnly.checked = false;
    onChange();
  });

  render(controls);
  window.__ready = true;
}

document.addEventListener("DOMContentLoaded", init);
