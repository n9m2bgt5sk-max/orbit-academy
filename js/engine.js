// Orbit Academy: shared Three.js renderer, scene switching, labels and helpers.
import * as THREE from '../vendor/three.module.min.js';
export { THREE };

const canvas = document.getElementById('gl');
export const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
// Art style. 'soft' = chunky flat-shaded shapes, matte pastel colours, soft sun shadows (a cosy hand-made toy look).
export const STYLE = new URLSearchParams(location.search).get('style') || ({ soft: 'cosy' }[localStorage.getItem('oa-style')] ?? localStorage.getItem('oa-style')) || 'cosy';   // the old 'soft' trial now means cosy
const SOFT = STYLE === 'soft';
// 'cosy' = flat cartoon colours with a single soft shade band, no hard shadows, only round blob shadows on the ground.
export const COSY = STYLE === 'cosy';
renderer.toneMapping = COSY ? THREE.NoToneMapping : SOFT ? THREE.NeutralToneMapping : THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = SOFT ? 1.0 : 1.05;
if (SOFT) { renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap; }

let cur = null;           // current scene controller
let last = performance.now();
const labels = [];        // {el, obj, y}
const labelLayer = document.getElementById('labels');

export function size() { return { w: window.innerWidth, h: window.innerHeight }; }
function resize() {
  const { w, h } = size();
  renderer.setSize(w, h, false);
  if (cur && cur.camera) { cur.camera.aspect = w / h; cur.camera.updateProjectionMatrix(); }
}
window.addEventListener('resize', resize);

