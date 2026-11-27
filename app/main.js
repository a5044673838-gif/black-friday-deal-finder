// Bargain Beacon — a Black Friday deal finder that runs entirely from its
// own files. Search, category, store and discount filters plus sorting all
// work in the browser; nothing is fetched from the network.

import { deals, CHECKED_NOTE } from "./data.js";
import { filterDeals, sortDeals, sameProductPairs } from "./filters.js";
import { cardHTML, detailHTML, topPicksHTML } from "./views.js";

const $ = (sel) => document.querySelector(sel);

const state = {
  query: "",
  category: "All",
  store: "All",
  minDiscount: 0,
  sort: "discount",
};

const CATEGORIES = ["All", ...new Set(deals.map((d) => d.category))];
const STORES = ["All", ...new Set(deals.map((d) => d.store))];

function buildControls() {
  $("#category-chips").innerHTML = CATEGORIES.map(
    (c) => `<button type="button" data-cat="${c}" class="${c === state.category ? "active" : ""}">${c}</button>`,
  ).join("");
  $("#store-select").innerHTML = STORES.map(
    (s) => `<option value="${s}" ${s === state.store ? "selected" : ""}>${s === "All" ? "All stores" : s}</option>`,
  ).join("");
}

function renderList() {
  const filtered = sortDeals(
    filterDeals(deals, state),
    state.sort,
  );
  $("#deal-count").textContent = `${filtered.length} of ${deals.length} deals`;
  $("#deals").innerHTML = filtered.length
    ? filtered.map(cardHTML).join("")
    : `<p class="empty">No deals match that search. Try clearing a filter.</p>`;
  $("#top-picks").innerHTML = topPicksHTML(deals);
}

function renderRoute() {
  const hash = location.hash || "#/";
  const match = hash.match(/^#\/deal\/([\w-]+)$/);
  if (match) {
    const deal = deals.find((d) => d.id === match[1]);
    if (deal) {
      $("#list-view").hidden = true;
      $("#detail-view").hidden = false;
      $("#detail-view").innerHTML = detailHTML(deal, deals);
      window.scrollTo(0, 0);
      return;
    }
  }
  $("#detail-view").hidden = true;
  $("#list-view").hidden = false;
  renderList();
}

function bindControls() {
  $("#search").addEventListener("input", (e) => {
    state.query = e.target.value;
    renderList();
  });
  $("#category-chips").addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-cat]");
    if (!btn) return;
    state.category = btn.dataset.cat;
    document.querySelectorAll("#category-chips button").forEach((b) =>
      b.classList.toggle("active", b === btn),
    );
    renderList();
  });
  $("#store-select").addEventListener("change", (e) => {
    state.store = e.target.value;
    renderList();
  });
  $("#discount-select").addEventListener("change", (e) => {
    state.minDiscount = Number(e.target.value);
    renderList();
  });
  $("#sort-select").addEventListener("change", (e) => {
    state.sort = e.target.value;
    renderList();
  });
}

function renderComparisonStrip() {
  const pairs = sameProductPairs(deals);
  if (!pairs.length) return;
  const [a, b] = pairs[0];
  $("#compare-strip").innerHTML = `
    <section class="compare-strip">
      <h2>Same product, two stores</h2>
      <p><strong>${a.title}</strong> — ${a.store} ${a.price.toFixed(2).replace(/\.00$/, "")} vs ${b.store} ${b.price.toFixed(2).replace(/\.00$/, "")}.
      Four cents apart: pick whichever store ships faster to you.</p>
      <p><a href="#/deal/${a.id}">See ${a.store}'s listing →</a> · <a href="#/deal/${b.id}">See ${b.store}'s listing →</a></p>
    </section>`;
}

buildControls();
bindControls();
renderComparisonStrip();
$("#checked-note").textContent = CHECKED_NOTE;
window.addEventListener("hashchange", renderRoute);
renderRoute();
