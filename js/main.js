// Orbit Academy: game flow and screens.
import { snapshot, STYLE } from './engine.js';
import * as store from './store.js';
import { $, esc, ui, hud, modal, toast, speak, stopSpeaking, sfx, setSound, SPROCKET, say, SUBJ, LANGS, LANG_HELLO, plain } from './ui.js';
import { buildAvatar, defaultLook, randomLook, SPECIES, HAIR, HAIR_COLOURS, OUTFITS, OUTFIT_COLOURS, HATS, EYEWEAR, BACKS, EYE_COLOURS } from './avatar.js';
import { spaceScene } from './scenes/space.js';
import { creatorScene } from './scenes/creator.js';
import { hubScene } from './scenes/hub.js';
import { reefScene } from './scenes/reef.js';
import { trailScene } from './scenes/trail.js';
import { freePlayScene, FREE } from './scenes/freeplay.js';
import { ZONES, WORLD_ZONES } from './content/index.js';
import { flightScene, routeKm } from './scenes/flight.js';
import { dealZone, dailyDeal, similar, renderQuestion, trainingBay, fieldGuide, openLesson, LESSONS } from './quiz.js';
import { skySVG, moon as moonNow, moonPhase, planets, distanceKm } from './sky.js';
import { PAINTS, TRAILS, RARE_PAINTS } from './models.js';
import { ORDER, WORLDS } from './worlddata.js';

const VERSION = 'Build 7 Uranus and Neptune (7 Dec)';
const fmt = n => n.toLocaleString('en-AU');
const P = () => store.profile();
const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
const standalone = () => navigator.standalone || matchMedia('(display-mode: standalone)').matches;
const btnSprocket = (s = 64) => SPROCKET.replace('class="bot"', `class="bot" style="width:${s}px;height:${s}px"`);
document.addEventListener('click', e => { if (e.target.closest('button')) sfx.tap(); }, true);

/* ================= Title ================= */
function title() {
  hud(); modal(null); spaceScene();
  ui(`<div class="screen" style="pointer-events:none"><div style="pointer-events:auto;text-align:center">
    <div class="title">Orbit Academy</div><div class="sub">Explore the solar system. Learn on every world.</div>
    <div class="row"><button class="btn red" id="play" style="font-size:30px;padding:18px 46px">▶ Play</button></div>
    ${isIOS && !standalone() ? '<div class="row" style="margin-top:18px"><button class="btn small ghost" id="install">📲 Install on this iPad</button></div>' : ''}
    <div style="color:#aeb6dc;margin-top:24px;font-size:14px">${VERSION} · Earth, the Moon, Mars${Object.values(WORLDS).map(w => ', ' + w.name).join('')}</div></div></div>`);
  $('#play').onclick = () => profilesScreen();
  const ins = $('#install'); if (ins) ins.onclick = installHelp;
}
function installHelp() {
  modal(`<div class="panel" style="max-width:560px"><h2>Install Orbit Academy</h2>
    <ol style="font-size:19px;line-height:1.6;padding-left:22px"><li>Tap the <b>Share</b> button in Safari (the square with an arrow pointing up).</li><li>Scroll down and tap <b>Add to Home Screen</b>.</li><li>Tap <b>Add</b>.</li><li>Open Orbit Academy from the Home Screen from now on.</li></ol>
    <p class="muted">Installing makes it work offline and stops Safari from clearing saved progress.</p>
    <div class="row"><button class="btn" id="ok">Got it</button></div></div>`);
  $('#ok').onclick = () => modal(null);
}

/* ================= Profiles ================= */
function profilesScreen() {
  hud(); modal(null); spaceScene();
  const ps = store.profiles();
  ui(`<div class="screen"><div class="title" style="font-size:46px">Who is exploring today?</div><div class="sub">Each explorer has their own progress, saved on this iPad only.</div>
    <div class="cards">${ps.map(p => `<button class="pcard" data-id="${p.id}"><img src="${p.thumb || ''}" alt=""><div class="nm">${esc(p.name)}</div><div class="meta">Year ${p.year} · ${LANGS[p.lang]} · ${fmt(p.coins)} <span class="coin"></span></div></button>`).join('')}
    <button class="pcard add" id="new"><b>+</b><div class="nm">New explorer</div></button></div>
    <div class="row" style="margin-top:18px"><button class="btn small ghost" id="restore">Restore from a backup code</button><button class="btn small ghost" id="back">◀ Back</button></div></div>`);
  ui().querySelectorAll('[data-id]').forEach(b => b.onclick = () => { store.select(b.dataset.id); const p = P(); applySettings(p); p.seenBriefing ? hubScreen() : briefing(); });
  $('#new').onclick = () => creatorScreen(null);
  $('#back').onclick = title;
  $('#restore').onclick = () => {
    modal(`<div class="panel" style="max-width:600px;width:100%"><h2>Restore from a backup code</h2><p>Paste the code from Settings on the old iPad, then type the explorer's name.</p>
      <textarea id="code" class="name" style="height:120px;font-size:14px" placeholder="OA1-…"></textarea><input id="nm" class="name" style="margin-top:10px" placeholder="Name or nickname" maxlength="16">
      <div class="row" style="margin-top:14px"><button class="btn ghost" id="cancel">Cancel</button><button class="btn green" id="go">Restore</button></div></div>`);
    $('#cancel').onclick = () => modal(null);
    $('#go').onclick = () => { try { const nm = $('#nm').value.trim() || 'Explorer'; const p = store.restore($('#code').value, nm); p.thumb = snapshot(buildAvatar(p.look)); store.save(); modal(null); toast('Progress restored! 🎉'); profilesScreen(); } catch (e) { toast('That code didn\'t work. Check it was copied in full.'); } };
  };
}

/* ================= Character creator ================= */
function creatorScreen(existing) {
  hud(); modal(null);
  let look = existing ? { ...existing.look } : defaultLook('human');
  let name = existing ? existing.name : '';
  const stage = creatorScene(look);
  let tab = 'body';
  const sw = (key, list) => `<div class="opt">${list.map(c => `<button class="sw" style="background:${c}" data-k="${key}" data-v="${c}" aria-pressed="${look[key] === c}" aria-label="colour"></button>`).join('')}</div>`;
  const ch = (key, obj) => `<div class="opt">${Object.entries(obj).map(([v, t]) => `<button data-k="${key}" data-v="${v}" aria-pressed="${look[key] === v}">${t}</button>`).join('')}</div>`;
  const draw = () => {
    const sp = SPECIES[look.species];
    const body = {
      body: `<div class="lbl">Explorer</div>${ch('species', Object.fromEntries(Object.entries(SPECIES).map(([k, v]) => [k, v.name])))}
        <div class="lbl">${sp.label}</div>${sw('colour', sp.colours)}
        <div class="lbl">Eyes</div>${sw('eyes', EYE_COLOURS)}
        ${look.species === 'human' ? `<div class="lbl">Hair</div>${ch('hair', Object.fromEntries(HAIR.map(h => [h, h[0].toUpperCase() + h.slice(1)])))}<div class="lbl">Hair colour</div>${sw('hairColour', HAIR_COLOURS)}` : ''}`,
      outfit: `<div class="lbl">Outfit</div>${ch('outfit', OUTFITS)}<div class="lbl">Outfit colour</div>${sw('outfitColour', OUTFIT_COLOURS)}`,
      hats: `<div class="lbl">Hat</div>${ch('hat', HATS)}<div class="lbl">Hat colour</div>${sw('hatColour', OUTFIT_COLOURS)}`,
      extras: `<div class="lbl">Eyewear</div>${ch('eyewear', EYEWEAR)}<div class="lbl">On your back</div>${ch('back', BACKS)}`,
      name: `<div class="lbl">Explorer name</div><input class="name" id="nm" maxlength="16" placeholder="First name or nickname" value="${esc(name)}"><p class="muted" style="font-size:15px">Only a first name or nickname, please. It stays on this iPad.</p>`,
    }[tab];
    ui(`<div class="creator"><div class="tabs">${[['body', '🐾 Body'], ['outfit', '👕 Outfit'], ['hats', '🎩 Hats'], ['extras', '🕶️ Extras'], ['name', '✏️ Name']].map(([k, t]) => `<button data-tab="${k}" aria-pressed="${tab === k}">${t}</button>`).join('')}</div>
      <div class="body">${body}</div>
      <div class="foot"><button class="btn small ghost" id="rand">🎲 Surprise me</button><span style="flex:1"></span><button class="btn small ghost" id="cancel">Cancel</button><button class="btn green" id="done">${existing ? 'Save' : 'Next ▶'}</button></div></div>
      <div style="position:fixed;left:calc(18px + var(--safe-l));top:calc(16px + var(--safe-t));color:#fff" class="f"><span style="font-size:32px">Make your explorer</span><div style="font-family:Nunito;opacity:.85">Drag to spin. More outfits are coming to the Hangar shop.</div></div>`);
    const nm = $('#nm'); if (nm) nm.oninput = () => { name = nm.value; };
    ui().querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; draw(); });
    ui().querySelectorAll('[data-k]').forEach(b => b.onclick = () => {
      const k = b.dataset.k, v = b.dataset.v; look[k] = v;
      if (k === 'species') look.colour = SPECIES[v].colours[1] || SPECIES[v].colours[0];
      stage.setLook(look); draw();
    });
    $('#rand').onclick = () => { look = randomLook(); stage.setLook(look); draw(); };
    $('#cancel').onclick = () => existing ? hubScreen() : profilesScreen();
    $('#done').onclick = () => {
      name = (name || '').trim();
      if (!name) { tab = 'name'; draw(); toast('Type a name for your explorer'); setTimeout(() => $('#nm') && $('#nm').focus(), 50); return; }
      const thumb = snapshot(buildAvatar(look));
      if (existing) { existing.look = look; existing.name = name; existing.thumb = thumb; store.save(); toast('Looking great! ✨'); hubScreen(); }
      else { const p = store.newProfile(name, look); p.thumb = thumb; store.save(); setupScreen(p, true); }
    };
  };
  draw();
}

