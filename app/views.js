// HTML for each page, built from the deal data. Every value is escaped
// before it goes into the page. Prices are shown with the usual price beside
// them; where the usual price is a store's comparable value, the card says
// "Comparable value" so nobody mistakes it for a street price.

import { CHECKED_LABEL } from './data.js';

const escape = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const usd = (n) => `$${Number(n).toLocaleString('en-US', { minimumFractionDigits: Number(n) % 1 ? 2 : 0, maximumFractionDigits: 2 })}`;
const pct = (d) => Math.round((1 - d.price / d.was) * 100);
const saved = (d) => d.was - d.price;
const signalRank = { "NEW LOW": 0, STRONG: 1, ROUTINE: 2 };
const signalClass = (s) => (s === "NEW LOW" ? "sig-new" : s === "STRONG" ? "sig-strong" : "sig-routine");

export function sortDeals(deals, mode) {
  const list = [...deals];
  if (mode === "discount") list.sort((a, b) => pct(b) - pct(a) || signalRank[a.signal] - signalRank[b.signal]);
  else if (mode === "price") list.sort((a, b) => a.price - b.price);
  else if (mode === "saving") list.sort((a, b) => saved(b) - saved(a));
  else list.sort((a, b) => signalRank[a.signal] - signalRank[b.signal] || pct(b) - pct(a));
  return list;
}

export function filterDeals(deals, f) {
  const q = (f.q || "").trim().toLowerCase();
  return deals.filter((d) => {
    if (q && !`${d.title} ${d.store} ${d.category}`.toLowerCase().includes(q)) return false;
    if (f.cat && f.cat !== "All" && d.category !== f.cat) return false;
    if (f.store && f.store !== "All" && d.store !== f.store) return false;
    if (f.signal && f.signal !== "All" && d.signal !== f.signal) return false;
    if (f.min && pct(d) < Number(f.min)) return false;
    return true;
  });
}

function card(d) {
  const wasLabel = d.wasKind === "comp" ? "Comparable value" : "Usually";
  return `<article class="card">
  <div class="card-top"><span class="sig ${signalClass(d.signal)}">${escape(d.signal)}</span><span class="off">−${pct(d)}%</span></div>
  <h3><a href="#/deal/${encodeURIComponent(d.id)}">${escape(d.title)}</a></h3>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="price"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s></p>
  <p class="was-label">${wasLabel} ${usd(d.was)} · save ${usd(saved(d))}</p>
  <p class="evidence">${escape(d.evidence)}</p>
  <p class="checked">Checked ${escape(CHECKED_LABEL)}</p>
  <p class="go"><a href="${escape(d.url)}" target="_blank" rel="noopener">View deal at ${escape(d.store)} →</a></p>
</article>`;
}

export function rows(deals) {
  if (deals.length === 0) return '<p class="empty">No deal matches those filters. Loosen one and try again.</p>';
  return `<div class="grid">${deals.map(card).join("")}</div>`;
}

