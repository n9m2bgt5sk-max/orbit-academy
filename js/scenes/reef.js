// Reef Dive mini-game: swim (tap where to go) between giant clams on a coral reef. Each clam holds a question.
import { THREE, setScene, lights, mesh, M, blobShadow, addLabel, pick, glowSprite, walkStick, guideArrow, angDiff, COSY } from '../engine.js';
import { buildAvatar, animate, wave } from '../avatar.js';
import { buildSprocket, speckles, grassBlades, shell, starfish } from '../models.js';
import { sfx } from '../ui.js';

const CORAL = ['#ff7ab6', '#ff9a5a', '#ffc22e', '#8a4dff', '#ff5a6e', '#5ef0c0', '#ff8fd0'];
function coral(kind, col) {
  const g = new THREE.Group(), m = M(col);
  if (kind === 0) { // branching
    const br = (p, len, r, d) => { if (d > 3) return; const c = mesh(new THREE.CapsuleGeometry(r, len, 4, 8), m); c.position.copy(p); c.position.y += len / 2; g.add(c);
      for (let i = 0; i < 2; i++) { const q = p.clone(); q.y += len; q.x += (i ? 0.25 : -0.25) * (1 + Math.random()); q.z += (Math.random() - 0.5) * 0.4; br(q, len * 0.75, r * 0.8, d + 1); } };
    br(new THREE.Vector3(), 0.6, 0.12, 0);
  } else if (kind === 1) { const b = mesh(new THREE.SphereGeometry(0.8, 20, 14), m, 0, 0.4, 0); b.scale.y = 0.7; g.add(b); const r2 = mesh(new THREE.TorusGeometry(0.55, 0.06, 6, 20), M('#ffffff', { op: 0.3 }), 0, 0.85, 0); r2.rotation.x = Math.PI / 2; g.add(r2); }
  else if (kind === 2) { const f = mesh(new THREE.CircleGeometry(1, 20, 0, Math.PI), M(col, { side: THREE.DoubleSide }), 0, 0.1, 0); g.add(f); }
  else { for (let i = 0; i < 6; i++) { const h = 0.5 + Math.random() * 0.8; const t = mesh(new THREE.CylinderGeometry(0.12, 0.1, h, 10, 1, true), M(col, { side: THREE.DoubleSide }), Math.cos(i) * 0.3, h / 2, Math.sin(i * 1.7) * 0.3); g.add(t); } }
  return g;
}
function fish(col) {
  const g = new THREE.Group(); const b = mesh(new THREE.SphereGeometry(0.25, 14, 10), M(col)); b.scale.set(0.5, 0.8, 1.3); g.add(b);
  const t = mesh(new THREE.ConeGeometry(0.18, 0.3, 4), M(col), 0, 0, -0.38); t.rotation.x = -Math.PI / 2; t.scale.x = 0.3; g.add(t);
  [-1, 1].forEach(s => g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), M('#161a33'), 0.1 * s, 0.06, 0.2)));
  g.userData.tail = t; return g;
}
function turtle() {
  const g = new THREE.Group();
  const shell = mesh(new THREE.SphereGeometry(0.9, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M('#5a8a3a'), 0, 0, 0); shell.scale.set(1, 0.55, 1.2); g.add(shell);
  const belly = mesh(new THREE.CylinderGeometry(0.88, 0.88, 0.12, 20), M('#e8d29a'), 0, -0.02, 0); belly.scale.set(1, 1, 1.2); g.add(belly);
  const head = mesh(new THREE.SphereGeometry(0.3, 14, 10), M('#8fbf5a'), 0, 0.05, 1.2); g.add(head);
  [-1, 1].forEach(s => { g.add(mesh(new THREE.SphereGeometry(0.05, 8, 6), M('#161a33'), 0.15 * s, 0.15, 1.42)); });
  const fl = []; [[-1, 0.5], [1, 0.5], [-1, -0.7], [1, -0.7]].forEach(([s, z], i) => { const f = mesh(new THREE.SphereGeometry(0.35, 12, 8), M('#8fbf5a'), 0.9 * s, -0.05, z); f.scale.set(1.4, 0.2, i < 2 ? 0.6 : 0.4); g.add(f); fl.push(f); });
  g.userData.fl = fl; return g;
}
function clam() {
  const g = new THREE.Group(); const col = '#b98cf5';
  const bottom = mesh(new THREE.SphereGeometry(0.8, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), M(col, { side: THREE.DoubleSide }), 0, 0.45, 0); bottom.scale.set(1, 0.55, 0.8); g.add(bottom);
  const lidPivot = new THREE.Group(); lidPivot.position.set(0, 0.45, -0.62); g.add(lidPivot);
  const lid = mesh(new THREE.SphereGeometry(0.8, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), M('#c9a3ff', { side: THREE.DoubleSide }), 0, 0, 0.62); lid.scale.set(1, 0.5, 0.8); lidPivot.add(lid);
  const pearl = mesh(new THREE.SphereGeometry(0.22, 20, 14), M('#ffffff', { r: 0.15, e: 0x777777, unique: true }), 0, 0.5, 0); g.add(pearl);
  const glow = glowSprite(0xfff4c2, 2.2); glow.position.y = 0.9; g.add(glow);
  const ring = mesh(new THREE.TorusGeometry(1.2, 0.07, 8, 32), M('#fff4a0', { e: 0xffd000, unique: true, op: 0.9 }), 0, 0.08, 0); ring.rotation.x = Math.PI / 2; g.add(ring);
  g.userData = { lidPivot, pearl, glow, ring, open: 0, done: false };
  return g;
}

export function reefScene(p, cb) {
  const scene = new THREE.Scene(); const water = new THREE.Color('#0e78a8');
  scene.background = water; scene.fog = new THREE.FogExp2('#0e6f9e', 0.035);
  lights(scene, { sky: 0x9fe8ff, ground: 0x1a4a6a, hemi: 1.2, key: 1.1, keyColor: 0xc8f4ff, rim: 0.6 });
  const floorGeo = new THREE.PlaneGeometry(90, 90, 60, 60); const fp = floorGeo.attributes.position;
  for (let i = 0; i < fp.count; i++) fp.setZ(i, Math.sin(fp.getX(i) * 0.25) * 0.35 + Math.cos(fp.getY(i) * 0.3) * 0.35);
  floorGeo.computeVertexNormals();
  const floor = mesh(floorGeo, M('#f0d9a2', { r: 0.95 })); floor.rotation.x = -Math.PI / 2; scene.add(floor);
  if (COSY) {   // cosy reef floor: sand ripples speckled, swaying sea grass, shells and starfish
    const hy = (x, z) => Math.sin(x * 0.25) * 0.35 + Math.cos(-z * 0.3) * 0.35;
    scene.add(speckles(900, () => { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 30; return [Math.cos(a) * r, Math.sin(a) * r]; }, '#e0c58a', 0.14, hy));
    scene.add(grassBlades(1500, 30, (x, z) => Math.hypot(x, z) > 4, ['#2fa86a', '#3fbf7a', '#279060'], (x, z) => hy(x, z) - 0.05, 1.6));
    for (let i = 0; i < 30; i++) { const a = Math.random() * 6.28, r = 3 + Math.random() * 25, x = Math.cos(a) * r, z = Math.sin(a) * r; const sh = i % 3 ? shell(i) : starfish(); sh.position.set(x, hy(x, z) + 0.02, z); sh.scale.setScalar(2); sh.rotation.y = i; scene.add(sh); }
  }
  // light shafts
  for (let i = 0; i < 7; i++) { const c = mesh(new THREE.CylinderGeometry(0.6, 2.2, 22, 12, 1, true), new THREE.MeshBasicMaterial({ color: 0xbff6ff, transparent: true, opacity: 0.06, depthWrite: false, side: THREE.DoubleSide }), -18 + i * 6, 9, -6 + (i % 3) * 6); c.rotation.z = 0.25; scene.add(c); }
  // coral garden
  for (let i = 0; i < 70; i++) { const a = Math.random() * Math.PI * 2, r = 4 + Math.random() * 24; const c = coral(i % 4, CORAL[i % CORAL.length]); c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); c.rotation.y = Math.random() * 6; c.scale.setScalar(0.8 + Math.random() * 1.2); scene.add(c); }
  const weeds = []; for (let i = 0; i < 26; i++) { const w = new THREE.Group(); const a = Math.random() * 6.28, r = 3 + Math.random() * 22; w.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    for (let k = 0; k < 6; k++) w.add(mesh(new THREE.SphereGeometry(0.16, 8, 6), M('#2fbf5a'), 0, 0.3 + k * 0.35, 0)); scene.add(w); weeds.push(w); }
  // fish schools
  const schools = []; for (let s = 0; s < 6; s++) { const g = new THREE.Group(); const col = ['#ffc22e', '#ff7a2e', '#5ec8ff', '#ff7ab6', '#ffffff', '#8a4dff'][s];
    for (let i = 0; i < 9; i++) { const f = fish(col); f.position.set((Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 1.2, (Math.random() - 0.5) * 2.5); g.add(f); }
    g.userData = { r: 6 + s * 2.5, h: 2 + (s % 3) * 1.3, sp: 0.15 + Math.random() * 0.15, ph: s }; scene.add(g); schools.push(g); }
  const tur = turtle(); scene.add(tur);
  // bubbles
  const bubGeo = new THREE.SphereGeometry(0.08, 8, 6), bubMat = M('#e6fbff', { op: 0.6, unique: true }); const bubbles = [];
  for (let i = 0; i < 40; i++) { const b = mesh(bubGeo, bubMat, (Math.random() - 0.5) * 40, Math.random() * 12, (Math.random() - 0.5) * 40); scene.add(b); bubbles.push(b); }

  // clams on a winding path
  const clams = []; const n = cb.count || 10;
  const placeClam = i => { const a = i * 0.9 + 0.5, r = 5 + i * 1.25; const c = clam(); c.position.set(Math.cos(a) * r, 0.1, Math.sin(a) * r - 2); c.rotation.y = -a; scene.add(c); clams.push(c); c.userData.idx = i; c.userData.label = addLabel(c, `🦪 ${i + 1}`, 1.6); return c; };
  for (let i = 0; i < n; i++) placeClam(i);

  const av = buildAvatar(p.look); av.position.set(0, 0.2, 0); scene.add(av); av.userData.state = 'swim';
  const sh = blobShadow(0.9); scene.add(sh);
  const bot = buildSprocket(); scene.add(bot);
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 300);
  const camOff = COSY ? new THREE.Vector3(0, 9, 8.5) : new THREE.Vector3(0, 7, 9.5);
  camera.position.copy(av.position).add(camOff);
  let target = null, pending = null, current = 0, locked = false; const tmp = new THREE.Vector3();
  const marker = mesh(new THREE.TorusGeometry(0.5, 0.07, 8, 24), M('#ffffff', { op: 0.8, unique: true }), 0, 0.2, 0); marker.rotation.x = Math.PI / 2; marker.visible = false; scene.add(marker);

  const arrow = guideArrow(); scene.add(arrow);
  const ctl = {
    targets: () => clams.map(c => ({ x: c.position.x, z: c.position.z })),   // for the reachability check
    scene, camera,
    update(dt, t) {
      let moving = false;
      const j = ctl.joy || { x: 0, y: 0 }, jl = Math.hypot(j.x, j.y);
      if (jl > 0.15 && !locked) { target = null; pending = null; marker.visible = false; tmp.set(j.x, 0, j.y).normalize(); av.position.addScaledVector(tmp, 5.5 * dt * Math.min(1, jl)); const want = Math.atan2(j.x, j.y); av.rotation.y += angDiff(want, av.rotation.y) * Math.min(1, dt * 8); }
      else if (target && !locked) {
        tmp.copy(target).sub(av.position); tmp.y = 0; const d = tmp.length();
        if (d < 0.2) { target = null; marker.visible = false; if (pending) { const f = pending; pending = null; f(); } }
        else { moving = true; tmp.normalize(); av.position.addScaledVector(tmp, Math.min(d, 5 * dt)); const want = Math.atan2(tmp.x, tmp.z); av.rotation.y += angDiff(want, av.rotation.y) * Math.min(1, dt * 8); if (Math.random() < dt * 4) sfx.bubble && Math.random() < 0.2 && sfx.bubble(); }
      }
      const r = Math.hypot(av.position.x, av.position.z); if (r > 28) av.position.multiplyScalar(28 / r);
      animate(av, t, dt, 'swim'); av.position.y = 0.4 + Math.sin(t * 1.6) * 0.12;
      sh.position.set(av.position.x, 0.4, av.position.z);
      tmp.set(av.position.x - 1.5, 2.4 + Math.sin(t * 2.2) * 0.2, av.position.z + 0.4); bot.position.lerp(tmp, Math.min(1, dt * 2.5));
      tmp.copy(av.position).add(camOff); camera.position.lerp(tmp, Math.min(1, dt * 2.5)); camera.lookAt(av.position.x, 1, av.position.z - 1.5);
      weeds.forEach((w, i) => w.children.forEach((b, k) => { b.position.x = Math.sin(t * 1.3 + i + k * 0.4) * k * 0.06; }));
      schools.forEach(g => { const u = g.userData, a = t * u.sp + u.ph; g.position.set(Math.cos(a) * u.r, u.h + Math.sin(t + u.ph) * 0.3, Math.sin(a) * u.r); g.rotation.y = -a; g.children.forEach((f, i) => { f.userData.tail.rotation.y = Math.sin(t * 12 + i) * 0.5; }); });
      const ta = t * 0.12; tur.position.set(Math.cos(ta) * 12, 3.5 + Math.sin(t * 0.5) * 0.4, Math.sin(ta) * 12); tur.rotation.y = -ta; tur.userData.fl.forEach((f, i) => { f.rotation.z = Math.sin(t * 2 + i) * 0.4; });
      if (clams[current] && !locked) arrow.userData.point(av.position, clams[current].position, t, 2.2, -0.2, 2.4); else arrow.visible = false;
      bubbles.forEach(b => { b.position.y += dt * 0.8; if (b.position.y > 12) b.position.y = 0; });
      clams.forEach((c, i) => { const u = c.userData; const want = u.done ? 0.2 : (i === current && u.open ? 1 : 0); u.open += (want - u.open) * Math.min(1, dt * 5); u.lidPivot.rotation.x = -u.open * 1.1;
        u.ring.visible = i === current && !u.done; u.ring.scale.setScalar(1 + Math.sin(t * 4) * 0.08); u.glow.visible = !u.done && i === current; u.pearl.visible = !u.done; });
    },
    onTap(x, y) {
      if (locked) return;
      const hit = pick(x, y, camera, [...clams, floor]); if (!hit) return;
      let o = hit.object; while (o && o.userData.idx === undefined && o.parent) o = o.parent;
      if (o && o.userData.idx !== undefined) {
        const i = o.userData.idx;
        if (o.userData.done) return;
        if (i !== current) { cb.onWrongClam && cb.onWrongClam(current); return; }
        target = o.position.clone().add(tmp.set(0, 0, 1.4).applyAxisAngle(new THREE.Vector3(0, 1, 0), o.rotation.y)); pending = () => ctl.openClam(i);
        return;
      }
      // swimming around is done with the joystick
    },
    openClam(i) {
      // swim close enough? also triggered when the player swims near the glowing clam
      locked = true; clams[i].userData.open = 0.01; sfx.bubble();
      av.lookAt(clams[i].position.x, av.position.y, clams[i].position.z);
      setTimeout(() => cb.onClam(i), 450);
    },
    clamDone(i) { clams[i].userData.done = true; clams[i].userData.label.el.innerHTML = '✨'; current = i + 1; locked = false; sfx.coin(); },
    unlock() { locked = false; },
    addClam() { return placeClam(clams.length); },
    celebrate() { locked = true; av.userData.state = 'cheer'; },
    get current() { return current; }, avatar: av,
  };
  ctl.openStop = ctl.openClam; ctl.stopDone = ctl.clamDone; ctl.addStop = ctl.addClam;
  // auto-open when the explorer swims right up to the glowing clam
  const near = () => { if (!locked && clams[current] && !clams[current].userData.done && av.position.distanceTo(clams[current].position) < 1.6 && !pending) ctl.openClam(current); };
  const u0 = ctl.update; ctl.update = (dt, t) => { u0(dt, t); near(); };
  setScene(ctl); walkStick(ctl);
  return ctl;
}
