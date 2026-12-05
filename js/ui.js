// DOM helpers, read-aloud, sound effects and the Sprocket robot drawing.
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uiEl = $('#ui'), hudEl = $('#hud'), modalEl = $('#modal'), toastEl = $('#toast');
export function ui(html) { if (html !== undefined) { uiEl.innerHTML = html || ''; uiEl.onclick = null; } return uiEl; }
export function hud(html) { if (html !== undefined) hudEl.innerHTML = html || ''; return hudEl; }
export function modal(html) { if (!html) { modalEl.classList.remove('show'); modalEl.innerHTML = ''; stopSpeaking(); return modalEl; } modalEl.innerHTML = html; modalEl.classList.add('show'); return modalEl; }
export function modalOpen() { return modalEl.classList.contains('show'); }
let tt;
export function toast(html, ms = 2200) { toastEl.innerHTML = html; toastEl.classList.add('show'); clearTimeout(tt); tt = setTimeout(() => toastEl.classList.remove('show'), ms); }

// ---- read-aloud (iPad's own voices, offline) ----
let voices = [];
function loadVoices() { try { voices = speechSynthesis.getVoices(); } catch (e) { voices = []; } }
if ('speechSynthesis' in window) { loadVoices(); speechSynthesis.onvoiceschanged = loadVoices; }
export const LANG_CODES = { en: 'en-AU', fr: 'fr-FR', es: 'es-ES', zh: 'zh-CN', ja: 'ja-JP', de: 'de-DE' };
function pickVoice(lang) {
  const base = lang.slice(0, 2);
  return voices.find(v => v.lang === lang && /enhanced|premium/i.test(v.name)) || voices.find(v => v.lang === lang)
    || voices.find(v => v.lang.replace('_', '-').startsWith(base)) || null;
}
export function speak(text, lang = 'en-AU', rate = 1) {
  if (!('speechSynthesis' in window)) return;
  try {
    speechSynthesis.cancel();
    // Split into parts so foreign words in [[fr:…]] markers use the right voice.
    const parts = String(text).split(/\[\[(\w\w):([^\]]+)\]\]/);
    for (let i = 0; i < parts.length; i++) {
      let t = parts[i], l = lang;
      if (i % 3 === 1) { l = LANG_CODES[parts[i]] || lang; t = parts[i + 1]; i++; }
      t = t.replace(/[_]{2,}/g, ' blank ').trim(); if (!t) continue;
      const u = new SpeechSynthesisUtterance(t); u.lang = l; u.rate = 0.95 * rate; const v = pickVoice(l); if (v) u.voice = v;
      speechSynthesis.speak(u);
    }
  } catch (e) { /* no voice: ignore */ }
}
export function stopSpeaking() { try { speechSynthesis.cancel(); } catch (e) {} }
/** strip [[xx:word]] markers for display */
export const plain = s => String(s ?? '').replace(/\[\[\w\w:([^\]]+)\]\]/g, '$1');

// ---- tiny synth sound effects ----
let ac = null; export let soundOn = true;
export function setSound(on) { soundOn = on; }
function ctx() { if (!ac) { try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {} } if (ac && ac.state === 'suspended') ac.resume(); return ac; }
document.addEventListener('pointerdown', () => ctx(), { once: true });
function tone(f, d = 0.12, type = 'sine', vol = 0.18, when = 0, slide = 0) {
  const a = ctx(); if (!a || !soundOn) return; const t = a.currentTime + when;
  const o = a.createOscillator(), g = a.createGain(); o.type = type; o.frequency.setValueAtTime(f, t); if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + d);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + d + 0.02);
}
export const sfx = {
  tap: () => tone(660, 0.06, 'triangle', 0.12),
  good: () => { tone(523, 0.12, 'triangle'); tone(659, 0.12, 'triangle', 0.18, 0.1); tone(784, 0.22, 'triangle', 0.18, 0.2); },
  bad: () => tone(300, 0.25, 'sine', 0.15, 0, 200),
  coin: () => { tone(988, 0.08, 'square', 0.07); tone(1319, 0.18, 'square', 0.07, 0.07); },
  laser: () => tone(1200, 0.12, 'sawtooth', 0.06, 0, 300),
  boom: () => tone(120, 0.3, 'sawtooth', 0.12, 0, 40),
  bump: () => tone(200, 0.15, 'triangle', 0.15, 0, 120),
  fanfare: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.25, 'triangle', 0.16, i * 0.13)),
  whoosh: () => tone(200, 0.8, 'sawtooth', 0.05, 0, 900),
  bubble: () => tone(400 + Math.random() * 300, 0.1, 'sine', 0.08, 0, 900),
};

// ---- Sprocket the robot guide (SVG) ----
export const SPROCKET = `<svg class="bot" viewBox="0 0 64 64" aria-hidden="true"><ellipse cx="32" cy="60" rx="14" ry="3" fill="#0002"/><rect x="30" y="2" width="4" height="9" fill="#9aa3c7"/><circle cx="32" cy="4" r="4" fill="#ff5a36"/><rect x="8" y="10" width="48" height="36" rx="14" fill="#e8ecff" stroke="#9aa3c7" stroke-width="2"/><rect x="14" y="16" width="36" height="22" rx="9" fill="#161a33"/><circle cx="24" cy="26" r="4" fill="#5ef0ff"/><circle cx="40" cy="26" r="4" fill="#5ef0ff"/><path d="M25 32 q7 5 14 0" stroke="#5ef0ff" stroke-width="2.5" fill="none" stroke-linecap="round"/><rect x="18" y="46" width="28" height="9" rx="4" fill="#2b5cff"/></svg>`;
export function say(text, opts = {}) {
  const el = document.createElement('div'); el.className = 'speech';
  el.innerHTML = `${SPROCKET}<div><div class="who">Sprocket</div><div>${text}</div><div class="row" style="justify-content:flex-start;margin-top:8px">${opts.buttons || ''}<button class="btn small ghost" data-spk>🔊</button></div></div>`;
  el.querySelector('[data-spk]').onclick = () => speak(el.innerText.replace(/^Sprocket/, '').replace('🔊', ''));
  return el;
}
export const SUBJ = {
  maths: { name: 'Maths', colour: '#2b5cff' }, english: { name: 'English', colour: '#ff5a36' }, science: { name: 'Science', colour: '#18a35d' },
  hass: { name: 'HASS', colour: '#e0a400' }, digital: { name: 'Digital Tech', colour: '#8a4dff' }, language: { name: 'Language', colour: '#2f9bd6' },
};
export const LANGS = { fr: 'French', es: 'Spanish', zh: 'Mandarin', ja: 'Japanese', de: 'German' };
export const LANG_HELLO = { fr: 'Bonjour', es: 'Hola', zh: '你好', ja: 'こんにちは', de: 'Hallo' };
