// Small helpers shared by the maths files for the worlds beyond Mars. Every answer is calculated by code.
export const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
export const pick = a => a[Math.floor(Math.random() * a.length)];
export const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
export const th = x => Number(x).toLocaleString('en-AU', { maximumFractionDigits: 3 });
export const gcd = (a, b) => b ? gcd(b, a % b) : a;
export const money = c => '$' + (c / 100).toFixed(2);
/** correct answer first, then 3 distinct wrong answers (falls back to nearby numbers if the list runs short) */
export function four(correct, cands, fmt = th, allowNeg = false) {
  const out = []; const key = v => fmt(v);
  for (const c of cands) { if (out.length >= 3) break; if (c == null || (typeof c === 'number' && (!isFinite(c) || (!allowNeg && c < 0))) || key(c) === key(correct) || out.some(o => key(o) === key(c))) continue; out.push(c); }
  let k = 1; while (out.length < 3 && typeof correct === 'number') { const step = Number.isInteger(correct) ? Math.max(1, Math.round(Math.abs(correct) / 10)) : 0.1; const c = +(correct + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * step).toFixed(3); k++; if ((allowNeg || c >= 0) && key(c) !== key(correct) && !out.some(o => key(o) === key(c))) out.push(c); }
  return [fmt(correct), ...out.map(v => fmt(v))];
}
/** words: the correct word first, then three other words from the list */
export const fourW = (correct, all) => [correct, ...shuffle(all.filter(w => w !== correct)).slice(0, 3)];
/** a fixed-point decimal string with no trailing zeros, e.g. dec(3.40) = "3.4" */
export const an = w => (/^[aeiou]/i.test(w) ? 'an ' : 'a ') + w;
export const dec = (x, dp = 3) => th(+(+x).toFixed(dp));
const F = 'font-family="Fredoka,sans-serif" font-weight="600"';
/** a grid of squares with some shaded (cells = [[c, r], ...]) */
export function gridSq(cols, rows, cells, col = '#ffc22e') {
  const s = Math.min(36, 440 / cols, 220 / rows), W = cols * s, H = rows * s, x0 = (500 - W) / 2, y0 = 10; const on = new Set(cells.map(([c, r]) => c + ',' + r));
  let out = `<svg viewBox="0 0 500 ${H + 20}">`;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) out += `<rect x="${x0 + c * s}" y="${y0 + r * s}" width="${s}" height="${s}" fill="${on.has(c + ',' + r) ? col : '#fff'}" stroke="#9aa3c7" stroke-width="2"/>`;
  return out + '</svg>';
}
/** an L-shape made of two rectangles, with side labels */
export function lShape(A, B, C, D) {   // whole width A, whole height B, cut-out width C (top right), cut-out height D
  const k = Math.min(300 / A, 190 / B), w = A * k, h = B * k, cw = C * k, ch = D * k, x0 = 120, y0 = 20;
  const pts = [[x0, y0], [x0 + w - cw, y0], [x0 + w - cw, y0 + ch], [x0 + w, y0 + ch], [x0 + w, y0 + h], [x0, y0 + h]].map(p => p.join(',')).join(' ');
  return `<svg viewBox="0 0 500 ${h + 60}"><polygon points="${pts}" fill="#ffe08a" stroke="#161a33" stroke-width="3"/>
    <text x="${x0 + w / 2}" y="${y0 + h + 30}" text-anchor="middle" font-size="22" ${F}>${A} m</text><text x="${x0 - 10}" y="${y0 + h / 2}" text-anchor="end" font-size="22" ${F}>${B} m</text>
    <text x="${x0 + (w - cw) / 2}" y="${y0 - 4}" text-anchor="middle" font-size="20" ${F}>${A - C} m</text><text x="${x0 + w + 8}" y="${y0 + ch + (h - ch) / 2}" font-size="20" ${F}>${B - D} m</text></svg>`;
}
