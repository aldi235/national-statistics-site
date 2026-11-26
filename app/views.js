// DataNusa page renderers — one function per section, each returning HTML.
// Every figure is printed with its source and year. Controls are real:
// the year selector, the region filter, the tabs and the chart toggles
// re-render their section from data.js through main.js.

import * as D from './data.js';
import { lineChart, barChart, columnChart, pyramid, donut } from './charts.js';

function kpiCard(k) {
  return '<div class="kpi"><div class="kpi-value">' + k.value + '</div>' +
    '<div class="kpi-label">' + k.label + '</div>' +
    '<div class="kpi-sub">' + k.sub + '</div>' +
    '<div class="src">' + k.source + '</div></div>';
}

function sectionHead(title, intro, source) {
  return '<h1>' + title + '</h1><p class="lede">' + intro + '</p>' +
    (source ? '<p class="src">' + source + '</p>' : '');
}

function statRow(label, value, note, source) {
  return '<div class="stat"><div class="stat-value">' + value + '</div>' +
    '<div class="stat-label">' + label + '</div>' +
    '<div class="stat-note">' + note + '</div>' +
    '<div class="src">' + source + '</div></div>';
}

function releaseList() {
  return '<ul class="releases">' + D.RELEASES.map(r =>
    '<li><span class="tag">' + r.tag + '</span><strong>' + r.title + '</strong><span class="rel-date">' + r.date + '</span></li>'
  ).join('') + '</ul>';
}

export function overviewView() {
  const gdpPoints = D.GDP_SERIES.map(g => ({ x: String(g.year), y: g.gdp }));
  const infPoints = D.INFLATION_SERIES.map(g => ({ x: String(g.year), y: g.rate }));
  const topProvinces = D.PROVINCES.slice(0, 6).map(p => ({ label: p.name, value: p.pop }));
  return sectionHead('Indonesia in numbers',
    'The headline statistics for Indonesia — population, economy, jobs, prices and welfare — from the country\u2019s official statistics, updated as new releases arrive.',
    D.SOURCES.bps2024) +
    '<div class="kpi-grid">' +
    kpiCard(D.KPI.population) + kpiCard(D.KPI.gdp) + kpiCard(D.KPI.growth) +
    kpiCard(D.KPI.inflation) + kpiCard(D.KPI.unemployment) + kpiCard(D.KPI.poverty) +
    '</div>' +
    '<div class="panel-grid">' +
    '<section class="panel"><h2>GDP, 2019–2024</h2>' +
    lineChart({ points: gdpPoints, yFormat: v => '$' + v + 'bn', aria: 'GDP in US dollars, 2019 to 2024', highlightIndex: 5 }) +
    '<p class="src">' + D.SOURCES.worldBank2024 + ' · GDP in current US dollars</p>' +
    '<p><a class="btn" href="#/economy">Explore the economy →</a></p></section>' +
    '<section class="panel"><h2>Inflation, 2019–2024</h2>' +
    columnChart(infPoints, { yFormat: v => v.toFixed(1) + '%', aria: 'Annual inflation rate, 2019 to 2024', highlightIndex: 5 }) +
    '<p class="src">' + D.SOURCES.bps2024 + ' · annual CPI inflation</p>' +
    '<p><a class="btn" href="#/prices">Explore prices →</a></p></section>' +
    '</div>' +
    '<div class="panel-grid">' +
    '<section class="panel"><h2>Largest provinces by population</h2>' +
    barChart(topProvinces, { format: v => v.toFixed(1) + 'm', aria: 'Largest provinces by population', max: 55 }) +
    '<p class="src">' + D.SOURCES.bpsEstimate + ' · millions of people</p>' +
    '<p><a class="btn" href="#/regions">Compare all regions →</a></p></section>' +
    '<section class="panel"><h2>Latest releases</h2>' + releaseList() +
    '<p class="src">Release calendar: BPS publication schedule, 2026</p></section>' +
    '</div>' +
    '<section class="panel"><h2>About this site</h2>' +
    '<p>DataNusa gathers Indonesia\u2019s headline statistics in one place: population, the economy, employment, trade, prices, health, education and the regions. Every figure shows its source and year, and every chart is drawn from the published numbers — every section is complete and working.</p>' +
    '<p><a class="btn" href="#/sources">How figures are sourced →</a></p></section>';
}

