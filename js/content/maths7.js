// Jupiter maths (Europa Base): Geyser Field (patterns and algebra), Crack Canyon Drive (fractions),
// Jet Sled Run (time, mental strategies, scale and prime factors) and Ice Ridge Climb (estimating, negatives and data). Years 3 to 7.
// Every answer is calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { big, table, chain } from './vis.js';
import { R, pick, shuffle, th, gcd, four, fourW } from './mtools.js';

const simp = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
const fs = (n, d) => `${n}/${d}`;
const neg = x => (x < 0 ? '−' + Math.abs(x) : String(x));   // a proper minus sign
const mixed = (n, d) => { const w = Math.floor(n / d), r = n % d; return r === 0 ? String(w) : w === 0 ? fs(r, d) : `${w} ${fs(r, d)}`; };
const MONTHS = [['January', 31], ['February', 28], ['March', 31], ['April', 30], ['May', 31], ['June', 30], ['July', 31], ['August', 31], ['September', 30], ['October', 31], ['November', 30], ['December', 31]];
const fourS = (c, cands) => { const out = [c]; for (const x of cands) if (x && !out.includes(x) && out.length < 4) out.push(x); return out; };   // strings: correct first, 3 distinct others
const primeFactors = n => { const f = []; let m = n; for (let p = 2; p * p <= m; p++) while (m % p === 0) { f.push(p); m /= p; } if (m > 1) f.push(m); return f; };

