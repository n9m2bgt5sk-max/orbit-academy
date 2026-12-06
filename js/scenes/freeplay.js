// Free play: no questions, just fun, and every game has a goal to finish. Unlocked once a world's 4 beacons are lit.
// Earth = Beach Buggy Race (drive through 10 gates round the course as fast as you can).
// Moon  = Low-Gravity Ring Jump (one sixth gravity: jump through 10 floating rings in order to reach the finish arch).
// Mars  = Canyon Target Patrol (sit-on helicopter: Lift to climb, FIRE to tag 12 moving practice drones).
// Modes: race | rings | targets | collect (collect every coin). Other worlds reuse these with their own scenery.
import { THREE, setScene, lights, mesh, M, blobShadow, addLabel, gradientSky, glowSprite, walkStick, actionButton, guideArrow, angDiff, starField, COSY } from '../engine.js';
import { buildAvatar, animate } from '../avatar.js';
import { buildEarth, rock, cosyPalm, spikyBush, grassBlades, speckles, shell, crab } from '../models.js';
import { quadBike, moonBuggy, helicopter, marsRover, jetSled } from './trail.js';
import { sfx } from '../ui.js';
import { WORLDS, worldSky, worldExtras, worldRock } from '../worlds.js';

let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; const R = (a, b) => a + rnd() * (b - a);

export const FREE = {
  earth: { name: 'Beach Buggy Race', mode: 'race', goal: 'Drive through all 16 gates, in order, as fast as you can!', emoji: '🏖️', g: 16, ground: '#ecd29a', speck: '#d9bb80', jump: 7.5, speed: 11 },
  moon: { name: 'Low-Gravity Ring Jump', mode: 'rings', goal: 'Jump through all 10 floating rings in order, then drive through the finish arch!', emoji: '🌙', g: 16 / 6, ground: '#a9acb8', speck: '#8d909c', jump: 4.2, speed: 10 },
  mars: { name: 'Canyon Target Patrol', mode: 'targets', goal: 'Fly the helicopter and tag all 12 moving practice drones with FIRE!', emoji: '🚁', g: 4, ground: '#c96f44', speck: '#a8502e', jump: 4.2, speed: 9, fly: true, top: 11 },
};

// the worlds beyond Mars bring their own free play game and colours
for (const [w, WC] of Object.entries(WORLDS)) FREE[w] = { ...WC.free, ground: WC.env.G.plain, speck: WC.env.G.speck, cfg: WC };