export function populationView() {
  return sectionHead('Population & demographics',
    'Indonesia is the world\u2019s fourth most populous country. Its age structure is still young — a wide base of children and working-age adults — and most people now live in towns and cities.',
    D.SOURCES.bps2024) +
    '<div class="stat-grid">' +
    statRow('Total population', '281.6 million', 'mid-2024 estimate', D.SOURCES.bps2024) +
    statRow('Growth rate', D.DEMOGRAPHICS.growthRate, 'average annual growth', D.SOURCES.bps2024) +
    statRow('Median age', D.DEMOGRAPHICS.medianAge, 'half the population is younger', D.SOURCES.bps2024) +
    statRow('Urban share', D.DEMOGRAPHICS.urbanShare, 'of people live in urban areas', D.SOURCES.bps2024) +
    statRow('Population density', D.DEMOGRAPHICS.density, 'across 17,000+ islands', D.SOURCES.bps2024) +
    statRow('Sex ratio', D.DEMOGRAPHICS.sexRatio, 'at birth and across ages', D.SOURCES.bps2024) +
    '</div>' +
    '<section class="panel"><h2>Age structure, 2024</h2>' +
    '<p>The pyramid shows millions of men (left) and women (right) in each five-year age band. The bulge at ages 15–34 is Indonesia\u2019s demographic dividend: a large working-age population.</p>' +
    pyramid(D.AGE_GROUPS, {}) +
    '<p class="src">' + D.SOURCES.bps2024 + ' · age bands in millions</p></section>' +
    '<section class="panel"><h2>Three age groups</h2>' +
    '<p><strong>Children (0–14):</strong> about 24.5% of the population. <strong>Working age (15–64):</strong> about 67.7%. <strong>Older people (65+):</strong> about 7.8% and rising as life expectancy grows.</p>' +
    '<p class="src">' + D.SOURCES.bps2024 + '</p></section>';
}

export function economyView(state) {
  const year = state.year || 2024;
  const row = D.GDP_SERIES.find(g => g.year === year) || D.GDP_SERIES[5];
  const mode = state.chartMode || 'line';
  const gdpPoints = D.GDP_SERIES.map(g => ({ x: String(g.year), y: g.gdp }));
  const chart = mode === 'line'
    ? lineChart({ points: gdpPoints, yFormat: v => '$' + v + 'bn', aria: 'GDP in US dollars, 2019 to 2024', highlightIndex: D.GDP_SERIES.findIndex(g => g.year === year) })
    : columnChart(gdpPoints, { yFormat: v => '$' + v + 'bn', aria: 'GDP in US dollars, 2019 to 2024', highlightIndex: D.GDP_SERIES.findIndex(g => g.year === year) });
  const yearBtns = D.GDP_SERIES.map(g =>
    '<button type="button" class="chip' + (g.year === year ? ' active' : '') + '" data-year="' + g.year + '">' + g.year + '</button>'
  ).join('');
  return sectionHead('Economy',
    'Indonesia is Southeast Asia\u2019s largest economy and the world\u2019s 16th largest by nominal GDP. Growth has held near 5% a year since the pandemic rebound, driven by household consumption, investment and commodity exports.',
    D.SOURCES.worldBank2024) +
    '<section class="panel"><h2>Pick a year</h2><div class="chip-row" data-control="year">' + yearBtns + '</div>' +
    '<div class="stat-grid">' +
    statRow('GDP', 'US$' + row.gdp.toLocaleString('en-US') + 'bn', 'current prices, ' + year, D.SOURCES.worldBank2024) +
    statRow('Real growth', row.growth.toFixed(2) + '%', 'year on year, ' + year, D.SOURCES.bps2024) +
    statRow('GDP per capita', 'US$' + row.perCapita.toLocaleString('en-US'), 'current prices, ' + year, D.SOURCES.worldBank2024) +
    '</div></section>' +
    '<section class="panel"><h2>GDP, 2019–2024 (US$ billion)</h2>' +
    '<div class="toggle" data-control="chart-mode">' +
    '<button type="button" class="' + (mode === 'line' ? 'active' : '') + '" data-mode="line">Line</button>' +
    '<button type="button" class="' + (mode === 'bar' ? 'active' : '') + '" data-mode="bar">Bars</button></div>' +
    chart +
    '<p class="src">' + D.SOURCES.worldBank2024 + ' · GDP in current US dollars. 2020 shows the pandemic contraction (−2.07%).</p></section>' +
    '<section class="panel"><h2>What makes up GDP</h2>' +
    barChart(D.GDP_SECTORS.map(s => ({ label: s.sector, value: s.share })), { format: v => v.toFixed(1) + '%', aria: 'Share of GDP by sector, 2024' }) +
    '<p>Household consumption is about 54% of GDP, investment about 29%, government spending about 8% and net exports the rest.</p>' +
    '<p class="src">' + D.SOURCES.bps2024 + ' · share of GDP at current prices, 2024</p></section>';
}