export function listPage(deals, counts) {
  return `<section class="hero">
  <p class="kicker">Black Friday · Cyber Monday 2026</p>
  <h1>The deals worth your money</h1>
  <p class="lede">${deals.length} verified deals from Amazon, Best Buy, Target, Walmart and B&amp;H Photo. Every price was checked on ${escape(CHECKED_LABEL)}, and every card says how good the cut really is — new low, strong, or routine.</p>
  <dl class="stats">
    <div><dt>Biggest cut</dt><dd>−68%</dd></div>
    <div><dt>New lows</dt><dd>${counts.newLow}</dd></div>
    <div><dt>Biggest saving</dt><dd>$1,700</dd></div>
    <div><dt>Stores compared</dt><dd>5</dd></div>
  </dl>
</section>
<section class="controls" aria-label="Search and filters">
  <label>Search <input type="search" id="q" placeholder="TV, AirPods, Dyson…" autocomplete="off"></label>
  <label>Category <select id="cat"><option>All</option>${["TV", "Laptop", "Audio", "Gaming", "Phone", "Smart home", "Home"].map((c) => `<option>${c}</option>`).join("")}</select></label>
  <label>Store <select id="store"><option>All</option>${["Amazon", "Best Buy", "Target", "Walmart", "B&H Photo"].map((s) => `<option>${s}</option>`).join("")}</select></label>
  <label>Min. discount <select id="min"><option value="0">Any</option><option value="40">40%+</option><option value="50">50%+</option><option value="60">60%+</option></select></label>
  <label>Signal <select id="signal"><option>All</option><option>NEW LOW</option><option>STRONG</option><option>ROUTINE</option></select></label>
  <label>Sort by <select id="sort"><option value="best">Best first</option><option value="discount">Biggest discount</option><option value="price">Lowest price</option><option value="saving">Biggest $ saving</option></select></label>
</section>
<p class="count" id="count"></p>
<section id="results">${rows(deals)}</section>
<p class="compare-link"><a href="#/compare">Compare the same product across stores →</a></p>`;
}

export function dealPage(d) {
  const wasLabel = d.wasKind === "comp" ? "Comparable value" : "Usual price";
  const altRows = d.alt.length
    ? `<h2>Same product, other stores</h2><table class="compare"><thead><tr><th>Store</th><th>Price</th></tr></thead><tbody>
      <tr class="here"><td>${escape(d.store)} (this deal)</td><td>${usd(d.price)}</td></tr>
      ${d.alt.map((a) => `<tr><td>${escape(a.store)}</td><td>${usd(a.price)}</td></tr>`).join("")}
      </tbody></table>`
    : "";
  return `<p><a href="#/">&larr; All deals</a></p>
<article class="detail">
  <p><span class="sig ${signalClass(d.signal)}">${escape(d.signal)}</span> <span class="off">−${pct(d)}%</span></p>
  <h1>${escape(d.title)}</h1>
  <p class="meta">${escape(d.store)} · ${escape(d.category)}</p>
  <p class="price big"><span class="now">${usd(d.price)}</span> <s>${usd(d.was)}</s></p>
  <p class="was-label">${wasLabel} ${usd(d.was)} · you save ${usd(saved(d))}</p>
  <dl class="facts">
    <dt>Why it is rated ${escape(d.signal)}</dt><dd>${escape(d.evidence)}</dd>
    <dt>Price checked</dt><dd>${escape(CHECKED_LABEL)}</dd>
    <dt>Read in</dt><dd>${escape(d.source)}</dd>
  </dl>
  <p class="go"><a href="${escape(d.url)}" target="_blank" rel="noopener">View deal at ${escape(d.store)} →</a></p>
  ${altRows}
</article>`;
}

export function comparePage(comparisons) {
  const blocks = comparisons
    .map(
      (c) => `<section class="cmp"><h2><a href="#/deal/${encodeURIComponent(c.id)}">${escape(c.title)}</a></h2>
<table class="compare"><thead><tr><th>Store</th><th>Price</th><th></th></tr></thead><tbody>
${c.rows
  .map((r, i) => {
    const best = Math.min(...c.rows.map((x) => x.price));
    const tag = r.price === best ? '<td class="best">Lowest</td>' : "<td></td>";
    return `<tr${i === 0 ? ' class="here"' : ""}><td>${escape(r.store)}</td><td>${usd(r.price)}</td>${tag}</tr>`;
  })
  .join("")}
</tbody></table></section>`,
    )
    .join("");
  return `<p><a href="#/">&larr; All deals</a></p>
<h1>Same product, every store</h1>
<p class="lede">Eleven products where the price differs by store. The lowest price in each table is marked — it is not always the store the deal was found at.</p>
${blocks}`;
}

export function missing() {
  return `<h1>Not found</h1><p>There is no deal at this address. <a href="#/">See all deals</a>.</p>`;
}
