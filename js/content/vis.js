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
