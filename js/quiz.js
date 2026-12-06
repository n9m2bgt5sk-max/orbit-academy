// Question engine, Training Bay lesson player and Field Guide.
import { esc, plain, speak, stopSpeaking, sfx, SUBJ, SPROCKET, modal, toast, LANG_CODES, LANGS } from './ui.js';
import * as store from './store.js';
import { POOL, LESSONS, ZONES, zoneLessons } from './content/index.js';
import { genFor } from './content/maths.js';

const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = a => a[Math.floor(Math.random() * a.length)];
export { LESSONS };

function seen() { const p = store.profile(); return (p.seenQ || (p.seenQ = {})); }
function pickFrom(list, avoid = new Set()) {
  const s = seen(); const fresh = list.filter(q => !s[q.id] && !avoid.has(q.id));
  const pool = fresh.length ? fresh : list.filter(q => !avoid.has(q.id));
  if (!pool.length) return null;
  // least recently seen first
  pool.sort((a, b) => (s[a.id] || 0) - (s[b.id] || 0) || Math.random() - 0.5);
  return pool[0];
}
const isReading = q => q.subj === 'english' && !!q.psg;
/** Deal 10 questions for a zone: 3 Maths, 2 English (1 grammar + 1 reading), 2 Science, 1 HASS, 1 Digital Tech, 1 language.
 * Questions from the zone's own lessons come first; other Earth questions for the same year fill any gaps. */
export function dealZone(p, zone = 'reef') {
  const y = p.year, ids = zoneLessons(zone, y, p.lang), mine = new Set(ids);
  const mathsL = ids.find(id => LESSONS[id].subj === 'maths');
  const out = []; const used = new Set();
  const world = ZONES[zone].world, worldOf = q => { const L = LESSONS[q.lesson]; return L && L.zone ? ZONES[L.zone]?.world : 'earth'; };
  // this zone's own lessons first, then other zones on the same world, then anything for the year
  const take = test => { const all = POOL.filter(q => !used.has(q.id) && test(q)); const own = all.filter(q => mine.has(q.lesson)); const same = all.filter(q => worldOf(q) === world);
    const q = pickFrom(own.length ? own : same.length ? same : all, used); if (q) { used.add(q.id); out.push(q); } };
  const k0 = Math.floor(Math.random() * 3); for (let i = 0; i < 3; i++) out.push(genFor(mathsL, k0 + i));
  const yr = q => q.year === y;
  take(q => yr(q) && q.subj === 'english' && !isReading(q));
  take(q => yr(q) && isReading(q));
  take(q => yr(q) && q.subj === 'science'); take(q => yr(q) && q.subj === 'science');
  take(q => yr(q) && q.subj === 'hass');
  take(q => yr(q) && q.subj === 'digital');
  take(q => q.subj === 'language' && q.lang === p.lang);
  // spaced review: up to 2 questions missed a few days ago come back, swapped in for the same subject
  dueReviews(p).slice(0, 2).forEach(rq => { const i = out.findIndex(q => q.subj === rq.subj && !q.review); out[i >= 0 ? i : out.length - 1] = rq; });
  return shuffle(out);
}
/** Questions due for spaced review for this explorer's year level and language. */
export function dueReviews(p) {
  return (p.review || []).filter(r => r.due <= Date.now() && (r.q.subj === 'language' ? r.q.lang === p.lang : r.q.year === p.year)).map(r => ({ ...r.q, review: true }));
}
export function similar(q) {
  if (q.gen) return genFor(q.lesson);
  const p = store.profile();
  const alt = POOL.filter(x => x.lesson === q.lesson && x.id !== q.id && (x.year === q.year) && (!x.lang || x.lang === p.lang));
  return pickFrom(alt) || q;
}

/* ---------------- Question card ---------------- */
/**
 * Render a question into `host`. opts: {practice, onDone({firstTry}), zoneLabel}
 */
