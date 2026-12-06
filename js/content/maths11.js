// Pluto maths (Tombaugh Base): Heart Plains Trek (number and mental strategies), Ice Mountain Climb (measurement),
// Bladed Ice Drive (data and chance) and Charon Jet Run (algebra, shape and position). Years 3 to 7.
// Every answer is calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { big, table, chain } from './vis.js';
import { R, pick, shuffle, th, four, fourW, dec } from './mtools.js';

const fourS = (c, cands) => { const out = [c]; for (const x of cands) if (x && !out.includes(x) && out.length < 4) out.push(x); return out; };
const neg = x => (x < 0 ? '−' + th(-x) : th(Math.abs(x)));   // a proper minus sign
const pt = (x, y) => `(${neg(x)}, ${neg(y)})`;
const nz = (a, b) => { let v; do v = R(a, b); while (v === 0); return v; };

Object.assign(MATHS_LESSONS, {
  /* ---------- Heart Plains Trek: number ---------- */
  'm3-tenmore': { subj: 'maths', year: 3, title: '10 more, 100 more', ac: 'AC v9 Year 3 Mathematics: Number (place value to 1,000, counting by tens and hundreds)', zone: 'sputnik',
    steps: [
      { t: 'Adding <b>10</b> changes the <b>tens</b> digit by one. 347 + 10 = 3<b>5</b>7.', vis: big('347 ➜ 357') },
      { t: 'Adding <b>100</b> changes the <b>hundreds</b> digit by one. 347 + 100 = <b>4</b>47.', vis: big('347 ➜ 447') },
      { t: 'Taking away works the same way, the digit goes down by one: 347 − 10 = 337.', vis: table([['Number', '10 less', '10 more', '100 more'], ['347', '337', '357', '447']]) },
    ], gens: ['tm3a', 'tm3b'] },
  'm4-divshare': { subj: 'maths', year: 4, title: 'Division as sharing', ac: 'AC v9 Year 4 Mathematics: Number (multiplication and division facts and their connections)', zone: 'sputnik',
    steps: [
      { t: '<b>Division</b> shares a total into <b>equal groups</b>. 24 ice samples in 4 boxes: 24 ÷ 4 = <b>6</b> in each.', vis: big('24 ÷ 4 = 6') },
      { t: 'Division undoes multiplication. If 4 × 6 = 24, then 24 ÷ 4 = 6 and 24 ÷ 6 = 4.', vis: chain(['4 × 6 = 24', '24 ÷ 4 = 6', '24 ÷ 6 = 4']) },
      { t: 'So use your times tables to divide: "what times 4 makes 24?"', vis: big('? × 4 = 24') },
    ], gens: ['ds4a', 'ds4b'] },
  'm5-x10': { subj: 'maths', year: 5, title: 'Multiplying and dividing by 10, 100 and 1,000', ac: 'AC v9 Year 5 Mathematics: Number (place value and multiplying by powers of ten)', zone: 'sputnik',
    steps: [
      { t: 'Multiplying by <b>10</b> moves every digit <b>one place left</b>: 46 × 10 = 460.', vis: table([['', 'Th', 'H', 'T', 'O'], ['46', '', '', '4', '6'], ['46 × 10', '', '4', '6', '0']]) },
      { t: '× 100 moves digits two places, × 1,000 moves them three places: 46 × 1,000 = 46,000.', vis: big('46 × 1,000 = 46,000') },
      { t: 'Dividing moves digits <b>right</b>: 460 ÷ 10 = 46, and 46 ÷ 10 = 4.6.', vis: big('460 ÷ 10 = 46') },
    ], gens: ['x5a', 'x5b'] },
  'm6-sqtri': { subj: 'maths', year: 6, title: 'Square and triangular numbers', ac: 'AC v9 Year 6 Mathematics: Number (square and triangular numbers)', zone: 'sputnik',
    steps: [
      { t: '<b>Square numbers</b> make square arrays: 1, 4, 9, 16, 25… Each is a number times itself, like 5 × 5 = 25.', vis: big('🟦🟦🟦 3 × 3 = 9') },
      { t: '<b>Triangular numbers</b> make triangles of dots: 1, 3, 6, 10, 15… Each one adds the next counting number.', vis: chain(['1', '+2 = 3', '+3 = 6', '+4 = 10', '+5 = 15']) },
      { t: 'Two triangular numbers next to each other add to a square number: 6 + 10 = 16.', vis: big('6 + 10 = 16') },
    ], gens: ['sq6a', 'sq6b'] },
  'm7-negmul': { subj: 'maths', year: 7, title: 'Multiplying and dividing negative numbers', ac: 'AC v9 Year 7 Mathematics: Number (operations with integers)', zone: 'sputnik',
    steps: [
      { t: 'Multiply or divide the numbers as usual, then decide the <b>sign</b>.', vis: big('3 × 4 = 12') },
      { t: '<b>Same signs</b> give a positive answer. <b>Different signs</b> give a negative answer.', vis: table([['Signs', 'Answer'], ['+ and +', 'positive'], ['− and −', 'positive'], ['+ and −', 'negative']]) },
      { t: 'So (−3) × 4 = −12, (−3) × (−4) = 12, and (−12) ÷ (−4) = 3.', vis: big('(−3) × (−4) = 12') },
    ], gens: ['nm7a', 'nm7b'] },

  /* ---------- Ice Mountain Climb: measurement ---------- */
  'm3-later': { subj: 'maths', year: 3, title: 'Hours and minutes later', ac: 'AC v9 Year 3 Mathematics: Measurement (time: hours and minutes)', zone: 'tenzing',
    steps: [
      { t: 'To find a time <b>later</b>, count on around the clock. 3 o\'clock + 2 hours = 5 o\'clock.', vis: big('🕒 ➜ 🕔') },
      { t: 'After 12 the clock starts again at 1. 11 o\'clock + 3 hours = 2 o\'clock.', vis: chain(['11', '12', '1', '2']) },
      { t: 'Minutes: 30 minutes is half an hour, 15 minutes is a quarter of an hour. 4:00 + 30 minutes = 4:30.', vis: big('4:00 ➜ 4:30') },
    ], gens: ['lt3a', 'lt3b'] },
  'm4-mcm': { subj: 'maths', year: 4, title: 'Metres and centimetres', ac: 'AC v9 Year 4 Mathematics: Measurement (convert between metres and centimetres)', zone: 'tenzing',
    steps: [
      { t: '<b>1 metre = 100 centimetres.</b>', vis: big('1 m = 100 cm') },
      { t: 'To change m and cm into cm, multiply the metres by 100 and add the cm: 2 m 35 cm = 200 + 35 = <b>235 cm</b>.', vis: big('2 m 35 cm = 235 cm') },
      { t: 'To go back, the hundreds are metres: 235 cm = <b>2 m 35 cm</b>.', vis: table([['cm', 'm and cm'], ['135', '1 m 35 cm'], ['408', '4 m 8 cm']]) },
    ], gens: ['mc4a', 'mc4b'] },
  'm5-mm': { subj: 'maths', year: 5, title: 'Millimetres and centimetres', ac: 'AC v9 Year 5 Mathematics: Measurement (convert between metric units of length)', zone: 'tenzing',
    steps: [
      { t: '<b>1 centimetre = 10 millimetres.</b> A millimetre is about the thickness of a credit card.', vis: big('1 cm = 10 mm') },
      { t: 'cm ➜ mm: multiply by 10. 7 cm = 70 mm.', vis: big('7 × 10 = 70') },
      { t: 'mm ➜ cm: divide by 10. 85 mm = 8.5 cm.', vis: big('85 ÷ 10 = 8.5') },
    ], gens: ['mm5a', 'mm5b'] },
  'm6-areatri': { subj: 'maths', year: 6, title: 'Area of a triangle', ac: 'AC v9 Year 6 Mathematics: Measurement (area of shapes, link triangles to rectangles)', zone: 'tenzing',
    steps: [
      { t: 'A triangle is <b>half</b> of a rectangle with the same base and height.', vis: big('▭ ÷ 2 = ◺') },
      { t: '<b>Area = base × height ÷ 2.</b> Base 8 cm, height 5 cm: 8 × 5 ÷ 2 = 20 cm².', vis: big('8 × 5 ÷ 2 = 20 cm²') },
      { t: 'The height is measured <b>straight up</b> from the base, at a right angle.', vis: big('⊥ height') },
    ], gens: ['at6a', 'at6b'] },
  'm7-areaunits': { subj: 'maths', year: 7, title: 'Converting area units', ac: 'AC v9 Year 7 Mathematics: Measurement (convert between units of area)', zone: 'tenzing',
    steps: [
      { t: '1 m = 100 cm, but a square metre is 100 cm <b>by</b> 100 cm.', vis: big('1 m² = 100 × 100 cm²') },
      { t: 'So <b>1 m² = 10,000 cm²</b>. Multiply by 10,000 to change m² to cm².', vis: big('3 m² = 30,000 cm²') },
      { t: 'Divide by 10,000 to change cm² to m²: 5,000 cm² = 0.5 m².', vis: big('5,000 ÷ 10,000 = 0.5') },
    ], gens: ['au7a', 'au7b'] },

  /* ---------- Bladed Ice Drive: data and chance ---------- */
  'm3-mostleast': { subj: 'maths', year: 3, title: 'Reading data: most, least and how many more', ac: 'AC v9 Year 3 Mathematics: Statistics (interpret data in lists and tables)', zone: 'bladed',
    steps: [
      { t: 'Data is information we collect. The <b>most</b> is the biggest count, the <b>least</b> is the smallest.', vis: table([['Colour', 'Count'], ['white', '7'], ['pink', '3'], ['grey', '9']]) },
      { t: 'Grey has the most (9). Pink has the least (3).', vis: big('⬆️ grey · ⬇️ pink') },
      { t: '"How many more" means subtract: grey has 9 − 3 = <b>6 more</b> than pink.', vis: big('9 − 3 = 6') },
    ], gens: ['ml3a', 'ml3b'] },
  'm4-outcomes': { subj: 'maths', year: 4, title: 'Chance experiments and outcomes', ac: 'AC v9 Year 4 Mathematics: Probability (outcomes of chance experiments)', zone: 'bladed',
    steps: [
      { t: 'An <b>outcome</b> is something that can happen. A coin has 2 outcomes: heads or tails.', vis: big('🪙 heads · tails') },
      { t: 'A spinner with 8 equal parts numbered 1 to 8 has <b>8</b> possible outcomes.', vis: big('🎡 1 to 8') },
      { t: 'If a bag has more red than blue, you are <b>more likely</b> to pick red.', vis: big('🔴🔴🔴🔵 ➜ red more likely') },
    ], gens: ['oc4a', 'oc4b'] },
  'm5-range': { subj: 'maths', year: 5, title: 'The range of a data set', ac: 'AC v9 Year 5 Mathematics: Statistics (describe and compare data)', zone: 'bladed',
    steps: [
      { t: 'The <b>range</b> tells how spread out data is.', vis: big('↔️ spread') },
      { t: '<b>Range = largest − smallest.</b> Blade heights 12, 30, 18, 25: range = 30 − 12 = 18.', vis: big('30 − 12 = 18') },
      { t: 'Find the largest and smallest carefully: the numbers might not be in order.', vis: big('🔍 biggest · smallest') },
    ], gens: ['rg5a', 'rg5b'] },
  'm6-pie': { subj: 'maths', year: 6, title: 'Reading pie charts', ac: 'AC v9 Year 6 Mathematics: Statistics (interpret data displays including pie charts)', zone: 'bladed',
    steps: [
      { t: 'A <b>pie chart</b> shows parts of a whole. The whole circle is 100% of the data, and 360°.', vis: big('🥧 = 100% = 360°') },
      { t: 'If 40 cadets were surveyed and a slice is a quarter, it stands for 40 ÷ 4 = <b>10</b> cadets.', vis: big('¼ of 40 = 10') },
      { t: 'A slice of 25% has an angle of 25% of 360° = <b>90°</b>.', vis: big('25% × 360° = 90°') },
    ], gens: ['pz6a', 'pz6b'] },
  'm7-meanmiss': { subj: 'maths', year: 7, title: 'Using the mean to find a missing value', ac: 'AC v9 Year 7 Mathematics: Statistics (mean, and how it relates to the total)', zone: 'bladed',
    steps: [
      { t: '<b>Mean = total ÷ how many.</b> So <b>total = mean × how many</b>.', vis: big('total = mean × n') },
      { t: 'Four scores have a mean of 7, so the total is 4 × 7 = 28.', vis: big('4 × 7 = 28') },
      { t: 'If three scores are 5, 9 and 6 (total 20), the missing score is 28 − 20 = <b>8</b>.', vis: big('28 − 20 = 8') },
    ], gens: ['mx7a', 'mx7b'] },

  /* ---------- Charon Jet Run: algebra, shape and position ---------- */
  'm3-missing': { subj: 'maths', year: 3, title: 'Missing numbers', ac: 'AC v9 Year 3 Mathematics: Algebra (find unknown values in number sentences)', zone: 'charon',
    steps: [
      { t: 'A box or question mark stands for a <b>missing number</b>: 8 + ? = 15.', vis: big('8 + ? = 15') },
      { t: 'Think "8 and what make 15?" Count on or subtract: 15 − 8 = <b>7</b>.', vis: big('15 − 8 = 7') },
      { t: 'Check by putting it back in: 8 + 7 = 15 ✅', vis: big('✅') },
    ], gens: ['mi3a', 'mi3b'] },
  'm4-flip': { subj: 'maths', year: 4, title: 'Slides, flips and turns', ac: 'AC v9 Year 4 Mathematics: Space (transformations: translations, reflections and rotations)', zone: 'charon',
    steps: [
      { t: 'A <b>slide</b> (translation) moves a shape without turning it. A <b>flip</b> (reflection) mirrors it. A <b>turn</b> (rotation) spins it around a point.', vis: table([['Everyday word', 'Maths word'], ['slide', 'translation'], ['flip', 'reflection'], ['turn', 'rotation']]) },
      { t: 'In a reflection, each point ends up the <b>same distance</b> from the mirror line, on the other side.', vis: big('◀ 3 | 3 ▶') },
      { t: 'The shape stays the same size in all three.', vis: big('same size ✅') },
    ], gens: ['fl4a', 'fl4b'] },
  'm5-polygons': { subj: 'maths', year: 5, title: 'Naming polygons', ac: 'AC v9 Year 5 Mathematics: Space (classify shapes by their features)', zone: 'charon',
    steps: [
      { t: 'A <b>polygon</b> is a flat closed shape with straight sides. It is named by its number of sides.', vis: table([['Sides', 'Name'], ['3', 'triangle'], ['4', 'quadrilateral'], ['5', 'pentagon'], ['6', 'hexagon'], ['7', 'heptagon'], ['8', 'octagon'], ['10', 'decagon']]) },
      { t: 'Clues hide in the words: <b>oct</b>opus has 8 legs, a <b>dec</b>ade is 10 years.', vis: big('🐙 = 8') },
      { t: 'A <b>regular</b> polygon has all sides and angles equal.', vis: big('⬡ regular hexagon') },
    ], gens: ['pg5a', 'pg5b'] },
  'm6-translate': { subj: 'maths', year: 6, title: 'Translating points on a grid', ac: 'AC v9 Year 6 Mathematics: Space (locate points in all four quadrants, describe translations)', zone: 'charon',
    steps: [
      { t: 'A point is written (<b>x</b>, <b>y</b>): x is across, y is up.', vis: big('(3, 2) ➜ 3 across, 2 up') },
      { t: 'Moving <b>right</b> adds to x, <b>left</b> subtracts. Moving <b>up</b> adds to y, <b>down</b> subtracts.', vis: table([['Move', 'Change'], ['right 4', 'x + 4'], ['left 4', 'x − 4'], ['up 2', 'y + 2'], ['down 2', 'y − 2']]) },
      { t: '(1, −2) moved 3 left and 5 up goes to (1 − 3, −2 + 5) = <b>(−2, 3)</b>.', vis: big('(1, −2) ➜ (−2, 3)') },
    ], gens: ['tr6a', 'tr6b'] },
  'm7-ongraph': { subj: 'maths', year: 7, title: 'Points on a line', ac: 'AC v9 Year 7 Mathematics: Algebra (plot linear relationships on the Cartesian plane)', zone: 'charon',
    steps: [
      { t: 'A rule like <b>y = 2x + 1</b> makes a straight line. Put in x to get y.', vis: table([['x', '0', '1', '2', '3'], ['y', '1', '3', '5', '7']]) },
      { t: 'A point is <b>on the line</b> if it fits the rule. (3, 7): 2 × 3 + 1 = 7 ✅', vis: big('(3, 7) ✅') },
      { t: '(3, 6) is not on the line, because 2 × 3 + 1 is 7, not 6.', vis: big('(3, 6) ❌') },
    ], gens: ['og7a', 'og7b'] },
});