/* ================= Year level and language ================= */
function setupScreen(p, isNew) {
  hud(); modal(null); spaceScene();
  let year = p.year, lang = p.lang;
  let handler = null;
  const draw = () => { ui(`<div class="screen"><div class="panel" style="max-width:760px;width:100%">
    <h2 style="font-size:30px">Which year are you in, ${esc(p.name)}?</h2>
    <div class="opt" style="margin:14px 0 22px">${[3, 4, 5, 6, 7].map(y => `<button data-y="${y}" aria-pressed="${year === y}" style="font-size:26px;min-width:84px;min-height:70px">Year ${y}</button>`).join('')}</div>
    <h2 style="font-size:26px">Pick a language to learn</h2>
    <div class="opt" style="margin:14px 0 8px">${Object.entries(LANGS).map(([k, v]) => `<button data-l="${k}" aria-pressed="${lang === k}" style="min-width:130px;min-height:70px"><div style="font-size:22px">${LANG_HELLO[k]}</div><div style="font-size:14px;opacity:.8">${v}</div></button>`).join('')}</div>
    <p class="muted">Questions follow the Australian Curriculum (version 9) for the year you pick. A grown-up can change this later in Settings.</p>
    <div class="row" style="justify-content:flex-end"><button class="btn green" id="go">${isNew ? 'Let\'s go! ▶' : 'Save'}</button></div></div></div>`); ui().onclick = handler; };
  handler = (e => {
    const y = e.target.closest('[data-y]'), l = e.target.closest('[data-l]');
    if (y) { year = +y.dataset.y; draw(); } if (l) { lang = l.dataset.l; speak(LANG_HELLO[lang], { fr: 'fr-FR', es: 'es-ES', zh: 'zh-CN', ja: 'ja-JP', de: 'de-DE' }[lang]); draw(); }
    if (e.target.closest('#go')) { p.year = year; p.lang = lang; store.save(); isNew ? briefing() : hubScreen(); }
  });
  draw();
}

/* ================= Mission briefing ================= */
function briefing() {
  const p = P(); hud(); modal(null); spaceScene({ ship: p.ship });
  const lines = [
    `Hi ${esc(p.name)}! I'm Sprocket, your robot guide at Orbit Academy.`,
    'Oh no! The Academy\'s Star Map has been scrambled, so our ship can\'t find its way between worlds.',
    'On every world there are 4 beacons. Light a beacon by learning in its Training Bay and clearing its zone.',
    'When a world\'s beacons are lit, our ship has the power to fly to the next world. Let\'s start right here on Earth!',
  ];
  let i = 0;
  const draw = () => {
    ui(''); const el = say(lines[i], { buttons: `<button class="btn small" id="nx">${i < lines.length - 1 ? 'Next ▶' : 'To Earth! 🌏'}</button><button class="btn small ghost" id="skip">Skip</button>` });
    el.style.left = '50%'; el.style.transform = 'translateX(-50%)'; ui().appendChild(el);
    $('#nx').onclick = () => { i++; if (i < lines.length) draw(); else done(); };
    $('#skip').onclick = done;
  };
  const done = () => { p.seenBriefing = true; store.save(); stopSpeaking(); hubScreen(true); };
  draw();
}

/* ================= HUD ================= */
function topHud(extra = '') {
  const p = P();
  hud(`<div class="hudbar"><div class="chip"><img src="${p.thumb || ''}" alt="">${esc(p.name)} · Yr ${p.year}</div><div class="chip"><span class="coin"></span> <b id="coins">${fmt(p.coins)}</b></div>${extra}<span class="spacer"></span>
    <button class="iconbtn" data-h="guide"><span class="e">📗</span>Field Guide</button><button class="iconbtn" data-h="settings"><span class="e">⚙️</span></button></div>`);
  $('#hud').querySelector('[data-h=guide]').onclick = () => fieldGuide(P());
  $('#hud').querySelector('[data-h=settings]').onclick = settings;
}
function updateCoins() { const c = $('#coins'); if (c) c.textContent = fmt(P().coins); }

/* ================= Earth hub ================= */
let hubStart = null;
function hubScreen(first) {
  const p = P(); modal(null); ui('');
  const world = p.at || 'earth';
  const scene = hubScene(p, {
    world,
    start: hubStart,
    onZone: id => zoneScreen(id),
    onLocked: name => tip(`${name} is coming soon!`),
    onShop: () => shop(),
    onDome: () => dome(),
    onResults: () => results(),
    onLaunch: () => launchPad(),
    onFree: () => freePlay(),
    free: { name: FREE[world].name, emoji: FREE[world].emoji, locked: !freeUnlocked(p, world) },
  });
  hubStart = null; window.__hub = scene;
  topHud(); scene.wave();
  const today = new Date().toDateString(), dailyDone = p.daily && p.daily.date === today;
  $('#hud [data-h=guide]').insertAdjacentHTML('beforebegin', `<button class="iconbtn" data-h="daily"><span class="e">📅</span>Daily${dailyDone ? ' ✅' : ''}</button><button class="iconbtn" data-h="album"><span class="e">📒</span>Album</button>`);
  $('#hud [data-h=daily]').onclick = () => dailyChallenge();
  $('#hud [data-h=album]').onclick = () => album();
  if (WORLDS[first]) tip(WORLDS[first].hubTip, 8000);
  else if (first === 'mars') tip('Welcome to Mars! It is cold, dusty and red. Follow the yellow arrow to your first Mars beacon. You can fly back to the Moon or Earth from the launch pad any time.', 8000);
  else if (first === 'moon') tip('Welcome to Moon Base! Everything is a bit bouncy here. Follow the yellow arrow to your first Moon beacon. You can fly home to Earth from the launch pad any time.', 8000);
  else if (first) tip('Use the joystick to walk. Follow the yellow arrow to your next beacon, then tap the green button to go in. Light all 4 beacons to power up your rocket!', 8000);
}
let tipT;
function tip(text, ms = 6000) {
  const old = document.querySelector('#ui .speech'); if (old) old.remove();
  const el = say(text, { buttons: '<button class="btn small" data-x>OK</button>' }); ui().appendChild(el);
  el.querySelector('[data-x]').onclick = () => el.remove();
  clearTimeout(tipT); tipT = setTimeout(() => el.isConnected && el.remove(), ms);
}