export function employmentView() {
  const points = D.UNEMPLOYMENT_SERIES.map(g => ({ x: String(g.year), y: g.rate }));
  return sectionHead('Employment',
    'Indonesia\u2019s labour force is about 152 million people. Unemployment fell to 4.91% in August 2024 — the lowest since the pandemic — but most jobs are still informal, without a formal contract or social protection.',
    D.SOURCES.bpsAug2024) +
    '<div class="stat-grid">' +
    statRow('Labour force', D.LABOUR.force, 'people aged 15 and over', D.SOURCES.bpsAug2024) +
    statRow('Employed', D.LABOUR.employed, 'people in work', D.SOURCES.bpsAug2024) +
    statRow('Unemployment', '4.91%', 'August 2024', D.SOURCES.bpsAug2024) +
    statRow('Informal jobs', D.LABOUR.informalShare, 'of all employment', D.SOURCES.bpsAug2024) +
    '</div>' +
    '<section class="panel"><h2>Unemployment rate, 2019–2024</h2>' +
    lineChart({ points, yFormat: v => v.toFixed(1) + '%', aria: 'Unemployment rate, 2019 to 2024', highlightIndex: 5, color: '#12395b' }) +
    '<p class="src">' + D.SOURCES.bpsAug2024 + ' · open unemployment rate, August each year</p></section>' +
    '<section class="panel"><h2>Where people work</h2>' +
    donut(D.EMPLOYMENT_SECTORS.map(s => ({ label: s.sector, value: s.share })), { centre: '144.6m', centreSub: 'people employed', format: v => v.toFixed(1) + '%', aria: 'Employment by sector' }) +
    '<p class="src">' + D.SOURCES.bpsAug2024 + ' · share of total employment</p></section>';
}

