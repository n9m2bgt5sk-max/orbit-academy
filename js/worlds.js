// Shared scenery for the worlds beyond Mars. The worlds themselves are described in worlddata.js.
import { THREE, gradientSky, starField, glowSprite, lights, mesh, M } from './engine.js';
import { buildSun, buildPlanet, rock } from './models.js';
export { ORDER, WORLDS, READY } from './worlddata.js';

/* ---------- shared scenery ---------- */
/** sky, fog, light and far-away objects for a world. Returns a list of animation functions. */
export function worldSky(scene, E) {
  const anim = [];
  if (E.space) { scene.background = new THREE.Color('#05060f'); scene.add(starField(1800, 300, 1.6)); }
  else { scene.background = new THREE.Color(E.fog ? E.fog[0] : E.sky[1]); scene.add(gradientSky(E.sky[0], E.sky[1])); if (E.fog) scene.fog = new THREE.Fog(E.fog[0], E.fog[1], E.fog[2]); }
  lights(scene, E.light);
  for (const o of E.sky3d || []) {
    if (o.kind === 'sun') { const s = buildSun(o.size * 0.35); s.position.set(...o.at); scene.add(s); }
    else if (o.kind === 'haze') { const s = glowSprite(o.col, o.size); s.position.set(...o.at); s.material.opacity = 0.7; scene.add(s); }
    else if (o.kind === 'planet') { const pl = buildPlanet(o.name, o.size); pl.position.set(...o.at); scene.add(pl); anim.push((t, dt) => { pl.rotation.y += dt * 0.03; }); }
  }
  return anim;
}
/** world-flavoured extras that stand away from the play area: z0..z1 is the strip to fill, keepX the half-width to keep clear */
export function worldExtras(scene, E, list, { z0 = -150, z1 = 18, keepX = 10, hub = false, farOnly = false } = {}) {
  const anim = []; const R = (a, b) => a + Math.random() * (b - a);
  for (const x of list || []) {
    if (x === 'cloudsea') {   // puffy cloud tops below the floating deck
      for (let i = 0; i < 70; i++) { const a = Math.random() * 6.28, r = hub ? R(30, 120) : R(14, 90); const c = mesh(new THREE.SphereGeometry(R(3, 7), 12, 8), M(['#fff6dc', '#ffeec0', '#fbe3a8'][i % 3]), Math.cos(a) * r, R(-7, -3), hub ? Math.sin(a) * r : R(z0, z1)); c.scale.y = 0.45; scene.add(c); }
      for (let i = 0; i < 18; i++) { const d = glowSprite(0xfff2cc, R(6, 12)); d.material.opacity = 0.35; scene.add(d); const ph = R(0, 100), y = R(0, 12), z = hub ? R(-60, 60) : R(z0, z1); anim.push(t => { d.position.set(((t * 2 + ph * 7) % 140) - 70, y, z); }); }
    }
    if (x === 'volcano' || x === 'bigvolcano') {   // shield volcanoes on the horizon
      const big = x === 'bigvolcano';
      [[-70, -160, 1.2], [80, -170, 1], [10, -200, 1.6]].forEach(([vx, vz, s], i) => { if (!big && i === 2) return; const h = (big && i === 2 ? 34 : 16) * s; const v = mesh(new THREE.CylinderGeometry(4 * s, 46 * s, h, 20), M(E.G.rim, { flat: true }), vx * (big && i === 2 ? 0 : 1), h / 2 - 1, vz); scene.add(v);
        const glow = glowSprite(0xff7a2e, 10 * s); glow.position.set(vx * (big && i === 2 ? 0 : 1), h + 1, vz); glow.material.opacity = 0.6; scene.add(glow); });
      if (!farOnly && !hub) for (let i = 0; i < 10; i++) { const fl = mesh(new THREE.BoxGeometry(R(1, 2), 0.06, R(8, 18)), M('#ff7a2e', { e: 0xff4400, unique: true }), (Math.random() < 0.5 ? -1 : 1) * R(keepX + 6, 45), 0.05, R(z0, z1 - 20)); fl.rotation.y = R(-0.5, 0.5); scene.add(fl);
        anim.push(t => { fl.material.emissiveIntensity = 0.7 + Math.sin(t * 2 + i) * 0.3; }); }   // glowing lava cracks, well away from the track
    }
    if (x === 'lineae') {   // Europa's long reddish-brown cracks running across the white ice
      for (let i = 0; i < (hub ? 14 : 22); i++) { const side = Math.random() < 0.5 ? -1 : 1; const len = R(20, 60); const ln = mesh(new THREE.BoxGeometry(R(0.4, 1.2), 0.04, len), M(['#b07450', '#9a5a3a', '#c48a5a'][i % 3]), hub ? R(-60, 60) : side * R(keepX + 10, 50), 0.04, hub ? R(-60, 60) : R(z0, z1)); ln.rotation.y = hub ? R(-1.2, 1.2) : R(-0.25, 0.25);   // in a zone the cracks run alongside the track, never across it
        if (hub && Math.hypot(ln.position.x, ln.position.z) < 22) continue; scene.add(ln); }
      for (let i = 0; i < 12; i++) { const r = R(3, 9), sx = (Math.random() < 0.5 ? -1 : 1); const ridge = mesh(new THREE.ConeGeometry(r, R(2, 5), 6), M('#eef2f8', { flat: true }), sx * R(keepX + 25, 90), 0, hub ? R(-90, 90) : R(z0 - 20, z1)); ridge.scale.z = 3; ridge.rotation.y = R(-0.4, 0.4); if (hub && Math.abs(ridge.position.x) < 40 && Math.abs(ridge.position.z) < 40) continue; scene.add(ridge); }
    }
    if (x === 'dunes') {   // long dark dunes of Titan, lined up by the wind, well away from the play area
      for (let i = 0; i < 16; i++) { const sx = Math.random() < 0.5 ? -1 : 1; const d = mesh(new THREE.SphereGeometry(1, 16, 8), M(['#5e3e24', '#6e4a2c', '#674529'][i % 3], { flat: true }), sx * R(keepX + 14, 80), -0.5, hub ? R(-90, 90) : R(z0 - 20, z1)); d.scale.set(R(5, 9), R(2, 4), R(25, 45)); if (hub && Math.abs(d.position.x) < 35 && Math.abs(d.position.z) < 35) continue; scene.add(d); }
    }
    if (x === 'lake') {   // a dark, glassy lake of liquid methane under the zipline, with a far shore
      const lk = mesh(new THREE.CircleGeometry(80, 48), M('#2a2f3e', { r: 0.15, metal: 0.3 }), 0, 0.06, -60); lk.rotation.x = -Math.PI / 2; scene.add(lk);
      for (let i = 0; i < 30; i++) { const w = mesh(new THREE.PlaneGeometry(R(2, 6), 0.12), M('#c98a44', { e: 0x6a4010, unique: true, op: 0.6 }), R(-40, 40), 0.08, R(z0, z1)); w.rotation.x = -Math.PI / 2; scene.add(w); const ph = R(0, 6); anim.push(t => { w.material.opacity = 0.3 + 0.3 * Math.sin(t * 1.5 + ph); }); }
    }
    if (x === 'bigcliff') {   // a gigantic cliff wall far away (Verona Rupes), with stripes of darker ice
      const w = mesh(new THREE.BoxGeometry(220, 70, 6), M(E.G.rim, { flat: true }), 0, 34, z0 - 40); scene.add(w);
      for (let k = 0; k < 6; k++) scene.add(mesh(new THREE.BoxGeometry(222, 2, 6.4), M(k % 2 ? E.G.floor : E.G.speck), 0, 8 + k * 10, z0 - 40));
      for (let i = 0; i < 10; i++) { const r = mesh(new THREE.ConeGeometry(R(4, 10), R(10, 30), 5), M(E.G.rim, { flat: true }), R(-100, 100), 5, z0 - 36 + R(-4, 4)); scene.add(r); }
    }
    if (x === 'cantaloupe') {   // Triton's dimpled "cantaloupe" ground: rows of low round bumps, away from the track
      for (let i = 0; i < 90; i++) { const sx = Math.random() < 0.5 ? -1 : 1; const d = mesh(new THREE.SphereGeometry(R(1.5, 3), 10, 6), M(i % 2 ? E.G.rim : E.G.far, { flat: true }), hub ? R(-80, 80) : sx * R(keepX + 6, 60), -0.6, hub ? R(-80, 80) : R(z0, z1)); d.scale.y = 0.35; if (hub && Math.hypot(d.position.x, d.position.z) < 26) continue; scene.add(d); }
    }
    if (x === 'heartplain') {   // Sputnik Planitia: pale nitrogen-ice plain split into big cells by darker troughs, kept beside the track
      const pl = mesh(new THREE.CircleGeometry(90, 48), M('#f6efe6', { r: 1 }), 0, 0.02, hub ? 0 : -60); pl.rotation.x = -Math.PI / 2; scene.add(pl);
      for (let i = 0; i < (hub ? 30 : 60); i++) { const sx = Math.random() < 0.5 ? -1 : 1; const cx = hub ? R(-80, 80) : sx * R(keepX + 8, 70), cz = hub ? R(-80, 80) : R(z0, z1); if (hub && Math.hypot(cx, cz) < 26) continue;
        const ring = mesh(new THREE.RingGeometry(R(5, 9), R(5.4, 9.6), 6), M('#bfa88e'), cx, 0.04, cz); ring.rotation.x = -Math.PI / 2; ring.rotation.z = R(0, 1); scene.add(ring); }
    }
    if (x === 'blades') {   // Pluto's bladed terrain: rows of tall, sharp ice blades, well away from the track
      for (let i = 0; i < 110; i++) { const sx = Math.random() < 0.5 ? -1 : 1; const h = R(4, 14); const b = mesh(new THREE.ConeGeometry(R(0.8, 1.8), h, 4), M(['#ece4dc', '#d9c7b4', '#c4a88e'][i % 3], { flat: true }), hub ? R(-90, 90) : sx * R(keepX + 5, 40), h / 2 - 0.3, hub ? R(-90, 90) : R(z0 - 20, z1)); b.scale.z = 0.35; b.rotation.y = R(-0.2, 0.2); if (hub && Math.hypot(b.position.x, b.position.z) < 30) continue; scene.add(b); }
    }
    if (x === 'shadowice') {   // a dark, sunless crater floor with frosty ice patches
      const fl = mesh(new THREE.CircleGeometry(70, 48), M('#3c3a40', { r: 1 }), 0, 0.03, -60); fl.rotation.x = -Math.PI / 2; scene.add(fl);
      for (let i = 0; i < 40; i++) { const ic = mesh(new THREE.CircleGeometry(R(0.8, 2.6), 10), M(['#e8f6ff', '#cfeaff', '#ffffff'][i % 3]), R(-40, 40), 0.05, R(z0, z1)); ic.rotation.x = -Math.PI / 2; scene.add(ic); }
    }
  }
  return anim;
}
/** a small rock in the world's colours */
export const worldRock = (E, r, i = 0) => rock(r, E.G.peb[i % E.G.peb.length]);