/* ================= Earth zones (Reef Dive, Outback Ranger, Rainforest Zipline, Mission Control) ================= */
const ZONE_UI = {
  reef: { thing: 'clam', icon: '🦪', leave: 'Leave the reef?', keep: 'Keep diving', start: 'Use the joystick to swim. Follow the yellow arrow to the glowing clam. Each pearl holds a question!', wrong: n => `Swim to the glowing clam number ${n} first. Follow the yellow arrow!`, extra: 'A similar question is waiting in a new clam. You\'ve got this!' },
  outback: { thing: 'flag', icon: '🚩', leave: 'Leave the Outback?', keep: 'Keep riding', start: 'Use the joystick to drive your quad bike. Follow the yellow arrow to the glowing ranger flag. Each flag holds a question!', wrong: n => `Ride to flag number ${n} first. Follow the yellow arrow!`, extra: 'A similar question is waiting at a new flag further down the track.' },
  rainforest: { thing: 'platform', icon: '🍃', leave: 'Leave the rainforest?', keep: 'Keep zipping', start: 'Push the joystick or tap anywhere to zip along the cable to the next glowing platform. Each platform holds a question!', wrong: n => `Zip to platform number ${n} first. Push the joystick!`, extra: 'A similar question is waiting on a new platform. Zip on!' },
  crater: { thing: 'crater', icon: '🕳️', leave: 'Leave Crater Hop?', keep: 'Keep hopping', start: 'Push the joystick or tap anywhere to bounce to the next glowing crater. Low gravity means big hops! Each crater holds a question.', wrong: n => `Hop to crater number ${n} first. Push the joystick!`, extra: 'A similar question is waiting in a new crater. Hop on!' },
  apollo: { thing: 'marker', icon: '👣', leave: 'Leave the Apollo Trail?', keep: 'Keep exploring', start: 'Use the joystick to walk. Follow the yellow arrow to the glowing trail marker. Each marker holds a question!', wrong: n => `Walk to marker number ${n} first. Follow the yellow arrow!`, extra: 'A similar question is waiting at a new marker further along the trail.' },
  buggy: { thing: 'gate', icon: '🏁', leave: 'Leave the Rally?', keep: 'Keep driving', start: 'Use the joystick to drive your Moon buggy. Follow the yellow arrow to the glowing rally gate. Each gate holds a question!', wrong: n => `Drive to gate number ${n} first. Follow the yellow arrow!`, extra: 'A similar question is waiting at a new gate further down the track.' },
  farside: { thing: 'dish', icon: '📡', leave: 'Leave the Far Side?', keep: 'Keep going', start: 'Use the joystick to walk. Follow the yellow arrow to the glowing radio dish. Each dish holds a question!', wrong: n => `Go to dish number ${n} first. Follow the yellow arrow!`, extra: 'A similar question is waiting at a new dish.' },
  rover: { thing: 'rock sample', icon: '🪨', leave: 'Leave Rover Drive?', keep: 'Keep driving', start: 'Use the joystick to drive the rover. Follow the yellow arrow to the glowing rock sample. Each sample holds a question!', wrong: n => `Drive to sample number ${n} first. Follow the yellow arrow!`, extra: 'A similar question is waiting at a new rock sample further on.' },
  olympus: { thing: 'ledge', icon: '🌋', leave: 'Leave Olympus Climb?', keep: 'Keep climbing', start: 'Push the joystick or tap anywhere to jump up to the next glowing ledge of the giant volcano. Each ledge holds a question!', wrong: n => `Jump to ledge number ${n} first. Push the joystick!`, extra: 'A similar question is waiting on a new ledge. Climb on!' },
  glide: { thing: 'landing pad', icon: '🚁', leave: 'Leave the Dust Storm Glide?', keep: 'Keep flying', start: 'Push the joystick or tap anywhere to fly your helicopter to the next glowing landing pad. Each pad holds a question!', wrong: n => `Fly to landing pad number ${n} first. Push the joystick!`, extra: 'A similar question is waiting on a new landing pad. Fly on!' },
  icedrill: { thing: 'drill site', icon: '🧊', leave: 'Leave the Ice Drill?', keep: 'Keep drilling', start: 'Use the joystick to walk across the ice cap. Follow the yellow arrow to the glowing drill site. Each drill holds a question!', wrong: n => `Go to drill site number ${n} first. Follow the yellow arrow!`, extra: 'A similar question is waiting at a new drill site.' },
  mission: { thing: 'console', icon: '🖥️', leave: 'Leave Mission Control?', keep: 'Keep going', start: 'Use the joystick to walk. Follow the yellow arrow to the glowing console. Each console holds a question!', wrong: n => `Go to console number ${n} first. Follow the yellow arrow!`, extra: 'A similar question is waiting at a new console.' },
};
// the worlds beyond Mars: the words come from the zone's travel mode
const MODE_UI = {
  walk: z => ({ start: `Use the joystick to walk. Follow the yellow arrow to the glowing ${z.thing}. Each ${z.thing} holds a question!`, wrong: n => `Go to ${z.thing} number ${n} first. Follow the yellow arrow!`, keep: 'Keep exploring' }),
  ride: z => ({ start: `Use the joystick to drive. Follow the yellow arrow to the glowing ${z.thing}. Each ${z.thing} holds a question!`, wrong: n => `Drive to ${z.thing} number ${n} first. Follow the yellow arrow!`, keep: 'Keep driving' }),
  hop: z => ({ start: `Push the joystick or tap anywhere to jump up to the next glowing ${z.thing}. Each ${z.thing} holds a question!`, wrong: n => `Jump to ${z.thing} number ${n} first. Push the joystick!`, keep: 'Keep climbing' }),
  fly: z => ({ start: `Push the joystick or tap anywhere to fly to the next glowing ${z.thing}. Each ${z.thing} holds a question!`, wrong: n => `Fly to ${z.thing} number ${n} first. Push the joystick!`, keep: 'Keep flying' }),
  zip: z => ({ start: `Push the joystick or tap anywhere to zip along the cable to the next glowing ${z.thing}. Each ${z.thing} holds a question!`, wrong: n => `Zip to ${z.thing} number ${n} first. Push the joystick!`, keep: 'Keep zipping' }),
};
for (const WC of Object.values(WORLDS)) for (const z of WC.zones) ZONE_UI[z.id] = { thing: z.thing, icon: z.e, leave: `Leave ${z.name}?`, extra: `A similar question is waiting at a new ${z.thing}. You've got this!`, ...MODE_UI[z.mode](z) };
const HUB_SPOT = { reef: [0, 0, -11], outback: [-10.5, 0, 3.8], rainforest: [11.5, 0, -0.8], mission: [-2.2, 0, 9.8] };
Object.assign(HUB_SPOT, { crater: HUB_SPOT.reef, apollo: HUB_SPOT.outback, buggy: HUB_SPOT.rainforest, farside: HUB_SPOT.mission });   // same layout on Moon Base
Object.assign(HUB_SPOT, { rover: HUB_SPOT.reef, olympus: HUB_SPOT.outback, glide: HUB_SPOT.rainforest, icedrill: HUB_SPOT.mission });   // and on Mars Base
const WORLD_NAME = { earth: 'Earth', moon: 'Moon', mars: 'Mars' };
const BASE_NAME = { earth: 'the Hangar', moon: 'Moon Base', mars: 'Mars Base' };
for (const [w, WC] of Object.entries(WORLDS)) { WORLD_NAME[w] = WC.name; BASE_NAME[w] = WC.base; WC.zones.forEach((z, i) => { HUB_SPOT[z.id] = HUB_SPOT[['reef', 'outback', 'rainforest', 'mission'][i]]; }); }
/** the next world along the route, if it is built yet */
const nextWorld = w => { const n = ORDER[ORDER.indexOf(w) + 1]; return n && (WORLD_ZONES[n] ? n : null); };
const theName = w => w === 'moon' ? 'the Moon' : WORLD_NAME[w];
function zoneScreen(id) {
  const p = P(); ui(''); hud();
  trainingBay(p, id, play => { if (play) startZone(id); else { hubStart = HUB_SPOT[id]; hubScreen(); } });
}
const reefScreen = () => zoneScreen('reef');
const startReef = () => startZone('reef');
function startZone(id) {
  const p = P(); modal(null); ui(''); const Z = ZONES[id], U = ZONE_UI[id];
  const queue = dealZone(p, id); let firstTries = 0, coinsAt = p.coins, answered = 0, extras = 0;
  const total = () => queue.length;
  const onStop = i => {
    const q = queue[i]; const host = document.createElement('div'); ui().appendChild(host);
    renderQuestion(host, q, {
      onCorrect: () => updateCoins(),
      onDone: ({ firstTry }) => {
        host.remove(); answered++; if (firstTry) firstTries++;
        if (!firstTry && extras < 4 && !q.extra) { extras++; queue.push({ ...similar(q), extra: true }); scene.addStop(); tip(U.extra, 3500); }
        scene.stopDone(i); pips();
        if (i + 1 >= queue.length) (id === 'mission' ? launchChecklist(finish) : finish());
      },
    });
  };
  const cb = { count: queue.length, onClam: onStop, onStop, onWrongClam: cur => tip(U.wrong(cur + 1), 3000), onWrongStop: cur => tip(U.wrong(cur + 1), 3000) };
  const scene = id === 'reef' ? reefScene(p, cb) : trailScene(p, id, cb);
  window.__reef = scene; window.__zone = scene;
  const pips = () => { const el = $('#pips'); if (el) el.innerHTML = queue.map((_, k) => `<i class="${k < scene.current ? 'on' : ''}"></i>`).join(''); const c = $('#clamct'); if (c) c.textContent = `${Math.min(scene.current, total())} / ${total()}`; };
  topHud(`<div class="chip">${U.icon} <span id="clamct"></span> <span class="pips" id="pips"></span></div>`);
  $('#hud .hudbar').insertAdjacentHTML('afterbegin', '<button class="iconbtn" id="exit"><span class="e">◀</span>Leave</button>');
  const home = () => { modal(null); hubStart = HUB_SPOT[id]; hubScreen(); };
  $('#exit').onclick = () => { modal(`<div class="panel center" style="max-width:520px"><h2>${U.leave}</h2><p style="font-size:18px">Your coins are kept. Next time you come back, the ${U.thing}s start again.</p><div class="row"><button class="btn ghost" id="stay">${U.keep}</button><button class="btn red" id="leave">Leave</button></div></div>`); $('#stay').onclick = () => modal(null); $('#leave').onclick = home; };
  pips();
  tip(U.start, 5000);
  function finish() {
    const W = Z.world || 'earth'; const key = `y${p.year}:${W}:${id}`; const firstClear = !p.beacons[key];
    p.beacons[key] = true; store.addCoins(50); store.save(); updateCoins(); scene.celebrate(); sfx.fanfare();
    const earned = P().coins - coinsAt;
    const learned = [...new Set(queue.map(q => q.lesson))].map(l => LESSONS[l]?.title).filter(Boolean);
    const lit = worldLit(p, W);
    setTimeout(() => {
      modal(`<div class="panel center" style="max-width:600px;width:100%"><div style="font-size:64px">🌟</div><h2 style="font-size:34px">${Z.name} beacon relit!</h2>
        <p style="font-size:20px">You answered all ${queue.length} questions. <b>${firstTries}</b> were right on the first try.</p>
        <p style="font-size:24px" class="f">+${earned} <span class="coin"></span> Star Coins</p>
        <div class="box" style="text-align:left">${btnSprocket(48)}<b>Today you practised:</b> ${learned.slice(0, 4).map(esc).join(', ')}.</div>
        <p class="f" style="font-size:20px">${lit} of 4 ${WORLD_NAME[W]} beacons lit. ${lit >= 4 ? (W !== 'earth' && W !== 'moon' ? `${BASE_NAME[W]} is fully powered. ${nextWorld(W) ? `You can fly to ${theName(nextWorld(W))} from the 🚀 launch pad!` : 'The next world opens in a coming update!'}` : W === 'moon' ? 'Moon Base is fully powered. You can fly to Mars from the 🚀 launch pad!' : 'The ship is fully powered. Head to the 🚀 launch pad!') : firstClear ? 'Light all 4 to power up the ship.' : ''}</p>
        <div class="row" style="margin-top:10px"><button class="btn green" id="home">Back to ${BASE_NAME[W]} ▶</button></div></div>`);
      $('#home').onclick = () => yearCheck(home);
    }, 1600);
  }
}
const worldLit = (p, w) => WORLD_ZONES[w].filter(z => p.beacons[`y${p.year}:${w}:${z}`]).length;
const earthLit = p => worldLit(p, 'earth');
// Mission Control's final puzzle: put the launch steps in order. The order is common-sense, not real-world procedure.
const LAUNCH_STEPS = ['🧑‍🚀 Put on your space suit', '🚶 Climb aboard the rocket', '🚪 Close and seal the hatch', '🔟 Count down from 10 to 1', '🚀 Lift-off!'];
function launchChecklist(done) {
  let next = 0; const order = [...LAUNCH_STEPS.keys()].sort(() => Math.random() - 0.5);
  const draw = () => {
    modal(`<div class="panel" style="max-width:640px;width:100%"><div class="row" style="justify-content:flex-start">${btnSprocket(56)}<div><h2 style="margin:0">Final check: launch order</h2><p style="margin:4px 0 0;font-size:18px">Tap the steps in the order they should happen, first to last.</p></div></div>
      <div class="list" style="margin-top:14px">${order.map(k => `<button class="btn ${k < next ? 'green' : 'ghost'}" data-k="${k}" style="width:100%;justify-content:flex-start;font-size:21px" ${k < next ? 'disabled' : ''}>${k < next ? `${k + 1}. ` : ''}${LAUNCH_STEPS[k]}</button>`).join('')}</div></div>`);
    document.querySelectorAll('#modal [data-k]').forEach(b => b.onclick = () => {
      const k = +b.dataset.k;
      if (k === next) { next++; sfx.good(); if (next >= LAUNCH_STEPS.length) { sfx.fanfare(); setTimeout(() => { modal(null); done(); }, 600); } else draw(); }
      else { sfx.bad(); b.animate([{ transform: 'translateX(-8px)' }, { transform: 'translateX(8px)' }, { transform: 'none' }], { duration: 260 }); toast('Not yet! What has to happen before that?'); }
    });
  };
  draw();
}

/* ================= Year levels ================= */
// Finishing a year level = every beacon on every world lit for that year. Congratulate, then open the next year.
function yearCheck(then) {
  const p = P(), y = p.year; p.yearsDone = p.yearsDone || {};
  if (p.yearsDone[y] || !Object.keys(WORLD_ZONES).every(w => worldLit(p, w) >= 4)) return then();
  p.yearsDone[y] = true; p.rare = p.rare || {}; p.rare.gold = true; store.addCoins(200);
  const next = y < 7 ? y + 1 : null; if (next) p.year = next; store.save(); sfx.fanfare();
  modal(`<div class="panel center" style="max-width:620px;width:100%"><div style="font-size:70px">🎓</div><h2 style="font-size:34px">Year ${y} complete!</h2>
    <p style="font-size:21px">Congratulations, ${esc(p.name)}! You relit every beacon on every world for Year ${y}.</p>
    <p style="font-size:22px" class="f">+200 <span class="coin"></span> and the rare ✨ Gold ship skin</p>
    <div class="box" style="text-align:left">${btnSprocket(48)} ${next ? `<b>Year ${next} is now open.</b> New, harder questions are waiting on every planet, and you can fly anywhere you have already been. Your free play games stay open.` : '<b>You have finished every year level in Orbit Academy!</b> Keep exploring: every zone still deals fresh questions, and your free play games are always open.'}</div>
    <div class="row" style="margin-top:12px"><button class="btn green" id="yc">Let's go! ▶</button></div></div>`);
  $('#yc').onclick = () => { modal(null); then(); };
}

