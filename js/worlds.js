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
    if (x === 'shadowice') {   // a dark, sunless crater floor with frosty ice patches
      const fl = mesh(new THREE.CircleGeometry(70, 48), M('#3c3a40', { r: 1 }), 0, 0.03, -60); fl.rotation.x = -Math.PI / 2; scene.add(fl);
      for (let i = 0; i < 40; i++) { const ic = mesh(new THREE.CircleGeometry(R(0.8, 2.6), 10), M(['#e8f6ff', '#cfeaff', '#ffffff'][i % 3]), R(-40, 40), 0.05, R(z0, z1)); ic.rotation.x = -Math.PI / 2; scene.add(ic); }
    }
  }
  return anim;
}
/** a small rock in the world's colours */
export const worldRock = (E, r, i = 0) => rock(r, E.G.peb[i % E.G.peb.length]);