Object.assign(MATHS_LESSONS, {
  /* ---------- Geyser Field: patterns and algebra ---------- */
  'm3-patterns': { subj: 'maths', year: 3, title: 'Number patterns', ac: 'AC v9 Year 3 Mathematics: Algebra (number patterns that increase or decrease)', zone: 'geyser',
    steps: [
      { t: 'A <b>number pattern</b> follows a rule. To find the rule, look at how much it changes each step.', vis: chain(['5', '9', '13', '17', '…']) },
      { t: '5, 9, 13, 17… goes up by <b>4</b> each time. So the next number is 17 + 4 = <b>21</b>.', vis: big('+4 +4 +4 ➜ 21') },
      { t: 'Patterns can go down too: 50, 45, 40, 35… goes down by 5. Next is <b>30</b>.', vis: big('−5 −5 −5 ➜ 30') },
    ], gens: ['pt3a', 'pt3b'] },
  'm4-multpatterns': { subj: 'maths', year: 4, title: 'Multiplying by 10 and 100', ac: 'AC v9 Year 4 Mathematics: Number (multiplication patterns and place value)', zone: 'geyser',
    steps: [
      { t: 'When you multiply by <b>10</b>, every digit moves <b>one place</b> to the left. A zero fills the ones place.', vis: table([['', 'Th', 'H', 'T', 'O'], ['37', '', '', '3', '7'], ['37 × 10', '', '3', '7', '0']]) },
      { t: 'Multiply by <b>100</b> and the digits move <b>two places</b>: 37 × 100 = 3,700.', vis: big('37 × 100 = 3,700') },
      { t: 'Use it for facts you know: 4 × 6 = 24, so 4 × 60 = 240 and 40 × 60 = 2,400.', vis: big('4 × 6 = 24 ➜ 4 × 60 = 240') },
    ], gens: ['mp4a', 'mp4b'] },
  'm5-missing': { subj: 'maths', year: 5, title: 'Finding the missing number', ac: 'AC v9 Year 5 Mathematics: Algebra (find unknown values in number sentences)', zone: 'geyser',
    steps: [
      { t: 'In a number sentence like <b>? + 27 = 64</b>, the box hides a number. Use the <b>opposite</b> operation to find it.', vis: big('? + 27 = 64 ➜ 64 − 27 = 37') },
      { t: 'Adding and subtracting undo each other. Multiplying and dividing undo each other.', vis: table([['Sentence', 'Undo with', 'Answer'], ['? × 6 = 42', '42 ÷ 6', '7'], ['? − 15 = 30', '30 + 15', '45']]) },
      { t: 'Always <b>check</b>: put your answer back in. 37 + 27 = 64 ✅', vis: big('✅ check') },
    ], gens: ['mi5a', 'mi5b'] },
  'm6-orderops': { subj: 'maths', year: 6, title: 'Order of operations', ac: 'AC v9 Year 6 Mathematics: Number (order of operations)', zone: 'geyser',
    steps: [
      { t: 'When a question mixes operations, do them in this order: <b>brackets</b> first, then <b>× and ÷</b> (left to right), then <b>+ and −</b> (left to right).', vis: chain(['( )', '× ÷', '+ −']) },
      { t: '3 + 4 × 5: multiply first. 4 × 5 = 20, then 3 + 20 = <b>23</b> (not 35).', vis: big('3 + <b>4 × 5</b> = 3 + 20 = 23') },
      { t: '(3 + 4) × 5: brackets first. 3 + 4 = 7, then 7 × 5 = <b>35</b>.', vis: big('<b>(3 + 4)</b> × 5 = 7 × 5 = 35') },
    ], gens: ['oo6a', 'oo6b'] },
  'm7-equations': { subj: 'maths', year: 7, title: 'Solving simple equations', ac: 'AC v9 Year 7 Mathematics: Algebra (solve one-variable linear equations)', zone: 'geyser',
    steps: [
      { t: 'An <b>equation</b> says two things are equal. To solve it, find the value of the letter that makes it true.', vis: big('3x + 5 = 26') },
      { t: 'Undo the steps in reverse: first undo the <b>+ 5</b> (subtract 5 from both sides), then undo the <b>× 3</b> (divide both sides by 3).', vis: table([['Step', 'Equation'], ['start', '3x + 5 = 26'], ['− 5 both sides', '3x = 21'], ['÷ 3 both sides', 'x = 7']]) },
      { t: 'Check: 3 × 7 + 5 = 21 + 5 = 26 ✅', vis: big('✅ x = 7') },
    ], gens: ['eq7a', 'eq7b'] },

  /* ---------- Crack Canyon Drive: fractions ---------- */
  'm3-fracline': { subj: 'maths', year: 3, title: 'Fractions on a number line', ac: 'AC v9 Year 3 Mathematics: Number (fractions on a number line)', zone: 'lineae',
    steps: [
      { t: 'A number line from 0 to 1 can be cut into <b>equal parts</b>. If there are 4 equal parts, each jump is <b>one quarter</b> (1/4).', vis: chain(['0', '1/4', '2/4', '3/4', '1']) },
      { t: 'Count the jumps from 0. Three jumps of a quarter = <b>3/4</b>.', vis: big('0 ➜ ➜ ➜ 3/4') },
      { t: 'The <b>bottom</b> number says how many equal parts make 1. The <b>top</b> number says how many jumps.', vis: big('3/4 = 3 jumps of 4 parts') },
    ], gens: ['fl3a', 'fl3b'] },
  'm4-mixed': { subj: 'maths', year: 4, title: 'Mixed numbers', ac: 'AC v9 Year 4 Mathematics: Number (fractions greater than one, mixed numerals)', zone: 'lineae',
    steps: [
      { t: 'A <b>mixed number</b> has a whole number and a fraction, like <b>2 1/3</b> (two and one third).', vis: big('🧊🧊 + ⅓ = 2 1/3') },
      { t: 'An <b>improper fraction</b> has a top bigger than the bottom, like 7/3. Each 3 thirds make one whole.', vis: big('7/3 = 3/3 + 3/3 + 1/3 = 2 1/3') },
      { t: 'To change 7/3 to a mixed number, divide: 7 ÷ 3 = 2 remainder 1, so 7/3 = <b>2 1/3</b>.', vis: big('7 ÷ 3 = 2 r 1') },
    ], gens: ['mx4a', 'mx4b'] },
  'm5-addfrac': { subj: 'maths', year: 5, title: 'Adding fractions with the same denominator', ac: 'AC v9 Year 5 Mathematics: Number (add and subtract fractions with the same denominator)', zone: 'lineae',
    steps: [
      { t: 'When fractions have the same <b>denominator</b> (bottom number), the pieces are the same size. Just add the tops.', vis: big('2/7 + 3/7 = 5/7') },
      { t: 'The denominator <b>stays the same</b>, because the size of the pieces does not change.', vis: big('❌ 2/7 + 3/7 ≠ 5/14') },
      { t: 'Subtracting works the same way: 6/8 − 1/8 = <b>5/8</b>.', vis: big('6/8 − 1/8 = 5/8') },
    ], gens: ['af5a', 'af5b'] },
  'm6-addfrac2': { subj: 'maths', year: 6, title: 'Adding fractions with related denominators', ac: 'AC v9 Year 6 Mathematics: Number (add and subtract fractions with related denominators)', zone: 'lineae',
    steps: [
      { t: 'To add 1/3 + 1/6, the pieces are different sizes. Change them into the <b>same size</b> pieces first.', vis: big('1/3 = 2/6') },
      { t: '6 is a multiple of 3, so change thirds into sixths: 1/3 = 2/6. Now 2/6 + 1/6 = <b>3/6</b>.', vis: big('2/6 + 1/6 = 3/6') },
      { t: 'Simplify if you can: 3/6 = <b>1/2</b>.', vis: big('3/6 = 1/2') },
    ], gens: ['ag6a', 'ag6b'] },
  'm7-fracdiv': { subj: 'maths', year: 7, title: 'Dividing by a fraction', ac: 'AC v9 Year 7 Mathematics: Number (multiply and divide fractions)', zone: 'lineae',
    steps: [
      { t: '3 ÷ 1/4 asks: <b>how many quarters fit into 3?</b> Each whole has 4 quarters, so 3 wholes have 12 quarters.', vis: big('3 ÷ 1/4 = 12') },
      { t: 'The rule: dividing by a fraction is the same as multiplying by its <b>reciprocal</b> (flip it upside down).', vis: big('÷ 2/3 = × 3/2') },
      { t: '4 ÷ 2/3 = 4 × 3/2 = 12/2 = <b>6</b>. Check: six lots of 2/3 = 12/3 = 4 ✅', vis: big('4 ÷ 2/3 = 6') },
    ], gens: ['fd7a', 'fd7b'] },

  /* ---------- Jet Sled Run: time, mental strategies, scale and prime factors ---------- */
  'm3-calendar': { subj: 'maths', year: 3, title: 'Days, weeks and months', ac: 'AC v9 Year 3 Mathematics: Measurement (calendars and units of time)', zone: 'jetsled',
    steps: [
      { t: 'There are <b>7 days</b> in a week and <b>12 months</b> in a year. A year has 365 days (366 in a leap year).', vis: big('7 days · 12 months · 365 days') },
      { t: 'Months have different lengths. "30 days has September, April, June and November…" February has 28 days (29 in a leap year).', vis: table([['30 days', '31 days'], ['April, June, September, November', 'January, March, May, July, August, October, December']]) },
      { t: 'To count weeks into days, multiply by 7: 3 weeks = 21 days.', vis: big('3 × 7 = 21 days') },
    ], gens: ['ca3a', 'ca3b'] },
  'm4-timeconv': { subj: 'maths', year: 4, title: 'Converting units of time', ac: 'AC v9 Year 4 Mathematics: Measurement (convert between units of time)', zone: 'jetsled',
    steps: [
      { t: '<b>60 seconds</b> = 1 minute. <b>60 minutes</b> = 1 hour. <b>24 hours</b> = 1 day.', vis: chain(['60 s', '1 min', '60 min', '1 h', '24 h', '1 day']) },
      { t: 'Bigger unit to smaller unit: <b>multiply</b>. 3 hours = 3 × 60 = 180 minutes.', vis: big('3 h = 180 min') },
      { t: 'Smaller unit to bigger unit: <b>divide</b>. 120 seconds = 120 ÷ 60 = 2 minutes.', vis: big('120 s = 2 min') },
    ], gens: ['tc4a', 'tc4b'] },
  'm5-multstrat': { subj: 'maths', year: 5, title: 'Mental strategies for multiplying', ac: 'AC v9 Year 5 Mathematics: Number (mental strategies for multiplication)', zone: 'jetsled',
    steps: [
      { t: '<b>Split</b> a number into tens and ones: 7 × 24 = 7 × 20 + 7 × 4 = 140 + 28 = <b>168</b>.', vis: big('7 × 24 = 140 + 28') },
      { t: '<b>Double and halve</b>: halve one number and double the other. 16 × 25 = 8 × 50 = 4 × 100 = <b>400</b>.', vis: chain(['16 × 25', '8 × 50', '4 × 100', '400']) },
      { t: '<b>Round and adjust</b>: 6 × 49 = 6 × 50 − 6 = 300 − 6 = <b>294</b>.', vis: big('6 × 49 = 300 − 6') },
    ], gens: ['ms5a', 'ms5b'] },
  'm6-scale': { subj: 'maths', year: 6, title: 'Map scales', ac: 'AC v9 Year 6 Mathematics: Space (scales on maps and plans)', zone: 'jetsled',
    steps: [
      { t: 'A <b>scale</b> tells you how a map distance compares with the real distance. "1 cm = 5 km" means every centimetre on the map is 5 km in real life.', vis: big('🗺️ 1 cm = 5 km') },
      { t: 'To find a real distance, <b>multiply</b> the map distance by the scale: 7 cm × 5 km = <b>35 km</b>.', vis: big('7 cm ➜ 35 km') },
      { t: 'To find a map distance, <b>divide</b>: 40 km ÷ 5 = 8 cm on the map.', vis: big('40 km ➜ 8 cm') },
    ], gens: ['sc6a', 'sc6b'] },
  'm7-primefact': { subj: 'maths', year: 7, title: 'Prime factors and index form', ac: 'AC v9 Year 7 Mathematics: Number (prime factorisation and index notation)', zone: 'jetsled',
    steps: [
      { t: 'Every whole number bigger than 1 can be written as a product of <b>prime numbers</b>. Use a factor tree: keep splitting until every branch ends in a prime.', vis: chain(['60', '6 × 10', '2 × 3 × 2 × 5']) },
      { t: 'Put the primes in order: 60 = 2 × 2 × 3 × 5.', vis: big('60 = 2 × 2 × 3 × 5') },
      { t: 'Use <b>index form</b> for repeated factors: 2 × 2 = 2². So 60 = <b>2² × 3 × 5</b>.', vis: big('60 = 2² × 3 × 5') },
    ], gens: ['pf7a', 'pf7b'] },

  /* ---------- Ice Ridge Climb: estimating, negatives and data ---------- */
  'm3-near10': { subj: 'maths', year: 3, title: 'Adding 9, 19 and 29', ac: 'AC v9 Year 3 Mathematics: Number (mental strategies for addition and subtraction)', zone: 'iceridge',
    steps: [
      { t: 'Adding 9 is easy: add <b>10</b>, then take away <b>1</b>. 46 + 9 = 56 − 1 = <b>55</b>.', vis: big('46 + 10 − 1 = 55') },
      { t: 'Adding 19: add 20, take away 1. 34 + 19 = 54 − 1 = <b>53</b>.', vis: big('34 + 20 − 1 = 53') },
      { t: 'Subtracting 9: take away 10, then <b>add</b> 1 back. 62 − 9 = 52 + 1 = <b>53</b>.', vis: big('62 − 10 + 1 = 53') },
    ], gens: ['nt3a', 'nt3b'] },
  'm4-roundest': { subj: 'maths', year: 4, title: 'Rounding to estimate', ac: 'AC v9 Year 4 Mathematics: Number (rounding to estimate and check)', zone: 'iceridge',
    steps: [
      { t: 'An <b>estimate</b> is a quick, close answer. Round each number first, then add or subtract.', vis: big('387 + 214 ≈ 400 + 200 = 600') },
      { t: 'To round to the nearest hundred, look at the <b>tens</b> digit. 5 or more rounds up; 4 or less rounds down.', vis: table([['Number', 'Tens digit', 'Rounded'], ['387', '8 (up)', '400'], ['214', '1 (down)', '200']]) },
      { t: 'Estimates help you <b>check</b>. If you work out 387 + 214 and get 1,601, your estimate of 600 tells you something went wrong.', vis: big('✅ about 600') },
    ], gens: ['re4a', 're4b'] },
  'm5-bigdiv': { subj: 'maths', year: 5, title: 'Dividing bigger numbers', ac: 'AC v9 Year 5 Mathematics: Number (divide by one-digit numbers)', zone: 'iceridge',
    steps: [
      { t: 'To divide 156 by 4, <b>split</b> 156 into parts that 4 divides easily: 156 = 120 + 36.', vis: big('156 = 120 + 36') },
      { t: '120 ÷ 4 = 30 and 36 ÷ 4 = 9. Add the answers: 30 + 9 = <b>39</b>.', vis: big('30 + 9 = 39') },
      { t: 'Check with multiplication: 39 × 4 = 156 ✅', vis: big('39 × 4 = 156') },
    ], gens: ['bd5a', 'bd5b'] },
  'm6-negadd': { subj: 'maths', year: 6, title: 'Temperatures below zero', ac: 'AC v9 Year 6 Mathematics: Number (integers and the number line)', zone: 'iceridge',
    steps: [
      { t: 'Numbers below zero are <b>negative</b>. On a thermometer, −8 °C is 8 degrees below zero. Europa\'s surface is far colder still!', vis: chain(['−10', '−5', '0', '5', '10']) },
      { t: 'If the temperature <b>rises</b>, move <b>up</b> the scale. From −8 °C, rising 12 degrees takes you to <b>4 °C</b>.', vis: big('−8 + 12 = 4') },
      { t: 'If it <b>falls</b>, move <b>down</b>. From 3 °C, falling 7 degrees takes you to <b>−4 °C</b>.', vis: big('3 − 7 = −4') },
    ], gens: ['ng6a', 'ng6b'] },
  'm7-mode': { subj: 'maths', year: 7, title: 'Mode and range', ac: 'AC v9 Year 7 Mathematics: Statistics (mode, median, mean and range)', zone: 'iceridge',
    steps: [
      { t: 'The <b>mode</b> is the value that appears <b>most often</b> in a data set.', vis: big('4, 7, <b>7</b>, 9, <b>7</b>, 2 ➜ mode 7') },
      { t: 'The <b>range</b> shows how spread out the data is: <b>largest − smallest</b>.', vis: big('9 − 2 = 7') },
      { t: 'A data set can have more than one mode, or none at all, if every value appears just once.', vis: table([['Data', 'Mode'], ['3, 3, 5, 5, 8', '3 and 5'], ['1, 2, 4, 6', 'no mode']]) },
    ], gens: ['mo7a', 'mo7b'] },
});

