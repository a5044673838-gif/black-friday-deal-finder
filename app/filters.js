// Pure deal filtering and sorting: no DOM here, so the rules are testable
// on their own. `query` matches title, store or category (case-insensitive).

export function discountOf(deal) {
  return Math.round((1 - deal.price / deal.was) * 100);
}

export function savedOf(deal) {
  return Math.round((deal.was - deal.price) * 100) / 100;
}

export function filterDeals(deals, { query = "", category = "All", store = "All", minDiscount = 0 } = {}) {
  const q = query.trim().toLowerCase();
  return deals.filter((d) => {
    if (category !== "All" && d.category !== category) return false;
    if (store !== "All" && d.store !== store) return false;
    if (discountOf(d) < minDiscount) return false;
    if (q && !(d.title + " " + d.store + " " + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortDeals(deals, sort = "discount") {
  const copy = [...deals];
  if (sort === "discount") return copy.sort((a, b) => discountOf(b) - discountOf(a) || savedOf(b) - savedOf(a));
  if (sort === "saved") return copy.sort((a, b) => savedOf(b) - savedOf(a) || discountOf(b) - discountOf(a));
  if (sort === "price-low") return copy.sort((a, b) => a.price - b.price);
  if (sort === "price-high") return copy.sort((a, b) => b.price - a.price);
  if (sort === "verdict") {
    const rank = { "new-low": 0, strong: 1, routine: 2 };
    return copy.sort((a, b) => rank[a.verdict] - rank[b.verdict] || discountOf(b) - discountOf(a));
  }
  return copy;
}

// The same product at two stores, for the cross-store comparison strip.
export function sameProductPairs(deals) {
  const byTitle = new Map();
  for (const d of deals) {
    const key = d.title.toLowerCase();
    if (!byTitle.has(key)) byTitle.set(key, []);
    byTitle.get(key).push(d);
  }
  return [...byTitle.values()].filter((group) => group.length > 1);
}