/* ================= Daily challenge (5 mixed questions a day, with a streak) ================= */
function dailyChallenge() {
  const p = P(); const today = new Date().toDateString(); p.daily = p.daily || { streak: 0 };
  if (p.daily.date === today) return tip(`✅ You've done today's challenge. Your streak is ${p.daily.streak} day${p.daily.streak === 1 ? '' : 's'}. Come back tomorrow!`, 5000);
  const qs = dailyDeal(p); let i = 0, first = 0;
  const next = () => {
    if (i >= qs.length) return dailyDone(first, qs.length);
    const host = document.createElement('div'); ui().appendChild(host);
    renderQuestion(host, qs[i], { onCorrect: () => updateCoins(), onDone: ({ firstTry }) => { host.remove(); if (firstTry) first++; i++; next(); } });
    const tag = host.querySelector('.qtag'); if (tag) tag.insertAdjacentHTML('afterbegin', `📅 Daily ${i + 1} of ${qs.length} · `);
  };
  next();
}
function dailyDone(first, n) {
  const p = P(); const today = new Date(), y = new Date(today - 864e5).toDateString();
  p.daily.streak = p.daily.date === y ? p.daily.streak + 1 : 1; p.daily.date = today.toDateString();
  const bonus = 20 + 5 * Math.min(p.daily.streak - 1, 10); store.addCoins(bonus);
  let extra = ''; if (p.daily.streak >= 7 && !(p.rare && p.rare.galaxy)) { p.rare = p.rare || {}; p.rare.galaxy = true; p.badges.streak7 = true; extra = '<p class="f" style="font-size:20px">✨ 7-day streak! Rare Galaxy ship skin unlocked.</p>'; }
  store.save(); updateCoins(); sfx.fanfare();
  modal(`<div class="panel center" style="max-width:560px;width:100%"><div style="font-size:60px">📅</div><h2>Daily challenge done!</h2>
    <p style="font-size:20px">${first} of ${n} right on the first try.</p><p style="font-size:22px" class="f">🔥 Streak: ${p.daily.streak} day${p.daily.streak === 1 ? '' : 's'} · +${bonus} <span class="coin"></span></p>${extra}
    <p class="muted">The streak bonus grows each day you come back in a row.</p><div class="row"><button class="btn green" id="dd">Back to exploring ▶</button></div></div>`);
  $('#dd').onclick = () => { modal(null); hubScreen(); };
}

/* ================= Album: planet cards, badges and rare ship skins ================= */
const RARE_NAMES = { gold: 'Gold', galaxy: 'Galaxy', redplanet: 'Red Planet', moonglow: 'Moonglow', ocean: 'Ocean' };
const FREE_SKIN = { earth: 'ocean', moon: 'moonglow', mars: 'redplanet' };
const RARE_HOW = { gold: 'Finish a whole year level', galaxy: 'Do the daily challenge 7 days in a row', ocean: 'Finish the Beach Buggy Race on Earth', moonglow: 'Finish the Ring Jump on the Moon', redplanet: 'Finish Target Patrol on Mars' };
for (const [w, WC] of Object.entries(WORLDS)) { const [k, n, col, how] = WC.skin; RARE_NAMES[k] = n; RARE_HOW[k] = how; RARE_PAINTS[k] = col; FREE_SKIN[w] = k; }
const WORLD_CARDS = [
  ['earth', '🌍', 'Earth', 'The third planet from the Sun, and the only place we know of with life. About 71% of its surface is water.'],
  ['moon', '🌕', 'The Moon', 'Earth\'s only natural satellite, about 384,400 km away on average. Its gravity is about one sixth of Earth\'s.'],
  ['mars', '🔴', 'Mars', 'The red planet has two small moons and Olympus Mons, the tallest volcano in the solar system.'],
  ['mercury', '⚫', 'Mercury', 'The smallest planet and the closest to the Sun. A year there lasts only about 88 Earth days.'],
  ['venus', '🟡', 'Venus', 'The hottest planet, wrapped in thick clouds. It spins the opposite way to most planets.'],
  ['jupiter', '🟠', 'Jupiter', 'The biggest planet. Its Great Red Spot is a giant storm wider than Earth.'],
  ['saturn', '🪐', 'Saturn', 'Famous for its huge, bright rings made of chunks of ice and rock.'],
  ['uranus', '🔵', 'Uranus', 'An ice giant that spins on its side, like a ball rolling around the Sun.'],
  ['neptune', '🔷', 'Neptune', 'The furthest planet from the Sun, with the fastest winds in the solar system.'],
  ['pluto', '🤍', 'Pluto', 'A dwarf planet with a big heart-shaped plain of ice.'],
];
const BADGES = [['earthDome', '🔭', 'Earth Explorer', 'Visit the Discovery Dome on Earth'], ['moonVisit', '🌕', 'Moonwalker', 'Fly to the Moon'], ['moonDome', '🔭', 'Moon Explorer', 'Visit the Discovery Dome on the Moon'],
  ['marsVisit', '🔴', 'Mars Pioneer', 'Fly to Mars'], ['marsDome', '🔭', 'Mars Explorer', 'Visit the Discovery Dome on Mars'], ['streak7', '🔥', 'On a Roll', 'Do the daily challenge 7 days in a row']];
for (const [w, WC] of Object.entries(WORLDS)) BADGES.splice(BADGES.length - 1, 0, [w + 'Visit', WC.emoji, `${WC.name} Pioneer`, `Fly to ${WC.name}`], [w + 'Dome', '🔭', `${WC.name} Explorer`, `Visit the Discovery Dome on ${WC.name}`]);
function album() {
  const p = P(); p.rare = p.rare || {}; const done = p.yearsDone || {};
  const cards = WORLD_CARDS.map(([w, e, n, fact]) => { const has = WORLD_ZONES[w] && freeUnlocked(p, w); const real = !!WORLD_ZONES[w];
    return `<div class="box" style="text-align:center;${has ? '' : 'opacity:.55'}"><div style="font-size:46px">${has ? e : '❔'}</div><b>${has ? n : real ? n : '???'}</b><p style="font-size:15px;margin:6px 0 0">${has ? esc(fact) : real ? 'Light all 4 beacons here to win this card.' : 'Coming in a future update.'}</p></div>`; }).join('');
  const badges = [...BADGES.map(([k, e, n, how]) => [!!p.badges[k], e, n, how]), ...[3, 4, 5, 6, 7].map(y => [!!done[y], '🎓', `Year ${y} graduate`, `Finish Year ${y}`])]
    .map(([has, e, n, how]) => `<div class="li" style="${has ? '' : 'opacity:.5'}"><span style="font-size:30px">${has ? e : '🔒'}</span><div class="t"><b>${esc(n)}</b><span>${esc(how)}</span></div></div>`).join('');
  const skins = Object.keys(RARE_PAINTS).map(k => { const has = p.rare[k], using = p.ship.paint === k;
    return `<div class="li" style="${has ? '' : 'opacity:.55'}"><span class="sw" style="background:${RARE_PAINTS[k]};flex:none"></span><div class="t"><b>✨ ${RARE_NAMES[k]}</b><span>${esc(RARE_HOW[k])}</span></div>${has ? `<button class="btn small ${using ? 'green' : 'ghost'}" data-skin="${k}">${using ? 'In use' : 'Use'}</button>` : '<span class="pill">🔒</span>'}</div>`; }).join('');
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">📒</span><h2>Album</h2><button class="btn small ghost" id="x">✕</button></div><div class="pb">
    <h3 class="f" style="font-size:22px;margin-top:0">Planet cards</h3><div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(170px,1fr));gap:10px">${cards}</div>
    <h3 class="f" style="font-size:22px">Rare ship skins</h3><div class="list">${skins}</div>
    <h3 class="f" style="font-size:22px">Badges</h3><div class="list">${badges}</div></div></div>`);
  $('#x').onclick = () => modal(null);
  $('#modal').querySelectorAll('[data-skin]').forEach(b => b.onclick = () => { p.ship.paint = b.dataset.skin; store.save(); sfx.coin(); album(); });
}

/* ================= Play-time reminder: a gentle notice every hour of play ================= */
let playMs = 0, playHours = 0;
setInterval(() => {
  if (document.visibilityState !== 'visible' || !P()) return;
  playMs += 60000; const h = Math.floor(playMs / 36e5); if (h <= playHours) return; playHours = h;
  const old = document.getElementById('playnote'); if (old) old.remove();
  const el = document.createElement('div'); el.id = 'playnote';
  el.style.cssText = 'position:fixed;left:50%;top:calc(80px + var(--safe-t));transform:translateX(-50%);z-index:60;background:#fff;border-radius:22px;padding:16px 20px;box-shadow:0 8px 30px #0005;font-family:Fredoka;font-size:20px;max-width:560px;text-align:center';
  el.innerHTML = `⏰ You've been exploring for ${h} hour${h > 1 ? 's' : ''}. Time for a stretch, a drink of water and a rest for your eyes!<div style="margin-top:10px"><button class="btn green small">OK</button></div>`;
  document.body.appendChild(el); el.querySelector('button').onclick = () => el.remove(); sfx.tap();
}, 60000);