export function renderQuestion(host, q, opts = {}) {
  const p = store.profile();
  const order = shuffle([0, 1, 2, 3]); const correct = order.indexOf(0);
  const S = SUBJ[q.subj]; let miss = 0, done = false;
  const tagTxt = q.subj === 'language' ? LANGS[q.lang] || 'Language' : S.name;
  const yearTxt = q.year ? ` · Year ${q.year}` : '';
  const L = LESSONS[q.lesson];
  const canSpeak = !q.noSpeak;
  const speakLang = 'en-AU';
  host.innerHTML = `<div class="qwrap"><div class="qcard" role="dialog" aria-label="Question">
    <div class="qtop"><div style="flex:1">
      <span class="qtag" style="background:${S.colour}">${q.review ? '🔁 Review · ' : ''}${esc(tagTxt)}${yearTxt}${L ? ' · ' + esc(L.title) : ''}${opts.practice ? ' · Practice' : ''}</span>
      ${q.psg ? `<div class="psg">${esc(q.psg)}</div>` : ''}
      <div class="qq">${esc(plain(q.q))}</div>${q.vis ? `<div class="qvis">${q.vis}</div>` : ''}</div>
      <div><button class="spk" data-act="speak" ${canSpeak ? '' : 'disabled'} aria-label="${canSpeak ? 'Read aloud' : 'Read it yourself'}">${canSpeak ? '🔊' : '🔇'}</button>${canSpeak ? '' : '<div class="spkcap">Read it yourself</div>'}</div>
    </div>
    <div class="opts">${order.map((oi, i) => `<button data-i="${i}"><span class="k">${'ABCD'[i]}</span><span>${esc(plain(q.o[oi]))}</span></button>`).join('')}</div>
    <div class="fb" role="status"></div>
    <div class="qfoot"></div>
  </div></div>`;
  const card = host.querySelector('.qcard'), fb = card.querySelector('.fb'), foot = card.querySelector('.qfoot');
  const btns = [...card.querySelectorAll('.opts button')];
  const lessonBtn = () => L ? `<button class="btn small violet" data-act="lesson">📘 Show me the lesson</button>` : '';
  foot.innerHTML = opts.practice ? '' : `<span class="spacer" style="flex:1"></span><button class="linkbtn" data-act="report">This looks wrong</button>`;
  card.addEventListener('click', e => {
    const a = e.target.closest('[data-act]');
    if (a) {
      const act = a.dataset.act;
      if (act === 'speak' && canSpeak) speak(`${q.q}. ${order.map((oi, i) => 'ABCD'[i] + ': ' + q.o[oi]).join('. ')}`, speakLang, p?.settings?.voiceRate || 1);
      if (act === 'lesson') openLesson(q.lesson, { fromQuestion: true });
      if (act === 'report') { p.reports.push({ id: q.id || 'generated', q: plain(q.q), at: Date.now() }); store.save(); toast('Thanks! A grown-up can see this in Settings.'); a.remove(); }
      if (act === 'next') { stopSpeaking(); opts.onDone && opts.onDone({ firstTry: miss === 0, misses: miss }); }
      if (act === 'fbspeak') speak(fb.innerText.replace('🔊', ''), 'en-AU');
      return;
    }
    const b = e.target.closest('.opts button'); if (!b || done || b.classList.contains('no')) return;
    const i = +b.dataset.i;
    if (i === correct) {
      done = true; b.classList.add('yes'); sfx.good();
      let coins = 0;
      if (!opts.practice) { coins = miss === 0 ? 10 : 5; store.addCoins(coins); store.record(q, miss === 0); if (q.id) { seen()[q.id] = Date.now(); store.save(); } }
      fb.className = 'fb show good';
      fb.innerHTML = `<b>${miss === 0 ? pick(['Correct!', 'Brilliant!', 'Spot on!', 'You got it!']) : 'That\'s it!'}${coins ? ` +${coins} <span class="coin"></span>` : ''}</b> ${esc(plain(q.why))}`;
      foot.innerHTML = `<button class="btn green" data-act="next">Continue ➜</button>${lessonBtn()}`;
      opts.onCorrect && opts.onCorrect(coins);
    } else {
      miss++; b.classList.add('no'); sfx.bad();
      if (miss === 1) {
        fb.className = 'fb show bad';
        fb.innerHTML = `<b>Not quite. Hint:</b> ${esc(plain(q.hint))} <button class="btn small ghost" data-act="fbspeak" aria-label="Read hint">🔊</button>`;
        foot.innerHTML = `${lessonBtn()}<span style="flex:1"></span>${opts.practice ? '' : '<button class="linkbtn" data-act="report">This looks wrong</button>'}`;
      } else {
        fb.className = 'fb show work';
        fb.innerHTML = `<b>Here's how it works:</b> ${esc(plain(q.why))}<br><b>Now pick the right one.</b> <button class="btn small ghost" data-act="fbspeak" aria-label="Read worked solution">🔊</button>`;
        btns.forEach((bb, k) => { if (k !== correct) bb.classList.add('no'); });
      }
      opts.onWrong && opts.onWrong(miss);
    }
  });
}

