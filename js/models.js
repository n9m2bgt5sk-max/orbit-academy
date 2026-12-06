// Chunky stylised models built in code: rocket, planets, Sprocket, scenery.
import { THREE, M, mesh, glowSprite } from './engine.js';

let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const dir = () => { const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u); return new THREE.Vector3(s * Math.cos(t), u, s * Math.sin(t)); };
function bumps(g, R, n, col, sz, flat) {
  for (let i = 0; i < n; i++) { const d = dir(); const m = mesh(new THREE.SphereGeometry(sz[0] + rnd() * sz[1], 18, 12), M(col)); m.position.copy(d.clone().multiplyScalar(R)); m.lookAt(d.clone().multiplyScalar(R * 3)); m.scale.set(1, 0.75 + rnd() * 0.4, flat); g.add(m); }
}
export const PAINTS = { red: '#ff5a36', blue: '#2b5cff', green: '#18a35d', violet: '#8a4dff', yellow: '#ffc22e', pink: '#ff7ab6', black: '#20243a' };
// Rare skins: never sold in the shop; earned through achievements and shown in the Album.
export const RARE_PAINTS = { gold: '#e8b923', galaxy: '#3b2a8a', redplanet: '#c1440e', moonglow: '#cfd6ff', ocean: '#1fb5d6' };
export const TRAILS = { cyan: '#5ef0ff', gold: '#ffc22e', pink: '#ff7ab6', green: '#7dff8a', rainbow: '#ffffff' };