/* ================= Free play (no questions, just fun) ================= */
// A world's free play game unlocks once all 4 of its beacons are lit (in any year level), then stays open for good.
function freeUnlocked(p, w) { return [3, 4, 5, 6, 7].some(y => WORLD_ZONES[w].every(z => p.beacons[`y${y}:${w}:${z}`])); }
const mmss = s => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, '0')}`;
function freePlay() {
  const p = P(); const world = p.at || 'earth'; const F = FREE[world];
  if (!freeUnlocked(p, world)) { tip(`🔒 ${F.name} unlocks when all 4 ${WORLD_NAME[world]} beacons are lit. You have ${worldLit(p, world)} of 4 so far. Keep going!`, 6000); return; }
  modal(null); ui('');
  const unit = F.mode === 'targets' ? 'drones' : F.mode === 'collect' ? 'coins' : F.mode === 'rings' ? 'rings' : 'gates';
  const scene = freePlayScene(p, world, {
    onGoal: (n, tot) => { store.addCoins(1); store.save(); updateCoins(); const c = $('#starct'); if (c) c.textContent = `${n} / ${tot}`; },
    onFinish: ({ time }) => {
      p.freeBest = p.freeBest || {}; p.freeDone = p.freeDone || {};
      const first = !p.freeDone[world], best = p.freeBest[world], newBest = best == null || time < best;
      const coins = (first ? 30 : 10) + (newBest && best != null ? 10 : 0);
      const skin = FREE_SKIN[world]; p.rare = p.rare || {}; const newSkin = skin && !p.rare[skin]; if (skin) p.rare[skin] = true; if (newSkin) setTimeout(() => toast(`✨ Rare ship skin unlocked: ${RARE_NAMES[skin]}! See your Album.`), 2500);
      p.freeDone[world] = true; if (newBest) p.freeBest[world] = time; store.addCoins(coins); store.save(); updateCoins();
      setTimeout(() => {
        modal(`<div class="panel center" style="max-width:560px;width:100%"><div style="font-size:60px">🏆</div><h2 style="font-size:32px">${esc(F.name)} complete!</h2>
          <p style="font-size:22px" class="f">Your time: ${mmss(time)}${newBest && best != null ? ' · 🎉 New best!' : best != null ? ` · Best: ${mmss(best)}` : ''}</p>
          <p style="font-size:22px" class="f">+${coins} <span class="coin"></span> Star Coins</p>
          <p style="font-size:18px">Play again to beat your best time. Every new best earns 10 more coins.</p>
          <div class="row"><button class="btn ghost" id="again">Play again</button><button class="btn green" id="home">Back to ${BASE_NAME[world]} ▶</button></div></div>`);
        $('#again').onclick = () => freePlay();
        $('#home').onclick = () => { modal(null); hubStart = [9.5, 0, 8.5]; hubScreen(); };
      }, 900);
    },
  });
  window.__free = scene;
  topHud(`<div class="chip">${F.emoji} <span id="starct">0 / ${scene.total}</span> ${unit}</div><div class="chip">⏱️ <span id="fclock">0:00.0</span></div>`);
  const ck = setInterval(() => { const c = $('#fclock'); if (!c || window.__free !== scene) return clearInterval(ck); c.textContent = mmss(scene.time); }, 200);
  $('#hud .hudbar').insertAdjacentHTML('afterbegin', '<button class="iconbtn" id="exit"><span class="e">◀</span>Leave</button>');
  $('#exit').onclick = () => { hubStart = [9.5, 0, 8.5]; hubScreen(); };
  const how = F.mode === 'targets' ? 'Steer with the joystick, tap Lift to climb, and tap FIRE to tag a drone. Fly level with a drone to hit it.' : F.mode === 'rings' ? 'Drive at a ring and tap Jump just before it to sail through. Low gravity means big, floaty jumps!' : F.mode === 'race' ? 'Drive with the joystick. Follow the yellow arrow through each gate. The clock starts when you move.' : 'Drive with the joystick and tap Jump to reach the coins up high. Follow the yellow arrow to the nearest coin. The clock starts when you move.';
  tip(`${F.name}! ${F.goal} ${how}`, 7000);
}

/* ================= Launch pad, flight and the Moon ================= */
function launchPad() {
  const p = P();
  if (p.at && p.at !== 'earth') return worldPad();
  const lit = earthLit(p), ready = lit >= 4 || freeUnlocked(p, 'earth');   // once a world is finished in any year, you can always fly on
  const m = moonNow(); const ph = moonPhase();
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">🚀</span><h2>Launch pad</h2><button class="btn small ghost" id="x">✕</button></div>
    <div class="pb"><div class="grid2"><div>${skySVG(new Date(), 460, 460)}</div><div>
      <h3 class="f" style="font-size:22px">Today's sky</h3>
      <p style="font-size:18px">This map shows where the planets really are today, ${new Date().toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric' })}. Your flight will head in the Moon's real direction.</p>
      <div class="box"><b>The Moon today:</b> ${fmt(Math.round(m.km))} km away. It is a ${ph.name.toLowerCase()} (${Math.round(ph.lit * 100)}% lit).</div>
      <div class="box" style="margin-top:10px">${ready ? '✅ <b>All 4 beacons lit. Ship powered up!</b><br>Destination: the Moon.' : `🔒 <b>Not enough power yet: ${lit} of 4 Earth beacons lit.</b><br>Still to light: ${WORLD_ZONES.earth.filter(z => !p.beacons[`y${p.year}:earth:${z}`]).map(z => `${ZONES[z].emoji} ${ZONES[z].name}`).join(', ')}.`}</div>
      <div class="row" style="margin-top:16px">${ready ? '<button class="btn red" id="hold" style="font-size:24px;min-width:240px;touch-action:none;user-select:none;-webkit-user-select:none">Hold to launch</button>' : ''}</div>
      ${padList(p, 'earth', w => w !== 'moon' && p.badges[w + 'Visit'], 'Other worlds you have visited')}
    </div></div></div></div>`);
  $('#x').onclick = () => modal(null); padHooks('earth');
  const h = $('#hold'); if (!h) return;
  let timer = null, n = 3;
  const start = e => { e.preventDefault(); try { h.setPointerCapture(e.pointerId); } catch (_) {} n = 3; h.textContent = `${n}…`; sfx.tap(); timer = setInterval(() => { n--; if (n > 0) { h.textContent = `${n}…`; sfx.tap(); } else { clearInterval(timer); h.textContent = 'Lift-off! 🚀'; sfx.whoosh(); setTimeout(() => { modal(null); flight(); }, 500); } }, 700); };
  const stop = () => { if (n > 0) { clearInterval(timer); h.textContent = 'Hold to launch'; } };
  h.addEventListener('pointerdown', start); h.addEventListener('pointerup', stop); h.addEventListener('pointercancel', stop);
}
// Where you can fly from here: home and anywhere you have been, plus the next world once this one's beacons are lit.
function destinations(p, here) {
  return ORDER.filter(w => w !== here).map(w => {
    const prev = ORDER[ORDER.indexOf(w) - 1], built = !!WORLD_ZONES[w];
    const visited = w === 'earth' || (w === 'moon' ? p.badges.moonVisit : p.badges[w + 'Visit']);
    const prevDone = prev && WORLD_ZONES[prev] && (worldLit(p, prev) >= 4 || freeUnlocked(p, prev));
    return { w, built, open: built && (visited || prevDone), prev };
  });
}
const WEMOJI = w => ({ earth: '🌏', moon: '🌕', mars: '🔴' }[w] || WORLDS[w]?.emoji || '🪐');
function padList(p, here, filter = () => true, title = 'Where to?') {
  const ds = destinations(p, here).filter(d => filter(d.w));
  if (!ds.length) return '';
  return `<h3 class="f" style="font-size:20px;margin:14px 0 6px">${title}</h3><div class="list">${ds.map(d => {
    const km = d.built ? routeKm(here, d.w) : 0, dist = km > 2e6 ? `${fmt(Math.round(km / 1e6))} million km away today` : `${fmt(Math.round(km))} km away today`;
    return `<div class="li" style="${d.open ? '' : 'opacity:.6'}"><span style="font-size:30px">${d.open ? WEMOJI(d.w) : d.built ? '🔒' : '❔'}</span><div class="t"><b>${d.built || d.open ? esc(theName(d.w)) : esc(theName(d.w) || d.w[0].toUpperCase() + d.w.slice(1))}</b><span>${d.open ? dist : d.built ? `Light all 4 ${esc(theName(d.prev))} beacons to power up for ${esc(theName(d.w))}.` : 'Coming in a future update.'}</span></div>${d.open ? `<button class="btn small red" data-fly="${d.w}" style="min-width:170px;touch-action:none;user-select:none;-webkit-user-select:none">Hold to fly</button>` : ''}</div>`;
  }).join('')}</div>`;
}
function padHooks(here) { $('#modal').querySelectorAll('[data-fly]').forEach(b => holdToLaunch(b, 'Hold to fly', () => flight(b.dataset.fly, here))); }
// Launch pad on any world except Earth: fly home or anywhere you have been; the next world opens once this world's beacons are lit.
function worldPad() {
  const p = P(); const here = p.at;
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">🚀</span><h2>${esc(BASE_NAME[here])} launch pad</h2><button class="btn small ghost" id="x">✕</button></div>
    <div class="pb"><div class="grid2"><div>${skySVG(new Date(), 460, 460)}</div><div>
      <p style="font-size:18px;margin-top:0">${worldLit(p, here)} of 4 ${esc(WORLD_NAME[here])} beacons lit. Your beacons stay lit when you fly away.</p>
      ${padList(p, here)}
    </div></div></div></div>`);
  $('#x').onclick = () => modal(null); padHooks(here);
}
const moonPad = worldPad, marsPad = worldPad;
function holdToLaunch(h, label, go) {
  let timer = null, n = 3;
  const start = e => { e.preventDefault(); try { h.setPointerCapture(e.pointerId); } catch (_) {} n = 3; h.textContent = `${n}…`; sfx.tap(); timer = setInterval(() => { n--; if (n > 0) { h.textContent = `${n}…`; sfx.tap(); } else { clearInterval(timer); h.textContent = 'Lift-off! 🚀'; sfx.whoosh(); setTimeout(() => { modal(null); go(); }, 500); } }, 700); };
  const stop = () => { if (n > 0) { clearInterval(timer); h.textContent = label; } };
  h.addEventListener('pointerdown', start); h.addEventListener('pointerup', stop); h.addEventListener('pointercancel', stop);
}
const SUN_FACTS = [
  { at: 0.12, t: 'The Sun is a star. It is the closest star to Earth.' },
  { at: 0.3, t: 'Sunlight takes about 8 minutes and 20 seconds to reach Earth.' },
  { at: 0.5, t: 'About 109 Earths would fit side by side across the Sun.' },
  { at: 0.68, t: 'Never look straight at the Sun, even with sunglasses. It can damage your eyes.' },
  { at: 0.84, t: 'Moonlight is really sunlight bouncing off the Moon.' },
];
// Facts scroll right to left along a see-through strip at the top, one after another.
const tickQ = []; let tickBusy = false;
function tickerSay(html) { tickQ.push(html); if (!tickBusy) tickNext(); }
function tickNext() {
  const t = document.getElementById('ticker'); if (!t || !tickQ.length) { tickBusy = false; if (t) t.classList.remove('on'); return; }
  tickBusy = true; t.classList.add('on');
  const sp = document.createElement('span'); sp.innerHTML = tickQ.shift(); t.innerHTML = ''; t.appendChild(sp);
  const W = t.clientWidth, w = sp.offsetWidth, dist = W + w, ms = dist / 140 * 1000;
  const a = sp.animate([{ transform: `translateX(${W}px)` }, { transform: `translateX(${-w}px)` }], { duration: ms, easing: 'linear' });
  a.onfinish = () => { sp.remove(); tickNext(); };
}
const HOME_FACTS = [
  { at: 0.15, t: 'Earth looks about 4 times wider from the Moon than the Moon looks from Earth.' },
  { at: 0.4, t: 'From the Moon, Earth goes through phases too, just like the Moon does from Earth.' },
  { at: 0.65, t: 'Apollo astronauts took about 3 days to travel between Earth and the Moon.' },
  { at: 0.85, t: 'Earth\'s air protects us from small space rocks. Most burn up as shooting stars.' },
];
const MARS_FACTS = [
  { at: 0.12, t: 'Real spacecraft usually take between about 6 and 9 months to fly from Earth to Mars. Yours is a lot faster!' },
  { at: 0.35, t: 'Earth and Mars come closest to each other about every 26 months, so space agencies launch Mars missions about every two years.' },
  { at: 0.6, t: 'Radio messages take between about 3 and 22 minutes to travel between Earth and Mars, depending on where the planets are.' },
  { at: 0.82, t: 'Mars looks red because iron in its dust has rusted.' },
];
const FROM_MARS_FACTS = [
  { at: 0.15, t: 'From Mars, Earth looks like a bright star in the morning or evening sky.' },
  { at: 0.45, t: 'Earth is the only planet we know of with liquid water oceans on its surface.' },
  { at: 0.75, t: 'Mars is about half as wide as Earth, so Earth would look bigger and brighter than Mars does from here.' },
];
function flight(to = 'moon', from) {
  const p = P(); ui(''); hud(); const home = to === 'earth'; from = from || (to === 'moon' ? 'earth' : p.at || 'moon');
  const DEST = { earth: 'Earth', moon: 'the Moon', mars: 'Mars' }, LABEL = { earth: 'Home to Earth', moon: 'To the Moon', mars: 'To Mars' };
  for (const [w, WC] of Object.entries(WORLDS)) { DEST[w] = WC.name; LABEL[w] = `To ${WC.name}`; }
  const WT = WORLDS[to], WF = WORLDS[from];
  const scene = flightScene(p, {
    to, from,
    facts: WT ? WT.flightTo : to === 'mars' ? MARS_FACTS : from === 'mars' ? FROM_MARS_FACTS : home ? HOME_FACTS : SUN_FACTS,
    onCoin: c => { const el = $('#fcoins'); if (el) el.textContent = c; },
    onProgress: (prog, km) => { const b = $('#bar'), k = $('#km'); if (b) b.style.width = (prog * 100).toFixed(1) + '%'; if (k) k.textContent = fmt(km); },
    onFact: f => tickerSay(WT ? `${WT.emoji} ${esc(f.t)}` : to === 'mars' || from === 'mars' ? `🔴 ${esc(f.t)}` : home ? `🌏 ${esc(f.t)}` : `☀️ ${esc(f.t)} <span class="muted">(The Sun is ${scene.sunDirFromRoute()}.)</span>`),
    onArrive: coins => { store.addCoins(coins); store.save(); WT ? arriveWorld(to, coins) : to === 'mars' ? arriveMars(coins) : home ? arriveHome(coins) : arrive(coins); },
  });
  window.__flight = scene;
  hud(`<div class="ticker" id="ticker"></div><div class="hudbar"><div class="chip">🚀 ${LABEL[to]}</div><div class="chip">☄️ <span id="fcoins">0</span> <span class="coin"></span></div><span class="spacer"></span></div>
    <div class="progress">Real distance to ${DEST[to]}: <b id="km">${fmt(Math.round(scene.moonKm))}</b> km<div class="tr"><i id="bar" style="width:0"></i></div></div>
    <div class="stick" id="stick"><i></i></div><button class="fire" id="fire">FIRE</button>`);
  const st = $('#stick'), knob = st.querySelector('i'); let sid = null;
  const move = e => { const r = st.getBoundingClientRect(); let x = (e.clientX - r.left - r.width / 2) / (r.width / 2), y = (e.clientY - r.top - r.height / 2) / (r.height / 2); const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } knob.style.transform = `translate(${x * 45}px,${y * 45}px)`; scene.setJoy(x, y); };
  st.addEventListener('pointerdown', e => { sid = e.pointerId; st.setPointerCapture(sid); move(e); });
  st.addEventListener('pointermove', e => { if (e.pointerId === sid) move(e); });
  const end = () => { sid = null; knob.style.transform = ''; scene.setJoy(0, 0); };
  st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
  let fi = null; const f = $('#fire');
  [st, f].forEach(el => el.addEventListener('touchstart', e => e.preventDefault(), { passive: false }));   // no zoom or text selection while steering and firing
  f.addEventListener('pointerdown', e => { e.preventDefault(); scene.fire(); fi = setInterval(() => scene.fire(), 120); });
  ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev => f.addEventListener(ev, () => clearInterval(fi)));
  // keyboard for testing on a computer
  const keys = {}; const kd = e => { keys[e.key] = e.type === 'keydown'; scene.setJoy((keys.ArrowRight ? 1 : 0) - (keys.ArrowLeft ? 1 : 0), (keys.ArrowDown ? 1 : 0) - (keys.ArrowUp ? 1 : 0)); if (e.key === ' ' && e.type === 'keydown') scene.fire(); };
  addEventListener('keydown', kd); addEventListener('keyup', kd);
  document.body.classList.add('hud-tick');
  flight.cleanup = () => { document.body.classList.remove('hud-tick'); tickQ.length = 0; removeEventListener('keydown', kd); removeEventListener('keyup', kd); clearInterval(fi); };
  tickerSay('🕹️ Steer with the stick. Tap FIRE to blast asteroids for Star Coins. Bumping one is harmless!');
}
const MOON_FACTS = [
  'The Moon is about 384,400 km from Earth on average. Its distance changes a little every day, because its orbit is not a perfect circle.',
  'The Moon makes no light of its own. It shines because it reflects sunlight.',
  'The same side of the Moon always faces Earth.',
  'On the Moon you weigh about one sixth of what you weigh on Earth, so you could jump much higher!',
  'In July 1969, Apollo 11 astronauts Neil Armstrong and Buzz Aldrin became the first people to walk on the Moon. Dishes in Australia helped send the TV pictures around the world.',
];
function arrive(coins) {
  flight.cleanup && flight.cleanup();
  const p = P(); const firstVisit = !p.badges.moonVisit; p.badges.moonVisit = true; p.at = 'moon'; store.save();
  hud(); ui('');
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:34px">🌕</span><h2>You reached the Moon!</h2></div><div class="pb">
    <p style="font-size:20px">You blasted <b>${coins}</b> asteroids and earned <b>${coins}</b> <span class="coin"></span>. Here's what Sprocket's scanners found:</p>
    <div class="list">${MOON_FACTS.map(f => `<div class="fact"><button class="spk" data-say="${esc(f)}">🔊</button><div>${esc(f)}</div></div>`).join('')}</div>
    <div class="box" style="margin-top:14px">${btnSprocket(48)} Moon Base has 4 zones to explore: Crater Hop, Apollo Trail, Moon Buggy Rally and the Far Side Telescope. Light all 4 Moon beacons!</div>
    <div class="row" style="margin-top:14px"><button class="btn green" id="home">🌕 Explore Moon Base</button></div></div></div>`);
  $('#modal').querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  $('#home').onclick = () => { modal(null); hubStart = [8, 0, -2]; hubScreen(firstVisit ? 'moon' : false); };
}
const MARS_INFO = [
  'Mars is the fourth planet from the Sun. It is about half as wide as Earth.',
  'Olympus Mons on Mars is the tallest volcano in the solar system. It is about two and a half times as tall as Mount Everest.',
  'A day on Mars (called a sol) is about 24 hours and 40 minutes. A Mars year is about 687 Earth days.',
  'Gravity on Mars is a bit more than one third of Earth\'s, so you could jump about two and a half times as high.',
  'Mars has two small, lumpy moons: Phobos and Deimos.',
  'Valles Marineris is a giant canyon on Mars about 4,000 km long, roughly as long as Australia is wide.',
];
function arriveMars(coins) {
  flight.cleanup && flight.cleanup();
  const p = P(); const firstVisit = !p.badges.marsVisit; p.badges.marsVisit = true; p.at = 'mars'; store.save();
  hud(); ui('');
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:34px">🔴</span><h2>You reached Mars!</h2></div><div class="pb">
    <p style="font-size:20px">You blasted <b>${coins}</b> asteroids and earned <b>${coins}</b> <span class="coin"></span>. Here's what Sprocket's scanners found:</p>
    <div class="list">${MARS_INFO.map(f => `<div class="fact"><button class="spk" data-say="${esc(f)}">🔊</button><div>${esc(f)}</div></div>`).join('')}</div>
    <div class="box" style="margin-top:14px">${btnSprocket(48)} Mars Base has 4 zones: Rover Drive, Olympus Climb, Dust Storm Glide and the Polar Ice Drill. There's also a Canyon Flyer helicopter for free play!</div>
    <div class="row" style="margin-top:14px"><button class="btn green" id="home">🔴 Explore Mars Base</button></div></div></div>`);
  $('#modal').querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  $('#home').onclick = () => { modal(null); hubStart = [8, 0, -2]; hubScreen(firstVisit ? 'mars' : false); };
}
function arriveWorld(w, coins) {
  flight.cleanup && flight.cleanup();
  const WC = WORLDS[w]; const p = P(); const firstVisit = !p.badges[w + 'Visit']; p.badges[w + 'Visit'] = true; p.at = w; store.save();
  hud(); ui('');
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:34px">${WC.emoji}</span><h2>You reached ${esc(WC.name)}!</h2></div><div class="pb">
    <p style="font-size:20px">You blasted <b>${coins}</b> asteroids and earned <b>${coins}</b> <span class="coin"></span>. Here's what Sprocket's scanners found:</p>
    <div class="list">${WC.info.map(f => `<div class="fact"><button class="spk" data-say="${esc(f)}">🔊</button><div>${esc(f)}</div></div>`).join('')}</div>
    <div class="box" style="margin-top:14px">${btnSprocket(48)} ${esc(WC.base)} has 4 zones: ${WC.zones.map(z => `${z.e} ${esc(z.name)}`).join(', ')}. Light all 4 beacons to unlock the ${esc(WC.free.name)}!</div>
    <div class="row" style="margin-top:14px"><button class="btn green" id="home">${WC.emoji} Explore ${esc(WC.base)}</button></div></div></div>`);
  $('#modal').querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
  $('#home').onclick = () => { modal(null); hubStart = [8, 0, -2]; hubScreen(firstVisit ? w : false); };
}
function worldDome(w) {
  const WC = WORLDS[w]; const p = P(); p.badges[w + 'Dome'] = true; store.save();
  const card = ([e, t]) => `<div class="fact"><button class="spk" data-say="${esc(t)}">🔊</button><div><span style="font-size:26px">${e}</span> ${esc(t)}</div></div>`;
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">🔭</span><h2>Discovery Dome: ${esc(WC.name)}</h2><button class="btn small ghost" id="x">✕</button></div><div class="pb">
    <div class="list">${[...WC.info.map(t => [WC.emoji, t]), ...WC.dome].map(card).join('')}</div><h3 class="f" style="margin:16px 0 8px;font-size:22px">What people believed</h3><div class="list">${WC.beliefs.map(card).join('')}</div>
    <p class="muted">🏅 You earned the ${esc(WC.name)} Explorer badge for visiting the Discovery Dome.</p></div></div>`);
  $('#x').onclick = () => modal(null);
  $('#modal').querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
}
function arriveHome(coins) {
  flight.cleanup && flight.cleanup();
  const p = P(); p.at = 'earth'; store.save();
  hud(); ui(''); hubStart = [8, 0, -2]; hubScreen();
  toast(`Welcome home! 🌏 You blasted ${coins} asteroids.`);
}

/* ================= Discovery Dome ================= */
function dome() {
  const p = P(); if (p.at === 'moon') return moonDome();
  if (p.at === 'mars') return marsDome();
  if (WORLDS[p.at]) return worldDome(p.at);
  p.badges.earthDome = true; store.save();
  const facts = [
    ['🌍', 'Earth is the only place we know of with life. About 71% of its surface is covered by water.'],
    ['☀️', 'Sunlight takes about 8 minutes and 20 seconds to travel from the Sun to Earth.'],
    ['📐', 'Around 240 BC, a Greek scholar called Eratosthenes worked out roughly how big Earth is, using shadows and geometry.'],
    ['🔄', 'Earth spins once a day, which gives us day and night. It travels around the Sun once a year.'],
    ['🌀', 'Earth is tilted. That tilt is why we have seasons.'],
  ];
  const beliefs = [
    ['🌐', 'Long ago, many people believed Earth sat still at the centre of the universe, with the Sun and planets going around it.'],
    ['🪶', 'Aboriginal Australians see the "Emu in the Sky": dark dust shapes in the Milky Way. Its position through the year is linked with when emus lay their eggs.'],
  ];
  const card = ([e, t]) => `<div class="fact"><button class="spk" data-say="${esc(t)}">🔊</button><div><span style="font-size:26px">${e}</span> ${esc(t)}</div></div>`;
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">🔭</span><h2>Discovery Dome: Earth</h2><button class="btn small ghost" id="x">✕</button></div><div class="pb">
    <div class="list">${facts.map(card).join('')}</div><h3 class="f" style="margin:16px 0 8px;font-size:22px">What people believed</h3><div class="list">${beliefs.map(card).join('')}</div>
    <h3 class="f" style="margin:16px 0 8px;font-size:22px">Nearby</h3><div class="list">${card(['🌙', 'The Moon is Earth\'s only natural satellite. You can fly there from the launch pad!'])}${card(['🛰️', 'The International Space Station orbits about 400 km above Earth and goes around roughly every 90 minutes.'])}</div>
    <p class="muted">🏅 You earned the Earth Explorer badge for visiting the Discovery Dome.</p></div></div>`);
  $('#x').onclick = () => modal(null);
  $('#modal').querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
}

