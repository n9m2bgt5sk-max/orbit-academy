// Earth's other three zones share one "trail" mini-game: travel from stop to stop, and each stop holds a question.
//  outback    = Outback Ranger: ride a quad bike along a red-dirt track between ranger flags
//  rainforest = Rainforest Zipline: zip between treetop platforms high above the forest floor
//  mission    = Mission Control: walk between glowing consoles in the control room
import { THREE, setScene, lights, mesh, M, blobShadow, addLabel, pick, glowSprite, gradientSky, walkStick, guideArrow, angDiff, starField, COSY } from '../engine.js';
import { buildAvatar, animate, wave } from '../avatar.js';
import { buildSprocket, buildRocket, buildEarth, tree, rock, spikyBush, cosyTree, grassBlades, speckles, flower, cosyFern } from '../models.js';
import { sfx } from '../ui.js';
import { WORLDS, worldSky, worldExtras, worldRock } from '../worlds.js';

const R = (a, b) => a + Math.random() * (b - a);

/* ---------- props ---------- */
export function quadBike() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(0.9, 0.35, 1.7), M('#ff5a36'), 0, 0.55, 0));
  g.add(mesh(new THREE.BoxGeometry(0.7, 0.16, 0.8), M('#20243a'), 0, 0.8, -0.2));                // seat
  g.add(mesh(new THREE.BoxGeometry(1.0, 0.1, 0.5), M('#4f5677'), 0, 0.78, 0.75));                // front rack
  const bar = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.0, 8), M('#20243a'), 0, 1.05, 0.45); bar.rotation.z = Math.PI / 2; g.add(bar);
  g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.4, 8), M('#20243a'), 0, 0.88, 0.45));
  g.add(mesh(new THREE.SphereGeometry(0.1, 10, 8), M('#fff6b0', { e: 0x998800 }), 0, 0.62, 0.86));  // headlight
  const wheels = [];
  [[-0.55, 0.55], [0.55, 0.55], [-0.55, -0.55], [0.55, -0.55]].forEach(([x, z]) => {
    const w = new THREE.Group(); w.position.set(x, 0.34, z); g.add(w);
    const tyre = mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.3, 18), M('#262a3d'), 0, 0, 0); tyre.rotation.z = Math.PI / 2; w.add(tyre);
    const hub = mesh(new THREE.CylinderGeometry(0.15, 0.15, 0.32, 12), M('#c9cfe8'), 0, 0, 0); hub.rotation.z = Math.PI / 2; w.add(hub);
    wheels.push(w);
  });
  g.userData.wheels = wheels; return g;
}
function flagPost(col) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.6, 10), M('#e8ecff'), 0, 1.3, 0));
  const flag = mesh(new THREE.BoxGeometry(0.9, 0.55, 0.04), M(col), 0.47, 2.25, 0); g.add(flag);
  g.add(mesh(new THREE.CylinderGeometry(0.4, 0.5, 0.2, 16), M('#8a5634'), 0, 0.1, 0));
  g.userData.flag = flag; return g;
}
function spinifex() {
  const g = new THREE.Group(); const m = M('#c9b649', { flat: true });
  for (let i = 0; i < 9; i++) { const c = mesh(new THREE.ConeGeometry(0.06, R(0.6, 1.0), 4), m, R(-0.4, 0.4), 0.3, R(-0.4, 0.4)); c.rotation.set(R(-0.6, 0.6), 0, R(-0.6, 0.6)); g.add(c); }
  return g;
}
function termiteMound() {
  const g = new THREE.Group(); const m = M('#b5652e', { flat: true });
  const h = R(1.4, 2.6); g.add(mesh(new THREE.ConeGeometry(0.6, h, 7), m, 0, h / 2, 0));
  g.add(mesh(new THREE.ConeGeometry(0.35, h * 0.6, 6), m, 0.4, h * 0.3, 0.2));
  return g;
}
function mesa(w, h, d) {
  const g = new THREE.Group(); const m = M('#c9572e', { flat: true });
  g.add(mesh(new THREE.CylinderGeometry(w * 0.8, w, h, 9), m, 0, h / 2, 0));
  g.scale.z = d; return g;
}
function bigTree(h) {
  const g = new THREE.Group();
  const trunk = mesh(new THREE.CylinderGeometry(0.55, 0.9, h, 12), M('#7a5230'), 0, h / 2, 0); g.add(trunk);
  // buttress roots
  for (let i = 0; i < 4; i++) { const r = mesh(new THREE.BoxGeometry(0.2, 1.6, 1.4), M('#6a4628'), 0, 0.8, 0); r.rotation.y = i * Math.PI / 2; r.position.set(Math.sin(i * Math.PI / 2) * 0.7, 0.7, Math.cos(i * Math.PI / 2) * 0.7); g.add(r); }
  const greens = ['#2f9e44', '#40b85a', '#228a3a', '#5cc062'];
  for (let i = 0; i < 7; i++) { const s = mesh(new THREE.SphereGeometry(R(1.6, 2.6), 14, 10), M(greens[i % 4], { flat: true }), R(-2, 2), h + R(-0.3, 1.6), R(-2, 2)); s.scale.y = 0.7; g.add(s); }
  return g;
}
function platform() {
  const g = new THREE.Group();
  const deck = mesh(new THREE.CylinderGeometry(1.7, 1.7, 0.25, 20), M('#c28a4e'), 0, 0, 0); g.add(deck);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; if (i === 0 || i === 5) continue; g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.9, 6), M('#8a5634'), Math.cos(a) * 1.6, 0.45, Math.sin(a) * 1.6)); }
  const rail = mesh(new THREE.TorusGeometry(1.6, 0.05, 6, 40), M('#8a5634'), 0, 0.9, 0); rail.rotation.x = Math.PI / 2; g.add(rail);
  return g;
}
function fern() {
  const g = new THREE.Group(); const m = M('#3fae4f', { side: THREE.DoubleSide });
  for (let i = 0; i < 6; i++) { const f = mesh(new THREE.PlaneGeometry(0.35, 1.3), m, 0, 0.5, 0); f.rotation.set(-0.7, i, 0); f.position.set(Math.sin(i) * 0.3, 0.45, Math.cos(i) * 0.3); g.add(f); }
  return g;
}
function butterfly() {
  const g = new THREE.Group(); const m = M('#1f6bff', { e: 0x0a2a88, side: THREE.DoubleSide });
  const w1 = mesh(new THREE.CircleGeometry(0.22, 10), m, -0.18, 0, 0), w2 = mesh(new THREE.CircleGeometry(0.22, 10), m, 0.18, 0, 0);
  g.add(w1, w2, mesh(new THREE.CapsuleGeometry(0.03, 0.2, 4, 6), M('#20243a')));
  g.userData.w = [w1, w2]; return g;
}
function consoleDesk(col) {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(2.2, 0.9, 1.0), M('#3a4270'), 0, 0.45, 0));
  const top = mesh(new THREE.BoxGeometry(2.2, 0.1, 1.1), M('#c9cfe8'), 0, 0.92, 0.05); top.rotation.x = -0.15; g.add(top);
  const scr = mesh(new THREE.BoxGeometry(1.9, 1.1, 0.08), M('#161a33'), 0, 1.6, -0.35); scr.rotation.x = -0.2; g.add(scr);
  const glow = mesh(new THREE.PlaneGeometry(1.7, 0.9), M(col, { e: new THREE.Color(col).multiplyScalar(0.6).getHex(), unique: true }), 0, 1.61, -0.3); glow.rotation.x = -0.2; g.add(glow);
  for (let i = 0; i < 5; i++) g.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.06, 10), M(['#ff5a36', '#ffc22e', '#18a35d', '#2b5cff', '#ff7ab6'][i], { e: 0x222222 }), -0.7 + i * 0.35, 0.99, 0.2));
  const chair = new THREE.Group(); chair.position.set(0, 0, 1.2); g.add(chair);
  chair.add(mesh(new THREE.CylinderGeometry(0.35, 0.35, 0.12, 14), M('#20243a'), 0, 0.55, 0));
  chair.add(mesh(new THREE.BoxGeometry(0.6, 0.6, 0.1), M('#20243a'), 0, 0.9, 0.3));
  chair.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8), M('#4f5677'), 0, 0.27, 0));
  g.userData.screen = glow; return g;
}

