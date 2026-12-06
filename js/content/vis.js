// Small SVG pictures for lessons. Kept simple so they read well on an iPad.
const F = 'font-family="Fredoka,sans-serif" font-weight="600"';
export function numberLine(start, jumps, { label = '' } = {}) {
  // jumps: [{by:+n, text:'+2'}] drawn as hops along a line
  const pts = [start]; jumps.forEach(j => pts.push(pts[pts.length - 1] + j.by));
  const lo = Math.min(...pts), hi = Math.max(...pts), span = hi - lo || 1;
  const X = v => 40 + (v - lo) / span * 420;
  let s = `<svg viewBox="0 0 500 200"><line x1="20" y1="140" x2="480" y2="140" stroke="#161a33" stroke-width="4" stroke-linecap="round"/>`;
  pts.forEach((v, i) => { s += `<line x1="${X(v)}" y1="130" x2="${X(v)}" y2="150" stroke="#161a33" stroke-width="3"/><text x="${X(v)}" y="178" text-anchor="middle" font-size="22" ${F} fill="${i === pts.length - 1 ? '#18a35d' : '#161a33'}">${v}</text>`; });
  const cols = ['#2b5cff', '#ff5a36', '#8a4dff', '#18a35d'];
  jumps.forEach((j, i) => { const a = X(pts[i]), b = X(pts[i + 1]), m = (a + b) / 2, hgt = 40 + Math.min(60, Math.abs(b - a) / 3);
    s += `<path d="M${a} 130 Q${m} ${130 - hgt * 1.6} ${b} 130" fill="none" stroke="${cols[i % 4]}" stroke-width="5" stroke-linecap="round"/><polygon points="${b - 7},${118} ${b + 3},${130} ${b + 6},${116}" fill="${cols[i % 4]}"/><text x="${m}" y="${130 - hgt * 0.8 - 6}" text-anchor="middle" font-size="24" ${F} fill="${cols[i % 4]}">${j.text}</text>`; });
  if (label) s += `<text x="250" y="30" text-anchor="middle" font-size="24" ${F} fill="#161a33">${label}</text>`;
  return s + '</svg>';
}
export function fractionBars(rows) {
  // rows: [{n, d, colour, label}]
  let s = `<svg viewBox="0 0 500 ${rows.length * 70 + 20}">`;
  rows.forEach((r, k) => { const y = 15 + k * 70, w = 380 / r.d;
    for (let i = 0; i < r.d; i++) s += `<rect x="${20 + i * w}" y="${y}" width="${w}" height="46" rx="6" fill="${i < r.n ? (r.colour || '#2b5cff') : '#fff'}" stroke="#161a33" stroke-width="3"/>`;
    s += `<text x="420" y="${y + 33}" font-size="26" ${F} fill="#161a33">${r.label || r.n + '/' + r.d}</text>`; });
  return s + '</svg>';
}
export function blocks(lines, { highlight = -1 } = {}) {
  // code blocks: [{t:'move forward', c:'#2b5cff', indent:0}]
  let s = `<svg viewBox="0 0 500 ${lines.length * 52 + 20}">`;
  lines.forEach((l, i) => { const x = 20 + (l.indent || 0) * 34, y = 10 + i * 52;
    s += `<rect x="${x}" y="${y}" width="${440 - (l.indent || 0) * 34}" height="44" rx="12" fill="${l.c || '#2b5cff'}" ${i === highlight ? 'stroke="#ffc22e" stroke-width="5"' : ''}/><text x="${x + 16}" y="${y + 30}" font-size="22" ${F} fill="#fff">${l.t}</text>`; });
  return s + '</svg>';
}
export function bits(b, { values = true } = {}) {
  const n = b.length; const vals = Array.from({ length: n }, (_, i) => 2 ** (n - 1 - i));
  const w = 440 / n; let s = `<svg viewBox="0 0 500 180">`;
  b.split('').forEach((d, i) => { const x = 30 + i * w;
    s += `<rect x="${x + 6}" y="40" width="${w - 12}" height="80" rx="14" fill="${d === '1' ? '#ffc22e' : '#e8ecff'}" stroke="#161a33" stroke-width="3"/><text x="${x + w / 2}" y="95" text-anchor="middle" font-size="38" ${F}>${d}</text>`;
    if (values) s += `<text x="${x + w / 2}" y="28" text-anchor="middle" font-size="20" ${F} fill="#4f5677">${vals[i]}</text>`; });
  return s + '</svg>';
}
export const big = (t, sub = '') => `<div class="big">${t}${sub ? `<div style="font-size:26px;font-family:Fredoka">${sub}</div>` : ''}</div>`;
export function table(rows, { head = true } = {}) {
  return `<table style="font-size:22px;border-collapse:collapse;width:100%;font-family:Fredoka">${rows.map((r, i) => `<tr>${r.map(c => `<td style="padding:8px 10px;border-bottom:2px solid #d6dbf5;${i === 0 && head ? 'color:#8a4dff' : ''}">${c}</td>`).join('')}</tr>`).join('')}</table>`;
}
export function chain(items) {
  // food chain arrows: ['🌿 seagrass','🐢 turtle','🦈 shark']
  return `<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;justify-content:center;font-family:Fredoka;font-size:22px;text-align:center">${items.map((t, i) => `${i ? '<span style="font-size:34px;color:#18a35d">→</span>' : ''}<div style="background:#fff;border-radius:16px;padding:8px 10px;box-shadow:0 3px 0 #0001"><div style="font-size:48px">${t.split(' ')[0]}</div>${t.split(' ').slice(1).join(' ')}</div>`).join('')}</div>`;
}

