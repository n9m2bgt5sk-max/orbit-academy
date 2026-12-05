// Chunky, round explorer characters built from simple shapes. Humans and animals share one "rig".
import { THREE, M, mesh } from './engine.js';

export const SPECIES = {
  human:    { name: 'Human',    colours: ['#ffdbc4', '#f1c09a', '#d99e72', '#b07a4f', '#8a5634', '#5e3a22'], label: 'Skin' },
  kangaroo: { name: 'Kangaroo', colours: ['#c98a4b', '#b5703a', '#d8a56a', '#9c7a5b', '#8e8e98'], label: 'Fur' },
  koala:    { name: 'Koala',    colours: ['#9aa0ad', '#b9bec8', '#7d8391', '#a89a8c'], label: 'Fur' },
  puppy:    { name: 'Puppy',    colours: ['#e8c48e', '#c78b52', '#f4efe6', '#6b4a33', '#3b3238'], label: 'Fur' },
  kitten:   { name: 'Kitten',   colours: ['#f2a65a', '#c9c9cf', '#3b3238', '#f4efe6', '#e8c48e'], label: 'Fur' },
  fox:      { name: 'Fox',      colours: ['#ff7a2e', '#e0562a', '#c9c9cf', '#f2b35a'], label: 'Fur' },
  penguin:  { name: 'Penguin',  colours: ['#20243a', '#2b3a8f', '#4b5066'], label: 'Feathers' },
  axolotl:  { name: 'Axolotl',  colours: ['#ffa3c4', '#ffc7d9', '#c9a8ff', '#9be0c9', '#ffd27a'], label: 'Skin' },
};
export const HAIR = ['short', 'long', 'curly', 'buns', 'spiky', 'none'];
export const HAIR_COLOURS = ['#2b1d14', '#5a3a22', '#a8642c', '#e8c070', '#d94f2b', '#8a4dff', '#2b5cff'];
export const OUTFITS = { suit: 'Space suit', jacket: 'Pilot jacket', tee: 'T-shirt', hoodie: 'Hoodie', overalls: 'Overalls' };
export const OUTFIT_COLOURS = ['#ff5a36', '#2b5cff', '#18a35d', '#ffc22e', '#8a4dff', '#ff7ab6', '#20243a', '#f4f6ff'];
export const HATS = { none: 'No hat', helmet: 'Space helmet', cap: 'Cap', beanie: 'Beanie', party: 'Party hat', tophat: 'Top hat', flower: 'Flower' };
export const EYEWEAR = { none: 'None', glasses: 'Round glasses', goggles: 'Pilot goggles', shades: 'Star shades' };
export const BACKS = { none: 'None', backpack: 'Backpack', jetpack: 'Jetpack', cape: 'Cape', scarf: 'Scarf' };
export const EYE_COLOURS = ['#2b1d14', '#2b5cff', '#18a35d', '#7a4a2a', '#5a5f70'];

export function defaultLook(species = 'human') {
  return { species, colour: SPECIES[species].colours[1] || SPECIES[species].colours[0], hair: 'short', hairColour: HAIR_COLOURS[1],
    eyes: EYE_COLOURS[0], outfit: 'suit', outfitColour: '#2b5cff', hat: 'none', hatColour: '#ff5a36', eyewear: 'none', back: 'none' };
}
export function randomLook() {
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const sp = pick(Object.keys(SPECIES));
  return { species: sp, colour: pick(SPECIES[sp].colours), hair: pick(HAIR), hairColour: pick(HAIR_COLOURS), eyes: pick(EYE_COLOURS),
    outfit: pick(Object.keys(OUTFITS)), outfitColour: pick(OUTFIT_COLOURS), hat: pick(Object.keys(HATS)), hatColour: pick(OUTFIT_COLOURS),
    eyewear: pick(Object.keys(EYEWEAR)), back: pick(Object.keys(BACKS)) };
}

