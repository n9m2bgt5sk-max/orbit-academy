// Mars maths: Rover Drive (data and statistics), Olympus Climb (patterns and algebra),
// Dust Storm Glide (chance) and Polar Ice Drill (temperature, negative numbers and volume). Years 3 to 7.
// Every answer is calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { big, table } from './vis.js';

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const th = x => Number(x).toLocaleString('en-AU', { maximumFractionDigits: 3 });
const deg = x => `${x < 0 ? '−' + Math.abs(x) : x} °C`;
/** correct answer first, then 3 distinct wrong answers (falls back to nearby numbers if the list runs short) */
function four(correct, cands, fmt = th, allowNeg = false) {
  const out = []; const key = v => fmt(v);
  for (const c of cands) { if (out.length >= 3) break; if (c == null || (typeof c === 'number' && (!isFinite(c) || (!allowNeg && c < 0))) || key(c) === key(correct) || out.some(o => key(o) === key(c))) continue; out.push(c); }
  let k = 1; while (out.length < 3 && typeof correct === 'number') { const c = correct + (k % 2 ? 1 : -1) * Math.ceil(k / 2) * Math.max(1, Math.round(Math.abs(correct) / 10)); k++; if ((allowNeg || c >= 0) && key(c) !== key(correct) && !out.some(o => key(o) === key(c))) out.push(c); }
  return [fmt(correct), ...out.map(fmt)];
}
/** words: the correct word first, then the other words */
const fourW = (correct, all) => [correct, ...all.filter(w => w !== correct).slice(0, 3)];
const gcd = (a, b) => b ? gcd(b, a % b) : a;
const fv = f => { const [n, d] = f.split('/').map(Number); return n / d; };   // value of a fraction string like '3/10'

/* ---------- small pictures ---------- */
const F = 'font-family="Fredoka,sans-serif" font-weight="600"';
function barChart(labels, vals, { title = '', step = 1 } = {}) {
  const max = Math.ceil(Math.max(...vals) / step) * step || step, n = labels.length, w = 360 / n;
  let s = `<svg viewBox="0 0 500 260"><line x1="70" y1="20" x2="70" y2="210" stroke="#161a33" stroke-width="3"/><line x1="70" y1="210" x2="470" y2="210" stroke="#161a33" stroke-width="3"/>`;
  for (let v = 0; v <= max; v += step) { const y = 210 - v / max * 180; s += `<line x1="64" y1="${y}" x2="470" y2="${y}" stroke="#d6dbf5" stroke-width="1"/><text x="56" y="${y + 7}" text-anchor="end" font-size="18" ${F}>${v}</text>`; }
  const cols = ['#ff5a36', '#2b5cff', '#18a35d', '#ffc22e', '#8a4dff'];
  vals.forEach((v, i) => { const h = v / max * 180, x = 80 + i * w; s += `<rect x="${x + 6}" y="${210 - h}" width="${w - 12}" height="${h}" rx="4" fill="${cols[i % 5]}"/><text x="${x + w / 2}" y="236" text-anchor="middle" font-size="18" ${F}>${labels[i]}</text>`; });
  if (title) s += `<text x="270" y="256" text-anchor="middle" font-size="16" ${F} fill="#4f5677">${title}</text>`;
  return s + '</svg>';
}
function thermo(t, lo, hi, step) {
  const Y = v => 220 - (v - lo) / (hi - lo) * 190;
  let s = `<svg viewBox="0 0 500 260"><rect x="230" y="20" width="40" height="210" rx="20" fill="#fff" stroke="#161a33" stroke-width="3"/><circle cx="250" cy="232" r="24" fill="#ff5a36" stroke="#161a33" stroke-width="3"/>`;
  s += `<rect x="242" y="${Y(t)}" width="16" height="${232 - Y(t)}" fill="#ff5a36"/>`;
  for (let v = lo; v <= hi; v += step) { const y = Y(v); s += `<line x1="270" y1="${y}" x2="${(v % (step * 2) === 0) ? 296 : 286}" y2="${y}" stroke="#161a33" stroke-width="3"/>`; if (v % (step * 2) === 0) s += `<text x="304" y="${y + 7}" font-size="20" ${F}>${v < 0 ? '−' + -v : v}</text>`; }
  return s + '</svg>';
}
function box(l, w, h) {
  return `<svg viewBox="0 0 500 230"><polygon points="120,90 320,90 380,40 180,40" fill="#cfe6ff" stroke="#161a33" stroke-width="3"/><polygon points="320,90 380,40 380,160 320,210" fill="#9cc8f5" stroke="#161a33" stroke-width="3"/><rect x="120" y="90" width="200" height="120" fill="#e8f3ff" stroke="#161a33" stroke-width="3"/>
  <text x="220" y="228" text-anchor="middle" font-size="22" ${F}>${l} cm</text><text x="400" y="200" font-size="22" ${F}>${w} cm</text><text x="100" y="155" text-anchor="end" font-size="22" ${F}>${h} cm</text></svg>`;
}
const ROCKS = ['🪨', '💎', '🟤', '⚪'];
const DAYS = ['Sol 1', 'Sol 2', 'Sol 3', 'Sol 4'];
const COLS = ['red', 'blue', 'green', 'yellow', 'orange'];
const CE = { red: '🔴', blue: '🔵', green: '🟢', yellow: '🟡', orange: '🟠' };

