// Filtering and sorting for the deal finder. Pure functions: given the deal
// list and a set of user choices, return the deals to show, in order.

export const VERDICT_LABELS = {
  "new-low": "New low",
  "strong": "Strong price",
  "small-cut": "Small cut",
  "inflated-list": "List price inflated",
};

export const VERDICT_RANK = {
  "new-low": 0,
  "strong": 1,
  "small-cut": 2,
  "inflated-list": 3,
};

// The discount percentage, computed from the two prices so it can never
// disagree with them. Rounded to the nearest whole percent.
export function discountPercent(deal) {
  if (!deal.was || deal.was <= deal.price) return 0;
  return Math.round(((deal.was - deal.price) / deal.was) * 100);
}

export function moneySaved(deal) {
  return Math.max(0, deal.was - deal.price);
}

export function money(value) {
  return "$" + value.toFixed(2).replace(/\.00$/, "");
}

// The distinct categories and stores in the data, in first-seen order.
export function listCategories(deals) {
  return [...new Set(deals.map((d) => d.category))];
}

export function listStores(deals) {
  return [...new Set(deals.map((d) => d.store))];
}

// Apply the user's search text, category, store and minimum-discount choices.
export function filterDeals(deals, { query, category, store, minDiscount }) {
  const q = (query || "").trim().toLowerCase();
  return deals.filter((deal) => {
    if (category && category !== "all" && deal.category !== category) return false;
    if (store && store !== "all" && deal.store !== store) return false;
    if (minDiscount && discountPercent(deal) < Number(minDiscount)) return false;
    if (q) {
      const haystack = [deal.title, deal.store, deal.category, deal.source]
        .join(" ")
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}

// Sort keys the page offers. "best" puts genuine bargains first: new lows,
// then the biggest discounts, then the most money saved.
export function sortDeals(deals, sortKey) {
  const list = [...deals];
  switch (sortKey) {
    case "discount":
      return list.sort((a, b) => discountPercent(b) - discountPercent(a) || moneySaved(b) - moneySaved(a));
    case "saving":
      return list.sort((a, b) => moneySaved(b) - moneySaved(a));
    case "price-low":
      return list.sort((a, b) => a.price - b.price);
    case "price-high":
      return list.sort((a, b) => b.price - a.price);
    case "best":
    default:
      return list.sort(
        (a, b) =>
          VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] ||
          discountPercent(b) - discountPercent(a) ||
          moneySaved(b) - moneySaved(a),
      );
  }
}