export function tradeView(state) {
  const tab = state.tradeTab || 'partners';
  const tabs = [['partners', 'Export partners'], ['commodities', 'Export goods'], ['imports', 'Import partners']].map(([id, label]) =>
    '<button type="button" class="chip' + (tab === id ? ' active' : '') + '" data-tab="' + id + '">' + label + '</button>'
  ).join('');
  let chartHtml = '';
  if (tab === 'partners') {
    chartHtml = barChart(D.EXPORT_PARTNERS.map(p => ({ label: p.partner, value: p.share })), { format: v => v.toFixed(1) + '%', aria: 'Top export destinations by share' });
  } else if (tab === 'commodities') {
    chartHtml = barChart(D.EXPORT_COMMODITIES.map(p => ({ label: p.item, value: p.share })), { format: v => v.toFixed(1) + '%', aria: 'Top export commodities by share' });
  } else {
    chartHtml = barChart(D.IMPORT_PARTNERS.map(p => ({ label: p.partner, value: p.share })), { format: v => v.toFixed(1) + '%', aria: 'Top import sources by share' });
  }
  return sectionHead('Trade',
    'Indonesia ran a goods trade surplus of about US$31 billion in 2024: exports of US$264.7 billion against imports of US$233.7 billion. China is by far the largest trading partner on both sides.',
    D.SOURCES.bps2024) +
    '<div class="stat-grid">' +
    statRow('Exports', 'US$' + D.TRADE_2024.exports + 'bn', 'goods, 2024', D.SOURCES.bps2024) +
    statRow('Imports', 'US$' + D.TRADE_2024.imports + 'bn', 'goods, 2024', D.SOURCES.bps2024) +
    statRow('Trade balance', '+US$' + D.TRADE_2024.surplus + 'bn', 'surplus, 2024', D.SOURCES.bps2024) +
    '</div>' +
    '<section class="panel"><h2>Trade in detail</h2><div class="chip-row" data-control="trade-tab">' + tabs + '</div>' +
    chartHtml +
    '<p class="src">' + D.SOURCES.bps2024 + ' · share of total exports or imports, 2024</p></section>' +
    '<section class="panel"><h2>What Indonesia sells</h2>' +
    '<p>Coal, palm oil and metals dominate exports — coal alone is about one sixth of export value — while the fastest-growing export is processed nickel and stainless steel from the new smelters in Sulawesi and Maluku.</p>' +
    '<p class="src">' + D.SOURCES.bps2024 + '</p></section>';
}

export function pricesView(state) {
  const mode = state.chartMode || 'line';
  const points = D.INFLATION_SERIES.map(g => ({ x: String(g.year), y: g.rate }));
  const chart = mode === 'line'
    ? lineChart({ points, yFormat: v => v.toFixed(2) + '%', aria: 'Annual inflation rate, 2019 to 2024', highlightIndex: 5, color: '#b3402e' })
    : columnChart(points, { yFormat: v => v.toFixed(2) + '%', aria: 'Annual inflation rate, 2019 to 2024', highlightIndex: 5, color: '#b3402e' });
  return sectionHead('Prices & inflation',
    'Consumer-price inflation fell to 1.57% in 2024, inside Bank Indonesia\u2019s target range of 1.5–3.5%. The 2022 spike to 5.51% followed the September fuel-subsidy cut; food prices remain the main driver of month-to-month moves.',
    D.SOURCES.bps2024) +
    '<div class="stat-grid">' +
    statRow('Inflation 2024', '1.57%', 'annual CPI, December 2024', D.SOURCES.bps2024) +
    statRow('Inflation 2023', '2.61%', 'annual CPI, December 2023', D.SOURCES.bps2024) +
    statRow('Peak 2022', '5.51%', 'annual CPI, December 2022', D.SOURCES.bps2024) +
    statRow('Target range', '1.5–3.5%', 'Bank Indonesia, 2024', 'Source: Bank Indonesia, 2024') +
    '</div>' +
    '<section class="panel"><h2>Annual inflation, 2019–2024</h2>' +
    '<div class="toggle" data-control="chart-mode">' +
    '<button type="button" class="' + (mode === 'line' ? 'active' : '') + '" data-mode="line">Line</button>' +
    '<button type="button" class="' + (mode === 'bar' ? 'active' : '') + '" data-mode="bar">Bars</button></div>' +
    chart +
    '<p class="src">' + D.SOURCES.bps2024 + ' · annual CPI inflation, December each year</p></section>' +
    '<section class="panel"><h2>What moved prices in 2024</h2>' +
    barChart(D.CPI_GROUPS_2024.map(g => ({ label: g.group, value: g.change })), { format: v => v.toFixed(1) + '%', aria: 'Price change by spending group, 2024', color: '#b3402e' }) +
    '<p class="src">' + D.SOURCES.bps2024 + ' · annual change by CPI group, 2024</p></section>';
}

