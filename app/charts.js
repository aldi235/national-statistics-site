// DataNusa chart builders — hand-written SVG, no libraries.
// Every function takes plain data and returns an SVG string. Colours come
// from the site palette so charts and layout stay coherent.

const NAVY = '#12395b';
const TEAL = '#0e7c7b';
const AMBER = '#e8a13a';
const RED = '#b3402e';
const GRID = '#d9e2e8';
const MUTED = '#5a6b7a';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function niceMax(values) {
  const m = Math.max.apply(null, values.map(Math.abs));
  if (m <= 0) return 1;
  const p = Math.pow(10, Math.floor(Math.log10(m)));
  const n = m / p;
  const step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
  return step * p;
}

// Line chart with labelled points. opts: {w, h, points: [{x, y}], yLabel,
// yFormat, color, highlightIndex}
export function lineChart(opts) {
  const w = opts.w || 640, h = opts.h || 260;
  const padL = 52, padR = 16, padT = 18, padB = 34;
  const iw = w - padL - padR, ih = h - padT - padB;
  const ys = opts.points.map(p => p.y);
  const max = niceMax(ys.concat([opts.floor || 0]));
  const min = opts.floor !== undefined ? Math.min(0, Math.min.apply(null, ys)) : 0;
  const span = max - min || 1;
  const xAt = i => padL + (iw * i) / (opts.points.length - 1);
  const yAt = v => padT + ih - ((v - min) / span) * ih;
  let grid = '';
  for (let g = 0; g <= 4; g++) {
    const v = min + (span * g) / 4;
    const y = yAt(v);
    grid += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
    grid += '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + (opts.yFormat ? opts.yFormat(v) : v) + '</text>';
  }
  const path = opts.points.map((p, i) => (i === 0 ? 'M' : 'L') + xAt(i).toFixed(1) + ',' + yAt(p.y).toFixed(1)).join(' ');
  const area = path + ' L' + xAt(opts.points.length - 1).toFixed(1) + ',' + yAt(min).toFixed(1) + ' L' + xAt(0).toFixed(1) + ',' + yAt(min).toFixed(1) + ' Z';
  let dots = '';
  opts.points.forEach((p, i) => {
    const hot = opts.highlightIndex === i;
    dots += '<circle cx="' + xAt(i).toFixed(1) + '" cy="' + yAt(p.y).toFixed(1) + '" r="' + (hot ? 6 : 4) + '" fill="' + (hot ? AMBER : opts.color || TEAL) + '" stroke="#fff" stroke-width="2"/>';
    // White halo keeps the value readable where it crosses a gridline label.
    dots += '<text x="' + xAt(i).toFixed(1) + '" y="' + (yAt(p.y) - 11).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + NAVY + '" style="paint-order:stroke;stroke:#fff;stroke-width:3px">' + (opts.yFormat ? opts.yFormat(p.y) : p.y) + '</text>';
  });
  let labels = '';
  opts.points.forEach((p, i) => {
    labels += '<text x="' + xAt(i).toFixed(1) + '" y="' + (h - 10) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(p.x) + '</text>';
  });
  return '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.aria || 'Line chart') + '" class="chart">' +
    grid +
    '<path d="' + area + '" fill="' + (opts.color || TEAL) + '" opacity="0.10"/>' +
    '<path d="' + path + '" fill="none" stroke="' + (opts.color || TEAL) + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>' +
    dots + labels + '</svg>';
}

