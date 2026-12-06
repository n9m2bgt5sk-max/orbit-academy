// Flight between worlds (Earth, Moon, Mars…). Every body is placed in its real direction for today.
// Distances are squeezed so the trip takes about a minute and a half; the real distance shows on screen.
import { THREE, setScene, lights, mesh, M, starField, glowSprite } from '../engine.js';
import { buildEarth, buildMoon, buildSun, buildRocket, asteroid, buildMars, buildPlanet } from '../models.js';
import { moon as moonPos, sun as sunPos, planets, AU_KM } from '../sky.js';

// size of each world as the ship leaves or arrives (squeezed, not to scale)
const BODY = { earth: [buildEarth, 70], moon: [buildMoon, 45], mars: [buildMars, 55] };
const bp = name => r => buildPlanet(name, r);
Object.assign(BODY, { venus: [bp('venus'), 62], mercury: [bp('mercury'), 40], jupiter: [bp('jupiter'), 130], saturn: [bp('saturn'), 95], uranus: [bp('uranus'), 75], neptune: [bp('neptune'), 75], pluto: [bp('pluto'), 32] });
/** where a world is today: ecliptic x, y, z in km, from the Sun (the Moon is Earth plus its real offset) */
export function worldPos(name, date = new Date()) {
  const P = planets(date); const E = P.find(p => p.name === 'Earth');
  if (name === 'earth') return [E.x * AU_KM, E.y * AU_KM, 0];
  if (name === 'moon') { const m = moonPos(date); return [E.x * AU_KM + m.km * Math.cos(m.lat) * Math.cos(m.lon), E.y * AU_KM + m.km * Math.cos(m.lat) * Math.sin(m.lon), m.km * Math.sin(m.lat)]; }
  const B = P.find(p => p.name.toLowerCase() === name); return [B.x * AU_KM, B.y * AU_KM, 0];
}
export function routeKm(from, to, date = new Date()) { const a = worldPos(from, date), b = worldPos(to, date); return Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]); }
import { sfx } from '../ui.js';