/** Switch the 3D scene. ctl = {scene, camera, update(dt,t), onTap(x,y,ev), onDown, onMove, onUp, dispose()} */
export function setScene(ctl) {
  if (cur && cur.dispose) cur.dispose();
  if (cur && cur.scene && cur.scene !== ctl.scene) disposeScene(cur.scene);
  // keep only labels that belong to the new scene
  const rootOf = o => { while (o.parent) o = o.parent; return o; };
  for (let i = labels.length - 1; i >= 0; i--) if (rootOf(labels[i].obj) !== ctl.scene) { labels[i].el.remove(); labels.splice(i, 1); }
  document.querySelectorAll('.walkstick,.actbtn').forEach(e => e.remove()); document.body.classList.remove('has-stick');
  cur = ctl;
  resize();
}
/** On-screen joystick for walking (bottom left). Sets ctl.joy = {x, y}, each -1..1 (y is down the screen). Arrow keys work too. */
/** Shortest signed difference between two angles, in radians (-π..π). */
export const angDiff = (want, now) => { let d = (want - now) % (Math.PI * 2); if (d > Math.PI) d -= Math.PI * 2; if (d < -Math.PI) d += Math.PI * 2; return d; };
export function walkStick(ctl) {
  const st = document.createElement('div'); st.className = 'stick walkstick'; st.innerHTML = '<i></i>'; document.body.appendChild(st); document.body.classList.add('has-stick');
  const knob = st.firstChild; let sid = null; ctl.joy = { x: 0, y: 0 };
  const move = e => { const r = st.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } knob.style.transform = `translate(${x * 45}px,${y * 45}px)`; ctl.joy.x = x; ctl.joy.y = y; };
  st.addEventListener('touchstart', e => e.preventDefault(), { passive: false });
  st.addEventListener('pointerdown', e => { sid = e.pointerId; st.setPointerCapture(sid); move(e); });
  st.addEventListener('pointermove', e => { if (e.pointerId === sid) move(e); });
  const end = () => { sid = null; knob.style.transform = ''; ctl.joy.x = 0; ctl.joy.y = 0; };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end); st.addEventListener('lostpointercapture', end);
  // belt and braces for iPad: if the finger lifts anywhere, the stick lets go
  const tEnd = e => { if (!st.isConnected) { removeEventListener('touchend', tEnd); removeEventListener('touchcancel', tEnd); return; } if (sid !== null && ![...e.touches].some(t => st.contains(t.target))) end(); };
  addEventListener('touchend', tEnd); addEventListener('touchcancel', tEnd);
  const keys = {}; const kd = e => { if (!st.isConnected) { removeEventListener('keydown', kd); removeEventListener('keyup', kd); return; } if (!e.key.startsWith('Arrow')) return; keys[e.key] = e.type === 'keydown';
    ctl.joy.x = (keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0); ctl.joy.y = (keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0); };
  addEventListener('keydown', kd); addEventListener('keyup', kd);
  return st;
}
/** A big round action button (bottom right), e.g. "Enter Reef Dive". Pass null to hide it. */
export function actionButton(label, fn) {
  let b = document.querySelector('.actbtn');
  if (!label) { if (b) b.remove(); return; }
  if (!b) { b = document.createElement('button'); b.className = 'actbtn'; document.body.appendChild(b); b.addEventListener('touchstart', e => e.preventDefault(), { passive: false }); }
  if (b.dataset.label !== label) { b.dataset.label = label; b.innerHTML = label; }
  b.onpointerup = () => fn();
}
/** Guide: a flat yellow arrow on the ground beside the explorer pointing to the next goal, and a bouncing pin above the goal. */
export function guideArrow() {
  const g = new THREE.Group();
  const m = new THREE.MeshBasicMaterial({ color: 0xffd23e, side: THREE.DoubleSide, transparent: true, opacity: 0.95, depthTest: false });
  const edge = new THREE.MeshBasicMaterial({ color: 0x7a4a00, side: THREE.DoubleSide, transparent: true, opacity: 0.7, depthTest: false });
  const shape = s => { const sh = new THREE.Shape(); const P = [[0, 0.9], [0.62, 0.1], [0.25, 0.1], [0.25, -0.7], [-0.25, -0.7], [-0.25, 0.1], [-0.62, 0.1]].map(([x, y]) => [x * s, y * s]); sh.moveTo(...P[0]); P.slice(1).forEach(q => sh.lineTo(...q)); return new THREE.ShapeGeometry(sh); };
  const arrow = new THREE.Group(); g.add(arrow);
  const back = new THREE.Mesh(shape(1.15), edge); back.rotation.x = Math.PI / 2; back.renderOrder = 8; arrow.add(back);
  const front = new THREE.Mesh(shape(1), m); front.rotation.x = Math.PI / 2; front.position.y = 0.01; front.renderOrder = 9; arrow.add(front);
  const pin = new THREE.Mesh(new THREE.ConeGeometry(0.5, 1.1, 4), new THREE.MeshStandardMaterial({ color: 0xffd23e, emissive: 0x996a00, roughness: 0.4 })); pin.rotation.x = Math.PI; g.add(pin);
  g.userData.point = (from, to, t, minDist = 2.6, y = 0.35, pinY = 4) => {
    g.visible = true;
    const dx = to.x - from.x, dz = to.z - from.z, d = Math.hypot(dx, dz);
    arrow.visible = d > minDist;
    const a = Math.atan2(dx, dz), r = 1.9 + Math.sin(t * 5) * 0.2;
    arrow.position.set(from.x + Math.sin(a) * r, from.y + y, from.z + Math.cos(a) * r); arrow.rotation.set(0, a, 0); arrow.scale.setScalar(1.3);
    pin.position.set(to.x, to.y + pinY + Math.abs(Math.sin(t * 3)) * 0.6, to.z); pin.rotation.y = t * 2;
  };
  return g;
}
export function current() { return cur; }

// Soft style: every solid mesh casts and receives shadows; the sun's shadow box follows what the camera is looking at.
const _v = new THREE.Vector3();
function softShadows(c) {
  const sc = c.scene;
  if (!sc.userData.shadowsSet || sc.children.length !== sc.userData.shadowsSet) { sc.traverse(o => { if (o.isMesh && !o.material.transparent && !o.isSprite) { o.castShadow = true; o.receiveShadow = true; } }); sc.userData.shadowsSet = sc.children.length; }
  const k = sc.userData.sun; if (!k || !c.camera) return;
  c.camera.getWorldDirection(_v); const t = c.camera.position.clone().addScaledVector(_v, 14); t.y = 0; k.target.position.copy(t); k.position.copy(t).add(_v.set(-9, 13, 4));
}
function loop(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  if (cur) {
    if (cur.update) cur.update(dt, now / 1000);
    if (SOFT && cur.scene) softShadows(cur);
    if (cur.scene && cur.camera) renderer.render(cur.scene, cur.camera);
    placeLabels();
  }
  requestAnimationFrame(loop);
}
requestAnimationFrame(loop);

