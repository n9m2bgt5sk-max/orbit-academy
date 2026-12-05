// Menu backdrop: Earth, the Moon and a floating rocket among the stars.
import { THREE, setScene, lights, starField } from '../engine.js';
import { buildEarth, buildMoon, buildRocket } from '../models.js';

export function spaceScene({ ship } = {}) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#0b1238');
  lights(scene, { hemi: 0.7, key: 1.6 });
  scene.add(starField(1600, 200, 1.6));
  const earth = buildEarth(3.2); earth.position.set(5.5, -2.2, -6); scene.add(earth);
  const moon = buildMoon(0.8); moon.position.set(-6, 3.4, -9); scene.add(moon);
  const rocket = buildRocket(ship || {}); rocket.position.set(-4.2, -0.6, -2); rocket.rotation.z = -0.5; rocket.scale.setScalar(0.9); scene.add(rocket);
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 500); camera.position.set(0, 0, 9);
  setScene({ scene, camera, update(dt, t) {
    earth.rotation.y += dt * 0.08; earth.userData.clouds.rotation.y += dt * 0.03; moon.rotation.y += dt * 0.05;
    rocket.position.y = -0.6 + Math.sin(t * 1.2) * 0.25; rocket.rotation.z = -0.5 + Math.sin(t * 0.8) * 0.05;
    rocket.userData.flame.scale.y = 0.8 + Math.sin(t * 30) * 0.15;
    camera.position.x = Math.sin(t * 0.1) * 0.4; camera.lookAt(0, 0, -4);
  } });
}
