// Rendering: turns deal objects into HTML. No data is fetched here —
// everything on screen comes from data.js, so the site works offline.

import { discountOf, savedOf } from "./filters.js";

const VERDICT_LABEL = {
  "new-low": "NEW LOW",
  strong: "STRONG PRICE",
  routine: "ROUTINE SALE",
};

export function money(n, perMonth = false) {
  const s = "$" + n.toFixed(2).replace(/\.00$/, "");
  return perMonth ? s + "/mo" : s;
}

export function checkedLabel(iso) {
  const d = new Date(iso);
  return d.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: "UTC",
    timeZoneName: "short",
  });
}

export function cardHTML(d) {
  const pct = discountOf(d);
  const saved = savedOf(d);
  return `
  <article class="card" data-id="${d.id}">
    <div class="card-top">
      <span class="store">${d.store}</span>
      <span class="verdict verdict-${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>
    </div>
    <h3><a href="#/deal/${d.id}">${d.title}</a></h3>
    <p class="category">${d.category}</p>
    <p class="prices">
      <span class="price">${money(d.price, d.perMonth)}</span>
      <span class="was">${money(d.was, d.perMonth)}</span>
      <span class="pct">−${pct}%</span>
    </p>
    <p class="saved">You save ${money(saved, d.perMonth)}</p>
    <p class="note">${d.note}</p>
    <p class="checked">Checked ${checkedLabel(d.checked)} · ${d.source}</p>
    <p class="actions">
      <a class="btn" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
      <a class="btn btn-ghost" href="#/deal/${d.id}">Details</a>
    </p>
  </article>`;
}

export function detailHTML(d, others) {
  const pct = discountOf(d);
  const saved = savedOf(d);
  const siblings = others.filter((o) => o.id !== d.id && o.title === d.title);
  const siblingRows = siblings
    .map(
      (s) =>
        `<tr><td>${s.store}</td><td>${money(s.price, s.perMonth)}</td><td>${money(s.was, s.perMonth)}</td><td>−${discountOf(s)}%</td><td><a href="${s.url}" target="_blank" rel="noopener">View ↗</a></td></tr>`,
    )
    .join("");
  return `
  <a class="back" href="#/">← All deals</a>
  <article class="detail">
    <div class="card-top">
      <span class="store">${d.store}</span>
      <span class="verdict verdict-${d.verdict}">${VERDICT_LABEL[d.verdict]}</span>
    </div>
    <h2>${d.title}</h2>
    <p class="category">${d.category}</p>
    <p class="prices big">
      <span class="price">${money(d.price, d.perMonth)}</span>
      <span class="was">${money(d.was, d.perMonth)}</span>
      <span class="pct">−${pct}%</span>
    </p>
    <p class="saved">You save ${money(saved, d.perMonth)}${d.perMonth ? " every month" : ""}.</p>
    <p class="note">${d.note}</p>
    <p class="checked">Price checked ${checkedLabel(d.checked)}.<br>Source: ${d.source}.</p>
    <p class="actions">
      <a class="btn" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} ↗</a>
    </p>
    ${
      siblingRows
        ? `<h3>Same product at another store</h3>
    <table class="compare">
      <thead><tr><th>Store</th><th>Sale</th><th>Usual</th><th>Off</th><th></th></tr></thead>
      <tbody>
        <tr><td>${d.store}</td><td>${money(d.price, d.perMonth)}</td><td>${money(d.was, d.perMonth)}</td><td>−${pct}%</td><td><a href="${d.url}" target="_blank" rel="noopener">View ↗</a></td></tr>
        ${siblingRows}
      </tbody>
    </table>`
        : ""
    }
  </article>`;
}

export function topPicksHTML(deals) {
  const picks = [...deals].sort((a, b) => savedOf(b) - savedOf(a)).slice(0, 6);
  return `
  <section class="top-picks">
    <h2>Top picks — biggest dollars saved</h2>
    <ol>
      ${picks
        .map(
          (d, i) =>
            `<li><a href="#/deal/${d.id}">${d.title}</a> — <strong>${money(d.price, d.perMonth)}</strong> (was ${money(d.was, d.perMonth)}, save ${money(savedOf(d), d.perMonth)}) · ${d.store}</li>`,
        )
        .join("")}
    </ol>
  </section>`;
}