function moonDome() {
  const p = P(); p.badges.moonDome = true; store.save(); const ph = moonPhase();
  const card = ([e, t]) => `<div class="fact"><button class="spk" data-say="${esc(t)}">🔊</button><div><span style="font-size:26px">${e}</span> ${esc(t)}</div></div>`;
  const facts = MOON_FACTS.map(t => ['🌕', t]);
  const beliefs = [
    ['🐇', 'In China, Japan and Korea, many people tell stories of a rabbit living on the Moon. Look at the dark patches on a full moon and see if you can spot it.'],
    ['🌍', 'Ancient Greek thinkers noticed that Earth\'s shadow on the Moon during a lunar eclipse is always curved. That was a clue that Earth is round.'],
    ['🔭', 'In 1609 and 1610, Galileo looked at the Moon through a telescope and saw mountains and craters. Before that, many people thought it was perfectly smooth.'],
  ];
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">🔭</span><h2>Discovery Dome: the Moon</h2><button class="btn small ghost" id="x">✕</button></div><div class="pb">
    <div class="box">🌓 <b>Tonight from Earth:</b> the Moon is a ${ph.name.toLowerCase()} (${Math.round(ph.lit * 100)}% lit).</div>
    <div class="list" style="margin-top:12px">${facts.map(card).join('')}</div><h3 class="f" style="margin:16px 0 8px;font-size:22px">What people believed</h3><div class="list">${beliefs.map(card).join('')}</div>
    <p class="muted">🏅 You earned the Moon Explorer badge for visiting the Discovery Dome.</p></div></div>`);
  $('#x').onclick = () => modal(null);
  $('#modal').querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
}

function marsDome() {
  const p = P(); p.badges.marsDome = true; store.save();
  const card = ([e, t]) => `<div class="fact"><button class="spk" data-say="${esc(t)}">🔊</button><div><span style="font-size:26px">${e}</span> ${esc(t)}</div></div>`;
  const facts = [...MARS_INFO.map(t => ['🔴', t]),
    ['🚙', 'Robot rovers have explored Mars, including Sojourner (1997), Spirit and Opportunity (2004), Curiosity (2012) and Perseverance (2021).'],
    ['🚁', 'In April 2021 a small helicopter called Ingenuity made the first powered flight on another planet, on Mars.'],
    ['🌅', 'Sunsets on Mars look bluish, because fine dust in the air scatters the light.']];
  const beliefs = [
    ['⚔️', 'The ancient Romans named the planet after Mars, their god of war, because of its blood-red colour.'],
    ['〰️', 'In 1877, astronomer Giovanni Schiaparelli drew lines on Mars and called them "canali" (channels). Some people translated it as "canals" and believed Martians had built them. Better telescopes and spacecraft showed there are no canals.'],
  ];
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">🔭</span><h2>Discovery Dome: Mars</h2><button class="btn small ghost" id="x">✕</button></div><div class="pb">
    <div class="list">${facts.map(card).join('')}</div><h3 class="f" style="margin:16px 0 8px;font-size:22px">What people believed</h3><div class="list">${beliefs.map(card).join('')}</div>
    <p class="muted">🏅 You earned the Mars Explorer badge for visiting the Discovery Dome.</p></div></div>`);
  $('#x').onclick = () => modal(null);
  $('#modal').querySelectorAll('[data-say]').forEach(b => b.onclick = () => speak(b.dataset.say));
}

