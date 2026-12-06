// Saturn maths (Titan Base): Dragonfly Flight (length, perimeter and area), Methane Lake Zipline (capacity, volume and rates),
// Dune Buggy Run (data and chance) and Huygens Trail (place value and decimals). Years 3 to 7.
// Every answer is calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { big, table, chain } from './vis.js';
import { R, pick, shuffle, th, gcd, four, fourW, dec, money } from './mtools.js';

const fs = (n, d) => `${n}/${d}`;
const simp = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
const fourS = (c, cands) => { const out = [c]; for (const x of cands) if (x && !out.includes(x) && out.length < 4) out.push(x); return out; };
const PLACE = ['ones', 'tens', 'hundreds', 'thousands', 'ten thousands'];

Object.assign(MATHS_LESSONS, {
  /* ---------- Dragonfly Flight: length, perimeter and area ---------- */
  'm3-units': { subj: 'maths', year: 3, title: 'Choosing cm, m or km', ac: 'AC v9 Year 3 Mathematics: Measurement (measure and compare lengths using metric units)', zone: 'dragonfly',
    steps: [
      { t: 'Use <b>centimetres (cm)</b> for small things, like a pencil. Use <b>metres (m)</b> for bigger things, like a room. Use <b>kilometres (km)</b> for long distances, like a trip to another town.', vis: table([['Unit', 'Good for'], ['cm', 'a pencil, a book'], ['m', 'a classroom, a pool'], ['km', 'a drive to the beach']]) },
      { t: '100 cm = 1 m and 1,000 m = 1 km.', vis: chain(['100 cm', '1 m', '1,000 m', '1 km']) },
      { t: 'A door is about 2 m tall. Your finger is about 1 cm wide.', vis: big('🚪 about 2 m · ☝️ about 1 cm') },
    ], gens: ['un3a', 'un3b'] },
  'm4-perimrect': { subj: 'maths', year: 4, title: 'Perimeter of rectangles', ac: 'AC v9 Year 4 Mathematics: Measurement (perimeter of shapes)', zone: 'dragonfly',
    steps: [
      { t: 'The <b>perimeter</b> is the distance all the way around the outside of a shape.', vis: big('➡️⬇️⬅️⬆️') },
      { t: 'A rectangle has two lengths and two widths. A landing pad 8 m by 5 m has perimeter 8 + 5 + 8 + 5 = <b>26 m</b>.', vis: big('8 + 5 + 8 + 5 = 26 m') },
      { t: 'Shortcut: add the length and width, then double it. (8 + 5) × 2 = 26.', vis: big('(8 + 5) × 2 = 26') },
    ], gens: ['pe4a', 'pe4b'] },
  'm5-perimmissing': { subj: 'maths', year: 5, title: 'Finding a missing side', ac: 'AC v9 Year 5 Mathematics: Measurement (solve problems involving perimeter)', zone: 'dragonfly',
    steps: [
      { t: 'If you know the perimeter of a rectangle and one side, you can find the other side.', vis: big('perimeter 30 m, length 9 m, width ?') },
      { t: 'Halve the perimeter to get one length + one width: 30 ÷ 2 = 15.', vis: big('30 ÷ 2 = 15') },
      { t: 'Then take away the length: 15 − 9 = <b>6 m</b>. Check: 9 + 6 + 9 + 6 = 30 ✅', vis: big('15 − 9 = 6 m') },
    ], gens: ['pm5a', 'pm5b'] },
  'm6-lengthdec': { subj: 'maths', year: 6, title: 'Converting lengths with decimals', ac: 'AC v9 Year 6 Mathematics: Measurement (convert between common metric units using decimals)', zone: 'dragonfly',
    steps: [
      { t: '10 mm = 1 cm, 100 cm = 1 m, 1,000 m = 1 km.', vis: chain(['mm', '×10', 'cm', '×100', 'm', '×1000', 'km']) },
      { t: 'Big unit to small unit: <b>multiply</b>. 2.4 m = 2.4 × 100 = <b>240 cm</b>.', vis: big('2.4 m = 240 cm') },
      { t: 'Small unit to big unit: <b>divide</b>. 3,750 m = 3,750 ÷ 1,000 = <b>3.75 km</b>.', vis: big('3,750 m = 3.75 km') },
    ], gens: ['ld6a', 'ld6b'] },
  'm7-areapar': { subj: 'maths', year: 7, title: 'Area of parallelograms and triangles', ac: 'AC v9 Year 7 Mathematics: Measurement (area of triangles and parallelograms)', zone: 'dragonfly',
    steps: [
      { t: 'A <b>parallelogram</b> can be cut and moved to make a rectangle, so its area is <b>base × perpendicular height</b>.', vis: big('▱ ➜ ▭ · A = b × h') },
      { t: 'Use the <b>perpendicular</b> height (at right angles to the base), not the slanting side.', vis: big('b = 9 m, h = 4 m ➜ 36 m²') },
      { t: 'A <b>triangle</b> is half a parallelogram: A = ½ × b × h. Base 10 m, height 6 m: ½ × 10 × 6 = <b>30 m²</b>.', vis: big('½ × 10 × 6 = 30 m²') },
    ], gens: ['ap7a', 'ap7b'] },

  /* ---------- Methane Lake Zipline: capacity, volume and rates ---------- */
  'm3-litres': { subj: 'maths', year: 3, title: 'Litres and millilitres', ac: 'AC v9 Year 3 Mathematics: Measurement (capacity using metric units)', zone: 'lake',
    steps: [
      { t: '<b>Capacity</b> is how much a container holds. Big amounts are measured in <b>litres (L)</b>. Small amounts are measured in <b>millilitres (mL)</b>.', vis: big('🪣 L · 🥄 mL') },
      { t: '1 litre = <b>1,000 mL</b>. A teaspoon holds about 5 mL. A milk carton often holds 1 L or 2 L.', vis: table([['Container', 'Unit'], ['bath', 'L'], ['cup', 'mL'], ['teaspoon', 'mL'], ['bucket', 'L']]) },
      { t: 'Half a litre is 500 mL. A quarter of a litre is 250 mL.', vis: big('½ L = 500 mL · ¼ L = 250 mL') },
    ], gens: ['li3a', 'li3b'] },
  'm4-capconv': { subj: 'maths', year: 4, title: 'Converting litres and millilitres', ac: 'AC v9 Year 4 Mathematics: Measurement (convert between units of capacity)', zone: 'lake',
    steps: [
      { t: '1 L = 1,000 mL. To change litres to millilitres, multiply by 1,000.', vis: big('3 L = 3,000 mL') },
      { t: 'To change millilitres to litres, divide by 1,000: 4,000 mL = <b>4 L</b>.', vis: big('4,000 mL = 4 L') },
      { t: 'Mixed amounts: 2 L 300 mL = 2,000 + 300 = <b>2,300 mL</b>.', vis: big('2 L 300 mL = 2,300 mL') },
    ], gens: ['cc4a', 'cc4b'] },
  'm5-volcubes': { subj: 'maths', year: 5, title: 'Volume by counting cubes', ac: 'AC v9 Year 5 Mathematics: Measurement (volume of rectangular prisms using cubes)', zone: 'lake',
    steps: [
      { t: '<b>Volume</b> is how much space an object takes up. We can measure it in cubes.', vis: big('🧊 = 1 cube') },
      { t: 'Count the cubes in <b>one layer</b>: 4 long and 3 wide = 12 cubes.', vis: big('4 × 3 = 12 per layer') },
      { t: 'Then multiply by the number of <b>layers</b>: 12 × 5 layers = <b>60 cubes</b>.', vis: big('12 × 5 = 60 cubes') },
    ], gens: ['vc5a', 'vc5b'] },
  'm6-cm3ml': { subj: 'maths', year: 6, title: 'Volume and capacity: cm³ and mL', ac: 'AC v9 Year 6 Mathematics: Measurement (connect volume and capacity)', zone: 'lake',
    steps: [
      { t: 'A cube 1 cm on each side has a volume of <b>1 cubic centimetre (1 cm³)</b>. It holds exactly <b>1 mL</b>.', vis: big('1 cm³ = 1 mL') },
      { t: 'So a box 10 cm × 10 cm × 10 cm = 1,000 cm³ holds <b>1,000 mL = 1 L</b>.', vis: big('1,000 cm³ = 1 L') },
      { t: 'A tank 20 cm × 10 cm × 15 cm has volume 3,000 cm³, so it holds <b>3 L</b>.', vis: big('3,000 cm³ = 3 L') },
    ], gens: ['cm6a', 'cm6b'] },
  'm7-unitary': { subj: 'maths', year: 7, title: 'The unitary method', ac: 'AC v9 Year 7 Mathematics: Number (rates and ratios, unitary method)', zone: 'lake',
    steps: [
      { t: 'The <b>unitary method</b> finds the value of <b>one</b> first, then scales up.', vis: big('5 ➜ 1 ➜ 8') },
      { t: '5 fuel cells cost $40. One costs $40 ÷ 5 = $8.', vis: big('$40 ÷ 5 = $8 each') },
      { t: 'So 8 cells cost 8 × $8 = <b>$64</b>.', vis: big('8 × $8 = $64') },
    ], gens: ['ua7a', 'ua7b'] },

  /* ---------- Dune Buggy Run: data and chance ---------- */
  'm3-tally': { subj: 'maths', year: 3, title: 'Tally marks', ac: 'AC v9 Year 3 Mathematics: Statistics (collect and record data with tallies)', zone: 'dunes',
    steps: [
      { t: 'A <b>tally</b> records things as you count them. Each mark is 1. The fifth mark goes <b>across</b> the other four to make a group of 5.', vis: big('|||| crossed = 5') },
      { t: 'To read a tally, count the groups of 5, then add the single marks.', vis: big('𝍸 𝍸 ||| = 5 + 5 + 3 = 13') },
      { t: 'Tallies make it easy to count things that are moving, like buggies driving past.', vis: big('🏎️ ➜ |') },
    ], gens: ['ta3a', 'ta3b'] },
  'm4-datatable': { subj: 'maths', year: 4, title: 'Reading data tables', ac: 'AC v9 Year 4 Mathematics: Statistics (interpret data in tables and graphs)', zone: 'dunes',
    steps: [
      { t: 'A <b>data table</b> puts information in rows and columns so it is easy to compare.', vis: table([['Buggy', 'Laps'], ['Red', '12'], ['Blue', '8'], ['Gold', '15']]) },
      { t: 'To find the <b>most</b>, look for the biggest number. Gold did the most laps.', vis: big('Gold: 15 🏆') },
      { t: 'To find a <b>difference</b>, subtract: Gold did 15 − 8 = <b>7</b> more laps than Blue.', vis: big('15 − 8 = 7') },
    ], gens: ['dt4a', 'dt4b'] },
  'm5-expected': { subj: 'maths', year: 5, title: 'Expected results in chance experiments', ac: 'AC v9 Year 5 Mathematics: Probability (conduct chance experiments and compare results)', zone: 'dunes',
    steps: [
      { t: 'A coin has 2 equal sides. If you flip it 100 times, you would <b>expect</b> about 50 heads.', vis: big('🪙 1/2 × 100 ≈ 50') },
      { t: 'A fair dice has 6 sides. Roll it 60 times and you would expect each number about 60 ÷ 6 = <b>10</b> times.', vis: big('🎲 60 ÷ 6 = 10') },
      { t: 'Real results are <b>close to</b> the expected number, but rarely exactly the same. That is chance!', vis: big('expected 10 · got 8, 12, 9…') },
    ], gens: ['ex5a', 'ex5b'] },
  'm6-relfreq': { subj: 'maths', year: 6, title: 'Experimental chance', ac: 'AC v9 Year 6 Mathematics: Probability (compare observed frequencies with expected)', zone: 'dunes',
    steps: [
      { t: 'The <b>relative frequency</b> is how often something happened out of all the trials: <b>times it happened ÷ total trials</b>.', vis: big('heads 13 times out of 20 ➜ 13/20') },
      { t: 'You can write it as a fraction, a decimal or a percentage: 13/20 = 0.65 = 65%.', vis: big('13/20 = 0.65 = 65%') },
      { t: 'More trials usually give results closer to the theoretical chance.', vis: big('20 trials ➜ 1,000 trials 📈') },
    ], gens: ['rf6a', 'rf6b'] },
  'm7-probfrac': { subj: 'maths', year: 7, title: 'Probability as a fraction', ac: 'AC v9 Year 7 Mathematics: Probability (sample spaces and probability of events)', zone: 'dunes',
    steps: [
      { t: 'When all outcomes are equally likely, <b>P(event) = favourable outcomes ÷ total outcomes</b>.', vis: big('P = favourable ÷ total') },
      { t: 'A bag has 3 red, 5 blue and 2 green pebbles. P(blue) = 5/10 = <b>1/2</b>.', vis: big('🔴🔴🔴🔵🔵🔵🔵🔵🟢🟢') },
      { t: 'Probabilities go from 0 (impossible) to 1 (certain). P(not blue) = 1 − 1/2 = 1/2.', vis: chain(['0 impossible', '1/2 even chance', '1 certain']) },
    ], gens: ['pb7a', 'pb7b'] },

  /* ---------- Huygens Trail: place value and decimals ---------- */
  'm3-expand': { subj: 'maths', year: 3, title: 'Expanding numbers', ac: 'AC v9 Year 3 Mathematics: Number (place value and partitioning to 10,000)', zone: 'huygens',
    steps: [
      { t: 'Each digit has a <b>place value</b>. In 4,327 the 4 is worth 4,000, the 3 is worth 300, the 2 is worth 20 and the 7 is worth 7.', vis: table([['Th', 'H', 'T', 'O'], ['4', '3', '2', '7']]) },
      { t: '<b>Expanded form</b> writes a number as the sum of its parts: 4,327 = 4,000 + 300 + 20 + 7.', vis: big('4,000 + 300 + 20 + 7') },
      { t: 'A zero holds a place: 5,062 = 5,000 + 60 + 2 (no hundreds).', vis: big('5,<b>0</b>62') },
    ], gens: ['xp3a', 'xp3b'] },
  'm4-ordernum': { subj: 'maths', year: 4, title: 'Ordering big numbers', ac: 'AC v9 Year 4 Mathematics: Number (order and compare numbers beyond 10,000)', zone: 'huygens',
    steps: [
      { t: 'To compare numbers, first count the <b>digits</b>. A 5-digit number is bigger than a 4-digit number.', vis: big('12,045 > 9,870') },
      { t: 'Same number of digits? Compare from the <b>left</b>, one place at a time, until the digits are different.', vis: big('46,<b>8</b>12 > 46,<b>5</b>99') },
      { t: 'Use &gt; for "greater than" and &lt; for "less than". The open side faces the bigger number.', vis: big('🐊 eats the bigger number') },
    ], gens: ['on4a', 'on4b'] },
  'm5-decplace': { subj: 'maths', year: 5, title: 'Tenths, hundredths and thousandths', ac: 'AC v9 Year 5 Mathematics: Number (decimal place value)', zone: 'huygens',
    steps: [
      { t: 'After the decimal point come <b>tenths</b>, then <b>hundredths</b>, then <b>thousandths</b>.', vis: table([['O', '.', 'tenths', 'hundredths', 'thousandths'], ['3', '.', '4', '5', '6']]) },
      { t: 'In 3.456, the 4 is worth 4 tenths (0.4), the 5 is worth 5 hundredths (0.05) and the 6 is worth 6 thousandths (0.006).', vis: big('3 + 0.4 + 0.05 + 0.006') },
      { t: 'Scientists measure tiny amounts this way: a pebble might be 2.375 cm wide.', vis: big('🪨 2.375 cm') },
    ], gens: ['dp5a', 'dp5b'] },
  'm6-roundtenth': { subj: 'maths', year: 6, title: 'Rounding decimals', ac: 'AC v9 Year 6 Mathematics: Number (round decimals to a given number of places)', zone: 'huygens',
    steps: [
      { t: 'To round to <b>one decimal place</b> (the nearest tenth), look at the <b>hundredths</b> digit.', vis: big('4.3<b>7</b> ➜ 4.4') },
      { t: '5 or more: round <b>up</b>. 4 or less: round <b>down</b> (keep the tenths digit).', vis: table([['Number', 'Look at', 'Rounded'], ['4.37', '7 (up)', '4.4'], ['8.12', '2 (down)', '8.1']]) },
      { t: 'Careful with 9s: 2.96 rounds up to <b>3.0</b>.', vis: big('2.96 ➜ 3.0') },
    ], gens: ['rt6a', 'rt6b'] },
  'm7-decdiv': { subj: 'maths', year: 7, title: 'Dividing decimals', ac: 'AC v9 Year 7 Mathematics: Number (four operations with decimals)', zone: 'huygens',
    steps: [
      { t: 'To divide a decimal by a whole number, divide as normal and keep the decimal point in line: 8.4 ÷ 4 = <b>2.1</b>.', vis: big('8.4 ÷ 4 = 2.1') },
      { t: 'To divide <b>by</b> a decimal, multiply both numbers by 10 (or 100) until you divide by a whole number. The answer stays the same.', vis: big('6 ÷ 0.3 = 60 ÷ 3 = 20') },
      { t: 'Check by multiplying back: 20 × 0.3 = 6 ✅', vis: big('✅') },
    ], gens: ['dd7a', 'dd7b'] },
});

