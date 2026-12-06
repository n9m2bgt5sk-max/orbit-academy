// Mercury maths: Solar Farm (number properties), Crater Rim Rover (shapes and objects),
// Great Cliff Climb (ordering numbers and decimals) and Ice Crater Zipline (mass, capacity and ratio). Years 3 to 7.
// Every answer is calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { big, table, chain } from './vis.js';
import { R, pick, shuffle, th, gcd, four, fourW, dec, an } from './mtools.js';

const isPrime = n => { if (n < 2) return false; for (let k = 2; k * k <= n; k++) if (n % k === 0) return false; return true; };
const factors = n => { const f = []; for (let k = 1; k <= n; k++) if (n % k === 0) f.push(k); return f; };
const SHAPES = [['triangle', 3], ['quadrilateral', 4], ['pentagon', 5], ['hexagon', 6], ['heptagon', 7], ['octagon', 8]];
const SOLIDS = [   // name, faces, edges, vertices
  ['cube', 6, 12, 8], ['rectangular prism', 6, 12, 8], ['triangular prism', 5, 9, 6], ['square pyramid', 5, 8, 5],
  ['triangular pyramid', 4, 6, 4], ['pentagonal prism', 7, 15, 10], ['hexagonal prism', 8, 18, 12], ['pentagonal pyramid', 6, 10, 6], ['hexagonal pyramid', 7, 12, 7]];
const SYM = [['square', 4], ['rectangle (not a square)', 2], ['equilateral triangle', 3], ['regular pentagon', 5], ['regular hexagon', 6], ['isosceles triangle (not equilateral)', 1], ['kite', 1], ['scalene triangle', 0], ['parallelogram (not a rectangle or rhombus)', 0], ['regular octagon', 8]];
const POLY = { 3: 'triangular', 4: 'square', 5: 'pentagonal', 6: 'hexagonal', 8: 'octagonal' };

