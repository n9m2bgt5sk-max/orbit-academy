// Free play: no questions, just fun. Drive a buggy around a bumpy park, launch off ramps and collect floating stars.
// Earth = Dune Buggy Beach (normal gravity). Moon = Low-Gravity Buggy Park (one sixth gravity, big floaty jumps).
import { THREE, setScene, lights, mesh, M, blobShadow, addLabel, gradientSky, glowSprite, walkStick, actionButton, guideArrow, angDiff, starField, COSY } from '../engine.js';
import { buildAvatar, animate } from '../avatar.js';
import { buildEarth, rock, cosyPalm, spikyBush, grassBlades, speckles, shell, crab } from '../models.js';
import { quadBike, moonBuggy } from './trail.js';
import { sfx } from '../ui.js';

let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647; const R = (a, b) => a + rnd() * (b - a);

export const FREE = {
  earth: { name: 'Dune Buggy Beach', emoji: '🏖️', g: 16, ground: '#ecd29a', speck: '#d9bb80', jump: 7.5, speed: 11 },
  moon: { name: 'Low-Gravity Buggy Park', emoji: '🌙', g: 16 / 6, ground: '#a9acb8', speck: '#8d909c', jump: 4.2, speed: 10 },
};

export function freePlayScene(p, world, cb) {
  const W = FREE[world]; const moon = world === 'moon'; seed = moon ? 21 : 11;
  const scene = new THREE.Scene(); const anim = [];
  const SIZE = 46;   // the park is a circle this big; you cannot drive out of it
  // bumps and ramps: smooth mounds the buggy can launch off
  const bumps = [];
  for (let i = 0; i < 16; i++) { const a = i * 2.4 + R(0, 0.6), r = 9 + (i % 4) * 8 + R(0, 4); bumps.push({ x: Math.cos(a) * r, z: Math.sin(a) * r, h: R(1.6, 3.2), w: R(3, 5) }); }
  // a big ramp line: ridges in a row for jumping
  for (let i = 0; i < 4; i++) bumps.push({ x: -6 + i * 4, z: -22, h: 1.6 + i * 0.6, w: 2.2 });
  const hAt = (x, z) => { let h = 0; for (const b of bumps) { const d2 = ((x - b.x) ** 2 + (z - b.z) ** 2) / (b.w * b.w); if (d2 < 9) h += b.h * Math.exp(-d2); } const r = Math.hypot(x, z); if (r > SIZE - 3) h += (r - (SIZE - 3)) * 1.2; return h; };

  if (moon) {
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
  if (moon) {
    for (let i = 0; i < 70; i++) { const a = rnd() * 6.28, r = R(4, SIZE - 4); const x = Math.cos(a) * r, z = Math.sin(a) * r; const s = rock(R(0.1, 0.3), ['#8e919e', '#7d808c', '#b4b7c2'][i % 3]); s.position.set(x, hAt(x, z) + 0.05, z); scene.add(s); }
    edge(26, (x, z) => { const s = rock(R(1.2, 2.6), '#8e919e'); s.position.set(x, 0.5, z); scene.add(s); });
  } else {
    edge(22, (x, z, i) => { const t = cosyPalm(R(3.6, 5)); t.position.set(x, hAt(x, z) - 0.2, z); t.rotation.y = i; scene.add(t); });
    edge(16, (x, z) => { const b = spikyBush(R(0.8, 1.2), false); b.position.set(x * 0.97, hAt(x * 0.97, z * 0.97) - 0.2, z * 0.97); scene.add(b); });
    scene.add(grassBlades(900, SIZE + 2, (x, z) => Math.hypot(x, z) > SIZE - 6, ['#7fa84a', '#8fb557', '#6f9a42'], (x, z) => hAt(x, z) - 0.05));
    for (let i = 0; i < 30; i++) { const a = rnd() * 6.28, r = R(6, SIZE - 4); const x = Math.cos(a) * r, z = Math.sin(a) * r; const s = shell(i); s.scale.setScalar(2); s.position.set(x, hAt(x, z) + 0.02, z); scene.add(s); }
    for (let i = 0; i < 4; i++) { const c = crab(); c.scale.setScalar(2.2); scene.add(c); const a0 = i * 1.6, ph = i * 1.3; anim.push(t => { const a = a0 + Math.sin(t * 0.3 + ph) * 0.15, r = SIZE - 5 + Math.sin(t * 0.7 + ph) * 1.2; const x = Math.cos(a) * r, z = Math.sin(a) * r; c.position.set(x, hAt(x, z), z); c.rotation.y = -a; }); }
  }
  // stars to collect: some sit on the ground, some float high above the ramps so you have to jump for them
  const stars = []; const starGeo = new THREE.OctahedronGeometry(0.45, 0); const starMat = M('#ffd23e', { e: 0x996600 });
  function placeStars() {
    stars.forEach(s => scene.remove(s)); stars.length = 0;
    for (let i = 0; i < 20; i++) {
      let x, z, y;
      if (i < 10) { const b = bumps[i % bumps.length]; x = b.x + R(-1, 1); z = b.z + R(-1, 1); y = hAt(x, z) + (moon ? R(2, 3.4) : R(1.0, 1.9)); }
      else { const a = rnd() * 6.28, r = R(5, SIZE - 6); x = Math.cos(a) * r; z = Math.sin(a) * r; y = hAt(x, z) + 1; }
      const s = mesh(starGeo, starMat, x, y, z); s.add(glowSprite(0xfff0a0, 1.6)); scene.add(s); stars.push(s);
    }
  }
  placeStars(); let got = 0;

  // the buggy and driver
  const vehicle = moon ? moonBuggy() : quadBike(); scene.add(vehicle);
  const av = buildAvatar(p.look); scene.add(av);
  const sh = blobShadow(1.1); scene.add(sh);
  const base = new THREE.Vector3(0, 0, 6); let heading = Math.PI, vy = 0, y = 0, air = false, fwd = 0, airTime = 0;
  const camera = new THREE.PerspectiveCamera(55, 1, 0.1, 500); const camOff = new THREE.Vector3(0, 6.5, 10.5);
  camera.position.copy(base).add(camOff);
  const arrow = guideArrow(); scene.add(arrow);
  const tmp = new THREE.Vector3();
  const jump = () => { if (!air) { air = true; vy = W.jump; sfx.whoosh(); } };

  const ctl = {
    scene, camera, avatar: av, world,
    get stars() { return got; },
    update(dt, t) {
      anim.forEach(f => f(t, dt));
      const j = ctl.joy || { x: 0, y: 0 }, jl = Math.hypot(j.x, j.y);
      if (jl > 0.2) {
        // drive like a vehicle: turn towards the stick and only move the way the buggy faces
        const want = Math.atan2(j.x, j.y); const d = angDiff(want, heading); heading += Math.sign(d) * Math.min(Math.abs(d), dt * 3.2);
        fwd = W.speed * Math.max(0, Math.cos(d)) * Math.min(1, jl);
      } else if (!air) fwd = 0;   // let go of the stick: stop dead (in the air you keep flying until you land)
      base.x += Math.sin(heading) * fwd * dt; base.z += Math.cos(heading) * fwd * dt;
      const r = Math.hypot(base.x, base.z); if (r > SIZE - 2) base.multiplyScalar((SIZE - 2) / r);
      const gy = hAt(base.x, base.z);
      if (air) { vy -= W.g * dt; y += vy * dt; airTime += dt; if (y <= gy) { y = gy; air = false; vy = 0; if (airTime > 0.5) sfx.tap(); airTime = 0; } }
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
      if (!air) { vehicle.rotateX(-Math.atan(nx * Math.sin(heading) + nz * Math.cos(heading))); }
      else vehicle.rotateX(-Math.max(-0.4, Math.min(0.4, vy * 0.05)));
      if (fwd) vehicle.userData.wheels.forEach(w => { w.rotation.x += dt * fwd * 2; });
      tmp.set(0, 0, -0.25).applyAxisAngle(new THREE.Vector3(0, 1, 0), heading);
      av.position.set(base.x + tmp.x, y + 0.55, base.z + tmp.z); av.rotation.y = heading; animate(av, t, dt, 'ride');
      sh.position.set(base.x, gy + 0.05, base.z); sh.scale.setScalar(Math.max(0.4, 1 - (y - gy) * 0.08));
      // collect stars
      for (let i = stars.length - 1; i >= 0; i--) { const s = stars[i]; s.rotation.y += dt * 2; if (tmp.set(s.position.x - base.x, s.position.y - (y + 0.9), s.position.z - base.z).length() < 1.8) { scene.remove(s); stars.splice(i, 1); got++; sfx.coin(); cb.onStar && cb.onStar(got, stars.length); } }
      if (!stars.length) { placeStars(); cb.onAllStars && cb.onAllStars(); }
      // point to the nearest star
      let near = null, nd = 1e9; for (const s of stars) { const dd = (s.position.x - base.x) ** 2 + (s.position.z - base.z) ** 2; if (dd < nd) { nd = dd; near = s; } }
      if (near) arrow.userData.point(tmp.set(base.x, gy, base.z), near.position, t, 2.5, 0.35, 1.2); else arrow.visible = false;
      tmp.set(base.x, y, base.z).add(camOff); camera.position.lerp(tmp, Math.min(1, dt * 3)); camera.lookAt(base.x, y + 1, base.z - 2);
      ctl.air = air;
    },
    jump,
    targets: () => stars.map(s => ({ x: s.position.x, z: s.position.z, y: s.position.y })),
  };
  // make the avatar position readable by tests like the other scenes (base is the buggy's logical spot)
  av.userData.base = base;
  setScene(ctl); walkStick(ctl);
  actionButton('🦘 Jump', jump);
  return ctl;
}
