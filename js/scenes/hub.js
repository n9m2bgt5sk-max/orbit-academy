// Earth Hangar hub: tap to walk. Zone portals with beacons, Hangar shop, launch pad, Discovery Dome, Results board.
import { THREE, setScene, lights, mesh, M, blobShadow, addLabel, pick, gradientSky, glowSprite, walkStick, actionButton, guideArrow, starField, COSY } from '../engine.js';
import { buildAvatar, animate, wave } from '../avatar.js';
import { WORLDS, worldSky, worldExtras } from '../worlds.js';
import { buildRocket, buildSprocket, beacon, tree, rock, buildEarth, spikyBush, grassBlades, dirtPatch, cosyPalm, driftwood, rockPool, shell, crab, speckles } from '../models.js';

export function hubScene(p, cb) {
  const scene = new THREE.Scene(); const W = cb.world || 'earth'; const moon = W !== 'earth'; const mars = W === 'mars'; const WC = WORLDS[W], E = WC && (WC.hubEnv || WC.env);   // "moon" here means any off-Earth base
  let sea = null, earth = null; const ground = []; const anim0 = [];
  if (!moon) {
    scene.add(gradientSky('#5fb6ff', '#d8f0ff')); scene.fog = new THREE.Fog('#bfe3ff', 40, 120);
    lights(scene, { sky: 0xdff1ff, ground: 0x4c7a3a, hemi: 1.0, key: 1.6, rim: 0.6 });
    // ocean and island
    sea = mesh(new THREE.CircleGeometry(200, 64), M('#2a9df4', { r: 0.25 }), 0, -0.35, 0); sea.rotation.x = -Math.PI / 2; scene.add(sea);
    const sand = mesh(new THREE.CylinderGeometry(COSY ? 29 : 25, COSY ? 30.5 : 26.5, 0.6, 72), M(COSY ? '#ecd29a' : '#f3d9a0'), 0, -0.3, 0); scene.add(sand);
    const grass = mesh(new THREE.CylinderGeometry(21.5, 22.5, 0.5, 72), M(COSY ? '#4caf45' : '#5cc062'), 0, -0.12, 0); scene.add(grass);
    ground.push(grass, sand);
    for (const [x, z, r] of [[-15, -8, 4], [15, -9, 3.5], [-6, 14, 3], [16, 10, 2.6]]) { const h = mesh(new THREE.SphereGeometry(r, 24, 12), M('#4fb257'), x, -r * 0.7, z); scene.add(h); }
  } else {
    // Moon base: grey regolith under a black sky, with Earth hanging overhead. Mars base: red dust under a butterscotch sky.
    const G = E ? E.G : mars ? { far: '#b5583a', plain: '#c96f44', rim: '#a9512f', floor: '#b25c37', speck: '#a8502e', speck2: '#e09a6c', peb: ['#8f3f25', '#a9512f', '#7a3520'] }
      : { far: '#7d808c', plain: '#a9acb8', rim: '#8e919e', floor: '#7a7d89', speck: '#8d909c', speck2: '#c3c6d0', peb: ['#8e919e', '#7d808c', '#b4b7c2'] };
    if (E) { anim0.push(...worldSky(scene, E)); anim0.push(...worldExtras(scene, E, E.extras, { hub: true })); }
    else if (mars) { scene.add(gradientSky('#d89a6e', '#f4d2a8')); scene.fog = new THREE.Fog('#f0c49a', 50, 150); lights(scene, { sky: 0xffe0c0, ground: 0x8a3a1a, hemi: 1.0, key: 1.6, keyColor: 0xffe8d0, rim: 0.5 }); }
    else { scene.background = new THREE.Color('#05060f'); scene.add(starField(1800, 300, 1.6)); lights(scene, { sky: 0xe8ecff, ground: 0x2a2d3a, hemi: 0.75, key: 2.0, keyColor: 0xffffff, rim: 0.9, rimColor: 0x9fb2ff }); }
    const far = mesh(new THREE.CircleGeometry(220, 64), M(G.far, { r: 1 }), 0, E && E.deck ? -6 : -0.36, 0); far.rotation.x = -Math.PI / 2; scene.add(far);
    const plain = mesh(new THREE.CylinderGeometry(24, 25, 0.5, 72), M(G.plain, { r: 1 }), 0, -0.12, 0); scene.add(plain);
    ground.push(plain, far);
    if (E && E.deck) {   // a floating deck: railings round the edge and big lift balloons
      for (let k = 0; k < 48; k++) { const a = k / 48 * Math.PI * 2; scene.add(mesh(new THREE.CylinderGeometry(0.07, 0.07, 1.1, 6), M('#8a90a8'), Math.cos(a) * 24.3, 0.55, Math.sin(a) * 24.3)); }
      const rail = mesh(new THREE.TorusGeometry(24.3, 0.08, 6, 96), M('#ffc22e'), 0, 1.1, 0); rail.rotation.x = Math.PI / 2; scene.add(rail);
      const under = mesh(new THREE.CylinderGeometry(25, 14, 5, 48), M('#aab0c4'), 0, -2.8, 0); scene.add(under);
      [[-18, -18], [18, -16], [-20, 16], [20, 18]].forEach(([x, z]) => { const b = mesh(new THREE.SphereGeometry(4, 20, 14), M('#fff4e0'), x * 1.25, 16, z * 1.25); b.scale.y = 1.15; scene.add(b); });
    }
    if (!(E && !E.craters)) for (const [x, z, r] of [[-16, -8, 3.6], [15, -10, 3], [-7, 15, 2.6], [17, 9, 2.4], [5, 17, 1.8], [-18, 4, 1.6], [-10, -14, 2]]) {
      const rim = mesh(new THREE.TorusGeometry(r, r * 0.22, 10, 32), M(G.rim, { r: 1 }), x, 0.05, z); rim.rotation.x = Math.PI / 2; rim.scale.z = 0.6; scene.add(rim);
      const floor = mesh(new THREE.CircleGeometry(r, 28), M(G.floor, { r: 1 }), x, 0.02, z); floor.rotation.x = -Math.PI / 2; scene.add(floor);
    }
    if (COSY) {   // dusty speckles and pebbles around Moon Base
      scene.add(speckles(1200, () => { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 24; return [Math.cos(a) * r, Math.sin(a) * r]; }, G.speck, 0.15));
      scene.add(speckles(400, () => { const a = Math.random() * 6.28, r = Math.sqrt(Math.random()) * 24; return [Math.cos(a) * r, Math.sin(a) * r]; }, G.speck2, 0.11));
      for (let i = 0; i < 60; i++) { const a = Math.random() * 6.28, r = 3 + Math.random() * 20; const pb = rock(0.08 + Math.random() * 0.14, G.peb[i % 3]); pb.position.set(Math.cos(a) * r, 0.18, Math.sin(a) * r); scene.add(pb); }
    }
    if (E) { /* sky objects come from the world config */ }
    else if (mars) { const ph = rock(1.6, '#8a7a6e'); ph.position.set(-40, 40, -120); scene.add(ph); const de = rock(0.9, '#9a8a7e'); de.position.set(30, 50, -140); scene.add(de); }   // Phobos and Deimos
    else { earth = buildEarth(9); earth.position.set(-45, 42, -110); scene.add(earth); }
  }
  const anim = [...anim0];
  const FP = [11.5, 11]; const clearOfFree = ([x, z]) => Math.hypot(x - FP[0], z - FP[1]) > 4.5;   // keep the free play pad clear
  if (COSY && !moon) {
    // cosy island: a sandy clearing in the middle, grass blades, palms and coastal bushes, and a beach with driftwood, shells, rock pools and crabs
    const clear = dirtPatch(10.5, '#e6c98f', '#d4b47a'); clear.position.set(0, 0.135, -1.5); scene.add(clear);
    scene.add(grassBlades(2600, 21, (x, z) => Math.hypot(x, z + 1.5) > 11.2 && Math.hypot(x, z) < 21));
    [[-13, 9, 1.1], [12, 12, 0.9], [-16, -6, 1.2], [15, -6, 0.9], [-6, 17, 1.0], [18, 4, 0.9]].filter(clearOfFree).forEach(([x, z, r]) => { const b = spikyBush(r, false); b.position.set(x, 0.1, z); scene.add(b); });
    [[-11, -13], [-17, 7.5], [6, 17.5], [17, -9], [-3, -18.5], [13, 15], [-19.5, -2], [19.5, 7]].filter(clearOfFree).forEach(([x, z], i) => { const t = cosyPalm(3.6 + (i % 3) * 0.6); t.position.set(x, 0.1, z); t.rotation.y = Math.atan2(x, z) + Math.PI / 2; scene.add(t); });
    const beach = (a, r = 25.5) => [Math.cos(a) * r, Math.sin(a) * r];
    [0.4, 1.9, 2.8, 4.1, 5.3].forEach((a, i) => { const d = driftwood(1.6 + (i % 3) * 0.5); d.scale.setScalar(1.5); const [x, z] = beach(a, 26.5); d.position.set(x, 0.0, z); d.rotation.y = a + 1.2; scene.add(d); });
    [1.2, 3.5, 5.9].forEach((a, i) => { const pl = rockPool(1.5 + (i % 2) * 0.4); const [x, z] = beach(a, 26.6); pl.position.set(x, 0.0, z); scene.add(pl); });
    for (let i = 0; i < 26; i++) { const sh = shell(i); const [x, z] = beach(i * 0.241 + 0.1, 22.6 + (i * 37 % 10) / 2); sh.position.set(x, 0.02, z); sh.scale.setScalar(2); sh.rotation.y = i; scene.add(sh); }
    for (let i = 0; i < 5; i++) {   // crabs scuttle sideways back and forth along the beach
      const c = crab(); c.scale.setScalar(2.2); scene.add(c); const a0 = i * 1.25 + 0.3, ph = i * 1.7;
      anim.push(t => { const a = a0 + Math.sin(t * 0.35 + ph) * 0.22, r = 25 + Math.sin(t * 0.8 + ph) * 1.2; c.position.set(Math.cos(a) * r, 0, Math.sin(a) * r); c.rotation.y = -a; c.position.y = Math.abs(Math.sin(t * 14 + ph)) * 0.03; });
    }
  }
  // path stones
  if (!(COSY && !moon)) for (let i = 0; i < 9; i++) { const s = mesh(new THREE.CylinderGeometry(0.7, 0.7, 0.08, 16), M(moon ? '#d4d7e2' : '#e7dcc4'), Math.sin(i * 0.5) * 0.6, 0.14, 3 - i * 2); scene.add(s); }
  if (!moon && !COSY) {
    const trees = [[-17, 0], [-14, 12], [-9, 16], [10, 15], [17, -2], [-18, -4], [4, 18], [-3, -17], [12, -15], [19, 5]];
    trees.forEach(([x, z], i) => { const t = tree(Math.hypot(x, z) > 17 ? 'palm' : 'gum'); t.position.set(x, 0.1, z); t.rotation.y = i; t.scale.setScalar(1.3); scene.add(t); });
  }
  [[-5, 8], [8, -1], [-12, -1], [3, 10], ...(moon ? [[12, 4], [-4, -11], [19, -4], [-14, 10]] : [])].forEach(([x, z]) => { const r = rock(0.6, E ? E.G.peb[0] : mars ? '#8f3f25' : moon ? '#8e919e' : undefined); r.position.set(x, 0.2, z); scene.add(r); });

  const interact = [];   // {obj, at:Vector3, fn}
  const pickables = [];
  const addI = (obj, at, fn, name, e = '') => { obj.userData.ia = { at: new THREE.Vector3(...at), fn, name, e }; pickables.push(obj); };

  // Hangar shop
  const hangar = new THREE.Group(); hangar.position.set(-8, 0, -4); scene.add(hangar);
  hangar.add(mesh(new THREE.BoxGeometry(6, 3.6, 4.5), M('#e8ecff'), 0, 1.8, 0));
  const roof = mesh(new THREE.CylinderGeometry(3.4, 3.4, 4.7, 3, 1), M(mars ? '#e8ecff' : moon ? '#c9cfe8' : '#ff5a36'), 0, 4.2, 0); roof.rotation.z = Math.PI / 2; roof.rotation.y = Math.PI / 2; roof.scale.set(0.6, 1, 1.05); hangar.add(roof);
  hangar.add(mesh(new THREE.BoxGeometry(3, 2.6, 0.1), M('#20243a'), 0, 1.3, 2.26));
  hangar.add(mesh(new THREE.BoxGeometry(2.2, 0.5, 0.15), M('#ffc22e'), 0, 3.0, 2.3));
  addI(hangar, [-8, 0, -0.8], () => cb.onShop(), 'Hangar shop', '🛠️'); addLabel(hangar, '🛠️ Hangar shop', 5.4);

  // Results board
  const board = new THREE.Group(); board.position.set(-2.5, 0, -6.5); scene.add(board);
  [-0.9, 0.9].forEach(x => board.add(mesh(new THREE.CylinderGeometry(0.1, 0.1, 2.2), M('#8a5634'), x, 1.1, 0)));
  board.add(mesh(new THREE.BoxGeometry(2.4, 1.6, 0.15), M('#2b5cff'), 0, 2.1, 0));
  [[0.6, '#ffc22e'], [0.9, '#18a35d'], [0.4, '#ff5a36']].forEach(([w, c], i) => board.add(mesh(new THREE.BoxGeometry(w * 1.8, 0.22, 0.05), M(c), -0.9 + w * 0.9, 2.5 - i * 0.38, 0.1)));
  addI(board, [-2.5, 0, -4.8], () => cb.onResults(), 'Results', '📊'); addLabel(board, '📊 Results board', 3.2);

  // Launch pad and rocket
  const pad = new THREE.Group(); pad.position.set(8, 0, -6); scene.add(pad);
  pad.add(mesh(new THREE.CylinderGeometry(3, 3.2, 0.4, 40), M('#9aa3c7'), 0, 0.2, 0));
  pad.add(mesh(new THREE.TorusGeometry(2.5, 0.08, 8, 48), M('#ffc22e', { e: 0x664400 }), 0, 0.42, 0).rotateX(Math.PI / 2));
  const rocket = buildRocket(p.ship); rocket.scale.setScalar(1.7); rocket.position.y = 2.6; pad.add(rocket); rocket.userData.flame.visible = false;
  addI(pad, [8, 0, -2.4], () => cb.onLaunch(), 'Launch pad', '🚀');
  const padLabel = addLabel(pad, '', 6.4);

  // Discovery Dome
  const dome = new THREE.Group(); dome.position.set(8, 0, 7); scene.add(dome);
  dome.add(mesh(new THREE.CylinderGeometry(3, 3.1, 0.4, 40), M('#e8ecff'), 0, 0.2, 0));
  dome.add(mesh(new THREE.SphereGeometry(2.8, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), M('#bfe6ff', { op: 0.55, r: 0.1, unique: true }), 0, 0.4, 0));
  const globe = mesh(new THREE.SphereGeometry(0.9, 24, 16), M('#2f8cff'), 0, 1.5, 0); dome.add(globe);
  addI(dome, [8, 0, 3.6], () => cb.onDome(), 'Discovery Dome', '🔭'); addLabel(dome, '🔭 Discovery Dome', 3.8);

  // Free play pad: no questions, just a fun buggy park
  const fp = new THREE.Group(); fp.position.set(FP[0], 0, FP[1]); scene.add(fp);
  fp.add(mesh(new THREE.CylinderGeometry(2.4, 2.6, 0.25, 32), M(moon ? '#d4d7e2' : '#e7dcc4'), 0, 0.12, 0));
  for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2; fp.add(mesh(new THREE.BoxGeometry(0.5, 0.06, 0.5), M(k % 2 ? '#20243a' : '#ffffff'), Math.cos(a) * 1.9, 0.27, Math.sin(a) * 1.9)); }
  const fpPole = mesh(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 8), M('#4f5677'), -1.6, 1.4, -1.2); fp.add(fpPole);
  const flagC = new THREE.Group(); flagC.position.set(-1.6, 2.4, -1.2); fp.add(flagC);
  for (let a = 0; a < 3; a++) for (let b = 0; b < 2; b++) flagC.add(mesh(new THREE.BoxGeometry(0.3, 0.3, 0.03), M((a + b) % 2 ? '#20243a' : '#ffffff'), 0.15 + a * 0.3, b * 0.3, 0));
  const mini = new THREE.Group(); fp.add(mini); mini.position.set(0.3, 0.25, 0.3);
  mini.add(mesh(new THREE.BoxGeometry(1.1, 0.3, 1.7), M(moon ? '#c9cfe8' : '#ff5a36'), 0, 0.45, 0));
  [[-0.6, 0.55], [0.6, 0.55], [-0.6, -0.55], [0.6, -0.55]].forEach(([x, z]) => { const w = mesh(new THREE.CylinderGeometry(0.3, 0.3, 0.25, 14), M('#262a3d'), x, 0.3, z); w.rotation.z = Math.PI / 2; mini.add(w); });
  anim.push(t => { mini.rotation.y = t * 0.6; });
  const FR = cb.free || { name: 'Free Play', emoji: '🎮', locked: false };
  addI(fp, [FP[0] - 2.8, 0, FP[1] - 1.5], () => cb.onFree && cb.onFree(), `Free Play: ${FR.name}`, FR.locked ? '🔒' : FR.emoji); addLabel(fp, `${FR.locked ? '🔒' : FR.emoji} Free Play: ${FR.name}`, 3.4);

  // Zone portals
  const POS = [[0, 0, -15], [-14, 0, 5], [15, 0, -1], [-3, 0, 13]];
  const zones = WC ? WC.zones.map((z, i) => ({ id: z.id, name: z.name, e: z.e, pos: POS[i], col: z.col, open: true })) : mars ? [
    { id: 'rover', name: 'Rover Drive', e: '🚙', pos: [0, 0, -15], col: '#ffc22e', open: true },
    { id: 'olympus', name: 'Olympus Climb', e: '🌋', pos: [-14, 0, 5], col: '#ff5a36', open: true },
    { id: 'glide', name: 'Dust Storm Glide', e: '🚁', pos: [15, 0, -1], col: '#2b5cff', open: true },
    { id: 'icedrill', name: 'Polar Ice Drill', e: '🧊', pos: [-3, 0, 13], col: '#5ec8ff', open: true },
  ] : moon ? [
    { id: 'crater', name: 'Crater Hop', e: '🕳️', pos: [0, 0, -15], col: '#ffc22e', open: true },
    { id: 'apollo', name: 'Apollo Trail', e: '👣', pos: [-14, 0, 5], col: '#ff5a36', open: true },
    { id: 'buggy', name: 'Moon Buggy Rally', e: '🏁', pos: [15, 0, -1], col: '#2b5cff', open: true },
    { id: 'farside', name: 'Far Side Telescope', e: '📡', pos: [-3, 0, 13], col: '#8a4dff', open: true },
  ] : [
    { id: 'reef', name: 'Reef Dive', e: '🤿', pos: [0, 0, -15], col: '#1fb5d6', open: true },
    { id: 'outback', name: 'Outback Ranger', e: '🏜️', pos: [-14, 0, 5], col: '#e0623a', open: true },
    { id: 'rainforest', name: 'Rainforest Zipline', e: '🌿', pos: [15, 0, -1], col: '#18a35d', open: true },
    { id: 'mission', name: 'Mission Control', e: '🛰️', pos: [-3, 0, 13], col: '#8a4dff', open: true },
  ];
  const beacons = {};
  zones.forEach(z => {
    const g = new THREE.Group(); g.position.set(...z.pos); g.lookAt(0, 0, 0); scene.add(g);
    const arch = mesh(new THREE.TorusGeometry(1.8, 0.35, 14, 32, Math.PI), M(z.col), 0, 0.2, 0); g.add(arch);
    const fill = mesh(new THREE.CircleGeometry(1.5, 32, 0, Math.PI), M(z.open ? '#7fe8ff' : '#20243a', { op: z.open ? 0.6 : 0.8, unique: true, e: z.open ? 0x1a7a99 : 0, side: THREE.DoubleSide }), 0, 0.2, 0); g.add(fill);
    const b = beacon(!!p.beacons[`y${p.year}:${W}:${z.id}`]); b.position.set(2.8, 0, 0); g.add(b); beacons[z.id] = b;
    const at = new THREE.Vector3(...z.pos).multiplyScalar(0.8);
    addI(g, [at.x, 0, at.z], () => z.open ? cb.onZone(z.id) : cb.onLocked(z.name), z.name, z.e); z.at = at;
    addLabel(g, z.open ? `${z.e} ${z.name}${p.beacons[`y${p.year}:${W}:${z.id}`] ? ' ✨' : ''}` : `🔒 ${z.name}`, 2.6, z.open ? '' : 'lock');
  });
  const lit = zones.filter(z => p.beacons[`y${p.year}:${W}:${z.id}`]).length;
  padLabel.el.innerHTML = moon ? `🚀 Launch pad · ${lit} of 4 ${WC ? WC.name : mars ? 'Mars' : 'Moon'} beacons` : `🚀 Launch pad · ${lit} of 4 beacons`;

  // next goal: the first unlit beacon, then the launch pad
  const nextZone = zones.find(z => z.open && !p.beacons[`y${p.year}:${W}:${z.id}`]);
  const goal = nextZone ? nextZone.at.clone() : new THREE.Vector3(8, 0, -2.4);
  const arrow = guideArrow(); scene.add(arrow);
  // explorer and Sprocket
  const av = buildAvatar(p.look); av.position.set(0, 0.1, 4); scene.add(av);
  const sh = blobShadow(0.7); scene.add(sh);
  const bot = buildSprocket(); bot.position.set(1.5, 2, 4); scene.add(bot);
  const camera = new THREE.PerspectiveCamera(48, 1, 0.1, 400);
  let target = null, pending = null, nearIa; const tmp = new THREE.Vector3();
  const marker = mesh(new THREE.TorusGeometry(0.5, 0.08, 8, 24), M('#ffffff', { op: 0.8, unique: true }), 0, 0.2, 0); marker.rotation.x = Math.PI / 2; marker.visible = false; scene.add(marker);
  if (cb.start) { av.position.set(...cb.start); }
  const camOff = COSY ? new THREE.Vector3(0, 15, 12.5) : new THREE.Vector3(0, 12, 15.5);
  camera.position.copy(av.position).add(camOff);

  const ctl = {
    targets: () => pickables.map(o => ({ name: o.userData.ia.name, x: o.userData.ia.at.x, z: o.userData.ia.at.z })),   // for the reachability check
    scene, camera,
    update(dt, t) {
      anim.forEach(f => f(t, dt));
      let state = 'idle';
      const j = ctl.joy || { x: 0, y: 0 }, jl = Math.hypot(j.x, j.y);
      if (jl > 0.15) { target = null; pending = null; marker.visible = false; tmp.set(j.x, 0, j.y); av.position.addScaledVector(tmp.normalize(), 6.5 * dt * Math.min(1, jl)); av.rotation.y = Math.atan2(j.x, j.y); state = 'walk'; }
      else if (target) {
        tmp.copy(target).sub(av.position); tmp.y = 0; const d = tmp.length();
        if (d < 0.15) { target = null; marker.visible = false; if (pending) { const f = pending; pending = null; f(); } }
        else { state = 'walk'; tmp.normalize(); const step = Math.min(d, 6 * dt); av.position.addScaledVector(tmp, step); av.rotation.y = Math.atan2(tmp.x, tmp.z); }
      }
      // keep on the island
      const r = Math.hypot(av.position.x, av.position.z); const RMAX = COSY && !moon ? 27.5 : 23; if (r > RMAX) av.position.multiplyScalar(RMAX / r);
      animate(av, t, dt, state);
      av.position.y = moon && !mars && !WC && state === 'walk' ? 0.1 + Math.abs(Math.sin(t * 4.5)) * 0.45 : 0.1;   // low-gravity bounce on the Moon
      sh.position.set(av.position.x, 0.16, av.position.z);
      // Sprocket floats beside the explorer
      tmp.set(av.position.x + 1.4, 2.1 + Math.sin(t * 2) * 0.15, av.position.z + 0.6); bot.position.lerp(tmp, Math.min(1, dt * 3)); bot.rotation.y = av.rotation.y * 0.5;
      tmp.copy(av.position).add(camOff); camera.position.lerp(tmp, Math.min(1, dt * 3)); camera.lookAt(av.position.x, av.position.y + 1, av.position.z - 1);
      arrow.userData.point(av.position, goal, t, 2.6, 0.35, 3.6);
      // big button when standing next to a place
      let near = null, nd = 2.4; for (const o of pickables) { const d = o.userData.ia.at.distanceTo(tmp.set(av.position.x, 0, av.position.z)); if (d < nd) { nd = d; near = o.userData.ia; } }
      if (near !== nearIa) { nearIa = near; actionButton(near ? `${near.e} ${near.name} ▶` : null, () => { if (nearIa) nearIa.fn(); }); }
      rocket.position.y = 2.6 + Math.sin(t * 1.5) * 0.04; globe.rotation.y += dt * 0.4; marker.rotation.z += dt * 2;
      if (sea) sea.material.color.setHSL(0.57, 0.85, 0.53 + Math.sin(t * 0.7) * 0.015); if (earth) { earth.rotation.y += dt * 0.05; }
    },
    onTap(x, y) {
      const hit = pick(x, y, camera, [...pickables, ...ground]); if (!hit) return;
      let o = hit.object; while (o && !o.userData.ia && o.parent) o = o.parent;
      if (o && o.userData.ia) { const ia = o.userData.ia; target = ia.at.clone(); pending = ia.fn; marker.visible = false; return; }
      // walking is done with the joystick; tapping a place still takes you there
    },
    wave() { wave(av); }, zones, avatar: av, setBeacon(id, on) { beacons[id] && beacons[id].userData.setLit(on); },
  };
  setScene(ctl); walkStick(ctl);
  return ctl;
}