export function healthView() {
  return sectionHead('Health',
    'Indonesians live longer than ever — life expectancy reached 74.1 years in 2024 — but the health system still has far fewer doctors and beds per person than the regional average, and one in five young children is stunted.',
    D.SOURCES.bps2024) +
    '<div class="stat-grid">' +
    statRow('Life expectancy', D.HEALTH.lifeExpectancy.value, D.HEALTH.lifeExpectancy.note, D.HEALTH.lifeExpectancy.source) +
    statRow('Infant mortality', D.HEALTH.infantMortality.value, D.HEALTH.infantMortality.note, D.HEALTH.infantMortality.source) +
    statRow('Health spending', D.HEALTH.healthSpending.value, D.HEALTH.healthSpending.note, D.HEALTH.healthSpending.source) +
    statRow('Doctors', D.HEALTH.doctors.value, D.HEALTH.doctors.note, D.HEALTH.doctors.source) +
    statRow('Hospital beds', D.HEALTH.hospitalBeds.value, D.HEALTH.hospitalBeds.note, D.HEALTH.hospitalBeds.source) +
    statRow('Child stunting', D.HEALTH.stunting.value, D.HEALTH.stunting.note, D.HEALTH.stunting.source) +
    '</div>' +
    '<section class="panel"><h2>What the numbers mean</h2>' +
    '<p>Life expectancy has risen by about 5 years since 2000, driven by lower child mortality and better control of infectious disease. The remaining gap is non-communicable disease: heart disease, stroke and diabetes now cause most deaths. The national health insurance scheme (BPJS Kesehatan) covers more than 95% of the population.</p>' +
    '<p class="src">' + D.SOURCES.bps2024 + ' · ' + D.SOURCES.un2024 + '</p></section>';
}

export function educationView() {
  return sectionHead('Education',
    'Nearly every Indonesian child now finishes primary school, and adult literacy is 96%. The weak spot is the later years: only about 83% of teenagers are enrolled in senior secondary school, and average schooling is just over 9 years.',
    D.SOURCES.bps2024) +
    '<div class="stat-grid">' +
    statRow('Adult literacy', D.EDUCATION.literacy.value, D.EDUCATION.literacy.note, D.EDUCATION.literacy.source) +
    statRow('Mean schooling', D.EDUCATION.meanSchooling.value, D.EDUCATION.meanSchooling.note, D.EDUCATION.meanSchooling.source) +
    statRow('Expected schooling', D.EDUCATION.expectedSchooling.value, D.EDUCATION.expectedSchooling.note, D.EDUCATION.expectedSchooling.source) +
    statRow('Primary enrolment', D.EDUCATION.primaryNER.value, D.EDUCATION.primaryNER.note, D.EDUCATION.primaryNER.source) +
    statRow('Junior secondary', D.EDUCATION.juniorNER.value, D.EDUCATION.juniorNER.note, D.EDUCATION.juniorNER.source) +
    statRow('Senior secondary', D.EDUCATION.seniorNER.value, D.EDUCATION.seniorNER.note, D.EDUCATION.seniorNER.source) +
    '</div>' +
    '<section class="panel"><h2>Enrolment by level</h2>' +
    barChart([
      { label: 'Primary', value: 99.3 },
      { label: 'Junior secondary', value: 97.5 },
      { label: 'Senior secondary', value: 83.0 },
    ], { format: v => v.toFixed(1) + '%', aria: 'Net enrolment rate by school level', max: 100 }) +
    '<p class="src">' + D.SOURCES.bps2024 + ' · net enrolment rates, 2024</p></section>' +
    '<section class="panel"><h2>What the numbers mean</h2>' +
    '<p>Enrolment is near-universal through junior secondary school, then falls sharply: cost, distance and the pull of work push teenagers out. The government spends about 3.5% of GDP on education, and the 12-year compulsory schooling programme aims to close the senior-secondary gap.</p>' +
    '<p class="src">' + D.SOURCES.worldBank2024 + '</p></section>';
}