export function moonBuggy() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(1.4, 0.18, 2.3), M('#c9cfe8'), 0, 0.62, 0));
  g.add(mesh(new THREE.BoxGeometry(0.75, 0.16, 0.7), M('#2b5cff'), 0, 0.82, -0.25));             // seat
  g.add(mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.9, 6), M('#20243a'), 0.5, 1.15, -0.9));   // antenna
  const dsh = mesh(new THREE.SphereGeometry(0.32, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), M('#e8ecff', { side: THREE.DoubleSide }), 0.5, 1.6, -0.9); dsh.rotation.x = 0.6; g.add(dsh);
  g.add(mesh(new THREE.BoxGeometry(0.9, 0.08, 0.5), M('#ffc22e'), 0, 0.75, 0.95));
  const wheels = [];
  [[-0.8, 0.75], [0.8, 0.75], [-0.8, 0], [0.8, 0], [-0.8, -0.75], [0.8, -0.75]].forEach(([x, z]) => {
    const w = new THREE.Group(); w.position.set(x, 0.34, z); g.add(w);
    const tyre = mesh(new THREE.CylinderGeometry(0.33, 0.33, 0.24, 14), M('#4f5677'), 0, 0, 0); tyre.rotation.z = Math.PI / 2; w.add(tyre);
    const hub = mesh(new THREE.CylinderGeometry(0.14, 0.14, 0.26, 10), M('#ffc22e'), 0, 0, 0); hub.rotation.z = Math.PI / 2; w.add(hub);
    wheels.push(w);
  });
  g.userData.wheels = wheels; return g;
}
function craterStop() {
  const g = new THREE.Group();
  const rim = mesh(new THREE.TorusGeometry(1.7, 0.35, 8, 28), M('#b9bcc8', { r: 1 }), 0, 0.08, 0); rim.rotation.x = Math.PI / 2; rim.scale.z = 0.7; g.add(rim);
  const fl = mesh(new THREE.CircleGeometry(1.7, 24), M('#7c7f8b', { r: 1 }), 0, 0.04, 0); fl.rotation.x = -Math.PI / 2; g.add(fl);
  return g;
}
function gate() {
  const g = new THREE.Group();
  [-2.4, 2.4].forEach(x => g.add(mesh(new THREE.CylinderGeometry(0.12, 0.12, 2.6, 8), M('#e8ecff'), x, 1.3, 0)));
  for (let k = 0; k < 8; k++) g.add(mesh(new THREE.BoxGeometry(0.6, 0.5, 0.08), M(k % 2 ? '#20243a' : '#ffffff'), -2.1 + k * 0.6, 2.45, 0));
  return g;
}
function radioDish() {
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(0.25, 0.4, 2.2, 10), M('#c9cfe8'), 0, 1.1, 0));
  const head = new THREE.Group(); head.position.y = 2.4; head.rotation.x = -0.7; g.add(head);
  head.add(mesh(new THREE.SphereGeometry(1.7, 24, 10, 0, Math.PI * 2, 0, Math.PI / 3.2), M('#f4f6ff', { side: THREE.DoubleSide }), 0, -1.3, 0));
  head.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 6), M('#4f5677'), 0, -0.1, 0));
  head.add(mesh(new THREE.SphereGeometry(0.14, 10, 8), M('#ff5a36', { e: 0x661100 }), 0, 0.6, 0));
  g.userData.head = head; return g;
}

// ---- Mars props (all original, built from simple shapes) ----
export function marsRover() {   // a six-wheeled science rover the explorer rides on, with a camera mast
  const g = new THREE.Group();
  g.add(mesh(new THREE.BoxGeometry(1.5, 0.45, 2.2), M('#f2efe8'), 0, 0.78, 0));
  g.add(mesh(new THREE.BoxGeometry(1.3, 0.06, 1.0), M('#2b3a66', { e: 0x0a1433 }), 0, 1.03, 0.55));            // solar panel deck
  g.add(mesh(new THREE.BoxGeometry(0.75, 0.16, 0.6), M('#ff7a2e'), 0, 1.08, -0.3));                         // seat
  g.add(mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.1, 6), M('#c9cfe8'), 0.55, 1.55, -0.9));                // mast
  g.add(mesh(new THREE.BoxGeometry(0.4, 0.22, 0.25), M('#f2efe8'), 0.55, 2.15, -0.9));                        // camera head
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 10), M('#20243a'), 0.45, 2.15, -1.03).rotateX(Math.PI / 2));
  g.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.05, 10), M('#20243a'), 0.65, 2.15, -1.03).rotateX(Math.PI / 2));
  const wheels = [];
  [[-0.85, 0.8], [0.85, 0.8], [-0.85, 0], [0.85, 0], [-0.85, -0.8], [0.85, -0.8]].forEach(([x, z]) => {
    const w = new THREE.Group(); w.position.set(x, 0.32, z); g.add(w);
    const tyre = mesh(new THREE.CylinderGeometry(0.32, 0.32, 0.28, 14), M('#5a5f72'), 0, 0, 0); tyre.rotation.z = Math.PI / 2; w.add(tyre);
    const hub = mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.3, 10), M('#c9cfe8'), 0, 0, 0); hub.rotation.z = Math.PI / 2; w.add(hub);
    wheels.push(w);
  });
  g.userData.wheels = wheels; return g;
}
function rockSample() {   // a striped rock with a little science flag beside it
  const g = new THREE.Group();
  const r = rock(0.7, '#9a4a2a'); r.position.y = 0.3; g.add(r);
  g.add(mesh(new THREE.TorusGeometry(0.62, 0.06, 6, 20), M('#ffc22e'), 0, 0.35, 0).rotateX(Math.PI / 2));
  g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 6), M('#e8ecff'), 0.7, 0.7, 0));
  g.add(mesh(new THREE.BoxGeometry(0.45, 0.3, 0.04), M('#2b5cff'), 0.93, 1.25, 0));
  return g;
}
function ledge(h, side = '#8f3f25', top = '#b5583a') {   // a flat-topped rock ledge rising from the ground to height h
  const g = new THREE.Group();
  const b = mesh(new THREE.CylinderGeometry(1.7, 2.1, h, 8), M(side, { flat: true }), 0, h / 2, 0); g.add(b);
  g.add(mesh(new THREE.CylinderGeometry(1.75, 1.75, 0.12, 8), M(top, { flat: true }), 0, h + 0.02, 0));
  return g;
}
function rockTower(h, col = '#a9512f') {   // a tall rock (or ice) spire with a round landing pad on top
  const g = new THREE.Group();
  g.add(mesh(new THREE.CylinderGeometry(1.4, 2.4, h, 7), M(col, { flat: true }), 0, h / 2, 0));
  g.add(mesh(new THREE.CylinderGeometry(1.6, 1.6, 0.15, 20), M('#e8ecff'), 0, h + 0.05, 0));
  const H = mesh(new THREE.TorusGeometry(0.9, 0.06, 6, 24), M('#ff7a2e'), 0, h + 0.14, 0); H.rotation.x = Math.PI / 2; g.add(H);
  return g;
}
function drillRig() {   // an ice-core drill: a tripod tower over a hole in the ice
  const g = new THREE.Group();
  for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; const leg = mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 6), M('#ff7a2e'), Math.cos(a) * 0.6, 1.2, Math.sin(a) * 0.6); leg.rotation.z = Math.cos(a) * 0.25; leg.rotation.x = -Math.sin(a) * 0.25; g.add(leg); }
  g.add(mesh(new THREE.BoxGeometry(0.5, 0.4, 0.5), M('#c9cfe8'), 0, 2.4, 0));
  g.add(mesh(new THREE.CylinderGeometry(0.08, 0.08, 2.2, 8), M('#8a90a8', { metal: 0.4 }), 0, 1.2, 0));
  const hole = mesh(new THREE.CircleGeometry(0.4, 16), M('#3a5a7a'), 0, 0.03, 0); hole.rotation.x = -Math.PI / 2; g.add(hole);
  return g;
}
export function helicopter() {   // a little sit-on Mars helicopter: skids, a seat, and two rotors on a mast above the rider
  const g = new THREE.Group();   // origin = bottom of the skids
  [-0.45, 0.45].forEach(x => { const sk = mesh(new THREE.CylinderGeometry(0.04, 0.04, 1.4, 6), M('#4f5677'), x, 0.04, 0); sk.rotation.x = Math.PI / 2; g.add(sk);
    g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 5), M('#4f5677'), x, 0.18, 0.35), mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 5), M('#4f5677'), x, 0.18, -0.35)); });
  g.add(mesh(new THREE.BoxGeometry(0.9, 0.25, 1.0), M('#c9cfe8'), 0, 0.42, 0));
  g.add(mesh(new THREE.BoxGeometry(0.6, 0.1, 0.55), M('#ff7a2e'), 0, 0.58, -0.05));                         // seat
  g.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 2.0, 6), M('#4f5677'), 0, 1.5, -0.5));                  // mast behind the rider
  const rotor = new THREE.Group(); rotor.position.set(0, 2.5, -0.5); g.add(rotor);
  rotor.add(mesh(new THREE.BoxGeometry(3.0, 0.03, 0.16), M('#20243a')));
  const r2 = new THREE.Group(); r2.position.set(0, 2.35, -0.5); g.add(r2);
  r2.add(mesh(new THREE.BoxGeometry(3.0, 0.03, 0.16), M('#20243a')));
  g.add(mesh(new THREE.BoxGeometry(0.5, 0.04, 0.3), M('#2b3a66', { e: 0x0a1433 }), 0, 2.62, -0.5));       // solar panel on top
  g.userData.rotor = rotor; g.userData.rotor2 = r2; return g;
}