// Horizontal bar chart. rows: [{label, value}], opts: {w, h, format, color, max}
export function barChart(rows, opts) {
  const w = opts.w || 640;
  const rowH = opts.rowH || 34;
  const h = rows.length * rowH + 30;
  const max = opts.max || niceMax(rows.map(r => r.value));
  const labelW = opts.labelW || 150;
  const padR = 70;
  const bw = w - labelW - padR;
  let out = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.aria || 'Bar chart') + '" class="chart">';
  rows.forEach((r, i) => {
    const y = 8 + i * rowH;
    const bwpx = Math.max(2, (r.value / max) * bw);
    const fill = opts.colors ? opts.colors[i % opts.colors.length] : (opts.color || TEAL);
    out += '<text x="0" y="' + (y + 15) + '" font-size="12" fill="' + NAVY + '">' + esc(r.label) + '</text>';
    out += '<rect x="' + labelW + '" y="' + y + '" width="' + bwpx.toFixed(1) + '" height="20" rx="3" fill="' + fill + '"/>';
    out += '<text x="' + (labelW + bwpx + 8) + '" y="' + (y + 15) + '" font-size="12" font-weight="600" fill="' + NAVY + '">' + (opts.format ? opts.format(r.value) : r.value) + '</text>';
  });
  out += '</svg>';
  return out;
}

// Vertical column chart for a time series. points: [{x, y}]
export function columnChart(points, opts) {
  const w = opts.w || 640, h = opts.h || 260;
  const padL = 44, padR = 10, padT = 22, padB = 30;
  const iw = w - padL - padR, ih = h - padT - padB;
  const max = niceMax(points.map(p => Math.abs(p.y)));
  const min = Math.min(0, Math.min.apply(null, points.map(p => p.y)));
  const span = max - min || 1;
  const slot = iw / points.length;
  const barW = Math.min(52, slot * 0.6);
  let out = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + esc(opts.aria || 'Column chart') + '" class="chart">';
  for (let g = 0; g <= 4; g++) {
    const v = min + (span * g) / 4;
    const y = padT + ih - ((v - min) / span) * ih;
    out += '<line x1="' + padL + '" y1="' + y.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y.toFixed(1) + '" stroke="' + GRID + '" stroke-width="1"/>';
    out += '<text x="' + (padL - 8) + '" y="' + (y + 4).toFixed(1) + '" text-anchor="end" font-size="11" fill="' + MUTED + '">' + (opts.yFormat ? opts.yFormat(v) : v) + '</text>';
  }
  points.forEach((p, i) => {
    const x = padL + i * slot + (slot - barW) / 2;
    const y0 = padT + ih - ((0 - min) / span) * ih;
    const y1 = padT + ih - ((p.y - min) / span) * ih;
    const top = Math.min(y0, y1);
    const ht = Math.max(2, Math.abs(y1 - y0));
    const hot = opts.highlightIndex === i;
    out += '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + ht.toFixed(1) + '" rx="3" fill="' + (hot ? AMBER : p.y < 0 ? RED : (opts.color || TEAL)) + '"/>';
    out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (top - 6).toFixed(1) + '" text-anchor="middle" font-size="11" font-weight="600" fill="' + NAVY + '">' + (opts.yFormat ? opts.yFormat(p.y) : p.y) + '</text>';
    out += '<text x="' + (x + barW / 2).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(p.x) + '</text>';
  });
  // Draw a solid zero baseline whenever the series crosses below zero.
  if (min < 0) {
    const yz = padT + ih - ((0 - min) / span) * ih;
    out += '<line x1="' + padL + '" y1="' + yz.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + yz.toFixed(1) + '" stroke="' + NAVY + '" stroke-width="1.5"/>';
  }
  out += '</svg>';
  return out;
}