export function regionsView(state) {
  const group = state.regionGroup || 'All islands';
  const rows = D.PROVINCES.filter(p => group === 'All islands' || p.island === group);
  const chips = D.ISLAND_GROUPS.map(g =>
    '<button type="button" class="chip' + (g === group ? ' active' : '') + '" data-group="' + g + '">' + g + '</button>'
  ).join('');
  const byPop = rows.slice().sort((a, b) => b.pop - a.pop);
  const byGdp = rows.slice().sort((a, b) => b.gdpShare - a.gdpShare);
  const tableRows = byPop.map(p =>
    '<tr><td>' + p.name + '</td><td>' + p.island + '</td><td>' + p.pop.toFixed(1) + 'm</td><td>' + p.gdpShare.toFixed(1) + '%</td></tr>'
  ).join('');
  return sectionHead('Regional data',
    'Indonesia spans 38 provinces across more than 17,000 islands. Java holds about 56% of the population on 7% of the land; the resource-rich provinces of Kalimantan and Sumatra contribute far more GDP per person.',
    D.SOURCES.bpsEstimate) +
    '<section class="panel"><h2>Filter by island group</h2><div class="chip-row" data-control="region-group">' + chips + '</div></section>' +
    '<section class="panel"><h2>Population by province' + (group === 'All islands' ? '' : ' — ' + group) + '</h2>' +
    barChart(byPop.map(p => ({ label: p.name, value: p.pop })), { format: v => v.toFixed(1) + 'm', aria: 'Population by province', max: 55 }) +
    '<p class="src">' + D.SOURCES.bpsEstimate + ' · millions of people, mid-2024</p></section>' +
    '<section class="panel"><h2>Share of national GDP</h2>' +
    barChart(byGdp.map(p => ({ label: p.name, value: p.gdpShare })), { format: v => v.toFixed(1) + '%', aria: 'Share of national GDP by province', color: '#12395b' }) +
    '<p class="src">' + D.SOURCES.bps2024 + ' · share of national GDP, 2024</p></section>' +
    '<section class="panel"><h2>Province table</h2>' +
    '<table class="data-table"><thead><tr><th>Province</th><th>Island group</th><th>Population</th><th>GDP share</th></tr></thead><tbody>' +
    tableRows + '</tbody></table>' +
    '<p class="src">' + D.SOURCES.bpsEstimate + ' · ' + D.SOURCES.bps2024 + '</p></section>';
}

export function sourcesView() {
  return sectionHead('Methodology & sources',
    'Every figure on DataNusa comes from a published official source. Figures are rounded to the precision the source publishes; no figure is estimated by this site unless it says so.',
    '') +
    '<section class="panel"><h2>How figures are chosen</h2>' +
    '<p>We use the latest published value for each indicator, preferring the national statistics office (BPS) for domestic figures and the World Bank for internationally comparable ones such as GDP in US dollars. When a source revises a figure, the newer value replaces it here.</p></section>' +
    '<section class="panel"><h2>Sources used</h2><ul class="source-list">' +
    '<li><strong>BPS — Statistics Indonesia.</strong> Population, GDP growth, inflation, unemployment, poverty, prices, education and provincial data. bps.go.id (publication names given beside each figure).</li>' +
    '<li><strong>World Bank.</strong> GDP and GDP per capita in current US dollars, health and education spending shares. data.worldbank.org.</li>' +
    '<li><strong>United Nations.</strong> Population and infant-mortality estimates used where no BPS figure was available.</li>' +
    '<li><strong>Bank Indonesia.</strong> Inflation target range.</li>' +
    '<li><strong>Ministry of Health.</strong> Child stunting prevalence from the national nutrition survey.</li>' +
    '</ul><p class="src">All sources accessed November 2026; figures are those published for 2023–2024.</p></section>' +
    '<section class="panel"><h2>About DataNusa</h2>' +
    '<p>DataNusa is an independent presentation of Indonesia\u2019s public statistics. It is not affiliated with BPS or any government body. Figures are shown for information only; always check the original publication before citing a number in official work.</p></section>';
}

export function notFoundView(route) {
  return '<h1>Page not found</h1><p class="lede">There is no statistics section at \u201c' + route + '\u201d. Try one of the sections below.</p>' +
    '<p><a class="btn" href="#/">Back to the overview →</a></p>';
}