/* ---------------- Training Bay lesson player (in the modal layer) ---------------- */
const strip = h => h.replace(/<br\s*\/?>/g, '. ').replace(/<[^>]+>/g, '');
export function openLesson(id, { withTry = false, fromQuestion = false, onDone } = {}) {
  const L = LESSONS[id]; if (!L) return;
  const p = store.profile();
  let step = 0; const steps = L.steps;
  const tries = withTry ? (L.subj === 'maths' ? [genFor(id), genFor(id)] : (L.tryQs || []).map((t, k) => ({ ...t, subj: L.subj, lesson: id, id: null, lang: t.lang || L.lang }))) : [];
  const S = SUBJ[L.subj];
  const finish = () => {
    if (p && !p.lessonsDone[id]) { p.lessonsDone[id] = Date.now(); store.save(); toast(`📘 Added to your Field Guide: ${esc(L.title)}`); }
    modal(null); onDone && onDone();
  };
  const draw = () => {
    const s = steps[step];
    modal(`<div class="lesson"><div class="lh" style="background:${S.colour}"><span style="font-size:28px">📘</span><h2>${esc(L.title)}</h2><button class="btn small ghost" data-a="close">✕ Close</button></div>
      <div class="lb"><div class="vis">${s.vis || ''}</div><div class="txt">${s.t.replace(/\[\[\w\w:([^\]]+)\]\]/g, '<b>$1</b>')}
      ${fromQuestion && step === 0 ? '<p class="muted" style="font-size:16px">This lesson uses a different example, so it teaches the method without giving your answer away.</p>' : ''}</div></div>
      <div class="lf">${SPROCKET.replace('class="bot"', 'class="bot" style="width:46px;height:46px"')}<div class="dots">${steps.map((_, i) => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div>
      <button class="btn small ghost" data-a="speak">🔊 Read</button>
      ${step > 0 ? '<button class="btn small ghost" data-a="back">◀ Back</button>' : ''}
      ${step < steps.length - 1 ? '<button class="btn small" data-a="next">Next ▶</button>' : (tries.length ? '<button class="btn small green" data-a="try">Try it together ▶</button>' : `<button class="btn small green" data-a="done">${fromQuestion ? 'Back to my question' : 'Done ✓'}</button>`)}
      </div></div>`);
    if (!fromQuestion || step > 0) setTimeout(() => {}, 0);
  };
  let tryIdx = 0;
  const drawTry = () => {
    const q = tries[tryIdx];
    const m = modal(`<div id="trybox" style="width:100%;height:100%;position:relative"></div>`);
    const box = m.querySelector('#trybox');
    renderQuestion(box, q, { practice: true, onDone: () => { tryIdx++; if (tryIdx < tries.length) drawTry(); else { modal(`<div class="panel center" style="max-width:520px">${SPROCKET.replace('class="bot"', 'class="bot" style="width:90px;height:90px"')}<h2 style="margin:8px 0">Great practice!</h2><p style="font-size:19px">You're ready. This lesson is now in your Field Guide.</p><button class="btn green" data-a="done">Let's go! ➜</button></div>`); } } });
    const wrap = box.querySelector('.qwrap'); wrap.style.position = 'absolute'; wrap.style.background = 'transparent'; wrap.style.padding = '0';
    const tag = box.querySelector('.qtop'); tag.insertAdjacentHTML('beforebegin', `<div class="row" style="justify-content:flex-start;margin-bottom:6px">${SPROCKET.replace('class="bot"', 'class="bot" style="width:40px;height:40px"')}<span class="muted">Try it together ${tryIdx + 1} of ${tries.length}. No coins at stake, so it's fine to make mistakes!</span></div>`);
  };
  const onClick = e => {
    const a = e.target.closest('[data-a]'); if (!a) return; sfx.tap();
    const act = a.dataset.a;
    if (act === 'next') { step++; draw(); }
    if (act === 'back') { step--; draw(); }
    if (act === 'speak') speak(strip(steps[step].t), 'en-AU', p?.settings?.voiceRate || 1);
    if (act === 'try') drawTry();
    if (act === 'done') { document.getElementById('modal').removeEventListener('click', onClick); finish(); }
    if (act === 'close') { document.getElementById('modal').removeEventListener('click', onClick); modal(null); if (!fromQuestion) onDone && onDone(); }
  };
  document.getElementById('modal').addEventListener('click', onClick);
  draw();
}