/* ================= Results board ================= */
function results() {
  const p = P();
  const rows = Object.keys(SUBJ).map(k => { const s = p.stats[k] || { seen: 0, first: 0 }; return { k, name: k === 'language' ? LANGS[p.lang] : SUBJ[k].name, seen: s.seen, first: s.first, pct: s.seen ? Math.round(s.first / s.seen * 100) : null }; });
  const ls = Object.entries(p.lessonStats).map(([id, s]) => ({ id, title: LESSONS[id]?.title || id, ...s, pct: s.first / s.seen }));
  const strengths = ls.filter(l => l.seen >= 2 && l.pct >= 0.8).sort((a, b) => b.pct - a.pct).slice(0, 4);
  const focus = ls.filter(l => l.seen >= 2 && l.pct < 0.6).sort((a, b) => a.pct - b.pct).slice(0, 4);
  const recs = [];
  focus.forEach(f => recs.push(`Reread "${f.title}" in the Field Guide, then play its zone again.`));
  const unlit = w => WORLD_ZONES[w].filter(z => !p.beacons[`y${p.year}:${w}:${z}`]);
  if (unlit('earth').length) recs.push(`Light the ${unlit('earth').map(z => ZONES[z].name).join(', ')} beacon${unlit('earth').length > 1 ? 's' : ''} on Earth to power up the ship.`);
  else if (!p.badges.moonVisit) recs.push('Fly to the Moon from the launch pad.');
  else if (unlit('moon').length) recs.push(`Light the ${unlit('moon').map(z => ZONES[z].name).join(', ')} beacon${unlit('moon').length > 1 ? 's' : ''} on the Moon.`);
  else if (!p.badges.marsVisit) recs.push('Fly to Mars from the Moon Base launch pad.');
  else if (unlit('mars').length) recs.push(`Light the ${unlit('mars').map(z => ZONES[z].name).join(', ')} beacon${unlit('mars').length > 1 ? 's' : ''} on Mars.`);
  else for (const w of ORDER.slice(3)) { if (!WORLD_ZONES[w]) break;
    if (!p.badges[w + 'Visit']) { recs.push(`Fly to ${WORLD_NAME[w]} from the ${BASE_NAME[ORDER[ORDER.indexOf(w) - 1]]} launch pad.`); break; }
    if (unlit(w).length) { recs.push(`Light the ${unlit(w).map(z => ZONES[z].name).join(', ')} beacon${unlit(w).length > 1 ? 's' : ''} on ${WORLD_NAME[w]}.`); break; } }
  if (!recs.length) recs.push('Keep exploring! Every zone deals new questions each time.');
  const total = rows.reduce((a, r) => a + r.seen, 0);
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">📊</span><h2>${esc(p.name)} · Year ${p.year}</h2><button class="btn small ghost" id="x">✕</button></div><div class="pb">
    ${total ? '' : '<p style="font-size:19px">No answers yet. Play a zone and your results will appear here.</p>'}
    <h3 class="f" style="font-size:20px">First-try accuracy by subject</h3>
    ${rows.map(r => `<div class="bar"><span>${esc(r.name)}</span><i><i style="width:${r.pct ?? 0}%;background:${SUBJ[r.k].colour}"></i></i><b>${r.pct == null ? '–' : r.pct + '%'}</b></div>`).join('')}
    <p class="muted" style="font-size:14px">${rows.filter(r => r.seen).map(r => `${r.name}: ${r.first} of ${r.seen}`).join(' · ')}</p>
    <div class="grid2" style="margin-top:12px"><div class="box"><h3>💪 Strengths</h3>${strengths.length ? `<ul>${strengths.map(s => `<li>${esc(s.title)}: ${s.first} of ${s.seen} first try</li>`).join('')}</ul>` : '<p class="muted">Answer a few more questions to see strengths.</p>'}</div>
    <div class="box"><h3>🎯 Focus areas</h3>${focus.length ? `<ul>${focus.map(s => `<li>${esc(s.title)}: ${s.first} of ${s.seen} first try</li>`).join('')}</ul>` : '<p class="muted">Nothing to worry about yet!</p>'}</div></div>
    <div class="box" style="margin-top:12px"><h3>🧭 Recommendations</h3><ul>${recs.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
    <p class="muted" style="font-size:14px">Beacons: ${Object.keys(p.beacons).length} · Lessons in Field Guide: ${Object.keys(p.lessonsDone).length} · Star Coins: ${fmt(p.coins)}</p></div></div>`);
  $('#x').onclick = () => modal(null);
}

/* ================= Hangar shop ================= */
const SHOP = [
  ...Object.keys(PAINTS).filter(k => k !== 'red').map(k => ({ id: 'paint-' + k, name: `${k[0].toUpperCase() + k.slice(1)} paint`, kind: 'Paint', price: 60, colour: PAINTS[k], apply: s => { s.paint = k; } })),
  ...Object.keys(TRAILS).filter(k => k !== 'cyan').map(k => ({ id: 'trail-' + k, name: `${k[0].toUpperCase() + k.slice(1)} engine glow`, kind: 'Trail', price: 50, colour: TRAILS[k], apply: s => { s.trail = k; } })),
  { id: 'boosters', name: 'Side boosters', kind: 'Looks', price: 120, colour: '#9aa3c7', apply: s => { s.boosters = true; } },
  { id: 'laser2', name: 'Twin lasers (fire faster)', kind: 'Upgrade', price: 150, colour: '#7dfcff', apply: s => { s.laser = 2; } },
  { id: 'shield', name: 'Bubble shield (asteroids bounce off)', kind: 'Upgrade', price: 200, colour: '#5ef0ff', apply: s => { s.shield = true; } },
];
function shop() {
  const p = P();
  const draw = () => modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">🛠️</span><h2>Hangar shop</h2><div class="chip" style="background:#161a33"><span class="coin"></span> ${fmt(p.coins)}</div><button class="btn small ghost" id="x">✕</button></div><div class="pb">
    <p style="font-size:18px;margin-top:0">Spend Star Coins on your ship. Paint and glow change how it looks. Upgrades change how it flies.</p>
    <div class="list">${SHOP.map(it => { const own = p.owned[it.id]; const using = (it.id.startsWith('paint-') && p.ship.paint === it.id.slice(6)) || (it.id.startsWith('trail-') && p.ship.trail === it.id.slice(6));
      return `<div class="li"><span class="sw" style="background:${it.colour};flex:none"></span><div class="t"><b>${esc(it.name)}</b><span>${it.kind}</span></div>${own ? (it.kind === 'Paint' || it.kind === 'Trail' ? `<button class="btn small ${using ? 'green' : 'ghost'}" data-use="${it.id}">${using ? 'In use' : 'Use'}</button>` : '<span class="pill" style="background:#18a35d">Owned</span>') : `<button class="btn small yellow" data-buy="${it.id}" ${p.coins < it.price ? 'disabled' : ''}><span class="coin"></span> ${it.price}</button>`}</div>`; }).join('')}
      <div class="li"><span class="sw" style="background:#ff5a36;flex:none"></span><div class="t"><b>Rocket red (starter paint)</b><span>Paint</span></div><button class="btn small ${p.ship.paint === 'red' ? 'green' : 'ghost'}" data-use="paint-red">${p.ship.paint === 'red' ? 'In use' : 'Use'}</button></div>
      <div class="li"><span class="sw" style="background:#5ef0ff;flex:none"></span><div class="t"><b>Cyan engine glow (starter)</b><span>Trail</span></div><button class="btn small ${p.ship.trail === 'cyan' ? 'green' : 'ghost'}" data-use="trail-cyan">${p.ship.trail === 'cyan' ? 'In use' : 'Use'}</button></div>
    </div><p class="muted">Your explorer's outfits can be changed any time in ⚙️ Settings → Change my explorer.</p></div></div>`);
  draw();
  const m = $('#modal');
  const onClick = e => {
    if (e.target.closest('#x')) { m.removeEventListener('click', onClick); modal(null); hubScreen(); return; }
    const b = e.target.closest('[data-buy]'), u = e.target.closest('[data-use]');
    if (b) { const it = SHOP.find(i => i.id === b.dataset.buy); if (p.coins >= it.price) { p.coins -= it.price; p.owned[it.id] = true; it.apply(p.ship); store.save(); sfx.coin(); toast(`🎉 ${esc(it.name)}!`); draw(); } }
    if (u) { const id = u.dataset.use; if (id.startsWith('paint-')) p.ship.paint = id.slice(6); else p.ship.trail = id.slice(6); store.save(); draw(); }
  };
  m.addEventListener('click', onClick);
}