export function buildRocket(ship = {}) {
  const g = new THREE.Group(); const paint = PAINTS[ship.paint] || RARE_PAINTS[ship.paint] || PAINTS.red;
  const body = new THREE.LatheGeometry([[0, -1.1], [0.55, -1.0], [0.68, -0.4], [0.66, 0.4], [0.5, 1.0], [0.25, 1.45], [0, 1.65]].map(([x, y]) => new THREE.Vector2(x, y)), 32);
  g.add(mesh(body, M('#f4f6ff', { r: 0.4 })));
  const nose = mesh(new THREE.SphereGeometry(0.3, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2), M(paint), 0, 1.36, 0); nose.scale.set(1, 1.1, 1); g.add(nose);
  const band = mesh(new THREE.CylinderGeometry(0.69, 0.69, 0.22, 32), M(paint), 0, -0.2, 0); g.add(band);
  const win = mesh(new THREE.CylinderGeometry(0.24, 0.24, 0.12, 24), M('#e8ecff', { metal: 0.3, r: 0.3 }), 0, 0.45, 0.6); win.rotation.x = Math.PI / 2; g.add(win);
  const glass = mesh(new THREE.SphereGeometry(0.18, 20, 12), M('#5ec8ff', { r: 0.1, e: 0x0a3a66 }), 0, 0.45, 0.62); glass.scale.z = 0.5; g.add(glass);
  for (let i = 0; i < 3; i++) { const a = i / 3 * Math.PI * 2; const fin = mesh(new THREE.BoxGeometry(0.12, 0.7, 0.55), M(paint), Math.sin(a) * 0.65, -0.85, Math.cos(a) * 0.65); fin.rotation.y = a; fin.rotation.x = 0; g.add(fin); }
  const nozzle = mesh(new THREE.CylinderGeometry(0.3, 0.42, 0.25, 24), M('#4f5677', { metal: 0.4, r: 0.4 }), 0, -1.2, 0); g.add(nozzle);
  if (ship.boosters) [-1, 1].forEach(s => { const b = mesh(new THREE.CapsuleGeometry(0.18, 0.7, 6, 16), M(paint), s * 0.85, -0.5, 0); g.add(b); });
  const flame = new THREE.Group(); flame.position.y = -1.35; g.add(flame);
  const fc = mesh(new THREE.ConeGeometry(0.3, 0.9, 20), M('#ffc22e', { e: 0xff8800, op: 0.9 }), 0, -0.4, 0); fc.rotation.x = Math.PI; flame.add(fc);
  const fi = mesh(new THREE.ConeGeometry(0.16, 0.55, 16), M('#ffffff', { e: 0xffffaa }), 0, -0.25, 0); fi.rotation.x = Math.PI; flame.add(fi);
  const gl = glowSprite(TRAILS[ship.trail] ? new THREE.Color(TRAILS[ship.trail]).getHex() : 0x5ef0ff, 2.2); gl.position.y = -0.4; flame.add(gl);
  g.userData.flame = flame;
  if (ship.shield) { const sh = mesh(new THREE.SphereGeometry(1.9, 28, 20), M('#5ef0ff', { op: 0.15, unique: true, e: 0x0a5a66 }), 0, 0.2, 0); sh.visible = false; g.add(sh); g.userData.shield = sh; }
  return g;
}
export function buildEarth(r = 1.6) {
  seed = 7; const e = new THREE.Group(); e.add(mesh(new THREE.SphereGeometry(r, 48, 32), M('#2f8cff', { r: 0.45 })));
  bumps(e, r * 0.95, 16, '#4cd964', [r * 0.19, r * 0.22], 0.3);
  const ice = mesh(new THREE.SphereGeometry(r * 0.35, 20, 12), M('#ffffff'), 0, r * 0.88, 0); ice.scale.y = 0.4; e.add(ice);
  const clouds = new THREE.Group(); bumps(clouds, r * 1.09, 22, '#ffffff', [r * 0.075, r * 0.09], 0.45); e.add(clouds); e.userData.clouds = clouds;
  const atm = glowSprite(0x7fc8ff, r * 3.1); atm.material.opacity = 0.35; e.add(atm);
  return e;
}
export function buildMoon(r = 0.5) {
  seed = 11; const m = new THREE.Group(); m.add(mesh(new THREE.SphereGeometry(r, 36, 24), M('#d7d9e0', { r: 0.9 })));
  for (let i = 0; i < 12; i++) { const d = dir(); const c = mesh(new THREE.SphereGeometry(r * (0.1 + rnd() * 0.14), 14, 10), M('#aeb2c0', { r: 0.95 })); c.position.copy(d.multiplyScalar(r * 0.97)); c.scale.setScalar(1); c.lookAt(0, 0, 0); c.scale.z = 0.3; m.add(c); }
  return m;
}
export function buildSun(r = 6) {
  const s = new THREE.Group(); s.add(mesh(new THREE.SphereGeometry(r, 40, 28), new THREE.MeshBasicMaterial({ color: 0xffd34d })));
  const g1 = glowSprite(0xffb52e, r * 5); s.add(g1); const g2 = glowSprite(0xffe08a, r * 2.8); s.add(g2);
  return s;
}
export function buildSprocket() {
  const g = new THREE.Group();
  const head = mesh(new THREE.BoxGeometry(0.9, 0.62, 0.6), M('#e8ecff', { r: 0.35 })); g.add(head);
  [[0.45, 0, 0], [-0.45, 0, 0]].forEach(([x]) => { const c = mesh(new THREE.CylinderGeometry(0.31, 0.31, 0.6, 20, 1, false, x > 0 ? 0 : Math.PI, Math.PI), M('#e8ecff', { r: 0.35 }), x, 0, 0); c.rotation.x = Math.PI / 2; c.rotation.y = 0; g.add(c); });
  const face = mesh(new THREE.BoxGeometry(0.95, 0.42, 0.05), M('#161a33', { r: 0.2 }), 0, 0, 0.3); g.add(face);
  [-0.2, 0.2].forEach(x => g.add(mesh(new THREE.SphereGeometry(0.07, 12, 8), M('#5ef0ff', { e: 0x2ad0e0 }), x, 0.04, 0.33)));
  const sm = mesh(new THREE.TorusGeometry(0.1, 0.022, 8, 16, Math.PI), M('#5ef0ff', { e: 0x2ad0e0 }), 0, -0.07, 0.33); sm.rotation.z = Math.PI; g.add(sm);
  g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3), M('#9aa3c7'), 0, 0.45, 0)); g.add(mesh(new THREE.SphereGeometry(0.08, 12, 8), M('#ff5a36', { e: 0x661100 }), 0, 0.62, 0));
  const base = mesh(new THREE.ConeGeometry(0.25, 0.35, 20), M('#2b5cff'), 0, -0.48, 0); base.rotation.x = Math.PI; g.add(base);
  const jet = glowSprite(0x5ef0ff, 0.7); jet.position.y = -0.7; g.add(jet);
  g.scale.setScalar(0.6); return g;
}
export function beacon(lit = false) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.35, 0.5, 0.3, 20), M('#4f5677'), 0, 0.15, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.12, 0.16, 1.6, 16), M('#e8ecff'), 0, 1.1, 0));
  const orb = mesh(new THREE.SphereGeometry(0.32, 24, 16), M(lit ? '#ffc22e' : '#6b7090', { e: lit ? 0xffa000 : 0x000000, unique: true }), 0, 2.1, 0); g.add(orb);
  const glow = glowSprite(0xffc22e, 3); glow.position.y = 2.1; glow.visible = lit; g.add(glow);
  g.userData.setLit = on => { orb.material.color.set(on ? '#ffc22e' : '#6b7090'); orb.material.emissive.set(on ? 0xffa000 : 0x000000); glow.visible = on; };
  return g;
}
export function tree(kind = 'gum') {
  const g = new THREE.Group();
  if (kind === 'palm') {
    for (let i = 0; i < 5; i++) { const s = mesh(new THREE.CylinderGeometry(0.13, 0.16, 0.5, 10), M('#a8743c'), Math.sin(i * 0.4) * 0.1 * i, 0.25 + i * 0.45, 0); s.rotation.z = -0.08 * i; g.add(s); }
    for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const l = mesh(new THREE.SphereGeometry(0.5, 12, 8), M('#2fbf5a'), Math.cos(a) * 0.6 + 0.2, 2.35, Math.sin(a) * 0.6); l.scale.set(1.4, 0.25, 0.55); l.rotation.y = -a; l.rotation.z = -0.3; g.add(l); }
  } else {
    g.add(mesh(new THREE.CylinderGeometry(0.14, 0.22, 1.4, 10), M('#e9e1d0'), 0, 0.7, 0));
    [[0, 1.8, 0, 0.8], [0.45, 1.5, 0.2, 0.55], [-0.4, 1.55, -0.1, 0.6], [0.1, 2.3, -0.1, 0.55]].forEach(([x, y, z, r]) => g.add(mesh(new THREE.SphereGeometry(r, 14, 10), M('#5aa86a'), x, y, z)));
  }
  return g;
}
export function rock(r = 0.5, col = '#8e8a9c') { const m = mesh(new THREE.DodecahedronGeometry(r, 0), M(col, { flat: true })); m.rotation.set(rnd() * 3, rnd() * 3, 0); m.scale.y = 0.7; return m; }
export function asteroid(r = 1) {
  const geo = new THREE.IcosahedronGeometry(r, 1); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const v = new THREE.Vector3().fromBufferAttribute(p, i); v.multiplyScalar(0.8 + Math.random() * 0.35); p.setXYZ(i, v.x, v.y, v.z); }
  geo.computeVertexNormals(); return mesh(geo, M(['#b59a7f', '#a08a78', '#c2a98c'][Math.floor(Math.random() * 3)], { flat: true, r: 0.85 }));
}

