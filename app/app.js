// App wiring: reads the controls, applies the filters, renders the list.
// The page starts on "Best deals first" with every deal shown.

import { deals, CHECKED_LABEL } from "./deals.js";
import { filterDeals, sortDeals, listCategories, listStores } from "./filters.js";
import { renderDeals, renderSummary } from "./render.js";

const grid = document.getElementById("deal-grid");
const summary = document.getElementById("summary");
const searchBox = document.getElementById("search");
const categoryRow = document.getElementById("category-chips");
const storeSelect = document.getElementById("store-filter");
const discountSelect = document.getElementById("discount-filter");
const sortSelect = document.getElementById("sort");
const clearButton = document.getElementById("clear-filters");
const checkedNote = document.getElementById("checked-note");

let activeCategory = "all";

function chip(label, value) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "chip" + (value === activeCategory ? " active" : "");
  button.textContent = label;
  button.setAttribute("aria-pressed", value === activeCategory ? "true" : "false");
  button.addEventListener("click", () => {
    activeCategory = value;
    [...categoryRow.children].forEach((child) => {
      child.classList.toggle("active", child === button);
      child.setAttribute("aria-pressed", child === button ? "true" : "false");
    });
    refresh();
  });
  return button;
}

function buildControls() {
  categoryRow.appendChild(chip("All categories", "all"));
  for (const category of listCategories(deals)) {
    categoryRow.appendChild(chip(category, category));
  }
  for (const store of listStores(deals)) {
    const option = document.createElement("option");
    option.value = store;
    option.textContent = store;
    storeSelect.appendChild(option);
  }
  checkedNote.textContent = `All ${deals.length} prices checked ${CHECKED_LABEL} and read at the store or in a deals source naming the store.`;
}

function refresh() {
  const filtered = filterDeals(deals, {
    query: searchBox.value,
    category: activeCategory,
    store: storeSelect.value,
    minDiscount: discountSelect.value,
  });
  const sorted = sortDeals(filtered, sortSelect.value);
  renderDeals(grid, sorted);
  renderSummary(summary, sorted, deals);
}

function resetFilters() {
  searchBox.value = "";
  activeCategory = "all";
  storeSelect.value = "all";
  discountSelect.value = "";
  sortSelect.value = "best";
  [...categoryRow.children].forEach((child, index) => {
    const isFirst = index === 0;
    child.classList.toggle("active", isFirst);
    child.setAttribute("aria-pressed", isFirst ? "true" : "false");
  });
  refresh();
}

searchBox.addEventListener("input", refresh);
storeSelect.addEventListener("change", refresh);
discountSelect.addEventListener("change", refresh);
sortSelect.addEventListener("change", refresh);
clearButton.addEventListener("click", resetFilters);

buildControls();
refresh();
