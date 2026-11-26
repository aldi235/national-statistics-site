// DataNusa router and controls — hash routing, one page per section.
// State kept here is per-section UI state (selected year, chart mode, tab,
// island filter) and re-renders the current view when a control changes.

import {
  overviewView, populationView, economyView, employmentView, tradeView,
  pricesView, healthView, educationView, regionsView, sourcesView, notFoundView,
} from './views.js';

const ROUTES = {
  '': overviewView,
  'population': populationView,
  'economy': economyView,
  'employment': employmentView,
  'trade': tradeView,
  'prices': pricesView,
  'health': healthView,
  'education': educationView,
  'regions': regionsView,
  'sources': sourcesView,
};

const NAV = [
  ['#/', 'Overview'],
  ['#/population', 'Population'],
  ['#/economy', 'Economy'],
  ['#/employment', 'Employment'],
  ['#/trade', 'Trade'],
  ['#/prices', 'Prices'],
  ['#/health', 'Health'],
  ['#/education', 'Education'],
  ['#/regions', 'Regions'],
  ['#/sources', 'Sources'],
];

// Per-section UI state, so controls survive a re-render of their own page.
const state = {
  year: 2024,
  chartMode: 'line',
  tradeTab: 'partners',
  regionGroup: 'All islands',
};

const app = document.getElementById('app');
const navEl = document.getElementById('main-nav');

function currentRoute() {
  const hash = window.location.hash || '#/';
  return hash.replace(/^#\/?/, '').split('?')[0];
}

function renderNav(route) {
  navEl.innerHTML = NAV.map(([href, label]) => {
    const key = href.replace('#/', '');
    const active = (route === key) || (route === '' && key === '');
    return '<a href="' + href + '"' + (active ? ' class="active" aria-current="page"' : '') + '>' + label + '</a>';
  }).join('');
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route];
  renderNav(route);
  if (view) {
    app.innerHTML = view(state);
  } else {
    app.innerHTML = notFoundView(route);
  }
  window.scrollTo(0, 0);
}

// Controls live inside the rendered view; one delegated listener handles
// them all, then re-renders the current page with the new state.
app.addEventListener('click', (event) => {
  const target = event.target.closest('[data-year],[data-mode],[data-tab],[data-group]');
  if (!target) return;
  if (target.dataset.year) state.year = Number(target.dataset.year);
  if (target.dataset.mode) state.chartMode = target.dataset.mode;
  if (target.dataset.tab) state.tradeTab = target.dataset.tab;
  if (target.dataset.group) state.regionGroup = target.dataset.group;
  render();
});

window.addEventListener('hashchange', render);
render();
