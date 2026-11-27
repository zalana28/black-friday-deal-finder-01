// Verdict maths and labels. One job: turn a deal's two prices into the
// numbers and the honest verdict the cards show. Every percentage is
// computed from the deal's own price and was, never typed in by hand, so
// the discount on screen always matches the two prices beside it.

export function discountPct(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function saveAmount(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function money(n) {
  return "$" + n.toFixed(2).replace(/\.00$/, "");
}

export const VERDICTS = {
  low: {
    label: "REAL DEAL — lowest price ever",
    short: "Lowest ever",
    css: "verdict-low",
  },
  strong: {
    label: "REAL DEAL — strong cut",
    short: "Strong cut",
    css: "verdict-strong",
  },
  modest: {
    label: "MODEST CUT — real, but small",
    short: "Modest cut",
    css: "verdict-modest",
  },
};

export function verdictOf(deal) {
  return VERDICTS[deal.verdict] || VERDICTS.strong;
}

export function wasLabel(deal) {
  return deal.wasBasis === "3mo-avg"
    ? "3-month average price"
    : "usual list price";
}
