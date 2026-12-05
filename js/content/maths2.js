// Maths for Outback Ranger (position), Rainforest Zipline (multiplication and division) and Mission Control (time and rates).
// All answers are calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { gridMap, plane, clock, groups, big, table, numberLine } from './vis.js';

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const MINUS = '−', sg = n => (n < 0 ? MINUS + -n : String(n)), pt = (x, y) => `(${sg(x)}, ${sg(y)})`;
function uniq(correct, cands, n = 3) { const out = []; for (const c of cands) { if (out.length >= n) break; if (c == null || c === correct || out.includes(c)) continue; out.push(c); } return [correct, ...out]; }
const LETTERS = 'ABCDEFGH';
const LANDMARKS = [['🌳', 'gum tree'], ['🏠', 'station hut'], ['💧', 'waterhole'], ['🦘', 'kangaroo'], ['⛺', 'tent'], ['🚙', 'ranger\'s car'], ['🪨', 'big rock'], ['🌵', 'cactus']];
function placeLandmarks(cols, rows, k) {
  const cells = shuffle(Array.from({ length: cols * rows }, (_, i) => ({ c: i % cols, r: Math.floor(i / cols) }))).slice(0, k);
  return shuffle(LANDMARKS).slice(0, k).map(([e, name], i) => ({ ...cells[i], e, name }));
}
const ref = it => LETTERS[it.c] + (it.r + 1);
// time helpers (minutes since midnight)
const t12 = mins => { mins = ((mins % 1440) + 1440) % 1440; const h = Math.floor(mins / 60), m = mins % 60; return `${h % 12 || 12}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
const t24 = mins => { mins = ((mins % 1440) + 1440) % 1440; return `${String(Math.floor(mins / 60)).padStart(2, '0')}:${String(mins % 60).padStart(2, '0')}`; };
const dur = mins => { const h = Math.floor(mins / 60), m = mins % 60; return h && m ? `${h} h ${m} min` : h ? `${h} h` : `${m} min`; };

Object.assign(MATHS_LESSONS, {
  /* ---------- Outback Ranger: position ---------- */
  'm3-grid': { subj: 'maths', year: 3, title: 'Grid references on a map', ac: 'AC v9 Year 3 Mathematics: Space (grid maps and locating positions)', zone: 'outback',
    steps: [
      { t: 'Maps often have a <b>grid</b>. Letters go across the top, and numbers go down the side.', vis: gridMap(4, 4, []) },
      { t: 'A <b>grid reference</b> names one square: the <b>letter first</b>, then the number. Go across to the letter, then down to the number.', vis: gridMap(4, 4, [{ c: 2, r: 1, e: '💧' }]) },
      { t: 'The waterhole is in column <b>C</b>, row <b>2</b>. Its grid reference is <b>C2</b>.', vis: gridMap(4, 4, [{ c: 2, r: 1, e: '💧' }]) },
      { t: 'Tip: "Along the corridor, then up (or down) the stairs." Letter first, then number.', vis: big('🚪 ➡️ then 🪜') },
    ], gens: ['grid3a', 'grid3b'] },
  'm4-compass': { subj: 'maths', year: 4, title: 'Moving on a grid with compass directions', ac: 'AC v9 Year 4 Mathematics: Space (directions and grid maps)', zone: 'outback',
    steps: [
      { t: 'A compass has 4 main points: <b>north</b> (up on most maps), <b>south</b>, <b>east</b> and <b>west</b>. "Never Eat Soggy Weet-Bix" helps you remember them clockwise.', vis: big('⬆️ N<br>⬅️ W &nbsp; E ➡️<br>⬇️ S') },
      { t: 'Between them are <b>north-east</b>, <b>south-east</b>, <b>south-west</b> and <b>north-west</b>.', vis: big('↖️ ⬆️ ↗️<br>⬅️ 🧭 ➡️<br>↙️ ⬇️ ↘️') },
      { t: 'To follow directions on a grid, move <b>one step at a time</b>. From the tent at B3, go 2 squares east: B3 → C3 → D3.', vis: gridMap(5, 4, [{ c: 1, r: 2, e: '⛺' }, { c: 3, r: 2, e: '🏠' }]) },
      { t: 'Then 1 square north (up): D3 → D2. Count every square, and check the compass arrow on the map.', vis: gridMap(5, 4, [{ c: 1, r: 2, e: '⛺' }, { c: 3, r: 1, e: '🏠' }]) },
    ], gens: ['comp4a', 'comp4b'] },
  'm5-coords': { subj: 'maths', year: 5, title: 'Coordinates in the first quadrant', ac: 'AC v9 Year 5 Mathematics: Space (Cartesian coordinates, first quadrant)', zone: 'outback',
    steps: [
      { t: 'A <b>Cartesian plane</b> has two number lines: the <b>x-axis</b> goes across and the <b>y-axis</b> goes up. They meet at <b>0</b>, the origin.', vis: plane(6, [], { q1: true }) },
      { t: 'A point\'s <b>coordinates</b> are written (x, y). Go <b>across</b> first, then <b>up</b>.', vis: plane(6, [{ x: 4, y: 2, label: 'A' }], { q1: true }) },
      { t: 'Point A is 4 across and 2 up, so A is at <b>(4, 2)</b>. Order matters: (2, 4) is a different point!', vis: plane(6, [{ x: 4, y: 2, label: 'A' }, { x: 2, y: 4, label: 'B', colour: '#2b5cff' }], { q1: true }) },
      { t: 'Remember: "Along the corridor, then up the stairs." x first, then y.', vis: big('(x, y)', 'across, then up') },
    ], gens: ['coord5'] },
  'm6-quadrants': { subj: 'maths', year: 6, title: 'Coordinates in all four quadrants', ac: 'AC v9 Year 6 Mathematics: Space (Cartesian plane, all four quadrants)', zone: 'outback',
    steps: [
      { t: 'The axes keep going past 0 into <b>negative</b> numbers. Left of 0 on the x-axis is negative. Below 0 on the y-axis is negative.', vis: plane(5, []) },
      { t: 'That makes <b>four quadrants</b>. Still go across first, then up or down.', vis: plane(5, [{ x: 3, y: 2, label: '(3, 2)' }, { x: -3, y: 2, label: '(−3, 2)', colour: '#2b5cff' }, { x: -3, y: -2, label: '(−3, −2)', colour: '#18a35d' }, { x: 3, y: -2, label: '(3, −2)', colour: '#8a4dff' }]) },
      { t: 'Point P is 4 to the <b>left</b> (−4) and 1 <b>up</b> (1). So P is at <b>(−4, 1)</b>.', vis: plane(5, [{ x: -4, y: 1, label: 'P' }]) },
      { t: 'Check the signs: left means x is negative, down means y is negative.', vis: table([['Direction', 'Sign'], ['right', 'x positive'], ['left', 'x negative'], ['up', 'y positive'], ['down', 'y negative']]) },
    ], gens: ['quad6'] },
  'm7-transform': { subj: 'maths', year: 7, title: 'Translations and reflections', ac: 'AC v9 Year 7 Mathematics: Space (transformations on the Cartesian plane)', zone: 'outback',
    steps: [
      { t: 'A <b>translation</b> slides a point without turning it. "4 left and 3 up" means subtract 4 from x and add 3 to y.', vis: plane(5, [{ x: 2, y: -1, label: 'A' }, { x: -2, y: 2, label: 'A′', colour: '#18a35d' }]) },
      { t: 'A(2, −1) moved 4 left and 3 up: x = 2 − 4 = −2, y = −1 + 3 = 2. The image is <b>A′(−2, 2)</b>.', vis: big('(2, −1) ➜ (−2, 2)') },
      { t: 'A <b>reflection in the x-axis</b> flips a point over the x-axis. x stays the same and y changes sign: (3, 2) ➜ (3, −2).', vis: plane(5, [{ x: 3, y: 2, label: 'B' }, { x: 3, y: -2, label: 'B′', colour: '#18a35d' }]) },
      { t: 'A <b>reflection in the y-axis</b> keeps y and changes the sign of x: (3, 2) ➜ (−3, 2).', vis: plane(5, [{ x: 3, y: 2, label: 'B' }, { x: -3, y: 2, label: 'B″', colour: '#8a4dff' }]) },
    ], gens: ['trans7', 'refl7'] },

  /* ---------- Rainforest Zipline: multiplication and division ---------- */
  'm3-groups': { subj: 'maths', year: 3, title: 'Equal groups: multiply and share', ac: 'AC v9 Year 3 Mathematics: Number (multiplication facts and sharing)', zone: 'rainforest',
    steps: [
      { t: '<b>Multiplying</b> is a fast way to add equal groups. 4 branches with 5 frogs each: 5 + 5 + 5 + 5, or <b>4 × 5 = 20</b>.', vis: groups(4, 5) },
      { t: 'Skip counting helps: 5, 10, 15, <b>20</b>.', vis: numberLine(0, [{ by: 5, text: '+5' }, { by: 5, text: '+5' }, { by: 5, text: '+5' }, { by: 5, text: '+5' }]) },
      { t: '<b>Dividing</b> is sharing into equal groups. 12 bananas shared by 3 monkeys: each gets <b>4</b>, because 3 × 4 = 12.', vis: groups(3, 4, '🍌') },
      { t: 'Multiplying and dividing are opposites. If you know 3 × 4 = 12, you also know 12 ÷ 3 = 4.', vis: big('3 × 4 = 12<br>12 ÷ 3 = 4') },
    ], gens: ['grp3a', 'grp3b'] },
  'm4-facts': { subj: 'maths', year: 4, title: 'Times tables to 10 × 10', ac: 'AC v9 Year 4 Mathematics: Number (multiplication facts to 10 × 10 and related division facts)', zone: 'rainforest',
    steps: [
      { t: 'Knowing your <b>times tables</b> makes bigger maths quicker. Learn them a few at a time.', vis: big('2 · 5 · 10 · 3 · 4 · 6 · 7 · 8 · 9') },
      { t: 'Use a fact you know to work out one you don\'t. 7 × 8: you know 7 × 4 = 28, so <b>double it</b>: 56.', vis: big('7 × 4 = 28<br>7 × 8 = 56') },
      { t: 'Turn-arounds give the same answer: 6 × 9 = 9 × 6 = <b>54</b>.', vis: big('6 × 9 = 9 × 6') },
      { t: 'Every times fact gives a division fact. 6 × 9 = 54, so 54 ÷ 9 = <b>6</b>.', vis: big('54 ÷ 9 = 6') },
    ], gens: ['fact4a', 'fact4b'] },
  'm5-split': { subj: 'maths', year: 5, title: 'Multiplying bigger numbers and remainders', ac: 'AC v9 Year 5 Mathematics: Number (multiply and divide, including remainders)', zone: 'rainforest',
    steps: [
      { t: 'To multiply 34 × 6, <b>split</b> 34 into 30 and 4. Multiply each part by 6.', vis: table([['×', '30', '4'], ['6', '180', '24']]) },
      { t: 'Then add the parts: 180 + 24 = <b>204</b>. So 34 × 6 = 204.', vis: big('180 + 24 = 204') },
      { t: 'Sometimes things don\'t share evenly. 50 seeds into packets of 6: 6 × 8 = 48, so <b>8 full packets</b> with <b>2 left over</b>.', vis: big('50 ÷ 6 = 8 r 2') },
      { t: 'Read the question carefully. "How many full packets?" is 8. "How many left over?" is 2. "How many packets to fit them all?" is 9.', vis: big('8 · 2 · 9 🤔') },
    ], gens: ['split5', 'rem5'] },
  'm6-tens': { subj: 'maths', year: 6, title: 'Multiplying and dividing by 10, 100 and 1000', ac: 'AC v9 Year 6 Mathematics: Number (multiply and divide decimals by powers of 10)', zone: 'rainforest',
    steps: [
      { t: 'When you multiply by <b>10</b>, every digit moves <b>one place to the left</b>, so the number gets 10 times bigger. 3.47 × 10 = <b>34.7</b>.', vis: table([['Tens', 'Ones', '.', 'Tenths', 'Hundredths'], ['', '3', '.', '4', '7'], ['3', '4', '.', '7', '']]) },
      { t: '× 100 moves digits <b>two</b> places left. × 1000 moves them <b>three</b>. 3.47 × 100 = <b>347</b>.', vis: big('3.47 × 100 = 347') },
      { t: 'Dividing moves digits to the <b>right</b>, so the number gets smaller. 52.3 ÷ 10 = <b>5.23</b>. 52.3 ÷ 100 = <b>0.523</b>.', vis: big('52.3 ÷ 100 = 0.523') },
      { t: 'Count the zeros to know how many places to move. Then check: multiplying makes it bigger, dividing makes it smaller.', vis: big('10 → 1 place<br>100 → 2 places<br>1000 → 3 places') },
    ], gens: ['tens6'] },
  'm7-order': { subj: 'maths', year: 7, title: 'Order of operations', ac: 'AC v9 Year 7 Mathematics: Number (order of operations)', zone: 'rainforest',
    steps: [
      { t: 'When a calculation has more than one operation, there is a set <b>order</b>, so everyone gets the same answer.', vis: big('3 + 4 × 5 = ?') },
      { t: '1. <b>Brackets</b> first. 2. Then <b>× and ÷</b>, from left to right. 3. Then <b>+ and −</b>, from left to right.', vis: table([['Step', 'Do'], ['1', '( )'], ['2', '× ÷'], ['3', '+ −']]) },
      { t: '3 + 4 × 5: multiply first, 4 × 5 = 20, then 3 + 20 = <b>23</b>. Not 35!', vis: big('3 + 20 = 23') },
      { t: '(3 + 4) × 5: brackets first, 3 + 4 = 7, then 7 × 5 = <b>35</b>.', vis: big('(3 + 4) × 5 = 35') },
    ], gens: ['ord7'] },

  /* ---------- Mission Control: time and rates ---------- */
  'm3-clock': { subj: 'maths', year: 3, title: 'Telling the time', ac: 'AC v9 Year 3 Mathematics: Measurement (telling time to the minute)', zone: 'mission',
    steps: [
      { t: 'An analogue clock has two hands. The <b>short hand</b> shows the hour. The <b>long hand</b> shows the minutes.', vis: clock(3, 0) },
      { t: 'Each number on the clock is <b>5 minutes</b> for the long hand. Count by fives: 5, 10, 15…', vis: clock(3, 15) },
      { t: 'Here the short hand is just past 3 and the long hand points to 3, which is 15 minutes. The time is <b>3:15</b>, or quarter past 3.', vis: clock(3, 15) },
      { t: 'When the long hand is past the 6, the short hand is closer to the <b>next</b> hour. Read the hour it has just passed. This is <b>8:40</b>, not 9:40.', vis: clock(8, 40) },
    ], gens: ['clock3'] },
  'm4-elapsed': { subj: 'maths', year: 4, title: 'How long? Elapsed time', ac: 'AC v9 Year 4 Mathematics: Measurement (elapsed time, am and pm)', zone: 'mission',
    steps: [
      { t: '<b>am</b> times are from midnight to midday. <b>pm</b> times are from midday to midnight.', vis: big('🌅 am &nbsp; 🌇 pm') },
      { t: 'To find a finish time, <b>jump to the next o\'clock</b> first. Start 9:40 am, add 35 minutes: 9:40 + 20 = 10:00.', vis: numberLine(40, [{ by: 20, text: '+20 min' }]) },
      { t: 'Then add what\'s left: 35 − 20 = 15 minutes. 10:00 + 15 = <b>10:15 am</b>.', vis: big('9:40 ➜ 10:00 ➜ 10:15') },
      { t: 'There are <b>60 minutes in an hour</b>, not 100. So 9:40 + 35 minutes is never "9:75"!', vis: big('60 min = 1 h') },
    ], gens: ['elap4'] },
  'm5-24h': { subj: 'maths', year: 5, title: '24-hour time', ac: 'AC v9 Year 5 Mathematics: Measurement (12- and 24-hour time)', zone: 'mission',
    steps: [
      { t: 'Mission Control uses <b>24-hour time</b>, so there is no mix-up between am and pm. The hours go from 00 to 23.', vis: big('🕛 00:00 ➜ 23:59') },
      { t: 'For <b>am</b> times, keep the hour (add a 0 in front if needed). 7:05 am = <b>07:05</b>.', vis: big('7:05 am = 07:05') },
      { t: 'For <b>pm</b> times from 1 pm, <b>add 12</b> to the hour. 3:45 pm: 3 + 12 = 15, so <b>15:45</b>.', vis: big('3:45 pm = 15:45') },
      { t: 'Going back: 18:20 is 18 − 12 = 6, so <b>6:20 pm</b>. Watch out: 12:30 is 12:30 pm, and 00:30 is 12:30 am.', vis: table([['24-hour', '12-hour'], ['00:30', '12:30 am'], ['12:30', '12:30 pm'], ['18:20', '6:20 pm']]) },
    ], gens: ['h24a', 'h24b'] },
  'm6-timetable': { subj: 'maths', year: 6, title: 'Working with timetables', ac: 'AC v9 Year 6 Mathematics: Measurement (timetables and elapsed time)', zone: 'mission',
    steps: [
      { t: 'To find how long something takes, <b>count up</b> from the start time to the end time in friendly jumps.', vis: big('⏱️') },
      { t: 'Start 10:50 am, end 1:25 pm. Jump to the next hour: 10:50 → 11:00 is <b>10 min</b>.', vis: big('10:50 ➜ 11:00 = 10 min') },
      { t: 'Jump whole hours: 11:00 → 1:00 pm is <b>2 h</b>. Then 1:00 → 1:25 is <b>25 min</b>.', vis: big('2 h + 25 min') },
      { t: 'Add the jumps: 10 min + 2 h + 25 min = <b>2 h 35 min</b>.', vis: table([['From', 'To', 'Time'], ['10:50', '11:00', '10 min'], ['11:00', '1:00', '2 h'], ['1:00', '1:25', '25 min']]) },
    ], gens: ['tt6'] },
  'm7-rates': { subj: 'maths', year: 7, title: 'Speed, distance and time', ac: 'AC v9 Year 7 Mathematics: Measurement and Number (rates)', zone: 'mission',
    steps: [
      { t: '<b>Speed</b> is a rate: how far you go in each hour. 60 km/h means 60 kilometres every hour.', vis: big('🚗 60 km/h') },
      { t: '<b>Distance = speed × time</b>. A rover at 12 km/h for 2.5 hours goes 12 × 2.5 = <b>30 km</b>.', vis: big('12 × 2.5 = 30 km') },
      { t: '<b>Speed = distance ÷ time</b>. 150 km in 3 hours: 150 ÷ 3 = <b>50 km/h</b>.', vis: big('150 ÷ 3 = 50 km/h') },
      { t: '<b>Time = distance ÷ speed</b>. 100 km at 40 km/h: 100 ÷ 40 = <b>2.5 hours</b> (2 h 30 min).', vis: table([['Find', 'Calculate'], ['distance', 'speed × time'], ['speed', 'distance ÷ time'], ['time', 'distance ÷ speed']]) },
    ], gens: ['rate7'] },
});

Object.assign(GENS, {
  grid3a() { const L = placeLandmarks(4, 4, 5); const t = L[0];
    return { lesson: 'm3-grid', vis: gridMap(4, 4, L), q: `Look at the map. What is at ${ref(t)}?`, o: [t.name, ...L.slice(1, 4).map(l => l.name)],
      hint: `Go across to column ${LETTERS[t.c]}, then down to row ${t.r + 1}.`, why: `Column ${LETTERS[t.c]}, row ${t.r + 1} has the ${t.e} ${t.name}, so ${ref(t)} is the ${t.name}.` }; },
  grid3b() { const L = placeLandmarks(4, 4, 5); const t = L[0]; const sw = t.c < 4 && t.r < 4 ? LETTERS[t.r] + (t.c + 1) : null;
    return { lesson: 'm3-grid', vis: gridMap(4, 4, L), q: `What is the grid reference of the ${t.e} ${t.name}?`, o: uniq(ref(t), [sw, ...L.slice(1).map(ref), LETTERS[(t.c + 1) % 4] + (t.r + 1)]),
      hint: 'Letter first (across), then the number (down).', why: `The ${t.name} is in column ${LETTERS[t.c]} and row ${t.r + 1}, so its grid reference is ${ref(t)}.` }; },
  comp4a() { // follow directions to a landmark
    for (;;) { const L = placeLandmarks(5, 4, 5); const s = L[0]; const dx = pick([-2, -1, 1, 2, 3]), dy = pick([-2, -1, 0, 1, 2]);
      const c = s.c + dx, r = s.r + dy; if (c < 0 || c > 4 || r < 0 || r > 3 || L.slice(2).some(l => l.c === c && l.r === r)) continue;
      const t = L[1]; t.c = c; t.r = r;
      const parts = [`${Math.abs(dx)} square${Math.abs(dx) > 1 ? 's' : ''} ${dx > 0 ? 'east' : 'west'}`]; if (dy) parts.push(`${Math.abs(dy)} square${Math.abs(dy) > 1 ? 's' : ''} ${dy > 0 ? 'south' : 'north'}`);
      return { lesson: 'm4-compass', vis: gridMap(5, 4, L), q: `Start at the ${s.e} ${s.name} (${ref(s)}). Move ${parts.join(', then ')}. What do you reach?`, o: [t.name, ...L.slice(2, 5).map(l => l.name)],
        hint: 'North is up and south is down. East is right and west is left. Move one square at a time.', why: `From ${ref(s)}, moving ${parts.join(' then ')} takes you to ${ref(t)}, where the ${t.e} ${t.name} is.` }; } },
  comp4b() { // direction between two landmarks
    const D = { '0,-1': 'north', '0,1': 'south', '1,0': 'east', '-1,0': 'west', '1,-1': 'north-east', '-1,-1': 'north-west', '1,1': 'south-east', '-1,1': 'south-west' };
    for (;;) { const L = placeLandmarks(5, 4, 4); const a = L[0], b = L[1]; const dx = b.c - a.c, dy = b.r - a.r;
      if (!(dx === 0 || dy === 0 || Math.abs(dx) === Math.abs(dy))) continue;
      const k = `${Math.sign(dx)},${Math.sign(dy)}`; const ans = D[k];
      const opp = D[`${-Math.sign(dx)},${-Math.sign(dy)}`];
      return { lesson: 'm4-compass', vis: gridMap(5, 4, L), q: `Which direction is the ${b.e} ${b.name} from the ${a.e} ${a.name}?`, o: uniq(ans, [opp, ...shuffle(Object.values(D))]),
        hint: `Put your finger on the ${a.name}. Which way do you move to get to the ${b.name}? North is up.`, why: `From ${ref(a)} to ${ref(b)} you move ${ans}. (Going the other way would be ${opp}.)` }; } },
  coord5() { let x, y; do { x = R(1, 6); y = R(1, 6); } while (x === y);
    const e = pick(['⭐', '🚩', '💧', '🦘']);
    return { lesson: 'm5-coords', vis: plane(6, [{ x, y, label: e, colour: '#ffc22e' }], { q1: true }), q: `What are the coordinates of the ${e}?`, o: uniq(pt(x, y), [pt(y, x), pt(x + 1, y), pt(x, y - 1), pt(x - 1, y + 1)]),
      hint: 'Go across first (x), then up (y).', why: `The ${e} is ${x} across and ${y} up, so it is at (${x}, ${y}).` }; },
  quad6() { let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (!x || !y || Math.abs(x) === Math.abs(y));
    return { lesson: 'm6-quadrants', vis: plane(5, [{ x, y, label: 'P' }]), q: 'What are the coordinates of point P?', o: uniq(pt(x, y), [pt(-x, y), pt(x, -y), pt(y, x), pt(-x, -y)]),
      hint: 'Across first: left is negative. Then up or down: down is negative.', why: `P is ${Math.abs(x)} to the ${x < 0 ? 'left' : 'right'} (${sg(x)}) and ${Math.abs(y)} ${y < 0 ? 'down' : 'up'} (${sg(y)}), so P is at ${pt(x, y)}.` }; },
  trans7() { let x, y, dx, dy; do { x = R(-4, 4); y = R(-4, 4); dx = pick([-4, -3, -2, 2, 3, 4]); dy = pick([-4, -3, -2, 2, 3, 4]); } while (Math.abs(x + dx) > 5 || Math.abs(y + dy) > 5 || dx === dy);
    const words = `${Math.abs(dx)} ${dx < 0 ? 'left' : 'right'} and ${Math.abs(dy)} ${dy < 0 ? 'down' : 'up'}`;
    return { lesson: 'm7-transform', vis: plane(5, [{ x, y, label: 'A' }]), q: `Point A ${pt(x, y)} is translated ${words}. What are the coordinates of its image A′?`, o: uniq(pt(x + dx, y + dy), [pt(x - dx, y + dy), pt(x + dx, y - dy), pt(x + dy, y + dx), pt(x - dx, y - dy)]),
      hint: 'Left or right changes x. Up or down changes y.', why: `x: ${sg(x)} ${dx < 0 ? '−' : '+'} ${Math.abs(dx)} = ${sg(x + dx)}. y: ${sg(y)} ${dy < 0 ? '−' : '+'} ${Math.abs(dy)} = ${sg(y + dy)}. So A′ is ${pt(x + dx, y + dy)}.` }; },
  refl7() { let x, y; do { x = R(-5, 5); y = R(-5, 5); } while (!x || !y || Math.abs(x) === Math.abs(y)); const axis = pick(['x', 'y']);
    const ans = axis === 'x' ? pt(x, -y) : pt(-x, y);
    return { lesson: 'm7-transform', vis: plane(5, [{ x, y, label: 'B' }]), q: `Point B ${pt(x, y)} is reflected in the ${axis}-axis. What are the coordinates of its image?`, o: uniq(ans, [axis === 'x' ? pt(-x, y) : pt(x, -y), pt(-x, -y), pt(y, x)]),
      hint: axis === 'x' ? 'Flipping over the x-axis keeps x the same. What happens to y?' : 'Flipping over the y-axis keeps y the same. What happens to x?', why: axis === 'x' ? `Reflecting in the x-axis keeps x = ${sg(x)} and changes the sign of y: ${sg(y)} becomes ${sg(-y)}. The image is ${ans}.` : `Reflecting in the y-axis keeps y = ${sg(y)} and changes the sign of x: ${sg(x)} becomes ${sg(-x)}. The image is ${ans}.` }; },
  grp3a() { const a = pick([2, 3, 4, 5, 10]), n = R(2, 9), ans = a * n; const [thing, place] = pick([['frogs', 'branch'], ['parrots', 'tree'], ['butterflies', 'flower'], ['beetles', 'leaf']]);
    return { lesson: 'm3-groups', vis: n * a <= 40 ? groups(n, a, { frogs: '🐸', parrots: '🦜', butterflies: '🦋', beetles: '🪲' }[thing]) : '', q: `There are ${n} ${place === 'branch' ? 'branches' : place + 's'} with ${a} ${thing} on each. How many ${thing} altogether?`, o: uniq(String(ans), [String(n + a), String(ans + a), String(ans - a), String(ans + 1)]),
      hint: `Skip count by ${a}, ${n} times. Or use ${n} × ${a}.`, why: `${n} groups of ${a}: ${n} × ${a} = ${ans}.` }; },
  grp3b() { const a = pick([2, 3, 4, 5, 10]), n = R(2, 10), tot = a * n;
    return { lesson: 'm3-groups', q: `${tot} bananas are shared equally between ${a} monkeys. How many bananas does each monkey get?`, o: uniq(String(n), [String(n + 1), String(n - 1), String(tot - a), String(n + 2)]),
      hint: `What number times ${a} makes ${tot}?`, why: `${a} × ${n} = ${tot}, so ${tot} ÷ ${a} = ${n}. Each monkey gets ${n}.` }; },
  fact4a() { const a = R(3, 9), b = R(3, 9), ans = a * b;
    return { lesson: 'm4-facts', q: `A rainforest tour has ${a} rows of seats with ${b} seats in each row. How many seats is that?`, o: uniq(String(ans), [String(ans + a), String(ans - b), String(ans + b), String(a + b), String(ans - a), String(ans + 1), String(ans - 1)]),
      hint: `Use a fact you know. For example, ${a} × ${b - 1} = ${a * (b - 1)}. Add one more ${a}.`, why: `${a} × ${b} = ${ans}.` }; },
  fact4b() { const a = R(3, 9), b = R(3, 9), tot = a * b;
    return { lesson: 'm4-facts', q: `What is ${tot} ÷ ${a}?`, o: uniq(String(b), [String(b + 1), String(b - 1), String(a), String(b + 2)]),
      hint: `Think: ${a} × what = ${tot}?`, why: `${a} × ${b} = ${tot}, so ${tot} ÷ ${a} = ${b}.` }; },
  split5() { const a = R(13, 89), b = R(3, 9); if (a % 10 === 0) return GENS.split5(); const t = Math.floor(a / 10) * 10, o = a % 10, ans = a * b;
    return { lesson: 'm5-split', q: `A canopy walkway has ${b} sections. Each section is ${a} metres long. How long is the walkway?`, o: uniq(`${ans} m`, [`${t * b + o} m`, `${ans + b} m`, `${ans - 10} m`, `${ans + 10} m`, `${t + o * b} m`]),
      hint: `Split ${a} into ${t} and ${o}. Multiply each part by ${b}.`, why: `${t} × ${b} = ${t * b}. ${o} × ${b} = ${o * b}. ${t * b} + ${o * b} = ${ans}. The walkway is ${ans} m long.` }; },
  rem5() { const k = R(3, 9), q = R(4, 11), r = R(1, k - 1), n = k * q + r;
    return { lesson: 'm5-split', q: `${n} seeds are put into packets of ${k}. How many FULL packets can be made?`, o: uniq(String(q), [String(q + 1), String(r), String(q - 1), String(q + 2)]),
      hint: `How many groups of ${k} fit into ${n}? Ignore the leftovers.`, why: `${k} × ${q} = ${k * q}, which leaves ${r} seeds over. ${n} ÷ ${k} = ${q} remainder ${r}, so ${q} full packets.` }; },
  tens6() { // work in integer thousandths to avoid rounding errors
    const base = pick([R(11, 99) * 10, R(101, 999), R(11, 99), R(1, 9) * 100, R(101, 999) * 10]); // thousandths
    const p = pick([1, 2, 3]), f = 10 ** p, mult = Math.random() < 0.5;
    const show = th => { const neg = th < 0; th = Math.abs(th); let s = (th / 1000).toFixed(6).replace(/0+$/, '').replace(/\.$/, ''); return s; };
    const ansTh = mult ? base * f : base / f; // may be fractional thousandths for division
    const fmtTh = v => { // v in thousandths, possibly fractional
      const str = (v / 1000).toPrecision(12); return String(parseFloat(str)); };
    const x = show(base), ans = fmtTh(ansTh);
    const sh = k => fmtTh(mult ? base * 10 ** k : base / 10 ** k); const wrongs = [sh(p === 1 ? 2 : p - 1), fmtTh(mult ? base / f : base * f), sh(p + 1), sh(p + 2), sh(0)];
    return { lesson: 'm6-tens', q: `What is ${x} ${mult ? '×' : '÷'} ${f}?`, o: uniq(ans, wrongs),
      hint: `${f} has ${p} zero${p > 1 ? 's' : ''}, so move every digit ${p} place${p > 1 ? 's' : ''} to the ${mult ? 'left (bigger)' : 'right (smaller)'}.`, why: `${mult ? 'Multiplying' : 'Dividing'} by ${f} moves each digit ${p} place${p > 1 ? 's' : ''} ${mult ? 'left' : 'right'}: ${x} ${mult ? '×' : '÷'} ${f} = ${ans}.` }; },
  ord7() { const a = R(2, 12), b = R(2, 9), c = R(2, 9), d = R(2, 6), t = pick([0, 1, 2, 3]);
    let expr, ans, wrong, why;
    if (t === 0) { expr = `${a} + ${b} × ${c}`; ans = a + b * c; wrong = (a + b) * c; why = `Multiply first: ${b} × ${c} = ${b * c}. Then ${a} + ${b * c} = ${ans}.`; }
    else if (t === 1) { expr = `(${a} + ${b}) × ${c}`; ans = (a + b) * c; wrong = a + b * c; why = `Brackets first: ${a} + ${b} = ${a + b}. Then ${a + b} × ${c} = ${ans}.`; }
    else if (t === 2) { const q = b * d; expr = `${a + q} − ${q} ÷ ${d}`; ans = a + q - b; wrong = a; why = `Divide first: ${q} ÷ ${d} = ${b}. Then ${a + q} − ${b} = ${ans}.`; }
    else { expr = `${a} × ${b} − ${c} × ${d}`; ans = a * b - c * d; wrong = (a * b - c) * d; why = `Do both multiplications first: ${a} × ${b} = ${a * b} and ${c} × ${d} = ${c * d}. Then ${a * b} − ${c * d} = ${sg(ans)}.`; }
    return { lesson: 'm7-order', q: `What is ${expr}?`, o: uniq(sg(ans), [sg(wrong), sg(ans + 1), sg(ans - 1), sg(ans + 10)]),
      hint: 'Brackets first, then × and ÷, then + and −.', why }; },
  clock3() { const h = R(1, 12), m = R(0, 11) * 5; const f = (H, Mm) => `${((H - 1 + 12) % 12) + 1}:${String(Mm).padStart(2, '0')}`;
    const swapH = m >= 5 ? m / 5 : null; const cands = [swapH ? f(swapH, (h % 12) * 5) : null, f(h + 1, m), f(h, (m + 5) % 60), f(h - 1, m), f(h, (m + 30) % 60)];
    return { lesson: 'm3-clock', vis: clock(h, m), q: 'What time does the Mission Control clock show?', o: uniq(f(h, m), cands),
      hint: 'The short hand shows the hour it has just passed. Count the long hand by fives.', why: `The short hand has just passed ${h}, and the long hand points to ${m / 5 || 12}, which is ${m} minutes. The time is ${f(h, m)}.` }; },
  elap4() { const st = R(7 * 12, 16 * 12) * 5, d = R(3, 19) * 5; const en = st + d;
    const naive = (() => { const h = Math.floor(st / 60), m = st % 60 + d; return m >= 60 ? `${h % 12 || 12}:${String(m - 40).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}` : null; })();
    return { lesson: 'm4-elapsed', q: `A launch practice starts at ${t12(st)} and lasts ${d} minutes. What time does it finish?`, o: uniq(t12(en), [t12(en + 10), t12(en - 10), t12(en + 60), naive, t12(en - 60)]),
      hint: `Jump to the next o'clock first, then add the rest. Remember 60 minutes make an hour.`, why: (() => { const next = Math.ceil(st / 60) * 60; if (next >= en || next === st) return `${t12(st)} + ${d} min = ${t12(en)}.`; return `${t12(st)} to ${t12(next)} is ${next - st} min. ${d} − ${next - st} = ${d - (next - st)} min more. ${t12(next)} + ${d - (next - st)} min = ${t12(en)}.`; })() }; },
  h24a() { const tm = R(13 * 12, 23 * 12 + 11) * 5; const h = Math.floor(tm / 60), m = tm % 60;
    return { lesson: 'm5-24h', q: `What is ${t12(tm)} in 24-hour time?`, o: uniq(t24(tm), [`${String(h - 12).padStart(2, '0')}:${String(m).padStart(2, '0')}`, `${h - 2}:${String(m).padStart(2, '0')}`, t24(tm + 30), `${h + 10 > 23 ? h - 1 : h + 10}:${String(m).padStart(2, '0')}`]),
      hint: 'For pm times after 12:59 pm, add 12 to the hour.', why: `${h - 12} + 12 = ${h}, so ${t12(tm)} is ${t24(tm)}.` }; },
  h24b() { const tm = R(0, 287) * 5; const h = Math.floor(tm / 60);
    return { lesson: 'm5-24h', q: `The rocket launches at ${t24(tm)}. What is that in 12-hour time?`, o: uniq(t12(tm), [t12(tm + 720), t12(tm + 120), t12(tm - 120), t12(tm + 30)]),
      hint: h >= 13 ? 'Take 12 away from the hour, and it is pm.' : h === 12 ? '12:xx in 24-hour time is just after midday.' : h === 0 ? '00:xx is just after midnight.' : 'Hours before 12 are am.', why: h >= 13 ? `${h} − 12 = ${h - 12}, so ${t24(tm)} is ${t12(tm)}.` : `${t24(tm)} is ${t12(tm)}.` }; },
  tt6() { const st = R(8 * 12, 11 * 12 + 10) * 5, d = R(13, 46) * 5; if (st % 60 === 0) return GENS.tt6(); const en = st + d; const next = Math.ceil(st / 60) * 60; const lastH = Math.floor(en / 60) * 60;
    const a = next - st, hrs = (lastH - next) / 60, b = en - lastH;
    return { lesson: 'm6-timetable', q: `A rocket engine test starts at ${t12(st)} and ends at ${t12(en)}. How long does it last?`, o: uniq(dur(d), [dur(d + 10), dur(d - 10), dur(d + 60), dur(Math.abs(d - 60)), dur(d + 40)]),
      hint: 'Count up: to the next o\'clock, then whole hours, then the minutes left.', why: `${t12(st)} → ${t12(next)} is ${a} min. ${hrs ? `${t12(next)} → ${t12(lastH)} is ${hrs} h. ` : ''}${b ? `${t12(lastH)} → ${t12(en)} is ${b} min. ` : ''}Total: ${dur(d)}.` }; },
  rate7() { const s = pick([8, 12, 15, 20, 40, 60, 80]), t = pick([0.5, 1.5, 2, 2.5, 3, 4]), d = s * t; const k = pick(['d', 's', 't']); const n = x => String(+x.toFixed(2));
    if (k === 'd') return { lesson: 'm7-rates', q: `A rover drives at ${s} km/h for ${n(t)} hours. How far does it go?`, o: uniq(`${n(d)} km`, [`${n(s + t)} km`, `${n(s / t)} km`, `${n(d + s)} km`, `${n(d * 2)} km`]), hint: 'Distance = speed × time.', why: `${s} × ${n(t)} = ${n(d)} km.` };
    if (k === 's') return { lesson: 'm7-rates', q: `A rover drives ${n(d)} km in ${n(t)} hours. What is its average speed?`, o: uniq(`${s} km/h`, [`${n(d * t)} km/h`, `${n(d - t)} km/h`, `${n(s * 2)} km/h`, `${n(s + 5)} km/h`]), hint: 'Speed = distance ÷ time.', why: `${n(d)} ÷ ${n(t)} = ${s} km/h.` };
    return { lesson: 'm7-rates', q: `How long does it take to drive ${n(d)} km at ${s} km/h?`, o: uniq(`${n(t)} hours`, [`${n(t + 1)} hours`, `${n(d * s)} hours`, `${n(t * 2)} hours`, `${n(t + 0.5)} hours`]), hint: 'Time = distance ÷ speed.', why: `${n(d)} ÷ ${s} = ${n(t)} hours.` };
  },
});
