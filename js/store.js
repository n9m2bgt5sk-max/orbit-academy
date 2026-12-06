// Profiles and progress. Everything stays on this iPad (localStorage). Nothing is sent anywhere.
const KEY = 'orbit-academy-v1';
let db = load();
function load() {
  try { return JSON.parse(localStorage.getItem(KEY)) || { profiles: [], current: null }; }
  catch (e) { return { profiles: [], current: null }; }
}
export function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { console.warn('save failed', e); } }
if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => {});

export function profiles() { return db.profiles; }
export function profile() { return db.profiles.find(p => p.id === db.current) || null; }
export function select(id) { db.current = id; save(); }
export function newProfile(name, look) {
  const p = {
    id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    name, look, year: 4, lang: 'fr', coins: 0, created: Date.now(),
    beacons: {},            // 'y4:earth:reef' -> true
    lessonsDone: {},        // lessonId -> date first completed
    stats: {},              // subject -> {seen, first}
    lessonStats: {},        // lessonId -> {seen, first}
    owned: {}, ship: { paint: 'red', trail: 'cyan', laser: 1, shield: false },
    badges: {}, reports: [], settings: { voiceRate: 1, sound: true, music: true }, seenBriefing: false,
  };
  db.profiles.push(p); db.current = p.id; save(); return p;
}
export function removeProfile(id) { db.profiles = db.profiles.filter(p => p.id !== id); if (db.current === id) db.current = null; save(); }
export function addCoins(n) { const p = profile(); if (!p) return 0; p.coins += n; save(); return p.coins; }
export function record(q, firstTry) {
  const p = profile(); if (!p) return;
  const s = p.stats[q.subj] || (p.stats[q.subj] = { seen: 0, first: 0 }); s.seen++; if (firstTry) s.first++;
  if (q.lesson) { const l = p.lessonStats[q.lesson] || (p.lessonStats[q.lesson] = { seen: 0, first: 0 }); l.seen++; if (firstTry) l.first++; }
  // Spaced review: a question missed on the first try comes back in 3 days. Right next time: once more after 7 days, then it retires.
  const R = p.review || (p.review = []); const key = q.id || q.q; const old = R.find(r => r.key === key); const DAY = 864e5;
  if (!firstTry) { if (old) { old.due = Date.now() + 3 * DAY; old.box = 1; } else { const { subj, year, lesson, q: qq, o, hint, why, psg, noSpeak, lang, vis, id, gen } = q; R.push({ key, box: 1, due: Date.now() + 3 * DAY, q: { subj, year, lesson, q: qq, o, hint, why, psg, noSpeak, lang, vis, id, gen } }); if (R.length > 60) R.shift(); } }
  else if (old && q.review) { if (old.box >= 2) R.splice(R.indexOf(old), 1); else { old.box = 2; old.due = Date.now() + 7 * DAY; } }
  save();
}
// Backup code: progress only. The nickname is left out on purpose; it is typed again on the new iPad.
export function backupCode() {
  const p = profile(); if (!p) return '';
  const { name, id, ...rest } = p;
  return 'OA1-' + btoa(unescape(encodeURIComponent(JSON.stringify(rest))));
}
export function restore(code, name) {
  const raw = code.trim().replace(/^OA1-/, '');
  const data = JSON.parse(decodeURIComponent(escape(atob(raw))));
  const p = newProfile(name, data.look); Object.assign(p, data, { name, id: p.id }); save(); return p;
}