const S = (r, w = 24, h = 18) => new THREE.SphereGeometry(r, w, h);
const C = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 16);
const lighten = (hex, k) => { const c = new THREE.Color(hex); c.lerp(new THREE.Color('#ffffff'), k); return c; };
const darken = (hex, k) => { const c = new THREE.Color(hex); c.lerp(new THREE.Color('#000000'), k); return c; };

export function buildAvatar(look) {
  const L = { ...defaultLook(look.species), ...look };
  const root = new THREE.Group();
  const body = new THREE.Group(); root.add(body);          // bobs and leans
  const sp = L.species;
  const fur = M(L.colour), furLight = M(lighten(L.colour, sp === 'penguin' ? 0.92 : 0.55).getHex());
  const cloth = M(L.outfitColour), clothDark = M(darken(L.outfitColour, 0.25).getHex());
  const skinForHands = sp === 'human' ? fur : fur;
  const isPenguin = sp === 'penguin', isAxo = sp === 'axolotl';

  // torso
  const torsoMat = isPenguin && L.outfit === 'tee' ? fur : cloth;
  const torso = mesh(C(0.34, 0.32), torsoMat, 0, 0.62, 0); torso.scale.set(1, 1, 0.9); body.add(torso);
  if (isPenguin || sp === 'koala' || sp === 'kangaroo' || isAxo) { const belly = mesh(S(0.27), furLight, 0, 0.58, 0.16); belly.scale.set(0.9, 1.1, 0.6); if (L.outfit === 'tee' || L.outfit === 'overalls') body.add(belly); }
  // outfit details
  if (L.outfit === 'suit') {
    torso.material = M('#f4f6ff');
    const band = mesh(new THREE.TorusGeometry(0.33, 0.05, 8, 24), cloth, 0, 0.55, 0); band.rotation.x = Math.PI / 2; body.add(band);
    const badge = mesh(new THREE.CylinderGeometry(0.08, 0.08, 0.03, 20), M('#ffc22e', { e: 0x553300 }), 0.13, 0.78, 0.3); badge.rotation.x = Math.PI / 2; body.add(badge);
    const collar = mesh(new THREE.TorusGeometry(0.2, 0.06, 8, 24), cloth, 0, 0.98, 0); collar.rotation.x = Math.PI / 2; body.add(collar);
  } else if (L.outfit === 'jacket') {
    torso.material = M('#8a5634');
    const collar = mesh(new THREE.TorusGeometry(0.22, 0.08, 8, 24), M('#f2e6d0'), 0, 0.95, 0); collar.rotation.x = Math.PI / 2; collar.scale.set(1, 1, 0.6); body.add(collar);
    const scarf = mesh(C(0.05, 0.25), cloth, 0.1, 0.78, 0.3); scarf.rotation.z = 0.3; body.add(scarf);
  } else if (L.outfit === 'hoodie') {
    const hood = mesh(new THREE.TorusGeometry(0.24, 0.09, 10, 24), cloth, 0, 0.96, -0.05); hood.rotation.x = Math.PI / 2.4; body.add(hood);
    const pocket = mesh(new THREE.BoxGeometry(0.34, 0.12, 0.05), clothDark, 0, 0.5, 0.3); body.add(pocket);
  } else if (L.outfit === 'overalls') {
    torso.material = sp === 'human' ? M('#f4f6ff') : fur;
    const bib = mesh(new THREE.BoxGeometry(0.4, 0.3, 0.1), cloth, 0, 0.62, 0.27); body.add(bib);
    const pants = mesh(C(0.35, 0.05), cloth, 0, 0.45, 0); pants.scale.set(1, 1, 0.92); body.add(pants);
    [-0.12, 0.12].forEach(x => body.add(mesh(new THREE.BoxGeometry(0.06, 0.32, 0.04), cloth, x, 0.85, 0.24)));
  }

  // legs and feet
  const legs = [];
  [-0.15, 0.15].forEach((x, i) => {
    const hip = new THREE.Group(); hip.position.set(x, 0.38, 0); body.add(hip);
    const legMat = isPenguin ? fur : (L.outfit === 'suit' ? M('#f4f6ff') : L.outfit === 'overalls' ? cloth : M('#3b4a8a'));
    hip.add(mesh(C(0.11, 0.12), legMat, 0, -0.14, 0));
    const footMat = (isPenguin || sp === 'kangaroo' || isAxo) ? (isPenguin ? M('#ff9a2e') : fur) : (L.outfit === 'suit' ? cloth : M('#20243a'));
    const foot = mesh(S(0.13), footMat, 0, -0.3, 0.07); foot.scale.set(1, 0.6, sp === 'kangaroo' ? 2.1 : 1.4); hip.add(foot);
    legs.push(hip);
  });

  // arms
  const arms = [];
  [-1, 1].forEach(sgn => {
    const sh = new THREE.Group(); sh.position.set(0.36 * sgn, 0.84, 0); body.add(sh);
    const sleeve = isPenguin ? fur : (L.outfit === 'suit' ? M('#f4f6ff') : L.outfit === 'jacket' ? M('#8a5634') : L.outfit === 'overalls' ? (sp === 'human' ? M('#f4f6ff') : fur) : cloth);
    const arm = mesh(C(isPenguin ? 0.08 : 0.09, 0.26), sleeve, 0.05 * sgn, -0.18, 0); arm.rotation.z = 0.25 * sgn;
    if (isPenguin) arm.scale.set(0.6, 1.2, 1.6);
    sh.add(arm);
    if (!isPenguin) { const hand = mesh(S(0.1), L.outfit === 'suit' ? cloth : skinForHands, 0.1 * sgn, -0.38, 0); sh.add(hand); }
    arms.push(sh);
  });

  // head
  const head = new THREE.Group(); head.position.set(0, 1.28, 0); body.add(head);
  const skull = mesh(S(0.46, 32, 24), fur, 0, 0, 0); skull.scale.set(1, 0.95, 0.95); head.add(skull);
  if (isPenguin) { const face = mesh(S(0.4, 28, 20), M('#ffffff'), 0, -0.04, 0.16); face.scale.set(0.95, 0.85, 0.85); head.add(face); }
  if (sp === 'koala') { const f = mesh(S(0.3), furLight, 0, -0.12, 0.22); f.scale.set(1, 0.8, 0.6); head.add(f); }
  if (sp === 'fox') { const f = mesh(S(0.28), M('#ffffff'), 0, -0.14, 0.26); f.scale.set(1.1, 0.7, 0.6); head.add(f); }

  // eyes
  const eyeWhite = M('#ffffff', { r: 0.25 }), pupil = M(L.eyes, { r: 0.2 }), shine = M('#ffffff', { e: 0xffffff });
  [-1, 1].forEach(sgn => {
    const g = new THREE.Group(); g.position.set(0.16 * sgn, 0.04, 0.36); g.rotation.y = 0.28 * sgn; head.add(g);
    const w = mesh(S(0.12), eyeWhite); w.scale.set(0.9, 1.15, 0.6); g.add(w);
    const p = mesh(S(0.08), pupil, 0, -0.01, 0.05); p.scale.set(0.9, 1.1, 0.6); g.add(p);
    g.add(mesh(S(0.025, 8, 6), shine, 0.025, 0.04, 0.1));
  });
  // cheeks
  [-1, 1].forEach(sgn => { const ch = mesh(S(0.07), M('#ff8fa3', { op: 0.55 }), 0.27 * sgn, -0.12, 0.3); ch.scale.set(1, 0.6, 0.4); head.add(ch); });

  // snout / nose / mouth by species
  const dark = M('#2b1d24', { r: 0.3 });
  const smile = (y = -0.17, z = 0.41, s = 1) => { const m = mesh(new THREE.TorusGeometry(0.07 * s, 0.018, 8, 16, Math.PI), dark, 0, y, z); m.rotation.z = Math.PI; head.add(m); };
  if (sp === 'human') { head.add(mesh(S(0.05), M(darken(L.colour, 0.08).getHex()), 0, -0.06, 0.44)); smile(); }
  else if (sp === 'kangaroo' || sp === 'puppy' || sp === 'fox') {
    const sn = mesh(S(0.17), sp === 'fox' ? M('#ffffff') : furLight, 0, -0.14, 0.38); sn.scale.set(1, 0.75, sp === 'fox' ? 1.4 : 1.1); head.add(sn);
    head.add(mesh(S(0.06), dark, 0, -0.08, 0.56)); smile(-0.22, 0.48, 0.8);
  } else if (sp === 'koala') { const n = mesh(S(0.11), dark, 0, -0.07, 0.42); n.scale.set(0.8, 1.15, 0.7); head.add(n); smile(-0.22, 0.38, 0.7); }
  else if (sp === 'kitten') { head.add(mesh(S(0.04), M('#ff7ab6'), 0, -0.08, 0.44)); smile(-0.15, 0.42, 0.6);
    [-1, 1].forEach(sgn => [0.02, -0.04].forEach(dy => { const wsk = mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.28), dark, 0.26 * sgn, -0.1 + dy, 0.36); wsk.rotation.z = Math.PI / 2 + dy * 3 * sgn; head.add(wsk); })); }
  else if (isPenguin) { const b = mesh(new THREE.ConeGeometry(0.08, 0.2, 16), M('#ff9a2e'), 0, -0.1, 0.48); b.rotation.x = Math.PI / 2; head.add(b); }
  else if (isAxo) { smile(-0.12, 0.42, 1.5); }

  // ears / gills
  if (sp === 'human') { [-1, 1].forEach(s => head.add(mesh(S(0.08), fur, 0.45 * s, -0.02, 0))); }
  if (sp === 'kangaroo') [-1, 1].forEach(s => { const e = mesh(C(0.08, 0.3), fur, 0.2 * s, 0.5, -0.05); e.rotation.z = -0.25 * s; e.scale.set(1, 1, 0.5); head.add(e); const i = mesh(C(0.045, 0.22), M('#ffb3a8'), 0.2 * s, 0.5, 0); i.rotation.z = -0.25 * s; i.scale.set(1, 1, 0.4); head.add(i); });
  if (sp === 'koala') [-1, 1].forEach(s => { const e = mesh(S(0.2), fur, 0.42 * s, 0.25, -0.05); e.scale.set(1, 1, 0.5); head.add(e); const i = mesh(S(0.13), M('#f4f6ff'), 0.44 * s, 0.25, 0.02); i.scale.set(1, 1, 0.4); head.add(i); });
  if (sp === 'puppy') [-1, 1].forEach(s => { const e = mesh(C(0.1, 0.22), M(darken(L.colour, 0.3).getHex()), 0.42 * s, 0.02, 0); e.rotation.z = 0.35 * s; e.scale.set(1, 1, 0.45); head.add(e); });
  if (sp === 'kitten' || sp === 'fox') [-1, 1].forEach(s => { const e = mesh(new THREE.ConeGeometry(sp === 'fox' ? 0.15 : 0.13, sp === 'fox' ? 0.34 : 0.25, 4), fur, 0.27 * s, 0.42, 0); e.rotation.z = -0.35 * s; e.rotation.y = Math.PI / 4; head.add(e); const tip = mesh(new THREE.ConeGeometry(0.06, 0.1, 4), M('#2b1d24'), 0.35 * s, 0.6, 0); tip.rotation.z = -0.35 * s; tip.rotation.y = Math.PI / 4; if (sp === 'fox') head.add(tip); });
  if (isAxo) [-1, 1].forEach(s => [0.2, 0, -0.2].forEach((dy, i) => { const gl = new THREE.Group(); gl.position.set(0.4 * s, 0.08 + dy * 0.8, -0.05); gl.rotation.z = (-0.6 + dy * 2.2) * s; head.add(gl);
    gl.add(mesh(C(0.035, 0.2), M(darken(L.colour, 0.25).getHex()), 0.12 * s, 0, 0).rotateZ(Math.PI / 2));
    [0.05, 0.12, 0.19].forEach(xx => gl.add(mesh(S(0.04, 10, 8), M(darken(L.colour, 0.35).getHex()), xx * s + 0.02 * s, 0.03, 0))); }));

  // tails
  if (['kangaroo', 'puppy', 'kitten', 'fox', 'axolotl'].includes(sp)) {
    const t = new THREE.Group(); t.position.set(0, sp === 'kangaroo' ? 0.35 : 0.45, -0.3); body.add(t);
    if (sp === 'kangaroo') { const tl = mesh(new THREE.ConeGeometry(0.16, 0.9, 16), fur, 0, -0.1, -0.4); tl.rotation.x = -1.95; t.add(tl); }
    else if (sp === 'fox') { const tl = mesh(S(0.18), fur, 0, 0.1, -0.25); tl.scale.set(1, 1, 2.2); t.add(tl); t.add(mesh(S(0.12), M('#ffffff'), 0, 0.18, -0.6)); t.rotation.x = 0.5; }
    else if (isAxo) { const tl = mesh(S(0.16), fur, 0, 0, -0.25); tl.scale.set(0.4, 1.4, 2); t.add(tl); }
    else { const tl = mesh(C(0.05, 0.4), fur, 0, 0.2, -0.1); tl.rotation.x = -0.6; t.add(tl); }
    root.userData.tail = t;
  }

  // hair (humans only; animals get a little tuft)
  if (sp === 'human' && L.hair !== 'none' && L.hat !== 'helmet') {
    const hm = M(L.hairColour, { r: 0.7 });
    const cap = mesh(new THREE.SphereGeometry(0.48, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2.1), hm, 0, 0.02, -0.02); cap.scale.set(1.02, 1, 1.02); cap.rotation.x = -0.25; head.add(cap);
    if (L.hair === 'long') { const back = mesh(C(0.4, 0.3), hm, 0, -0.25, -0.18); back.scale.set(1.15, 1, 0.6); head.add(back); }
    if (L.hair === 'curly') for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; head.add(mesh(S(0.13, 12, 10), hm, Math.cos(a) * 0.4, 0.22 + Math.sin(i * 2.1) * 0.08, Math.sin(a) * 0.4 - 0.05)); }
    if (L.hair === 'buns') [-1, 1].forEach(s => head.add(mesh(S(0.16), hm, 0.32 * s, 0.4, -0.05)));
    if (L.hair === 'spiky') for (let i = 0; i < 7; i++) { const sp2 = mesh(new THREE.ConeGeometry(0.09, 0.25, 8), hm, (i - 3) * 0.1, 0.48, -0.05 + Math.abs(i - 3) * -0.03); sp2.rotation.z = (i - 3) * -0.2; head.add(sp2); }
    if (L.hair === 'short') { const fr = mesh(S(0.15), hm, 0.15, 0.32, 0.3); fr.scale.set(1.6, 0.6, 0.8); head.add(fr); }
  } else if (sp !== 'human' && !isPenguin && L.hat === 'none') { head.add(mesh(S(0.09), fur, 0, 0.47, 0.1)); }

  // hats
  const hatMat = M(L.hatColour);
  const top = sp === 'kangaroo' ? 0.44 : 0.42;
  if (L.hat === 'helmet') { head.add(mesh(S(0.62, 32, 24), M('#bfe6ff', { op: 0.28, r: 0.05, unique: true }), 0, 0.02, 0)); const ring = mesh(new THREE.TorusGeometry(0.42, 0.07, 10, 28), M('#f4f6ff'), 0, -0.42, 0); ring.rotation.x = Math.PI / 2; head.add(ring); head.add(mesh(S(0.05), M('#ff5a36', { e: 0x661100 }), 0.3, 0.55, 0)); }
  if (L.hat === 'cap') { const c = mesh(new THREE.SphereGeometry(0.47, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2.2), hatMat, 0, 0.06, 0); head.add(c); const bill = mesh(new THREE.CylinderGeometry(0.28, 0.28, 0.04, 24, 1, false, -Math.PI / 2, Math.PI), hatMat, 0, 0.12, 0.3); head.add(bill); }
  if (L.hat === 'beanie') { const c = mesh(new THREE.SphereGeometry(0.49, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2.3), hatMat, 0, 0.08, 0); head.add(c); const band = mesh(new THREE.TorusGeometry(0.43, 0.07, 10, 28), M(lighten(L.hatColour, 0.5).getHex()), 0, 0.12, 0); band.rotation.x = Math.PI / 2; head.add(band); head.add(mesh(S(0.1), M('#ffffff'), 0, 0.58, 0)); }
  if (L.hat === 'party') { const c = mesh(new THREE.ConeGeometry(0.2, 0.5, 24), hatMat, 0.08, top + 0.2, 0); c.rotation.z = -0.15; head.add(c); head.add(mesh(S(0.07), M('#ffc22e'), 0.12, top + 0.47, 0)); }
  if (L.hat === 'tophat') { head.add(mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.04, 28), M('#20243a'), 0, top - 0.02, 0)); head.add(mesh(new THREE.CylinderGeometry(0.26, 0.26, 0.4, 28), M('#20243a'), 0, top + 0.18, 0)); head.add(mesh(new THREE.CylinderGeometry(0.27, 0.27, 0.08, 28), hatMat, 0, top + 0.04, 0)); }
  if (L.hat === 'flower') { const f = new THREE.Group(); f.position.set(0.28, top - 0.02, 0.12); head.add(f); for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; f.add(mesh(S(0.07, 10, 8), hatMat, Math.cos(a) * 0.09, Math.sin(a) * 0.09, 0)); } f.add(mesh(S(0.06, 10, 8), M('#ffc22e'), 0, 0, 0.03)); f.rotation.y = 0.6; }

  // eyewear
  if (L.eyewear === 'glasses' || L.eyewear === 'shades') {
    const fm = M(L.eyewear === 'shades' ? '#ff5a36' : '#20243a');
    [-1, 1].forEach(s => { const r = mesh(new THREE.TorusGeometry(0.12, 0.02, 8, 20), fm, 0.16 * s, 0.04, 0.43); r.rotation.y = 0.28 * s; head.add(r);
      if (L.eyewear === 'shades') { const lens = mesh(new THREE.CircleGeometry(0.12, 5), M('#20243a', { op: 0.8 }), 0.16 * s, 0.04, 0.435); lens.rotation.y = 0.28 * s; lens.rotation.z = Math.PI / 2; head.add(lens); } });
    head.add(mesh(new THREE.BoxGeometry(0.08, 0.02, 0.02), fm, 0, 0.06, 0.46));
  }
  if (L.eyewear === 'goggles') {
    const strap = mesh(new THREE.TorusGeometry(0.46, 0.035, 8, 32), M('#5a3a22'), 0, 0.26, 0); strap.rotation.x = Math.PI / 2 - 0.25; head.add(strap);
    [-1, 1].forEach(s => { const g = mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.08, 20), M('#c9a14a', { metal: 0.4, r: 0.3 }), 0.13 * s, 0.36, 0.36); g.rotation.x = Math.PI / 2 - 0.6; head.add(g); const l = mesh(S(0.08, 12, 10), M('#7fd4ff', { r: 0.1 }), 0.13 * s, 0.38, 0.39); l.scale.z = 0.5; head.add(l); });
  }

  // back items
  if (L.back === 'backpack') { const b = mesh(new THREE.BoxGeometry(0.44, 0.48, 0.2), M('#ffc22e'), 0, 0.65, -0.36); body.add(b); body.add(mesh(new THREE.BoxGeometry(0.3, 0.16, 0.06), M('#ff9a2e'), 0, 0.55, -0.48)); }
  if (L.back === 'jetpack') [-1, 1].forEach(s => { body.add(mesh(C(0.11, 0.3), M('#c9cde0', { metal: 0.3, r: 0.35 }), 0.14 * s, 0.68, -0.38)); const fl = mesh(new THREE.ConeGeometry(0.08, 0.2, 12), M('#ffc22e', { e: 0xff7a00 }), 0.14 * s, 0.32, -0.38); fl.rotation.x = Math.PI; body.add(fl); });
  if (L.back === 'cape') { const cp = mesh(new THREE.CylinderGeometry(0.28, 0.5, 0.85, 20, 1, true, Math.PI * 0.6, Math.PI * 0.8), M(L.hatColour === L.outfitColour ? '#ff5a36' : L.hatColour, { side: THREE.DoubleSide }), 0, 0.55, 0.02); body.add(cp); root.userData.cape = cp; }
  if (L.back === 'scarf') { const sc = mesh(new THREE.TorusGeometry(0.24, 0.08, 10, 24), M('#ff5a36'), 0, 1.0, 0); sc.rotation.x = Math.PI / 2; body.add(sc); body.add(mesh(C(0.06, 0.3), M('#ff5a36'), 0.15, 0.8, 0.28)); }

  root.userData.parts = { body, head, arms, legs };
  root.userData.state = 'idle';
  root.userData.waveT = 0;
  root.traverse(o => { if (o.isMesh) o.castShadow = false; });
  return root;
}