/* ================= Settings ================= */
function applySettings(p) { setSound(p.settings.sound !== false); }
function settings() {
  const p = P();
  modal(`<div class="big-panel"><div class="ph"><span style="font-size:32px">⚙️</span><h2>Settings</h2><button class="btn small ghost" id="x">✕</button></div><div class="pb">
    <div class="list">
      <div class="li"><div class="t"><b>Change my explorer</b><span>Species, colours, outfits and name</span></div><button class="btn small" id="edit">Open</button></div>
      <div class="li"><div class="t"><b>Year level and language</b><span>Year ${p.year} · ${LANGS[p.lang]}</span></div><button class="btn small" id="year">Change</button></div>
      <div class="li"><div class="t"><b>Art style</b><span>${STYLE === 'classic' ? 'Classic: smooth and shiny' : 'Cosy: flat cartoon colours'}</span></div><button class="btn small ghost" id="art">Use ${STYLE === 'classic' ? 'Cosy' : 'Classic'}</button></div>
      <div class="li"><div class="t"><b>Sound effects</b><span>${p.settings.sound !== false ? 'On' : 'Off'}</span></div><button class="btn small ghost" id="snd">${p.settings.sound !== false ? 'Turn off' : 'Turn on'}</button></div>
      <div class="li"><div class="t"><b>Read-aloud speed</b><span>${p.settings.voiceRate < 1 ? 'Slower' : 'Normal'}</span></div><button class="btn small ghost" id="rate">${p.settings.voiceRate < 1 ? 'Normal' : 'Slower'}</button><button class="btn small ghost" id="test">🔊 Test</button></div>
      <div class="li"><div class="t"><b>Switch explorer</b><span>Go back to the profile cards</span></div><button class="btn small" id="sw">Switch</button></div>
      <div class="li"><div class="t"><b>Backup code</b><span>Copies progress to a new iPad. It contains no name.</span></div><button class="btn small ghost" id="bk">Show code</button></div>
      <div class="li"><div class="t"><b>"This looks wrong" reports</b><span>${p.reports.length} reported question${p.reports.length === 1 ? '' : 's'}</span></div><button class="btn small ghost" id="rep">View</button></div>
      <div class="li"><div class="t"><b>Delete this explorer</b><span>Removes ${esc(p.name)}'s progress from this iPad</span></div><button class="btn small red" id="del">Delete</button></div>
    </div><p class="muted" style="font-size:14px">${VERSION}. Tip for grown-ups: in iPad Settings → Accessibility → Spoken Content → Voices, download an enhanced English (Australia) voice and the voice for ${LANGS[p.lang]} for better read-aloud.</p></div></div>`);
  $('#x').onclick = () => modal(null);
  $('#edit').onclick = () => creatorScreen(p);
  $('#art').onclick = () => { localStorage.setItem('oa-style', STYLE === 'classic' ? 'cosy' : 'classic'); location.reload(); };
  $('#year').onclick = () => setupScreen(p, false);
  $('#snd').onclick = () => { p.settings.sound = p.settings.sound === false; store.save(); applySettings(p); settings(); };
  $('#rate').onclick = () => { p.settings.voiceRate = p.settings.voiceRate < 1 ? 1 : 0.8; store.save(); settings(); };
  $('#test').onclick = () => speak('G\'day! This is how questions will sound.', 'en-AU', p.settings.voiceRate);
  $('#sw').onclick = () => profilesScreen();
  $('#bk').onclick = () => { const code = store.backupCode(); modal(`<div class="panel" style="max-width:640px;width:100%"><h2>Backup code</h2><p>Copy this code and paste it into "Restore from a backup code" on the new iPad.</p><textarea class="name" style="height:160px;font-size:12px" readonly>${esc(code)}</textarea><div class="row" style="margin-top:12px"><button class="btn" id="cp">Copy</button><button class="btn ghost" id="bx">Done</button></div></div>`); $('#cp').onclick = () => { navigator.clipboard?.writeText(code).then(() => toast('Copied!'), () => toast('Press and hold the code to copy it')); }; $('#bx').onclick = settings; };
  $('#rep').onclick = () => { modal(`<div class="panel" style="max-width:700px;width:100%;max-height:100%;overflow:auto"><h2>Reported questions</h2>${p.reports.length ? `<ol>${p.reports.map(r => `<li style="margin:6px 0">${esc(r.q)} <span class="muted">(${esc(r.id)}, ${new Date(r.at).toLocaleDateString('en-AU')})</span></li>`).join('')}</ol>` : '<p>No reports yet.</p>'}<div class="row"><button class="btn ghost" id="bx">Back</button>${p.reports.length ? '<button class="btn small ghost" id="clr">Clear list</button>' : ''}</div></div>`); $('#bx').onclick = settings; const c = $('#clr'); if (c) c.onclick = () => { p.reports = []; store.save(); settings(); }; };
  $('#del').onclick = () => { modal(`<div class="panel center" style="max-width:520px"><h2>Delete ${esc(p.name)}?</h2><p style="font-size:18px">All of ${esc(p.name)}'s progress, coins and lessons on this iPad will be removed. This can't be undone unless you saved a backup code.</p><div class="row"><button class="btn ghost" id="no">Keep</button><button class="btn red" id="yes">Delete</button></div></div>`); $('#no').onclick = settings; $('#yes').onclick = () => { store.removeProfile(p.id); modal(null); profilesScreen(); }; };
}

/* ================= Boot ================= */
function boot() {
  const b = $('#boot'); b.style.opacity = '0'; setTimeout(() => b.remove(), 500);
  if (P()) applySettings(P());
  title();
}
// Updates: always check for a new version when the game opens or comes back to the front.
// When one has downloaded, restart straight away if nobody is mid-game, otherwise offer a big "Update now" button.
if ('serviceWorker' in navigator && location.protocol === 'https:') {
  const hadController = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).then(reg => {
    reg.update().catch(() => {});
    document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') reg.update().catch(() => {}); });
  }).catch(() => {});
  let reloading = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!hadController || reloading) return;
    const idle = !!document.querySelector('.title, .profiles') && !document.querySelector('#modal.show, .qwrap');
    if (idle) { reloading = true; location.reload(); return; }
    if (document.getElementById('updbtn')) return;
    const b = document.createElement('button'); b.id = 'updbtn'; b.className = 'btn green'; b.textContent = '✨ New version ready. Tap to update';
    b.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(16px + env(safe-area-inset-bottom,0px));z-index:40';
    b.onclick = () => { reloading = true; location.reload(); }; document.body.appendChild(b);
  });
}
window.__flight = null; window.__oa = { arriveWorld, worldDome, worldPad, destinations, album, dailyChallenge, yearCheck, store, title, hubScreen, freePlay, arrive, arriveHome, arriveMars, moonDome, marsDome, moonPad, marsPad, startReef, reefScreen, zoneScreen, startZone, launchChecklist, dome, shop, settings, flight, results, launchPad, profilesScreen, creatorScreen };
document.fonts?.ready.then(boot, boot) ?? boot();
