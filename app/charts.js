// HomeLedger charts — small pure SVG builders, no library, no network.
// The donut shows spending by category; the bars compare income and spending
// across the last six months. Both are plain SVG, so they render identically
// in a desktop browser and on a phone.

function polar(cx, cy, r, angleDeg) {
  const a = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

export function donutChart(slices, size) {
  const total = slices.reduce((sum, s) => sum + s.value, 0) || 1;
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const thick = 34;
  let angle = 0;
  let paths = '';
  for (const s of slices) {
    const frac = s.value / total;
    const sweep = frac * 360;
    const [x1, y1] = polar(cx, cy, r, angle);
    const [x2, y2] = polar(cx, cy, r, angle + sweep);
    const large = sweep > 180 ? 1 : 0;
    paths += '<path d="M ' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
      ' A ' + r + ' ' + r + ' 0 ' + large + ' 1 ' + x2.toFixed(1) + ' ' + y2.toFixed(1) +
      '" fill="none" stroke="' + s.color + '" stroke-width="' + thick + '"/>';
    angle += sweep;
  }
  return '<svg viewBox="0 0 ' + size + ' ' + size + '" width="' + size + '" height="' + size +
    '" role="img" aria-label="Spending by category">' + paths +
    '<text x="' + cx + '" y="' + (cy - 6) + '" text-anchor="middle" font-size="24" font-weight="800" fill="#1c2420">$' +
    Math.round(total).toLocaleString('en-US') + '</text>' +
    '<text x="' + cx + '" y="' + (cy + 16) + '" text-anchor="middle" font-size="13" fill="#5f6b62">spent in November</text></svg>';
}

export function trendBars(rows, width, height) {
  const max = Math.max(...rows.map((r) => Math.max(r.income, r.spending))) * 1.08;
  const padL = 46;
  const padB = 26;
  const padT = 8;
  const innerW = width - padL - 8;
  const innerH = height - padT - padB;
  const groupW = innerW / rows.length;
  const barW = 16;
  let out = '<svg viewBox="0 0 ' + width + ' ' + height + '" width="100%" height="' + height +
    '" role="img" aria-label="Income and spending, last six months">';
  for (let i = 0; i <= 4; i++) {
    const y = padT + (innerH * i) / 4;
    const val = Math.round((max * (4 - i)) / 4);
    out += '<line x1="' + padL + '" y1="' + y + '" x2="' + (width - 8) + '" y2="' + y +
      '" stroke="#e2dccb"/><text x="' + (padL - 6) + '" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#5f6b62">$' +
      val.toLocaleString('en-US') + '</text>';
  }
  rows.forEach((r, i) => {
    const x = padL + i * groupW + groupW / 2;
    const hI = (r.income / max) * innerH;
    const hS = (r.spending / max) * innerH;
    out += '<rect x="' + (x - barW - 3) + '" y="' + (padT + innerH - hI) + '" width="' + barW +
      '" height="' + hI.toFixed(1) + '" rx="3" fill="#14532d"/>';
    out += '<rect x="' + (x + 3) + '" y="' + (padT + innerH - hS) + '" width="' + barW +
      '" height="' + hS.toFixed(1) + '" rx="3" fill="#d97706"/>';
    out += '<text x="' + x + '" y="' + (height - 8) + '" text-anchor="middle" font-size="12" fill="#5f6b62">' + r.month + '</text>';
  });
  out += '</svg>';
  return out;
}

export function barRow(value, max, color) {
  const pct = max > 0 ? Math.min(100, (value / max) * 100) : 0;
  return '<div class="bar"><span style="width:' + pct.toFixed(1) + '%;background:' + color + '"></span></div>';
}