/* ---------- cosy-style scenery (original shapes: jagged leafy bushes, grass blades, speckled dirt) ---------- */
// A leafy clump with a jagged, star-like outline: every second point of a sphere is pushed outwards.
function spikyBlob(r, col) {
  const geo = new THREE.IcosahedronGeometry(r, 2).toNonIndexed(); const p = geo.attributes.position; const v = new THREE.Vector3();
  const key = x => Math.round(x * 1000);
  const push = new Map();
  for (let i = 0; i < p.count; i++) { v.fromBufferAttribute(p, i); const k = key(v.x) + ',' + key(v.y) + ',' + key(v.z); if (!push.has(k)) push.set(k, rnd() < 0.4 ? 1.22 + rnd() * 0.12 : 0.94); v.multiplyScalar(push.get(k)); v.y *= 0.82; p.setXYZ(i, v.x, v.y, v.z); }
  geo.computeVertexNormals(); return mesh(geo, M(col));
}
export function spikyBush(r = 1.2, berries = true, greens = ['#3f8f3a', '#4a9e3f', '#367f33']) {
  const g = new THREE.Group();
  const parts = [[0, r * 0.75, 0, r], [r * 0.7, r * 0.55, r * 0.2, r * 0.7], [-r * 0.65, r * 0.6, -r * 0.1, r * 0.75], [r * 0.1, r * 1.25, -r * 0.2, r * 0.6]];
  parts.forEach(([x, y, z, rr], i) => {
    const b = spikyBlob(rr, greens[i % 3]); b.position.set(x, y, z); b.rotation.y = rnd() * 6; g.add(b);
    if (berries) for (let k = 0; k < 4; k++) { const d = dir(); if (d.y < -0.2) d.y = -d.y; const be = mesh(new THREE.SphereGeometry(0.07 * r + 0.03, 8, 6), M('#e8413c')); be.position.set(x, y, z).addScaledVector(d, rr * 1.02); g.add(be); }
  });
  return g;
}
export function cosyTree(h = 3, trunk = '#7a5032', leaves = ['#3f8f3a', '#4a9e3f', '#367f33', '#4fa944']) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.18, 0.28, h * 0.55, 7), M(trunk), 0, h * 0.27, 0));
  [[0, h * 0.62, 0, h * 0.34], [h * 0.2, h * 0.5, h * 0.05, h * 0.24], [-h * 0.2, h * 0.52, -h * 0.05, h * 0.25], [0, h * 0.85, 0, h * 0.22]].forEach(([x, y, z, r], i) => { const b = spikyBlob(r, leaves[i % leaves.length]); b.position.set(x, y, z); g.add(b); });
  return g;
}
export function mushroom(s = 1, col = '#e8513f') {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.06 * s, 0.08 * s, 0.25 * s, 8), M('#f4ece0'), 0, 0.12 * s, 0));
  const cap = mesh(new THREE.SphereGeometry(0.17 * s, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), M(col), 0, 0.22 * s, 0); g.add(cap);
  return g;
}
export function logPile() {
  const g = new THREE.Group(); const geo = new THREE.CylinderGeometry(0.28, 0.28, 2, 12);
  const rows = [[-0.9, -0.3, 0.3, 0.9], [-0.6, 0, 0.6], [-0.3, 0.3]];
  rows.forEach((row, ri) => row.forEach(x => {
    const l = mesh(geo, M(ri % 2 ? '#8a5a35' : '#7d5130'), x * 1.0, 0.28 + ri * 0.5, 0); l.rotation.x = Math.PI / 2; g.add(l);
    const end = mesh(new THREE.CircleGeometry(0.24, 12), M('#d9a96a'), x, 0.28 + ri * 0.5, 1.01); g.add(end);
    const ring = mesh(new THREE.RingGeometry(0.1, 0.13, 12), M('#b9824a'), x, 0.28 + ri * 0.5, 1.015); g.add(ring);
  }));
  return g;
}
// Thousands of grass blades in one draw call. inside(x,z) says where grass may grow.
export function grassBlades(n, R, inside, cols = ['#3d9a37', '#4caf45', '#2f8a33'], hy = () => 0.1, tall = 1) {
  const g = new THREE.Group(); const geo = new THREE.ConeGeometry(0.07, 0.55, 3); geo.translate(0, 0.27, 0);
  cols.forEach((c, ci) => {
    const im = new THREE.InstancedMesh(geo, M(c), Math.ceil(n / cols.length)); const o = new THREE.Object3D(); let k = 0;
    for (let tries = 0; tries < n * 4 && k < im.count; tries++) {
      const a = rnd() * 6.283, r = Math.sqrt(rnd()) * R, x = Math.cos(a) * r, z = Math.sin(a) * r; if (!inside(x, z)) continue;
      o.position.set(x, hy(x, z), z); o.rotation.set((rnd() - 0.5) * 0.4, rnd() * 3, (rnd() - 0.5) * 0.4); o.scale.set(1, (0.6 + rnd() * 0.9) * tall, 1); o.updateMatrix(); im.setMatrixAt(k++, o.matrix);
    }
    im.count = k; g.add(im);
  });
  return g;
}
// A flat dirt clearing with a wobbly edge and darker speckles.
export function speckles(n, place, col, size = 0.12, hy = () => 0) {
  const im = new THREE.InstancedMesh(new THREE.CircleGeometry(size, 7), M(col), n); const o = new THREE.Object3D();
  for (let i = 0; i < n; i++) { const [x, z] = place(); o.position.set(x, hy(x, z) + 0.03, z); o.rotation.set(-Math.PI / 2, 0, rnd() * 3); o.scale.set(0.8 + rnd() * 0.7, 0.45 + rnd() * 0.25, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
  return im;
}
export function dirtPatch(R, col = '#ad7a44', speck = '#9c6b3b') {
  const g = new THREE.Group(); const sh = new THREE.Shape();
  for (let i = 0; i <= 48; i++) { const a = i / 48 * Math.PI * 2, r = R * (1 + Math.sin(a * 3) * 0.06 + Math.sin(a * 7 + 1) * 0.03); i ? sh.lineTo(Math.cos(a) * r, Math.sin(a) * r) : sh.moveTo(Math.cos(a) * r, Math.sin(a) * r); }
  const d = mesh(new THREE.ShapeGeometry(sh), M(col)); d.rotation.x = -Math.PI / 2; g.add(d);
  const sg = new THREE.CircleGeometry(0.12, 7); const im = new THREE.InstancedMesh(sg, M(speck), Math.round(R * R * 1.6)); const o = new THREE.Object3D();
  for (let i = 0; i < im.count; i++) { const a = rnd() * 6.283, r = Math.sqrt(rnd()) * R * 0.95; o.position.set(Math.cos(a) * r, 0.01, Math.sin(a) * r); o.rotation.set(-Math.PI / 2, 0, rnd() * 3); o.scale.set(0.8 + rnd() * 0.7, 0.45 + rnd() * 0.25, 1); o.updateMatrix(); im.setMatrixAt(i, o.matrix); }
  g.add(im); return g;
}

/* ---------- island extras (cosy style) ---------- */
export function cosyPalm(h = 4) {
  const g = new THREE.Group(); const lean = 0.18 + rnd() * 0.12; let x = 0, y = 0;
  for (let i = 0; i < 7; i++) { const s = mesh(new THREE.CylinderGeometry(0.16 - i * 0.008, 0.2 - i * 0.008, h / 7 + 0.05, 7), M(i % 2 ? '#9a6b3f' : '#8a5e37'), x, y + h / 14, 0); s.rotation.z = -lean * (i / 7); g.add(s); x += Math.sin(lean * i / 7) * h / 7; y += h / 7; }
  for (let i = 0; i < 7; i++) {
    const a = i / 7 * Math.PI * 2 + rnd() * 0.3; const sh = new THREE.Shape(); const L = 1.9 + rnd() * 0.4;
    sh.moveTo(0, 0); for (let k = 1; k <= 6; k++) { const u = k / 6; sh.lineTo(u * L, 0.32 * Math.sin(Math.PI * u) + (k % 2 ? 0.12 : 0)); } for (let k = 5; k >= 1; k--) { const u = k / 6; sh.lineTo(u * L, -0.32 * Math.sin(Math.PI * u) - (k % 2 ? 0.12 : 0)); }
    const f = mesh(new THREE.ShapeGeometry(sh), M(i % 2 ? '#3f9a3a' : '#4caf45', { side: THREE.DoubleSide })); f.position.set(x, y, 0); f.rotation.set(-Math.PI / 2, 0, 0);
    const piv = new THREE.Group(); piv.position.set(x, y, 0); piv.rotation.y = a; f.position.set(0, 0, 0); const tilt = new THREE.Group(); tilt.rotation.z = -0.45; tilt.add(f); piv.add(tilt); g.add(piv);
  }
  for (let i = 0; i < 3; i++) g.add(mesh(new THREE.SphereGeometry(0.15, 8, 6), M('#7a5a2e'), x + Math.cos(i * 2) * 0.18, y - 0.15, Math.sin(i * 2) * 0.18));
  return g;
}
export function driftwood(L = 2) {
  const g = new THREE.Group(); const l = mesh(new THREE.CylinderGeometry(0.12, 0.17, L, 7), M('#c9b49a'), 0, 0.12, 0); l.rotation.z = Math.PI / 2; g.add(l);
  const b = mesh(new THREE.CylinderGeometry(0.05, 0.08, L * 0.35, 6), M('#bfa98d'), L * 0.15, 0.25, 0.15); b.rotation.set(0.6, 0, Math.PI / 2 - 0.5); g.add(b);
  return g;
}
export function rockPool(r = 1.2) {
  const g = new THREE.Group();
  const w = mesh(new THREE.CircleGeometry(r, 18), M('#3fb3c9'), 0, 0.04, 0); w.rotation.x = -Math.PI / 2; g.add(w);
  const w2 = mesh(new THREE.CircleGeometry(r * 0.55, 14), M('#5fd0e0'), 0.15, 0.05, -0.1); w2.rotation.x = -Math.PI / 2; g.add(w2);
  const n = 9; for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2; const s = rock(0.28 + rnd() * 0.22, ['#9b9aa6', '#8a8996', '#b1b0bb'][i % 3]); s.position.set(Math.cos(a) * r * 1.05, 0.12, Math.sin(a) * r * 1.05); g.add(s); }
  const star = mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.04, 5), M('#ff7a4d'), -0.3, 0.07, 0.2); g.add(star);
  return g;
}
export function shell(kind = 0) {
  const g = new THREE.Group(); const col = ['#ffd9c2', '#fff1d6', '#ffc2cf'][kind % 3];
  if (kind % 2) { const s = mesh(new THREE.ConeGeometry(0.1, 0.28, 7), M(col), 0, 0.06, 0); s.rotation.z = Math.PI / 2; g.add(s); }
  else { const s = mesh(new THREE.SphereGeometry(0.16, 10, 6, 0, Math.PI), M(col), 0, 0.02, 0); s.rotation.x = -Math.PI / 2; s.scale.set(1, 1, 0.45); g.add(s); }
  return g;
}
// A little crab that scuttles sideways. Returns the group; call g.userData.step(t, dt) every frame.
export function crab() {
  const g = new THREE.Group(); const red = M('#e8573c');
  const body = mesh(new THREE.SphereGeometry(0.22, 12, 8), red, 0, 0.18, 0); body.scale.set(1.3, 0.6, 1); g.add(body);
  [-1, 1].forEach(s => {
    g.add(mesh(new THREE.SphereGeometry(0.04, 6, 4), M('#20243a'), 0.08 * s, 0.32, 0.17));
    const claw = mesh(new THREE.SphereGeometry(0.09, 8, 6), red, 0.33 * s, 0.2, 0.16); claw.scale.set(1, 0.7, 1.2); g.add(claw);
    for (let k = 0; k < 3; k++) { const l = mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.22, 4), red, 0.28 * s, 0.1, -0.12 + k * 0.1); l.rotation.z = 0.9 * s; g.add(l); }
  });
  return g;
}
export function starfish(col = '#ff7a4d') {
  const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.06, 0.08, 0.05, 10), M(col), 0, 0.03, 0));
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const arm = mesh(new THREE.ConeGeometry(0.06, 0.22, 5), M(col), Math.cos(a) * 0.12, 0.03, Math.sin(a) * 0.12); arm.rotation.set(0, -a, -Math.PI / 2); g.add(arm); }
  return g;
}
// small flower: stem and a flat five-petal head
export function flower(col = '#ff7ab6') {
  const g = new THREE.Group(); g.add(mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.4, 4), M('#2f8a33'), 0, 0.2, 0));
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const p = mesh(new THREE.SphereGeometry(0.07, 6, 4), M(col), Math.cos(a) * 0.07, 0.42, Math.sin(a) * 0.07); p.scale.y = 0.4; g.add(p); }
  g.add(mesh(new THREE.SphereGeometry(0.04, 6, 4), M('#ffd23a'), 0, 0.44, 0)); return g;
}
// ground fern: jagged fronds arching up and out from the middle
export function cosyFern(s = 1) {
  const g = new THREE.Group(); const n = 7;
  for (let i = 0; i < n; i++) {
    const a = i / n * Math.PI * 2 + rnd() * 0.4, L = (0.9 + rnd() * 0.4) * s; const sh = new THREE.Shape();
    sh.moveTo(0, 0); for (let k = 1; k <= 7; k++) { const u = k / 7; sh.lineTo(u * L, 0.22 * s * Math.sin(Math.PI * u) + (k % 2 ? 0.08 * s : 0)); } for (let k = 6; k >= 1; k--) { const u = k / 7; sh.lineTo(u * L, -0.22 * s * Math.sin(Math.PI * u) - (k % 2 ? 0.08 * s : 0)); }
    const f = mesh(new THREE.ShapeGeometry(sh), M(i % 2 ? '#2f8a3a' : '#3c9f45', { side: THREE.DoubleSide })); f.rotation.x = -Math.PI / 2;
    const tilt = new THREE.Group(); tilt.rotation.z = 0.7 + rnd() * 0.3; tilt.add(f); const piv = new THREE.Group(); piv.rotation.y = a; piv.position.y = 0.05; piv.add(tilt); g.add(piv);
  }
  return g;
}
export function buildMars(r = 0.6) {
  seed = 13; const m = new THREE.Group(); m.add(mesh(new THREE.SphereGeometry(r, 40, 28), M('#d9643a', { r: 0.85 })));
  bumps(m, r * 0.95, 10, '#a8452a', [r * 0.14, r * 0.14], 0.4);
  bumps(m, r * 0.97, 8, '#e88a5a', [r * 0.1, r * 0.1], 0.35);
  const cap = mesh(new THREE.SphereGeometry(r * 0.32, 20, 12), M('#ffffff'), 0, r * 0.9, 0); cap.scale.y = 0.35; m.add(cap);
  const atm = glowSprite(0xffb08a, r * 2.8); atm.material.opacity = 0.25; m.add(atm);
  return m;
}

