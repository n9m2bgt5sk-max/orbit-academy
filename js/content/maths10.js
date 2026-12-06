// Neptune maths (Triton Base): Geyser Plains (patterns and algebra), Cantaloupe Drive (fractions, decimals and percentages),
// Frost Zipline (mass, scales, time zones and speed) and Polar Cap Climb (shapes, transformations and parallel lines). Years 3 to 7.
// Every answer is calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { big, table, chain } from './vis.js';
import { R, pick, shuffle, th, gcd, four, fourW, dec } from './mtools.js';

const fourS = (c, cands) => { const out = [c]; for (const x of cands) if (x && !out.includes(x) && out.length < 4) out.push(x); return out; };
const fs = (n, d) => `${n}/${d}`;
const simp = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
const term = (a, n) => (a === 1 ? n : a === -1 ? '−' + n : a + n);

Object.assign(MATHS_LESSONS, {
  /* ---------- Geyser Plains: patterns and algebra ---------- */
  'm3-equal': { subj: 'maths', year: 3, title: 'The equals sign means "the same as"', ac: 'AC v9 Year 3 Mathematics: Algebra (equivalent number sentences)', zone: 'plumes',
    steps: [
      { t: 'The <b>equals sign</b> (=) means both sides are <b>the same amount</b>, like a balanced see-saw.', vis: big('⚖️ 3 + 5 = 8') },
      { t: 'Both sides can have sums: 3 + 5 = 2 + <b>6</b>. Both sides make 8.', vis: big('3 + 5 = 2 + 6') },
      { t: 'To find a missing number, work out one side, then make the other side match.', vis: big('7 + 4 = ? + 5 ➜ 11 = 6 + 5') },
    ], gens: ['eq3a', 'eq3b'] },
  'm4-rulesin': { subj: 'maths', year: 4, title: 'Input and output rules', ac: 'AC v9 Year 4 Mathematics: Algebra (find unknown values and rules in tables)', zone: 'plumes',
    steps: [
      { t: 'A <b>rule machine</b> changes each <b>input</b> into an <b>output</b> the same way.', vis: chain(['in', '× 3', 'out']) },
      { t: 'Look at the pairs to find the rule: 2 ➜ 6, 4 ➜ 12, 5 ➜ 15. The rule is <b>× 3</b>.', vis: table([['In', 'Out'], ['2', '6'], ['4', '12'], ['5', '15']]) },
      { t: 'Check the rule works for <b>every</b> pair before you use it.', vis: big('✅ all pairs') },
    ], gens: ['ru4a', 'ru4b'] },
  'm5-growpattern': { subj: 'maths', year: 5, title: 'Growing patterns', ac: 'AC v9 Year 5 Mathematics: Algebra (describe and continue growing patterns)', zone: 'plumes',
    steps: [
      { t: 'A <b>growing pattern</b> gets bigger by the same amount each step. Ice blocks: 4, 7, 10, 13… grows by 3.', vis: chain(['4', '7', '10', '13']) },
      { t: 'To find the 10th step, you don\'t have to draw them all. Start at 4 and add 3 nine times: 4 + 9 × 3 = <b>31</b>.', vis: big('4 + 9 × 3 = 31') },
      { t: 'The rule can be written: number of blocks = 3 × step + 1.', vis: big('3 × 10 + 1 = 31') },
    ], gens: ['gp5a', 'gp5b'] },
  'm6-nthterm': { subj: 'maths', year: 6, title: 'Rules for patterns', ac: 'AC v9 Year 6 Mathematics: Algebra (rules for patterns using words and symbols)', zone: 'plumes',
    steps: [
      { t: 'A rule like "<b>multiply the step number by 4, then add 2</b>" tells you any term straight away.', vis: big('step 5 ➜ 5 × 4 + 2 = 22') },
      { t: 'To find a rule from a table, the difference between terms tells you what to multiply by.', vis: table([['Step', '1', '2', '3', '4'], ['Value', '6', '10', '14', '18']]) },
      { t: 'Here the difference is 4. Step 1 is 6 = 1 × 4 + 2, so the rule is <b>4 × step + 2</b>.', vis: big('4n + 2') },
    ], gens: ['nt6a', 'nt6b'] },
  'm7-simplify': { subj: 'maths', year: 7, title: 'Collecting like terms', ac: 'AC v9 Year 7 Mathematics: Algebra (simplify algebraic expressions)', zone: 'plumes',
    steps: [
      { t: '<b>Like terms</b> have the same letter: 3a and 5a are like terms. 3a and 5b are not.', vis: big('3a + 5a = 8a') },
      { t: 'Add or subtract the numbers in front (the <b>coefficients</b>) of like terms.', vis: big('7x − 2x = 5x') },
      { t: 'Keep different letters separate: 4a + 3b + 2a = <b>6a + 3b</b>.', vis: big('4a + 2a + 3b = 6a + 3b') },
    ], gens: ['si7a', 'si7b'] },

  /* ---------- Cantaloupe Drive: fractions, decimals and percentages ---------- */
  'm3-halves': { subj: 'maths', year: 3, title: 'Halves and quarters of a group', ac: 'AC v9 Year 3 Mathematics: Number (unit fractions of collections)', zone: 'cantaloupe',
    steps: [
      { t: 'To find <b>half</b> of a group, share it into 2 equal groups. Half of 12 is 6.', vis: big('🧊🧊🧊🧊🧊🧊 | 🧊🧊🧊🧊🧊🧊') },
      { t: 'To find a <b>quarter</b>, share into 4 equal groups. A quarter of 12 is 3.', vis: big('🧊🧊🧊 | 🧊🧊🧊 | 🧊🧊🧊 | 🧊🧊🧊') },
      { t: 'Quick trick: a quarter is half of a half. Half of 12 = 6, half of 6 = 3.', vis: big('12 ➜ 6 ➜ 3') },
    ], gens: ['ha3a', 'ha3b'] },
  'm4-tenths': { subj: 'maths', year: 4, title: 'Tenths as decimals', ac: 'AC v9 Year 4 Mathematics: Number (decimals to tenths)', zone: 'cantaloupe',
    steps: [
      { t: 'Cut a whole into <b>10 equal parts</b>. Each part is one <b>tenth</b>: 1/10 = <b>0.1</b>.', vis: big('▮▯▯▯▯▯▯▯▯▯ = 0.1') },
      { t: '7 tenths = 7/10 = <b>0.7</b>. The digit after the decimal point shows tenths.', vis: big('7/10 = 0.7') },
      { t: '2 wholes and 3 tenths = <b>2.3</b>.', vis: big('2 + 0.3 = 2.3') },
    ], gens: ['te4a', 'te4b'] },
  'm5-decfrac': { subj: 'maths', year: 5, title: 'Hundredths: fractions and decimals', ac: 'AC v9 Year 5 Mathematics: Number (connect fractions and decimals to hundredths)', zone: 'cantaloupe',
    steps: [
      { t: 'A hundredth is 1/100 = <b>0.01</b>. 37 hundredths = 37/100 = <b>0.37</b>.', vis: big('37/100 = 0.37') },
      { t: 'Fewer than 10 hundredths needs a zero: 5/100 = <b>0.05</b>.', vis: big('5/100 = 0.05') },
      { t: 'Some fractions are easy to turn into hundredths: 1/4 = 25/100 = 0.25; 3/5 = 60/100 = 0.6.', vis: table([['Fraction', 'Hundredths', 'Decimal'], ['1/2', '50/100', '0.5'], ['1/4', '25/100', '0.25'], ['3/4', '75/100', '0.75']]) },
    ], gens: ['df5a', 'df5b'] },
  'm6-fracofqty': { subj: 'maths', year: 6, title: 'Fractions of amounts', ac: 'AC v9 Year 6 Mathematics: Number (find a fraction of a quantity)', zone: 'cantaloupe',
    steps: [
      { t: 'To find <b>3/5 of 40</b>, first find 1/5: 40 ÷ 5 = 8.', vis: big('40 ÷ 5 = 8') },
      { t: 'Then multiply by the top number: 3 × 8 = <b>24</b>.', vis: big('3 × 8 = 24') },
      { t: 'Divide by the bottom, multiply by the top.', vis: big('÷ bottom, × top') },
    ], gens: ['fq6a', 'fq6b'] },
  'm7-fdpconv': { subj: 'maths', year: 7, title: 'Fractions, decimals and percentages', ac: 'AC v9 Year 7 Mathematics: Number (connect fractions, decimals and percentages)', zone: 'cantaloupe',
    steps: [
      { t: 'Fractions, decimals and percentages are three ways to write the same amount.', vis: table([['Fraction', 'Decimal', 'Percent'], ['1/8', '0.125', '12.5%'], ['3/20', '0.15', '15%'], ['7/4', '1.75', '175%']]) },
      { t: 'Fraction to decimal: divide top by bottom. 3/8 = 3 ÷ 8 = 0.375.', vis: big('3 ÷ 8 = 0.375') },
      { t: 'Decimal to percent: multiply by 100. 0.375 = <b>37.5%</b>.', vis: big('0.375 × 100 = 37.5%') },
    ], gens: ['fp7a', 'fp7b'] },

  /* ---------- Frost Zipline: mass, scales, time zones and speed ---------- */
  'm3-grams': { subj: 'maths', year: 3, title: 'Grams and kilograms', ac: 'AC v9 Year 3 Mathematics: Measurement (mass using metric units)', zone: 'frostzip',
    steps: [
      { t: 'Light things are measured in <b>grams (g)</b>. Heavy things are measured in <b>kilograms (kg)</b>.', vis: big('🪶 g · 🧳 kg') },
      { t: '<b>1 kg = 1,000 g</b>. A litre of water has a mass of about 1 kg.', vis: big('1 kg = 1,000 g') },
      { t: 'A paperclip is about 1 g. A loaf of bread is about 700 g. A child might be about 30 kg.', vis: table([['Thing', 'About'], ['paperclip', '1 g'], ['apple', '150 g'], ['bag of flour', '1 kg'], ['child', '30 kg']]) },
    ], gens: ['gk3a', 'gk3b'] },
  'm4-readscale': { subj: 'maths', year: 4, title: 'Reading scales', ac: 'AC v9 Year 4 Mathematics: Measurement (interpret unmarked and partial units on scales)', zone: 'frostzip',
    steps: [
      { t: 'Not every mark on a scale is labelled. Work out what each <b>small step</b> is worth.', vis: big('0 ··· ··· 100') },
      { t: 'If 0 to 100 is split into 4 equal steps, each step is 100 ÷ 4 = <b>25</b>.', vis: chain(['0', '25', '50', '75', '100']) },
      { t: 'Count the steps from the last labelled number: 3 steps past 200 (steps of 25) is <b>275</b>.', vis: big('200 + 3 × 25 = 275') },
    ], gens: ['rs4a', 'rs4b'] },
  'm5-gramconv': { subj: 'maths', year: 5, title: 'Converting grams and kilograms', ac: 'AC v9 Year 5 Mathematics: Measurement (convert between units of mass)', zone: 'frostzip',
    steps: [
      { t: 'kg to g: <b>multiply</b> by 1,000. 2.5 kg = <b>2,500 g</b>.', vis: big('2.5 kg = 2,500 g') },
      { t: 'g to kg: <b>divide</b> by 1,000. 750 g = <b>0.75 kg</b>.', vis: big('750 g = 0.75 kg') },
      { t: 'Compare masses by changing them to the <b>same unit</b> first.', vis: big('1.2 kg vs 900 g ➜ 1,200 g vs 900 g') },
    ], gens: ['gc5a', 'gc5b'] },
  'm6-timezones': { subj: 'maths', year: 6, title: 'Australian time zones', ac: 'AC v9 Year 6 Mathematics: Measurement (time zones and 24-hour time)', zone: 'frostzip',
    steps: [
      { t: 'Australia has three main <b>time zones</b> on standard time: Eastern (AEST), Central (ACST) and Western (AWST).', vis: table([['Zone', 'Places', 'Compared with Brisbane'], ['AEST', 'Qld, NSW, Vic, Tas, ACT', 'same'], ['ACST', 'NT, SA', '30 min behind'], ['AWST', 'WA', '2 h behind']]) },
      { t: 'When it is 12:00 in Brisbane, it is 11:30 in Darwin and 10:00 in Perth.', vis: big('🕛 Brisbane 12:00 · Darwin 11:30 · Perth 10:00') },
      { t: 'In summer, some states use daylight saving and move clocks forward 1 hour, but Queensland, WA and the NT do not.', vis: big('☀️ +1 h in some states') },
    ], gens: ['tz6a', 'tz6b'] },
  'm7-speed': { subj: 'maths', year: 7, title: 'Speed, distance and time', ac: 'AC v9 Year 7 Mathematics: Measurement (rates, including speed)', zone: 'frostzip',
    steps: [
      { t: '<b>Speed</b> is distance travelled per unit of time: speed = distance ÷ time.', vis: big('speed = d ÷ t') },
      { t: 'A zipline trolley covers 120 m in 8 seconds: 120 ÷ 8 = <b>15 m/s</b>.', vis: big('120 ÷ 8 = 15 m/s') },
      { t: 'Rearrange: distance = speed × time; time = distance ÷ speed.', vis: table([['Find', 'Use'], ['speed', 'd ÷ t'], ['distance', 's × t'], ['time', 'd ÷ s']]) },
    ], gens: ['sp7a', 'sp7b'] },

  /* ---------- Polar Cap Climb: shapes, transformations and parallel lines ---------- */
  'm3-objects': { subj: 'maths', year: 3, title: '3D objects', ac: 'AC v9 Year 3 Mathematics: Space (make and describe 3D objects)', zone: 'polarcap',
    steps: [
      { t: '3D objects are solid: they have <b>faces</b> (flat surfaces), <b>edges</b> and <b>corners</b> (vertices).', vis: big('🧊 faces · edges · corners') },
      { t: 'A <b>cube</b> has 6 square faces. A <b>sphere</b> is perfectly round, like a ball. A <b>cylinder</b> has 2 circle faces and a curved surface.', vis: table([['Object', 'Like a…'], ['cube', 'dice'], ['sphere', 'ball'], ['cylinder', 'can'], ['cone', 'ice cream cone']]) },
      { t: 'Spheres and cylinders can <b>roll</b> because they have curved surfaces.', vis: big('⚽ rolls') },
    ], gens: ['ob3a', 'ob3b'] },
  'm4-tessellate': { subj: 'maths', year: 4, title: 'Tessellations', ac: 'AC v9 Year 4 Mathematics: Space (create tessellating patterns)', zone: 'polarcap',
    steps: [
      { t: 'A <b>tessellation</b> covers a flat surface with shapes that fit together with <b>no gaps</b> and <b>no overlaps</b>.', vis: big('⬛⬛⬛<br>⬛⬛⬛') },
      { t: 'Squares, equilateral triangles and regular hexagons tessellate on their own. Honeycomb is a hexagon tessellation!', vis: big('🐝 ⬡⬡⬡') },
      { t: 'Regular pentagons and circles do <b>not</b> tessellate: they leave gaps.', vis: table([['Shape', 'Tessellates?'], ['square', 'yes'], ['equilateral triangle', 'yes'], ['regular hexagon', 'yes'], ['regular pentagon', 'no'], ['circle', 'no']]) },
    ], gens: ['ts4a', 'ts4b'] },
  'm5-enlarge': { subj: 'maths', year: 5, title: 'Enlargement', ac: 'AC v9 Year 5 Mathematics: Space (enlargement and scale factor)', zone: 'polarcap',
    steps: [
      { t: 'An <b>enlargement</b> makes a shape bigger (or smaller) but keeps the same shape. Every length is multiplied by the <b>scale factor</b>.', vis: big('▭ × 3 ➜ ▭▭▭') },
      { t: 'A 2 cm by 5 cm rectangle with scale factor 3 becomes <b>6 cm by 15 cm</b>.', vis: big('2 × 3 = 6 · 5 × 3 = 15') },
      { t: 'Angles stay the <b>same</b> in an enlargement. Only lengths change.', vis: big('∠ unchanged') },
    ], gens: ['en5a', 'en5b'] },
  'm6-rotsym': { subj: 'maths', year: 6, title: 'Rotational symmetry', ac: 'AC v9 Year 6 Mathematics: Space (rotational symmetry)', zone: 'polarcap',
    steps: [
      { t: 'A shape has <b>rotational symmetry</b> if it looks exactly the same after turning less than a full turn.', vis: big('⭐ turn ➜ same') },
      { t: 'The <b>order</b> is how many times it looks the same in one full turn. A square has order <b>4</b>.', vis: table([['Shape', 'Order'], ['square', '4'], ['equilateral triangle', '3'], ['rectangle', '2'], ['regular hexagon', '6']]) },
      { t: 'A shape with order 1 only looks the same after a full turn, so it has <b>no</b> rotational symmetry.', vis: big('order 1 = none') },
    ], gens: ['rs6a', 'rs6b'] },
  'm7-parallel': { subj: 'maths', year: 7, title: 'Angles and parallel lines', ac: 'AC v9 Year 7 Mathematics: Space (angles formed by parallel lines and a transversal)', zone: 'polarcap',
    steps: [
      { t: 'A <b>transversal</b> is a line that crosses two parallel lines. It makes 8 angles.', vis: big('═╳═ ═╳═') },
      { t: '<b>Corresponding</b> angles (F-shape) are equal. <b>Alternate</b> angles (Z-shape) are equal.', vis: table([['Pair', 'Shape', 'Rule'], ['corresponding', 'F', 'equal'], ['alternate', 'Z', 'equal'], ['co-interior', 'C or U', 'add to 180°']]) },
      { t: '<b>Co-interior</b> angles (C-shape) add to <b>180°</b>.', vis: big('a + b = 180°') },
    ], gens: ['pa7a', 'pa7b'] },
});

