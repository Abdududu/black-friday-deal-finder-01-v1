// A deal board: the list with live search, filters and sorting, a page for
// each deal, and a cross-store comparison page, on hash routes. The deals
// live in data.js, so the site needs no network to show them; each deal
// links out to its store.
//
//   #/              the board, with search + filters + sorting
//   #/deal/<id>     one deal, with its evidence and other stores
//   #/compare       the same product at every store
//
// window.__shotReady is false while a page renders and true once it is on
// screen, so a screenshot script knows when to capture.

import { deals, COMPARISONS } from './data.js';
import { listPage, dealPage, comparePage, missing, rows, filterDeals, sortDeals } from './views.js';

const app = document.getElementById('app');

function readFilters() {
  const get = (id) => {
    const el = document.getElementById(id);
    return el ? el.value : '';
  };
  return {
    q: get('q'),
    cat: get('cat'),
    store: get('store'),
    signal: get('signal'),
    min: get('min'),
    sort: get('sort') || 'best',
  };
}

function applyFilters() {
  const f = readFilters();
  const shown = sortDeals(filterDeals(deals, f), f.sort);
  const results = document.getElementById('results');
  const count = document.getElementById('count');
  if (results) results.innerHTML = rows(shown);
  if (count) count.textContent = `Showing ${shown.length} of ${deals.length} deals`;
}

function render() {
  window.__shotReady = false;
  const hash = location.hash;
  const dealMatch = hash.match(/^#\/deal\/([^/?]+)/);
  if (dealMatch) {
    const found = deals.find((d) => d.id === decodeURIComponent(dealMatch[1]));
    document.title = `${found ? found.title : 'Not found'} | Black Friday Deal Board`;
    app.innerHTML = found ? dealPage(found) : missing();
  } else if (hash === '#/compare') {
    document.title = 'Compare across stores | Black Friday Deal Board';
    app.innerHTML = comparePage(COMPARISONS);
  } else {
    document.title = 'Black Friday Deal Board';
    const newLow = deals.filter((d) => d.signal === 'NEW LOW').length;
    app.innerHTML = listPage(sortDeals(deals, 'best'), { newLow });
    for (const id of ['q', 'cat', 'store', 'signal', 'min', 'sort']) {
      const el = document.getElementById(id);
      if (el) el.addEventListener('input', applyFilters);
    }
    applyFilters();
  }
  window.scrollTo(0, 0);
  window.__shotReady = true;
}

window.addEventListener('hashchange', render);
render();