/** Every other world, for flights, skies and the Album. Banded giants, ringed Saturn and Uranus, cratered small worlds. */
export function buildPlanet(name, r = 0.6) {
  const g = new THREE.Group(); seed = name.length * 7 + 3;
  const banded = (cols) => { const c = document.createElement('canvas'); c.width = 8; c.height = 128; const x = c.getContext('2d');
    cols.forEach((col, i) => { x.fillStyle = col; x.fillRect(0, i * 128 / cols.length, 8, 128 / cols.length + 1); });
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return new THREE.MeshLambertMaterial({ map: t }); };
  const ring = (inner, outer, col, op) => { const m = new THREE.Mesh(new THREE.RingGeometry(r * inner, r * outer, 64), new THREE.MeshBasicMaterial({ color: col, side: THREE.DoubleSide, transparent: true, opacity: op })); m.rotation.x = Math.PI / 2 - 0.45; g.add(m); return m; };
  if (name === 'mercury') { g.add(mesh(new THREE.SphereGeometry(r, 36, 24), M('#9b948a', { r: 0.95 }))); bumps(g, r * 0.97, 14, '#7c766d', [r * 0.08, r * 0.12], 0.3); }
  else if (name === 'venus') { g.add(mesh(new THREE.SphereGeometry(r, 36, 24), M('#f0c878', { r: 0.7 }))); bumps(g, r * 1.0, 10, '#f7dca0', [r * 0.15, r * 0.15], 0.25); const a = glowSprite(0xffe2a0, r * 2.9); a.material.opacity = 0.35; g.add(a); }
  else if (name === 'jupiter') { g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), banded(['#e9d8b4', '#c48a5a', '#f2e6c8', '#b9774a', '#ead9b8', '#cf9a6a', '#f4ead2', '#b07450', '#e8d6b0']))); const spot = mesh(new THREE.SphereGeometry(r * 0.16, 16, 10), M('#c2563a'), 0, -r * 0.3, r * 0.92); spot.scale.set(1.5, 0.8, 0.4); g.add(spot); }
  else if (name === 'saturn') { g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 48, 32), banded(['#f1deb0', '#e2c58c', '#f4e4bc', '#d9b97e', '#efdcab', '#e5c995']))); ring(1.3, 1.7, 0xe8d2a0, 0.85); ring(1.75, 2.25, 0xd9c08c, 0.7); }
  else if (name === 'uranus') { g.add(mesh(new THREE.SphereGeometry(r, 40, 28), M('#a9e4ea', { r: 0.6 }))); const rg = ring(1.5, 1.6, 0xc8d8e0, 0.4); rg.rotation.x = 0.1; g.rotation.z = 1.7; }
  else if (name === 'neptune') { g.add(new THREE.Mesh(new THREE.SphereGeometry(r, 40, 28), banded(['#4a74e8', '#3f66d8', '#5a84f0', '#3a5ccc', '#4f7ae8']))); const spot = mesh(new THREE.SphereGeometry(r * 0.12, 14, 10), M('#2a3f9a'), r * 0.2, r * 0.2, r * 0.93); spot.scale.set(1.5, 0.8, 0.4); g.add(spot); }
  else if (name === 'pluto') { g.add(mesh(new THREE.SphereGeometry(r, 36, 24), M('#d9c0a4', { r: 0.9 }))); const heart = mesh(new THREE.SphereGeometry(r * 0.35, 18, 12), M('#f6efe6'), 0, -r * 0.1, r * 0.82); heart.scale.z = 0.4; g.add(heart); bumps(g, r * 0.98, 6, '#8a4a36', [r * 0.12, r * 0.12], 0.3); }
  else if (name === 'charon') { g.add(mesh(new THREE.SphereGeometry(r, 30, 20), M('#a9a8a6', { r: 0.95 }))); const cap = mesh(new THREE.SphereGeometry(r * 0.4, 16, 10), M('#7a4a3a'), 0, r * 0.85, 0); cap.scale.y = 0.35; g.add(cap); }
  else { g.add(mesh(new THREE.SphereGeometry(r, 30, 20), M('#cccccc'))); }
  return g;
}
