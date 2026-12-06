// Moon maths: Crater Hop (fractions and percentages of an amount), Apollo Trail (place value, big numbers and timelines),
// Moon Buggy Rally (length, perimeter and area) and Far Side Telescope (turns and angles). Years 3 to 7.
// Every answer is calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { big, table, groups, numberLine, angleVis, anglesAt, triVis, rectVis } from './vis.js';

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const th = x => Number(x).toLocaleString('en-AU', { maximumFractionDigits: 3 });
/** correct answer first, then 3 distinct wrong answers (falls back to nearby numbers if the list runs short) */
function four(correct, cands, fmt = th) {
  const out = []; const key = v => fmt(v);
  for (const c of cands) { if (out.length >= 3) break; if (c == null || !(typeof c !== 'number' || (isFinite(c) && c >= 0)) || key(c) === key(correct) || out.some(o => key(o) === key(c))) continue; out.push(c); }
  let k = 1; while (out.length < 3 && typeof correct === 'number') { const c = correct + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.max(1, Math.round(Math.abs(correct) / 10)); k++; if (c >= 0 && key(c) !== key(correct) && !out.some(o => key(o) === key(c))) out.push(c); }
  return [fmt(correct), ...out.map(fmt)];
}
const FR = { 2: 'half', 3: 'third', 4: 'quarter', 5: 'fifth', 6: 'sixth', 8: 'eighth', 10: 'tenth' };
const frac = (a, b) => `${a}/${b}`;
const ROCK = '🪨', STAR = '⭐';

