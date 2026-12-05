// Character creator stage: the explorer on a turntable, turning and waving on each change.
import { THREE, setScene, lights, blobShadow, mesh, M } from '../engine.js';
import { buildAvatar, animate, wave } from '../avatar.js';

export function creatorScene(look) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#8a4dff');
  scene.fog = new THREE.Fog('#8a4dff', 12, 30);
  lights(scene, { hemi: 0.9, key: 1.5, rim: 1.1 });
  const disc = mesh(new THREE.CylinderGeometry(1.5, 1.6, 0.25, 48), M('#a77bff'), 0, -0.13, 0); scene.add(disc);
  const ring = mesh(new THREE.TorusGeometry(1.55, 0.05, 8, 64), M('#ffc22e', { e: 0x664400 }), 0, 0, 0); ring.rotation.x = Math.PI / 2; scene.add(ring);
  const sh = blobShadow(0.8); sh.position.y = 0.01; scene.add(sh);
  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
  let av = buildAvatar(look); scene.add(av);
  let spin = 0.4, drag = null;
  const ctl = {
    scene, camera,
    update(dt, t) {
      // keep the explorer in the left part of the screen (panel is on the right)
      const wide = innerWidth > 820; camera.position.set(wide ? 1.35 : 0, 1.3, wide ? (innerWidth < 1150 ? 6.4 : 5.6) : 6.6); camera.lookAt(wide ? 1.35 : 0, wide ? 0.95 : 0.4, 0);
      if (!drag) spin += dt * 0.35; av.rotation.y = Math.sin(spin) * 0.7;
      animate(av, t, dt, 'idle');
    },
    onDown(e) { drag = e.clientX; }, onMove(e) { if (drag != null) { spin += (e.clientX - drag) * 0.01; drag = e.clientX; } }, onUp() { drag = null; },
    setLook(l) { scene.remove(av); av = buildAvatar(l); scene.add(av); wave(av); },
    get avatar() { return av; },
  };
  setScene(ctl); wave(av, 2);
  return ctl;
}