Object.assign(GENS, {
  /* Dragonfly Flight */
  un3a() { const it = pick([['the length of a pencil', 'cm'], ['the width of a fingernail', 'cm'], ['the length of a swimming pool', 'm'], ['the height of a door', 'm'], ['the length of a football field', 'm'], ['the distance from Brisbane to Sydney', 'km'], ['the length of a long car trip', 'km'], ['the length of an ant', 'mm'], ['the length of a book', 'cm'], ['the height of a gum tree', 'm']]);
    return { q: `Which unit is best for measuring ${it[0]}?`, o: fourW(it[1], ['mm', 'cm', 'm', 'km']), hint: 'Small things: mm or cm. Rooms and pools: m. Long trips: km.', why: `${it[0][0].toUpperCase() + it[0].slice(1)} is best measured in ${it[1]}.` }; },
  un3b() { const m = R(2, 9), c = m * 100, back = Math.random() < 0.5;
    return back ? { q: `How many metres is ${th(c)} cm?`, o: four(m, [c, m * 10, c / 1000, m + 1], v => th(v) + ' m'), hint: '100 cm = 1 m.', why: `${th(c)} ÷ 100 = ${m} m.` }
      : { q: `How many centimetres are in ${m} m?`, o: four(c, [m * 10, m * 1000, c + 10, m], v => th(v) + ' cm'), hint: '1 m = 100 cm.', why: `${m} × 100 = ${th(c)} cm.` }; },
  pe4a() { const l = R(3, 20), w = R(2, l), c = 2 * (l + w);
    return { q: `A landing pad is a rectangle ${l} m long and ${w} m wide. What is its perimeter?`, o: four(c, [l * w, l + w, c + 2, 4 * l], v => v + ' m'), hint: 'Add all four sides.', why: `${l} + ${w} + ${l} + ${w} = ${c} m.` }; },
  pe4b() { const s = R(3, 15), c = 4 * s;
    return { q: `A square helipad has sides of ${s} m. What is the perimeter?`, o: four(c, [s * s, 2 * s, c + 4, s + 4], v => v + ' m'), hint: 'A square has 4 equal sides.', why: `4 × ${s} = ${c} m.` }; },
  pm5a() { const l = R(6, 25), w = R(2, l - 1), P = 2 * (l + w);
    return { q: `A rectangle has a perimeter of ${P} m and a length of ${l} m. What is its width?`, o: four(w, [P - l, P / 2, P - 2 * l, w + 1], v => v + ' m'), hint: `Halve the perimeter, then take away the length.`, why: `${P} ÷ 2 = ${P / 2}. ${P / 2} − ${l} = ${w} m.` }; },
  pm5b() { const s = R(3, 30), P = 4 * s;
    return { q: `A square fence has a perimeter of ${P} m. How long is each side?`, o: four(s, [P / 2, P - 4, s * 2, s + 1], v => v + ' m'), hint: 'A square has 4 equal sides.', why: `${P} ÷ 4 = ${s} m.` }; },
  ld6a() { const t = pick([['m', 'cm', 100], ['km', 'm', 1000], ['cm', 'mm', 10]]); const x = R(11, 99) / 10, c = +(x * t[2]).toFixed(3);
    return { q: `Convert ${dec(x)} ${t[0]} to ${t[1]}.`, o: four(c, [x * t[2] / 10, x * t[2] * 10, x + t[2], c + 1], v => th(v) + ' ' + t[1]), hint: `1 ${t[0]} = ${th(t[2])} ${t[1]}. Big to small: multiply.`, why: `${dec(x)} × ${th(t[2])} = ${th(c)} ${t[1]}.` }; },
  ld6b() { const t = pick([['m', 'km', 1000], ['cm', 'm', 100], ['mm', 'cm', 10]]); const n = R(105, 9999), c = +(n / t[2]).toFixed(4);
    return { q: `Convert ${th(n)} ${t[0]} to ${t[1]}.`, o: four(c, [n * t[2], c * 10, c / 10, +(c + 1).toFixed(4)], v => th(v) + ' ' + t[1]), hint: `${th(t[2])} ${t[0]} = 1 ${t[1]}. Small to big: divide.`, why: `${th(n)} ÷ ${th(t[2])} = ${th(c)} ${t[1]}.` }; },
  ap7a() { const b = R(3, 15), h = R(2, 12), s = h + R(1, 4), c = b * h;
    return { q: `A parallelogram has a base of ${b} m, a perpendicular height of ${h} m and a slanting side of ${s} m. What is its area?`, o: four(c, [b * s, c / 2, 2 * (b + s), c + b], v => th(v) + ' m²'), hint: 'Area = base × perpendicular height. Ignore the slanting side.', why: `${b} × ${h} = ${c} m².` }; },
  ap7b() { const b = R(2, 10) * 2, h = R(3, 14), c = b * h / 2;
    return { q: `A triangle has a base of ${b} cm and a perpendicular height of ${h} cm. What is its area?`, o: four(c, [b * h, b + h, c + h, (b + h) / 2], v => th(v) + ' cm²'), hint: 'Area = ½ × base × height.', why: `½ × ${b} × ${h} = ${c} cm².` }; },

  /* Methane Lake Zipline */
  li3a() { const it = pick([['a bathtub', 'L'], ['a swimming pool', 'L'], ['a bucket', 'L'], ['a teaspoon', 'mL'], ['a cup of tea', 'mL'], ['a medicine spoon', 'mL'], ['a water tank', 'L'], ['a small juice box', 'mL']]);
    return { q: `Would you measure how much ${it[0]} holds in litres (L) or millilitres (mL)?`, o: it[1] === 'L' ? ['litres (L)', 'millilitres (mL)', 'centimetres (cm)', 'kilograms (kg)'] : ['millilitres (mL)', 'litres (L)', 'centimetres (cm)', 'kilograms (kg)'], hint: 'Big amounts in L, small amounts in mL.', why: `${it[0][0].toUpperCase() + it[0].slice(1)} holds ${it[1] === 'L' ? 'a large amount, so use litres' : 'a small amount, so use millilitres'}.` }; },
  li3b() { const f = pick([['half a litre', 500], ['a quarter of a litre', 250], ['three quarters of a litre', 750], ['1 litre', 1000], ['2 litres', 2000]]);
    return { q: `How many millilitres are in ${f[0]}?`, o: four(f[1], [f[1] / 10, f[1] * 10, f[1] + 250, 100], v => th(v) + ' mL'), hint: '1 L = 1,000 mL.', why: `${f[0][0].toUpperCase() + f[0].slice(1)} = ${th(f[1])} mL.` }; },
  cc4a() { const L = R(1, 9), m = pick([0, 100, 250, 300, 450, 500, 750, 800]), c = L * 1000 + m;
    return { q: `Write ${L} L${m ? ` ${m} mL` : ''} in millilitres.`, o: four(c, [L * 100 + m, L + m, c * 10, L * 1000 + m * 10], v => th(v) + ' mL'), hint: '1 L = 1,000 mL.', why: `${L} × 1,000 = ${th(L * 1000)}${m ? `, plus ${m} = ${th(c)}` : ''} mL.` }; },
  cc4b() { const c = R(2, 12), mL = c * 1000;
    return { q: `A tank holds ${th(mL)} mL of liquid methane. How many litres is that?`, o: four(c, [mL / 100, mL / 10, c + 10, c * 100], v => th(v) + ' L'), hint: 'Divide by 1,000.', why: `${th(mL)} ÷ 1,000 = ${c} L.` }; },
  vc5a() { const l = R(2, 6), w = R(2, 5), h = R(2, 5), c = l * w * h;
    return { q: `A box is filled with cubes: ${l} cubes long, ${w} cubes wide and ${h} layers high. How many cubes?`, o: four(c, [l * w + h, l + w + h, l * w, c + l * w]), hint: 'Find the cubes in one layer, then multiply by the layers.', why: `${l} × ${w} = ${l * w} per layer. ${l * w} × ${h} = ${c} cubes.` }; },
  vc5b() { const per = R(6, 20), h = R(2, 6), c = per * h;
    return { q: `Each layer of a stack has ${per} cubes. There are ${h} layers. What is the volume?`, o: four(c, [per + h, c + per, c - per, per * (h + 1) + 1], v => v + ' cubes'), hint: 'Layers × cubes per layer.', why: `${per} × ${h} = ${c} cubes.` }; },
  cm6a() { const a = pick([5, 10, 20, 25]), b = pick([10, 20, 40]), c = pick([10, 15, 20, 30]); const V = a * b * c;
    return { q: `A tank is ${a} cm × ${b} cm × ${c} cm. How many litres does it hold?`, o: four(V / 1000, [V / 100, V, V / 10000, a + b + c], v => th(v) + ' L'), hint: 'Find the volume in cm³, then 1,000 cm³ = 1 L.', why: `${a} × ${b} × ${c} = ${th(V)} cm³ = ${th(V)} mL = ${th(V / 1000)} L.` }; },
  cm6b() { const v = R(2, 9) * 100 + pick([0, 50]);
    return { q: `A container has a volume of ${th(v)} cm³. How many millilitres does it hold?`, o: four(v, [v / 1000, v * 10, v / 10], v2 => th(v2) + ' mL'), hint: '1 cm³ = 1 mL.', why: `1 cm³ holds 1 mL, so ${th(v)} cm³ holds ${th(v)} mL.` }; },
  ua7a() { const n = R(3, 8), each = R(3, 25), tot = n * each, m = R(2, 12); if (m === n) return GENS.ua7a();
    return { q: `${n} fuel cells cost $${tot}. How much would ${m} cost?`, o: four(m * each, [tot + m, m * tot / 10, each, m * each + each], v => '$' + th(v)), hint: 'Find the cost of one first.', why: `$${tot} ÷ ${n} = $${each} each. ${m} × $${each} = $${m * each}.` }; },
  ua7b() { const t = R(2, 6), per = R(4, 15), L = t * per, h = R(2, 10); if (h === t) return GENS.ua7b();
    return { q: `A pump moves ${L} L of methane in ${t} minutes. How much does it move in ${h} minutes?`, o: four(h * per, [L + h, L * h, per, h * per + per], v => th(v) + ' L'), hint: 'Find how much it moves in 1 minute.', why: `${L} ÷ ${t} = ${per} L per minute. ${h} × ${per} = ${h * per} L.` }; },

  /* Dune Buggy Run */
  ta3a() { const n = R(6, 28), g = Math.floor(n / 5), r = n % 5; const tally = [...Array(g)].map(() => '𝍸').join(' ') + (r ? ' ' + '|'.repeat(r) : '');
    return { q: `Buggies counted at the dune: ${tally}. How many buggies?`, o: four(n, [g * 4 + r, n + 1, n - 1, g + r]), hint: 'Each crossed group is 5. Count by 5s, then add the singles.', why: `${g} groups of 5 = ${g * 5}${r ? `, plus ${r} = ${n}` : ''}.` }; },
  ta3b() { const n = R(7, 23), g = Math.floor(n / 5), r = n % 5;
    return { q: `How do you show ${n} with tally marks?`, o: fourS(`${g} groups of 5 and ${r} single mark${r === 1 ? '' : 's'}`, [`${g + 1} groups of 5 and ${r} single mark${r === 1 ? '' : 's'}`, `${g} groups of 5 and ${r + 1} single marks`, `${n} single marks in one long row`, `${Math.max(1, g - 1)} groups of 5 and ${r + 2} single marks`]), hint: 'How many 5s fit in?', why: `${n} = ${g} × 5 + ${r}.` }; },
  dt4a() { const names = shuffle(['Red', 'Blue', 'Gold', 'Green', 'Silver']).slice(0, 4); const v = names.map(() => R(3, 30)); if (new Set(v).size < 4) return GENS.dt4a(); const mx = names[v.indexOf(Math.max(...v))];
    return { q: `Laps: ${names.map((n, i) => `${n} ${v[i]}`).join(', ')}. Which buggy did the most laps?`, o: [mx, ...names.filter(n => n !== mx)], hint: 'Find the biggest number.', why: `${mx} did ${Math.max(...v)} laps, the most.` }; },
  dt4b() { const a = R(10, 40), b = R(2, a - 1);
    return { q: `Gold did ${a} laps and Blue did ${b} laps. How many more laps did Gold do?`, o: four(a - b, [a + b, a - b + 1, a - b - 1, a]), hint: 'Subtract to find the difference.', why: `${a} − ${b} = ${a - b}.` }; },
  ex5a() { const n = pick([20, 40, 50, 60, 100, 200]);
    return { q: `You flip a fair coin ${n} times. About how many heads would you expect?`, o: four(n / 2, [n, n / 4, n / 2 + 25, 2]), hint: 'Heads is 1 of 2 equally likely outcomes.', why: `Half of ${n} is ${n / 2}.` }; },
  ex5b() { const n = pick([30, 60, 120, 180, 300, 600]);
    return { q: `You roll a fair six-sided dice ${n} times. About how many times would you expect to roll a 4?`, o: four(n / 6, [n / 4, n / 2, n / 3, 6]), hint: 'Each number has a 1 in 6 chance.', why: `${n} ÷ 6 = ${n / 6}.` }; },
  rf6a() { const t = pick([10, 20, 25, 50]), h = R(1, t - 1); const pct = h / t * 100;
    return { q: `A spinner landed on blue ${h} times out of ${t} spins. What is the relative frequency of blue as a percentage?`, o: four(pct, [h, 100 - pct, pct + 10, t - h], v => th(v) + '%'), hint: `Work out ${h} ÷ ${t}, then × 100.`, why: `${h}/${t} = ${th(pct / 100)} = ${th(pct)}%.` }; },
  rf6b() { const t = pick([20, 40, 50, 100]), h = R(1, t - 1); const [n, d] = simp(h, t);
    return { q: `A buggy got stuck in the sand ${h} times in ${t} runs. What is the relative frequency of getting stuck, as a fraction in simplest form?`, o: fourS(fs(n, d), [fs(t - h, t), fs(h, t + h), fs(d, n), fs(n + 1, d)]), hint: 'Times it happened ÷ total, then simplify.', why: `${h}/${t} = ${fs(n, d)}.` }; },
  pb7a() { const r = R(1, 6), b = R(1, 6), g = R(1, 6), tot = r + b + g; const which = pick([['red', r], ['blue', b], ['green', g]]); const [n, d] = simp(which[1], tot);
    return { q: `A bag has ${r} red, ${b} blue and ${g} green pebbles. You pick one without looking. What is P(${which[0]})?`, o: fourS(fs(n, d), [fs(which[1], tot - which[1]), fs(tot - which[1], tot), fs(which[1], 3), fs(n, d + 1), fs(1, tot)]), hint: 'Favourable outcomes ÷ total outcomes.', why: `There are ${tot} pebbles and ${which[1]} are ${which[0]}. P = ${which[1]}/${tot}${n !== which[1] ? ` = ${fs(n, d)}` : ''}.` }; },
  pb7b() { const s = pick([6, 8, 10, 12]); const k = R(1, s - 1); const [n, d] = simp(s - k, s);
    return { q: `A spinner has ${s} equal sections. ${k} of them are gold. What is the probability of NOT landing on gold?`, o: fourS(fs(n, d), [fs(...simp(k, s)), fs(k, s - k), fs(s - k, k), fs(1, s), fs(s - k, s + k), fs(n + 1, d + 1), fs(1, d + 1)]), hint: 'P(not gold) = 1 − P(gold).', why: `${s - k} of ${s} sections are not gold. P = ${s - k}/${s}${n !== s - k ? ` = ${fs(n, d)}` : ''}.` }; },

  /* Huygens Trail */
  xp3a() { const n = R(1001, 9999); const d = String(n).split('').map(Number); const parts = d.map((x, i) => x * 10 ** (3 - i)).filter(x => x);
    const wrong1 = d.map((x, i) => x * 10 ** (2 - i)).filter(x => x >= 1).map(th).join(' + '); const wrong2 = parts.slice(0, -1).map(th).join(' + ') + ' + ' + (parts[parts.length - 1] * 10);
    return { q: `Which shows ${th(n)} in expanded form?`, o: fourS(parts.map(th).join(' + '), [wrong2, wrong1, d.join(' + '), [...parts.slice(0, -1).map(th), String(parts[parts.length - 1] + 1)].join(' + ')]), hint: 'Each digit is worth its place: thousands, hundreds, tens, ones.', why: `${th(n)} = ${parts.map(th).join(' + ')}.` }; },
  xp3b() { const n = R(1000, 9999); const s = String(n); const i = R(0, 3); const dg = Number(s[i]); if (!dg) return GENS.xp3b(); const val = dg * 10 ** (3 - i);
    return { q: `What is the value of the digit ${dg} in ${th(n)}?${s.split('').filter(x => x == dg).length > 1 ? ` (the ${['first', 'second', 'third', 'fourth'][i]} digit)` : ''}`, o: four(val, [dg, dg * 10 ** (3 - i + 1), dg * 10 ** Math.max(0, 3 - i - 1) === val ? dg * 10000 : dg * 10 ** Math.max(0, 3 - i - 1), val + 1]), hint: 'Find which place the digit is in.', why: `The ${dg} is in the ${PLACE[3 - i]} place, so it is worth ${th(val)}.` }; },
  on4a() { const base = R(10, 98) * 1000; const v = shuffle([base + R(0, 999), base + R(0, 999), base + R(1000, 1999), base - R(1, 999)]); if (new Set(v).size < 4) return GENS.on4a(); const ask = pick(['largest', 'smallest']); const c = ask === 'largest' ? Math.max(...v) : Math.min(...v);
    return { q: `Which number is the ${ask}?`, o: [th(c), ...v.filter(x => x !== c).map(th)], hint: 'Compare digits from the left.', why: `${th(c)} is the ${ask}.` }; },
  on4b() { const a = R(10000, 99999); let b; do b = a + pick([-1, 1]) * pick([1, 10, 100, 1000, 10000]) * R(1, 3); while (b < 10000 || b > 99999); const sym = a > b ? '>' : '<';
    return { q: `Which symbol makes this true? ${th(a)} ☐ ${th(b)}`, o: [sym, sym === '>' ? '<' : '>', '=', '+'], hint: 'Compare from the left until the digits are different.', why: `${th(a)} is ${a > b ? 'greater' : 'less'} than ${th(b)}, so ${th(a)} ${sym} ${th(b)}.` }; },
  dp5a() { const n = R(1001, 9999) / 1000; const s = n.toFixed(3); const i = R(0, 2); const dg = Number(s[2 + i]); if (!dg) return GENS.dp5a(); const val = dg / 10 ** (i + 1);
    const vals = [val, dg / 10 ** ((i + 1) % 3 + 1), dg / 10 ** ((i + 2) % 3 + 1), dg].map(x => +x.toFixed(4));
    return { q: `In ${s}, what is the value of the ${['tenths', 'hundredths', 'thousandths'][i]} digit?`, o: fourS(th(vals[0]), vals.slice(1).map(th)), hint: 'Tenths, hundredths, thousandths: 1, 2 and 3 places after the point.', why: `The ${['tenths', 'hundredths', 'thousandths'][i]} digit is ${dg}, worth ${th(val)}.` }; },
  dp5b() { const a = R(1, 9), t = R(0, 9), h = R(0, 9), k = R(1, 9); const c = `${a}.${t}${h}${k}`;
    return { q: `Which number is ${a} + ${t ? th(t / 10) + ' + ' : ''}${h ? th(h / 100) + ' + ' : ''}${th(k / 1000)}?`, o: fourS(c, [`${a}.${k}${h}${t}`, `${a}.${t}${h}${k}0`.replace(/0$/, '') === c ? `${a + 1}.${t}${h}${k}` : `${a}.${t}${h}${k}0`, `${a}${t}.${h}${k}`, `${a}.${t}${k}${h}`, `${a}.${t}${h}`, `${a}.${h}${t}${k}`]), hint: 'Line up tenths, hundredths and thousandths.', why: `${a} ones, ${t} tenths, ${h} hundredths and ${k} thousandths make ${c}.` }; },
  rt6a() { const n = R(101, 999) / 100; if (Math.round(n * 100) % 10 === 0) return GENS.rt6a(); const c = Math.round(n * 10) / 10;
    return { q: `Round ${n.toFixed(2)} to one decimal place.`, o: fourS(c.toFixed(1), [(Math.floor(n * 10) / 10).toFixed(1), (Math.ceil(n * 10) / 10).toFixed(1), Math.round(n).toFixed(0), (c + 0.1).toFixed(1), (c - 0.1).toFixed(1), (c + 0.2).toFixed(1)].filter(x => +x !== +c.toFixed(1))), hint: 'Look at the hundredths digit: 5 or more rounds up.', why: `The hundredths digit is ${Math.round(n * 100) % 10}, so ${n.toFixed(2)} rounds ${c > n ? 'up' : 'down'} to ${c.toFixed(1)}.` }; },
  rt6b() { const n = R(1001, 9999) / 1000; const c = Math.round(n * 100) / 100;
    return { q: `A pebble is ${n.toFixed(3)} cm wide. Round this to two decimal places.`, o: fourS(c.toFixed(2), [(Math.floor(n * 100) / 100).toFixed(2), (Math.ceil(n * 100) / 100).toFixed(2), (Math.round(n * 10) / 10).toFixed(1), (c + 0.01).toFixed(2), (c - 0.01).toFixed(2), (c + 0.02).toFixed(2)].filter(x => +x !== +c.toFixed(2))), hint: 'Look at the thousandths digit.', why: `The thousandths digit is ${Math.round(n * 1000) % 10}, so it rounds to ${c.toFixed(2)} cm.` }; },
  dd7a() { const d = R(2, 9), c = R(11, 99) / 10, n = +(c * d).toFixed(1);
    return { q: `${dec(n)} ÷ ${d} = ?`, o: four(c, [c * 10, c / 10, +(c + 0.1).toFixed(1), +(c - 0.1).toFixed(1)], dec), hint: 'Divide as normal and keep the decimal point lined up.', why: `${dec(c)} × ${d} = ${dec(n)}, so ${dec(n)} ÷ ${d} = ${dec(c)}.` }; },
  dd7b() { const dv = pick([0.2, 0.3, 0.4, 0.5, 0.6, 0.25, 0.1]), c = R(3, 40), n = +(c * dv).toFixed(2); const sc = dv === 0.25 ? 100 : 10;
    return { q: `${dec(n)} ÷ ${dec(dv)} = ?`, o: four(c, [c / 10, c * 10, +(n * dv).toFixed(3), c + 1], dec), hint: `Multiply both numbers by ${sc} so you divide by a whole number.`, why: `${dec(n)} ÷ ${dec(dv)} = ${dec(n * sc)} ÷ ${dec(dv * sc)} = ${c}.` }; },
});