// ---- props for the worlds beyond Mars (all original, built from simple shapes) ----
export function jetSled() {   // a little sit-on jet sled for airless moons: a sled body, a seat and two glowing thrusters (no rotors: there is no air to push on)
  const g = new THREE.Group();   // origin = bottom of the skids
  [-0.45, 0.45].forEach(x => { const sk = mesh(new THREE.CylinderGeometry(0.05, 0.05, 1.5, 6), M('#4f5677'), x, 0.05, 0); sk.rotation.x = Math.PI / 2; g.add(sk);
    g.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 5), M('#4f5677'), x, 0.2, 0.4), mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.3, 5), M('#4f5677'), x, 0.2, -0.4)); });
  g.add(mesh(new THREE.BoxGeometry(1.0, 0.28, 1.2), M('#5ec8ff'), 0, 0.45, 0));
  g.add(mesh(new THREE.BoxGeometry(0.6, 0.1, 0.55), M('#ff7a2e'), 0, 0.62, -0.05));   // seat
  const nose = mesh(new THREE.SphereGeometry(0.42, 14, 10), M('#e8ecff'), 0, 0.5, 0.62); nose.scale.set(1.1, 0.6, 0.8); g.add(nose);
  const flames = [];
  [-0.38, 0.38].forEach(x => { g.add(mesh(new THREE.CylinderGeometry(0.17, 0.2, 0.55, 12), M('#8a90a8', { metal: 0.4 }), x, 0.5, -0.75).rotateX(Math.PI / 2));
    const f = mesh(new THREE.ConeGeometry(0.15, 0.6, 10), M('#7fe0ff', { e: 0x3aa0ff, unique: true, op: 0.85 }), x, 0.5, -1.15); f.rotation.x = -Math.PI / 2; g.add(f); flames.push(f); });
  // the scenes spin "rotors"; on the sled they just flicker the thruster flames
  const flick = k => { let a = 0; return { rotation: { get y() { return a; }, set y(v) { a = v; flames.forEach(f => f.scale.setScalar(0.8 + 0.3 * Math.abs(Math.sin(v * 0.7 + k)))); } } }; };
  g.userData.rotor = flick(0); g.userData.rotor2 = flick(1.3); return g;
}
function crystalCluster() {   // a cluster of glassy ice crystals
  const g = new THREE.Group(); const cols = ['#8fe0ff', '#b8a8ff', '#e8f8ff'];
  for (let k = 0; k < 6; k++) { const h = 0.6 + (k % 3) * 0.45; const c = mesh(new THREE.OctahedronGeometry(0.35, 0), M(cols[k % 3], { e: 0x2a4a88, unique: true, op: 0.9 }), Math.cos(k * 1.1) * 0.5, h * 0.7, Math.sin(k * 1.1) * 0.5); c.scale.set(0.7, h * 2.2, 0.7); c.rotation.z = Math.cos(k) * 0.35; c.rotation.x = Math.sin(k) * 0.35; g.add(c); }
  g.add(mesh(new THREE.CylinderGeometry(0.9, 1.1, 0.25, 10), M('#9aa2ae', { flat: true }), 0, 0.1, 0));
  return g;
}
function geyserVent(anim) {   // an icy vent in the ground that puffs a little plume of water vapour
  const g = new THREE.Group();
  const mound = mesh(new THREE.CylinderGeometry(0.5, 1.3, 0.5, 12), M('#dbe6f2', { flat: true }), 0, 0.25, 0); g.add(mound);
  const hole = mesh(new THREE.CircleGeometry(0.35, 14), M('#4a6a8a'), 0, 0.51, 0); hole.rotation.x = -Math.PI / 2; g.add(hole);
  const puffs = []; for (let k = 0; k < 5; k++) { const p = glowSprite(0xeaf6ff, 1.4); p.material.opacity = 0.5; g.add(p); puffs.push(p); }
  const ph = Math.random() * 6; anim.push(t => { puffs.forEach((p, k) => { const u = ((t * 0.6 + ph + k / 5) % 1); p.position.set(Math.sin(k * 2) * 0.15, 0.7 + u * 3.2, 0); p.scale.setScalar(0.8 + u * 1.8); p.material.opacity = 0.55 * (1 - u); }); });
  return g;
}

function floatPad() {   // a floating landing pad held up by two balloons, for the cloud tops of Venus
  const g = new THREE.Group();   // origin = top of the deck
  g.add(mesh(new THREE.CylinderGeometry(1.7, 1.2, 0.5, 20), M('#d9dde8'), 0, -0.25, 0));
  const H = mesh(new THREE.TorusGeometry(0.9, 0.06, 6, 24), M('#ff7a2e'), 0, 0.03, 0); H.rotation.x = Math.PI / 2; g.add(H);
  [-1, 1].forEach(sx => { const b = mesh(new THREE.SphereGeometry(0.5, 14, 10), M(sx < 0 ? '#ffc22e' : '#ff7ab6'), sx * 2.3, 1.5, -0.4); b.scale.y = 1.2; g.add(b);
    const c = mesh(new THREE.CylinderGeometry(0.02, 0.02, 1.4, 4), M('#4f5677'), sx * 1.95, 0.6, -0.2); c.rotation.z = sx * 0.5; g.add(c); });
  return g;
}
function lander(col = '#d9a520') {   // a sturdy round space probe on three legs (a made-up design)
  const g = new THREE.Group();
  g.add(mesh(new THREE.SphereGeometry(0.9, 18, 12), M(col, { metal: 0.3 }), 0, 1.3, 0));
  g.add(mesh(new THREE.CylinderGeometry(1.3, 1.3, 0.18, 20), M('#c9cfe8'), 0, 0.75, 0));
  const dsh = mesh(new THREE.SphereGeometry(0.5, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2.4), M('#f4f6ff', { side: THREE.DoubleSide }), 0, 2.5, 0); dsh.rotation.x = Math.PI; g.add(dsh);
  g.add(mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.6, 6), M('#4f5677'), 0, 2.15, 0));
  for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; const leg = mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 6), M('#8a90a8'), Math.cos(a) * 1.1, 0.4, Math.sin(a) * 1.1); leg.rotation.z = Math.cos(a) * 0.5; leg.rotation.x = -Math.sin(a) * 0.5; g.add(leg); }
  return g;
}
function solarPanel() {   // a row of tilted solar panels on posts
  const g = new THREE.Group();
  for (let k = -1; k <= 1; k++) {
    g.add(mesh(new THREE.CylinderGeometry(0.06, 0.06, 1.2, 6), M('#8a90a8'), 0, 0.6, k * 1.4));
    const pn = mesh(new THREE.BoxGeometry(1.6, 0.06, 1.25), M('#2b3a88', { e: 0x0a1444 }), 0, 1.25, k * 1.4); pn.rotation.z = 0.5; g.add(pn);
    const fr = mesh(new THREE.BoxGeometry(1.66, 0.04, 0.06), M('#e8ecff'), 0, 1.25, k * 1.4 + 0.6); fr.rotation.z = 0.5; g.add(fr);
  }
  return g;
}
function pylon(h) {   // a zipline tower: a lattice mast with a round platform at height h (origin = platform)
  const g = new THREE.Group();
  for (let k = 0; k < 3; k++) { const a = k / 3 * Math.PI * 2; g.add(mesh(new THREE.CylinderGeometry(0.08, 0.12, h, 6), M('#ff7a2e'), Math.cos(a) * 0.9, -h / 2, Math.sin(a) * 0.9)); }
  for (let y = 1; y < h; y += 1.6) { const r = mesh(new THREE.TorusGeometry(0.9, 0.04, 4, 12), M('#c9cfe8'), 0, -y, 0); r.rotation.x = Math.PI / 2; g.add(r); }
  g.add(platform());
  return g;
}