// ---- pointer routing (tap vs drag) ----
let down = null;
canvas.addEventListener('pointerdown', e => {
  down = { x: e.clientX, y: e.clientY, t: performance.now(), id: e.pointerId };
  if (cur && cur.onDown) cur.onDown(e);
});
canvas.addEventListener('pointermove', e => { if (cur && cur.onMove) cur.onMove(e); });
canvas.addEventListener('pointerup', e => {
  if (cur && cur.onUp) cur.onUp(e);
  if (down && Math.hypot(e.clientX - down.x, e.clientY - down.y) < 14 && performance.now() - down.t < 600) {
    if (cur && cur.onTap) cur.onTap(e.clientX, e.clientY, e);
  }
  down = null;
});
canvas.addEventListener('pointercancel', e => { if (cur && cur.onUp) cur.onUp(e); down = null; });

// ---- floating HTML labels attached to 3D objects ----
export function addLabel(obj, html, y = 2, cls = '') {
  const el = document.createElement('div');
  el.className = 'tag3d ' + cls; el.innerHTML = html;
  labelLayer.appendChild(el);
  const L = { el, obj, y }; labels.push(L); return L;
}
export function clearLabels() { labels.length = 0; labelLayer.innerHTML = ''; }
const v = new THREE.Vector3();
function placeLabels() {
  if (!cur || !cur.camera) return;
  const { w, h } = size();
  for (const L of labels) {
    L.obj.getWorldPosition(v); v.y += L.y; v.project(cur.camera);
    const vis = v.z < 1 && Math.abs(v.x) < 1.2 && Math.abs(v.y) < 1.2 && !L.hidden;
    L.el.style.display = vis ? '' : 'none';
    if (vis) L.el.style.transform = `translate(${(v.x * .5 + .5) * w}px,${(-v.y * .5 + .5) * h}px) translate(-50%,-100%)`;
  }
}

