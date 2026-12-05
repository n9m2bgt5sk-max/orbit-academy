// Where things really are today. Planets: NASA JPL "Keplerian elements for approximate positions"
// (valid 1800 to 2050). Moon: truncated series from Jean Meeus, Astronomical Algorithms, ch. 47.
// All worked out on the iPad, so no internet is needed.
const rad = Math.PI / 180;
export const PLANETS = [
  // name, a (AU), e, L0, longPeri0, Ldot (deg/century), periDot, colour, size
  ['Mercury', 0.38709927, 0.20563593, 252.25032350, 77.45779628, 149472.67411175, 0.16047689, '#b8b2a8', 4],
  ['Venus', 0.72333566, 0.00677672, 181.97909950, 131.60246718, 58517.81538729, 0.00268329, '#f2c97a', 6],
  ['Earth', 1.00000261, 0.01671123, 100.46457166, 102.93768193, 35999.37244981, 0.32327364, '#2f8cff', 6.5],
  ['Mars', 1.52371034, 0.09339410, -4.55343205, -23.94362959, 19140.30268499, 0.44441088, '#e0623a', 5],
  ['Jupiter', 5.20288700, 0.04838624, 34.39644051, 14.72847983, 3034.74612775, 0.21252668, '#e0b07a', 11],
  ['Saturn', 9.53667594, 0.05386179, 49.95424423, 92.59887831, 1222.49362201, -0.41897216, '#efd59a', 9.5],
  ['Uranus', 19.18916464, 0.04725744, 313.23810451, 170.95427630, 428.48202785, 0.40805281, '#8fe0e6', 8],
  ['Neptune', 30.06992276, 0.00859048, -55.12002969, 44.96476227, 218.45945325, -0.32241464, '#5f86ff', 8],
  ['Pluto', 39.48211675, 0.24882730, 238.92903833, 224.06891629, 145.20780515, -0.04062942, '#c9a98a', 3.5],
];
const T = date => (date.getTime() / 864e5 + 2440587.5 - 2451545) / 36525;
const norm = d => ((d % 360) + 360) % 360;
/** heliocentric ecliptic positions (in-plane), AU and radians */
export function planets(date = new Date()) {
  const t = T(date);
  return PLANETS.map(([name, a, e, L0, w0, Ld, wd, colour, size]) => {
    const L = L0 + Ld * t, w = w0 + wd * t; let M = norm(L - w); if (M > 180) M -= 360; M *= rad;
    let E = M; for (let k = 0; k < 15; k++) E -= (E - e * Math.sin(E) - M) / (1 - e * Math.cos(E));
    const nu = 2 * Math.atan2(Math.sqrt(1 + e) * Math.sin(E / 2), Math.sqrt(1 - e) * Math.cos(E / 2));
    const r = a * (1 - e * Math.cos(E)), lon = nu + w * rad;
    return { name, a, r, lon, x: r * Math.cos(lon), y: r * Math.sin(lon), colour, size };
  });
}
/** geocentric Moon: ecliptic longitude/latitude (radians) and distance (km) */
export function moon(date = new Date()) {
  const t = T(date);
  const Lp = 218.3164477 + 481267.88123421 * t, D = (297.8501921 + 445267.1114034 * t) * rad,
    M = (357.5291092 + 35999.0502909 * t) * rad, Mp = (134.9633964 + 477198.8675055 * t) * rad, F = (93.2720950 + 483202.0175233 * t) * rad;
  const E = 1 - 0.002516 * t;
  const lonTerms = [[6288774, 0, 0, 1, 0], [1274027, 2, 0, -1, 0], [658314, 2, 0, 0, 0], [213618, 0, 0, 2, 0], [-185116, 0, 1, 0, 0], [-114332, 0, 0, 0, 2],
    [58793, 2, 0, -2, 0], [57066, 2, -1, -1, 0], [53322, 2, 0, 1, 0], [45758, 2, -1, 0, 0], [-40923, 0, 1, -1, 0], [-34720, 1, 0, 0, 0], [-30383, 0, 1, 1, 0], [15327, 2, 0, 0, -2], [10980, 0, 0, 1, -2], [10675, 4, 0, -1, 0]];
  const distTerms = [[-20905355, 0, 0, 1, 0], [-3699111, 2, 0, -1, 0], [-2955968, 2, 0, 0, 0], [-569925, 0, 0, 2, 0], [48888, 0, 1, 0, 0], [-3149, 0, 0, 0, 2],
    [246158, 2, 0, -2, 0], [-152138, 2, -1, -1, 0], [-170733, 2, 0, 1, 0], [-204586, 2, -1, 0, 0], [-129620, 0, 1, -1, 0], [108743, 1, 0, 0, 0], [104755, 0, 1, 1, 0], [10321, 2, 0, 0, -2], [79661, 0, 0, 1, -2], [-34782, 4, 0, -1, 0]];
  const latTerms = [[5128122, 0, 0, 0, 1], [280602, 0, 0, 1, 1], [277693, 0, 0, 1, -1], [173237, 2, 0, 0, -1], [55413, 2, 0, -1, 1], [46271, 2, 0, -1, -1], [32573, 2, 0, 0, 1], [17198, 0, 0, 2, 1]];
  const arg = ([, d, m, mp, f]) => d * D + m * M + mp * Mp + f * F;
  const ecc = m => (Math.abs(m) === 1 ? E : Math.abs(m) === 2 ? E * E : 1);
  let sl = 0, sr = 0, sb = 0;
  for (const k of lonTerms) sl += k[0] * ecc(k[2]) * Math.sin(arg(k));
  for (const k of distTerms) sr += k[0] * ecc(k[2]) * Math.cos(arg(k));
  for (const k of latTerms) sb += k[0] * ecc(k[2]) * Math.sin(arg(k));
  return { lon: norm(Lp + sl / 1e6) * rad, lat: (sb / 1e6) * rad, km: 385000.56 + sr / 1000 };
}
/** geocentric Sun longitude (radians) and distance (AU) */
export function sun(date = new Date()) {
  const e = planets(date)[2]; return { lon: (e.lon + Math.PI) % (2 * Math.PI), au: e.r };
}
export const AU_KM = 149597870.7;
export function distanceKm(a, b) { return Math.hypot(a.x - b.x, a.y - b.y) * AU_KM; }
/** Moon phase name from Sun-Moon elongation */
export function moonPhase(date = new Date()) {
  const el = norm((moon(date).lon - sun(date).lon) / rad);
  const names = ['New Moon', 'Waxing crescent', 'First quarter', 'Waxing gibbous', 'Full Moon', 'Waning gibbous', 'Last quarter', 'Waning crescent'];
  return { elongation: el, name: names[Math.round(el / 45) % 8], lit: (1 - Math.cos(el * rad)) / 2 };
}
/** Top-down "Today's sky" SVG. Sun in the centre, directions true, distances squeezed (log scale). */
export function skySVG(date = new Date(), w = 520, h = 520) {
  const P = planets(date); const cx = w / 2, cy = h / 2, R0 = Math.min(w, h) / 2 - 24;
  const f = r => 26 + (R0 - 26) * Math.log(1 + r / 0.25) / Math.log(1 + 40 / 0.25);
  let s = `<svg viewBox="0 0 ${w} ${h}" style="background:#0b1238;border-radius:22px"><circle cx="${cx}" cy="${cy}" r="24" fill="#ffc22e" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="14" fill="#ffc22e"/>`;
  P.forEach(p => { s += `<circle cx="${cx}" cy="${cy}" r="${f(p.a)}" fill="none" stroke="#fff" stroke-opacity=".13"/>`; });
  const m = moon(date); const E = P[2];
  P.forEach(p => { const x = cx + f(p.r) * Math.cos(p.lon), y = cy - f(p.r) * Math.sin(p.lon);
    s += `<circle cx="${x}" cy="${y}" r="${p.size}" fill="${p.colour}"/><text x="${x + p.size + 4}" y="${y + 4}" fill="#e8ecff" font-size="13" font-family="Nunito" style="paint-order:stroke;stroke:#0b1238;stroke-width:4px">${p.name}</text>`;
    if (p.name === 'Earth') { const mx = x + 16 * Math.cos(m.lon), my = y - 16 * Math.sin(m.lon); s += `<line x1="${x}" y1="${y}" x2="${mx}" y2="${my}" stroke="#ffffff66" stroke-dasharray="2 2"/><circle cx="${mx}" cy="${my}" r="3" fill="#d7d9e0"/>`; }
  });
  return s + `<text x="12" y="${h - 12}" fill="#aeb6dc" font-size="12" font-family="Nunito">Sun in the middle. Directions are true for today; distances are squeezed.</text></svg>`;
}