/* ---------- themes ---------- */
const THEMES = {
  outback: {
    stopPos: i => new THREE.Vector3(Math.sin(i * 0.85) * 7, 0, 6 - i * 8),
    start: new THREE.Vector3(0, 0, 14), camOff: new THREE.Vector3(0, 7.5, 11), look: new THREE.Vector3(0, 1, -4), speed: 7,
    label: i => `🚩 ${i + 1}`, mode: 'ride', bounds: [-32, 32, -150, 18],
  },
  rainforest: {
    stopPos: i => new THREE.Vector3((i % 2 ? 5 : -5) + Math.sin(i * 1.7) * 1.5, 7, 4 - i * 7),
    start: new THREE.Vector3(1, 7, 11), camOff: new THREE.Vector3(0, 4.5, 10), look: new THREE.Vector3(0, 0.5, -5), speed: 8,
    label: i => `🍃 ${i + 1}`, mode: 'zip',
  },
  crater: {
    stopPos: i => new THREE.Vector3((i % 2 ? 4.5 : -4.5) + Math.sin(i * 1.3) * 1.2, 0, 2 - i * 7.5),
    start: new THREE.Vector3(0, 0, 10), camOff: new THREE.Vector3(0, 6.5, 11), look: new THREE.Vector3(0, 0.5, -5), speed: 7,
    label: i => `🕳️ ${i + 1}`, mode: 'hop',
  },
  apollo: {
    stopPos: i => new THREE.Vector3(Math.sin(i * 0.7) * 6, 0, 4 - i * 7),
    start: new THREE.Vector3(0, 0, 11), camOff: new THREE.Vector3(0, 8, 10.5), look: new THREE.Vector3(0, 1, -4), speed: 5.5,
    label: i => `👣 ${i + 1}`, mode: 'walk', bounds: [-30, 30, -150, 18],
  },
  buggy: {
    stopPos: i => new THREE.Vector3(Math.sin(i * 0.9 + 1) * 8, 0, 5 - i * 8.5),
    start: new THREE.Vector3(0, 0, 14), camOff: new THREE.Vector3(0, 7.5, 11), look: new THREE.Vector3(0, 1, -4), speed: 8,
    label: i => `🏁 ${i + 1}`, mode: 'ride', bounds: [-32, 32, -150, 18],
  },
  farside: {
    stopPos: i => new THREE.Vector3((i % 2 ? 5 : -5), 0, 3 - i * 6.5),
    start: new THREE.Vector3(0, 0, 10), camOff: new THREE.Vector3(0, 8, 10.5), look: new THREE.Vector3(0, 1.5, -4), speed: 5.5,
    label: i => `📡 ${i + 1}`, mode: 'walk', bounds: [-20, 20, -150, 16],
  },
  rover: {
    stopPos: i => new THREE.Vector3(Math.sin(i * 0.8 + 0.5) * 8, 0, 5 - i * 8.5),
    start: new THREE.Vector3(0, 0, 14), camOff: new THREE.Vector3(0, 7.5, 11), look: new THREE.Vector3(0, 1, -4), speed: 8,
    label: i => `🪨 ${i + 1}`, mode: 'ride', bounds: [-32, 32, -150, 18],
  },
  olympus: {   // hop up the ledges of a giant volcano: every ledge is higher than the last
    stopPos: i => new THREE.Vector3((i % 2 ? 3.5 : -3.5), 0.8 + i * 1.1, 2 - i * 5.5),
    start: new THREE.Vector3(0, 0, 9), camOff: new THREE.Vector3(0, 6.5, 11), look: new THREE.Vector3(0, 0.5, -5), speed: 7,
    label: i => `🌋 ${i + 1}`, mode: 'hop', followY: true,
  },
  glide: {     // fly a little helicopter between landing pads on rock towers
    stopPos: i => new THREE.Vector3((i % 2 ? 5 : -5) + Math.sin(i * 1.3) * 1.5, 4 + (i % 3) * 1.5, 3 - i * 8),
    start: new THREE.Vector3(0, 4, 11), camOff: new THREE.Vector3(0, 4.5, 10), look: new THREE.Vector3(0, 0, -5), speed: 8,
    label: i => `🚁 ${i + 1}`, mode: 'fly', followY: true,
  },
  icedrill: {
    stopPos: i => new THREE.Vector3(Math.sin(i * 0.9) * 6, 0, 4 - i * 7),
    start: new THREE.Vector3(0, 0, 11), camOff: new THREE.Vector3(0, 8, 10.5), look: new THREE.Vector3(0, 1, -4), speed: 5.5,
    label: i => `🧊 ${i + 1}`, mode: 'walk', bounds: [-30, 30, -150, 18],
  },
  mission: {
    stopPos: i => { const row = Math.floor(i / 5), k = i % 5, x = (row % 2 ? 2 - k : k - 2) * 4.2; return new THREE.Vector3(x, 0, 2 - row * 6); },
    start: new THREE.Vector3(0, 0, 7), camOff: new THREE.Vector3(0, 9, 10.5), look: new THREE.Vector3(0, 1, -3), speed: 5,
    label: i => `🖥️ ${i + 1}`, mode: 'walk', bounds: [-14, 14, -22, 9],
  },
};

// zones on the worlds beyond Mars get their layout from a template for their travel mode
const TEMPLATE = {
  walk: () => ({ stopPos: i => new THREE.Vector3(Math.sin(i * 0.9) * 6, 0, 4 - i * 7), start: new THREE.Vector3(0, 0, 11), camOff: new THREE.Vector3(0, 8, 10.5), look: new THREE.Vector3(0, 1, -4), speed: 5.5, mode: 'walk', bounds: [-30, 30, -150, 18] }),
  ride: () => ({ stopPos: i => new THREE.Vector3(Math.sin(i * 0.8 + 0.5) * 8, 0, 5 - i * 8.5), start: new THREE.Vector3(0, 0, 14), camOff: new THREE.Vector3(0, 7.5, 11), look: new THREE.Vector3(0, 1, -4), speed: 8, mode: 'ride', bounds: [-32, 32, -150, 18] }),
  hop: () => ({ stopPos: i => new THREE.Vector3((i % 2 ? 3.5 : -3.5), 0.8 + i * 1.1, 2 - i * 5.5), start: new THREE.Vector3(0, 0, 9), camOff: new THREE.Vector3(0, 6.5, 11), look: new THREE.Vector3(0, 0.5, -5), speed: 7, mode: 'hop', followY: true }),
  fly: () => ({ stopPos: i => new THREE.Vector3((i % 2 ? 5 : -5) + Math.sin(i * 1.3) * 1.5, 4 + (i % 3) * 1.5, 3 - i * 8), start: new THREE.Vector3(0, 4, 11), camOff: new THREE.Vector3(0, 4.5, 10), look: new THREE.Vector3(0, 0, -5), speed: 8, mode: 'fly', followY: true }),
  zip: () => ({ stopPos: i => new THREE.Vector3((i % 2 ? 5 : -5) + Math.sin(i * 1.7) * 1.5, 7, 4 - i * 7), start: new THREE.Vector3(1, 7, 11), camOff: new THREE.Vector3(0, 4.5, 10), look: new THREE.Vector3(0, 0.5, -5), speed: 8, mode: 'zip' }),
};
const ZW = {};   // zone id -> { w: world id, z: zone config }
for (const [w, WC] of Object.entries(WORLDS)) for (const z of WC.zones) { ZW[z.id] = { w, z }; THEMES[z.id] = { ...TEMPLATE[z.mode](), label: i => `${z.e} ${i + 1}`, world: w }; }
const LABEL_H = { flag: 3.1, lander: 3.4, panel: 2.8, pylon: 3.2, ledge: 2.2, floatpad: 2.4, geyser: 2.0, crystal: 2.6 };
const VEHICLE = { rover: () => marsRover(), buggy: () => moonBuggy(), quad: () => quadBike() };