export function freePlayScene(p, world, cb) {
  const W = FREE[world]; const moon = world === 'moon', mars = world === 'mars', FLY = !!W.fly; seed = moon ? 21 : mars ? 31 : 11 + world.length * 13; const WC = W.cfg, E = WC && WC.env;
  const scene = new THREE.Scene(); const anim = [];
  const SIZE = 46;   // the park is a circle this big; you cannot drive out of it
  // bumps and ramps: smooth mounds the buggy can launch off
  const bumps = [];
  for (let i = 0; i < 16; i++) { const a = i * 2.4 + R(0, 0.6), r = 9 + (i % 4) * 8 + R(0, 4); bumps.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, h: R(1.6, 3.2), w: R(3, 5) }); }
  // a big ramp line: ridges in a row for jumping
  for (let i = 0; i < 4; i++) bumps.push({ x: -6 + i * 4, z: -22, h: 1.6 + i * 0.6, w: 2.2 });
  const hAt = (x, z) => { let h = 0; for (const b of bumps) { const d2 = ((x - b.x) ** 2 + (z - b.z) ** 2) / (b.w * b.w); if (d2 < 9) h += b.h * Math.exp(-d2); } const r = Math.hypot(x, z); if (r > SIZE - 3) h += (r - (SIZE - 3)) * 1.2; return h; };

  if (E) {
    anim.push(...worldSky(scene, E)); anim.push(...worldExtras(scene, E, (E.extras || []).filter(x => x === 'volcano' || x === 'lineae' || x === 'dunes' || x === 'cantaloupe' || x === 'blades'), { farOnly: true }));
  } else if (mars) {
    scene.add(gradientSky('#d89a6e', '#f4d2a8')); scene.fog = new THREE.Fog('#f0c49a', 60, 170);
    lights(scene, { sky: 0xffe0c0, ground: 0x8a3a1a, hemi: 1.0, key: 1.6, keyColor: 0xffe8d0, rim: 0.5 });
    const ph = rock(2.2, '#8a7a6e'); ph.position.set(-40, 45, -130); scene.add(ph);   // Phobos
  } else if (moon) {
    scene.background = new THREE.Color('#05060f'); scene.add(starField(1800, 300, 1.6));
    lights(scene, { sky: 0xe8ecff, ground: 0x2a2d3a, hemi: 0.75, key: 2.0, keyColor: 0xffffff, rim: 0.9, rimColor: 0x9fb2ff });
    const e = buildEarth(10); e.position.set(-40, 42, -120); scene.add(e); anim.push((t, dt) => { e.rotation.y += dt * 0.05; });
  } else {
    scene.add(gradientSky('#5fb6ff', '#d8f0ff')); scene.fog = new THREE.Fog('#bfe3ff', 60, 160);
    lights(scene, { sky: 0xdff1ff, ground: 0x4c7a3a, hemi: 1.0, key: 1.6, rim: 0.6 });
    const sea = mesh(new THREE.CircleGeometry(260, 64), M('#2a9df4', { r: 0.25 }), 0, -0.4, 0); sea.rotation.x = -Math.PI / 2; scene.add(sea);
  }
  // ground mesh shaped by hAt
  const geo = new THREE.CircleGeometry(SIZE + 4, 96, 0, Math.PI * 2); const pos = geo.attributes.position;
  const g2 = new THREE.PlaneGeometry((SIZE + 4) * 2, (SIZE + 4) * 2, 110, 110); const gp = g2.attributes.position;
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), y = gp.getY(i); gp.setZ(i, Math.hypot(x, y) > SIZE + 3 ? -1 : hAt(x, -y)); }
  g2.computeVertexNormals(); geo.dispose(); void pos;
  // shade the ground by height so the dunes and ramps are easy to see: tops lighter, slopes darker
  const base0 = new THREE.Color(W.ground), hi = base0.clone().offsetHSL(0, -0.05, 0.08), lo = base0.clone().offsetHSL(0, 0.04, -0.14); const cols = [];
  for (let i = 0; i < gp.count; i++) { const x = gp.getX(i), z = -gp.getY(i), h = gp.getZ(i); const sl = Math.min(1, Math.hypot(hAt(x + 0.4, z) - hAt(x - 0.4, z), hAt(x, z + 0.4) - hAt(x, z - 0.4)) * 1.6); const c = base0.clone().lerp(lo, sl * 0.8).lerp(hi, Math.min(1, Math.max(0, h) / 3) * (1 - sl)); cols.push(c.r, c.g, c.b); }
  g2.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  const gmat = M('#ffffff', { unique: true }); gmat.vertexColors = true;
  const ground = mesh(g2, gmat); ground.rotation.x = -Math.PI / 2; scene.add(ground);
  scene.add(speckles(1500, () => { const a = rnd() * 6.28, r = Math.sqrt(rnd()) * (SIZE - 2); return [Math.cos(a) * r, Math.sin(a) * r]; }, W.speck, 0.16, (x, z) => hAt(x, z)));
  // scenery that suits each world
  const edge = (n, f) => { for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2 + R(0, 0.2), r = SIZE + R(-1, 2); f(Math.cos(a) * r, Math.sin(a) * r, i); } };
  const towers = [];
  if (E) {   // pebbles in the world's colours, and big boulders round the edge
    for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, r = R(4, SIZE - 4); const x = Math.cos(a) * r, z = Math.sin(a) * r; const s = worldRock(E, R(0.1, 0.3), i); s.position.set(x, hAt(x, z) + 0.05, z); scene.add(s); }
    edge(26, (x, z, i) => { const s = worldRock(E, R(1.2, 2.6), i); s.position.set(x, 0.5, z); scene.add(s); });
    if (E.craters) for (let i = 0; i < 12; i++) { const a = i * 2.1, r = 14 + (i % 3) * 10; const x = Math.cos(a) * r, z = Math.sin(a) * r, cr = R(1, 2.2);
      const rim = mesh(new THREE.TorusGeometry(cr, cr * 0.2, 8, 24), M(E.G.rim), x, hAt(x, z) + 0.06, z); rim.rotation.x = Math.PI / 2; rim.scale.z = 0.5; scene.add(rim); }
  } else if (mars) {   // canyon: tall rock towers to fly around, high canyon walls at the edge, and small rocks
    for (let i = 0; i < 9; i++) { const a = i * 0.7 + 0.4, r = 12 + (i % 3) * 9; const x = Math.cos(a * 2.3) * r, z = Math.sin(a * 2.3) * r, h = R(4, 8);
      const t = mesh(new THREE.CylinderGeometry(R(1.4, 2), R(2.4, 3.2), h, 7), M(['#b5583a', '#a9512f', '#c96f44'][i % 3], { flat: true }), x, h / 2 + hAt(x, z) - 0.3, z); scene.add(t); towers.push({ x, z, r: 3.0, h: h + hAt(x, z) - 0.3 }); }
    edge(30, (x, z, i) => { const h = R(9, 16); const t = mesh(new THREE.CylinderGeometry(R(3, 5), R(5, 7), h, 7), M(['#b5583a', '#a9512f', '#8f3f25'][i % 3], { flat: true }), x * 1.08, h / 2 - 1, z * 1.08); scene.add(t); });
    for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, r = R(4, SIZE - 4); const x = Math.cos(a) * r, z = Math.sin(a) * r; const s = rock(R(0.1, 0.35), ['#8f3f25', '#a9512f', '#7a3520'][i % 3]); s.position.set(x, hAt(x, z) + 0.05, z); scene.add(s); }
    for (let i = 0; i < 40; i++) { const d = glowSprite(0xe0a070, R(2, 5)); d.material.opacity = 0.16; scene.add(d); const ph2 = R(0, 100), yy = R(1, 9), zz = R(-40, 40); anim.push(t => { d.position.set(((t * 5 + ph2 * 7) % 90) - 45, yy + Math.sin(t + ph2) * 0.5, zz); }); }
  } else if (moon) {
    for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, r = R(4, SIZE - 4); const x = Math.cos(a) * r, z = Math.sin(a) * r; const s = rock(R(0.1, 0.3), ['#8e919e', '#7d808c', '#b4b7c2'][i % 3]); s.position.set(x, hAt(x, z) + 0.05, z); scene.add(s); }
    edge(26, (x, z) => { const s = rock(R(1.2, 2.6), '#8e919e'); s.position.set(x, 0.5, z); scene.add(s); });
  } else {
    edge(22, (x, z, i) => { const t = cosyPalm(R(3.6, 5)); t.position.set(x, hAt(x, z) - 0.2, z); t.rotation.y = i; scene.add(t); });
    edge(16, (x, z) => { const b = spikyBush(R(0.8, 1.2), false); b.position.set(x * 0.97, hAt(x * 0.97, z * 0.97) - 0.2, z * 0.97); scene.add(b); });
    scene.add(grassBlades(900, SIZE + 2, (x, z) => Math.hypot(x, z) > SIZE - 6, ['#7fa84a', '#8fb557', '#6f9a42'], (x, z) => hAt(x, z) - 0.05));
    for (let i = 0; i < 30; i++) { const a = rnd() * 6.28, r = R(6, SIZE - 4); const x = Math.cos(a) * r, z = Math.sin(a) * r; const s = shell(i); s.scale.setScalar(2); s.position.set(x, hAt(x, z) + 0.02, z); scene.add(s); }
    for (let i = 0; i < 4; i++) { const c = crab(); c.scale.setScalar(2.2); scene.add(c); const a0 = i * 1.6, ph = i * 1.3; anim.push(t => { const a = a0 + Math.sin(t * 0.3 + ph) * 0.15, r = SIZE - 5 + Math.sin(t * 0.7 + ph) * 1.2; const x = Math.cos(a) * r, z = Math.sin(a) * r; c.position.set(x, hAt(x, z), z); c.rotation.y = -a; }); }
  }
  const base0z = 6; const base = new THREE.Vector3(0, 0, base0z);
  // ---------- the goal ----------
  const MODE = W.mode || 'collect'; const goals = []; let gi = 0, finished = false, started = false, clock = 0, got = 0;
  const glowMat = col => M(col, { e: new THREE.Color(col).multiplyScalar(0.5).getHex(), unique: true });
  const loop = (k, n, R0, cz) => { const th = (k + 1) / n * Math.PI * 2; return [R0 * Math.sin(th), cz + R0 * Math.cos(th), th]; };   // points round a loop that starts and ends at the start line
  function gateAt(x, z, th, col, label) {
    const g = new THREE.Group(); g.position.set(x, hAt(x, z), z); g.rotation.y = th + Math.PI / 2; scene.add(g);
    [-2.8, 2.8].forEach(px => g.add(mesh(new THREE.CylinderGeometry(0.15, 0.15, 3.2, 8), M('#ffffff'), px, 1.6, 0)));
    const ban = mesh(new THREE.BoxGeometry(5.8, 0.7, 0.12), glowMat(col), 0, 3.1, 0); g.add(ban);
    if (label) addLabel(g, label, 4.2);
    g.userData.ban = ban; return g;
  }
  if (MODE === 'race') {
    const NG = W.gates || 16; for (let k = 0; k < NG; k++) { const [lx, lz, th] = loop(k, NG, 22, base0z - 22); const x0 = lx * 1.5, z0 = lz; const wob = k === NG - 1 ? 0 : Math.sin(k * 2.1) * 4;   /* an oval course that fits inside the beach */ const x = x0 + Math.sin(th) * wob, z = z0 + Math.cos(th) * wob; const g = gateAt(x, z, th, k === NG - 1 ? '#ff5a36' : '#ffc22e', k === NG - 1 ? '🏁 Finish' : `${k + 1}`); g.userData.pos = new THREE.Vector3(x, hAt(x, z) + 1, z); goals.push(g); }
  } else if (MODE === 'rings') {
    for (let k = 0; k < 10; k++) { const [x, z, th] = loop(k, 11, 20, base0z - 20); const cy = hAt(x, z) + 3; const r = mesh(new THREE.TorusGeometry(1.8, 0.16, 10, 36), glowMat('#5ec8ff'), x, cy, z); r.rotation.y = th + Math.PI / 2; scene.add(r); r.userData.pos = new THREE.Vector3(x, cy, z); addLabel(r, `${k + 1}`, 2.4); goals.push(r); }
    const [x, z, th] = loop(10, 11, 20, base0z - 20); const g = gateAt(x, z, th, '#ff5a36', '🏁 Finish'); g.userData.pos = new THREE.Vector3(x, hAt(x, z) + 1, z); goals.push(g);
  } else if (MODE === 'targets') {
    for (let k = 0; k < 12; k++) { const d = new THREE.Group(); scene.add(d);
      d.add(mesh(new THREE.SphereGeometry(0.55, 14, 10), glowMat('#ff5a36')));
      const ring = mesh(new THREE.TorusGeometry(0.95, 0.08, 6, 24), M('#ffffff')); ring.rotation.x = Math.PI / 2; d.add(ring);
      d.add(glowSprite(0xffb090, 2.2));
      const a0 = k / 12 * Math.PI * 2, rr = 10 + (k % 3) * 9, cx = Math.cos(a0) * rr, cz = Math.sin(a0) * rr, orb = R(2.5, 5), sp = R(0.25, 0.5) * (k % 2 ? 1 : -1), hy = R(2.5, 7), ph = R(0, 6);
      d.userData.move = t => { const x = cx + Math.cos(t * sp + ph) * orb, z = cz + Math.sin(t * sp + ph) * orb; d.position.set(x, hAt(x, z) + hy + Math.sin(t * 1.3 + ph) * 0.6, z); ring.rotation.z = t * 2; };
      d.userData.move(0); d.userData.pos = d.position; goals.push(d); }
  } else {   // collect: 20 coins, some on the ground, some high above the ramps
    const coinGeo = new THREE.CylinderGeometry(0.55, 0.55, 0.12, 20), coinMat = M('#ffd23e', { e: 0x996600 });
    for (let i = 0; i < 20; i++) { let x, z, y; if (i < 10) { const b = bumps[i % bumps.length]; x = b.x + R(-1, 1); z = b.z + R(-1, 1); y = hAt(x, z) + (FLY ? R(3, 7) : W.g < 8 ? R(2, 3.2) : R(1, 1.8)); } else { const a = rnd() * 6.28, r = R(5, SIZE - 6); x = Math.cos(a) * r; z = Math.sin(a) * r; y = hAt(x, z) + 1; }
      const c = mesh(coinGeo, coinMat, x, y, z); c.rotation.x = Math.PI / 2; c.add(glowSprite(0xfff0a0, 1.6)); scene.add(c); c.userData.pos = c.position; goals.push(c); }
  }
  const total = goals.length;
  // FIRE: little paint-ball bolts for the target game
  const bolts = []; let cool = 0;
  const fire = () => { if (cool > 0 || finished) return; cool = 0.22; const b = mesh(new THREE.SphereGeometry(0.22, 8, 6), glowMat('#5ef0c0'), base.x, y + 0.9, base.z); scene.add(b); bolts.push({ m: b, v: new THREE.Vector3(Math.sin(heading), 0, Math.cos(heading)).multiplyScalar(38), life: 1.1 }); sfx.tap(); };

  // the buggy and driver
  const VEH = { rover: marsRover, buggy: moonBuggy, quad: quadBike, heli: helicopter, jet: jetSled };
  const vehicle = W.vehicle ? VEH[W.vehicle]() : mars ? helicopter() : moon ? moonBuggy() : quadBike(); scene.add(vehicle);
  const av = buildAvatar(p.look); scene.add(av);
  const sh = blobShadow(1.1); scene.add(sh);
  let heading = Math.PI, vy = 0, y = 0, air = false, fwd = 0, airTime = 0;
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 500); const camOff = new THREE.Vector3(0, 6.5, 10.5);
  camera.position.copy(base).add(camOff);
  const arrow = guideArrow(); scene.add(arrow);
  const tmp = new THREE.Vector3();
  const jump = () => {
    if (FLY) { if (y < hAt(base.x, base.z) + W.top) { air = true; vy = Math.max(vy, 0) + W.jump * 0.75; vy = Math.min(vy, W.jump * 1.4); sfx.whoosh(); } return; }   // each tap of Lift gives the rotors a boost
    if (!air) { air = true; vy = W.jump; sfx.whoosh(); }
  };

  const ctl = {
    scene, camera, avatar: av, world,
    get stars() { return MODE === 'race' || MODE === 'rings' ? gi : got; },
    get done() { return finished; }, get time() { return clock; }, mode: MODE, total, fire,
    update(dt, t) {
      anim.forEach(f => f(t, dt));
      const j = ctl.joy || { x: 0, y: 0 }, jl = Math.hypot(j.x, j.y);
      if (jl > 0.2) {
        // drive like a vehicle: turn towards the stick and only move the way the buggy faces
        const want = Math.atan2(j.x, j.y); const d = angDiff(want, heading); heading += Math.sign(d) * Math.min(Math.abs(d), dt * 3.2);
        fwd = W.speed * Math.max(0, Math.cos(d)) * Math.min(1, jl);
      } else if (!air || FLY) fwd = 0;   // let go of the stick: stop dead (a buggy in the air keeps flying until it lands; the helicopter just hovers)
      base.x += Math.sin(heading) * fwd * dt; base.z += Math.cos(heading) * fwd * dt;
      const r = Math.hypot(base.x, base.z); if (r > SIZE - 2) base.multiplyScalar((SIZE - 2) / r);
      for (const tw of towers) { const dx = base.x - tw.x, dz = base.z - tw.z, d = Math.hypot(dx, dz); if (d < tw.r && y < tw.h - 0.2) { base.x = tw.x + dx / (d || 1) * tw.r; base.z = tw.z + dz / (d || 1) * tw.r; } }   // fly round the towers, or over them
      let gy = hAt(base.x, base.z); for (const tw of towers) if (Math.hypot(base.x - tw.x, base.z - tw.z) < tw.r && y >= tw.h - 0.2) gy = Math.max(gy, tw.h);   // land on a tower top
      if (air) { vy -= W.g * dt; if (FLY) vy = Math.max(vy, -2.2); y += vy * dt; if (FLY && y > gy + W.top) { y = gy + W.top; vy = Math.min(vy, 0); }   /* the helicopter can't fly above the canyon */ airTime += dt; if (y <= gy) { y = gy; air = false; vy = 0; if (airTime > 0.5) sfx.tap(); airTime = 0; } }
      else {
        const ahead = hAt(base.x + Math.sin(heading) * 0.6, base.z + Math.cos(heading) * 0.6);
        const climb = (ahead - gy) / 0.6 * fwd;   // vertical speed from driving up a slope
        if (y > gy + 0.05) { air = true; } else { y = gy; vy = Math.max(0, climb); }
        // driving fast off the top of a ramp launches you
        if (vy > 0.5 && ahead < gy) { air = true; airTime = 0; }
      }
      // tilt the buggy to the slope
      const nx = hAt(base.x + 0.5, base.z) - hAt(base.x - 0.5, base.z), nz = hAt(base.x, base.z + 0.5) - hAt(base.x, base.z - 0.5);
      vehicle.position.set(base.x, y, base.z); vehicle.rotation.set(0, heading, 0);
      if (FLY) { vehicle.rotateX(fwd ? 0.18 : 0); vehicle.userData.rotor.rotation.y += dt * (air ? 32 : 14); vehicle.userData.rotor2.rotation.y -= dt * (air ? 32 : 14); }
      else if (!air) { vehicle.rotateX(-Math.atan(nx * Math.sin(heading) + nz * Math.cos(heading))); }
      else vehicle.rotateX(-Math.max(-0.4, Math.min(0.4, vy * 0.05)));
      if (fwd && vehicle.userData.wheels) vehicle.userData.wheels.forEach(w => { w.rotation.x += dt * fwd * 2; });
      tmp.set(0, 0, -0.25).applyAxisAngle(new THREE.Vector3(0, 1, 0), heading);
      av.position.set(base.x + tmp.x, y + 0.55, base.z + tmp.z); av.rotation.y = heading; animate(av, t, dt, 'ride');
      sh.position.set(base.x, gy + 0.05, base.z); camOff.y = FLY ? 6.5 + Math.max(0, y - gy) * 0.3 : camOff.y; sh.scale.setScalar(Math.max(0.4, 1 - (y - gy) * 0.08));
      // ---------- goal progress ----------
      if (!started && fwd > 0) started = true;
      if (started && !finished) clock += dt;
      cool = Math.max(0, cool - dt);
      const me = tmp.set(base.x, y + 0.9, base.z);
      if (MODE === 'race' || MODE === 'rings') {
        goals.forEach((g, i) => { const on = i === gi && !finished; const m = g.userData.ban || g; if (m.material) m.material.emissiveIntensity = on ? 1.2 + Math.sin(t * 6) * 0.4 : 0.15; g.visible = i >= gi || MODE === 'race'; });
        const g = goals[gi]; if (g && !finished) { const gp = g.userData.pos; const ring = MODE === 'rings' && gi < goals.length - 1;
          const hit = ring ? me.distanceTo(gp) < 2.0 : Math.hypot(gp.x - base.x, gp.z - base.z) < 3.2;
          if (hit) { gi++; sfx.coin(); cb.onGoal && cb.onGoal(gi, total); if (gi >= total) { finished = true; sfx.fanfare(); cb.onFinish && cb.onFinish({ mode: MODE, time: clock }); } } }
      } else {
        for (let i = goals.length - 1; i >= 0; i--) { const g = goals[i]; if (g.userData.move) g.userData.move(t); else g.rotation.z += dt * 2;
          if (MODE === 'collect' && me.distanceTo(g.position) < 1.8) { scene.remove(g); goals.splice(i, 1); got++; sfx.coin(); cb.onGoal && cb.onGoal(got, total); } }
        for (let k = bolts.length - 1; k >= 0; k--) { const b = bolts[k]; b.m.position.addScaledVector(b.v, dt); b.life -= dt;
          let hitI = -1; goals.forEach((g, i) => { if (hitI < 0 && Math.hypot(g.position.x - b.m.position.x, g.position.z - b.m.position.z) < 1.9 && Math.abs(g.position.y - b.m.position.y) < 2.4) hitI = i; });
          if (hitI >= 0) { const g = goals[hitI]; scene.remove(g); goals.splice(hitI, 1); got++; sfx.coin(); cb.onGoal && cb.onGoal(got, total); b.life = 0; }
          if (b.life <= 0) { scene.remove(b.m); bolts.splice(k, 1); } }
        if (!goals.length && !finished) { finished = true; sfx.fanfare(); cb.onFinish && cb.onFinish({ mode: MODE, time: clock }); }
      }
      // point to the next goal (or the nearest one when the order doesn't matter)
      let near = null; if (MODE === 'race' || MODE === 'rings') near = goals[gi]; else { let nd = 1e9; for (const g of goals) { const dd = (g.position.x - base.x) ** 2 + (g.position.z - base.z) ** 2; if (dd < nd) { nd = dd; near = g; } } }
      if (near && !finished) arrow.userData.point(new THREE.Vector3(base.x, gy, base.z), near.userData.pos || near.position, t, 2.5, 0.35, 1.2); else arrow.visible = false;
      tmp.set(base.x, y, base.z).add(camOff); camera.position.lerp(tmp, Math.min(1, dt * 3)); camera.lookAt(base.x, y + 1, base.z - 2);
      ctl.air = air;
    },
    jump,
    targets: () => (MODE === 'race' || MODE === 'rings' ? goals.slice(gi, gi + 1) : goals).map(g => { const q = g.userData.pos || g.position; return { x: q.x, z: q.z, y: q.y }; }),
  };
  // make the avatar position readable by tests like the other scenes (base is the buggy's logical spot)
  av.userData.base = base;
  setScene(ctl); walkStick(ctl);
  actionButton(FLY ? (W.vehicle === 'jet' ? '🚀 Lift' : '🚁 Lift') : '🦘 Jump', jump);
  if (MODE === 'targets') {   // a second big button, above the first, for firing
    const fb = document.createElement('button'); fb.className = 'actbtn firebtn'; fb.innerHTML = '🎯 FIRE'; fb.style.bottom = 'calc(160px + var(--safe-b))'; fb.style.background = '#ff5a36';
    fb.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); let fi = null;
    fb.addEventListener('pointerdown', e => { e.preventDefault(); fire(); clearInterval(fi); fi = setInterval(fire, 230); });
    ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => fb.addEventListener(ev, () => clearInterval(fi)));
    document.body.appendChild(fb); ctl.dispose = () => { clearInterval(fi); fb.remove(); };
  }
  return ctl;
}