Object.assign(GENS, {
  /* Geyser Plains */
  eq3a() { const a = R(2, 12), b = R(2, 12), c = R(1, a + b - 1); const ans = a + b - c;
    return { q: `What number makes this true? ${a} + ${b} = ${c} + ?`, o: four(ans, [a + b, a + b + c, ans + 1, ans - 1]), hint: `Work out ${a} + ${b} first.`, why: `${a} + ${b} = ${a + b}. ${c} + ${ans} = ${a + b} too.` }; },
  eq3b() { const a = R(2, 10), b = R(2, 10), ok = Math.random() < 0.5; let c = R(1, a + b - 1); if (c === a || c === b) c = c > 1 ? c - 1 : c + 1; const d = ok ? a + b - c : a + b - c + pick([1, 2, -1]);
    return { q: `Is this true? ${a} + ${b} = ${c} + ${d}`, o: ok ? [`Yes, both sides make ${a + b}.`, `No, the sides are different.`, `Yes, because ${a} = ${c}.`, `No, you can't add on both sides.`] : [`No, ${a} + ${b} = ${a + b} but ${c} + ${d} = ${c + d}.`, `Yes, both sides make ${a + b}.`, `Yes, because both have two numbers.`, `No, you can't add on both sides.`], hint: 'Work out each side.', why: `${a} + ${b} = ${a + b} and ${c} + ${d} = ${c + d}.` }; },
  ru4a() { const op = pick(['×', '+']), k = op === '×' ? R(2, 9) : R(3, 20); const ins = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).slice(0, 3).sort((a, b) => a - b); const f = x => op === '×' ? x * k : x + k;
    return { q: `In ➜ out: ${ins.map(x => `${x} ➜ ${f(x)}`).join(', ')}. What is the rule?`, o: fourS(`${op} ${k}`, [op === '×' ? `+ ${f(ins[0]) - ins[0]}` : `× ${k}`, `${op} ${k + 1}`, `${op === '×' ? '+' : '×'} ${k + 1}`, `− ${k}`]), hint: 'Check the rule works for every pair.', why: `Every output is the input ${op === '×' ? 'times' : 'plus'} ${k}.` }; },
  ru4b() { const k = R(2, 9), x = R(3, 12); const op = pick(['×', '+']); const out = op === '×' ? x * k : x + k;
    return { q: `A rule machine does "${op} ${k}". What comes out when ${x} goes in?`, o: four(out, [op === '×' ? x + k : x * k, out + k, out - 1, x]), hint: `Do ${op} ${k} to ${x}.`, why: `${x} ${op} ${k} = ${out}.` }; },
  gp5a() { const s = R(2, 7), a = R(1, 9), n = R(6, 15); const c = a + (n - 1) * s;
    return { q: `A pattern starts ${a}, ${a + s}, ${a + 2 * s}, ${a + 3 * s}, … What is the ${n}th term?`, o: four(c, [a + n * s, n * s, c + s, c - 1]), hint: `Start at ${a} and add ${s} for each step after the first.`, why: `${a} + ${n - 1} × ${s} = ${c}.` }; },
  gp5b() { const s = R(2, 5), b = R(0, 4), n = R(5, 12); const c = s * n + b;
    return { q: `Ice towers use ${s} × step + ${b} blocks${b === 0 ? '' : ''}. How many blocks does step ${n} need?`.replace(' + 0', ''), o: four(c, [s + n + b, s * (n + b), c + s, c - b - 1]), hint: `Put ${n} in place of "step".`, why: `${s} × ${n}${b ? ` + ${b}` : ''} = ${c}.` }; },
  nt6a() { const m = R(2, 9), b = R(-3, 9); const v = [1, 2, 3, 4].map(n => m * n + b); if (v[0] <= 0) return GENS.nt6a(); const rule = b === 0 ? `${m} × step` : b > 0 ? `${m} × step + ${b}` : `${m} × step − ${-b}`;
    const w1 = `${m} × step + ${b + 1}`.replace('+ 0', '').replace('+ -', '− ').replace(' + 0', ''); const w2 = `${v[0]} × step`; const w3 = `add ${m}, then ${b >= 0 ? 'add' : 'take away'} ${Math.abs(b) + 2}`; const w4 = `${m + 1} × step${b ? (b > 0 ? ' + ' + b : ' − ' + -b) : ''}`;
    return { q: `Step 1, 2, 3, 4 values: ${v.join(', ')}. Which rule fits?`, o: fourS(rule, [w4, w2, w1, w3]), hint: 'The difference tells you what to multiply by.', why: `The difference is ${m}. Step 1: ${m} × 1 ${b >= 0 ? '+ ' + b : '− ' + -b} = ${v[0]} ✅` }; },
  nt6b() { const m = R(2, 9), b = R(1, 9), n = R(10, 50); const c = m * n + b;
    return { q: `The rule is "${m} × step + ${b}". What is the value at step ${n}?`, o: four(c, [m * (n + b), m + n + b, c - b, c + m]), hint: `Multiply ${n} by ${m}, then add ${b}.`, why: `${m} × ${n} + ${b} = ${c}.` }; },
  si7a() { const L = pick(['a', 'x', 'm', 'p', 'y']); const a = R(2, 9), b = R(1, 9), sub = Math.random() < 0.4 && a > b; const c = sub ? a - b : a + b;
    return { q: `Simplify: ${a}${L} ${sub ? '−' : '+'} ${b}${L}`, o: fourS(term(c, L), [term(sub ? a + b : Math.abs(a - b) || a + b + 1, L), `${c}${L}²`, `${a}${b}${L}`, term(c + 1, L)]), hint: 'Add or subtract the numbers in front of the letter.', why: `${a} ${sub ? '−' : '+'} ${b} = ${c}, so ${term(c, L)}.` }; },
  si7b() { const [P, Q] = shuffle(['a', 'b', 'x', 'y']).slice(0, 2); const a = R(1, 7), b = R(1, 7), c = R(1, 7), d = R(1, 7);
    return { q: `Simplify: ${term(a, P)} + ${term(b, Q)} + ${term(c, P)} + ${term(d, Q)}`, o: fourS(`${term(a + c, P)} + ${term(b + d, Q)}`, [`${term(a + b, P)} + ${term(c + d, Q)}`, `${a + b + c + d}${P}${Q}`, `${term(a + c, Q)} + ${term(b + d, P)}`, `${term(a + c + 1, P)} + ${term(b + d, Q)}`]), hint: `Collect the ${P} terms together and the ${Q} terms together.`, why: `${a} + ${c} = ${a + c} lots of ${P}; ${b} + ${d} = ${b + d} lots of ${Q}.` }; },

  /* Cantaloupe Drive */
  ha3a() { const n = R(2, 12) * 4, half = Math.random() < 0.5; const c = half ? n / 2 : n / 4;
    return { q: `What is ${half ? 'half' : 'a quarter'} of ${n} ice pebbles?`, o: four(c, [half ? n / 4 : n / 2, n - c, c + 2, n * 2]), hint: half ? 'Share into 2 equal groups.' : 'Share into 4 equal groups, or halve twice.', why: `${n} ÷ ${half ? 2 : 4} = ${c}.` }; },
  ha3b() { const q = R(2, 10), n = q * 4;
    return { q: `A quarter of a bag of pebbles is ${q}. How many pebbles are in the whole bag?`, o: four(n, [q * 2, q + 4, q, n + 4]), hint: 'The whole is 4 quarters.', why: `4 × ${q} = ${n}.` }; },
  te4a() { const w = R(0, 9), t = R(1, 9);
    return { q: `Write ${w ? `${w} and ` : ''}${t} tenth${t > 1 ? 's' : ''} as a decimal.`, o: fourS(`${w}.${t}`, [`${w}.0${t}`, `${t}.${w}`, `${w}${t}`, `${w + 1}.${t}`]), hint: 'Tenths go straight after the decimal point.', why: `${w} ones and ${t} tenths = ${w}.${t}.` }; },
  te4b() { const t = R(1, 9);
    return { q: `What is ${t}/10 as a decimal?`, o: fourS(`0.${t}`, [`0.0${t}`, `${t}.0`, `1.${t}`, `0.${t}0`.replace(/0$/, '') === `0.${t}` ? `${t}0` : `0.${t}0`]), hint: 'One tenth = 0.1.', why: `${t}/10 = 0.${t}.` }; },
  df5a() { const h = R(1, 99); if (h % 10 === 0) return GENS.df5a(); const d = h < 10 ? `0.0${h}` : `0.${h}`;
    return { q: `Write ${h}/100 as a decimal.`, o: fourS(d, [h < 10 ? `0.${h}` : `0.0${h}`, `${h}.0`, `${h}.100`, `0.${h}0`.replace(/0$/, '') === d ? `1.${h}` : `0.${h}0`]), hint: 'Hundredths fill two places after the point.', why: `${h} hundredths = ${d}.` }; },
  df5b() { const f = pick([[1, 2, '0.5'], [1, 4, '0.25'], [3, 4, '0.75'], [1, 5, '0.2'], [2, 5, '0.4'], [3, 5, '0.6'], [4, 5, '0.8'], [1, 10, '0.1'], [7, 10, '0.7'], [1, 20, '0.05'], [3, 20, '0.15'], [1, 25, '0.04']]);
    return { q: `What is ${fs(f[0], f[1])} as a decimal?`, o: fourS(f[2], [`0.${f[0]}${f[1]}`, `${f[0]}.${f[1]}`, `0.${f[1]}`, `${f[1]}.${f[0]}`]), hint: 'Make it hundredths first.', why: `${fs(f[0], f[1])} = ${fs(f[0] * 100 / f[1], 100)} = ${f[2]}.` }; },
  fq6a() { const d = pick([3, 4, 5, 6, 8, 10]), n = R(2, d - 1), unit = R(2, 12), amt = d * unit; const c = n * unit;
    return { q: `What is ${fs(n, d)} of ${amt}?`, o: four(c, [unit, amt / n | 0, amt - c, c + unit]), hint: `Divide by ${d}, then multiply by ${n}.`, why: `${amt} ÷ ${d} = ${unit}. ${n} × ${unit} = ${c}.` }; },
  fq6b() { const d = pick([4, 5, 8, 10]), n = R(1, d - 1), unit = R(3, 15) * 10, amt = d * unit;
    return { q: `A rover has driven ${fs(n, d)} of a ${th(amt)} m track. How many metres is that?`, o: four(n * unit, [unit, amt - n * unit, n * unit + unit, amt / n | 0], v => th(v) + ' m'), hint: `Find ${fs(1, d)} first.`, why: `${th(amt)} ÷ ${d} = ${th(unit)}. × ${n} = ${th(n * unit)} m.` }; },
  fp7a() { const f = pick([[1, 8], [3, 8], [5, 8], [7, 8], [1, 20], [3, 20], [7, 20], [9, 20], [1, 40], [3, 25], [7, 25], [5, 4], [7, 4], [3, 2]]); const dv = f[0] / f[1], pc = +(dv * 100).toFixed(2);
    return { q: `Write ${fs(f[0], f[1])} as a percentage.`, o: four(pc, [f[0] * 10, +(dv * 10).toFixed(3), f[0] + f[1], pc + 10], v => th(v) + '%'), hint: 'Divide top by bottom, then × 100.', why: `${f[0]} ÷ ${f[1]} = ${th(dv)}. × 100 = ${th(pc)}%.` }; },
  fp7b() { const p = pick([5, 12.5, 15, 35, 45, 60, 62.5, 75, 120, 150]); const d = p / 100;
    return { q: `Write ${th(p)}% as a decimal.`, o: four(d, [p, d * 10, d / 10, +(d + 0.1).toFixed(3)], dec), hint: 'Divide by 100.', why: `${th(p)} ÷ 100 = ${dec(d)}.` }; },

  /* Frost Zipline */
  gk3a() { const it = pick([['a paperclip', 'g'], ['an apple', 'g'], ['a pencil', 'g'], ['a feather', 'g'], ['a grown-up', 'kg'], ['a bag of potatoes', 'kg'], ['a car', 'kg'], ['a dog', 'kg']]);
    return { q: `Would you measure the mass of ${it[0]} in grams or kilograms?`, o: it[1] === 'g' ? ['grams', 'kilograms', 'litres', 'metres'] : ['kilograms', 'grams', 'litres', 'metres'], hint: 'Light things: grams. Heavy things: kilograms.', why: `${it[0][0].toUpperCase() + it[0].slice(1)} is ${it[1] === 'g' ? 'light, so use grams' : 'heavy, so use kilograms'}.` }; },
  gk3b() { const k = R(1, 9);
    return { q: `How many grams are in ${k} kg?`, o: four(k * 1000, [k * 100, k * 10, k * 10000, k], v => th(v) + ' g'), hint: '1 kg = 1,000 g.', why: `${k} × 1,000 = ${th(k * 1000)} g.` }; },
  rs4a() { const step = pick([2, 5, 10, 20, 25, 50]), n = pick([4, 5, 10]); const top = step * n, k = R(1, n - 1);
    return { q: `A scale goes from 0 to ${top} in ${n} equal steps. What is each step worth?`, o: four(step, [top / (n + 1) | 0 || step + 1, n, step * 2, top - n]), hint: `Divide ${top} by ${n}.`, why: `${top} ÷ ${n} = ${step}.` }; },
  rs4b() { const step = pick([2, 5, 10, 25, 50, 100]), base = step * R(2, 20), k = R(1, 4); const c = base + k * step;
    return { q: `The pointer is ${k} small step${k > 1 ? 's' : ''} past ${th(base)}. Each small step is ${step} g. What does the scale read?`, o: four(c, [base + k, base + step, c + step, base + k * 10], v => th(v) + ' g'), hint: `${th(base)} + ${k} × ${step}.`, why: `${th(base)} + ${k} × ${step} = ${th(c)} g.` }; },
  gc5a() { const k = R(11, 99) / 10, back = Math.random() < 0.5; if (back) { const g = R(105, 9950); return { q: `Write ${th(g)} g in kilograms.`, o: four(g / 1000, [g / 100, g / 10, g * 1000, +(g / 1000 + 1).toFixed(3)], v => th(v) + ' kg'), hint: 'Divide by 1,000.', why: `${th(g)} ÷ 1,000 = ${th(g / 1000)} kg.` }; }
    return { q: `Write ${dec(k)} kg in grams.`, o: four(k * 1000, [k * 100, k * 10, k * 10000, k * 1000 + 100], v => th(v) + ' g'), hint: 'Multiply by 1,000.', why: `${dec(k)} × 1,000 = ${th(k * 1000)} g.` }; },
  gc5b() { const a = R(11, 39) / 10, b = R(800, 3900); if (Math.abs(a * 1000 - b) < 1) return GENS.gc5b(); const heavier = a * 1000 > b ? `${dec(a)} kg` : `${th(b)} g`;
    return { q: `Which is heavier: ${dec(a)} kg or ${th(b)} g?`, o: fourS(heavier, [heavier === `${dec(a)} kg` ? `${th(b)} g` : `${dec(a)} kg`, 'They are the same.', 'You can\'t compare kg and g.']), hint: 'Change both to grams.', why: `${dec(a)} kg = ${th(a * 1000)} g, compared with ${th(b)} g. ${heavier} is heavier.` }; },
  tz6a() { const city = pick([['Perth', -120], ['Darwin', -30], ['Adelaide', -30], ['Sydney', 0], ['Melbourne', 0], ['Hobart', 0]]); const h = R(7, 18), m = pick([0, 30]); const t = h * 60 + m + city[1]; const f = x => `${String(Math.floor(x / 60)).padStart(2, '0')}:${String(x % 60).padStart(2, '0')}`;
    return { q: `It is ${f(h * 60 + m)} in Brisbane (no daylight saving anywhere). What time is it in ${city[0]}?`, o: fourS(f(t), [f(h * 60 + m + 120), f(h * 60 + m - 60), f(h * 60 + m + 30), f(h * 60 + m), f(h * 60 + m - 90)]), hint: 'Use the time-zone table: WA is 2 h behind, NT and SA are 30 min behind.', why: `${city[0]} is ${city[1] === 0 ? 'in the same zone' : city[1] === -30 ? '30 minutes behind' : '2 hours behind'}, so it is ${f(t)}.` }; },
  tz6b() { const h = R(9, 20); const f = x => `${String(x).padStart(2, '0')}:00`;
    return { q: `A rocket launch is at ${f(h)} Perth time. What time is that in Brisbane?`, o: fourS(f(h + 2), [f(h - 2), f(h + 1), f(h), f(h + 3)]), hint: 'Brisbane is 2 hours ahead of Perth.', why: `${f(h)} + 2 h = ${f(h + 2)}.` }; },
  sp7a() { const t = R(4, 20), s = R(3, 25), d = s * t;
    return { q: `A zipline trolley travels ${d} m in ${t} s. What is its speed?`, o: four(s, [d * t, d - t, s + 2, t], v => th(v) + ' m/s'), hint: 'Speed = distance ÷ time.', why: `${d} ÷ ${t} = ${s} m/s.` }; },
  sp7b() { const s = R(4, 90), t = R(2, 6), d = s * t; const ask = pick(['distance', 'time']);
    return ask === 'distance' ? { q: `A rover drives at ${s} km/h for ${t} hours. How far does it go?`, o: four(d, [s + t, s / t | 0 || d + 1, d + s, d - t], v => th(v) + ' km'), hint: 'Distance = speed × time.', why: `${s} × ${t} = ${d} km.` }
      : { q: `A rover drives ${d} km at ${s} km/h. How long does it take?`, o: four(t, [d * s, t + 1, s, t * 2], v => th(v) + ' h'), hint: 'Time = distance ÷ speed.', why: `${d} ÷ ${s} = ${t} h.` }; },

  /* Polar Cap Climb */
  ob3a() { const o = pick([['a dice', 'cube'], ['a basketball', 'sphere'], ['a can of beans', 'cylinder'], ['an ice cream cone', 'cone'], ['a cereal box', 'rectangular prism'], ['a marble', 'sphere']]);
    return { q: `What 3D object is shaped like ${o[1] === 'cube' ? 'a dice' : o[0]}?`, o: fourW(o[1], ['cube', 'sphere', 'cylinder', 'cone', 'rectangular prism']), hint: 'Think about its faces and curves.', why: `${o[0][0].toUpperCase() + o[0].slice(1)} is shaped like a ${o[1]}.` }; },
  ob3b() { const o = pick([['cube', 6], ['rectangular prism', 6], ['square pyramid', 5], ['triangular prism', 5]]);
    return { q: `How many flat faces does a ${o[0]} have?`, o: four(o[1], [4, 5, 6, 8, 12]), hint: 'Count every flat side, including the bottom.', why: `A ${o[0]} has ${o[1]} faces.` }; },
  ts4a() { const yes = pick(['square', 'equilateral triangle', 'regular hexagon', 'rectangle']), no = shuffle(['regular pentagon', 'circle', 'regular octagon', 'oval']);
    return { q: 'Which shape tessellates on its own (no gaps or overlaps)?', o: [yes, ...no.slice(0, 3)], hint: 'Think of floor tiles and honeycomb.', why: `${yes[0].toUpperCase() + yes.slice(1)}s fit together with no gaps.` }; },
  ts4b() { const no = pick(['regular pentagon', 'circle', 'regular octagon']), yes = shuffle(['square', 'equilateral triangle', 'regular hexagon', 'rectangle']);
    return { q: 'Which shape does NOT tessellate on its own?', o: [no, ...yes.slice(0, 3)], hint: 'Which one leaves gaps?', why: `${no[0].toUpperCase() + no.slice(1)}s leave gaps when you try to fit them together.` }; },
  en5a() { const a = R(2, 9), b = R(2, 9), k = R(2, 5);
    return { q: `${a === 8 ? 'An' : 'A'} ${a} cm by ${b} cm rectangle is enlarged by scale factor ${k}. What are the new side lengths?`, o: fourS(`${a * k} cm by ${b * k} cm`, [`${a + k} cm by ${b + k} cm`, `${a * k} cm by ${b} cm`, `${a} cm by ${b * k} cm`, `${a * b} cm by ${k} cm`, `${a * k * k} cm by ${b * k * k} cm`]), hint: 'Multiply every length by the scale factor.', why: `${a} × ${k} = ${a * k} and ${b} × ${k} = ${b * k}.` }; },
  en5b() { const a = R(2, 9), k = R(2, 6);
    return { q: `A side of ${a} cm becomes ${a * k} cm after an enlargement. What is the scale factor?`, o: four(k, [a * k - a, a, k + 1, a * k]), hint: 'New length ÷ old length.', why: `${a * k} ÷ ${a} = ${k}.` }; },
  rs6a() { const s = pick([['square', 4], ['equilateral triangle', 3], ['rectangle (not a square)', 2], ['regular hexagon', 6], ['regular pentagon', 5], ['regular octagon', 8], ['parallelogram (not a rectangle)', 2]]);
    return { q: `What is the order of rotational symmetry of a ${s[0]}?`, o: four(s[1], [1, 2, 3, 4, 5, 6, 8]), hint: 'How many times does it look the same in one full turn?', why: `A ${s[0]} looks the same ${s[1]} times in a full turn.` }; },
  rs6b() { const s = pick([['the letter S', 2], ['the letter Z', 2], ['the letter H', 2], ['the letter A', 1], ['the letter N', 2], ['a plus sign (+)', 4], ['the letter T', 1]]);
    return { q: `What is the order of rotational symmetry of ${s[0]}?`, o: four(s[1], [1, 2, 3, 4]), hint: 'Turn it in your head. Order 1 means no rotational symmetry.', why: `${s[0][0].toUpperCase() + s[0].slice(1)} has order ${s[1]}${s[1] === 1 ? ' (no rotational symmetry)' : ''}.` }; },
  pa7a() { const a = R(35, 145); if (a === 90) return GENS.pa7a(); const kind = pick(['corresponding', 'alternate', 'co-interior']); const c = kind === 'co-interior' ? 180 - a : a;
    return { q: `A transversal crosses two parallel lines. One angle is ${a}°. What is its ${kind} angle?`, o: four(c, [kind === 'co-interior' ? a : 180 - a, 360 - a, 90 - a > 0 ? 90 - a : c + 20, c + 10], v => v + '°'), hint: 'Corresponding and alternate angles are equal; co-interior angles add to 180°.', why: kind === 'co-interior' ? `180° − ${a}° = ${c}°.` : `${kind[0].toUpperCase() + kind.slice(1)} angles are equal: ${c}°.` }; },
  pa7b() { const kind = pick([['F', 'corresponding'], ['Z', 'alternate'], ['C', 'co-interior']]);
    return { q: `Angles in a ${kind[0]}-shape between parallel lines are called…`, o: fourW(kind[1], ['corresponding', 'alternate', 'co-interior', 'vertically opposite']), hint: 'F = corresponding, Z = alternate, C = co-interior.', why: `A ${kind[0]}-shape shows ${kind[1]} angles.` }; },
});