Object.assign(MATHS_LESSONS, {
  /* ---------- Rover Drive: data and statistics ---------- */
  'm3-pictograph': { subj: 'maths', year: 3, title: 'Picture graphs', ac: 'AC v9 Year 3 Mathematics: Statistics (collect data and show it in tables and picture graphs)', zone: 'rover',
    steps: [
      { t: 'A <b>picture graph</b> uses little pictures to show data. Always read the <b>key</b> first: it tells you what each picture is worth.', vis: big('🪨 = 2 rocks') },
      { t: 'If 🪨 = 2 rocks, then 🪨🪨🪨 means 2 + 2 + 2 = <b>6</b> rocks.', vis: table([['Day', 'Rocks found'], ['Sol 1', '🪨🪨🪨'], ['Sol 2', '🪨🪨']]) },
      { t: 'To compare, work out each row, then subtract. Sol 1 has 6, Sol 2 has 4, so Sol 1 has <b>2 more</b>.', vis: big('6 − 4 = 2') },
    ], gens: ['pg3a', 'pg3b'] },
  'm4-colgraph': { subj: 'maths', year: 4, title: 'Reading column graphs', ac: 'AC v9 Year 4 Mathematics: Statistics (interpret data in tables and column graphs)', zone: 'rover',
    steps: [
      { t: 'A <b>column graph</b> shows amounts as columns. Read the height of each column across to the number scale on the side.', vis: barChart(['Mon', 'Tue', 'Wed'], [8, 14, 10], { step: 2 }) },
      { t: 'Check the <b>scale</b>: it may count in 2s, 5s or 10s. A column halfway between 10 and 20 is at <b>15</b>.', vis: big('scale: 0, 5, 10, 15…') },
      { t: 'To compare two columns, subtract: Tuesday 14 − Monday 8 = <b>6 more</b>. To find a total, add them all.', vis: big('14 − 8 = 6') },
    ], gens: ['cg4a', 'cg4b'] },
  'm5-dotplot': { subj: 'maths', year: 5, title: 'Most common value and range', ac: 'AC v9 Year 5 Mathematics: Statistics (interpret and compare data, including dot plots)', zone: 'rover',
    steps: [
      { t: 'The <b>mode</b> is the value that appears <b>most often</b>. In 3, 5, 5, 7, 5, 2 the mode is <b>5</b>.', vis: big('3, <b>5</b>, <b>5</b>, 7, <b>5</b>, 2') },
      { t: 'The <b>range</b> tells you how spread out the data is: <b>biggest − smallest</b>. For 3, 5, 5, 7, 5, 2 the range is 7 − 2 = <b>5</b>.', vis: big('7 − 2 = 5') },
      { t: 'In a <b>dot plot</b>, each dot is one result. The tallest stack of dots is the mode.', vis: table([['Value', '2', '3', '4', '5'], ['Dots', '●', '●●', '●●●●', '●']]) },
    ], gens: ['dp5a', 'dp5b'] },
  'm6-mean': { subj: 'maths', year: 6, title: 'The average (mean)', ac: 'AC v9 Year 6 Mathematics: Statistics (interpret data and summary values)', zone: 'rover',
    steps: [
      { t: 'The <b>mean</b> (the average) shares the total out evenly. <b>Add</b> all the values, then <b>divide</b> by how many there are.', vis: big('mean = total ÷ how many') },
      { t: 'The rover drove 4 km, 7 km and 7 km. Total = 18 km. There are 3 drives, so the mean is 18 ÷ 3 = <b>6 km</b>.', vis: big('(4 + 7 + 7) ÷ 3 = 6') },
      { t: 'Check: the mean should sit between the smallest and the largest value.', vis: big('4 ≤ 6 ≤ 7 ✅') },
    ], gens: ['mn6a', 'mn6b'] },
  'm7-median': { subj: 'maths', year: 7, title: 'Mean, median, mode and range', ac: 'AC v9 Year 7 Mathematics: Statistics (mean, median, mode and range)', zone: 'rover',
    steps: [
      { t: 'The <b>median</b> is the <b>middle</b> value when the data is put in order. For 2, 9, 4, 7, 5: order it to 2, 4, <b>5</b>, 7, 9. The median is 5.', vis: big('2, 4, <b>5</b>, 7, 9') },
      { t: 'With an <b>even</b> number of values, the median is halfway between the two middle values. 3, 4, <b>6, 8</b>, 9, 11 → (6 + 8) ÷ 2 = <b>7</b>.', vis: big('(6 + 8) ÷ 2 = 7') },
      { t: 'Remember: <b>mean</b> = total ÷ count, <b>mode</b> = most often, <b>range</b> = biggest − smallest.', vis: table([['Measure', 'How'], ['mean', 'add, then divide'], ['median', 'middle when sorted'], ['mode', 'most often'], ['range', 'max − min']]) },
    ], gens: ['md7a', 'md7b'] },

  /* ---------- Olympus Climb: patterns and algebra ---------- */
  'm3-skip': { subj: 'maths', year: 3, title: 'Number patterns: skip counting', ac: 'AC v9 Year 3 Mathematics: Algebra (recognise, describe and continue number patterns)', zone: 'olympus',
    steps: [
      { t: 'A <b>number pattern</b> follows a rule. 3, 6, 9, 12… goes up by <b>3</b> each time.', vis: big('3 ➜ 6 ➜ 9 ➜ 12 ➜ ?') },
      { t: 'Find the rule by looking at the <b>jump</b> between neighbours. 6 − 3 = 3, 9 − 6 = 3. The rule is "add 3", so the next number is 12 + 3 = <b>15</b>.', vis: big('+3 +3 +3') },
      { t: 'Patterns can go down too: 50, 45, 40, 35… goes down by 5 each time.', vis: big('50 ➜ 45 ➜ 40 ➜ 35') },
    ], gens: ['sk3a', 'sk3b'] },
  'm4-rule': { subj: 'maths', year: 4, title: 'Finding the rule', ac: 'AC v9 Year 4 Mathematics: Algebra (find unknown values and describe number patterns)', zone: 'olympus',
    steps: [
      { t: 'Each ledge on the volcano is higher than the last. Heights: 120 m, 145 m, 170 m, 195 m. What is the rule?', vis: big('120 ➜ 145 ➜ 170 ➜ 195') },
      { t: 'Find the difference: 145 − 120 = 25. Check the others: 170 − 145 = 25. The rule is <b>add 25</b>.', vis: big('+25 each time') },
      { t: 'To find a number further along, keep applying the rule, or use jumps: the 6th ledge is 195 + 25 + 25 = <b>245 m</b>.', vis: big('195 + 25 + 25 = 245') },
    ], gens: ['ru4a', 'ru4b'] },
  'm5-multiply': { subj: 'maths', year: 5, title: 'Patterns that multiply', ac: 'AC v9 Year 5 Mathematics: Algebra (patterns with multiplication and division)', zone: 'olympus',
    steps: [
      { t: 'Some patterns grow by <b>multiplying</b>. 2, 4, 8, 16… doubles each time (×2).', vis: big('2 ➜ 4 ➜ 8 ➜ 16') },
      { t: 'To check, divide neighbours: 8 ÷ 4 = 2 and 16 ÷ 8 = 2. If the answer is always the same, that is the multiplier.', vis: big('÷ gives × 2') },
      { t: 'Multiplying patterns grow very fast: 3, 9, 27, 81, 243… Dividing patterns shrink: 800, 400, 200, 100…', vis: big('×3: 3, 9, 27, 81') },
    ], gens: ['mu5a', 'mu5b'] },
  'm6-growing': { subj: 'maths', year: 6, title: 'Growing patterns and rules', ac: 'AC v9 Year 6 Mathematics: Algebra (find rules for patterns, use them to find unknown values)', zone: 'olympus',
    steps: [
      { t: 'A growing pattern can be shown in a <b>table</b>: the step number and how many there are.', vis: table([['Step', '1', '2', '3', '4'], ['Rocks', '5', '8', '11', '14']]) },
      { t: 'It goes up by 3 each step, so the rule includes <b>3 × step</b>. Check step 1: 3 × 1 = 3, but there are 5, so add 2. Rule: <b>rocks = 3 × step + 2</b>.', vis: big('3 × step + 2') },
      { t: 'Now jump straight to any step. Step 10: 3 × 10 + 2 = <b>32</b> rocks.', vis: big('3 × 10 + 2 = 32') },
    ], gens: ['gr6a', 'gr6b'] },
  'm7-subst': { subj: 'maths', year: 7, title: 'Substituting into formulas', ac: 'AC v9 Year 7 Mathematics: Algebra (substitute values into formulas)', zone: 'olympus',
    steps: [
      { t: 'In algebra, a letter stands for a number. <b>3x</b> means 3 × x. <b>x + 4</b> means x plus 4.', vis: big('3x = 3 × x') },
      { t: 'To <b>substitute</b>, put the number in place of the letter. If x = 5, then 3x + 4 = 3 × 5 + 4 = 15 + 4 = <b>19</b>.', vis: big('3 × 5 + 4 = 19') },
      { t: 'Use the order of operations: multiply before you add or subtract. Formulas work the same way: if d = s × t and s = 20, t = 3, then d = <b>60</b>.', vis: big('d = 20 × 3 = 60') },
    ], gens: ['sb7a', 'sb7b'] },

  /* ---------- Dust Storm Glide: chance ---------- */
  'm3-chance': { subj: 'maths', year: 3, title: 'Chance words', ac: 'AC v9 Year 3 Mathematics: Probability (identify practical activities and everyday events that involve chance)', zone: 'glide',
    steps: [
      { t: 'We describe chance with words: <b>impossible</b> (can\'t happen), <b>unlikely</b>, <b>likely</b> and <b>certain</b> (will definitely happen).', vis: big('impossible · unlikely · likely · certain') },
      { t: 'A bag has 9 🔴 and 1 🔵. Picking 🔴 is <b>likely</b>. Picking 🔵 is <b>unlikely</b>. Picking 🟢 is <b>impossible</b>.', vis: big('🔴🔴🔴🔴🔴🔴🔴🔴🔴🔵') },
      { t: 'If every marble is red, picking red is <b>certain</b>.', vis: big('🔴🔴🔴🔴 ➜ certain') },
    ], gens: ['ch3a', 'ch3b'] },
  'm4-compare': { subj: 'maths', year: 4, title: 'Comparing chances', ac: 'AC v9 Year 4 Mathematics: Probability (describe and compare the likelihood of outcomes)', zone: 'glide',
    steps: [
      { t: 'If one colour has <b>more</b> marbles in the bag, it is <b>more likely</b> to be picked.', vis: big('🔴🔴🔴🔴🔴 🔵🔵 🟢') },
      { t: 'Here red has 5, blue has 2 and green has 1. Red is the most likely. Green is the least likely.', vis: table([['Colour', 'Count'], ['🔴', '5'], ['🔵', '2'], ['🟢', '1']]) },
      { t: 'If two colours have the same number, they are <b>equally likely</b>.', vis: big('🔴🔴🔴 🔵🔵🔵 ➜ equal') },
    ], gens: ['cp4a', 'cp4b'] },
  'm5-fracchance': { subj: 'maths', year: 5, title: 'Chance as a fraction', ac: 'AC v9 Year 5 Mathematics: Probability (list outcomes and represent chance as a fraction)', zone: 'glide',
    steps: [
      { t: 'Chance can be written as a <b>fraction</b>: the number of ways to get what you want, over the total number of outcomes.', vis: big('chance = wanted ÷ total') },
      { t: 'A bag has 3 🔴 and 7 🔵: 10 marbles in total. The chance of red is <b>3/10</b>.', vis: big('3 red / 10 total = 3/10') },
      { t: 'A fair 6-sided die: the chance of rolling a 4 is <b>1/6</b>. The chance of an even number (2, 4, 6) is 3/6.', vis: big('🎲 1/6') },
    ], gens: ['fr5a', 'fr5b'] },
  'm6-chancescale': { subj: 'maths', year: 6, title: 'Chance as a decimal and a percentage', ac: 'AC v9 Year 6 Mathematics: Probability (probabilities as fractions, decimals and percentages)', zone: 'glide',
    steps: [
      { t: 'Probability goes from <b>0</b> (impossible) to <b>1</b> (certain). We can write it as a fraction, a decimal or a percentage.', vis: big('0 ━━━ 0.5 ━━━ 1') },
      { t: 'A chance of 1/4 is <b>0.25</b> or <b>25%</b>. A chance of 3/10 is <b>0.3</b> or <b>30%</b>.', vis: table([['Fraction', 'Decimal', '%'], ['1/4', '0.25', '25%'], ['3/10', '0.3', '30%'], ['1/2', '0.5', '50%']]) },
      { t: 'The chance something does <b>not</b> happen is 1 minus the chance it does. If rain is 30% likely, no rain is <b>70%</b>.', vis: big('100% − 30% = 70%') },
    ], gens: ['cs6a', 'cs6b'] },
  'm7-sample': { subj: 'maths', year: 7, title: 'Sample spaces and outcomes', ac: 'AC v9 Year 7 Mathematics: Probability (sample spaces and theoretical probability)', zone: 'glide',
    steps: [
      { t: 'The <b>sample space</b> is the list of all possible outcomes. Tossing a coin: {heads, tails}. Rolling a die: {1, 2, 3, 4, 5, 6}.', vis: big('🪙 {H, T} · 🎲 {1…6}') },
      { t: 'For two events, multiply the counts. A coin and a die give 2 × 6 = <b>12</b> outcomes: H1, H2, … T6.', vis: table([['', '1', '2', '3', '4', '5', '6'], ['H', 'H1', 'H2', 'H3', 'H4', 'H5', 'H6'], ['T', 'T1', 'T2', 'T3', 'T4', 'T5', 'T6']]) },
      { t: 'If all outcomes are equally likely, probability = wanted outcomes ÷ total. The chance of "heads and a 6" is <b>1/12</b>.', vis: big('1/12') },
    ], gens: ['sp7a', 'sp7b'] },

  /* ---------- Polar Ice Drill: temperature, negative numbers and volume ---------- */
  'm3-scales': { subj: 'maths', year: 3, title: 'Reading a thermometer scale', ac: 'AC v9 Year 3 Mathematics: Measurement (read scales on measuring instruments)', zone: 'icedrill',
    steps: [
      { t: 'A thermometer measures temperature in <b>degrees Celsius (°C)</b>. Not every mark has a number, so first work out what each mark is worth.', vis: thermo(14, 0, 20, 2) },
      { t: 'If the numbers go 0, 4, 8… and there is one small mark between each, every mark is worth <b>2</b>.', vis: big('each mark = 2 °C') },
      { t: 'Count up from the nearest number. The top of the red line is one mark above 12, so it shows <b>14 °C</b>.', vis: big('12 + 2 = 14') },
    ], gens: ['sc3a', 'sc3b'] },
  'm4-tempchange': { subj: 'maths', year: 4, title: 'Temperature changes', ac: 'AC v9 Year 4 Mathematics: Measurement (temperature, and adding and subtracting to solve problems)', zone: 'icedrill',
    steps: [
      { t: 'When the temperature goes <b>up</b> (rises), add. When it goes <b>down</b> (falls), subtract.', vis: big('⬆️ add · ⬇️ subtract') },
      { t: 'It was 18 °C in the morning and rose by 9 degrees. Now it is 18 + 9 = <b>27 °C</b>.', vis: big('18 + 9 = 27') },
      { t: 'The <b>difference</b> between two temperatures is the bigger minus the smaller: 31 °C and 24 °C differ by <b>7 degrees</b>.', vis: big('31 − 24 = 7') },
    ], gens: ['tc4a', 'tc4b'] },
  'm5-negative': { subj: 'maths', year: 5, title: 'Below zero: negative numbers', ac: 'AC v9 Year 5 Mathematics: Number (extend the number line to negative numbers in contexts such as temperature)', zone: 'icedrill',
    steps: [
      { t: 'Temperatures colder than 0 °C are written with a minus sign: <b>−5 °C</b> means 5 degrees below zero.', vis: big('−5 °C = 5 below zero') },
      { t: 'On a number line, numbers get <b>smaller</b> as you go left. −8 is colder than −3, because it is further below zero.', vis: big('−8 · −3 · 0 · 4') },
      { t: 'Counting down past zero: 3 °C falls by 7 degrees. Count 3 down to 0 (that is 3), then 4 more: <b>−4 °C</b>.', vis: big('3 − 7 = −4') },
    ], gens: ['ng5a', 'ng5b'] },
  'm6-integers': { subj: 'maths', year: 6, title: 'Comparing and ordering integers', ac: 'AC v9 Year 6 Mathematics: Number (integers on a number line, comparing and ordering)', zone: 'icedrill',
    steps: [
      { t: '<b>Integers</b> are whole numbers and their negatives: … −3, −2, −1, 0, 1, 2, 3 …', vis: big('… −2 −1 0 1 2 …') },
      { t: 'The further left on the number line, the smaller the number. So −60 is <b>less than</b> −20, and every negative is less than every positive.', vis: big('−60 < −20 < 0 < 5') },
      { t: 'To find the difference between a negative and a positive temperature, add the distances to zero: −12 °C to 5 °C is 12 + 5 = <b>17 degrees</b>.', vis: big('12 + 5 = 17') },
    ], gens: ['in6a', 'in6b'] },
  'm7-volume': { subj: 'maths', year: 7, title: 'Volume of rectangular prisms', ac: 'AC v9 Year 7 Mathematics: Measurement (volume of rectangular prisms)', zone: 'icedrill',
    steps: [
      { t: '<b>Volume</b> is how much space something takes up. We measure it in <b>cubic centimetres (cm³)</b> or cubic metres (m³).', vis: big('1 cm³ = 🧊 tiny cube') },
      { t: 'For a rectangular prism (a box shape): <b>volume = length × width × height</b>.', vis: box(5, 4, 3) },
      { t: 'This ice block is 5 cm × 4 cm × 3 cm, so its volume is 5 × 4 × 3 = <b>60 cm³</b>. Also useful: 1,000 cm³ = 1 litre.', vis: big('5 × 4 × 3 = 60 cm³') },
    ], gens: ['vo7a', 'vo7b'] },
});