// Map grid with letters across the top and numbers down the side. items: {c:0.., r:0.., e:'🌳'}
export function gridMap(cols, rows, items, { arrow = true, path = null } = {}) {
  const cw = 70, x0 = 50, y0 = 40; const W = x0 + cols * cw + 60, H = y0 + rows * cw + 20;
  let s = `<svg viewBox="0 0 ${W} ${H}"><rect x="${x0}" y="${y0}" width="${cols * cw}" height="${rows * cw}" fill="#f3d9a0" rx="8"/>`;
  for (let c = 0; c <= cols; c++) s += `<line x1="${x0 + c * cw}" y1="${y0}" x2="${x0 + c * cw}" y2="${y0 + rows * cw}" stroke="#8a5634" stroke-width="2"/>`;
  for (let r = 0; r <= rows; r++) s += `<line x1="${x0}" y1="${y0 + r * cw}" x2="${x0 + cols * cw}" y2="${y0 + r * cw}" stroke="#8a5634" stroke-width="2"/>`;
  for (let c = 0; c < cols; c++) s += `<text x="${x0 + c * cw + cw / 2}" y="${y0 - 10}" text-anchor="middle" font-size="24" ${F}>${'ABCDEFGH'[c]}</text>`;
  for (let r = 0; r < rows; r++) s += `<text x="${x0 - 16}" y="${y0 + r * cw + cw / 2 + 8}" text-anchor="middle" font-size="24" ${F}>${r + 1}</text>`;
  items.forEach(it => { s += `<text x="${x0 + it.c * cw + cw / 2}" y="${y0 + it.r * cw + cw / 2 + 14}" text-anchor="middle" font-size="40">${it.e}</text>`; });
  if (arrow) s += `<g transform="translate(${x0 + cols * cw + 32} ${y0 + 40})"><polygon points="0,-28 10,0 -10,0" fill="#ff5a36"/><text y="22" text-anchor="middle" font-size="20" ${F}>N</text></g>`;
  return s + '</svg>';
}
// Cartesian plane from -n..n (or 0..n when quadrant1). points: {x,y,label,colour}
export function plane(n, points, { q1 = false } = {}) {
  const lo = q1 ? 0 : -n, cells = n - lo, sz = 360 / cells, ox = 50, oy = 20, W = 470, H = 420;
  const X = v => ox + (v - lo) * sz, Y = v => oy + (n - v) * sz;
  let s = `<svg viewBox="0 0 ${W} ${H}"><rect x="${ox}" y="${oy}" width="${cells * sz}" height="${cells * sz}" fill="#fff"/>`;
  for (let i = lo; i <= n; i++) { s += `<line x1="${X(i)}" y1="${oy}" x2="${X(i)}" y2="${oy + cells * sz}" stroke="#d6dbf5"/><line x1="${ox}" y1="${Y(i)}" x2="${ox + cells * sz}" y2="${Y(i)}" stroke="#d6dbf5"/>`; }
  s += `<line x1="${X(lo)}" y1="${Y(0)}" x2="${X(n)}" y2="${Y(0)}" stroke="#161a33" stroke-width="3"/><line x1="${X(0)}" y1="${Y(lo)}" x2="${X(0)}" y2="${Y(n)}" stroke="#161a33" stroke-width="3"/>`;
  for (let i = lo; i <= n; i++) if (i) { s += `<text x="${X(i)}" y="${Y(0) + 20}" text-anchor="middle" font-size="15" ${F} fill="#4f5677">${i < 0 ? '−' + -i : i}</text><text x="${X(0) - 8}" y="${Y(i) + 5}" text-anchor="end" font-size="15" ${F} fill="#4f5677">${i < 0 ? '−' + -i : i}</text>`; }
  s += `<text x="${X(0) - 8}" y="${Y(0) + 20}" text-anchor="end" font-size="15" ${F} fill="#4f5677">0</text><text x="${X(n) + 14}" y="${Y(0) + 6}" font-size="18" ${F}>x</text><text x="${X(0) - 4}" y="${oy - 4}" font-size="18" ${F}>y</text>`;
  points.forEach(p => { s += `<circle cx="${X(p.x)}" cy="${Y(p.y)}" r="9" fill="${p.colour || '#ff5a36'}" stroke="#fff" stroke-width="3"/>${p.label ? `<text x="${X(p.x) + 12}" y="${Y(p.y) - 10}" font-size="22" ${F}>${p.label}</text>` : ''}`; });
  return s + '</svg>';
}
// Analogue clock
export function clock(h, m) {
  const cx = 150, cy = 150, R = 120; let s = `<svg viewBox="0 0 300 300"><circle cx="${cx}" cy="${cy}" r="${R + 10}" fill="#2b5cff"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="#fff"/>`;
  for (let i = 1; i <= 12; i++) { const a = i / 12 * Math.PI * 2; s += `<text x="${cx + Math.sin(a) * (R - 24)}" y="${cy - Math.cos(a) * (R - 24) + 9}" text-anchor="middle" font-size="26" ${F}>${i}</text>`; }
  for (let i = 0; i < 60; i++) { const a = i / 60 * Math.PI * 2, r1 = i % 5 ? R - 6 : R - 12; s += `<line x1="${cx + Math.sin(a) * r1}" y1="${cy - Math.cos(a) * r1}" x2="${cx + Math.sin(a) * R}" y2="${cy - Math.cos(a) * R}" stroke="#161a33" stroke-width="${i % 5 ? 1.5 : 3}"/>`; }
  const ha = ((h % 12) + m / 60) / 12 * Math.PI * 2, ma = m / 60 * Math.PI * 2;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ha) * 62}" y2="${cy - Math.cos(ha) * 62}" stroke="#161a33" stroke-width="10" stroke-linecap="round"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.sin(ma) * 96}" y2="${cy - Math.cos(ma) * 96}" stroke="#ff5a36" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="8" fill="#161a33"/>`;
  return s + '</svg>';
}
// Equal groups: rows of emoji
export function groups(n, size, e = '🐸') {
  return `<div style="display:flex;flex-wrap:wrap;gap:10px;justify-content:center">${Array.from({ length: n }, () => `<div style="background:#fff;border-radius:16px;padding:6px 8px;font-size:30px;box-shadow:0 3px 0 #0001">${e.repeat(size)}</div>`).join('')}</div>`;
}
// An angle: one arm along the bottom, the other turned anticlockwise by deg. Optional label inside the arc.
export function angleVis(deg, { label = '', arms = '#161a33' } = {}) {
  const cx = 170, cy = 190, L = 140, r = deg > 180 ? 34 : 46, a = deg * Math.PI / 180;
  const x2 = cx + Math.cos(a) * L, y2 = cy - Math.sin(a) * L;
  const ax = cx + Math.cos(a) * r, ay = cy - Math.sin(a) * r, big = deg > 180 ? 1 : 0;
  let s = `<svg viewBox="0 0 340 ${deg > 180 ? 360 : 230}">`;
  if (deg === 90) s += `<rect x="${cx}" y="${cy - 26}" width="26" height="26" fill="#ffc22e66" stroke="#ff5a36" stroke-width="3"/>`;
  else s += `<path d="M ${cx + r} ${cy} A ${r} ${r} 0 ${big} 0 ${ax} ${ay}" fill="none" stroke="#ff5a36" stroke-width="4"/>`;
  s += `<line x1="${cx}" y1="${cy}" x2="${cx + L}" y2="${cy}" stroke="${arms}" stroke-width="6" stroke-linecap="round"/><line x1="${cx}" y1="${cy}" x2="${x2}" y2="${y2}" stroke="${arms}" stroke-width="6" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="6" fill="${arms}"/>`;
  if (label) { const m = a / 2, lr = r + 30; s += `<text x="${cx + Math.cos(m) * lr}" y="${cy - Math.sin(m) * lr + 8}" text-anchor="middle" font-size="24" ${F} fill="#ff5a36">${label}</text>`; }
  return s + '</svg>';
}
// Angles on a straight line (parts sum to 180) or around a point (sum to 360). parts: [{deg, label}]
export function anglesAt(parts, { around = false } = {}) {
  const cx = 200, cy = around ? 180 : 170, L = 140; let s = `<svg viewBox="0 0 400 ${around ? 360 : 210}">`;
  if (!around) s += `<line x1="${cx - L - 20}" y1="${cy}" x2="${cx + L + 20}" y2="${cy}" stroke="#161a33" stroke-width="6" stroke-linecap="round"/>`;
  let start = 0; const cols = ['#ff5a36', '#2b5cff', '#18a35d', '#8a4dff'];
  parts.forEach((p, i) => {
    const a0 = start * Math.PI / 180, a1 = (start + p.deg) * Math.PI / 180, r = 40 + i * 6;
    s += `<path d="M ${cx + Math.cos(a0) * r} ${cy - Math.sin(a0) * r} A ${r} ${r} 0 ${p.deg > 180 ? 1 : 0} 0 ${cx + Math.cos(a1) * r} ${cy - Math.sin(a1) * r}" fill="none" stroke="${cols[i % 4]}" stroke-width="4"/>`;
    const m = (a0 + a1) / 2, lr = r + 34; s += `<text x="${cx + Math.cos(m) * lr}" y="${cy - Math.sin(m) * lr + 8}" text-anchor="middle" font-size="22" ${F} fill="${cols[i % 4]}">${p.label}</text>`;
    start += p.deg;
    if (around || start < 180) s += `<line x1="${cx}" y1="${cy}" x2="${cx + Math.cos(a1) * L}" y2="${cy - Math.sin(a1) * L}" stroke="#161a33" stroke-width="6" stroke-linecap="round"/>`;
  });
  if (around) s += `<line x1="${cx}" y1="${cy}" x2="${cx + L}" y2="${cy}" stroke="#161a33" stroke-width="6" stroke-linecap="round"/>`;
  return s + `<circle cx="${cx}" cy="${cy}" r="6" fill="#161a33"/></svg>`;
}
// Triangle with angles A (bottom left) and B (bottom right) and labels for each corner.
export function triVis(A, B, labels = ['', '', '']) {
  const a = A * Math.PI / 180, b = B * Math.PI / 180, base = 1, h = base * Math.sin(a) * Math.sin(b) / Math.sin(a + b), px = h / Math.tan(a);
  const sc = Math.min(300 / base, 170 / h), ox = 50, oy = 220, P = [[ox, oy], [ox + base * sc, oy], [ox + px * sc, oy - h * sc]];
  let s = `<svg viewBox="0 0 400 250"><polygon points="${P.map(p => p.join(',')).join(' ')}" fill="#e8ecff" stroke="#161a33" stroke-width="5" stroke-linejoin="round"/>`;
  const C = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
  P.forEach((p, i) => { if (!labels[i]) return; const x = p[0] + (C[0] - p[0]) * 0.32, y = p[1] + (C[1] - p[1]) * 0.32 + 8; s += `<text x="${x}" y="${y}" text-anchor="middle" font-size="22" ${F} fill="#ff5a36">${labels[i]}</text>`; });
  return s + '</svg>';
}
// Rectangle with side labels (top and right).
export function rectVis(w, h, top, side, { fill = '#e8ecff' } = {}) {
  const sc = Math.min(260 / w, 150 / h), W = w * sc, H = h * sc, x = (360 - W) / 2, y = 30;
  return `<svg viewBox="0 0 400 ${H + 70}"><rect x="${x}" y="${y}" width="${W}" height="${H}" fill="${fill}" stroke="#161a33" stroke-width="5" rx="4"/><text x="${x + W / 2}" y="${y - 8}" text-anchor="middle" font-size="22" ${F}>${top}</text><text x="${x + W + 10}" y="${y + H / 2 + 8}" font-size="22" ${F}>${side}</text></svg>`;
}