Object.assign(GENS, {
  /* Heart Plains Trek */
  tm3a() { const n = R(101, 889), op = pick([10, -10, 100, -100]), c = n + op, w = op > 0 ? 'more' : 'less';
    return { q: `What is ${Math.abs(op)} ${w} than ${n}?`, o: four(c, [n - op, n + Math.sign(op) * (Math.abs(op) === 10 ? 100 : 10), n + Math.sign(op), n + 2 * op]), hint: Math.abs(op) === 10 ? 'Change the tens digit by one.' : 'Change the hundreds digit by one.', why: `${n} ${op > 0 ? '+' : '−'} ${Math.abs(op)} = ${c}.` }; },
  tm3b() { const s = pick([10, 100]), a = s === 10 ? R(100, 900) : R(100, 600), c = a + 3 * s;
    return { q: `What comes next? ${a}, ${a + s}, ${a + 2 * s}, …`, o: four(c, [a + 4 * s, a + 2 * s + 1, c + 1, c + (s === 10 ? 100 : 10)]), hint: 'How much does it go up each time?', why: `It goes up by ${s}: ${a + 2 * s} + ${s} = ${c}.` }; },
  ds4a() { const d = R(2, 9), q = R(2, 10), t = d * q, thing = pick(['ice samples', 'rock chips', 'snack bars', 'stickers']), box = pick(['boxes', 'bags', 'trays']);
    return { q: `${t} ${thing} are shared equally into ${d} ${box}. How many go in each?`, o: four(q, [q + 1, q - 1, t - d, t + d, q + 2]), hint: `What times ${d} makes ${t}?`, why: `${t} ÷ ${d} = ${q}, because ${q} × ${d} = ${t}.` }; },
  ds4b() { let a = R(3, 9), b = R(3, 9); if (a === b) b = a === 9 ? 8 : a + 1;
    return { q: `If ${a} × ${b} = ${a * b}, what is ${a * b} ÷ ${b}?`, o: four(a, [b, a * b, a + 1, a - 1, a * b - b]), hint: 'Division undoes multiplication.', why: `${a * b} ÷ ${b} = ${a}, because ${a} × ${b} = ${a * b}.` }; },
  x5a() { const n = R(3, 95), k = pick([10, 100, 1000]), c = n * k;
    return { q: `${n} × ${th(k)} = ?`, o: four(c, [c * 10, c / 10, n + k, c * 100]), hint: `× ${th(k)} moves every digit ${String(k).length - 1} place${k > 10 ? 's' : ''} left.`, why: `${n} × ${th(k)} = ${th(c)}.` }; },
  x5b() { const c = R(3, 95), k = pick([10, 100, 1000]), t = c * k;
    return { q: `${th(t)} ÷ ${th(k)} = ?`, o: four(c, [c * 10, c / 10, t - k, c * 100]), hint: `÷ ${th(k)} moves every digit ${String(k).length - 1} place${k > 10 ? 's' : ''} right.`, why: `${th(t)} ÷ ${th(k)} = ${th(c)}.` }; },
  sq6a() { const n = R(2, 12), sq = n * n, non = shuffle([6, 8, 12, 15, 18, 20, 24, 27, 32, 40, 45, 50, 60, 72, 90, 99, 110, 130]).slice(0, 3);
    return { q: 'Which of these is a square number?', o: [String(sq), ...non.map(String)], hint: 'Which one is a number times itself?', why: `${n} × ${n} = ${sq}, so ${sq} is a square number.` }; },
  sq6b() { const T = k => k * (k + 1) / 2, i = R(2, 9), c = T(i + 1);
    return { q: `Triangular numbers go 1, 3, 6, 10, … What is the next triangular number after ${T(i)}?`, o: four(c, [T(i) + i, T(i) * 2, c + 1, c - 1, T(i + 2)]), hint: `${T(i)} is triangular number ${i}. Add ${i + 1}.`, why: `${T(i)} + ${i + 1} = ${c}.` }; },
  nm7a() { let a = nz(-9, 9), b = nz(-9, 9); if (a > 0 && b > 0) a = -a; if (Math.abs(a) === 1) a *= 3; if (Math.abs(b) === 1) b *= 4; const c = a * b;
    return { q: `(${neg(a)}) × (${neg(b)}) = ?`, o: four(c, [-c, a + b, -(a + b), c + 1, c - 1], neg, true), hint: 'Same signs give positive, different signs give negative.', why: `${th(Math.abs(a))} × ${th(Math.abs(b))} = ${th(Math.abs(c))}. The signs are ${(a < 0) === (b < 0) ? 'the same, so it is positive' : 'different, so it is negative'}: ${neg(c)}.` }; },
  nm7b() { let c = nz(-9, 9), b = nz(-9, 9); if (c > 0 && b > 0) b = -b; if (Math.abs(c) === 1) c *= 2; if (Math.abs(b) === 1) b *= 3; const t = c * b;
    return { q: `(${neg(t)}) ÷ (${neg(b)}) = ?`, o: four(c, [-c, b, -b, t + b, c + 1], neg, true), hint: 'Divide, then decide the sign.', why: `${th(Math.abs(t))} ÷ ${th(Math.abs(b))} = ${th(Math.abs(c))}. The signs are ${(t < 0) === (b < 0) ? 'the same, so it is positive' : 'different, so it is negative'}: ${neg(c)}.` }; },

  /* Ice Mountain Climb */
  lt3a() { const h = R(1, 12), add = R(2, 5), wrap = x => ((x - 1) % 12 + 12) % 12 + 1, c = wrap(h + add), f = x => `${x} o'clock`;
    return { q: `It is ${h} o'clock. What time will it be ${add} hours later?`, o: fourS(f(c), [f(wrap(h - add)), f(wrap(h + add + 1)), f(wrap(h + add - 1)), f(wrap(add))]), hint: 'Count on around the clock. After 12 comes 1.', why: `Counting ${add} hours on from ${h} o'clock gives ${c} o'clock.` }; },
  lt3b() { const h = R(1, 10), m = pick([15, 30, 45]), p = x => String(x).padStart(2, '0');
    return { q: `A climb starts at ${h}:00 and takes ${m} minutes. When does it finish?`, o: fourS(`${h}:${m}`, [`${h + 1}:${m}`, `${h}:${p(m === 45 ? 15 : m + 15)}`, `${h + 1}:00`, `${h}:${p(m / 3 | 0)}`]), hint: 'Count on the minutes from the start.', why: `${h}:00 + ${m} minutes = ${h}:${m}.` }; },
  mc4a() { const m = R(1, 4), cm = R(5, 95), c = m * 100 + cm;
    return { q: `${m} m ${cm} cm = ? cm`, o: four(c, [m * 10 + cm, m + cm, m * 1000 + cm, c + 100], v => th(v) + ' cm'), hint: '1 m = 100 cm.', why: `${m} × 100 + ${cm} = ${c} cm.` }; },
  mc4b() { let t = R(105, 495); if (t % 100 === 0) t += 7; if (t % 10 === 0) t += 3; const M = Math.floor(t / 100), cm = t % 100;
    return { q: `A tall ice blade is ${t} cm. What is that in metres and centimetres?`, o: fourS(`${M} m ${cm} cm`, [`${Math.floor(t / 10)} m ${t % 10} cm`, `${M + 1} m ${cm} cm`, `${cm} m ${M} cm`, `${M} m ${cm + 10} cm`]), hint: 'Every 100 cm makes 1 metre.', why: `${t} cm = ${M * 100} cm + ${cm} cm = ${M} m ${cm} cm.` }; },
  mm5a() { const cm = R(2, 40), c = cm * 10;
    return { q: `${cm} cm = ? mm`, o: four(c, [cm * 100, cm, c + 10, cm / 10], v => dec(v) + ' mm'), hint: '1 cm = 10 mm.', why: `${cm} × 10 = ${c} mm.` }; },
  mm5b() { let mm = R(12, 480); if (mm % 10 === 0) mm += 3; const c = mm / 10;
    return { q: `A crack in the ice is ${mm} mm long. How many centimetres is that?`, o: four(c, [mm * 10, mm / 100, mm, c + 1], v => dec(v) + ' cm'), hint: 'Divide by 10 to change mm to cm.', why: `${mm} ÷ 10 = ${dec(c)} cm.` }; },
  at6a() { const b = 2 * R(2, 9), h = R(2, 12), c = b * h / 2;
    return { q: `A triangle has base ${b} cm and height ${h} cm. What is its area?`, o: four(c, [b * h, b + h, (b + h) * 2, c + b], v => th(v) + ' cm²'), hint: 'Area = base × height ÷ 2.', why: `${b} × ${h} ÷ 2 = ${c} cm².` }; },
  at6b() { const h = R(2, 12), b = 2 * R(2, 8), A = b * h / 2;
    return { q: `A triangle has an area of ${A} cm² and a base of ${b} cm. What is its height?`, o: four(h, [A / b, A * 2, A - b, h * 2], v => dec(v) + ' cm'), hint: 'Area × 2 ÷ base = height.', why: `${A} × 2 = ${A * 2}, and ${A * 2} ÷ ${b} = ${h} cm.` }; },
  au7a() { const a = R(2, 9), c = a * 10000;
    return { q: `${a} m² = ? cm²`, o: four(c, [a * 100, a * 1000, a * 1000000, a * 100000], v => th(v) + ' cm²'), hint: '1 m² = 100 cm × 100 cm.', why: `1 m² = 10,000 cm², so ${a} m² = ${th(c)} cm².` }; },
  au7b() { const cm2 = R(1, 9) * 5000, c = cm2 / 10000;
    return { q: `A solar panel is ${th(cm2)} cm². How many square metres is that?`, o: four(c, [cm2 / 100, cm2 / 1000, cm2 / 100000, c * 10], v => dec(v) + ' m²'), hint: 'Divide by 10,000 to change cm² to m².', why: `${th(cm2)} ÷ 10,000 = ${dec(c)} m².` }; },

  /* Bladed Ice Drive */
  ml3a() { const names = ['white', 'pink', 'grey', 'blue']; let v; do v = names.map(() => R(2, 12)); while (new Set(v).size < 4); const most = pick([true, false]), tgt = most ? Math.max(...v) : Math.min(...v), c = names[v.indexOf(tgt)];
    return { q: `Ice samples sorted by colour: ${names.map((n, i) => `${n} ${v[i]}`).join(', ')}. Which colour had the ${most ? 'most' : 'least'}?`, o: fourW(c, names), hint: most ? 'Find the biggest number.' : 'Find the smallest number.', why: `${c[0].toUpperCase() + c.slice(1)} had ${tgt}, the ${most ? 'biggest' : 'smallest'} count.` }; },
  ml3b() { const A = pick([['penguin stickers', 'robot stickers'], ['white rocks', 'pink rocks'], ['star coins', 'moon coins']]); let x = R(6, 20), y = R(2, 15); if (y >= x) [x, y] = [y + 3, x]; const c = x - y;
    return { q: `A cadet has ${x} ${A[0]} and ${y} ${A[1]}. How many more ${A[0]} than ${A[1]}?`, o: four(c, [x + y, c + 1, c - 1, x]), hint: 'How many more means subtract.', why: `${x} − ${y} = ${c}.` }; },
  oc4a() { const n = R(3, 10);
    return { q: `A spinner has ${n} equal parts numbered 1 to ${n}. How many possible outcomes are there?`, o: four(n, [n - 1, n + 1, 2, n * 2]), hint: 'Each number is one outcome.', why: `It can land on any of the ${n} numbers, so there are ${n} outcomes.` }; },
  oc4b() { let r = R(1, 9), b = R(1, 9); if (r === b) b = r === 9 ? 2 : r + 2; const more = r > b ? 'red' : 'blue', less = more === 'red' ? 'blue' : 'red';
    return { q: `A bag has ${r} red and ${b} blue counters. Which colour are you more likely to pick?`, o: [more, less, 'both equally likely', 'green'], hint: 'More counters means more chances.', why: `There are more ${more} counters (${Math.max(r, b)} compared with ${Math.min(r, b)}).` }; },
  rg5a() { const n = R(5, 6); let d; do d = Array.from({ length: n }, () => R(3, 60)); while (new Set(d).size < n); const mx = Math.max(...d), mn = Math.min(...d), c = mx - mn;
    return { q: `Ice blade heights (m): ${d.join(', ')}. What is the range?`, o: four(c, [mx, mn, c + 1, mx + mn]), hint: 'Largest minus smallest.', why: `${mx} − ${mn} = ${c}.` }; },
  rg5b() { const s = R(4, 30), r = R(5, 40), c = s + r;
    return { q: `A data set has a range of ${r}. The smallest value is ${s}. What is the largest value?`, o: four(c, [r - s, r, s, c + 1, c - 1]), hint: 'Largest = smallest + range.', why: `${s} + ${r} = ${c}.` }; },
  pz6a() { const N = pick([20, 40, 60, 80, 100, 120, 200]), F = pick([['a half', 2, 1], ['a quarter', 4, 1], ['a fifth', 5, 1], ['a tenth', 10, 1], ['three quarters', 4, 3]]), c = N / F[1] * F[2], what = pick(['chose Pluto', 'chose Neptune', 'chose Mars']);
    return { q: `A pie chart shows the favourite worlds of ${N} cadets. The slice for cadets who ${what} is ${F[0]} of the circle. How many cadets is that?`, o: four(c, [N - c, c * 2, N / F[1] + 1, F[1]]), hint: `Find ${F[0]} of ${N}.`, why: `${F[0][0].toUpperCase() + F[0].slice(1)} of ${N} = ${c}.` }; },
  pz6b() { const p = pick([10, 20, 25, 30, 40, 50, 75]), c = p * 360 / 100;
    return { q: `A pie chart slice is ${p}% of the whole circle. What is its angle?`, o: four(c, [p, 360 - c, c * 2, 180], v => th(v) + '°'), hint: 'The whole circle is 360°.', why: `${p}% of 360° = ${c}°.` }; },
  mx7a() { const n = R(3, 5), m = R(4, 20), tot = n * m; let d, last; do { d = Array.from({ length: n - 1 }, () => R(Math.max(1, m - 8), m + 8)); last = tot - d.reduce((a, b) => a + b, 0); } while (last < 1 || last > 40);
    return { q: `The mean of ${n} scores is ${m}. ${n - 1 === 2 ? 'Two' : n - 1 === 3 ? 'Three' : 'Four'} of the scores are ${d.join(', ')}. What is the missing score?`, o: four(last, [m, tot, last + n, tot - last]), hint: 'Total = mean × how many. Then subtract the scores you know.', why: `${m} × ${n} = ${tot}. ${tot} − ${d.reduce((a, b) => a + b, 0)} = ${last}.` }; },
  mx7b() { const n = R(3, 9), m = R(4, 25), c = n * m;
    return { q: `${n} rover runs had a mean time of ${m} minutes. What was the total time?`, o: four(c, [n + m, m, c + n, c - m], v => th(v) + ' min'), hint: 'Total = mean × how many.', why: `${m} × ${n} = ${c} minutes.` }; },

  /* Charon Jet Run */
  mi3a() { const a = R(3, 40), b = R(2, 40), t = a + b;
    return { q: `${a} + ? = ${t}`, o: four(b, [t, a, t + a, b + 1, b - 1]), hint: `${a} and what make ${t}?`, why: `${t} − ${a} = ${b}.` }; },
  mi3b() { const a = R(2, 40), b = R(3, 40), t = a + b;
    return { q: `${t} − ? = ${b}`, o: four(a, [t + b, b, a + 1, a - 1]), hint: `What do you take from ${t} to leave ${b}?`, why: `${t} − ${b} = ${a}, so ${t} − ${a} = ${b}.` }; },
  fl4a() { const d = R(1, 6), side = pick(['left', 'right']), other = side === 'left' ? 'right' : 'left';
    return { q: `A shape is ${d} square${d > 1 ? 's' : ''} to the ${side} of a mirror line. It is reflected in the line. Where is its image?`, o: fourS(`${d} square${d > 1 ? 's' : ''} to the ${other}`, [`${d} square${d > 1 ? 's' : ''} to the ${side}`, `${d * 2} squares to the ${other}`, `${d + 1} squares to the ${other}`, 'on the mirror line']), hint: 'A reflection is the same distance from the line, on the other side.', why: `The image is ${d} square${d > 1 ? 's' : ''} from the line, on the ${other}.` }; },
  fl4b() { const k = pick([['flip', 'reflection'], ['slide', 'translation'], ['turn', 'rotation']]);
    return { q: `What is the maths word for a ${k[0]}?`, o: fourW(k[1], ['reflection', 'translation', 'rotation', 'enlargement']), hint: 'Slide = translation, flip = reflection, turn = rotation.', why: `A ${k[0]} is a ${k[1]}.` }; },
  pg5a() { const P = [[3, 'triangle'], [4, 'quadrilateral'], [5, 'pentagon'], [6, 'hexagon'], [7, 'heptagon'], [8, 'octagon'], [10, 'decagon']], s = pick(P);
    return { q: `A polygon with ${s[0]} sides is called a…`, o: fourW(s[1], P.map(x => x[1])), hint: 'Look for number clues: pent = 5, hex = 6, oct = 8, dec = 10.', why: `A ${s[1]} has ${s[0]} sides.` }; },
  pg5b() { const P = [[5, 'pentagon'], [6, 'hexagon'], [7, 'heptagon'], [8, 'octagon'], [10, 'decagon'], [4, 'quadrilateral']], s = pick(P);
    return { q: `How many sides does a ${s[1]} have?`, o: four(s[0], [s[0] + 1, s[0] - 1, s[0] + 2, s[0] * 2]), hint: 'pent = 5, hex = 6, hept = 7, oct = 8, dec = 10, quad = 4.', why: `A ${s[1]} has ${s[0]} sides.` }; },
  tr6a() { const x = R(-5, 5), y = R(-5, 5), dx = nz(-4, 4), dy = nz(-4, 4), X = x + dx, Y = y + dy;
    const mv = `${Math.abs(dx)} ${dx > 0 ? 'right' : 'left'} and ${Math.abs(dy)} ${dy > 0 ? 'up' : 'down'}`;
    return { q: `The point ${pt(x, y)} is moved ${mv}. Where does it end up?`, o: fourS(pt(X, Y), [pt(x - dx, y - dy), pt(x + dy, y + dx), pt(X, y - dy), pt(x - dx, Y), pt(Y, X)]), hint: 'Right and left change x. Up and down change y.', why: `x: ${neg(x)} ${dx > 0 ? '+' : '−'} ${Math.abs(dx)} = ${neg(X)}. y: ${neg(y)} ${dy > 0 ? '+' : '−'} ${Math.abs(dy)} = ${neg(Y)}. So ${pt(X, Y)}.` }; },
  tr6b() { const x = R(-4, 4), y = R(-4, 4); let dx = nz(-5, 5), dy = nz(-5, 5); if (Math.abs(dx) === Math.abs(dy)) dy = dy > 0 ? dy + (dy < 5 ? 1 : -1) : dy - (dy > -5 ? 1 : -1);
    const d = (a, b) => `${Math.abs(a)} ${a > 0 ? 'right' : 'left'} and ${Math.abs(b)} ${b > 0 ? 'up' : 'down'}`;
    return { q: `A point moves from ${pt(x, y)} to ${pt(x + dx, y + dy)}. Describe the translation.`, o: fourS(d(dx, dy), [d(-dx, dy), d(dx, -dy), d(-dx, -dy), d(dy, dx)]), hint: 'Compare the x values, then the y values.', why: `x changes by ${dx > 0 ? '+' : '−'}${Math.abs(dx)} and y changes by ${dy > 0 ? '+' : '−'}${Math.abs(dy)}, so ${d(dx, dy)}.` }; },
  og7a() { const m = R(2, 5), b = nz(-4, 6), f = x => m * x + b, rule = `y = ${m}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}`, x = R(0, 5), on = (X, Y) => Y === f(X);
    const c = [x, f(x)], cands = [[x, f(x) + 1], [x + 1, f(x)], [f(x), x], [x, f(x) - 1], [x + 2, f(x) + 1]].filter(p => !on(...p)).map(p => pt(...p));
    return { q: `Which point lies on the line ${rule}?`, o: fourS(pt(...c), cands), hint: 'Put the x value into the rule and check the y value matches.', why: `When x = ${x}, y = ${m} × ${x} ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${neg(f(x))}, so ${pt(...c)} is on the line.` }; },
  og7b() { const m = R(2, 6), b = nz(-5, 7), x = R(-3, 6), c = m * x + b, rule = `y = ${m}x ${b < 0 ? '−' : '+'} ${Math.abs(b)}`;
    return { q: `For ${rule}, what is y when x = ${neg(x)}?`, o: four(c, [m * x, m + x + b, m * (x + b), c + m, b], neg, true), hint: `Multiply ${neg(x)} by ${m}, then ${b < 0 ? 'subtract' : 'add'} ${Math.abs(b)}.`, why: `${m} × ${neg(x)} = ${neg(m * x)}, then ${b < 0 ? '−' : '+'} ${Math.abs(b)} = ${neg(c)}.` }; },
});