Object.assign(GENS, {
  /* Rover Drive */
  pg3a() { const key = pick([2, 5, 10]), counts = DAYS.map(() => R(1, 6)), d = R(0, 3), n = counts[d] * key;
    const rows = [['Day', `Rocks (🪨 = ${key})`], ...DAYS.map((x, i) => [x, '🪨'.repeat(counts[i])])];
    return { lesson: 'm3-pictograph', vis: table(rows), q: `Each 🪨 means ${key} rocks. How many rocks did the rover find on ${DAYS[d]}?`, o: four(n, [counts[d], n + key, n - key, counts[d] + key]),
      hint: `Count the pictures for ${DAYS[d]}, then count by ${key}s.`, why: `${DAYS[d]} has ${counts[d]} pictures. ${counts[d]} × ${key} = ${n} rocks.` }; },
  pg3b() { for (;;) { const key = pick([2, 5]), counts = DAYS.map(() => R(1, 6)), a = R(0, 3), b = R(0, 3); if (counts[a] <= counts[b]) continue; const diff = (counts[a] - counts[b]) * key;
    const rows = [['Day', `Rocks (🪨 = ${key})`], ...DAYS.map((x, i) => [x, '🪨'.repeat(counts[i])])];
    return { lesson: 'm3-pictograph', vis: table(rows), q: `Each 🪨 means ${key} rocks. How many more rocks were found on ${DAYS[a]} than on ${DAYS[b]}?`, o: four(diff, [counts[a] - counts[b], counts[a] * key, counts[b] * key, diff + key]),
      hint: 'Work out each day, then subtract.', why: `${DAYS[a]}: ${counts[a]} × ${key} = ${counts[a] * key}. ${DAYS[b]}: ${counts[b]} × ${key} = ${counts[b] * key}. Difference: ${diff}.` }; } },
  cg4a() { const step = pick([2, 5, 10]), lab = ['Sol 1', 'Sol 2', 'Sol 3', 'Sol 4'], vals = lab.map(() => R(1, 8) * step), d = R(0, 3);
    return { lesson: 'm4-colgraph', vis: barChart(lab, vals, { step, title: 'Kilometres driven' }), q: `How many kilometres did the rover drive on ${lab[d]}?`, o: four(vals[d], [vals[d] + step, vals[d] - step, vals[d] / step, vals[(d + 1) % 4]]).map(x => `${x} km`),
      hint: `Read the top of the ${lab[d]} column across to the scale. The scale counts in ${step}s.`, why: `The ${lab[d]} column reaches ${vals[d]}, so the rover drove ${vals[d]} km.` }; },
  cg4b() { const step = pick([2, 5, 10]), lab = ['Sol 1', 'Sol 2', 'Sol 3', 'Sol 4'], vals = lab.map(() => R(1, 8) * step), tot = vals.reduce((a, b) => a + b, 0);
    if (pick([0, 1])) { const mx = Math.max(...vals), mn = Math.min(...vals); if (mx === mn) return GENS.cg4b();
      return { lesson: 'm4-colgraph', vis: barChart(lab, vals, { step, title: 'Kilometres driven' }), q: 'How many more kilometres were driven on the longest day than on the shortest day?', o: four(mx - mn, [mx, mn, mx + mn, mx - mn + step]).map(x => `${x} km`),
        hint: 'Find the tallest and shortest columns, then subtract.', why: `Tallest ${mx} km − shortest ${mn} km = ${mx - mn} km.` }; }
    return { lesson: 'm4-colgraph', vis: barChart(lab, vals, { step, title: 'Kilometres driven' }), q: 'How many kilometres did the rover drive altogether over the 4 sols?', o: four(tot, [tot - step, tot + step, Math.max(...vals), tot + 2 * step]).map(x => `${x} km`),
      hint: 'Read every column, then add them.', why: `${vals.join(' + ')} = ${tot} km.` }; },
  dp5a() { for (;;) { const mode = R(2, 9), data = [mode, mode, mode]; while (data.length < R(7, 9)) { const v = R(1, 10); if (v !== mode && data.filter(x => x === v).length < 2) data.push(v); }
    const sh = shuffle(data); const counts = {}; sh.forEach(v => counts[v] = (counts[v] || 0) + 1); if (Object.values(counts).filter(c => c >= 3).length !== 1) continue;
    const others = [...new Set(sh.filter(v => v !== mode))];
    return { lesson: 'm5-dotplot', q: `The rover measured these dust heights (cm): ${sh.join(', ')}. What is the mode?`, o: four(mode, [...others, Math.max(...sh) - Math.min(...sh)]),
      hint: 'Which number appears most often?', why: `${mode} appears ${counts[mode]} times, more than any other value, so the mode is ${mode}.` }; } },
  dp5b() { const data = Array.from({ length: R(6, 8) }, () => R(2, 40)); const mx = Math.max(...data), mn = Math.min(...data); if (mx === mn) return GENS.dp5b();
    return { lesson: 'm5-dotplot', q: `Rock samples weighed (g): ${data.join(', ')}. What is the range?`, o: four(mx - mn, [mx, mn, mx + mn, data[0] - data[data.length - 1]]),
      hint: 'Range = biggest − smallest.', why: `Biggest ${mx} − smallest ${mn} = ${mx - mn} g.` }; },
  mn6a() { const n = pick([3, 4, 5]), mean = R(4, 20); const data = Array.from({ length: n - 1 }, () => R(Math.max(1, mean - 6), mean + 6)); const last = mean * n - data.reduce((a, b) => a + b, 0); if (last < 1) return GENS.mn6a(); data.push(last); const s = shuffle(data), tot = mean * n;
    return { lesson: 'm6-mean', q: `The rover drove these distances (km): ${s.join(', ')}. What is the mean distance?`, o: four(mean, [tot, Math.round(tot / (n + 1)), Math.max(...s) - Math.min(...s), mean + 1]).map(x => `${x} km`),
      hint: 'Add them all, then divide by how many there are.', why: `Total = ${s.join(' + ')} = ${tot}. ${tot} ÷ ${n} = ${mean} km.` }; },
  mn6b() { const n = pick([4, 5]), mean = R(10, 30), tot = mean * n;
    return { lesson: 'm6-mean', q: `A rover drove ${n} days and the mean distance was ${mean} km. How far did it drive in total?`, o: four(tot, [mean + n, tot - mean, mean * (n - 1), tot + mean]).map(x => `${x} km`),
      hint: 'Mean = total ÷ count, so total = mean × count.', why: `${mean} × ${n} = ${tot} km.` }; },
  md7a() { const n = pick([5, 7]); const data = [...new Set(Array.from({ length: 12 }, () => R(1, 40)))].slice(0, n); if (data.length < n) return GENS.md7a(); const s = [...data].sort((a, b) => a - b), med = s[(n - 1) / 2];
    return { lesson: 'm7-median', q: `Find the median: ${data.join(', ')}`, o: four(med, [data[(n - 1) / 2], Math.round(data.reduce((a, b) => a + b, 0) / n), s[(n - 1) / 2 + 1], s[n - 1] - s[0]]),
      hint: 'Put the numbers in order and find the middle one.', why: `In order: ${s.join(', ')}. The middle value is ${med}.` }; },
  md7b() { const n = 6; const data = [...new Set(Array.from({ length: 14 }, () => R(1, 30)))].slice(0, n); if (data.length < n) return GENS.md7b(); const s = [...data].sort((a, b) => a - b), med = (s[2] + s[3]) / 2;
    return { lesson: 'm7-median', q: `Find the median: ${data.join(', ')}`, o: four(med, [s[2], s[3], data[2], Math.round(data.reduce((a, b) => a + b, 0) / n * 10) / 10, s[5] - s[0]]),
      hint: 'Put them in order. With 6 values, find halfway between the 3rd and 4th.', why: `In order: ${s.join(', ')}. The middle two are ${s[2]} and ${s[3]}. (${s[2]} + ${s[3]}) ÷ 2 = ${th(med)}.` }; },

  /* Olympus Climb */
  sk3a() { const step = pick([2, 3, 4, 5, 10]), down = !R(0, 3), start = down ? R(8, 12) * step : R(1, 9) * step, seq = Array.from({ length: 4 }, (_, i) => start + (down ? -1 : 1) * i * step), nxt = seq[3] + (down ? -step : step);
    return { lesson: 'm3-skip', q: `What comes next? ${seq.join(', ')}, …`, o: four(nxt, [seq[3] + (down ? step : -step), nxt + (down ? -1 : 1), seq[3] + 1, nxt + (down ? -step : step)]),
      hint: 'How much does it change each time?', why: `The pattern goes ${down ? 'down' : 'up'} by ${step} each time. ${seq[3]} ${down ? '−' : '+'} ${step} = ${nxt}.` }; },
  sk3b() { const step = pick([2, 5, 10, 3, 4]), start = R(1, 10) * step, seq = Array.from({ length: 5 }, (_, i) => start + i * step), miss = R(1, 3), shown = seq.map((v, i) => i === miss ? '?' : v);
    return { lesson: 'm3-skip', q: `What is the missing number? ${shown.join(', ')}`, o: four(seq[miss], [seq[miss] + 1, seq[miss] - 1, seq[miss] + step, seq[miss] - step]),
      hint: 'Find the jump between the numbers you can see.', why: `The pattern goes up by ${step}. ${seq[miss - 1]} + ${step} = ${seq[miss]}.` }; },
  ru4a() { const step = pick([15, 20, 25, 30, 50, 12]), start = R(2, 20) * 10, seq = Array.from({ length: 4 }, (_, i) => start + i * step);
    return { lesson: 'm4-rule', q: `The volcano ledges are at heights ${seq.map(v => v + ' m').join(', ')}. What is the rule?`, o: fourW(`add ${step}`, [`add ${step}`, `add ${step + 5}`, `add ${step - 5}`, `add ${step * 2}`, `multiply by 2`]),
      hint: 'Subtract one height from the next.', why: `${seq[1]} − ${seq[0]} = ${step}, and the same for the others. The rule is add ${step}.` }; },
  ru4b() { const step = pick([15, 20, 25, 30, 50, 12]), start = R(2, 20) * 10, k = pick([6, 7, 8]), seq = Array.from({ length: 4 }, (_, i) => start + i * step), ans = start + (k - 1) * step;
    return { lesson: 'm4-rule', q: `Ledge heights: ${seq.map(v => v + ' m').join(', ')}, … What is the height of ledge ${k}?`, o: four(ans, [ans - step, ans + step, start + k * step + step, start * k]).map(x => `${x} m`),
      hint: 'Keep adding the rule until you reach ledge ' + k + '.', why: `The rule is add ${step}. Ledge ${k} = ${start} + ${k - 1} × ${step} = ${ans} m.` }; },
  mu5a() { const m = pick([2, 3, 10, 2, 5]), start = pick([1, 2, 3, 4, 5]), seq = Array.from({ length: 4 }, (_, i) => start * m ** i), nxt = seq[3] * m;
    return { lesson: 'm5-multiply', q: `What comes next? ${seq.map(th).join(', ')}, …`, o: four(nxt, [seq[3] + (seq[3] - seq[2]), seq[3] + m, seq[3] * (m + 1), nxt + seq[0]]),
      hint: 'Divide each number by the one before it.', why: `Each number is ${m} times the one before. ${th(seq[3])} × ${m} = ${th(nxt)}.` }; },
  mu5b() { const start = pick([800, 1600, 2400, 6400, 3200, 4000]), seq = Array.from({ length: 4 }, (_, i) => start / 2 ** i), nxt = seq[3] / 2;
    return { lesson: 'm5-multiply', q: `Each ledge has half as much snow as the one below: ${seq.map(th).join(', ')}, … What comes next?`, o: four(nxt, [seq[3] - (seq[2] - seq[3]), seq[3] - 2, seq[3] * 2, nxt / 2]),
      hint: 'Halve the last number.', why: `${th(seq[3])} ÷ 2 = ${th(nxt)}.` }; },
  gr6a() { const a = R(2, 6), b = R(1, 7), k = pick([10, 12, 15, 20]), rows = [['Step', '1', '2', '3', '4'], ['Rocks', ...[1, 2, 3, 4].map(n => String(a * n + b))]], ans = a * k + b;
    return { lesson: 'm6-growing', vis: table(rows), q: `The rule is rocks = ${a} × step + ${b}. How many rocks are at step ${k}?`, o: four(ans, [a * k, (a + b) * k, ans + a, a + b + k]),
      hint: `Put ${k} in place of "step".`, why: `${a} × ${k} + ${b} = ${a * k} + ${b} = ${ans}.` }; },
  gr6b() { const a = R(2, 6), b = R(1, 7), rows = [['Step', '1', '2', '3', '4'], ['Rocks', ...[1, 2, 3, 4].map(n => String(a * n + b))]];
    return { lesson: 'm6-growing', vis: table(rows), q: 'Which rule matches the table?', o: fourW(`rocks = ${a} × step + ${b}`, [`rocks = ${a} × step + ${b}`, `rocks = ${a + b} × step`, `rocks = step + ${a + b}`, `rocks = ${a} × step + ${b + 1}`, `rocks = ${b} × step + ${a}`].filter((r, i, arr) => arr.indexOf(r) === i)),
      hint: `It goes up by ${a} each step. What do you add to ${a} × step to get the first value?`, why: `It goes up by ${a}, so start with ${a} × step. Step 1: ${a} × 1 = ${a}, and ${a * 1 + b} − ${a} = ${b}. Rule: ${a} × step + ${b}.` }; },
  sb7a() { const a = R(2, 9), b = R(1, 12), x = R(2, 10), minus = !R(0, 2), ans = minus ? a * x - b : a * x + b; if (ans < 0) return GENS.sb7a();
    const expr = `${a}x ${minus ? '−' : '+'} ${b}`;
    return { lesson: 'm7-subst', q: `If x = ${x}, what is ${expr}?`, o: four(ans, [minus ? a * (x - b) : a * (x + b), `${a}${x}` * 1 + (minus ? -b : b), a + x + (minus ? -b : b), minus ? a * x + b : a * x - b]),
      hint: `Replace x with ${x}, and multiply before you ${minus ? 'subtract' : 'add'}.`, why: `${a} × ${x} = ${a * x}. ${a * x} ${minus ? '−' : '+'} ${b} = ${ans}.` }; },
  sb7b() { const kind = pick(['dist', 'peri', 'area']);
    if (kind === 'dist') { const s = R(2, 12) * 5, t = R(2, 6), d = s * t; return { lesson: 'm7-subst', q: `The formula d = s × t gives distance. A helicopter flies at s = ${s} km/h for t = ${t} hours. Find d.`, o: four(d, [s + t, d + s, s * (t - 1), d * 2]).map(x => `${x} km`), hint: 'Multiply s by t.', why: `d = ${s} × ${t} = ${d} km.` }; }
    if (kind === 'peri') { const l = R(3, 20), w = R(2, 15), P = 2 * (l + w); return { lesson: 'm7-subst', q: `The formula P = 2(l + w) gives the perimeter of a rectangle. Find P when l = ${l} and w = ${w}.`, o: four(P, [l + w, 2 * l + w, l * w, 2 * l * w]), hint: 'Work out the brackets first, then double.', why: `l + w = ${l + w}. 2 × ${l + w} = ${P}.` }; }
    const b = R(2, 12) * 2, h = R(2, 12), A = b * h / 2; return { lesson: 'm7-subst', q: `The formula A = ½ × b × h gives the area of a triangle. Find A when b = ${b} and h = ${h}.`, o: four(A, [b * h, b + h, A + h, (b + h) / 2]), hint: 'Multiply b and h, then halve.', why: `${b} × ${h} = ${b * h}. Half of ${b * h} is ${A}.` }; },

  /* Dust Storm Glide */
  ch3a() { const col = pick(COLS), other = pick(COLS.filter(c => c !== col)), kind = pick(['certain', 'impossible', 'likely', 'unlikely']); let a, b;
    if (kind === 'certain') { a = R(4, 8); b = 0; } else if (kind === 'impossible') { a = 0; b = R(4, 8); } else if (kind === 'likely') { a = R(7, 9); b = R(1, 2); } else { a = R(1, 2); b = R(7, 9); }
    const bag = (CE[col].repeat(a) + CE[other].repeat(b)) || CE[other];
    return { lesson: 'm3-chance', vis: big(bag), q: `A bag has ${a} ${col} and ${b} ${other} marbles. Picking a ${col} marble without looking is…`, o: fourW(kind, ['certain', 'impossible', 'likely', 'unlikely']),
      hint: `How many ${col} marbles are there, compared with ${other}?`, why: kind === 'certain' ? `Every marble is ${col}, so it is certain.` : kind === 'impossible' ? `There are no ${col} marbles, so it is impossible.` : kind === 'likely' ? `Most marbles are ${col}, so it is likely.` : `Only a few marbles are ${col}, so it is unlikely.` }; },
  ch3b() { const items = [['The Sun will rise tomorrow.', 'certain'], ['A dog will fly to Mars by itself today.', 'impossible'], ['It will rain somewhere in Australia this year.', 'certain'], ['You will roll a 7 on a normal six-sided die.', 'impossible'], ['A marble picked from a bag of 9 red and 1 blue will be red.', 'likely'], ['A marble picked from a bag of 9 red and 1 blue will be blue.', 'unlikely'], ['You will spin red on a spinner with 1 red part and 7 green parts.', 'unlikely'], ['You will spin green on a spinner with 1 red part and 7 green parts.', 'likely']];
    const [s, k] = pick(items);
    return { lesson: 'm3-chance', q: `How likely is this? "${s}"`, o: fourW(k, ['certain', 'impossible', 'likely', 'unlikely']), hint: 'Could it happen? Will it definitely happen?', why: `This is ${k}.` }; },
  cp4a() { const cols = shuffle(COLS).slice(0, 3); const counts = shuffle([R(6, 9), R(3, 5), R(1, 2)]); const most = cols[counts.indexOf(Math.max(...counts))], least = cols[counts.indexOf(Math.min(...counts))]; const wantMost = pick([true, false]); const ans = wantMost ? most : least;
    return { lesson: 'm4-compare', vis: big(cols.map((c, i) => CE[c].repeat(counts[i])).join(' ')), q: `A bag has ${cols.map((c, i) => `${counts[i]} ${c}`).join(', ')}. Which colour is ${wantMost ? 'most' : 'least'} likely to be picked?`, o: fourW(ans, [ans, ...cols.filter(c => c !== ans), COLS.find(c => !cols.includes(c))]),
      hint: wantMost ? 'Which colour has the most marbles?' : 'Which colour has the fewest marbles?', why: `${ans} has ${counts[cols.indexOf(ans)]}, the ${wantMost ? 'most' : 'fewest'} marbles, so it is the ${wantMost ? 'most' : 'least'} likely.` }; },
  cp4b() { const n = pick([4, 6, 8]), a = R(1, n - 1), col = pick(['red', 'blue']), oth = col === 'red' ? 'yellow' : 'green'; const b = n - a; const ans = a > b ? `${col} is more likely` : a < b ? `${oth} is more likely` : 'they are equally likely';
    return { lesson: 'm4-compare', vis: big(CE[col].repeat(a) + CE[oth].repeat(b)), q: `A spinner has ${n} equal parts: ${a} ${col} and ${b} ${oth}. Which is true?`, o: fourW(ans, [`${col} is more likely`, `${oth} is more likely`, 'they are equally likely', `${col} is impossible`]),
      hint: 'Compare the number of parts of each colour.', why: a === b ? `Both colours have ${a} parts, so they are equally likely.` : `${a > b ? col : oth} has more parts (${Math.max(a, b)} out of ${n}), so it is more likely.` }; },
  fr5a() { for (;;) { const tot = pick([8, 10, 12, 15, 20]), a = R(1, tot - 1), col = pick(COLS); if (a * 2 === tot) continue; const b = tot - a;
    return { lesson: 'm5-fracchance', q: `A bag has ${a} ${col} and ${b} other marbles. What is the chance of picking ${col}?`, o: fourW(`${a}/${tot}`, [`${a}/${tot}`, `${b}/${tot}`, `${a}/${b}`, `1/${a}`, `${b}/${a}`].filter((x, i, arr) => arr.indexOf(x) === i && (i === 0 || fv(x) !== a / tot))),
      hint: `Wanted outcomes over total marbles. How many marbles are there altogether?`, why: `There are ${a} ${col} out of ${a} + ${b} = ${tot} marbles, so the chance is ${a}/${tot}.` }; } },
  fr5b() { const q = pick([['rolling a 5', 1], ['rolling an even number', 3], ['rolling a number less than 3', 2], ['rolling a number greater than 4', 2], ['rolling a 1 or a 6', 2], ['rolling a number from 1 to 6', 6]]);
    return { lesson: 'm5-fracchance', vis: big('🎲 1 2 3 4 5 6'), q: `You roll a fair six-sided die. What is the chance of ${q[0]}?`, o: fourW(`${q[1]}/6`, [`${q[1]}/6`, ...['1/6', '2/6', '3/6', '4/6', '5/6', '6/6', '0/6', '1/2'].filter(x => fv(x) !== q[1] / 6)].slice(0, 4)),
      hint: 'List the numbers that count, then put them over 6.', why: `${q[1]} out of the 6 numbers work, so the chance is ${q[1]}/6.` }; },
  cs6a() { const [fr, dec, pc] = pick([['1/4', '0.25', 25], ['3/4', '0.75', 75], ['1/2', '0.5', 50], ['3/10', '0.3', 30], ['7/10', '0.7', 70], ['1/5', '0.2', 20], ['2/5', '0.4', 40], ['9/10', '0.9', 90], ['1/10', '0.1', 10]]); const asPc = pick([true, false]);
    const ans = asPc ? `${pc}%` : dec; const wrong = asPc ? [`${100 - pc}%`, `${fr.split('/')[0]}%`, `${fr.split('/')[1]}%`, `${pc / 10}%`, `${(pc + 5) % 100}%`, `${pc * 2 % 100 || 15}%`] : [String((100 - pc) / 100), `0.${fr.split('/')[0]}${fr.split('/')[1]}`, String(pc), `0.0${fr.split('/')[0]}`];
    return { lesson: 'm6-chancescale', q: `The chance of a dust storm is ${fr}. Write it as a ${asPc ? 'percentage' : 'decimal'}.`, o: [ans, ...wrong.filter((w, i, a) => w !== ans && a.indexOf(w) === i)].slice(0, 4),
      hint: asPc ? 'What is it out of 100?' : 'Divide the top by the bottom.', why: `${fr} = ${dec} = ${pc}%.` }; },
  cs6b() { const p = pick([10, 20, 25, 30, 35, 40, 60, 65, 70, 75, 80, 85, 90]), ans = 100 - p;
    return { lesson: 'm6-chancescale', q: `The chance a rover's wheel gets stuck today is ${p}%. What is the chance it does NOT get stuck?`, o: four(ans, [p, 100 + p, ans + 10, Math.abs(ans - 10), 50]).map(x => `${x}%`),
      hint: 'The chances of "happens" and "doesn\'t happen" add up to 100%.', why: `100% − ${p}% = ${ans}%.` }; },
  sp7a() { const pairs = [['a coin', 2, 'a six-sided die', 6], ['a coin', 2, 'a coin', 2], ['a six-sided die', 6, 'a six-sided die', 6], ['a spinner with 3 colours', 3, 'a coin', 2], ['a spinner with 4 colours', 4, 'a six-sided die', 6], ['a spinner with 5 colours', 5, 'a coin', 2]];
    const [a, na, b, nb] = pick(pairs), ans = na * nb;
    return { lesson: 'm7-sample', q: `How many possible outcomes are there when you use ${a} and ${b} together?`, o: four(ans, [na + nb, ans * 2, ans - 1, na * nb + na]),
      hint: 'Multiply the number of outcomes for each.', why: `${na} × ${nb} = ${ans} outcomes.` }; },
  sp7b() { const q = pick([['getting a total of 7', 6], ['getting a total of 2', 1], ['getting a double (both the same)', 6], ['getting a total of 12', 1], ['getting a total of 6', 5], ['getting a total of 10', 3], ['getting a total of 11', 2]]);
    const [n, d] = [q[1], 36]; const g = gcd(n, d), simp = `${n / g}/${d / g}`;
    const ans = simp; const wrong = ['1/6', '1/36', '1/12', '5/36', '1/18', '1/9', '1/11', '2/11'].filter(x => fv(x) !== n / d);
    return { lesson: 'm7-sample', vis: big('🎲 + 🎲 = 36 outcomes'), q: `Two fair dice are rolled. What is the probability of ${q[0]}?`, o: [ans, ...shuffle(wrong).slice(0, 3)],
      hint: 'There are 6 × 6 = 36 equally likely outcomes. Count the ones that work.', why: `${n} of the 36 outcomes work, so the probability is ${n}/36${simp !== `${n}/36` ? ` = ${simp}` : ''}.` }; },

  /* Polar Ice Drill */
  sc3a() { const step = pick([1, 2, 5]), lo = 0, hi = step * 10, t = R(1, 9) * step;
    return { lesson: 'm3-scales', vis: thermo(t, lo, hi, step), q: `Each mark on this thermometer is worth ${step} °C. What temperature does it show?`, o: four(t, [t + step, t - step, t / step, t + 1]).map(x => `${x} °C`),
      hint: 'Find the nearest numbered mark, then count marks up or down.', why: `The red line reaches ${t}, so it shows ${t} °C.` }; },
  sc3b() { for (;;) { const a = R(5, 35), b = R(5, 35); if (a === b) continue; const warm = Math.max(a, b), cold = Math.min(a, b);
    return { lesson: 'm3-scales', q: `The greenhouse is ${a} °C and the airlock is ${b} °C. How many degrees warmer is the warmer room?`, o: four(warm - cold, [warm + cold, warm, cold, warm - cold + 10]).map(x => `${x} degrees`),
      hint: 'Take the smaller number from the bigger one.', why: `${warm} − ${cold} = ${warm - cold} degrees.` }; } },
  tc4a() { const start = R(5, 25), ch = R(3, 15), up = pick([true, false]); if (!up && ch > start) return GENS.tc4a(); const ans = up ? start + ch : start - ch;
    return { lesson: 'm4-tempchange', q: `It was ${start} °C. The temperature ${up ? 'rose' : 'fell'} by ${ch} degrees. What is it now?`, o: four(ans, [up ? start - ch : start + ch, ch, ans + 10, ans - 1]).map(x => `${x} °C`),
      hint: up ? 'Rose means add.' : 'Fell means subtract.', why: `${start} ${up ? '+' : '−'} ${ch} = ${ans} °C.` }; },
  tc4b() { const t = Array.from({ length: 4 }, () => R(8, 38)); const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday']; const mx = Math.max(...t), mn = Math.min(...t); if (mx === mn) return GENS.tc4b();
    return { lesson: 'm4-tempchange', vis: table([['Day', ...days.map(d => d.slice(0, 3))], ['Max °C', ...t.map(String)]]), q: 'What is the difference between the hottest and coldest day?', o: four(mx - mn, [mx, mn, mx + mn, mx - mn + 2]).map(x => `${x} degrees`),
      hint: 'Find the hottest and coldest, then subtract.', why: `${mx} − ${mn} = ${mx - mn} degrees.` }; },
  ng5a() { const start = R(1, 10), drop = start + R(1, 10), ans = start - drop;
    return { lesson: 'm5-negative', q: `At the ice drill it was ${deg(start)}. Then it dropped by ${drop} degrees. What is the temperature now?`, o: four(ans, [-ans, start + drop, ans - 1, ans + 2, 0], deg, true),
      hint: `Count down ${start} to reach 0, then keep going.`, why: `${start} down to 0 uses ${start} degrees. There are ${drop - start} more to go, so it is ${deg(ans)}.` }; },
  ng5b() { const vals = [...new Set(Array.from({ length: 6 }, () => R(-15, 12)))].slice(0, 4); if (vals.length < 4 || !vals.some(v => v < 0)) return GENS.ng5b(); const coldest = Math.min(...vals), warmest = Math.max(...vals); const askCold = pick([true, false]); const ans = askCold ? coldest : warmest;
    const near0 = vals.reduce((a, b) => Math.abs(b) < Math.abs(a) ? b : a);
    return { lesson: 'm5-negative', q: `Which temperature is the ${askCold ? 'coldest' : 'warmest'}? ${vals.map(deg).join(', ')}`, o: four(ans, [askCold ? warmest : coldest, near0, ...vals], deg, true),
      hint: askCold ? 'The coldest is furthest below zero.' : 'The warmest is the furthest right on the number line.', why: `On the number line, ${deg(ans)} is the furthest ${askCold ? 'left' : 'right'}, so it is the ${askCold ? 'coldest' : 'warmest'}.` }; },
  in6a() { const a = -R(5, 60), b = R(2, 30), ans = b - a;
    return { lesson: 'm6-integers', q: `At night the Mars ice cap is ${deg(a)}. Inside the base it is ${deg(b)}. What is the difference in temperature?`, o: four(ans, [b + a, Math.abs(b + a), -a, ans + 10], th).map(x => `${x} degrees`),
      hint: `How far is ${deg(a)} from 0? How far is ${deg(b)} from 0? Add them.`, why: `${-a} degrees up to zero, then ${b} more: ${-a} + ${b} = ${ans} degrees.` }; },
  in6b() { const vals = [...new Set(Array.from({ length: 6 }, () => R(-40, 25)))].slice(0, 4); if (vals.length < 4 || vals.filter(v => v < 0).length < 2) return GENS.in6b(); const asc = [...vals].sort((a, b) => a - b); const str = a => a.map(v => (v < 0 ? '−' + -v : v)).join(', ');
    const byAbs = [...vals].sort((a, b) => Math.abs(a) - Math.abs(b)), desc = [...asc].reverse(), mixed = [...asc.filter(v => v >= 0), ...asc.filter(v => v < 0)];
    const opts = [str(asc)]; for (const c of [str(byAbs), str(desc), str(mixed), str(vals)]) if (!opts.includes(c)) opts.push(c); while (opts.length < 4) { const c = str(shuffle(vals)); if (!opts.includes(c)) opts.push(c); }
    return { lesson: 'm6-integers', q: `Put these in order from smallest to largest: ${str(vals)}`, o: opts.slice(0, 4),
      hint: 'The most negative number is the smallest.', why: `From left to right on the number line: ${str(asc)}.` }; },
  vo7a() { const l = R(2, 12), w = R(2, 10), h = R(2, 9), V = l * w * h;
    return { lesson: 'm7-volume', vis: box(l, w, h), q: `An ice core box is ${l} cm long, ${w} cm wide and ${h} cm high. What is its volume?`, o: four(V, [l + w + h, l * w, 2 * (l * w + w * h + l * h), V + l * w]).map(x => `${th(x)} cm³`),
      hint: 'Volume = length × width × height.', why: `${l} × ${w} × ${h} = ${th(V)} cm³.` }; },
  vo7b() { const l = R(2, 10) * 2, w = R(2, 8), h = R(2, 9), V = l * w * h;
    return { lesson: 'm7-volume', q: `A tank holds ${th(V)} cm³ of melted ice. Its base is ${l} cm by ${w} cm. How high is the water?`, o: four(h, [V / l, V / w, h + 1, l * w, h * 2].filter(x => Number.isInteger(x))).map(x => `${th(x)} cm`),
      hint: 'Volume ÷ (length × width) = height.', why: `${l} × ${w} = ${l * w}. ${th(V)} ÷ ${l * w} = ${h} cm.` }; },
});
