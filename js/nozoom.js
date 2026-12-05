// iPad Safari ignores "user-scalable=no", so stop pinch and double-tap zoom here,
// and if the page ever does get zoomed, snap it back so the controls are never lost.
(function () {
  const stop = e => e.preventDefault();
  ['gesturestart', 'gesturechange', 'gestureend'].forEach(ev => document.addEventListener(ev, stop, { passive: false }));
  document.addEventListener('dblclick', stop, { passive: false });
  let lastEnd = 0;
  document.addEventListener('touchend', e => {
    const now = Date.now();
    const typing = e.target.closest && e.target.closest('input, textarea');
    if (!typing && now - lastEnd < 350) e.preventDefault();   // second tap of a double tap: no zoom
    lastEnd = now;
  }, { passive: false });
  document.addEventListener('touchmove', e => { if (e.touches.length > 1) e.preventDefault(); }, { passive: false });
  const meta = document.querySelector('meta[name=viewport]');
  const base = meta.getAttribute('content');
  const reset = () => { meta.setAttribute('content', base + ',minimum-scale=1'); setTimeout(() => meta.setAttribute('content', base), 50); window.scrollTo(0, 0); };
  if (window.visualViewport) window.visualViewport.addEventListener('resize', () => { if (window.visualViewport.scale > 1.01) reset(); });
})();