/* ---------------- Training Bay menu ---------------- */
export function trainingBay(p, zone, onPlay) {
  if (typeof zone === 'function') { onPlay = zone; zone = 'reef'; }
  const Z = ZONES[zone]; const ids = zoneLessons(zone, p.year, p.lang);
  const draw = () => {
    modal(`<div class="big-panel"><div class="ph">${SPROCKET.replace('class="bot"', 'class="bot" style="width:52px;height:52px"')}<h2>Training Bay · ${Z.emoji} ${esc(Z.name)} · Year ${p.year}</h2><button class="btn small ghost" data-t="close">✕</button></div>
      <div class="pb"><p style="font-size:19px;margin-top:0">Learn first, then play! Each lesson takes 2 to 4 minutes and ends with practice questions. Lessons you finish go into your Field Guide. You can skip lessons you already know.</p>
      <div class="list">${ids.map(id => { const L = LESSONS[id], S = SUBJ[L.subj], done = p.lessonsDone[id];
        return `<div class="li"><span class="pill" style="background:${S.colour}">${L.subj === 'language' ? LANGS[p.lang] : S.name}</span><div class="t"><b>${esc(L.title)}</b><span>${done ? '✓ Done. Replay any time.' : 'New lesson'}</span></div><button class="btn small ${done ? 'ghost' : 'violet'}" data-l="${id}">${done ? 'Replay' : 'Learn ▶'}</button></div>`; }).join('')}</div></div>
      <div class="ph" style="border-top:2px solid var(--soft);border-bottom:0"><span class="muted" style="flex:1">${ids.filter(id => p.lessonsDone[id]).length} of ${ids.length} lessons done</span><button class="btn green" data-t="play">${Z.emoji} ${Z.verb}</button></div></div>`);
  };
  const m = document.getElementById('modal');
  const onClick = e => {
    const l = e.target.closest('[data-l]'), t = e.target.closest('[data-t]');
    if (l) { m.removeEventListener('click', onClick); sfx.tap(); openLesson(l.dataset.l, { withTry: true, onDone: () => { m.addEventListener('click', onClick); draw(); } }); }
    if (t && t.dataset.t === 'play') { m.removeEventListener('click', onClick); modal(null); onPlay(true); }
    if (t && t.dataset.t === 'close') { m.removeEventListener('click', onClick); modal(null); onPlay(false); }
  };
  m.addEventListener('click', onClick);
  draw();
}