Object.assign(MATHS_LESSONS, {
  /* ---------- Solar Farm: number properties ---------- */
  'm3-oddeven': { subj: 'maths', year: 3, title: 'Odd and even numbers', ac: 'AC v9 Year 3 Mathematics: Number (odd and even numbers)', zone: 'solar',
    steps: [
      { t: 'An <b>even</b> number can be split into <b>pairs</b> with none left over. An <b>odd</b> number always has one left over.', vis: big('🔆🔆 🔆🔆 🔆🔆 = 6 (even) · 🔆🔆 🔆🔆 🔆 = 5 (odd)') },
      { t: 'Just look at the <b>last digit</b>. Even numbers end in 0, 2, 4, 6 or 8. Odd numbers end in 1, 3, 5, 7 or 9.', vis: table([['Even ends in', 'Odd ends in'], ['0 2 4 6 8', '1 3 5 7 9']]) },
      { t: '348 ends in 8, so it is <b>even</b>. 1,257 ends in 7, so it is <b>odd</b>.', vis: big('34<b>8</b> even · 1,25<b>7</b> odd') },
    ], gens: ['oe3a', 'oe3b'] },
  'm4-multiples': { subj: 'maths', year: 4, title: 'Multiples', ac: 'AC v9 Year 4 Mathematics: Number (multiplication facts and multiples)', zone: 'solar',
    steps: [
      { t: 'The <b>multiples</b> of a number are what you get when you count by that number: the multiples of 4 are 4, 8, 12, 16, 20…', vis: chain(['4', '8', '12', '16', '20', '…']) },
      { t: 'A number is a multiple of 4 if 4 goes into it <b>exactly</b>, with nothing left over. 28 = 4 × 7, so 28 is a multiple of 4.', vis: big('28 = 4 × 7 ✅') },
      { t: 'The 6th multiple of 7 is 7 × 6 = <b>42</b>.', vis: big('7, 14, 21, 28, 35, <b>42</b>') },
    ], gens: ['mu4a', 'mu4b'] },
  'm5-factors': { subj: 'maths', year: 5, title: 'Factors', ac: 'AC v9 Year 5 Mathematics: Number (factors and multiples)', zone: 'solar',
    steps: [
      { t: 'A <b>factor</b> of a number divides into it exactly. The factors of 12 are 1, 2, 3, 4, 6 and 12.', vis: big('12 ÷ 3 = 4 ✅ · 12 ÷ 5 = 2 r 2 ❌') },
      { t: 'Find factors in <b>pairs</b>: 1 × 12, 2 × 6, 3 × 4. Stop when the pairs start to repeat.', vis: table([['Pair', 'Product'], ['1 × 12', '12'], ['2 × 6', '12'], ['3 × 4', '12']]) },
      { t: 'Solar panels in a rectangle: 12 panels can be laid out as 1 × 12, 2 × 6 or 3 × 4. Each layout is a factor pair.', vis: big('▦▦▦▦<br>▦▦▦▦<br>▦▦▦▦') },
    ], gens: ['fa5a', 'fa5b'] },
  'm6-primes': { subj: 'maths', year: 6, title: 'Prime and composite numbers', ac: 'AC v9 Year 6 Mathematics: Number (prime, composite, square and triangular numbers)', zone: 'solar',
    steps: [
      { t: 'A <b>prime</b> number has exactly <b>two</b> factors: 1 and itself. 7 is prime (1 × 7 only).', vis: big('2, 3, 5, 7, 11, 13, 17, 19, 23, 29…') },
      { t: 'A <b>composite</b> number has <b>more than two</b> factors. 9 is composite: 1, 3, 9.', vis: big('9 = 3 × 3') },
      { t: '1 is <b>neither</b> prime nor composite: it has only one factor. 2 is the only even prime.', vis: table([['Number', 'Factors', 'Type'], ['1', '1', 'neither'], ['2', '1, 2', 'prime'], ['15', '1, 3, 5, 15', 'composite']]) },
    ], gens: ['pr6a', 'pr6b'] },
  'm7-squares': { subj: 'maths', year: 7, title: 'Square numbers and square roots', ac: 'AC v9 Year 7 Mathematics: Number (square numbers and square roots)', zone: 'solar',
    steps: [
      { t: 'A <b>square number</b> is a number times itself: 6² = 6 × 6 = 36. A square array of 36 panels is 6 by 6.', vis: big('6² = 36') },
      { t: 'The <b>square root</b> undoes squaring: √36 = 6, because 6 × 6 = 36.', vis: big('√36 = 6') },
      { t: 'For a number that is not a square, the root sits between two whole numbers: 30 is between 25 and 36, so √30 is between <b>5 and 6</b>.', vis: big('5² = 25 < 30 < 36 = 6²') },
    ], gens: ['sq7a', 'sq7b'] },

  /* ---------- Crater Rim Rover: shapes and objects ---------- */
  'm3-shapes2d': { subj: 'maths', year: 3, title: '2D shapes: sides and corners', ac: 'AC v9 Year 3 Mathematics: Space (classify shapes by their features)', zone: 'rimrover',
    steps: [
      { t: 'Shapes are named by how many <b>sides</b> they have. Each shape has the same number of <b>corners</b> as sides.', vis: table([['Shape', 'Sides'], ['triangle', '3'], ['quadrilateral', '4'], ['pentagon', '5'], ['hexagon', '6'], ['octagon', '8']]) },
      { t: 'Tricks: an <b>oct</b>opus has 8 legs, so an <b>oct</b>agon has 8 sides. <b>Hex</b>agon has 6, like the cells in a honeycomb.', vis: big('🐙 8 · 🐝 6') },
      { t: 'A square, a rectangle and a kite all have 4 sides, so they are all <b>quadrilaterals</b>.', vis: big('⬛ ▬ 🔷 = quadrilaterals') },
    ], gens: ['sh3a', 'sh3b'] },
  'm4-symmetry': { subj: 'maths', year: 4, title: 'Lines of symmetry', ac: 'AC v9 Year 4 Mathematics: Space (symmetry in shapes and pictures)', zone: 'rimrover',
    steps: [
      { t: 'A <b>line of symmetry</b> cuts a shape into two halves that are mirror images. If you fold along it, the halves match exactly.', vis: big('🦋 one line down the middle') },
      { t: 'A square has <b>4</b> lines of symmetry: up, across and the two diagonals. A rectangle (not a square) has only <b>2</b>.', vis: table([['Shape', 'Lines'], ['square', '4'], ['rectangle', '2'], ['equilateral triangle', '3']]) },
      { t: 'A <b>regular</b> shape (all sides and angles equal) has as many lines of symmetry as it has sides.', vis: big('regular hexagon ➜ 6 lines') },
    ], gens: ['sy4a', 'sy4b'] },
  'm5-3d': { subj: 'maths', year: 5, title: '3D objects: faces, edges and vertices', ac: 'AC v9 Year 5 Mathematics: Space (properties of objects, connecting objects and nets)', zone: 'rimrover',
    steps: [
      { t: 'A <b>face</b> is a flat surface. An <b>edge</b> is where two faces meet. A <b>vertex</b> is a corner where edges meet.', vis: big('📦 cube: 6 faces · 12 edges · 8 vertices') },
      { t: 'A <b>prism</b> has the same shape at both ends, joined by rectangles. A <b>pyramid</b> has a base and triangles that meet at a point.', vis: table([['Object', 'F', 'E', 'V'], ['triangular prism', '5', '9', '6'], ['square pyramid', '5', '8', '5']]) },
      { t: 'Check with this rule for these objects: <b>faces + vertices − edges = 2</b>. Cube: 6 + 8 − 12 = 2 ✅', vis: big('F + V − E = 2') },
    ], gens: ['td5a', 'td5b'] },
  'm6-prisms': { subj: 'maths', year: 6, title: 'Prisms and pyramids', ac: 'AC v9 Year 6 Mathematics: Space (compare and classify prisms and pyramids)', zone: 'rimrover',
    steps: [
      { t: 'A prism or pyramid is named after its <b>base</b>. A prism with hexagon ends is a <b>hexagonal prism</b>.', vis: big('⬡ ends ➜ hexagonal prism') },
      { t: 'A prism with an n-sided base has <b>n + 2</b> faces (n rectangles plus 2 ends). A pentagonal prism has 5 + 2 = <b>7</b> faces.', vis: big('prism faces = n + 2') },
      { t: 'A pyramid with an n-sided base has <b>n + 1</b> faces (n triangles plus the base). A square pyramid has 4 + 1 = <b>5</b> faces.', vis: big('pyramid faces = n + 1') },
    ], gens: ['pm6a', 'pm6b'] },
  'm7-quadangles': { subj: 'maths', year: 7, title: 'Angles in quadrilaterals', ac: 'AC v9 Year 7 Mathematics: Space (angle sums of triangles and quadrilaterals)', zone: 'rimrover',
    steps: [
      { t: 'The angles inside any <b>quadrilateral</b> add up to <b>360°</b>. You can see why: a diagonal splits it into two triangles, and 2 × 180° = 360°.', vis: big('2 × 180° = 360°') },
      { t: 'To find a missing angle, add the angles you know and subtract from 360°. 90° + 110° + 70° = 270°, so the last angle is 360° − 270° = <b>90°</b>.', vis: big('360 − 270 = 90') },
      { t: 'In a <b>parallelogram</b>, opposite angles are equal and angles next to each other add to <b>180°</b>.', vis: big('70° and 110° · 70° and 110°') },
    ], gens: ['qa7a', 'qa7b'] },

  /* ---------- Great Cliff Climb: ordering numbers and decimals ---------- */
  'm3-order': { subj: 'maths', year: 3, title: 'Comparing and ordering numbers', ac: 'AC v9 Year 3 Mathematics: Number (order natural numbers to 10,000)', zone: 'scarp',
    steps: [
      { t: 'To compare numbers, line up the digits and compare from the <b>left</b>: thousands first, then hundreds, then tens, then ones.', vis: table([['', 'Th', 'H', 'T', 'O'], ['3,482', '3', '4', '8', '2'], ['3,428', '3', '4', '2', '8']]) },
      { t: 'Thousands are the same (3), hundreds are the same (4). Tens: 8 is more than 2, so <b>3,482 > 3,428</b>.', vis: big('3,482 > 3,428') },
      { t: 'The symbol <b>&gt;</b> means "is greater than" and <b>&lt;</b> means "is less than". The open mouth faces the bigger number.', vis: big('9 > 4 · 4 < 9') },
    ], gens: ['or3a', 'or3b'] },
  'm4-decimals': { subj: 'maths', year: 4, title: 'Tenths and hundredths', ac: 'AC v9 Year 4 Mathematics: Number (decimals: tenths and hundredths)', zone: 'scarp',
    steps: [
      { t: 'A <b>decimal point</b> separates whole numbers from parts. The first place after the point is <b>tenths</b>, the next is <b>hundredths</b>.', vis: table([['Ones', '.', 'Tenths', 'Hundredths'], ['3', '.', '4', '5']]) },
      { t: '7 tenths = 7/10 = <b>0.7</b>. 7 hundredths = 7/100 = <b>0.07</b>.', vis: big('7/10 = 0.7 · 7/100 = 0.07') },
      { t: '3 + 4 tenths + 5 hundredths = <b>3.45</b>.', vis: big('3 + 0.4 + 0.05 = 3.45') },
    ], gens: ['de4a', 'de4b'] },
  'm5-orderdec': { subj: 'maths', year: 5, title: 'Comparing and rounding decimals', ac: 'AC v9 Year 5 Mathematics: Number (compare, order and round decimals)', zone: 'scarp',
    steps: [
      { t: 'Compare decimals place by place from the left. 0.6 and 0.58: the tenths are 6 and 5, so <b>0.6 is bigger</b>, even though it has fewer digits.', vis: big('0.6<b>0</b> > 0.58') },
      { t: 'Tip: add zeros so they have the same number of places. 0.6 = 0.60, and 60 hundredths is more than 58 hundredths.', vis: big('0.60 vs 0.58') },
      { t: 'To round to the nearest whole number, look at the tenths: 5 or more rounds up, less than 5 rounds down. 4.6 ➜ 5, 4.3 ➜ 4.', vis: big('4.6 ➜ 5 · 4.3 ➜ 4') },
    ], gens: ['od5a', 'od5b'] },
  'm6-adddec': { subj: 'maths', year: 6, title: 'Adding and subtracting decimals', ac: 'AC v9 Year 6 Mathematics: Number (add and subtract decimals)', zone: 'scarp',
    steps: [
      { t: 'Line up the <b>decimal points</b>, then add or subtract as usual. Fill empty places with zeros.', vis: table([['', '4', '.', '7', '0'], ['+', '2', '.', '3', '5'], ['=', '7', '.', '0', '5']]) },
      { t: 'The cliff ledges are 4.7 m and 2.35 m high. Together: 4.70 + 2.35 = <b>7.05 m</b>.', vis: big('4.70 + 2.35 = 7.05') },
      { t: 'Subtracting: 6.2 − 1.75 = 6.20 − 1.75 = <b>4.45</b>. Estimate first: about 6 − 2 = 4, so 4.45 makes sense.', vis: big('6.20 − 1.75 = 4.45') },
    ], gens: ['ad6a', 'ad6b'] },
  'm7-muldec': { subj: 'maths', year: 7, title: 'Multiplying and dividing decimals', ac: 'AC v9 Year 7 Mathematics: Number (multiply and divide decimals)', zone: 'scarp',
    steps: [
      { t: 'To multiply a decimal by a whole number, multiply as if there were no point, then put back the same number of decimal places. 2.4 × 3: 24 × 3 = 72, so <b>7.2</b>.', vis: big('2.4 × 3 = 7.2') },
      { t: 'To divide a decimal by a whole number, keep the point in the same place: 8.4 ÷ 4 = <b>2.1</b>.', vis: big('8.4 ÷ 4 = 2.1') },
      { t: 'Always check with an estimate: 2.4 × 3 is about 2 × 3 = 6, so 7.2 is sensible and 72 is not.', vis: big('≈ 6 ✅ 7.2') },
    ], gens: ['md7c', 'md7d'] },

  /* ---------- Ice Crater Zipline: mass, capacity and ratio ---------- */
  'm3-mass': { subj: 'maths', year: 3, title: 'Grams and kilograms', ac: 'AC v9 Year 3 Mathematics: Measurement (measure and compare mass with metric units)', zone: 'icecrater',
    steps: [
      { t: '<b>Mass</b> is how heavy something is. Light things are measured in <b>grams (g)</b>. Heavy things are measured in <b>kilograms (kg)</b>.', vis: big('🪶 grams · 🎒 kilograms') },
      { t: '<b>1 kilogram = 1000 grams</b>. So 2 kg = 2000 g, and half a kilogram is 500 g.', vis: big('1 kg = 1000 g') },
      { t: 'A paper clip is about 1 g. A big bottle of water (1 litre) is about 1 kg.', vis: table([['Thing', 'About'], ['paper clip', '1 g'], ['apple', '150 g'], ['1 L of water', '1 kg']]) },
    ], gens: ['ma3a', 'ma3b'] },
  'm4-capacity': { subj: 'maths', year: 4, title: 'Litres and millilitres', ac: 'AC v9 Year 4 Mathematics: Measurement (capacity in litres and millilitres)', zone: 'icecrater',
    steps: [
      { t: '<b>Capacity</b> is how much a container holds. Big amounts use <b>litres (L)</b>. Small amounts use <b>millilitres (mL)</b>.', vis: big('🥤 mL · 🪣 L') },
      { t: '<b>1 litre = 1000 millilitres</b>. 3 L = 3000 mL.', vis: big('1 L = 1000 mL') },
      { t: 'How many 250 mL cups fill a 1 L jug? 1000 ÷ 250 = <b>4</b> cups.', vis: big('250 + 250 + 250 + 250 = 1000') },
    ], gens: ['ca4a', 'ca4b'] },
  'm5-convert2': { subj: 'maths', year: 5, title: 'Converting mass and capacity', ac: 'AC v9 Year 5 Mathematics: Measurement (choose units and convert between them)', zone: 'icecrater',
    steps: [
      { t: 'To change kg to g, <b>multiply by 1000</b>. 1.5 kg = 1.5 × 1000 = <b>1500 g</b>.', vis: big('kg × 1000 = g') },
      { t: 'To change g to kg, <b>divide by 1000</b>. 2750 g = 2750 ÷ 1000 = <b>2.75 kg</b>.', vis: big('g ÷ 1000 = kg') },
      { t: 'Litres and millilitres work the same way: 3.2 L = 3200 mL, and 450 mL = 0.45 L.', vis: big('L × 1000 = mL') },
    ], gens: ['cv5a', 'cv5b'] },
  'm6-measure': { subj: 'maths', year: 6, title: 'Problems with mass and capacity', ac: 'AC v9 Year 6 Mathematics: Measurement (solve problems converting metric units)', zone: 'icecrater',
    steps: [
      { t: 'Before adding or comparing, change everything into the <b>same unit</b>.', vis: big('1.2 kg + 350 g = 1200 g + 350 g') },
      { t: 'An ice core sample is 750 g. Four samples: 4 × 750 g = 3000 g = <b>3 kg</b>.', vis: big('4 × 750 = 3000 g = 3 kg') },
      { t: 'A 2 L flask fills 400 mL bottles: 2000 ÷ 400 = <b>5</b> bottles.', vis: big('2000 ÷ 400 = 5') },
    ], gens: ['ms6a', 'ms6b'] },
  'm7-ratio': { subj: 'maths', year: 7, title: 'Ratios', ac: 'AC v9 Year 7 Mathematics: Number (recognise, represent and solve problems with ratios)', zone: 'icecrater',
    steps: [
      { t: 'A <b>ratio</b> compares amounts. If a mix has 2 scoops of ice for every 3 scoops of dust, the ratio of ice to dust is <b>2 : 3</b>.', vis: big('🧊🧊 : 🟤🟤🟤') },
      { t: 'Simplify a ratio like a fraction: divide both parts by the same number. 12 : 18 → divide by 6 → <b>2 : 3</b>.', vis: big('12 : 18 = 2 : 3') },
      { t: 'To share 30 kg in the ratio 2 : 3, there are 2 + 3 = 5 parts. One part = 30 ÷ 5 = 6 kg. So the shares are <b>12 kg and 18 kg</b>.', vis: big('30 ÷ 5 = 6 · 2 × 6 = 12 · 3 × 6 = 18') },
    ], gens: ['ra7a', 'ra7b'] },
});