export function trailScene(p, theme, cb) {
  const T = THEMES[theme]; const ZIP = T.mode === 'zip', HOP = T.mode === 'hop', FLY = T.mode === 'fly', RAIL = ZIP || HOP || FLY, WALK = T.mode === 'walk', MARS = ['rover', 'olympus', 'glide', 'icedrill'].includes(theme);
  const WZ = ZW[theme], WC = WZ && WORLDS[WZ.w], ZC = WZ && WZ.z, E = WZ && (ZC.env ? WC[ZC.env] : WC.env);
  let heli = null;
  const scene = new THREE.Scene();
  const ground = []; const stops = []; const anim = [];
  let vehicle = null;

  if (theme === 'outback') {
    scene.add(gradientSky('#4aa8ff', '#ffe0b0')); scene.fog = new THREE.Fog('#f5cfa0', 45, 140);
    lights(scene, { sky: 0xfff0d0, ground: 0x8a3a1a, hemi: 1.0, key: 1.8, keyColor: 0xffe2b0, rim: 0.5 });
    const g = new THREE.PlaneGeometry(260, 260, 70, 70); const gp = g.attributes.position;
    for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i); gp.setZ(i, (Math.abs(x) > 14 ? 1 : 0) * (Math.sin(x * 0.12) * 0.8 + Math.cos(y * 0.09) * 0.8)); }
    g.computeVertexNormals(); const dirt = mesh(g, M('#d9773f', { r: 1 })); dirt.rotation.x = -Math.PI / 2; dirt.position.z = -60; scene.add(dirt); ground.push(dirt);
    for (let i = 0; i < 160; i++) { const s = spinifex(); s.position.set(R(-40, 40), 0, R(-140, 20)); if (Math.abs(s.position.x) < 2.5) s.position.x += 6; scene.add(s); }
    for (let i = 0; i < 30; i++) { const t = termiteMound(); t.position.set((Math.random() < 0.5 ? -1 : 1) * R(10, 38), 0, R(-140, 15)); scene.add(t); }
    if (COSY) {   // cosy outback: speckled red dirt, golden grass tufts, grey-green saltbush and white-trunk ghost gums
      scene.add(speckles(1400, () => [R(-30, 30), R(-140, 18)], '#c4622f', 0.14));
      scene.add(grassBlades(3200, 70, (x, z) => Math.abs(x) > 3 && Math.abs(x) < 14 && z < 18 && z > -140, ['#d9b84a', '#c9a63e', '#e3c766']).translateZ(-60));
      const offTrack = (min, max) => { for (;;) { const z = R(-130, 10), x = (Math.random() < 0.5 ? -1 : 1) * R(min, max), px = Math.sin((6 - z) / 8 * 0.85) * 7; if (Math.abs(x - px) > 5) return [x, z]; } };   // keep clear of the track
      for (let i = 0; i < 14; i++) { const t = termiteMound(); const [x, z] = offTrack(4, 13); t.position.set(x, 0, z); scene.add(t); }
      for (let i = 0; i < 12; i++) { const t = cosyTree(R(3.2, 4.4), '#efe8dc', ['#7d9c4c', '#8aa858', '#6f8f43']); const [x, z] = offTrack(5, 14); t.position.set(x, 0, z); scene.add(t); }
      for (let i = 0; i < 40; i++) { const b = spikyBush(R(0.5, 0.9), false, ['#8fa07a', '#7f9370', '#9bab84']); b.position.set((Math.random() < 0.5 ? -1 : 1) * R(4, 30), 0, R(-140, 16)); scene.add(b); }
    }
    for (let i = 0; i < 26; i++) { const t = COSY ? cosyTree(R(3.4, 4.6), '#efe8dc', ['#7d9c4c', '#8aa858', '#6f8f43']) : tree('gum'); t.position.set((Math.random() < 0.5 ? -1 : 1) * R(11, 40), 0, R(-140, 15)); t.scale.setScalar(R(1.2, 1.9)); scene.add(t); }
    for (let i = 0; i < 40; i++) { const r = rock(R(0.3, 0.9), '#b5562a'); r.position.set(R(-35, 35), 0.1, R(-140, 18)); if (Math.abs(r.position.x) < 3) r.position.x += 5; scene.add(r); }
    [[-60, -150, 18, 9, 1.6], [50, -170, 24, 12, 1.3], [-10, -190, 30, 8, 2.2], [90, -120, 14, 10, 1.2]].forEach(([x, z, w, h, d]) => { const m = mesa(w, h, d); m.position.set(x, 0, z); scene.add(m); });
    // hopping kangaroos
    for (let i = 0; i < 3; i++) { const k = buildAvatar({ species: 'kangaroo', outfit: 'none', hat: 'none', eyewear: 'none', back: 'none' }); k.scale.setScalar(1.2); scene.add(k); k.userData.hop = { x0: R(-30, -12), z: -20 - i * 30, ph: i * 2 }; anim.push(t => { const u = k.userData.hop, px = ((t * 2.2 + u.ph * 9) % 60) - 30; k.position.set(px, Math.abs(Math.sin(t * 5 + u.ph)) * 0.9, u.z); k.rotation.y = Math.PI / 2; animate(k, t, 0.016, 'idle'); }); }
    vehicle = quadBike(); scene.add(vehicle);
  } else if (theme === 'rainforest') {
    scene.background = new THREE.Color('#9fd8b0'); scene.fog = new THREE.Fog('#9fd8b0', 22, 85);
    lights(scene, { sky: 0xe8ffe8, ground: 0x1e4a2a, hemi: 1.15, key: 1.4, keyColor: 0xfff4d0, rim: 0.5 });
    const floor = mesh(new THREE.PlaneGeometry(200, 220), M('#3d7a3a', { r: 1 }), 0, 0, -60); floor.rotation.x = -Math.PI / 2; scene.add(floor); ground.push(floor);
    const river = mesh(new THREE.PlaneGeometry(6, 220), M('#4fc3e8', { r: 0.2, e: 0x0a3a4a }), 0, 0.05, -60); river.rotation.x = -Math.PI / 2; scene.add(river);
    for (let i = 0; i < 80; i++) { const f = COSY ? cosyFern(R(1.2, 1.8)) : fern(); f.position.set(R(-30, 30), 0, R(-150, 20)); if (Math.abs(f.position.x) < 3.5) f.position.x += 7; f.scale.setScalar(R(1, 2)); scene.add(f); }
    if (COSY) {   // cosy rainforest floor: leaf-litter speckles, dense dark grass, ferny bushes and small flowers
      scene.add(speckles(1500, () => [R(-30, 30), R(-150, 20)], '#356b33', 0.16));
      scene.add(grassBlades(3500, 80, (x, z) => Math.abs(x) > 3.6 && Math.abs(x) < 30 && z > -150 && z < 20, ['#2f7a35', '#3a8f3c', '#286b2e'], () => 0, 1.3));
      for (let i = 0; i < 50; i++) { const b = spikyBush(R(0.7, 1.4), false, ['#2f7a35', '#3a8f3c', '#286b2e']); b.position.set((Math.random() < 0.5 ? -1 : 1) * R(4.5, 30), 0, R(-150, 18)); scene.add(b); }
      for (let i = 0; i < 70; i++) { const fl = flower(['#ff7ab6', '#ffffff', '#ffc22e', '#ff5a36'][i % 4]); fl.position.set((Math.random() < 0.5 ? -1 : 1) * R(3.8, 22), 0, R(-140, 16)); fl.scale.setScalar(2); scene.add(fl); }
    }
    for (let i = 0; i < 40; i++) { const t = bigTree(R(8, 13)); t.position.set((Math.random() < 0.5 ? -1 : 1) * R(10, 40), 0, R(-160, 25)); scene.add(t); }
    // waterfall at the far end
    const cliff = mesh(new THREE.BoxGeometry(40, 22, 6), M('#5a6a5a', { flat: true }), 0, 11, -150); scene.add(cliff);
    const fall = mesh(new THREE.PlaneGeometry(5, 21), M('#e8fbff', { op: 0.8, unique: true, e: 0x335566 }), 0, 10.5, -146.9); scene.add(fall);
    anim.push(t => { fall.material.opacity = 0.7 + Math.sin(t * 8) * 0.1; });
    for (let i = 0; i < 14; i++) { const b = butterfly(); scene.add(b); const ph = R(0, 6), cx = R(-10, 10), cz = R(-100, 10), h = R(4, 9); anim.push(t => { b.position.set(cx + Math.sin(t * 0.5 + ph) * 3, h + Math.sin(t * 1.3 + ph) * 0.8, cz + Math.cos(t * 0.4 + ph) * 3); b.rotation.y = t * 0.5 + ph; b.userData.w[0].rotation.y = Math.sin(t * 14 + ph) * 0.9; b.userData.w[1].rotation.y = -Math.sin(t * 14 + ph) * 0.9; }); }
  } else if (theme === 'mission') {
    scene.background = new THREE.Color('#101633');
    lights(scene, { sky: 0x9fb8ff, ground: 0x20243a, hemi: 1.1, key: 1.2, keyColor: 0xe8ecff, rim: 0.8, rimColor: 0x8a4dff });
    const floor = mesh(new THREE.PlaneGeometry(60, 70), M('#2a3160', { r: 0.6 }), 0, 0, -8); floor.rotation.x = -Math.PI / 2; scene.add(floor); ground.push(floor);
    for (let i = -6; i <= 6; i++) { const l = mesh(new THREE.BoxGeometry(0.05, 0.01, 70), M('#3c4680'), i * 4.5, 0.01, -8); scene.add(l); }
    // big wall screen with the Earth, and a window onto the launch pad
    const wall = mesh(new THREE.BoxGeometry(60, 16, 0.5), M('#1a2048'), 0, 8, -26); scene.add(wall);
    const scr = mesh(new THREE.PlaneGeometry(16, 8), M('#05081c'), -10, 7, -25.7); scene.add(scr);
    const earth = buildEarth(2.6); earth.position.set(-10, 7, -24.5); scene.add(earth); anim.push((t, dt) => { earth.rotation.y += dt * 0.15; });
    const win = mesh(new THREE.PlaneGeometry(14, 8), M('#5fb6ff', { e: 0x1a3a66 }), 11, 7, -25.7); scene.add(win);
    const pad = mesh(new THREE.PlaneGeometry(14, 2.5), M('#9aa3c7'), 11, 3.6, -25.6); scene.add(pad);
    const rk = buildRocket(p.ship); rk.scale.setScalar(2); rk.position.set(11, 6.6, -25.2); scene.add(rk); rk.userData.flame.visible = false;
    const strip = mesh(new THREE.BoxGeometry(60, 0.3, 0.2), M('#8a4dff', { e: 0x4a1a99 }), 0, 15.5, -25.6); scene.add(strip);
    for (let i = 0; i < 18; i++) { const b = mesh(new THREE.SphereGeometry(0.12, 8, 6), M('#ffc22e', { e: 0x996600, unique: true }), -24 + i * 2.8, 13.5, -25.6); scene.add(b); anim.push(t => { b.material.emissive.setScalar(0.3 + 0.3 * Math.sin(t * 3 + i)); }); }
  } else if (WZ) {
    // a world beyond Mars, built from its config: sky, ground in the world's colours, rocks, and world extras
    anim.push(...worldSky(scene, E));
    if (E.deck) {   // up in the clouds: no ground, just the cloud tops below
      const cl = mesh(new THREE.PlaneGeometry(400, 400), M(E.G.far, { r: 1 }), 0, -5, -60); cl.rotation.x = -Math.PI / 2; scene.add(cl);
    } else {
      const g = new THREE.PlaneGeometry(260, 260, 60, 60); const gp = g.attributes.position;
      for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i); gp.setZ(i, (Math.abs(x) > 16 ? 1 : 0) * (Math.sin(x * 0.15) * 1.1 + Math.cos(y * 0.11) * 1.1)); }
      g.computeVertexNormals(); const dust = mesh(g, M(E.G.plain, { r: 1 })); dust.rotation.x = -Math.PI / 2; dust.position.z = -60; scene.add(dust); ground.push(dust);
      if (COSY) { scene.add(speckles(1800, () => [R(-30, 30), R(-150, 18)], E.G.speck, 0.15)); scene.add(speckles(500, () => [R(-30, 30), R(-150, 18)], E.G.speck2, 0.11)); }
      for (let i = 0; i < 70; i++) { const r = worldRock(E, R(0.2, 0.9), i); r.position.set((Math.random() < 0.5 ? -1 : 1) * R(5, 40), 0.1, R(-150, 18)); scene.add(r); }
      if (E.craters) for (let i = 0; i < 40; i++) { const r = R(0.8, 3.5); const x = (Math.random() < 0.5 ? -1 : 1) * R(10, 45), z = R(-150, 18);
        const rim = mesh(new THREE.TorusGeometry(r, r * 0.22, 8, 28), M(E.G.rim, { r: 1 }), x, 0.05, z); rim.rotation.x = Math.PI / 2; rim.scale.z = 0.6; scene.add(rim);
        const fl = mesh(new THREE.CircleGeometry(r, 24), M(E.G.floor, { r: 1 }), x, 0.03, z); fl.rotation.x = -Math.PI / 2; scene.add(fl); }
    }
    anim.push(...worldExtras(scene, E, ZC.extras || E.extras, { keepX: 10 }));
    if (ZC.vehicle) { vehicle = VEHICLE[ZC.vehicle](); scene.add(vehicle); }
    if (ZC.mode === 'fly') { heli = ZC.craft === 'jet' ? jetSled() : helicopter(); scene.add(heli); }
  } else if (MARS) {
    // Mars: butterscotch sky, red dusty ground, Phobos overhead. The ice drill is on the white polar cap.
    const ICE = theme === 'icedrill';
    scene.add(gradientSky(ICE ? '#e2b28c' : '#d89a6e', ICE ? '#f8e2c8' : '#f4d2a8')); scene.fog = new THREE.Fog(theme === 'glide' ? '#e8b88e' : '#f0c49a', theme === 'glide' ? 30 : 45, theme === 'glide' ? 110 : 150);
    lights(scene, { sky: 0xffe0c0, ground: 0x8a3a1a, hemi: 1.0, key: 1.6, keyColor: 0xffe8d0, rim: 0.5 });
    const g = new THREE.PlaneGeometry(260, 260, 60, 60); const gp = g.attributes.position;
    for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i); gp.setZ(i, (Math.abs(x) > 16 ? 1 : 0) * (Math.sin(x * 0.15) * 1.2 + Math.cos(y * 0.11) * 1.2)); }
    g.computeVertexNormals(); const dust = mesh(g, M(ICE ? '#eef3f8' : '#c96f44', { r: 1 })); dust.rotation.x = -Math.PI / 2; dust.position.z = -60; scene.add(dust); ground.push(dust);
    if (COSY) { scene.add(speckles(1800, () => [R(-30, 30), R(-150, 18)], ICE ? '#d9c4b4' : '#a8502e', 0.15)); scene.add(speckles(500, () => [R(-30, 30), R(-150, 18)], ICE ? '#ffffff' : '#e09a6c', 0.11)); }
    for (let i = 0; i < 70; i++) { const r = rock(R(0.2, 0.9), ICE ? '#b98a72' : ['#8f3f25', '#a9512f', '#7a3520'][i % 3]); r.position.set((Math.random() < 0.5 ? -1 : 1) * R(4, 40), 0.1, R(-150, 18)); scene.add(r); }
    const ph = rock(2.2, '#8a7a6e'); ph.position.set(-40, 45, -150); scene.add(ph);   // Phobos
    if (theme === 'rover') vehicle = marsRover();
    if (theme === 'olympus') {   // the giant volcano rising behind the ledges, and a wide base slope
      const cone = mesh(new THREE.CylinderGeometry(18, 80, 40, 24), M('#b5583a', { flat: true }), 0, 20, -120); scene.add(cone);
      const crater = mesh(new THREE.CylinderGeometry(14, 16, 1, 24), M('#8f3f25'), 0, 40.4, -120); scene.add(crater);
      const sideA = mesh(new THREE.BoxGeometry(6, 1, 80), M('#b25c37'), -9, 0.3, -30); scene.add(sideA);
    }
    if (theme === 'glide') {   // tall rock towers, and red dust blowing past
      for (let i = 0; i < 26; i++) { const h = R(5, 16); const t = mesh(new THREE.CylinderGeometry(R(1.2, 2.2), R(2, 3.4), h, 7), M(['#b5583a', '#a9512f', '#c96f44'][i % 3], { flat: true }), (Math.random() < 0.5 ? -1 : 1) * R(10, 40), h / 2, R(-150, 15)); scene.add(t); }
      for (let i = 0; i < 60; i++) { const d = glowSprite(0xe0a070, R(2, 5)); d.material.opacity = 0.18; scene.add(d); const ph2 = R(0, 100), y = R(1, 10), z = R(-120, 15); anim.push(t => { d.position.set(((t * 6 + ph2 * 7) % 80) - 40, y + Math.sin(t + ph2) * 0.5, z); }); }
      heli = helicopter(); scene.add(heli);
    }
    if (ICE) {   // layered ice cliffs with stripes of red dust
      for (const side of [-1, 1]) for (let k = 0; k < 6; k++) { const L = mesh(new THREE.BoxGeometry(8, 1.2, 170), M(k % 2 ? '#f6fbff' : '#e7c4ac'), side * (24 + k * 0.6), 0.6 + k * 1.2, -60); scene.add(L); }
    }
    if (vehicle) scene.add(vehicle);
  } else {
    // The Moon: black sky, stars, Earth overhead, grey ground pocked with craters
    scene.background = new THREE.Color('#05060f'); scene.add(starField(1800, 300, 1.6));
    lights(scene, { sky: 0xe8ecff, ground: 0x2a2d3a, hemi: 0.75, key: 2.0, keyColor: 0xffffff, rim: 0.9, rimColor: 0x9fb2ff });
    const g = new THREE.PlaneGeometry(260, 260, 60, 60); const gp = g.attributes.position;
    for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i); gp.setZ(i, (Math.abs(x) > 16 ? 1 : 0) * (Math.sin(x * 0.15) * 0.9 + Math.cos(y * 0.11) * 0.9)); }
    g.computeVertexNormals(); const dust = mesh(g, M('#a3a6b2', { r: 1 })); dust.rotation.x = -Math.PI / 2; dust.position.z = -60; scene.add(dust); ground.push(dust);
    for (let i = 0; i < 45; i++) { const r = R(0.8, 3.5); const x = (Math.random() < 0.5 ? -1 : 1) * R(theme === 'crater' ? 12 : 6, 45), z = R(-150, 18);
      const rim = mesh(new THREE.TorusGeometry(r, r * 0.22, 8, 28), M('#8e919e', { r: 1 }), x, 0.05, z); rim.rotation.x = Math.PI / 2; rim.scale.z = 0.6; scene.add(rim);
      const fl = mesh(new THREE.CircleGeometry(r, 24), M('#868996', { r: 1 }), x, 0.03, z); fl.rotation.x = -Math.PI / 2; scene.add(fl); }
    if (COSY) {   // cosy Moon: dusty speckles and lots of small pebbles; no plants on the Moon
      scene.add(speckles(1800, () => [R(-30, 30), R(-150, 18)], '#8d909c', 0.15));
      scene.add(speckles(500, () => [R(-30, 30), R(-150, 18)], '#c3c6d0', 0.11));
      for (let i = 0; i < 90; i++) { const r = rock(R(0.08, 0.22), ['#8e919e', '#7d808c', '#b4b7c2'][i % 3]); r.position.set(R(-30, 30), 0.05, R(-150, 18)); scene.add(r); }
    }
    for (let i = 0; i < 60; i++) { const r = rock(R(0.2, 0.8), '#8e919e'); r.position.set((Math.random() < 0.5 ? -1 : 1) * R(4, 40), 0.1, R(-150, 18)); scene.add(r); }
    const earth = buildEarth(10); earth.position.set(-40, 45, -150); scene.add(earth); anim.push((t, dt) => { earth.rotation.y += dt * 0.05; });
    if (theme === 'apollo') { // the landing site at the end of the trail: a generic lunar lander and a flag
      const lander = new THREE.Group(); lander.position.set(0, 0, T.stopPos(9).z - 9); scene.add(lander);
      lander.add(mesh(new THREE.BoxGeometry(2.6, 1.2, 2.6), M('#d9a520', { metal: 0.3 }), 0, 1.6, 0));
      lander.add(mesh(new THREE.CylinderGeometry(1.1, 1.3, 1.4, 8), M('#c9cfe8'), 0, 2.9, 0));
      for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; const leg = mesh(new THREE.CylinderGeometry(0.07, 0.07, 2.2, 6), M('#c9cfe8'), Math.cos(a) * 1.7, 0.9, Math.sin(a) * 1.7); leg.rotation.z = Math.cos(a) * 0.4; leg.rotation.x = -Math.sin(a) * 0.4; lander.add(leg); lander.add(mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 10), M('#c9cfe8'), Math.cos(a) * 2.1, 0.04, Math.sin(a) * 2.1)); }
      addLabel(lander, '🛬 Landing site', 4.2);
    }
    if (theme === 'buggy') vehicle = moonBuggy();
    if (vehicle) scene.add(vehicle);
  }

  // stops
  const placeStop = i => {
    const pos = T.stopPos(i); let obj;
    if (theme === 'outback') { obj = flagPost(['#ffc22e', '#18a35d', '#2b5cff', '#ff7ab6'][i % 4]); obj.position.set(pos.x + 2.2, 0, pos.z); }
    else if (theme === 'crater') { obj = craterStop(); obj.position.set(pos.x, 0, pos.z); }
    else if (theme === 'apollo') { obj = flagPost(['#ff5a36', '#ffc22e', '#2b5cff', '#18a35d'][i % 4]); obj.position.set(pos.x + 1.8, 0, pos.z); }
    else if (theme === 'buggy') { obj = gate(); obj.position.set(pos.x, 0, pos.z); }
    else if (theme === 'rover') { obj = rockSample(); obj.position.set(pos.x + 1.8, 0, pos.z); }
    else if (theme === 'olympus') { obj = ledge(pos.y); obj.position.set(pos.x, 0, pos.z); }
    else if (theme === 'glide') { obj = rockTower(pos.y - 0.55); obj.position.set(pos.x, 0, pos.z); }
    else if (theme === 'icedrill') { obj = drillRig(); obj.position.set(pos.x + 1.8, 0, pos.z - 0.4); }
    else if (theme === 'farside') { obj = radioDish(); obj.position.set(pos.x + (pos.x > 0 ? 2.4 : -2.4), 0, pos.z - 0.5); obj.rotation.y = pos.x > 0 ? -0.6 : 0.6; }
    else if (WZ) {
      const k = ZC.prop, cols = ['#ffc22e', '#18a35d', '#2b5cff', '#ff7ab6'];
      if (k === 'flag') { obj = flagPost(cols[i % 4]); obj.position.set(pos.x + 2.2, 0, pos.z); }
      else if (k === 'ledge') { obj = ledge(pos.y, E.G.rim, E.G.plain); obj.position.set(pos.x, 0, pos.z); }
      else if (k === 'floatpad') { obj = floatPad(); obj.position.set(pos.x, pos.y - 0.55, pos.z); }
      else if (k === 'lander') { obj = lander(['#d9a520', '#c9cfe8', '#ff7a2e'][i % 3]); obj.position.set(pos.x + 2.0, 0, pos.z - 0.4); }
      else if (k === 'panel') { obj = solarPanel(); obj.position.set(pos.x + 2.2, 0, pos.z); }
      else if (k === 'pylon') { obj = pylon(pos.y); obj.position.copy(pos); }
      else if (k === 'tower') { obj = rockTower(pos.y - 0.55, E.G.rim); obj.position.set(pos.x, 0, pos.z); }
      else if (k === 'geyser') { obj = geyserVent(anim); obj.position.set(pos.x + 2.0, 0, pos.z - 0.3); }
      else if (k === 'crystal') { obj = crystalCluster(); obj.position.set(pos.x + 2.0, 0, pos.z - 0.3); }
      else { obj = rockSample(); obj.position.set(pos.x + 1.8, 0, pos.z); }
    }
    else if (theme === 'rainforest') {
      obj = new THREE.Group(); obj.position.copy(pos);
      const tr = bigTree(pos.y + 6); tr.position.set(pos.x > 0 ? 2.2 : -2.2, -pos.y, -0.6); obj.add(tr);
      obj.add(platform());
    } else { obj = consoleDesk(['#5ef0c0', '#5ec8ff', '#ffc22e', '#ff7ab6', '#8a7dff'][i % 5]); obj.position.set(pos.x, 0, pos.z - 1.6); obj.rotation.y = 0; }
    scene.add(obj);
    const ring = mesh(new THREE.TorusGeometry(1.1, 0.08, 8, 32), M('#fff4a0', { e: 0xffd000, unique: true, op: 0.9 }), pos.x, pos.y + 0.2, pos.z); ring.rotation.x = Math.PI / 2; scene.add(ring);
    const glow = glowSprite(0xfff4c2, 2.6); glow.position.set(pos.x, pos.y + 1.4, pos.z); scene.add(glow);
    obj.userData.idx = i; obj.userData.pos = pos; obj.userData.ring = ring; obj.userData.glow = glow; obj.userData.done = false;
    obj.userData.label = addLabel(obj, T.label(i), { rainforest: 3.2, outback: 3.1, apollo: 3.1, farside: 4.6, buggy: 3.4, crater: 1.6, rover: 2.6, olympus: 2.2, glide: 2.4, icedrill: 3.6 }[theme] || (WZ && (ZC.prop === 'tower' ? pos.y + 1.6 : LABEL_H[ZC.prop])) || 2.6);
    stops.push(obj);
    // safety net: every stop must be reachable, so the walking area always widens to include it with room to spare
    if (T.bounds) { const B = T.bounds; B[0] = Math.min(B[0], pos.x - 3); B[1] = Math.max(B[1], pos.x + 3); B[2] = Math.min(B[2], pos.z - 3); B[3] = Math.max(B[3], pos.z + 3); }
    // zip cables
    if (theme === 'rainforest' || (WZ && ZIP)) {
      const a = i === 0 ? T.start : T.stopPos(i - 1), b = pos;
      const pts = []; for (let k = 0; k <= 16; k++) { const u = k / 16; pts.push(new THREE.Vector3().lerpVectors(a, b, u).add(new THREE.Vector3(0, 2.3 - Math.sin(Math.PI * u) * 0.9, 0))); }
      const cable = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.04, 6), M('#2a2f45')); scene.add(cable);
    }
    if (theme === 'apollo') { // footprints leading to each marker
      const a = i === 0 ? T.start : T.stopPos(i - 1);
      for (let k = 1; k < 10; k++) { const q = new THREE.Vector3().lerpVectors(a, pos, k / 10); const f = mesh(new THREE.CircleGeometry(0.16, 8), M('#6e717d'), q.x + (k % 2 ? 0.22 : -0.22), 0.03, q.z); f.rotation.x = -Math.PI / 2; f.scale.y = 1.9; scene.add(f); }
    }
    if (theme === 'outback' || theme === 'buggy' || theme === 'rover' || (WZ && ZC.mode === 'ride')) { // tyre tracks
      const a = i === 0 ? T.start : T.stopPos(i - 1);
      for (let k = 0; k < 8; k++) { const u = k / 8; const q = segPoint(a, pos, u); const d = mesh(new THREE.CircleGeometry(0.9, 12), M(WZ ? E.G.floor : theme === 'buggy' ? '#8b8e9a' : theme === 'rover' ? '#a8502e' : '#b85f2e'), q.x, 0.03, q.z); d.rotation.x = -Math.PI / 2; d.scale.y = 1.6; scene.add(d); }
    }
    return obj;
  };
  // the route between two stops: a gentle curve on the ground, a sagging cable in the trees, a straight walk indoors
  function segPoint(a, b, u) {
    const v = new THREE.Vector3().lerpVectors(a, b, u);
    if (theme === 'outback') v.x += Math.sin(Math.PI * u) * 1.5;
    if (ZIP) v.y -= Math.sin(Math.PI * u) * 0.9;
    if (HOP) v.y += Math.sin(Math.PI * u) * (theme === 'olympus' || WZ ? 2.5 : 4);   // big low-gravity hop
    if (FLY) v.y += Math.sin(Math.PI * u) * 1.5;
    if (theme === 'buggy' || theme === 'rover' || (WZ && ZC.mode === 'ride')) v.x += Math.sin(Math.PI * u) * 1.2;
    return v;
  }
  if (theme === 'rainforest') { const st = new THREE.Group(); st.position.copy(T.start); st.add(platform()); scene.add(st); const tr = bigTree(T.start.y + 6); tr.position.set(T.start.x + 2.2, 0, T.start.z - 0.6); scene.add(tr); }
  const n = cb.count || 10; for (let i = 0; i < n; i++) placeStop(i);

  const av = buildAvatar(p.look); av.position.copy(T.start); scene.add(av);
  const sh = blobShadow(0.8); scene.add(sh); sh.visible = !ZIP && !FLY;
  if (WZ && FLY && ZC.prop === 'tower') { const st = rockTower(T.start.y - 0.55, E.G.rim); st.position.set(T.start.x, 0, T.start.z); scene.add(st); }
  else if (WZ && FLY) { const st = floatPad(); st.position.set(T.start.x, T.start.y - 0.55, T.start.z); scene.add(st); }
  if (WZ && ZIP) { const st = pylon(T.start.y); st.position.copy(T.start); scene.add(st); }
  if (theme === 'glide') { const st = rockTower(T.start.y - 0.55); st.position.set(T.start.x, 0, T.start.z); scene.add(st); }
  const trolley = new THREE.Group(); trolley.add(mesh(new THREE.BoxGeometry(0.35, 0.25, 0.5), M('#ffc22e'))); trolley.add(mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), M('#20243a'), 0, -0.5, 0));
  const handle = mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.9, 8), M('#20243a'), 0, -0.95, 0); handle.rotation.z = Math.PI / 2; trolley.add(handle);
  trolley.visible = false; scene.add(trolley);
  const bot = buildSprocket(); bot.position.copy(T.start).add(new THREE.Vector3(1.5, 2, 0)); scene.add(bot);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 400);
  const CAM = COSY && !RAIL ? T.camOff.clone().add(new THREE.Vector3(0, 1.8, -0.8)) : T.camOff;
  camera.position.copy(av.position).add(CAM);
  let current = 0, locked = false, travel = null; const tmp = new THREE.Vector3(); const base = T.start.clone();

  const arrow = guideArrow(); scene.add(arrow);
  const ctl = {
    targets: () => stops.map(s => ({ x: s.userData.pos.x, z: s.userData.pos.z })),   // for the reachability check
    scene, camera,
    update(dt, t) {
      let state = T.mode === 'ride' ? 'ride' : 'idle';
      if (vehicle) av.position.copy(base);   // work with the bike's real spot, not the seat offset
      const j = ctl.joy || { x: 0, y: 0 }, jl = Math.hypot(j.x, j.y);
      if (jl > 0.2 && !locked && !travel) {
        if (RAIL) ctl.goTo(current);    // on the zipline (or crater hops) any push sends you to the next stop
        else {
          const want = Math.atan2(j.x, j.y);
          if (vehicle) {
            // drive like a vehicle: turn towards the stick direction and always move the way the bike is facing (never sideways or backwards)
            const d = angDiff(want, av.rotation.y); av.rotation.y += Math.sign(d) * Math.min(Math.abs(d), dt * 3.2);
            const go = Math.max(0, Math.cos(d)) * Math.min(1, jl);
            av.position.x += Math.sin(av.rotation.y) * T.speed * go * dt; av.position.z += Math.cos(av.rotation.y) * T.speed * go * dt;
          } else {
            tmp.set(j.x, 0, j.y).normalize(); av.position.addScaledVector(tmp, T.speed * 0.9 * dt * Math.min(1, jl));
            av.rotation.y += angDiff(want, av.rotation.y) * Math.min(1, dt * 8);
          }
          const B = T.bounds; av.position.x = THREE.MathUtils.clamp(av.position.x, B[0], B[1]); av.position.z = THREE.MathUtils.clamp(av.position.z, B[2], B[3]);
          if (WALK) state = 'walk';
          if (vehicle) vehicle.userData.wheels.forEach(w => { w.rotation.x += dt * 12; });
          const s0 = stops[current]; if (s0 && !s0.userData.done && tmp.set(av.position.x - s0.userData.pos.x, 0, av.position.z - s0.userData.pos.z).length() < 1.5) ctl.openStop(current);
        }
      }
      if (travel) {
        travel.u = Math.min(1, travel.u + dt * T.speed / travel.len);
        const e = travel.u < 0.5 ? 2 * travel.u * travel.u : 1 - Math.pow(-2 * travel.u + 2, 2) / 2;
        const pos = segPoint(travel.a, travel.b, e);
        const ahead = segPoint(travel.a, travel.b, Math.min(1, e + 0.02)).sub(pos); ahead.y = 0;
        if (ahead.lengthSq() > 1e-6) { const want = Math.atan2(ahead.x, ahead.z); av.rotation.y += angDiff(want, av.rotation.y) * Math.min(1, dt * 8); }
        av.position.copy(pos);
        if (ZIP) { state = 'hang'; av.position.y -= 0.2 + Math.sin(Math.PI * e) * 0.15; }
        else if (HOP) state = 'cheer';
        else if (FLY) state = 'ride';
        else if (WALK) state = 'walk';
        if (vehicle) vehicle.userData.wheels.forEach(w => { w.rotation.x += dt * 12; });
        if (travel.u >= 1) { av.position.copy(travel.b); const f = travel.done; travel = null; f && f(); }
      }
      if (FLY && state === 'idle') state = 'ride';
      animate(av, t, dt, locked && av.userData.cheer ? 'cheer' : state);
      if (heli) { const hov = travel ? 0.5 * Math.sin(Math.PI * travel.u) : 0; av.position.y += hov; heli.position.set(av.position.x, av.position.y - 0.55, av.position.z); heli.rotation.y = av.rotation.y; heli.userData.rotor.rotation.y += dt * 30; heli.userData.rotor2.rotation.y -= dt * 30; }
      if (vehicle) { base.copy(av.position); base.y = 0; vehicle.position.set(base.x, Math.abs(Math.sin(t * 13)) * (travel ? 0.05 : 0), base.z); vehicle.rotation.y = av.rotation.y; tmp.set(0, 0, -0.25).applyAxisAngle(new THREE.Vector3(0, 1, 0), av.rotation.y); av.position.set(base.x + tmp.x, vehicle.position.y + 0.55, base.z + tmp.z); }
      trolley.visible = ZIP && !!travel; if (trolley.visible) { trolley.position.copy(av.position).add(tmp.set(0, 2.3, 0)); trolley.rotation.y = av.rotation.y + Math.PI / 2; }
      sh.position.set(av.position.x, T.followY && !travel ? av.position.y + 0.04 : 0.04, av.position.z);
      tmp.set(av.position.x - 1.6, av.position.y + 2.3 + Math.sin(t * 2.2) * 0.2, av.position.z + 0.5); bot.position.lerp(tmp, Math.min(1, dt * 2.5));
      tmp.copy(av.position).add(CAM); if (RAIL && !T.followY) tmp.y = T.start.y + T.camOff.y; camera.position.lerp(tmp, Math.min(1, dt * 2.5));
      tmp.copy(av.position).add(T.look); if (RAIL && !T.followY) tmp.y = T.start.y + T.look.y; camera.lookAt(tmp);
      stops.forEach((s, i) => { const u = s.userData, on = i === current && !u.done; u.ring.visible = on; u.glow.visible = on; u.ring.scale.setScalar(1 + Math.sin(t * 4) * 0.08);
        if (u.flag) u.flag.rotation.y = Math.sin(t * 3 + i) * 0.2; if (s.userData.screen) s.userData.screen.material.emissiveIntensity = u.done ? 0.3 : 1 + (on ? Math.sin(t * 6) * 0.5 : 0); });
      const g0 = stops[current]; if (g0 && !locked && !travel) arrow.userData.point(ZIP || T.followY ? av.position : tmp.set(av.position.x, 0, av.position.z), g0.userData.pos, t, 2.2, theme === 'rainforest' ? 0.3 : 0.35, 3.3); else arrow.visible = false;
      anim.forEach(f => f(t, dt));
    },
    onTap(x, y) {
      if (locked || travel) return;
      const hit = pick(x, y, camera, [...stops, ...ground]);
      let o = hit && hit.object; while (o && o.userData.idx === undefined && o.parent) o = o.parent;
      if (o && o.userData.idx !== undefined && o.userData.idx !== current && !o.userData.done) { cb.onWrongStop && cb.onWrongStop(current); return; }
      // tapping the glowing stop takes you there; on the zipline any tap sends you along the cable
      if (RAIL || (o && o.userData.idx === current)) ctl.goTo(current);
    },
    goTo(i, instant = false) {
      if (!stops[i] || stops[i].userData.done || locked) return;
      const b = stops[i].userData.pos.clone(); const a = RAIL && i > 0 ? stops[i - 1].userData.pos.clone() : T.followY ? av.position.clone() : av.position.clone().setY(b.y);
      if (instant) { av.position.copy(b); ctl.openStop(i); return; }
      locked = false; sfx.whoosh && RAIL && sfx.whoosh();
      travel = { a, b, u: 0, len: Math.max(2, av.position.distanceTo(b)), done: () => ctl.openStop(i) };
    },
    openStop(i) { locked = true; sfx.tap(); setTimeout(() => cb.onStop(i), 350); },
    stopDone(i) { const u = stops[i].userData; u.done = true; u.label.el.innerHTML = '✨'; current = i + 1; locked = false; sfx.coin(); },
    addStop() { return placeStop(stops.length); },
    celebrate() { locked = true; av.userData.cheer = true; },
    unlock() { locked = false; },
    get current() { return current; }, avatar: av,
  };
  // aliases so the zone runner can treat every zone the same way
  ctl.openClam = ctl.openStop; ctl.clamDone = ctl.stopDone; ctl.addClam = ctl.addStop;
  setScene(ctl); walkStick(ctl);
  if (vehicle) av.rotation.y = Math.PI; else wave(av);   // the quad bike starts facing down the track
  return ctl;
}
