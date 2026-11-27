// DealHound's finder logic: search, filters, sorting, list and detail views.
//
// Runs entirely from the files in app/: no network request is made. State
// lives in the URL hash so a view can be linked and screenshotted:
//   #/                         all deals, default sort
//   #/category/TVs            filtered by category
//   #/deal/<id>               one deal, large, with its evidence
// Query-style state (search text, store, min discount, sort) is kept in
// form controls and applied live; the hash only carries category and deal.

import { DEALS, VERDICTS, discountPct, savedUsd, money } from './deals.js';

const CATEGORIES = ['All', ...new Set(DEALS.map((d) => d.category))];
const STORES = ['All stores', ...new Set(DEALS.map((d) => d.store))];

const listEl = document.getElementById('deal-list');
const countEl = document.getElementById('result-count');
const detailEl = document.getElementById('deal-detail');
const searchEl = document.getElementById('search');
const storeEl = document.getElementById('store-filter');
const discountEl = document.getElementById('discount-filter');
const sortEl = document.getElementById('sort');
const catEl = document.getElementById('category-pills');

let activeCategory = 'All';

function verdictChip(d) {
  const v = VERDICTS[d.verdict];
  return `<span class="verdict verdict-${d.verdict}" title="${v.hint}">${v.label}</span>`;
}

function initials(name) {
  const words = name.replace(/[^A-Za-z0-9 ]/g, '').split(' ').filter(Boolean);
  return (words[0][0] + (words[1] ? words[1][0] : '')).toUpperCase();
}

function cardHtml(d) {
  const pct = discountPct(d);
  return `<article class="card" data-id="${d.id}">
    <div class="thumb" aria-hidden="true">${initials(d.name)}</div>
    <div class="card-body">
      <h3><a href="#/deal/${d.id}">${d.name}</a></h3>
      <p class="meta"><span class="store">${d.store}</span> · <span class="cat">${d.category}</span></p>
      <p class="prices"><span class="sale">${money(d.sale)}</span>
        <span class="usual">${money(d.usual)}</span>
        <span class="pct">−${pct}%</span></p>
      <p class="saved">You save ${money(savedUsd(d))}</p>
      <p>${verdictChip(d)}</p>
      <p class="checked">Checked ${d.checked} · ${d.source}</p>
      <p><a class="buy" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} ↗</a></p>
    </div>
  </article>`;
}

function sortDeals(list, mode) {
  const out = [...list];
  if (mode === 'discount') out.sort((a, b) => discountPct(b) - discountPct(a));
  else if (mode === 'saving') out.sort((a, b) => savedUsd(b) - savedUsd(a));
  else if (mode === 'price-asc') out.sort((a, b) => a.sale - b.sale);
  else if (mode === 'price-desc') out.sort((a, b) => b.sale - a.sale);
  return out;
}

function currentList() {
  const q = searchEl.value.trim().toLowerCase();
  const store = storeEl.value;
  const minPct = Number(discountEl.value);
  let list = DEALS.filter((d) => {
    if (activeCategory !== 'All' && d.category !== activeCategory) return false;
    if (store !== 'All stores' && d.store !== store) return false;
    if (discountPct(d) < minPct) return false;
    if (q && !(d.name + ' ' + d.category + ' ' + d.store).toLowerCase().includes(q)) return false;
    return true;
  });
  return sortDeals(list, sortEl.value);
}

function renderList() {
  const list = currentList();
  detailEl.hidden = true;
  listEl.hidden = false;
  listEl.innerHTML = list.length
    ? list.map(cardHtml).join('')
    : '<p class="empty">No deals match those filters. Clear the search or lower the minimum discount.</p>';
  countEl.textContent = list.length === DEALS.length
    ? `${DEALS.length} deals · all checked today`
    : `${list.length} of ${DEALS.length} deals`;
  document.querySelectorAll('.pill').forEach((p) =>
    p.classList.toggle('active', p.dataset.cat === activeCategory));
}

function sameProduct(d) {
  return DEALS.filter((x) => x.id !== d.id && x.name === d.name);
}

function renderDetail(id) {
  const d = DEALS.find((x) => x.id === id);
  if (!d) { location.hash = '#/'; return; }
  const pct = discountPct(d);
  const v = VERDICTS[d.verdict];
  const others = sameProduct(d);
  listEl.hidden = true;
  detailEl.hidden = false;
  detailEl.innerHTML = `<p><a href="#/" class="back">← All deals</a></p>
    <article class="detail">
      <div class="thumb big" aria-hidden="true">${initials(d.name)}</div>
      <h2>${d.name}</h2>
      <p class="meta"><span class="store">${d.store}</span> · <span class="cat">${d.category}</span></p>
      <p class="prices big"><span class="sale">${money(d.sale)}</span>
        <span class="usual">${money(d.usual)}</span>
        <span class="pct">−${pct}%</span></p>
      <p class="saved">You save ${money(savedUsd(d))} off the usual price.</p>
      <p>${verdictChip(d)} <span class="hint">${v.hint}</span></p>
      <p class="note">${d.note}</p>
      <p class="checked">Price checked ${d.checked}.<br>Source: ${d.source}.</p>
      ${others.length ? `<p class="also">Also at ${others.map((o) => `${o.store} for ${money(o.sale)}`).join(' and ')} — the same ${money(d.sale)}.</p>` : ''}
      <p><a class="buy big" href="${d.url}" target="_blank" rel="noopener">View at ${d.store} ↗</a></p>
      <p class="fine">Prices move fast on Black Friday. Confirm the price in your cart before you pay.</p>
    </article>`;
  countEl.textContent = `${d.store} · ${d.category}`;
  window.scrollTo(0, 0);
}

function renderPills() {
  catEl.innerHTML = CATEGORIES.map((c) =>
    `<button class="pill${c === activeCategory ? ' active' : ''}" data-cat="${c}">${c}</button>`).join('');
  catEl.querySelectorAll('.pill').forEach((p) =>
    p.addEventListener('click', () => {
      activeCategory = p.dataset.cat;
      location.hash = activeCategory === 'All' ? '#/' : '#/category/' + encodeURIComponent(activeCategory);
      renderList();
    }));
}

function route() {
  const hash = location.hash || '#/';
  if (hash.startsWith('#/deal/')) { renderDetail(decodeURIComponent(hash.slice(7))); return; }
  if (hash.startsWith('#/category/')) { activeCategory = decodeURIComponent(hash.slice(11)); }
  else { activeCategory = 'All'; }
  renderList();
}

function fillStores() {
  storeEl.innerHTML = STORES.map((s) => `<option>${s}</option>`).join('');
}

// Read an initial filter from the query string (used for screenshots):
// e.g. ?category=TVs&sort=discount — sets the controls before first render.
function applyQuery() {
  const q = new URLSearchParams(location.search);
  const cat = q.get('category');
  if (cat && CATEGORIES.includes(cat)) activeCategory = cat;
  if (q.get('store') && STORES.includes(q.get('store'))) storeEl.value = q.get('store');
  if (q.get('min')) discountEl.value = q.get('min');
  if (q.get('sort') && [...sortEl.options].some((o) => o.value === q.get('sort'))) sortEl.value = q.get('sort');
  if (q.get('q')) searchEl.value = q.get('q');
}

fillStores();
renderPills();
applyQuery();
[searchEl, storeEl, discountEl, sortEl].forEach((el) => el.addEventListener('input', renderList));
window.addEventListener('hashchange', route);
route();