export function flightScene(p, cb) {
  const now = new Date(); const sp = sunPos(now);
  const TO = cb.to || 'moon', FROM = cb.from || (TO === 'moon' ? 'earth' : 'moon');
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#050a26');
  lights(scene, { sky: 0xcfe0ff, ground: 0x6a5a8a, hemi: 1.1, key: 0.6, rim: 0.7 });
  // ecliptic plane = XZ; longitude measured anticlockwise seen from above
  const fromEcl = (lon, lat = 0) => new THREE.Vector3(Math.cos(lat) * Math.cos(lon), Math.sin(lat), -Math.cos(lat) * Math.sin(lon));
  const a = worldPos(FROM, now), b = worldPos(TO, now); const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2]; const routeKm = Math.hypot(dx, dy, dz);
  const dir = new THREE.Vector3(dx, dz, -dy).normalize();   // ecliptic → scene (same convention as fromEcl)
  const sunDir = fromEcl(sp.lon).normalize();
  const sunLight = new THREE.DirectionalLight(0xfff0d6, 2.2); sunLight.position.copy(sunDir).multiplyScalar(100); scene.add(sunLight);
  const stars = starField(2500, 3000, 1.8); scene.add(stars);
  const D = 1400, START = 120, SECS = 85;
  const earth = BODY[FROM][0](BODY[FROM][1]); scene.add(earth);
  const moonM = BODY[TO][0](BODY[TO][1]); moonM.position.copy(dir).multiplyScalar(D + BODY[TO][1] * 1.6); scene.add(moonM);
  const sun = buildSun(120); sun.position.copy(sunDir).multiplyScalar(2800); scene.add(sun);
  // rail frame
  const up0 = Math.abs(dir.y) > 0.9 ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
  const right = new THREE.Vector3().crossVectors(dir, up0).normalize(); const up = new THREE.Vector3().crossVectors(right, dir).normalize();
  const ship = buildRocket(p.ship); scene.add(ship); ship.scale.setScalar(1.1);
  const q0 = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  const camera = new THREE.PerspectiveCamera(60, 1, 0.5, 8000);
  let s = START, ox = 0, oy = 0, vx = 0, vy = 0, joy = { x: 0, y: 0 }, coins = 0, done = false, cool = 0, bump = 0;
  const rocks = [], lasers = [], sparks = [];
  const at = (sv, x, y) => dir.clone().multiplyScalar(sv).addScaledVector(right, x).addScaledVector(up, y);
  const laserGeo = new THREE.CapsuleGeometry(0.12, 1.6, 4, 8), laserMat = new THREE.MeshBasicMaterial({ color: 0x7dfcff });
  const sparkGeo = new THREE.SphereGeometry(0.25, 6, 4);
  function spawn() {
    const r = 1 + Math.random() * 1.8; const a = asteroid(r); a.userData = { s: s + 140 + Math.random() * 60, x: (Math.random() - 0.5) * 26, y: (Math.random() - 0.5) * 16, r, spin: new THREE.Vector3(Math.random(), Math.random(), Math.random()).multiplyScalar(1.5) };
    a.position.copy(at(a.userData.s, a.userData.x, a.userData.y)); scene.add(a); rocks.push(a);
  }
  function burst(pos, col = 0xffc22e, n = 12) { for (let i = 0; i < n; i++) { const m = mesh(sparkGeo, new THREE.MeshBasicMaterial({ color: col, transparent: true })); m.position.copy(pos); m.userData = { v: new THREE.Vector3(Math.random() - 0.5, Math.random() - 0.5, Math.random() - 0.5).multiplyScalar(20), life: 0.7 }; scene.add(m); sparks.push(m); } }
  function fire() {
    if (cool > 0 || done) return; cool = p.ship.laser > 1 ? 0.16 : 0.28; sfx.laser();
    const offs = p.ship.laser > 1 ? [-0.8, 0.8] : [0];
    // friendly auto-aim: lock on to the nearest asteroid roughly in front
    let tgt = null, best = 1e9; for (const a of rocks) { const v = a.userData, ds = v.s - s; if (ds < 8 || ds > 170) continue; const off = Math.hypot(v.x - ox, v.y - oy); if (off < 9 && off + ds * 0.02 < best) { best = off + ds * 0.02; tgt = a; } }
    offs.forEach(o => { const l = mesh(laserGeo, laserMat); l.quaternion.copy(q0); l.userData = { s: s + 2, x: ox + o, y: oy, tgt }; scene.add(l); lasers.push(l); });
  }
  const facts = cb.facts || []; let factI = 0;
  const ctl = {
    scene, camera, ship,
    update(dt, t) {
      if (!done) s += (D - START) / SECS * dt;
      const prog = Math.min(1, (s - START) / (D - START));
      // steering
      vx += (joy.x * 30 - vx) * Math.min(1, dt * 6); vy += (-joy.y * 22 - vy) * Math.min(1, dt * 6);
      ox = THREE.MathUtils.clamp(ox + vx * dt, -14, 14); oy = THREE.MathUtils.clamp(oy + vy * dt, -9, 9);
      if (bump > 0) bump -= dt;
      ship.position.copy(at(s, ox, oy));
      ship.quaternion.copy(q0); ship.rotateZ(-vx * 0.012); ship.rotateX(vy * 0.01);
      if (bump > 0) ship.rotateY(Math.sin(bump * 40) * 0.2);
      ship.userData.flame.scale.set(1, 1.2 + Math.sin(t * 40) * 0.2, 1);
      const camPos = at(s - 14, ox * 0.6, oy * 0.6 + 4); camera.position.lerp(camPos, Math.min(1, dt * 5)); camera.up.copy(up);
      camera.lookAt(at(s + 30, ox * 0.4, oy * 0.4));
      earth.rotation.y += dt * 0.02; moonM.rotation.y += dt * 0.01;
      // asteroids
      if (!done && rocks.length < 14 && Math.random() < dt * 3) spawn();
      for (let i = rocks.length - 1; i >= 0; i--) { const a = rocks[i], u = a.userData; a.rotation.x += u.spin.x * dt; a.rotation.y += u.spin.y * dt;
        if (u.s < s - 20) { scene.remove(a); rocks.splice(i, 1); continue; }
        const dx = u.x - ox, dy = u.y - oy, ds = u.s - s;
        if (Math.abs(ds) < u.r + 1.2 && Math.hypot(dx, dy) < u.r + 1.1) { // harmless bump
          if (p.ship.shield && ship.userData.shield) { ship.userData.shield.visible = true; setTimeout(() => ship.userData.shield && (ship.userData.shield.visible = false), 300); }
          else { bump = 0.35; sfx.bump(); }
          burst(a.position, 0xffffff, 8); scene.remove(a); rocks.splice(i, 1); vx = -Math.sign(dx || 1) * 18; continue; }
      }
      // lasers
      cool -= dt;
      for (let i = lasers.length - 1; i >= 0; i--) { const l = lasers[i], u = l.userData; u.s += 160 * dt;
        if (u.tgt && u.tgt.parent) { const v = u.tgt.userData, k = Math.min(1, 160 * dt / Math.max(1, v.s - u.s)); u.x += (v.x - u.x) * k; u.y += (v.y - u.y) * k; }
        l.position.copy(at(u.s, u.x, u.y));
        if (u.s > s + 220) { scene.remove(l); lasers.splice(i, 1); continue; }
        for (let k = rocks.length - 1; k >= 0; k--) { const a = rocks[k], v = a.userData;
          if (Math.abs(v.s - u.s) < v.r + 3 && Math.hypot(v.x - u.x, v.y - u.y) < v.r + 1.5) { burst(a.position); sfx.boom(); coins++; cb.onCoin && cb.onCoin(coins); scene.remove(a); rocks.splice(k, 1); scene.remove(l); lasers.splice(i, 1); break; } } }
      for (let i = sparks.length - 1; i >= 0; i--) { const m = sparks[i]; m.userData.life -= dt; m.position.addScaledVector(m.userData.v, dt); m.material.opacity = m.userData.life / 0.7; if (m.userData.life <= 0) { scene.remove(m); sparks.splice(i, 1); } }
      if (factI < facts.length && prog > facts[factI].at) { cb.onFact && cb.onFact(facts[factI]); factI++; }
      cb.onProgress && cb.onProgress(prog, Math.round(routeKm * (1 - prog)));
      if (!done && s >= D) { done = true; rocks.forEach(a => scene.remove(a)); rocks.length = 0; cb.onArrive && cb.onArrive(coins); }
    },
    setJoy(x, y) { joy.x = x; joy.y = y; }, fire,
    moonKm: routeKm, routeKm, sunDirFromRoute: () => { const d = sunDir.dot(dir); return d > 0.5 ? 'ahead' : d < -0.5 ? 'behind you' : (sunDir.dot(right) > 0 ? 'on your right' : 'on your left'); },
  };
  setScene(ctl);
  return ctl;
}