// ---- helpers ----
const matCache = new Map();
export function M(color, opt = {}) {
  const key = color + JSON.stringify(opt);
  if (!opt.unique && matCache.has(key)) return matCache.get(key);
  if (COSY && !opt.op && !opt.e) { // flat poster colours: lit side is the true colour, shade side one gentle step darker
    const c = new THREE.Color(color); const hsl = {}; c.getHSL(hsl); c.setHSL(hsl.h, Math.min(1, hsl.s * 0.9), Math.min(0.9, hsl.l * 0.96 + 0.03));
    const m = new THREE.MeshToonMaterial({ color: c, gradientMap: toonRamp(), side: opt.side ?? THREE.FrontSide });
    if (!opt.unique) matCache.set(key, m); return m;
  }
  if (SOFT && !opt.op && !opt.e) { // matte, faceted and a touch softer in colour
    const c = new THREE.Color(color); const hsl = {}; c.getHSL(hsl); c.setHSL(hsl.h, hsl.s * 0.82, Math.min(0.92, hsl.l * 0.94 + 0.06));
    const m = new THREE.MeshLambertMaterial({ color: c, flatShading: true, side: opt.side ?? THREE.FrontSide });
    if (!opt.unique) matCache.set(key, m); return m;
  }
  const m = new THREE.MeshStandardMaterial({ color, roughness: opt.r ?? 0.6, metalness: opt.metal ?? 0, emissive: opt.e ?? 0x000000, emissiveIntensity: opt.ei ?? 1, transparent: !!opt.op, opacity: opt.op ?? 1, flatShading: !!opt.flat, side: opt.side ?? THREE.FrontSide });
  if (!opt.unique) matCache.set(key, m);
  return m;
}
let ramp = null;
function toonRamp() {
  if (ramp) return ramp;
  ramp = new THREE.DataTexture(new Uint8Array([150, 150, 150, 255, 255, 255, 255, 255]), 2, 1, THREE.RGBAFormat);
  ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true; return ramp;
}
export function mesh(geo, mat, x = 0, y = 0, z = 0) { const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); return m; }
export function lights(scene, { sky = 0xbfd9ff, ground = 0x3a2f66, hemi = 0.9, key = 1.5, rim = 0.8, keyColor = 0xfff0d6, rimColor = 0x7fb2ff } = {}) {
  if (COSY) { // even, bright light so colours read flat; the key light only decides which side gets the shade band
    scene.add(new THREE.AmbientLight(0xffffff, 0.95));
    const k = new THREE.DirectionalLight(0xffffff, 1.0); k.position.set(4, 10, 6); scene.add(k);
    return { k, r: k };
  }
  if (SOFT) { hemi *= 0.55; key *= 1.35; rim *= 0.4; keyColor = 0xfff2dc; }
  scene.add(new THREE.HemisphereLight(sky, ground, hemi));
  const k = new THREE.DirectionalLight(keyColor, key); k.position.set(6, 9, 7); scene.add(k);
  if (SOFT) { // soft sun shadows that follow the camera's view
    k.castShadow = true; k.shadow.mapSize.set(1024, 1024); const sc = k.shadow.camera; sc.left = sc.bottom = -22; sc.right = sc.top = 22; sc.near = 1; sc.far = 80; k.shadow.bias = -0.0015; k.shadow.radius = 4;
    scene.add(k.target); scene.userData.sun = k;
  }
  const r = new THREE.DirectionalLight(rimColor, rim); r.position.set(-7, 4, -6); scene.add(r);
  return { k, r };
}
/** soft round shadow decal */
let shadowTex = null;
export function blobShadow(radius = 0.6) {
  if (!shadowTex) {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const gr = g.createRadialGradient(32, 32, 2, 32, 32, 32); gr.addColorStop(0, 'rgba(0,0,0,.45)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 64, 64); shadowTex = new THREE.CanvasTexture(c);
  }
  const m = new THREE.Mesh(new THREE.PlaneGeometry(radius * 2, radius * 2), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.renderOrder = 1; return m;
}
export function glowSprite(color = 0xffc22e, size = 2) {
  const c = document.createElement('canvas'); c.width = c.height = 128; const g = c.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,.6)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), color, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
  s.scale.set(size, size, 1); return s;
}
export function gradientSky(top, bottom) {
  const geo = new THREE.SphereGeometry(400, 32, 16);
  const mat = new THREE.ShaderMaterial({ side: THREE.BackSide, depthWrite: false, uniforms: { a: { value: new THREE.Color(top) }, b: { value: new THREE.Color(bottom) } },
    vertexShader: 'varying float h; void main(){ h = normalize(position).y; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0);}',
    fragmentShader: 'uniform vec3 a; uniform vec3 b; varying float h; void main(){ gl_FragColor = vec4(mix(b,a,clamp(h*1.4+0.25,0.0,1.0)),1.0);}' });
  return new THREE.Mesh(geo, mat);
}
export function starField(n = 1500, r = 300, size = 1.4) {
  const g = new THREE.BufferGeometry(); const p = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) { const u = Math.random() * 2 - 1, t = Math.random() * Math.PI * 2, s = Math.sqrt(1 - u * u); const rr = r * (0.8 + Math.random() * 0.2); p.set([s * Math.cos(t) * rr, u * rr, s * Math.sin(t) * rr], i * 3); }
  g.setAttribute('position', new THREE.BufferAttribute(p, 3));
  return new THREE.Points(g, new THREE.PointsMaterial({ color: 0xffffff, size, sizeAttenuation: false, transparent: true, opacity: 0.85 }));
}
export function disposeScene(scene) {
  scene.traverse(o => { if (o.geometry) o.geometry.dispose(); const m = o.material; if (m) { (Array.isArray(m) ? m : [m]).forEach(x => { if (x.map && x.map !== shadowTex) x.map.dispose(); x.dispose(); }); } });
}
/** raycast a screen point against objects */
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
export function pick(x, y, camera, objects) {
  const { w, h } = size(); ndc.set(x / w * 2 - 1, -y / h * 2 + 1); ray.setFromCamera(ndc, camera);
  return ray.intersectObjects(objects, true)[0] || null;
}
/** snapshot a little scene to a data URL (for profile cards) */
export function snapshot(object, w = 256, h = 256, bg = null) {
  const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  r.setSize(w, h); r.outputColorSpace = THREE.SRGBColorSpace; r.toneMapping = THREE.ACESFilmicToneMapping;
  const s = new THREE.Scene(); lights(s); const cam = new THREE.PerspectiveCamera(30, w / h, 0.1, 50);
  cam.position.set(0, 1.25, 4.4); cam.lookAt(0, 0.95, 0);
  const clone = object.clone(true); clone.rotation.set(0, -0.35, 0); s.add(clone);
  if (bg) s.background = new THREE.Color(bg);
  r.render(s, cam); const url = r.domElement.toDataURL('image/png'); r.dispose(); r.forceContextLoss?.();
  return url;
}
