// Chunky stylised models built in code: rocket, planets, Sprocket, scenery.
import { THREE, M, mesh, glowSprite } from './engine.js';

let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const dir = () => { const u = rnd() * 2 - 1, t = rnd() * Math.PI * 2, s = Math.sqrt(1 - u * u); return new THREE.Vector3(s * Math.cos(t), u, s * Math.sin(t)); };
function bumps(g, R, n, col, sz, flat) {
  for (let i = 0; i < n; i++) { const d = dir(); const m = mesh(new THREE.SphereGeometry(sz[0] + rnd() * sz[1], 18, 12), M(col)); m.position.copy(d.clone().multiplyScalar(R)); m.lookAt(d.clone().multiplyScalar(R * 3)); m.scale.set(1, 0.75 + rnd() * 0.4, flat); g.add(m); }
}
export const PAINTS = { red: '#ff5a36', blue: '#2b5cff', green: '#18a35d', violet: '#8a4dff', yellow: '#ffc22e', pink: '#ff7ab6', black: '#20243a' };
export const TRAILS = { cyan: '#5ef0ff', gold: '#ffc22e', pink: '#ff7ab6', green: '#7dff8a', rainbow: '#ffffff' };

export function buildRocket(ship = {}) {
  const g = new THREE.Group(); const paint = PAINTS[ship.paint] || PAINTS.red;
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
