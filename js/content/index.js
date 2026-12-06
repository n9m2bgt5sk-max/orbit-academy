// Gathers every content file into one place. Import order matters: maths2 adds to MATHS_LESSONS before we copy them in.
import { MATHS_LESSONS } from './maths.js';
import './maths2.js';
import { POOL, LESSONS, REEF } from './reef.js';
import './earth2.js';
import './maths3.js';
import './maths4.js';
import './maths5.js';
import './maths6.js';
import './moon.js';
import './mars.js';
import './venus.js';
import './mercury.js';
import './maths7.js';
import './maths8.js';
import './jupiter.js';
import './saturn.js';
import './maths9.js';
import './maths10.js';
import './uranus.js';
import './neptune.js';
import './maths11.js';
import './pluto.js';
import { WORLDS } from '../worlddata.js';
import './grow3.js';
import './grow4.js';
import './grow5.js';
import './grow6.js';
import './grow7.js';
for (const [id, L] of Object.entries(MATHS_LESSONS)) if (!LESSONS[id]) LESSONS[id] = L;

// Earth's four zones. Each zone deals 10: 3 Maths, 2 English, 2 Science, 1 HASS, 1 Digital Tech, 1 language.
export const ZONES = {
  reef: { id: 'reef', world: 'earth', name: 'Reef Dive', emoji: '🤿', verb: 'Start diving', where: 'clam' },
  outback: { id: 'outback', world: 'earth', name: 'Outback Ranger', emoji: '🏜️', verb: 'Start the ranger run', where: 'checkpoint' },
  rainforest: { id: 'rainforest', world: 'earth', name: 'Rainforest Zipline', emoji: '🌿', verb: 'Start zipping', where: 'platform' },
  mission: { id: 'mission', world: 'earth', name: 'Mission Control', emoji: '🛰️', verb: 'Start the mission', where: 'console' },
  crater: { id: 'crater', world: 'moon', name: 'Crater Hop', emoji: '🕳️', verb: 'Start hopping', where: 'crater' },
  apollo: { id: 'apollo', world: 'moon', name: 'Apollo Trail', emoji: '👣', verb: 'Follow the trail', where: 'marker' },
  buggy: { id: 'buggy', world: 'moon', name: 'Moon Buggy Rally', emoji: '🏁', verb: 'Start the rally', where: 'checkpoint' },
  farside: { id: 'farside', world: 'moon', name: 'Far Side Telescope', emoji: '📡', verb: 'Start listening', where: 'dish' },
  rover: { id: 'rover', world: 'mars', name: 'Rover Drive', emoji: '🚙', verb: 'Start driving', where: 'rock sample' },
  olympus: { id: 'olympus', world: 'mars', name: 'Olympus Climb', emoji: '🌋', verb: 'Start climbing', where: 'ledge' },
  glide: { id: 'glide', world: 'mars', name: 'Dust Storm Glide', emoji: '🚁', verb: 'Start flying', where: 'landing pad' },
  icedrill: { id: 'icedrill', world: 'mars', name: 'Polar Ice Drill', emoji: '🧊', verb: 'Start drilling', where: 'drill site' },
};
export const WORLD_ZONES = { earth: ['reef', 'outback', 'rainforest', 'mission'], moon: ['crater', 'apollo', 'buggy', 'farside'], mars: ['rover', 'olympus', 'glide', 'icedrill'] };
// the worlds beyond Mars describe their own zones
for (const [w, WC] of Object.entries(WORLDS)) { WORLD_ZONES[w] = WC.zones.map(z => z.id); for (const z of WC.zones) ZONES[z.id] = { id: z.id, world: w, name: z.name, emoji: z.e, verb: z.verb, where: z.where }; }
const zoneOf = L => L.zone || (L.subj === 'language' ? null : 'reef');
/** Lessons the Training Bay offers for a zone, for one year level and language. */
export function zoneLessons(zone, year, lang) {
  if (zone === 'reef') return REEF.lessonsFor(year, lang);
  const ids = Object.keys(LESSONS).filter(id => { const L = LESSONS[id]; if (L.zone !== zone) return false; return L.subj === 'language' ? L.lang === lang : L.year === year; });
  const order = ['maths', 'english', 'science', 'hass', 'digital', 'language'];
  return ids.sort((a, b) => order.indexOf(LESSONS[a].subj) - order.indexOf(LESSONS[b].subj));
}
export function lessonZone(id) { const L = LESSONS[id]; return L ? zoneOf(L) : null; }
export { POOL, LESSONS };