Object.assign(MATHS_LESSONS, {
  /* ---------- Crater Hop: fractions and percentages of an amount ---------- */
  'm3-fracgroup': { subj: 'maths', year: 3, title: 'Halves, quarters and thirds of a group', ac: 'AC v9 Year 3 Mathematics: Number (unit fractions of collections)', zone: 'crater',
    steps: [
      { t: 'A <b>fraction</b> of a group means sharing the group into <b>equal</b> parts. A <b>half</b> means 2 equal parts.', vis: groups(2, 4, ROCK) },
      { t: 'Half of 8 moon rocks: share them into 2 equal groups. Each group has <b>4</b>. So half of 8 is 4.', vis: groups(2, 4, ROCK) },
      { t: 'A <b>quarter</b> means 4 equal groups. A quarter of 12: share 12 into 4 groups of <b>3</b>.', vis: groups(4, 3, ROCK) },
      { t: 'A <b>third</b> means 3 equal groups. A third of 15 is <b>5</b>, because 3 groups of 5 make 15.', vis: groups(3, 5, ROCK) },
    ], gens: ['fg3a', 'fg3b'] },
  'm4-fraccollect': { subj: 'maths', year: 4, title: 'Fractions of a collection', ac: 'AC v9 Year 4 Mathematics: Number (fractions of collections)', zone: 'crater',
    steps: [
      { t: 'To find <b>1/4</b> of 20 stars, divide by the bottom number: 20 ÷ 4 = <b>5</b>.', vis: groups(4, 5, STAR) },
      { t: 'To find <b>3/4</b> of 20, first find 1/4 (that is 5), then take <b>3</b> of those parts: 3 × 5 = <b>15</b>.', vis: big('20 ÷ 4 = 5<br>3 × 5 = 15') },
      { t: 'The <b>bottom number</b> (denominator) says how many equal parts. The <b>top number</b> (numerator) says how many parts you take.', vis: big('3 ← take<br>— <br>4 ← equal parts') },
      { t: 'Recipe: <b>divide by the bottom, times by the top</b>. 2/3 of 18: 18 ÷ 3 = 6, and 6 × 2 = <b>12</b>.', vis: big('2/3 of 18 = 12') },
    ], gens: ['fc4a', 'fc4b'] },
  'm5-fracamount': { subj: 'maths', year: 5, title: 'Fractions of an amount', ac: 'AC v9 Year 5 Mathematics: Number (fractions of quantities)', zone: 'crater',
    steps: [
      { t: 'Finding a fraction of an amount works for kilograms, metres and dollars too. <b>Divide by the bottom, times by the top.</b>', vis: big('÷ bottom<br>× top') },
      { t: '3/5 of 40 kg: 40 ÷ 5 = 8, then 8 × 3 = <b>24 kg</b>.', vis: big('40 ÷ 5 = 8<br>8 × 3 = 24') },
      { t: 'On the Moon, things feel about <b>one sixth</b> as heavy as on Earth. A pack that feels like 48 kg on Earth feels like 48 ÷ 6 = <b>8 kg</b> on the Moon.', vis: big('🌍 48 kg ➜ 🌙 8 kg') },
      { t: 'Check your answer: a fraction less than 1 must give an answer <b>smaller</b> than the amount you started with.', vis: big('3/5 of 40 < 40 ✓') },
    ], gens: ['fa5a', 'fa5b'] },
  'm6-percent': { subj: 'maths', year: 6, title: 'Easy percentages: 10%, 25% and 50%', ac: 'AC v9 Year 6 Mathematics: Number (percentages of quantities)', zone: 'crater',
    steps: [
      { t: '<b>Per cent</b> means "out of 100". 50% is 50 out of 100, which is the same as <b>one half</b>.', vis: table([['Percentage', 'Fraction'], ['50%', '1/2'], ['25%', '1/4'], ['10%', '1/10']]) },
      { t: '50% of 80 = half of 80 = <b>40</b>. 25% of 80 = a quarter of 80 = <b>20</b>.', vis: big('50% of 80 = 40<br>25% of 80 = 20') },
      { t: '10% means divide by 10. 10% of 350 = <b>35</b>.', vis: big('10% of 350 = 35') },
      { t: 'Build others from these: 20% is two lots of 10%. 20% of 350 = 35 + 35 = <b>70</b>. 75% is 50% + 25%.', vis: big('20% = 10% + 10%<br>75% = 50% + 25%') },
    ], gens: ['pc6a', 'pc6b'] },
  'm7-percent': { subj: 'maths', year: 7, title: 'Percentages of quantities', ac: 'AC v9 Year 7 Mathematics: Number (percentages of quantities and expressing one quantity as a percentage of another)', zone: 'crater',
    steps: [
      { t: 'To find any percentage, find <b>1%</b> or <b>10%</b> first, then build up. 35% of 60: 10% is 6, 5% is 3, so 35% is 6 + 6 + 6 + 3 = <b>21</b>.', vis: big('10% = 6 · 5% = 3<br>35% = 21') },
      { t: 'Or change the percentage to a decimal and multiply: 35% = 0.35, and 0.35 × 60 = <b>21</b>.', vis: big('0.35 × 60 = 21') },
      { t: 'To write one amount as a percentage of another, make a fraction and change it to "out of 100". 18 out of 40: 18 ÷ 40 = 0.45 = <b>45%</b>.', vis: big('18/40 = 45/100 = 45%') },
      { t: 'Estimate first to check: 18 is a bit less than half of 40, so the answer should be a bit less than 50%.', vis: big('≈ 50% ✓') },
    ], gens: ['pc7a', 'pc7b'] },

  /* ---------- Apollo Trail: place value, big numbers and timelines ---------- */
  'm3-place': { subj: 'maths', year: 3, title: 'Place value to 10,000', ac: 'AC v9 Year 3 Mathematics: Number (place value of numbers to at least 10,000)', zone: 'apollo',
    steps: [
      { t: 'Each digit\'s <b>place</b> tells you its value. In 4,736 the 4 is worth <b>4 thousands</b> (4,000).', vis: table([['Thousands', 'Hundreds', 'Tens', 'Ones'], ['4', '7', '3', '6']]) },
      { t: 'The 7 is worth 7 hundreds (700). The 3 is worth 3 tens (30). The 6 is worth 6 ones (6).', vis: big('4,000 + 700 + 30 + 6') },
      { t: 'Writing a number as a sum of its parts is called <b>expanded form</b>. 4,736 = 4,000 + 700 + 30 + 6.', vis: big('4,736') },
      { t: 'A zero keeps a place empty. In 3,059 there are <b>no hundreds</b>.', vis: table([['Th', 'H', 'T', 'O'], ['3', '0', '5', '9']]) },
    ], gens: ['pv3a', 'pv3b'] },
  'm4-timeline': { subj: 'maths', year: 4, title: 'Timelines: years between events', ac: 'AC v9 Year 4 Mathematics: Number (add and subtract with larger numbers, applied to time)', zone: 'apollo',
    steps: [
      { t: 'A <b>timeline</b> puts events in order. Earlier years go on the left, later years on the right.', vis: numberLine(1950, [{ by: 19, text: '+19' }], { label: '1957 · 1961 · 1969' }) },
      { t: 'To find how many years between two events, <b>subtract</b> the earlier year from the later one. 1969 − 1957 = <b>12</b> years.', vis: big('1969 − 1957 = 12') },
      { t: 'Counting on works too: 1957 to 1960 is 3, and 1960 to 1969 is 9. 3 + 9 = <b>12</b>.', vis: big('+3 then +9 = 12') },
      { t: 'To order years, compare the thousands, then the hundreds, then the tens. 1961 comes before 1969.', vis: big('1957 < 1961 < 1969') },
    ], gens: ['tl4a', 'tl4b'] },
  'm5-round': { subj: 'maths', year: 5, title: 'Rounding big numbers', ac: 'AC v9 Year 5 Mathematics: Number (rounding to estimate)', zone: 'apollo',
    steps: [
      { t: '<b>Rounding</b> gives a number that is close and easier to use. The Moon is about 384,400 km away. That is about <b>384,000</b> km, or about <b>400,000</b> km.', vis: big('384,400 ≈ 400,000') },
      { t: 'To round to the nearest hundred, look at the <b>tens</b> digit. 5 or more: round up. 4 or less: round down. 3,762 ➜ <b>3,800</b>.', vis: big('3,7<u>6</u>2 ➜ 3,800') },
      { t: 'To round to the nearest thousand, look at the <b>hundreds</b> digit. 24,381 ➜ <b>24,000</b>, because 3 is less than 5.', vis: big('24,<u>3</u>81 ➜ 24,000') },
      { t: 'Rounded numbers are great for estimating. 4,890 + 3,120 is about 5,000 + 3,000 = <b>8,000</b>.', vis: big('≈ 8,000') },
    ], gens: ['rd5a', 'rd5b'] },
  'm6-millions': { subj: 'maths', year: 6, title: 'Millions and beyond', ac: 'AC v9 Year 6 Mathematics: Number (place value of large numbers)', zone: 'apollo',
    steps: [
      { t: 'After thousands come <b>millions</b>. One million is 1,000,000: a thousand thousands.', vis: big('1,000 × 1,000<br>= 1,000,000') },
      { t: 'In 6,250,000 the 6 is worth <b>6 million</b>, the 2 is worth 200,000 and the 5 is worth 50,000.', vis: table([['M', 'HTh', 'TTh', 'Th', 'H', 'T', 'O'], ['6', '2', '5', '0', '0', '0', '0']]) },
      { t: 'Commas split big numbers into groups of three digits, which makes them easier to read.', vis: big('26,000,000') },
      { t: 'Reading 3,408,150: "three million, four hundred and eight thousand, one hundred and fifty".', vis: big('3,408,150') },
    ], gens: ['ml6a', 'ml6b'] },
  'm7-powers': { subj: 'maths', year: 7, title: 'Powers of ten and index notation', ac: 'AC v9 Year 7 Mathematics: Number (index notation, powers of 10)', zone: 'apollo',
    steps: [
      { t: '<b>Index notation</b> is a short way to write repeated multiplication. 10 × 10 × 10 = 10<sup>3</sup>. The small 3 is the <b>index</b> (or power).', vis: big('10³ = 1,000') },
      { t: 'For powers of ten, the index tells you how many zeros: 10<sup>5</sup> = 100,000.', vis: table([['Power', 'Number'], ['10²', '100'], ['10⁴', '10,000'], ['10⁶', '1,000,000']]) },
      { t: 'Big numbers can be written as a number times a power of ten: 4 × 10<sup>5</sup> = 400,000. The Moon is about 3.8 × 10<sup>5</sup> km away.', vis: big('4 × 10⁵ = 400,000') },
      { t: 'Other numbers have powers too: 3<sup>2</sup> = 3 × 3 = 9 and 2<sup>4</sup> = 2 × 2 × 2 × 2 = 16.', vis: big('2⁴ = 16') },
    ], gens: ['pw7a', 'pw7b'] },

  /* ---------- Moon Buggy Rally: length, perimeter and area ---------- */
  'm3-length': { subj: 'maths', year: 3, title: 'Centimetres and metres', ac: 'AC v9 Year 3 Mathematics: Measurement (metres and centimetres)', zone: 'buggy',
    steps: [
      { t: 'We measure length in <b>centimetres</b> (cm) and <b>metres</b> (m). A fingernail is about 1 cm wide. A big step is about 1 m.', vis: big('📏 1 cm · 🚶 1 m') },
      { t: '<b>100 centimetres = 1 metre.</b>', vis: big('100 cm = 1 m') },
      { t: 'So 3 m = 300 cm, and 500 cm = 5 m.', vis: table([['metres', 'centimetres'], ['1', '100'], ['3', '300'], ['5', '500']]) },
      { t: 'To compare lengths, change them to the <b>same unit</b> first. Which is longer, 2 m or 150 cm? 2 m = 200 cm, so <b>2 m</b> is longer.', vis: big('200 cm > 150 cm') },
    ], gens: ['ln3a', 'ln3b'] },
  'm4-km': { subj: 'maths', year: 4, title: 'Metres and kilometres', ac: 'AC v9 Year 4 Mathematics: Measurement (metric units of length)', zone: 'buggy',
    steps: [
      { t: 'Long distances are measured in <b>kilometres</b> (km). <b>1 km = 1,000 m.</b> Walking 1 km takes about 12 to 15 minutes.', vis: big('1 km = 1,000 m') },
      { t: '4 km = 4,000 m. 7,000 m = 7 km.', vis: table([['km', 'm'], ['1', '1,000'], ['4', '4,000'], ['7', '7,000']]) },
      { t: 'Small lengths use <b>millimetres</b> (mm). 10 mm = 1 cm.', vis: big('10 mm = 1 cm') },
      { t: 'Add distances on a route by adding the legs: 400 m + 600 m = 1,000 m = <b>1 km</b>.', vis: big('400 + 600 = 1,000 m') },
    ], gens: ['km4a', 'km4b'] },
  'm5-convert': { subj: 'maths', year: 5, title: 'Converting lengths with decimals', ac: 'AC v9 Year 5 Mathematics: Measurement (convert between units of length)', zone: 'buggy',
    steps: [
      { t: 'Remember the links: 10 mm = 1 cm, 100 cm = 1 m, 1,000 m = 1 km.', vis: big('mm ×10 cm ×100 m ×1,000 km') },
      { t: 'Bigger unit to smaller unit: <b>multiply</b>. 2.5 km = 2.5 × 1,000 = <b>2,500 m</b>.', vis: big('2.5 km = 2,500 m') },
      { t: 'Smaller unit to bigger unit: <b>divide</b>. 350 cm = 350 ÷ 100 = <b>3.5 m</b>.', vis: big('350 cm = 3.5 m') },
      { t: 'Check: the number gets bigger when the unit gets smaller, because you need more small units to cover the same length.', vis: big('1.2 km = 1,200 m ✓') },
    ], gens: ['cv5a', 'cv5b'] },
  'm6-perimeter': { subj: 'maths', year: 6, title: 'Perimeter of rectangles', ac: 'AC v9 Year 6 Mathematics: Measurement (perimeter)', zone: 'buggy',
    steps: [
      { t: 'The <b>perimeter</b> is the distance all the way around the outside of a shape.', vis: rectVis(8, 3, '8 m', '3 m') },
      { t: 'A rectangle has two lengths and two widths. Perimeter = 8 + 3 + 8 + 3 = <b>22 m</b>.', vis: big('8 + 3 + 8 + 3 = 22') },
      { t: 'Shortcut: add the length and width, then double. (8 + 3) × 2 = <b>22 m</b>.', vis: big('(8 + 3) × 2 = 22') },
      { t: 'Working backwards: if the perimeter is 30 m and the length is 10 m, then half the perimeter is 15 m, so the width is 15 − 10 = <b>5 m</b>.', vis: big('30 ÷ 2 = 15<br>15 − 10 = 5') },
    ], gens: ['pr6a', 'pr6b'] },
  'm7-area': { subj: 'maths', year: 7, title: 'Area of rectangles, triangles and parallelograms', ac: 'AC v9 Year 7 Mathematics: Measurement (area of triangles and parallelograms)', zone: 'buggy',
    steps: [
      { t: '<b>Area</b> is the amount of flat space a shape covers, measured in square units like m². Rectangle: <b>length × width</b>. 7 m × 4 m = <b>28 m²</b>.', vis: rectVis(7, 4, '7 m', '4 m') },
      { t: 'A <b>triangle</b> is half of a rectangle with the same base and height. Area = <b>½ × base × height</b>.', vis: big('½ × b × h') },
      { t: 'Triangle with base 10 m and height 6 m: ½ × 10 × 6 = <b>30 m²</b>.', vis: big('½ × 10 × 6 = 30') },
      { t: 'A <b>parallelogram</b> can be cut and rearranged into a rectangle. Area = <b>base × perpendicular height</b>.', vis: big('b × h') },
    ], gens: ['ar7a', 'ar7b'] },

  /* ---------- Far Side Telescope: turns and angles ---------- */
  'm3-turns': { subj: 'maths', year: 3, title: 'Quarter, half and full turns', ac: 'AC v9 Year 3 Mathematics: Space (turns and directions)', zone: 'farside',
    steps: [
      { t: 'A <b>full turn</b> spins you all the way around, back to where you started.', vis: big('🔄') },
      { t: 'A <b>half turn</b> makes you face the opposite way. A <b>quarter turn</b> is a quarter of the way around.', vis: big('⬆️ ➜ ➡️<br>quarter turn clockwise') },
      { t: '<b>Clockwise</b> means the same way a clock\'s hands move. <b>Anticlockwise</b> is the other way.', vis: big('🕐 ↻ clockwise<br>↺ anticlockwise') },
      { t: 'Facing north, a quarter turn clockwise makes you face <b>east</b>. Another quarter turn: <b>south</b>.', vis: big('N ➜ E ➜ S ➜ W') },
    ], gens: ['tn3a', 'tn3b'] },
  'm4-rightangle': { subj: 'maths', year: 4, title: 'Right angles', ac: 'AC v9 Year 4 Mathematics: Space (compare angles with a right angle)', zone: 'farside',
    steps: [
      { t: 'An <b>angle</b> is the amount of turn between two arms that meet at a point.', vis: angleVis(50) },
      { t: 'A <b>right angle</b> is a quarter turn, like the corner of a book. It is marked with a little square.', vis: angleVis(90) },
      { t: 'An angle <b>smaller</b> than a right angle is called <b>acute</b>.', vis: angleVis(40) },
      { t: 'An angle <b>bigger</b> than a right angle (but less than a straight line) is called <b>obtuse</b>.', vis: angleVis(135) },
    ], gens: ['ra4a', 'ra4b'] },
  'm5-degrees': { subj: 'maths', year: 5, title: 'Measuring angles in degrees', ac: 'AC v9 Year 5 Mathematics: Space (estimate, measure and classify angles)', zone: 'farside',
    steps: [
      { t: 'Angles are measured in <b>degrees</b> (°). A full turn is <b>360°</b>.', vis: table([['Turn', 'Degrees'], ['quarter', '90°'], ['half', '180°'], ['full', '360°']]) },
      { t: 'Angle types: <b>acute</b> (less than 90°), <b>right</b> (exactly 90°), <b>obtuse</b> (between 90° and 180°).', vis: angleVis(120, { label: '120°' }) },
      { t: 'A <b>straight</b> angle is exactly 180°. A <b>reflex</b> angle is more than 180° but less than 360°.', vis: angleVis(250, { label: '250°' }) },
      { t: 'Estimate before you measure: compare with a right angle (90°) and a straight line (180°).', vis: big('90° · 180° · 360°') },
    ], gens: ['dg5a', 'dg5b'] },
  'm6-anglesum': { subj: 'maths', year: 6, title: 'Angles on a line and around a point', ac: 'AC v9 Year 6 Mathematics: Space (angles on a straight line, at a point and vertically opposite)', zone: 'farside',
    steps: [
      { t: 'Angles on a <b>straight line</b> add up to <b>180°</b>.', vis: anglesAt([{ deg: 65, label: '65°' }, { deg: 115, label: '115°' }]) },
      { t: 'To find a missing angle on a line, subtract: 180° − 65° = <b>115°</b>.', vis: big('180 − 65 = 115') },
      { t: 'Angles <b>around a point</b> add up to <b>360°</b>.', vis: anglesAt([{ deg: 100, label: '100°' }, { deg: 140, label: '140°' }, { deg: 120, label: '?' }], { around: true }) },
      { t: 'Missing angle around a point: 360° − 100° − 140° = <b>120°</b>.', vis: big('360 − 100 − 140 = 120') },
    ], gens: ['as6a', 'as6b'] },
  'm7-triangle': { subj: 'maths', year: 7, title: 'Angles in a triangle', ac: 'AC v9 Year 7 Mathematics: Space (angle sum of a triangle)', zone: 'farside',
    steps: [
      { t: 'The three angles inside any triangle add up to <b>180°</b>.', vis: triVis(60, 70, ['60°', '70°', '50°']) },
      { t: 'Why? Tear off the three corners and put them side by side: they make a straight line, which is 180°.', vis: big('◣ + ◢ + ▲ = —') },
      { t: 'Missing angle: 180° − 60° − 70° = <b>50°</b>.', vis: big('180 − 60 − 70 = 50') },
      { t: 'In an <b>isosceles</b> triangle two angles are equal. In an <b>equilateral</b> triangle all three are 60°.', vis: triVis(60, 60, ['60°', '60°', '60°']) },
    ], gens: ['tr7a', 'tr7b'] },
});