/** Animate an avatar. state: idle | walk | swim | wave | cheer */
export function animate(av, t, dt, state = av.userData.state) {
  const { body, head, arms, legs } = av.userData.parts;
  let w = av.userData.waveT = Math.max(0, av.userData.waveT - dt);
  const s = Math.sin(t * 9), c = Math.cos(t * 9);
  body.rotation.set(0, 0, 0); body.position.set(0, 0, 0); head.rotation.set(0, 0, 0);
  arms.forEach(a => a.rotation.set(0, 0, 0)); legs.forEach(l => l.rotation.set(0, 0, 0));
  if (state === 'walk') {
    body.position.y = Math.abs(s) * 0.07; legs[0].rotation.x = s * 0.7; legs[1].rotation.x = -s * 0.7;
    arms[0].rotation.x = -s * 0.6; arms[1].rotation.x = s * 0.6; body.rotation.z = s * 0.04;
  } else if (state === 'swim') {
    body.rotation.x = 1.1; body.position.y = 0.9 + Math.sin(t * 2) * 0.05;  head.rotation.x = -0.9;
    legs[0].rotation.x = Math.sin(t * 7) * 0.5; legs[1].rotation.x = -Math.sin(t * 7) * 0.5;
    arms[0].rotation.z = -1.2 - Math.sin(t * 3.5) * 0.6; arms[1].rotation.z = 1.2 + Math.sin(t * 3.5) * 0.6;
  } else if (state === 'ride') {
    legs[0].rotation.x = -1.35; legs[1].rotation.x = -1.35; arms[0].rotation.x = -1.15; arms[1].rotation.x = -1.15;
    body.position.y = Math.abs(Math.sin(t * 11)) * 0.03; body.rotation.x = 0.08;
  } else if (state === 'hang') {
    arms[0].rotation.z = -2.85; arms[1].rotation.z = 2.85; legs[0].rotation.x = Math.sin(t * 3) * 0.35 - 0.2; legs[1].rotation.x = Math.sin(t * 3 + 0.5) * 0.35 - 0.2;
    head.rotation.x = -0.1;
  } else if (state === 'cheer') {
    body.position.y = Math.abs(Math.sin(t * 6)) * 0.25; arms[0].rotation.z = -2.6 + Math.sin(t * 12) * 0.2; arms[1].rotation.z = 2.6 - Math.sin(t * 12) * 0.2;
  } else {
    body.position.y = Math.sin(t * 2.2) * 0.025; head.rotation.z = Math.sin(t * 1.1) * 0.05; arms[0].rotation.z = -0.1 - Math.sin(t * 2.2) * 0.04; arms[1].rotation.z = 0.1 + Math.sin(t * 2.2) * 0.04;
  }
  if (w > 0 && state !== 'swim') { arms[1].rotation.z = 2.5 + Math.sin(t * 14) * 0.35; head.rotation.z = 0.12; }
  if (av.userData.tail) av.userData.tail.rotation.y = Math.sin(t * (state === 'walk' ? 10 : 3)) * 0.35;
}
export function wave(av, secs = 1.4) { av.userData.waveT = secs; }