// Population pyramid: groups [{band, male, female}] in millions.
export function pyramid(groups, opts) {
  const w = opts.w || 640;
  const rowH = 24;
  const h = groups.length * rowH + 46;
  const max = Math.max.apply(null, groups.map(g => Math.max(g.male, g.female)));
  const mid = w / 2;
  const half = (w / 2) - 46;
  let out = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="Population pyramid by age and sex" class="chart">';
  out += '<text x="' + (mid - half) + '" y="16" text-anchor="middle" font-size="12" font-weight="600" fill="' + NAVY + '">Male</text>';
  out += '<text x="' + (mid + half) + '" y="16" text-anchor="middle" font-size="12" font-weight="600" fill="' + NAVY + '">Female</text>';
  groups.forEach((g, i) => {
    const y = 26 + i * rowH;
    const mw = (g.male / max) * half;
    const fw = (g.female / max) * half;
    out += '<rect x="' + (mid - mw).toFixed(1) + '" y="' + y + '" width="' + mw.toFixed(1) + '" height="18" fill="' + TEAL + '"/>';
    out += '<rect x="' + mid + '" y="' + y + '" width="' + fw.toFixed(1) + '" height="18" fill="' + AMBER + '"/>';
    out += '<text x="' + mid + '" y="' + (y + 13) + '" text-anchor="middle" font-size="10.5" fill="' + NAVY + '">' + esc(g.band) + '</text>';
    out += '<text x="' + (mid - mw - 5).toFixed(1) + '" y="' + (y + 13) + '" text-anchor="end" font-size="10.5" fill="' + MUTED + '">' + g.male.toFixed(1) + '</text>';
    out += '<text x="' + (mid + fw + 5).toFixed(1) + '" y="' + (y + 13) + '" text-anchor="start" font-size="10.5" fill="' + MUTED + '">' + g.female.toFixed(1) + '</text>';
  });
  out += '<text x="' + mid + '" y="' + (h - 6) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">Millions of people, 2024 · Source: BPS</text>';
  out += '</svg>';
  return out;
}

// Donut chart with a centre label and a legend list beside it.
export function donut(rows, opts) {
  const size = opts.size || 220;
  const r = size / 2 - 14;
  const cx = size / 2, cy = size / 2;
  const total = rows.reduce((s, x) => s + x.value, 0);
  const colors = opts.colors || [TEAL, NAVY, AMBER, '#5b8c5a', '#7a9bb5', '#c98a2e'];
  let a0 = -Math.PI / 2;
  let paths = '';
  rows.forEach((row, i) => {
    const frac = row.value / total;
    const a1 = a0 + frac * Math.PI * 2;
    const large = frac > 0.5 ? 1 : 0;
    const x0 = cx + r * Math.cos(a0), y0 = cy + r * Math.sin(a0);
    const x1 = cx + r * Math.cos(a1), y1 = cy + r * Math.sin(a1);
    const ir = r * 0.55;
    const xi0 = cx + ir * Math.cos(a1), yi0 = cy + ir * Math.sin(a1);
    const xi1 = cx + ir * Math.cos(a0), yi1 = cy + ir * Math.sin(a0);
    paths += '<path d="M' + x0.toFixed(1) + ',' + y0.toFixed(1) + ' A' + r + ',' + r + ' 0 ' + large + ' 1 ' + x1.toFixed(1) + ',' + y1.toFixed(1) +
      ' L' + xi0.toFixed(1) + ',' + yi0.toFixed(1) + ' A' + ir.toFixed(1) + ',' + ir.toFixed(1) + ' 0 ' + large + ' 0 ' + xi1.toFixed(1) + ',' + yi1.toFixed(1) + ' Z" fill="' + colors[i % colors.length] + '"/>';
    a0 = a1;
  });
  const svg = '<svg viewBox="0 0 ' + size + ' ' + size + '" role="img" aria-label="' + esc(opts.aria || 'Donut chart') + '" class="chart donut">' +
    paths +
    '<text x="' + cx + '" y="' + (cy - 4) + '" text-anchor="middle" font-size="22" font-weight="700" fill="' + NAVY + '">' + esc(opts.centre || '') + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="11" fill="' + MUTED + '">' + esc(opts.centreSub || '') + '</text></svg>';
  const legend = rows.map((row, i) =>
    '<li><span class="swatch" style="background:' + colors[i % colors.length] + '"></span>' + esc(row.label) + ' <strong>' + (opts.format ? opts.format(row.value) : row.value) + '</strong></li>'
  ).join('');
  return '<div class="donut-wrap">' + svg + '<ul class="legend">' + legend + '</ul></div>';
}
