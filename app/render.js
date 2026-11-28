// Rendering: turns deals into HTML and keeps the page's counts in step.
// Nothing here fetches anything — every string comes from deals.js.

import { discountPercent, money, moneySaved, VERDICT_LABELS } from "./filters.js";

function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone: "UTC",
    timeZoneName: "short",
  });
}

export function dealCard(deal) {
  const pct = discountPercent(deal);
  const saved = moneySaved(deal);
  const verdict = VERDICT_LABELS[deal.verdict] || deal.verdict;
  return `
<article class="deal" data-id="${escapeHtml(deal.id)}">
  <div class="deal-top">
    <span class="store">${escapeHtml(deal.store)}</span>
    <span class="category">${escapeHtml(deal.category)}</span>
    <span class="discount">−${pct}%</span>
  </div>
  <h3 class="deal-title">${escapeHtml(deal.title)}</h3>
  <p class="deal-price">
    <span class="sale">${money(deal.price)}</span>
    <span class="was">was ${money(deal.was)}</span>
    <span class="saved">save ${money(saved)}</span>
  </p>
  <p class="verdict verdict-${escapeHtml(deal.verdict)}" title="${escapeHtml(deal.evidence)}">${escapeHtml(verdict)}</p>
  <p class="evidence">${escapeHtml(deal.evidence)}</p>
  <p class="meta">Checked ${escapeHtml(checkedLabel(deal.checked))} · ${escapeHtml(deal.source)}</p>
  <a class="store-link" href="${escapeHtml(deal.url)}" target="_blank" rel="noopener">View at ${escapeHtml(deal.store)} →</a>
</article>`;
}

export function renderDeals(container, deals) {
  if (!deals.length) {
    container.innerHTML = `<p class="empty">No deals match those filters. Try clearing the search or lowering the minimum discount.</p>`;
    return;
  }
  container.innerHTML = deals.map(dealCard).join("");
}

// "31 deals · $6,214 total savings · 4 stores" style summary line.
export function renderSummary(element, shown, all) {
  const totalSaved = all.reduce((sum, d) => sum + moneySaved(d), 0);
  const best = Math.max(...all.map((d) => discountPercent(d)));
  const stores = new Set(all.map((d) => d.store)).size;
  element.textContent =
    `Showing ${shown.length} of ${all.length} deals · ` +
    `${money(totalSaved)} total savings across the board · ` +
    `biggest cut ${best}% · ${stores} stores`;
}