/* ---------------- Field Guide ---------------- */
export function fieldGuide(p) {
  let filter = 'all', search = '';
  const m = document.getElementById('modal');
  const listHtml = () => {
    const ids = Object.keys(p.lessonsDone).filter(id => LESSONS[id]);
    const list = ids.filter(id => (filter === 'all' || LESSONS[id].subj === filter) && (!search || (LESSONS[id].title + ' ' + strip(LESSONS[id].steps.map(s => s.t).join(' '))).toLowerCase().includes(search.toLowerCase())));
    if (!ids.length) return '<p style="font-size:19px">Your Field Guide is empty. Every Training Bay lesson you finish is saved here, so you can read it again any time.</p>';
    if (!list.length) return '<p style="font-size:19px">No lessons match. Try another word.</p>';
    return list.map(id => { const L = LESSONS[id]; return `<div class="li" style="background:#fff"><span class="pill" style="background:${SUBJ[L.subj].colour}">${SUBJ[L.subj].name}</span><div class="t"><b>${esc(L.title)}</b><span>${esc(L.ac)}</span></div><button class="btn small" data-l="${id}">Read</button></div>`; }).join('');
  };
  const draw = () => {
    modal(`<div class="big-panel" style="background:#fff6dc"><div class="ph"><span style="font-size:34px">📗</span><h2>${esc(p.name)}'s Field Guide</h2><button class="btn small ghost" data-f="close">✕ Close</button></div>
      <div class="pb"><div class="row" style="justify-content:flex-start;margin-bottom:12px"><input class="name" style="max-width:320px" placeholder="Search the Field Guide" value="${esc(search)}" data-f="search">
      ${['all', ...Object.keys(SUBJ)].map(s => `<button class="btn small ${filter === s ? '' : 'ghost'}" data-s="${s}" style="${filter === s && s !== 'all' ? 'background:' + SUBJ[s].colour : ''}">${s === 'all' ? 'All' : SUBJ[s].name}</button>`).join('')}</div>
      <div class="list">${listHtml()}</div></div></div>`);
    const inp = m.querySelector('[data-f=search]'); inp.oninput = () => { search = inp.value; m.querySelector('.list').innerHTML = listHtml(); };
  };
  const onClick = e => {
    const s = e.target.closest('[data-s]'), l = e.target.closest('[data-l]'), f = e.target.closest('[data-f=close]');
    if (s) { filter = s.dataset.s; draw(); }
    if (l) { m.removeEventListener('click', onClick); openLesson(l.dataset.l, { onDone: () => { m.addEventListener('click', onClick); draw(); } }); }
    if (f) { m.removeEventListener('click', onClick); modal(null); }
  };
  m.addEventListener('click', onClick);
  draw();
}

/** Daily challenge: 5 mixed questions for today. Review questions that are due come first. */
export function dailyDeal(p) {
  const y = p.year, out = dueReviews(p).slice(0, 3); const used = new Set(out.map(q => q.id).filter(Boolean));
  const pickQ = test => { const pool = POOL.filter(q => !used.has(q.id) && test(q)); if (!pool.length) return null; const q = pool[Math.floor(Math.random() * pool.length)]; used.add(q.id); return q; };
  const maths = Object.keys(LESSONS).filter(id => LESSONS[id].subj === 'maths' && LESSONS[id].year === y && LESSONS[id].gens);
  const wants = [() => maths.length ? genFor(maths[Math.floor(Math.random() * maths.length)]) : null,
    () => pickQ(q => q.year === y && q.subj === 'english'), () => pickQ(q => q.year === y && q.subj === 'science'),
    () => pickQ(q => q.year === y && (q.subj === 'hass' || q.subj === 'digital')), () => pickQ(q => q.subj === 'language' && q.lang === p.lang)];
  for (const w of wants) { if (out.length >= 5) break; const q = w(); if (q) out.push(q); }
  return out.slice(0, 5);
}