Object.assign(GENS, {
  /* Solar Farm */
  oe3a() { const odd = Math.random() < 0.5, word = odd ? 'odd' : 'even'; let c; do c = R(11, 999); while ((c % 2 === 1) !== odd);
    const wrong = []; while (wrong.length < 3) { const w = R(11, 999); if ((w % 2 === 1) !== odd && !wrong.includes(w)) wrong.push(w); }
    return { q: `Which of these numbers is ${word}?`, o: [th(c), ...wrong.map(th)], hint: 'Look at the last digit only.', why: `${th(c)} ends in ${c % 10}, so it is ${word}.` }; },
  oe3b() { const n = R(9, 40), even = n % 2 === 0;
    return { q: `Mercury Base has ${n} solar panels. Can they be put into pairs with none left over?`, o: even ? [`Yes, because ${n} is even.`, `No, because ${n} is odd.`, `Yes, because ${n} is odd.`, `No, because ${n} is even.`] : [`No, because ${n} is odd.`, `Yes, because ${n} is even.`, `Yes, because ${n} is odd.`, `No, because ${n} is even.`],
      hint: 'Even numbers split into pairs exactly.', why: `${n} ends in ${n % 10}, so it is ${even ? 'even' : 'odd'}. ${even ? 'It splits into pairs with none left over.' : 'There is always one left over.'}` }; },
  mu4a() { const k = R(3, 9), c = k * R(3, 10); const w = []; while (w.length < 3) { const x = R(10, 95); if (x % k && !w.includes(x)) w.push(x); }
    return { q: `Which number is a multiple of ${k}?`, o: [th(c), ...w.map(th)], hint: `Count by ${k}s, or check which one ${k} divides into exactly.`, why: `${c} = ${k} × ${c / k}, so it is a multiple of ${k}.` }; },
  mu4b() { const k = R(3, 9), n = R(4, 10), c = k * n;
    return { q: `What is the ${n === 4 ? '4th' : n + 'th'} multiple of ${k}?`, o: four(c, [k * (n - 1), k * (n + 1), k + n, c + 1]), hint: `Count by ${k}s, ${n} times.`, why: `The ${n}th multiple of ${k} is ${k} × ${n} = ${c}.` }; },
  fa5a() { const n = pick([24, 30, 36, 40, 42, 45, 48, 56, 60, 63, 72]), F = factors(n).filter(f => f > 1 && f < n), c = pick(F);
    const w = shuffle([...Array(n).keys()].filter(x => x > 1 && x < n && n % x)).slice(0, 3);
    return { q: `Which number is a factor of ${n}?`, o: [th(c), ...w.map(th)], hint: `Which number divides into ${n} with nothing left over?`, why: `${n} ÷ ${c} = ${n / c} exactly, so ${c} is a factor of ${n}.` }; },
  fa5b() { const n = pick([12, 16, 18, 20, 24, 28, 30, 36, 40]), F = factors(n);
    return { q: `How many factors does ${n} have?`, o: four(F.length, [F.length - 1, F.length + 1, F.length - 2, F.length + 2]), hint: 'List the factor pairs, then count every number.', why: `The factors of ${n} are ${F.join(', ')}. That is ${F.length} factors.` }; },
  pr6a() { const p = pick([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71]); const w = shuffle([1, 9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57, 63, 69, 77, 91]).slice(0, 3);
    return { q: 'Which of these numbers is prime?', o: [th(p), ...w.map(th)], hint: 'A prime has exactly two factors: 1 and itself. Check if any small number divides the others.', why: `${p} can only be made as 1 × ${p}, so it is prime. ${w.map(x => x === 1 ? '1 is neither prime nor composite' : `${x} = ${factors(x)[1]} × ${x / factors(x)[1]}`).join('; ')}.` }; },
  pr6b() { const c = pick([9, 15, 21, 25, 27, 33, 35, 39, 49, 51, 57, 87, 91]); const w = shuffle([2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53]).slice(0, 3);
    return { q: 'Which of these numbers is composite?', o: [th(c), ...w.map(th)], hint: 'A composite number has more than two factors. Try dividing by 3, 5 and 7.', why: `${c} = ${factors(c)[1]} × ${c / factors(c)[1]}, so it has more than two factors. It is composite. The others are prime.` }; },
  sq7a() { const r = R(4, 15), n = r * r;
    return { q: `What is √${n}?`, o: four(r, [n / 2, r + 1, r - 1, r * 2]), hint: `Which number times itself makes ${n}?`, why: `${r} × ${r} = ${n}, so √${n} = ${r}.` }; },
  sq7b() { let n; do n = R(20, 220); while (Number.isInteger(Math.sqrt(n))); const a = Math.floor(Math.sqrt(n));
    return { q: `√${n} is between which two whole numbers?`, o: [`${a} and ${a + 1}`, `${a + 1} and ${a + 2}`, `${a - 1} and ${a}`, `${Math.floor(n / 2) - 1} and ${Math.floor(n / 2)}`], hint: 'Find the square numbers just below and just above.', why: `${a}² = ${a * a} and ${a + 1}² = ${(a + 1) ** 2}. ${n} is between them, so √${n} is between ${a} and ${a + 1}.` }; },

  /* Crater Rim Rover */
  sh3a() { const [nm, n] = pick(SHAPES), ask = pick(['sides', 'corners']);
    return { q: `How many ${ask} does a ${nm} have?`, o: four(n, [n + 1, n - 1, n + 2, n * 2]), hint: 'Use the shape table from the lesson.', why: `A ${nm} has ${n} sides and ${n} corners.` }; },
  sh3b() { const [nm, n] = pick(SHAPES);
    return { q: `A flat shape has ${n} straight sides. What is it called?`, o: fourW(nm, SHAPES.map(s => s[0])), hint: 'Count the sides: 3 tri, 4 quad, 5 pent, 6 hex, 8 oct.', why: `A shape with ${n} sides is a ${nm}.` }; },
  sy4a() { const [nm, n] = pick(SYM);
    return { q: `How many lines of symmetry does ${an(nm)} have?`, o: four(n, [n + 1, n - 1, n * 2, 4, 2]), hint: 'Imagine folding the shape so the two halves match exactly.', why: `${an(nm)[0].toUpperCase() + an(nm).slice(1)} has ${n} line${n === 1 ? '' : 's'} of symmetry.` }; },
  sy4b() { const c = pick(['A', 'H', 'M', 'T', 'U', 'V', 'W', 'Y', 'O', 'X']), w = shuffle(['F', 'G', 'J', 'L', 'N', 'P', 'R', 'S', 'Z', 'Q']).slice(0, 3);
    return { q: 'Which capital letter has a line of symmetry straight down the middle?', vis: big(shuffle([c, ...w]).join('  ')), o: [c, ...w], hint: 'Imagine a mirror standing up in the middle of each letter.', why: `The two halves of ${c} match when folded down the middle. ${w.join(', ')} do not.` }; },
  td5a() { const [nm, F, E, V] = pick(SOLIDS), ask = pick(['faces', 'edges', 'vertices']), c = { faces: F, edges: E, vertices: V }[ask];
    return { q: `How many ${ask} does a ${nm} have?`, o: four(c, [F, E, V, c + 1, c - 1, c + 2].filter(x => x !== c)), hint: `Faces are flat surfaces, edges are where faces meet, vertices are corners.`, why: `A ${nm} has ${F} faces, ${E} edges and ${V} vertices.` }; },
  td5b() { const [nm, F, E, V] = pick(SOLIDS); const miss = pick(['F', 'E', 'V']);
    const q = miss === 'F' ? `A ${nm} has ${V} vertices and ${E} edges. Use F + V − E = 2 to find how many faces it has.` : miss === 'V' ? `A ${nm} has ${F} faces and ${E} edges. Use F + V − E = 2 to find how many vertices it has.` : `A ${nm} has ${F} faces and ${V} vertices. Use F + V − E = 2 to find how many edges it has.`;
    const c = { F, E, V }[miss];
    return { q, o: four(c, [c + 1, c - 1, c + 2, c + 4]), hint: 'Put the numbers you know into the rule and work out the missing one.', why: miss === 'E' ? `${F} + ${V} − E = 2, so E = ${F} + ${V} − 2 = ${E}.` : miss === 'F' ? `F + ${V} − ${E} = 2, so F = 2 + ${E} − ${V} = ${F}.` : `${F} + V − ${E} = 2, so V = 2 + ${E} − ${F} = ${V}.` }; },
  pm6a() { const n = pick([3, 4, 5, 6, 8]), kind = pick(['prism', 'pyramid']), c = kind === 'prism' ? n + 2 : n + 1, nm = `${POLY[n]} ${kind}`;
    return { q: `How many faces does a ${nm} have?`, o: four(c, [kind === 'prism' ? n + 1 : n + 2, n, n * 2, c + 2]), hint: kind === 'prism' ? 'Count the rectangles round the sides, then add the 2 ends.' : 'Count the triangles, then add the base.', why: kind === 'prism' ? `A ${nm} has ${n} rectangle faces plus 2 ends: ${n} + 2 = ${c}.` : `A ${nm} has ${n} triangle faces plus 1 base: ${n} + 1 = ${c}.` }; },
  pm6b() { const n = pick([3, 5, 6, 8]), kind = pick(['prism', 'pyramid']), nm = `${POLY[n]} ${kind}`;
    const desc = kind === 'prism' ? `two matching ${SHAPES.find(s => s[1] === n)[0]} ends joined by ${n} rectangles` : `a ${SHAPES.find(s => s[1] === n)[0]} base and ${n} triangles meeting at a point`;
    const other = kind === 'prism' ? 'pyramid' : 'prism', n2 = n === 6 ? 5 : 6;
    return { q: `A 3D object has ${desc}. What is it?`, o: [nm, `${POLY[n]} ${other}`, `${POLY[n2]} ${kind}`, `${POLY[n2]} ${other}`], hint: 'Look at the base shape, then decide: matching ends (prism) or a point (pyramid)?', why: `Its base is a ${SHAPES.find(s => s[1] === n)[0]}, and it has ${kind === 'prism' ? 'two matching ends' : 'triangles meeting at a point'}, so it is a ${nm}.` }; },
  qa7a() { for (;;) { const a = R(6, 14) * 10, b = R(5, 13) * 10, c = R(5, 12) * 10, d = 360 - a - b - c; if (d < 40 || d > 170) continue;
    return { q: `Three angles of a quadrilateral are ${a}°, ${b}° and ${c}°. What is the fourth angle?`, o: four(d, [180 - (a + b + c - 180), 360 - a - b, d + 10, d - 10, 180 - d].filter(x => x > 0)).map(x => x + '°'), hint: 'The angles in a quadrilateral add up to 360°.', why: `${a} + ${b} + ${c} = ${a + b + c}. 360 − ${a + b + c} = ${d}°.` }; } },
  qa7b() { const a = R(5, 16) * 5, ask = pick(['next', 'opposite']), c = ask === 'next' ? 180 - a : a;
    return { q: `One angle of a parallelogram is ${a}°. What size is the angle ${ask === 'next' ? 'next to it' : 'opposite it'}?`, o: four(c, [ask === 'next' ? a : 180 - a, 360 - a, 90, c + 10]).map(x => x + '°'), hint: 'Opposite angles are equal. Angles next to each other add to 180°.', why: ask === 'next' ? `Angles next to each other add to 180°: 180 − ${a} = ${c}°.` : `Opposite angles in a parallelogram are equal, so it is also ${a}°.` }; },

  /* Great Cliff Climb */
  or3a() { const base = R(1, 8) * 1000 + R(1, 9) * 100; const ns = new Set(); while (ns.size < 4) ns.add(base + pick([R(0, 9) * 10 + R(0, 9), R(0, 9) * 100 + R(0, 9), R(0, 9) * 10])); const arr = [...ns], big2 = Math.max(...arr), small = Math.min(...arr), ask = pick(['highest', 'lowest']), c = ask === 'highest' ? big2 : small;
    return { q: `Four cliffs on Mercury are ${arr.map(x => th(x) + ' m').join(', ')} high. Which is the ${ask}?`, o: [th(c) + ' m', ...arr.filter(x => x !== c).map(x => th(x) + ' m')], hint: 'Compare thousands, then hundreds, then tens, then ones.', why: `Comparing from the left, ${th(c)} m is the ${ask}.` }; },
  or3b() { const a = R(1000, 9999); let b; do b = a + pick([-1, 1]) * pick([10, 100, 1, 90, 9]); while (b === a || b < 1000); const sym = a > b ? '>' : '<';
    return { q: `Which sign makes this true? ${th(a)} ☐ ${th(b)}`, o: [sym, sym === '>' ? '<' : '>', '=', '+'], hint: 'Compare the digits from the left. The open side of the sign faces the bigger number.', why: `${th(a)} is ${a > b ? 'greater' : 'less'} than ${th(b)}, so ${th(a)} ${sym} ${th(b)}.` }; },
  de4a() { const n = R(1, 9), kind = pick(['tenths', 'hundredths']), c = kind === 'tenths' ? n / 10 : n / 100;
    return { q: `What is ${n} ${kind} written as a decimal?`, o: [dec(c), dec(kind === 'tenths' ? n / 100 : n / 10), dec(n), kind === 'tenths' ? `0.${n}0${n}` : `${n}.0`], hint: 'Tenths go in the first place after the point. Hundredths go in the second.', why: `${n} ${kind} = ${n}/${kind === 'tenths' ? 10 : 100} = ${dec(c)}.` }; },
  de4b() { const [o, t, h] = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]), c = `${o}.${t}${h}`;
    return { q: `What is ${o} + ${t} tenths + ${h} hundredths?`, o: [c, `${o}.${h}${t}`, `${t}.${o}${h}`, `${o}${t}.${h}`], hint: 'Ones, then the point, then tenths, then hundredths.', why: `${o} + 0.${t} + 0.0${h} = ${c}.` }; },
  od5a() { const a = R(1, 9), opts = shuffle([`${a}.${R(1, 9)}`, `${a}.${R(1, 9)}${R(1, 9)}`, `${a}.0${R(1, 9)}`, `${a}.${R(1, 9)}${R(0, 9)}${R(1, 9)}`]); const vals = opts.map(Number); if (new Set(vals).size < 4) return GENS.od5a(); const ask = pick(['largest', 'smallest']); const c = opts[vals.indexOf(ask === 'largest' ? Math.max(...vals) : Math.min(...vals))];
    return { q: `Which decimal is the ${ask}?`, o: [c, ...opts.filter(x => x !== c)], hint: 'Add zeros so they all have the same number of places, then compare.', why: `Written with the same number of places: ${opts.map(x => Number(x).toFixed(3)).join(', ')}. The ${ask} is ${c}.` }; },
  od5b() { const w = R(2, 40), t = R(0, 9), h = R(0, 9), x = `${w}.${t}${h}`, c = t >= 5 ? w + 1 : w;
    return { q: `Round ${x} to the nearest whole number.`, o: four(c, [t >= 5 ? w : w + 1, w + 2, w - 1, w * 10]), hint: 'Look at the tenths digit: 5 or more rounds up.', why: `The tenths digit is ${t}, which is ${t >= 5 ? '5 or more, so round up' : 'less than 5, so round down'}: ${c}.` }; },
  ad6a() { const a = R(11, 99) / 10, b = R(101, 999) / 100, c = +(a + b).toFixed(2);
    return { q: `A cliff path has two ledges, ${dec(a)} m and ${dec(b)} m high. What is their total height?`, o: four(c, [+(a / 10 + b).toFixed(3), +(a + b / 10).toFixed(3), +(c + 1).toFixed(2), +(c - 0.1).toFixed(2), +(c + 0.1).toFixed(2)], dec).map(x => x + ' m'), hint: 'Line up the decimal points. Write the first number with two places.', why: `${a.toFixed(2)} + ${b.toFixed(2)} = ${c.toFixed(2)} m.` }; },
  ad6b() { const a = R(40, 99) / 10, b = R(101, Math.floor(a * 100) - 50) / 100, c = +(a - b).toFixed(2);
    return { q: `What is ${dec(a)} − ${dec(b)}?`, o: four(c, [+(c + 0.1).toFixed(2), +(c - 0.1).toFixed(2), +(c + 1).toFixed(2), +(c + 0.01).toFixed(2)], dec), hint: 'Write both with two decimal places, line up the points, then subtract.', why: `${a.toFixed(2)} − ${b.toFixed(2)} = ${c.toFixed(2)}.` }; },
  md7c() { const a = R(11, 99) / 10, n = R(3, 9), c = +(a * n).toFixed(2);
    return { q: `A climbing rope piece is ${dec(a)} m long. How long are ${n} pieces end to end?`, o: four(c, [+(c * 10).toFixed(1), +(c / 10).toFixed(3), +(a + n).toFixed(2), +(c + n / 10).toFixed(2)], dec).map(x => x + ' m'), hint: 'Multiply without the point, then put one decimal place back.', why: `${Math.round(a * 10)} × ${n} = ${Math.round(a * 10) * n}, so ${dec(a)} × ${n} = ${dec(c)} m.` }; },
  md7d() { const n = R(3, 9), ans = R(11, 99) / 10, a = +(ans * n).toFixed(1);
    return { q: `What is ${dec(a)} ÷ ${n}?`, o: four(ans, [+(ans * 10).toFixed(1), +(ans / 10).toFixed(3), +(ans + 1).toFixed(1), +(ans - 0.1).toFixed(1)], dec), hint: 'Divide as normal and keep the decimal point in the same place.', why: `${dec(a)} ÷ ${n} = ${dec(ans)}. Check: ${dec(ans)} × ${n} = ${dec(a)}.` }; },

  /* Ice Crater Zipline */
  ma3a() { const items = [['a paper clip', 'g'], ['an apple', 'g'], ['a pencil', 'g'], ['a slice of bread', 'g'], ['a coin', 'g'], ['a full suitcase', 'kg'], ['a bag of potatoes', 'kg'], ['a dog', 'kg'], ['a bicycle', 'kg'], ['a grown-up', 'kg']]; const [nm, u] = pick(items);
    return { q: `Which unit would you use to measure the mass of ${nm}?`, o: u === 'g' ? ['grams (g)', 'kilograms (kg)', 'litres (L)', 'metres (m)'] : ['kilograms (kg)', 'grams (g)', 'millilitres (mL)', 'centimetres (cm)'], hint: 'Mass is measured in grams or kilograms. Light things use grams.', why: `${nm[0].toUpperCase() + nm.slice(1)} is ${u === 'g' ? 'light, so we use grams' : 'heavy, so we use kilograms'}.` }; },
  ma3b() { const a = pick([[1, 1000], [2, 2000], [3, 3000], [5, 5000], [0.5, 500]]), dir = pick(['kg', 'g']);
    return dir === 'kg' ? { q: `How many grams are in ${a[0] === 0.5 ? 'half a kilogram' : a[0] + ' kg'}?`, o: four(a[1], [a[1] / 10, a[1] * 10, a[0] * 100, a[1] + 100]).map(x => x + ' g'), hint: '1 kg = 1000 g.', why: `1 kg = 1000 g, so ${a[0] === 0.5 ? 'half a kilogram' : a[0] + ' kg'} = ${a[1]} g.` }
      : { q: `A bag of ice samples has a mass of ${th(a[1])} g. How many kilograms is that?`, o: four(a[0], [a[0] * 10, a[1], a[0] + 1, a[0] * 100], dec).map(x => x + ' kg'), hint: '1000 g = 1 kg.', why: `${th(a[1])} g ÷ 1000 = ${dec(a[0])} kg.` }; },
  ca4a() { const L = R(2, 9), ml = L * 1000;
    return { q: `How many millilitres are in ${L} litres?`, o: four(ml, [L * 100, L * 10, L * 10000, ml + 100]).map(x => x + ' mL'), hint: '1 L = 1000 mL.', why: `${L} × 1000 = ${th(ml)} mL.` }; },
  ca4b() { const cup = pick([100, 200, 250, 500]), L = pick([1, 2, 3]), c = L * 1000 / cup;
    return { q: `How many ${cup} mL cups can be filled from a ${L} litre flask of melted ice?`, o: four(c, [c * 2, c / 2, c + 1, L * cup / 100]), hint: `Change litres to millilitres first, then share into ${cup} mL cups.`, why: `${L} L = ${th(L * 1000)} mL. ${th(L * 1000)} ÷ ${cup} = ${c} cups.` }; },
  cv5a() { const kg = R(11, 95) / 10, g = Math.round(kg * 1000);
    return { q: `An ice core has a mass of ${dec(kg)} kg. What is that in grams?`, o: four(g, [g / 10, g * 10, Math.round(kg * 100), g + 100]).map(x => x + ' g'), hint: 'kg × 1000 = g.', why: `${dec(kg)} × 1000 = ${th(g)} g.` }; },
  cv5b() { const ml = R(3, 98) * 50, L = ml / 1000;
    return { q: `A flask holds ${th(ml)} mL. How many litres is that?`, o: four(L, [ml / 100, ml / 10, L * 10, +(L + 1).toFixed(3)], dec).map(x => x + ' L'), hint: 'mL ÷ 1000 = L.', why: `${th(ml)} ÷ 1000 = ${dec(L)} L.` }; },
  ms6a() { const each = pick([250, 400, 450, 600, 750, 1250]), n = R(3, 8), tot = each * n;
    return { q: `Each ice core sample has a mass of ${th(each)} g. What is the total mass of ${n} samples, in kilograms?`, o: four(tot / 1000, [tot / 100, tot, tot / 10000, (each + n) / 1000], dec).map(x => x + ' kg'), hint: 'Multiply to find the total in grams, then divide by 1000.', why: `${n} × ${th(each)} g = ${th(tot)} g = ${dec(tot / 1000)} kg.` }; },
  ms6b() { const bottle = pick([250, 400, 500, 750]); let L; do L = R(2, 9); while ((L * 1000) % bottle); const c = L * 1000 / bottle;
    return { q: `A ${L} L tank of water is poured into ${bottle} mL bottles. How many bottles are filled?`, o: four(c, [c * 10, c / 2, c + 2, L * bottle / 1000]), hint: 'Change litres to millilitres, then divide.', why: `${L} L = ${th(L * 1000)} mL. ${th(L * 1000)} ÷ ${bottle} = ${c} bottles.` }; },
  ra7a() { const a = R(1, 7), b = R(2, 9); if (gcd(a, b) !== 1 || a === b) return GENS.ra7a(); const k = R(2, 9), A = a * k, B = b * k;
    return { q: `Write the ratio ${A} : ${B} in simplest form.`, o: [`${a} : ${b}`, `${b} : ${a}`, `${a + 1} : ${b + 1}`, `${a} : ${b + 1}`], hint: 'Find the biggest number that divides into both parts.', why: `Both ${A} and ${B} divide by ${k}: ${A} ÷ ${k} = ${a}, ${B} ÷ ${k} = ${b}. So ${A} : ${B} = ${a} : ${b}.` }; },
  ra7b() { const a = R(1, 5), b = R(2, 6); if (a === b) return GENS.ra7b(); const part = R(2, 12), tot = (a + b) * part, who = pick(['first', 'second']), c = (who === 'first' ? a : b) * part;
    return { q: `${tot} kg of ice is shared between two drill teams in the ratio ${a} : ${b}. How much does the ${who} team get?`, o: four(c, [(who === 'first' ? b : a) * part, tot / 2, Math.round(tot / a), c + part]).map(x => x + ' kg'), hint: `Add the parts (${a} + ${b}), share the total, then multiply.`, why: `${a} + ${b} = ${a + b} parts. One part = ${tot} ÷ ${a + b} = ${part} kg. The ${who} team gets ${who === 'first' ? a : b} × ${part} = ${c} kg.` }; },
});