Object.assign(GENS, {
  /* Crater Hop */
  fg3a() { const d = pick([2, 3, 4]), each = R(2, d === 2 ? 8 : 5), n = d * each;
    return { lesson: 'm3-fracgroup', vis: groups(d, each, ROCK), q: `What is one ${FR[d]} of ${n} moon rocks?`, o: four(each, [n, n - each, each + 1, d, each * 2, each - 1]),
      hint: `Share ${n} into ${d} equal groups. How many in one group?`, why: `${n} shared into ${d} equal groups is ${each} in each group, so one ${FR[d]} of ${n} is ${each}.` }; },
  fg3b() { const d = pick([2, 4]), each = R(2, 6), n = d * each;
    return { lesson: 'm3-fracgroup', q: `There are ${n} astronauts. ${d === 2 ? 'Half' : 'A quarter'} of them go on a crater walk. How many go?`, o: four(each, [n - each, n, each * 2, d, each + 2]),
      hint: `Divide ${n} by ${d}.`, why: `${n} ÷ ${d} = ${each}, so ${each} astronauts go.` }; },
  fc4a() { const d = pick([3, 4, 5, 6, 8, 10]), each = R(2, 9), n = d * each;
    return { lesson: 'm4-fraccollect', q: `What is 1/${d} of ${n}?`, o: four(each, [n - d, each + d, d, each * 2, n / 2]),
      hint: `Divide ${n} by ${d}.`, why: `${n} ÷ ${d} = ${each}.` }; },
  fc4b() { for (;;) { const d = pick([3, 4, 5, 6, 8, 10]), a = R(2, d - 1), each = R(2, 8), n = d * each; if (a >= d) continue;
    return { lesson: 'm4-fraccollect', vis: groups(d, each, STAR), q: `What is ${frac(a, d)} of ${n} stars?`, o: four(a * each, [each, n - a * each, a * d, each + a, n - each]),
      hint: `First find 1/${d} of ${n}, then take ${a} of those parts.`, why: `1/${d} of ${n} is ${n} ÷ ${d} = ${each}. Then ${a} × ${each} = ${a * each}.` }; } },
  fa5a() { for (;;) { const d = pick([3, 4, 5, 6, 8, 10]), a = R(2, d - 1), each = R(3, 15), n = d * each, unit = pick(['kg', 'm', 'litres', 'km']);
    if (a >= d || (a % 2 === 0 && d % 2 === 0)) continue;
    return { lesson: 'm5-fracamount', q: `What is ${frac(a, d)} of ${n} ${unit}?`, o: four(a * each, [each, n - a * each, Math.round(n / a), each * (a + 1), n - each]).map(x => `${x} ${unit}`),
      hint: 'Divide by the bottom number, then multiply by the top number.', why: `${n} ÷ ${d} = ${each}, and ${each} × ${a} = ${a * each} ${unit}.` }; } },
  fa5b() { const e = 6 * R(3, 16);
    return { lesson: 'm5-fracamount', q: `On the Moon, things feel about one sixth as heavy as on Earth. A space pack feels like ${e} kg on Earth. About how heavy does it feel on the Moon?`, o: four(e / 6, [e * 6, e - 6, e / 2, e / 3, e / 6 + 6]).map(x => `${x} kg`),
      hint: `One sixth means divide by 6.`, why: `${e} ÷ 6 = ${e / 6}, so it feels like about ${e / 6} kg.` }; },
  pc6a() { const p = pick([10, 25, 50]), n = (p === 25 ? 4 : p === 50 ? 2 : 10) * R(3, 40);
    const ans = n * p / 100;
    return { lesson: 'm6-percent', q: `What is ${p}% of ${n}?`, o: four(ans, [n / 10, n / 4, n / 2, n - ans, ans * 2, p]),
      hint: p === 50 ? 'Half it.' : p === 25 ? 'Find a quarter: halve it, then halve again.' : 'Divide by 10.', why: `${p}% of ${n} = ${n} ${p === 10 ? '÷ 10' : p === 25 ? '÷ 4' : '÷ 2'} = ${ans}.` }; },
  pc6b() { const p = pick([20, 30, 40, 75, 5]), n = (p === 75 ? 4 : p === 5 ? 20 : 10) * R(2, 25), ans = n * p / 100;
    const how = p === 75 ? `50% is ${n / 2} and 25% is ${n / 4}, so 75% is ${ans}` : p === 5 ? `10% is ${n / 10}, so 5% is half of that: ${ans}` : `10% is ${n / 10}, so ${p}% is ${p / 10} × ${n / 10} = ${ans}`;
    return { lesson: 'm6-percent', q: `A moon base has ${n} solar panels. ${p}% of them need cleaning. How many panels is that?`, o: four(ans, [n / 10, n - ans, ans + n / 10, p, ans * 2]),
      hint: p === 75 ? 'Add 50% and 25%.' : 'Start with 10%, then build up.', why: `${how}.` }; },
  pc7a() { for (;;) { const p = pick([15, 35, 45, 60, 65, 85, 12, 8]), n = pick([20, 40, 60, 80, 120, 200, 250, 300, 400]), ans = p * n / 100; if (ans !== Math.round(ans * 10) / 10) continue;
    return { lesson: 'm7-percent', q: `What is ${p}% of ${n}?`, o: four(ans, [n - ans, ans * 10, p + n / 10, ans / 2, ans + n / 10]),
      hint: `Change ${p}% to the decimal ${p / 100}, then multiply by ${n}.`, why: `${p}% = ${p / 100}, and ${p / 100} × ${n} = ${th(ans)}.` }; } },
  pc7b() { for (;;) { const b = pick([20, 25, 40, 50, 80, 200]), a = R(1, b - 1), pc = a * 100 / b; if (pc !== Math.round(pc)) continue;
    return { lesson: 'm7-percent', q: `A rover tested ${b} rock samples and ${a} contained ice. What percentage contained ice?`, o: four(pc, [a, b - a, 100 - pc, Math.round(a / b * 10), pc + 10]).map(x => `${x}%`),
      hint: `Make the fraction ${a}/${b}, then change it to "out of 100".`, why: `${a} ÷ ${b} = ${pc / 100}, which is ${pc}%.` }; } },

  /* Apollo Trail */
  pv3a() { for (;;) { const n = R(1000, 9999), s = String(n), i = R(0, 3), dg = +s[i]; if (!dg || s.split('').filter(c => c === s[i]).length > 1) continue;
    const val = dg * 10 ** (3 - i), names = ['thousands', 'hundreds', 'tens', 'ones'];
    return { lesson: 'm3-place', q: `What is the value of the ${dg} in ${th(n)}?`, o: four(val, [dg, dg * 10, dg * 100, dg * 1000, dg * 10000]),
      hint: 'Which column is the digit in: thousands, hundreds, tens or ones?', why: `The ${dg} is in the ${names[i]} place, so it is worth ${th(val)}.` }; } },
  pv3b() { const d = [R(1, 9), R(0, 9), R(1, 9), R(0, 9)], n = +d.join('');
    const parts = d.map((x, i) => x * 10 ** (3 - i)).filter(Boolean).map(th).join(' + ');
    const wrong1 = d.map((x, i) => x * 10 ** (2 - i)).filter(Boolean).map(th).join(' + ');
    return { lesson: 'm3-place', q: `Which is ${th(n)} in expanded form?`, o: four(parts, [`${d[0]} + ${d[1]} + ${d[2]} + ${d[3]}`, wrong1 || '0', `${th(d[0] * 1000)} + ${th(d[1] * 10)} + ${th(d[2] * 100)} + ${d[3]}`], x => x),
      hint: 'Split the number into thousands, hundreds, tens and ones.', why: `${th(n)} = ${parts}.` }; },
  tl4a() { const E = [['Sputnik 1, the first satellite, was launched', 1957], ['Yuri Gagarin became the first person in space', 1961], ['Apollo 11 landed on the Moon', 1969], ['the last Apollo astronauts left the Moon', 1972], ['Australia became a federation', 1901], ['the Sydney Opera House opened', 1973]];
    const [a, b] = [pick(E), pick(E)]; if (a === b || a[1] === b[1]) return GENS.tl4a(); const [e1, e2] = a[1] < b[1] ? [a, b] : [b, a]; const diff = e2[1] - e1[1];
    return { lesson: 'm4-timeline', q: `In ${e1[1]}, ${e1[0]}. In ${e2[1]}, ${e2[0]}. How many years apart are these events?`, o: four(diff, [diff + 10, diff - 1, diff + 1, e2[1] - 1900, diff * 2]),
      hint: 'Subtract the earlier year from the later year.', why: `${e2[1]} − ${e1[1]} = ${diff} years.` }; },
  tl4b() { const y = R(1955, 1995), k = R(4, 30), now = y + k;
    return { lesson: 'm4-timeline', q: `A space telescope was launched in ${y}. It worked for ${k} years. In what year did it stop?`, o: four(now, [now - 10, now + 1, y - k, now + 10]),
      hint: `Add ${k} years to ${y}.`, why: `${y} + ${k} = ${now}.` }; },
  rd5a() { const to = pick([10, 100, 1000]); for (;;) { const n = R(to * 2, to * 99 + to - 1); if (n % to === 0 || n % to === to / 2) continue; const ans = Math.round(n / to) * to;
    return { lesson: 'm5-round', q: `Round ${th(n)} to the nearest ${th(to)}.`, o: four(ans, [Math.floor(n / to) * to === ans ? ans + to : Math.floor(n / to) * to, ans - to, Math.round(n / (to * 10)) * to * 10, n - (n % (to / 10 || 1))]),
      hint: `Look at the digit to the right of the ${to === 10 ? 'tens' : to === 100 ? 'hundreds' : 'thousands'} place. 5 or more rounds up.`, why: `${th(n)} is closer to ${th(ans)} than to ${th(ans === Math.floor(n / to) * to ? ans + to : ans - to)}, so it rounds to ${th(ans)}.` }; } },
  rd5b() { const a = R(12, 89) * 100 + R(1, 99), b = R(12, 89) * 100 + R(1, 99), ra = Math.round(a / 1000) * 1000, rb = Math.round(b / 1000) * 1000;
    return { lesson: 'm5-round', q: `Estimate ${th(a)} + ${th(b)} by rounding each number to the nearest thousand.`, o: four(ra + rb, [ra + rb + 1000, ra + rb - 1000, a + b, ra + rb + 2000]),
      hint: 'Round each number first, then add.', why: `${th(a)} ≈ ${th(ra)} and ${th(b)} ≈ ${th(rb)}. ${th(ra)} + ${th(rb)} = ${th(ra + rb)}.` }; },
  ml6a() { for (;;) { const n = R(1, 99) * 1e6 + R(0, 999) * 1e3 + R(0, 999), s = String(n), pos = R(0, s.length - 4), dg = +s[pos]; if (!dg || s.split('').filter(c => c === s[pos]).length > 1) continue;
    const val = dg * 10 ** (s.length - 1 - pos);
    return { lesson: 'm6-millions', q: `What is the value of the ${dg} in ${th(n)}?`, o: four(val, [val / 10, val * 10, val / 100, dg * 1000]),
      hint: 'Count the places from the right: ones, tens, hundreds, thousands, ten thousands, hundred thousands, millions…', why: `The ${dg} is worth ${th(val)}.` }; } },
  ml6b() { const P = [['Jupiter is, on average, about', 778000000, 'km from the Sun'], ['The Sun is about', 150000000, 'km from Earth'], ['Mars is, on average, about', 228000000, 'km from the Sun']];
    const [t, v, u] = pick(P); const words = { 778000000: 'seven hundred and seventy-eight million', 150000000: 'one hundred and fifty million', 228000000: 'two hundred and twenty-eight million' }[v];
    return { lesson: 'm6-millions', q: `${t} ${words} ${u}. How is that written in numerals?`, o: four(v, [v / 10, v * 10, v / 1000]),
      hint: 'One million has 6 zeros: 1,000,000.', why: `${words[0].toUpperCase() + words.slice(1)} is ${th(v)}.` }; },
  pw7a() { const k = R(2, 7);
    return { lesson: 'm7-powers', q: `What is 10${'⁰¹²³⁴⁵⁶⁷⁸⁹'[k]}?`, o: four(10 ** k, [10 * k, 10 ** (k - 1), 10 ** (k + 1), k * 100]),
      hint: 'The index tells you how many tens to multiply, which is how many zeros.', why: `10${'⁰¹²³⁴⁵⁶⁷⁸⁹'[k]} = 1 followed by ${k} zeros = ${th(10 ** k)}.` }; },
  pw7b() { if (Math.random() < 0.5) { const a = R(2, 9), k = R(3, 6), v = a * 10 ** k;
      return { lesson: 'm7-powers', q: `Write ${a} × 10${'⁰¹²³⁴⁵⁶⁷⁸⁹'[k]} as an ordinary number.`, o: four(v, [v / 10, v * 10, a * 10 * k]),
        hint: `10${'⁰¹²³⁴⁵⁶⁷⁸⁹'[k]} is 1 with ${k} zeros. Multiply by ${a}.`, why: `${a} × ${th(10 ** k)} = ${th(v)}.` }; }
    const b = R(2, 5), k = b === 2 ? R(3, 6) : R(2, 3), v = b ** k;
    return { lesson: 'm7-powers', q: `What is ${b}${'⁰¹²³⁴⁵⁶⁷⁸⁹'[k]}?`, o: four(v, [b * k, b ** (k - 1), b ** (k + 1), v + b]),
      hint: `Multiply ${k} lots of ${b} together.`, why: `${Array(k).fill(b).join(' × ')} = ${v}.` }; },

  /* Moon Buggy Rally */
  ln3a() { if (Math.random() < 0.5) { const m = R(2, 9); return { lesson: 'm3-length', q: `The buggy drives ${m} metres. How many centimetres is that?`, o: four(m * 100, [m * 10, m * 1000, m, m * 100 + 10]).map(x => `${x} cm`),
      hint: '1 metre is 100 centimetres.', why: `${m} × 100 = ${m * 100}, so ${m} m = ${m * 100} cm.` }; }
    const m = R(2, 9); return { lesson: 'm3-length', q: `A moon rock trail is ${m * 100} cm long. How many metres is that?`, o: four(m, [m * 10, m * 100, m + 1]).map(x => `${x} m`),
      hint: '100 centimetres make 1 metre.', why: `${m * 100} ÷ 100 = ${m}, so it is ${m} m.` }; },
  ln3b() { for (;;) { const m = R(1, 4), c = R(1, 9) * 50; if (c === m * 100) continue;
    const longer = m * 100 > c ? `${m} m` : `${c} cm`;
    return { lesson: 'm3-length', q: `Which is longer: ${m} m or ${c} cm?`, o: [longer, longer === `${m} m` ? `${c} cm` : `${m} m`, 'They are the same length.', 'You can\'t tell.'],
      hint: `Change ${m} m into centimetres first.`, why: `${m} m = ${m * 100} cm, and ${m * 100} cm is ${m * 100 > c ? 'more' : 'less'} than ${c} cm, so ${longer} is longer.` }; } },
  km4a() { if (Math.random() < 0.5) { const k = R(2, 15); return { lesson: 'm4-km', q: `The rally course is ${k} km long. How many metres is that?`, o: four(k * 1000, [k * 100, k * 10, k * 10000]).map(x => `${x} m`),
      hint: '1 km = 1,000 m.', why: `${k} × 1,000 = ${th(k * 1000)} m.` }; }
    const k = R(2, 9), mm = R(0, 1); return mm ? { lesson: 'm4-km', q: `A bolt is ${k} cm long. How many millimetres is that?`, o: four(k * 10, [k * 100, k, k * 1000]).map(x => `${x} mm`), hint: '10 mm = 1 cm.', why: `${k} × 10 = ${k * 10} mm.` }
      : { lesson: 'm4-km', q: `A rover drives ${th(k * 1000)} m. How many kilometres is that?`, o: four(k, [k * 10, k * 100, k * 1000]).map(x => `${x} km`), hint: '1,000 m = 1 km.', why: `${th(k * 1000)} ÷ 1,000 = ${k} km.` }; },
  km4b() { for (;;) { const legs = [R(1, 9) * 100, R(1, 9) * 100, R(1, 9) * 100], tot = legs.reduce((a, b) => a + b); if (tot % 1000 === 0 || tot < 1000) continue;
    const km = Math.floor(tot / 1000), m = tot % 1000;
    return { lesson: 'm4-km', q: `A buggy drives three legs: ${legs.join(' m, ')} m. How far is that altogether?`, o: four(`${km} km ${m} m`, [`${km} km ${m + 100} m`, `${km + 1} km ${m} m`, `${th(tot)} km`, `${km} km ${m - 100} m`], x => x),
      hint: 'Add the legs, then make 1,000 m into 1 km.', why: `${legs.join(' + ')} = ${th(tot)} m, which is ${km} km ${m} m.` }; } },
  cv5a() { const kind = R(0, 2);
    if (kind === 0) { const v = R(11, 99) / 10; return { lesson: 'm5-convert', q: `Convert ${v} km to metres.`, o: four(Math.round(v * 1000), [Math.round(v * 100), Math.round(v * 10), Math.round(v * 10000)]).map(x => `${x} m`), hint: 'Bigger unit to smaller unit: multiply by 1,000.', why: `${v} × 1,000 = ${th(Math.round(v * 1000))} m.` }; }
    if (kind === 1) { const c = R(11, 99) * 10 + pick([0, 5]); const m = c / 100; return { lesson: 'm5-convert', q: `Convert ${c} cm to metres.`, o: four(m, [c / 10, c / 1000, c]).map(x => `${x} m`), hint: 'Smaller unit to bigger unit: divide by 100.', why: `${c} ÷ 100 = ${th(m)} m.` }; }
    const mm = R(12, 98) * 5; return { lesson: 'm5-convert', q: `Convert ${mm} mm to centimetres.`, o: four(mm / 10, [mm / 100, mm, mm * 10]).map(x => `${x} cm`), hint: '10 mm = 1 cm, so divide by 10.', why: `${mm} ÷ 10 = ${th(mm / 10)} cm.` }; },
  cv5b() { const a = R(12, 38) / 10, b = R(200, 900); const tot = Math.round(a * 1000) + b;
    return { lesson: 'm5-convert', q: `The rally has a ${a} km leg and a ${b} m leg. How far is that in metres?`, o: four(tot, [a * 100 + b, Math.round(a * 1000) - b, a + b, tot + 1000].map(Math.round)).map(x => `${x} m`),
      hint: `Change ${a} km into metres first.`, why: `${a} km = ${th(Math.round(a * 1000))} m. ${th(Math.round(a * 1000))} + ${b} = ${th(tot)} m.` }; },
  pr6a() { const l = R(4, 20), w = R(2, l - 1), P = 2 * (l + w);
    return { lesson: 'm6-perimeter', vis: rectVis(l, w, `${l} m`, `${w} m`), q: `What is the perimeter of this rectangular landing pad?`, o: four(P, [l + w, l * w, P + 2, 2 * l + w]).map(x => `${x} m`),
      hint: 'Add the length and width, then double.', why: `(${l} + ${w}) × 2 = ${P} m.` }; },
  pr6b() { const l = R(5, 25), w = R(2, l - 1), P = 2 * (l + w);
    return { lesson: 'm6-perimeter', q: `A rectangular rover garage has a perimeter of ${P} m. Its length is ${l} m. What is its width?`, o: four(w, [P - l, P / 2, P - 2 * l, w + 2]).map(x => `${x} m`),
      hint: 'Half the perimeter is length + width.', why: `${P} ÷ 2 = ${P / 2}. ${P / 2} − ${l} = ${w} m.` }; },
  ar7a() { const l = R(3, 15), w = R(2, 12);
    return { lesson: 'm7-area', vis: rectVis(l, w, `${l} m`, `${w} m`), q: 'What is the area of this rectangular solar panel field?', o: four(l * w, [2 * (l + w), l + w, l * w / 2, l * w + l]).map(x => `${x} m²`),
      hint: 'Area of a rectangle = length × width.', why: `${l} × ${w} = ${l * w} m².` }; },
  ar7b() { const b = 2 * R(2, 10), h = R(3, 12), par = Math.random() < 0.4; const A = par ? b * h : b * h / 2;
    return { lesson: 'm7-area', q: `A ${par ? 'parallelogram' : 'triangle'} has a base of ${b} m and a perpendicular height of ${h} m. What is its area?`, o: four(A, [par ? b * h / 2 : b * h, b + h, 2 * (b + h), A + b]).map(x => `${x} m²`),
      hint: par ? 'Parallelogram: base × height.' : 'Triangle: ½ × base × height.', why: par ? `${b} × ${h} = ${A} m².` : `½ × ${b} × ${h} = ${A} m².` }; },

  /* Far Side Telescope */
  tn3a() { const D = ['north', 'east', 'south', 'west'], s = R(0, 3), t = pick([1, 2, 3, 4]), cw = Math.random() < 0.6;
    const name = { 1: 'a quarter turn', 2: 'a half turn', 3: 'three quarter turns', 4: 'a full turn' }[t]; const end = D[(s + (cw ? t : -t) + 8) % 4];
    return { lesson: 'm3-turns', q: `The radio dish faces ${D[s]}. It makes ${name} ${cw ? 'clockwise' : 'anticlockwise'}. Which way does it face now?`, o: [end, ...D.filter(d => d !== end)],
      hint: 'Clockwise goes north, east, south, west. Anticlockwise goes the other way.', why: `From ${D[s]}, ${name} ${cw ? 'clockwise' : 'anticlockwise'} ends facing ${end}.` }; },
  tn3b() { const D = ['north', 'east', 'south', 'west'], s = R(0, 3), e = (s + pick([1, 2, 3])) % 4, steps = (e - s + 4) % 4;
    const ans = { 1: 'a quarter turn', 2: 'a half turn', 3: 'three quarter turns' }[steps];
    return { lesson: 'm3-turns', q: `The telescope faces ${D[s]}. How far must it turn clockwise to face ${D[e]}?`, o: [ans, ...['a quarter turn', 'a half turn', 'three quarter turns', 'a full turn'].filter(x => x !== ans)],
      hint: 'Count the quarter turns clockwise: north, east, south, west.', why: `Clockwise from ${D[s]} to ${D[e]} is ${steps} quarter turn${steps > 1 ? 's' : ''}, which is ${ans}.` }; },
  ra4a() { const d = pick([25, 35, 45, 60, 70, 90, 90, 110, 125, 140, 160]), ans = d < 90 ? 'smaller than a right angle' : d === 90 ? 'a right angle' : 'bigger than a right angle';
    return { lesson: 'm4-rightangle', vis: angleVis(d), q: 'Compare this angle with a right angle. It is…', o: [ans, ...['smaller than a right angle', 'a right angle', 'bigger than a right angle', 'a straight line'].filter(x => x !== ans)],
      hint: 'A right angle is a square corner, like the corner of a book.', why: `This angle is ${d}°. A right angle is 90°, so it is ${ans}.` }; },
  ra4b() { const d = pick([20, 30, 40, 55, 65, 75, 100, 115, 130, 150, 170]), ans = d < 90 ? 'acute' : 'obtuse';
    return { lesson: 'm4-rightangle', vis: angleVis(d), q: 'What type of angle is this?', o: [ans, ans === 'acute' ? 'obtuse' : 'acute', 'right', 'straight'],
      hint: 'Acute is smaller than a right angle. Obtuse is bigger.', why: `This angle is ${d}°, which is ${d < 90 ? 'less' : 'more'} than a right angle, so it is ${ans}.` }; },
  dg5a() { const d = pick([30, 45, 60, 80, 90, 100, 120, 150, 180, 200, 240, 300]);
    const ans = d < 90 ? 'acute' : d === 90 ? 'right' : d < 180 ? 'obtuse' : d === 180 ? 'straight' : 'reflex';
    return { lesson: 'm5-degrees', vis: angleVis(d, { label: `${d}°` }), q: `What type of angle is ${d}°?`, o: [ans, ...['acute', 'right', 'obtuse', 'straight', 'reflex'].filter(x => x !== ans).slice(0, 3)],
      hint: 'Acute < 90°, right = 90°, obtuse between 90° and 180°, straight = 180°, reflex > 180°.', why: `${d}° is ${ans}.` }; },
  dg5b() { const t = pick([[1, 4, 90], [1, 2, 180], [3, 4, 270], [1, 1, 360]]); const name = { 90: 'a quarter turn', 180: 'a half turn', 270: 'three quarters of a turn', 360: 'a full turn' }[t[2]];
    return { lesson: 'm5-degrees', q: `The far side dish rotates ${name}. How many degrees is that?`, o: four(t[2], [90, 180, 270, 360, 45, 120]).map(x => `${x}°`),
      hint: 'A full turn is 360°.', why: `${name[0].toUpperCase() + name.slice(1)} is ${t[2]}°.` }; },
  as6a() { const a = R(15, 165); return { lesson: 'm6-anglesum', vis: anglesAt([{ deg: a, label: `${a}°` }, { deg: 180 - a, label: '?' }]), q: 'These angles are on a straight line. What is the missing angle?', o: four(180 - a, [360 - a, 90 - a, a, 180 - a + 10]).map(x => `${x}°`),
      hint: 'Angles on a straight line add to 180°.', why: `180° − ${a}° = ${180 - a}°.` }; },
  as6b() { for (;;) { const a = R(5, 16) * 10, b = R(5, 16) * 10, c = 360 - a - b; if (c < 40 || c > 220) continue;
    return { lesson: 'm6-anglesum', vis: anglesAt([{ deg: a, label: `${a}°` }, { deg: b, label: `${b}°` }, { deg: c, label: '?' }], { around: true }), q: 'These angles are around a point. What is the missing angle?', o: four(c, [180 - a - b, c + 10, 360 - a, a + b]).map(x => `${x}°`),
      hint: 'Angles around a point add to 360°.', why: `360° − ${a}° − ${b}° = ${c}°.` }; } },
  tr7a() { for (;;) { const a = R(25, 100), b = R(20, 100), c = 180 - a - b; if (c < 15) continue;
    return { lesson: 'm7-triangle', vis: triVis(a, b, [`${a}°`, `${b}°`, '?']), q: 'What is the missing angle in this triangle?', o: four(c, [360 - a - b, 90 - c > 0 ? 90 - c : null, c + 10, a + b, 180 - a]).map(x => `${x}°`),
      hint: 'The angles in a triangle add to 180°.', why: `180° − ${a}° − ${b}° = ${c}°.` }; } },
  tr7b() { const top = 2 * R(10, 60), base = (180 - top) / 2;
    return { lesson: 'm7-triangle', vis: triVis(base, base, ['?', '?', `${top}°`]), q: `An isosceles triangle has a top angle of ${top}°. The two base angles are equal. What is each base angle?`, o: four(base, [180 - top, base + 10, top, 90 - top / 2 + 10]).map(x => `${x}°`),
      hint: 'Subtract the top angle from 180°, then share what is left between the two equal angles.', why: `180° − ${top}° = ${180 - top}°, and ${180 - top}° ÷ 2 = ${base}°.` }; },
});
