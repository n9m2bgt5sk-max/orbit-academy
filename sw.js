// Orbit Academy service worker: downloads the whole game so it works offline.
// When a new version is published, the browser notices this file changed, downloads the new files
// in the background, and the next launch uses them.
const VERSION = 'oa-8ff72bc7eeb5';
const FILES = [
 "./",
 "./index.html",
 "./manifest.webmanifest",
 "./css/style.css",
 "./fonts/OFL-Fredoka.txt",
 "./fonts/OFL-Nunito.txt",
 "./fonts/fredoka-latin-500-normal.woff2",
 "./fonts/fredoka-latin-600-normal.woff2",
 "./fonts/nunito-latin-600-normal.woff2",
 "./fonts/nunito-latin-800-normal.woff2",
 "./icons/icon-180.png",
 "./icons/icon-192.png",
 "./icons/icon-512-maskable.png",
 "./icons/icon-512.png",
 "./js/avatar.js",
 "./js/engine.js",
 "./js/main.js",
 "./js/models.js",
 "./js/nozoom.js",
 "./js/quiz.js",
 "./js/sky.js",
 "./js/store.js",
 "./js/ui.js",
 "./js/worlddata.js",
 "./js/worlds.js",
 "./js/content/earth2.js",
 "./js/content/grow3.js",
 "./js/content/grow4.js",
 "./js/content/grow5.js",
 "./js/content/grow6.js",
 "./js/content/grow7.js",
 "./js/content/index.js",
 "./js/content/jupiter.js",
 "./js/content/mars.js",
 "./js/content/maths.js",
 "./js/content/maths10.js",
 "./js/content/maths11.js",
 "./js/content/maths2.js",
 "./js/content/maths3.js",
 "./js/content/maths4.js",
 "./js/content/maths5.js",
 "./js/content/maths6.js",
 "./js/content/maths7.js",
 "./js/content/maths8.js",
 "./js/content/maths9.js",
 "./js/content/mercury.js",
 "./js/content/moon.js",
 "./js/content/mtools.js",
 "./js/content/neptune.js",
 "./js/content/pluto.js",
 "./js/content/reef.js",
 "./js/content/saturn.js",
 "./js/content/uranus.js",
 "./js/content/venus.js",
 "./js/content/vis.js",
 "./js/scenes/creator.js",
 "./js/scenes/flight.js",
 "./js/scenes/freeplay.js",
 "./js/scenes/hub.js",
 "./js/scenes/reef.js",
 "./js/scenes/space.js",
 "./js/scenes/trail.js",
 "./vendor/three-LICENSE.txt",
 "./vendor/three.module.min.js"
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(VERSION).then(c => c.put(e.request, copy)); }
    return res;
  })).catch(() => caches.match('./index.html')));
});