Object.assign(GENS, {
  /* Geyser Field */
  pt3a() { const s = R(2, 9), st = R(3, 40), up = Math.random() < 0.6; const seq = [0, 1, 2, 3].map(k => up ? st + k * s : st + 40 - k * s); const c = up ? seq[3] + s : seq[3] - s;
    return { q: `What comes next? ${seq.join(', ')}, …`, o: four(c, [up ? seq[3] + s + 1 : seq[3] - s - 1, up ? seq[3] + s - 1 : seq[3] - s + 1, up ? seq[3] - s : seq[3] + s, seq[3] + 1]), hint: 'How much does it change each step?', why: `The pattern goes ${up ? 'up' : 'down'} by ${s} each time. ${seq[3]} ${up ? '+' : '−'} ${s} = ${c}.` }; },
  pt3b() { const s = R(2, 10), st = R(1, 30); const seq = [0, 1, 2, 3].map(k => st + k * s);
    return { q: `A geyser shoots up every ${s} minutes: at ${seq.join(', ')} minutes… What is the rule?`, o: [`add ${s}`, `add ${s + 1}`, `take away ${s}`, `add ${s * 2}`], hint: 'Find the difference between two numbers next to each other.', why: `${seq[1]} − ${seq[0]} = ${s}, so the rule is "add ${s}".` }; },
  mp4a() { const a = R(3, 99), k = pick([10, 100]), c = a * k;
    return { q: `${a} × ${k} = ?`, o: four(c, [a * (k === 10 ? 100 : 10), a * k * 10, a + k, Number(`${a}0${k === 100 ? '' : '0'}`) === c ? c + k : Number(`${a}0${k === 100 ? '' : '0'}`)]), hint: `Multiplying by ${k} moves the digits ${k === 10 ? 'one place' : 'two places'} to the left.`, why: `${a} × ${k} = ${th(c)}.` }; },
  mp4b() { const a = R(2, 9), b = R(2, 9), k = pick([[10, 1], [10, 10], [100, 1]]); const A = a * k[0], B = b * k[1], c = A * B;
    return { q: `You know ${a} × ${b} = ${a * b}. What is ${A} × ${B}?`, o: four(c, [c * 10, c / 10, a * b + k[0], c * 100]), hint: `Start with ${a} × ${b}, then count the zeros.`, why: `${a} × ${b} = ${a * b}, and the extra zeros make it ${th(c)}.` }; },
  mi5a() { const op = pick(['+', '−', '×', '÷']); let q, c, w;
    if (op === '+') { const a = R(12, 80), b = R(15, 99); c = a; q = `? + ${b} = ${a + b}`; w = `${a + b} − ${b} = ${a}`; }
    else if (op === '−') { const a = R(30, 120), b = R(5, 29); c = a; q = `? − ${b} = ${a - b}`; w = `${a - b} + ${b} = ${a}`; }
    else if (op === '×') { const a = R(3, 12), b = R(3, 12); c = a; q = `? × ${b} = ${a * b}`; w = `${a * b} ÷ ${b} = ${a}`; }
    else { const a = R(3, 12), b = R(2, 9); c = a * b; q = `? ÷ ${b} = ${a}`; w = `${a} × ${b} = ${a * b}`; }
    return { q: `What is the missing number? ${q}`, o: four(c, [c + 1, c - 1, c + 10, c * 2]), hint: 'Use the opposite operation.', why: `Undo it: ${w}.` }; },
  mi5b() { const b = R(3, 9), c = R(4, 15), extra = R(2, 30), tot = b * c + extra;
    return { q: `Ava has some bags with ${b} ice samples in each, plus ${extra} loose samples. She has ${tot} samples altogether. How many bags?`, o: four(c, [c + 1, c - 1, Math.round(tot / b), tot - extra]), hint: `Take away the loose ones first, then divide by ${b}.`, why: `${tot} − ${extra} = ${b * c}, and ${b * c} ÷ ${b} = ${c} bags.` }; },
  oo6a() { const a = R(2, 20), b = R(2, 9), c = R(2, 9), add = Math.random() < 0.5; const ans = add ? a + b * c : a * b - c;
    if (!add && ans < 0) return GENS.oo6a();
    const q = add ? `${a} + ${b} × ${c}` : `${a} × ${b} − ${c}`; const wrongLR = add ? (a + b) * c : a * (b - c);
    return { q: `What is ${q}?`, o: four(ans, [wrongLR, ans + 1, ans - 1, add ? a + b + c : a + b - c]), hint: 'Multiply before you add or subtract.', why: add ? `${b} × ${c} = ${b * c} first, then ${a} + ${b * c} = ${ans}.` : `${a} × ${b} = ${a * b} first, then ${a * b} − ${c} = ${ans}.` }; },
  oo6b() { const a = R(2, 12), b = R(2, 12), c = R(2, 6); const ans = (a + b) * c;
    return { q: `What is (${a} + ${b}) × ${c}?`, o: four(ans, [a + b * c, a * c + b, ans + c, (a + b) + c]), hint: 'Brackets first.', why: `(${a} + ${b}) = ${a + b}, then ${a + b} × ${c} = ${ans}.` }; },
  eq7a() { const x = R(2, 15), a = R(2, 9), b = R(1, 20), r = a * x + b;
    return { q: `Solve: ${a}x + ${b} = ${r}`, o: four(x, [(r + b) / a, r - b, x + 1, (r / a) | 0], v => 'x = ' + th(v)), hint: `Subtract ${b} from both sides, then divide by ${a}.`, why: `${a}x = ${r} − ${b} = ${r - b}, so x = ${r - b} ÷ ${a} = ${x}.` }; },
  eq7b() { const x = R(3, 20), a = R(2, 8), b = R(1, Math.min(a * x - 1, 30)), r = a * x - b;
    return { q: `Solve: ${a}x − ${b} = ${r}`, o: four(x, [(r - b) / a, r + b, x - 1, x + 2], v => 'x = ' + th(v)), hint: `Add ${b} to both sides, then divide by ${a}.`, why: `${a}x = ${r} + ${b} = ${r + b}, so x = ${r + b} ÷ ${a} = ${x}.` }; },

  /* Crack Canyon Drive */
  fl3a() { const d = pick([2, 3, 4, 5, 6, 8, 10]), n = R(1, d - 1);
    return { q: `A number line from 0 to 1 is cut into ${d} equal parts. A rover stops after ${n} jump${n > 1 ? 's' : ''} from 0. What fraction has it reached?`, o: fourS(fs(n, d), [fs(d, n), fs(n, d + 1), fs(n + 1, d), fs(n, d + 2), fs(n + 2, d + 2)]), hint: 'Bottom number = parts in the whole. Top = jumps.', why: `Each jump is 1/${d}. ${n} jump${n > 1 ? 's' : ''} = ${fs(n, d)}.` }; },
  fl3b() { const d = pick([3, 4, 5, 6, 8]), n = R(1, d - 1), NM = { 3: 'thirds', 4: 'quarters', 5: 'fifths', 6: 'sixths', 8: 'eighths' };
    return { q: `A path from 0 to 1 is cut into ${NM[d]}. Which fraction is ${n === 1 ? 'one jump' : n + ' jumps'} along?`, o: fourS(fs(n, d), [fs(d, n), ...shuffle([...Array(d - 1).keys()].map(k => fs(k + 1, d))), fs(n, d + 1)]), hint: 'Count the jumps for the top number.', why: `${n} jump${n > 1 ? 's' : ''} of 1/${d} = ${fs(n, d)}.` }; },
  mx4a() { const d = pick([2, 3, 4, 5, 6, 8]), w = R(1, 4), r = R(1, d - 1), n = w * d + r;
    return { q: `Write ${fs(n, d)} as a mixed number.`, o: fourS(mixed(n, d), [`${w + 1} ${fs(r, d)}`, `${r} ${fs(w, d)}`, `${w} ${fs(r, n)}`, `${w} ${fs(r + 1, d + 1)}`, `${w - 1 || w + 2} ${fs(r, d)}`]), hint: `How many lots of ${d} fit into ${n}? The remainder is the top of the fraction.`, why: `${n} ÷ ${d} = ${w} remainder ${r}, so ${fs(n, d)} = ${mixed(n, d)}.` }; },
  mx4b() { const d = pick([2, 3, 4, 5, 6, 8]), w = R(1, 4), r = R(1, d - 1), n = w * d + r;
    return { q: `Write ${w} ${fs(r, d)} as an improper fraction.`, o: four(n, [w + r, w * r + d, n + d, n - 1, w * d], v => fs(v, d)), hint: `Each whole is ${d}/${d}. Multiply, then add the ${r}.`, why: `${w} × ${d} = ${w * d}, plus ${r} = ${n}. So ${w} ${fs(r, d)} = ${fs(n, d)}.` }; },
  af5a() { const d = R(5, 12), a = R(1, d - 2), b = R(1, d - 1 - a); const sub = Math.random() < 0.4;
    if (sub) { const A = a + b; return { q: `${fs(A, d)} − ${fs(b, d)} = ?`, o: fourS(fs(a, d), [fs(a, d * 2), fs(A + b, d), fs(a + 1, d), fs(a, d - b > 1 ? d - b : d + 1)]), hint: 'Same denominator: just subtract the tops.', why: `${A} − ${b} = ${a}, so the answer is ${fs(a, d)}.` }; }
    return { q: `${fs(a, d)} + ${fs(b, d)} = ?`, o: fourS(fs(a + b, d), [fs(a + b, d * 2), fs(a + b + 1, d), fs(a * b, d), fs(a + b - 1, d), fs(a + b, d + 1)]), hint: 'Same denominator: add the tops, keep the bottom.', why: `${a} + ${b} = ${a + b}, so the answer is ${fs(a + b, d)}.` }; },
  af5b() { const d = pick([4, 5, 6, 8, 10]), a = R(1, d - 2), b = R(1, d - 1 - a), left = d - a - b;
    return { q: `A rover used ${fs(a, d)} of its battery in the morning and ${fs(b, d)} in the afternoon. What fraction is left?`, o: four(left, [a + b, left + 1, left - 1 || d - 1, d], v => fs(v, d)), hint: `The full battery is ${fs(d, d)}. Take away what was used.`, why: `Used ${fs(a + b, d)}. ${fs(d, d)} − ${fs(a + b, d)} = ${fs(left, d)}.` }; },
  ag6a() { const d1 = pick([2, 3, 4, 5]), m = pick([2, 3]), d2 = d1 * m, a = R(1, d1 - 1), b = R(1, d2 - 1); const top = a * m + b; const [sn, sd] = simp(top, d2);
    const ans = sd === d2 ? fs(top, d2) : `${fs(top, d2)} = ${fs(sn, sd)}`;
    return { q: `${fs(a, d1)} + ${fs(b, d2)} = ?`, o: fourS(ans, [fs(a + b, d1 + d2), fs(a + b, d2), fs(top + 1, d2), fs(top - 1, d2)]), hint: `Change ${fs(a, d1)} into ${d2}ths first.`, why: `${fs(a, d1)} = ${fs(a * m, d2)}. ${fs(a * m, d2)} + ${fs(b, d2)} = ${fs(top, d2)}${sd !== d2 ? ` = ${fs(sn, sd)}` : ''}.` }; },
  ag6b() { const d1 = pick([2, 3, 4, 5]), m = pick([2, 3, 4]), d2 = d1 * m, a = R(1, d1 - 1), b = R(1, a * m - 1); const top = a * m - b;
    return { q: `${fs(a, d1)} − ${fs(b, d2)} = ?`, o: four(top, [a - b > 0 ? a - b : top + 2, top + 1, a * m + b, top + m], v => fs(v, d2)), hint: `Change ${fs(a, d1)} into ${d2}ths first.`, why: `${fs(a, d1)} = ${fs(a * m, d2)}. ${fs(a * m, d2)} − ${fs(b, d2)} = ${fs(top, d2)}.` }; },
  fd7a() { const w = R(2, 9), d = R(2, 8), c = w * d;
    return { q: `${w} ÷ ${fs(1, d)} = ?`, o: four(c, [w + d, Math.round(w / d * 10) / 10 || c + 2, c + d, c - w]), hint: `How many ${fs(1, d)}s fit into ${w}?`, why: `Each whole holds ${d} pieces of ${fs(1, d)}, so ${w} wholes hold ${w} × ${d} = ${c}.` }; },
  fd7b() { const d = R(2, 6), n = R(1, d - 1); if (gcd(n, d) !== 1) return GENS.fd7b(); const k = R(1, 6), w = n * k; const c = k * d;
    return { q: `${w} ÷ ${fs(n, d)} = ?`, o: four(c, [w * n / d, w * n, k, c + n]), hint: `Flip the fraction and multiply: × ${fs(d, n)}.`, why: `${w} ÷ ${fs(n, d)} = ${w} × ${fs(d, n)} = ${w * d}/${n} = ${c}.` }; },

  /* Jet Sled Run */
  ca3a() { const [m, d] = pick(MONTHS);
    return { q: `How many days are there in ${m}${m === 'February' ? ' (not a leap year)' : ''}?`, o: four(d, [28, 29, 30, 31, 32]), hint: '"30 days has September, April, June and November…"', why: `${m} has ${d} days.` }; },
  ca3b() { const w = R(2, 9), ex = R(0, 6), c = w * 7 + ex;
    return { q: ex ? `How many days are in ${w} weeks and ${ex} day${ex > 1 ? 's' : ''}?` : `How many days are in ${w} weeks?`, o: four(c, [w * 7 + ex + 7, w + ex, w * 10 + ex, c - 1]), hint: 'Each week has 7 days.', why: `${w} × 7 = ${w * 7}${ex ? `, plus ${ex} = ${c}` : ''} days.` }; },
  tc4a() { const t = pick([['hours', 'minutes', 60], ['minutes', 'seconds', 60], ['days', 'hours', 24]]), n = R(2, 9), c = n * t[2];
    return { q: `How many ${t[1]} are in ${n} ${t[0]}?`, o: four(c, [n * 100, n * (t[2] === 60 ? 24 : 60), c + t[2], n + t[2]]), hint: `1 ${t[0].slice(0, -1)} = ${t[2]} ${t[1]}.`, why: `${n} × ${t[2]} = ${c} ${t[1]}.` }; },
  tc4b() { const h = R(1, 3), m = pick([10, 15, 20, 30, 40, 45]), c = h * 60 + m;
    return { q: `A jet sled run takes ${c} minutes. How long is that in hours and minutes?`, o: fourS(`${h} h ${m} min`, [`${h + 1} h ${m} min`, `${Math.floor(c / 100)} h ${c % 100} min`, `${h} h ${m + 20} min`, `${h - 1 || h + 2} h ${m} min`]), hint: '60 minutes = 1 hour. Take away 60s.', why: `${c} = ${h * 60} + ${m}, so ${h} h ${m} min.` }; },
  ms5a() { const a = R(3, 9), b = R(12, 49); if (b % 10 === 0) return GENS.ms5a(); const t = Math.floor(b / 10) * 10, o = b % 10, c = a * b;
    return { q: `Use splitting: ${a} × ${b} = ?`, o: four(c, [a * t + o, a * t, c + a, c - 10]), hint: `${a} × ${t} + ${a} × ${o}.`, why: `${a} × ${t} = ${a * t} and ${a} × ${o} = ${a * o}. ${a * t} + ${a * o} = ${c}.` }; },
  ms5b() { const pair = pick([[16, 25], [12, 25], [24, 25], [18, 50], [14, 50], [32, 5], [44, 25], [28, 25], [36, 5]]); const [a, b] = Math.random() < 0.5 ? pair : [pair[1], pair[0]], c = a * b;
    return { q: `Use doubling and halving: ${a} × ${b} = ?`, o: four(c, [c / 2, c * 2, c + 100, a + b]), hint: 'Halve one number, double the other, and repeat until it is easy.', why: `${a} × ${b} = ${c}.` }; },
  sc6a() { const s = pick([2, 5, 10, 20, 25, 50]), d = R(2, 12), c = s * d;
    return { q: `A map of Europa's ice cracks has a scale of 1 cm = ${s} km. Two cracks are ${d} cm apart on the map. How far apart are they really?`, o: four(c, [s + d, c / 10, c * 10, c + s], v => th(v) + ' km'), hint: 'Multiply the map distance by the scale.', why: `${d} × ${s} = ${c} km.` }; },
  sc6b() { const s = pick([2, 5, 10, 20, 50]), d = R(2, 12), real = s * d;
    return { q: `A plan has a scale of 1 cm = ${s} m. A path is really ${real} m long. How long is it on the plan?`, o: four(d, [real * s, real - s, d * 10, d + 1], v => th(v) + ' cm'), hint: 'Divide the real distance by the scale.', why: `${real} ÷ ${s} = ${d} cm.` }; },
  pf7a() { const n = pick([12, 18, 20, 24, 28, 30, 36, 40, 42, 45, 48, 50, 54, 56, 60, 63, 72, 75, 80, 84, 90, 96, 100]); const f = primeFactors(n); const c = f.join(' × ');
    const w1 = f.length > 2 ? [...f.slice(0, -2), f[f.length - 2] * f[f.length - 1]].join(' × ') : `1 × ${n}`; const w2 = [...f.slice(0, -1), f[f.length - 1] + 2].join(' × ');
    return { q: `Which shows ${n} as a product of prime factors?`, o: fourS(c, [w1, w2, `${n / 2} × 2`, [3, ...f.slice(1)].join(' × '), `2 × ${n / 2}`, `1 × ${n}`]), hint: 'Every number in the answer must be prime, and they must multiply to make it.', why: `${c} = ${n}, and every factor is prime.` }; },
  pf7b() { const a = R(1, 4), b = R(0, 2), cc = R(0, 1); const n = 2 ** a * 3 ** b * 5 ** cc; if (n < 12) return GENS.pf7b(); const part = (p, e) => (e === 0 ? null : e === 1 ? `${p}` : `${p}${['', '', '²', '³', '⁴', '⁵'][e]}`); const idx = [part(2, a), part(3, b), part(5, cc)].filter(Boolean).join(' × ');
    const wrong = [[part(2, a + 1), part(3, b), part(5, cc)], [part(2, Math.max(1, a - 1)), part(3, b + 1), part(5, cc)], [part(2, a), part(3, b), part(5, cc + 1)], [part(2, a), part(3, b + 1), part(5, cc)]].map(x => x.filter(Boolean).join(' × '));
    return { q: `Write ${n} in index form using prime factors.`, o: fourS(idx, wrong), hint: 'Make a factor tree, then count how many of each prime.', why: `${n} = ${primeFactors(n).join(' × ')} = ${idx}.` }; },

  /* Ice Ridge Climb */
  nt3a() { const a = R(21, 79), k = pick([9, 19, 29]), add = Math.random() < 0.6; if (!add && a - k < 1) return GENS.nt3a(); const c = add ? a + k : a - k;
    return { q: `${a} ${add ? '+' : '−'} ${k} = ?`, o: four(c, [add ? c + 1 : c - 1, add ? c - 1 : c + 1, add ? c + 2 : c - 2, add ? a + k + 10 : a - k - 10]), hint: add ? `Add ${k + 1}, then take away 1.` : `Take away ${k + 1}, then add 1 back.`, why: add ? `${a} + ${k + 1} = ${a + k + 1}, take away 1 = ${c}.` : `${a} − ${k + 1} = ${a - k - 1}, add 1 = ${c}.` }; },
  nt3b() { const a = R(15, 60), c = a + 9;
    return { q: `Mia had ${a} ice chips and found 9 more. Which quick way works it out?`, o: [`${a} + 10 − 1 = ${c}`, `${a} + 10 + 1 = ${c + 2}`, `${a} − 10 + 1 = ${a - 9}`, `${a} + 9 + 1 = ${c + 1}`], hint: 'Adding 9 = adding 10, then taking 1 away.', why: `${a} + 9 = ${a} + 10 − 1 = ${c}.` }; },
  re4a() { const a = R(110, 890), b = R(110, 890); const ra = Math.round(a / 100) * 100, rb = Math.round(b / 100) * 100, c = ra + rb;
    return { q: `Round to the nearest hundred to estimate ${a} + ${b}.`, o: four(c, [c + 100, c - 100, Math.floor(a / 100) * 100 + Math.floor(b / 100) * 100 === c ? c + 200 : Math.floor(a / 100) * 100 + Math.floor(b / 100) * 100, c + 1000]), hint: 'Round each number first.', why: `${a} ≈ ${ra} and ${b} ≈ ${rb}. ${th(ra)} + ${th(rb)} = ${th(c)}.` }; },
  re4b() { const a = R(410, 980), b = R(110, a - 100); const ra = Math.round(a / 100) * 100, rb = Math.round(b / 100) * 100, c = ra - rb;
    if (c <= 0) return GENS.re4b();
    return { q: `Round to the nearest hundred to estimate ${a} − ${b}.`, o: four(c, [c + 100, c - 100, ra + rb, c + 200]), hint: 'Round each number first.', why: `${a} ≈ ${ra} and ${b} ≈ ${rb}. ${th(ra)} − ${th(rb)} = ${th(c)}.` }; },
  bd5a() { const d = R(3, 9), c = R(13, 99), n = d * c;
    return { q: `${n} ÷ ${d} = ?`, o: four(c, [c + 1, c - 1, c + 10, Math.round(n / (d + 1))]), hint: `Split ${n} into parts that ${d} divides easily.`, why: `${c} × ${d} = ${n}, so ${n} ÷ ${d} = ${c}.` }; },
  bd5b() { const d = R(3, 8), c = R(12, 60), n = d * c;
    return { q: `${n} ice samples are shared equally into ${d} freezer boxes. How many go in each box?`, o: four(c, [c + 2, c - 2, n - d, c * 2]), hint: `Work out ${n} ÷ ${d}.`, why: `${n} ÷ ${d} = ${c}.` }; },
  ng6a() { const s = R(-15, 5), ch = R(3, 18), up = Math.random() < 0.5; const e = up ? s + ch : s - ch;
    return { q: `The temperature at a polar station is ${neg(s)} °C. It ${up ? 'rises' : 'falls'} by ${ch} degrees. What is it now?`, o: four(e, [up ? s - ch : s + ch, -e, e + 1, e - 1], v => neg(v) + ' °C', true), hint: up ? 'Rising means move up the number line.' : 'Falling means move down the number line.', why: `${neg(s)} ${up ? '+' : '−'} ${ch} = ${neg(e)} °C.` }; },
  ng6b() { const a = R(-20, -1), b = R(1, 15);
    return { q: `How many degrees warmer is ${b} °C than ${neg(a)} °C?`, o: four(b - a, [b + a, Math.abs(b + a) + 1, b - a + 2, b - a - 1], v => v + ' degrees'), hint: 'Count up to 0, then on to the warmer temperature.', why: `From ${neg(a)} up to 0 is ${-a}, then 0 to ${b} is ${b}. ${-a} + ${b} = ${b - a} degrees.` }; },
  mo7a() { const m = R(2, 9); const data = [m, m, m]; while (data.length < 7) { const x = R(1, 12); if (x !== m && data.filter(y => y === x).length < 2) data.push(x); } const d = shuffle(data);
    return { q: `Ice cores per day: ${d.join(', ')}. What is the mode?`, o: four(m, [Math.max(...d), Math.min(...d), Math.max(...d) - Math.min(...d), m + 1]), hint: 'The mode is the most common value.', why: `${m} appears 3 times, more than any other value.` }; },
  mo7b() { const d = Array.from({ length: R(5, 8) }, () => R(-12, 30)); const mx = Math.max(...d), mn = Math.min(...d), c = mx - mn; if (c === 0) return GENS.mo7b();
    return { q: `Temperatures (°C): ${d.map(neg).join(', ')}. What is the range?`, o: four(c, [mx + mn, mx, Math.abs(mn) + 1, c + 2], v => v + ' degrees'), hint: 'Range = largest − smallest. Take care with negatives.', why: `${neg(mx)} − ${mn < 0 ? '(' + neg(mn) + ')' : mn} = ${c} degrees.` }; },
});
