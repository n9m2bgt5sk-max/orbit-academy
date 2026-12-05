// Maths lessons and question generators for the Reef Dive zone.
// Every maths answer is calculated by code, never typed by hand, so the answer key is always right.
import { numberLine, fractionBars, big, table } from './vis.js';

const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const pick = a => a[Math.floor(Math.random() * a.length)];
const MINUS = '−';
const sgn = n => (n < 0 ? MINUS + Math.abs(n) : String(n));
const money = c => '$' + (c / 100).toFixed(2);
function opts(correct, cands, fmt = String, eq = (x, y) => x === y) {
  const out = [];
  for (const c of cands) { if (out.length >= 3) break; if (c == null || (typeof c === 'number' && c < 0 && correct >= 0) || eq(c, correct) || out.some(o => eq(o, c))) continue; out.push(c); }
  let k = 2; while (out.length < 3) { const c = correct + (k % 2 ? k : -k); k++; if (!eq(c, correct) && !out.some(o => eq(o, c)) && (typeof c !== 'number' || c >= 0 || correct < 0)) out.push(c); }
  return [fmt(correct), ...out.map(fmt)];
}

export const MATHS_LESSONS = {
  'm3-jump': { subj: 'maths', year: 3, title: 'Jump to the next ten', ac: 'AC v9 Year 3 Mathematics: Number (mental addition and subtraction strategies)',
    steps: [
      { t: 'Adding is easier when you land on a <b>friendly ten</b> first, like 30, 40 or 50.', vis: big('🐢 28 + 6') },
      { t: 'Start at <b>28</b>. How far to the next ten? 28 + <b>2</b> = 30.', vis: numberLine(28, [{ by: 2, text: '+2' }]) },
      { t: 'We had 6 to add and used 2, so <b>4</b> are left. 30 + 4 = <b>34</b>.', vis: numberLine(28, [{ by: 2, text: '+2' }, { by: 4, text: '+4' }]) },
      { t: 'Taking away works the same way, jumping <b>back</b>. 52 − 18: jump back 10 to 42, then back 8 to <b>34</b>. You can split the 8 into 2 and 6 to land on 40 first.', vis: numberLine(52, [{ by: -10, text: '−10' }, { by: -2, text: '−2' }, { by: -6, text: '−6' }]) },
    ], gens: ['add3', 'sub3'] },
  'm4-split': { subj: 'maths', year: 4, title: 'Split numbers to add and subtract', ac: 'AC v9 Year 4 Mathematics: Number (partitioning to add and subtract)',
    steps: [
      { t: 'Big numbers are easier in pieces. <b>Split</b> each number into hundreds, tens and ones.', vis: table([['', 'Hundreds', 'Tens', 'Ones'], ['246', '200', '40', '6'], ['137', '100', '30', '7']]) },
      { t: 'Add each piece: 200 + 100 = <b>300</b>, 40 + 30 = <b>70</b>, 6 + 7 = <b>13</b>.', vis: big('300 + 70 + 13') },
      { t: 'Now put the pieces back together: 300 + 70 + 13 = <b>383</b>.', vis: big('246 + 137 = 383') },
      { t: 'To subtract, jump back one piece at a time. 563 − 228: back 200 to 363, back 20 to 343, back 8 to <b>335</b>.', vis: numberLine(563, [{ by: -200, text: '−200' }, { by: -20, text: '−20' }, { by: -8, text: '−8' }]) },
    ], gens: ['add4', 'sub4'] },
  'm5-money': { subj: 'maths', year: 5, title: 'Adding and subtracting money', ac: 'AC v9 Year 5 Mathematics: Number (money and decimals, mental and written strategies)',
    steps: [
      { t: 'Money has <b>dollars</b> and <b>cents</b>. 100 cents make 1 dollar. $4.75 means 4 dollars and 75 cents.', vis: big('💵 $4.75', '4 dollars + 75 cents') },
      { t: 'To add $4.75 + $2.50, add the dollars: 4 + 2 = <b>$6</b>. Add the cents: 75c + 50c = 125c, which is <b>$1.25</b>.', vis: table([['', 'Dollars', 'Cents'], ['$4.75', '4', '75'], ['$2.50', '2', '50'], ['Total', '6', '125 = $1.25']]) },
      { t: 'So the total is $6 + $1.25 = <b>$7.25</b>.', vis: big('$7.25') },
      { t: 'To work out <b>change</b>, count up from the price. $20 − $13.40: up 60c to $14, then up $6 to $20. Change is <b>$6.60</b>.', vis: numberLine(13.4, [{ by: 0.6, text: '+60c' }, { by: 6, text: '+$6' }]) },
    ], gens: ['add5', 'change5'] },
  'm6-fractions': { subj: 'maths', year: 6, title: 'Adding fractions with related denominators', ac: 'AC v9 Year 6 Mathematics: Number (add and subtract fractions with related denominators)',
    steps: [
      { t: 'The <b>denominator</b> (bottom number) tells you how many equal parts. You can only add fractions when the parts are the <b>same size</b>.', vis: fractionBars([{ n: 1, d: 4, label: '1/4' }, { n: 3, d: 8, colour: '#ff5a36', label: '3/8' }]) },
      { t: '4 and 8 are <b>related</b>: 4 × 2 = 8. So turn quarters into eighths. Multiply top and bottom by 2: 1/4 = <b>2/8</b>.', vis: fractionBars([{ n: 1, d: 4, label: '1/4' }, { n: 2, d: 8, label: '2/8' }]) },
      { t: 'Now the parts match: 2/8 + 3/8 = <b>5/8</b>. Add the tops. The bottom stays the same.', vis: fractionBars([{ n: 5, d: 8, colour: '#18a35d', label: '5/8' }]) },
      { t: 'Subtracting works the same way. 5/6 − 1/3: change 1/3 into 2/6, then 5/6 − 2/6 = <b>3/6</b> (which is the same as 1/2).', vis: fractionBars([{ n: 5, d: 6, label: '5/6' }, { n: 2, d: 6, colour: '#ff5a36', label: '− 2/6' }, { n: 3, d: 6, colour: '#18a35d', label: '= 3/6' }]) },
    ], gens: ['add6', 'sub6'] },
  'm7-integers': { subj: 'maths', year: 7, title: 'Adding and subtracting integers', ac: 'AC v9 Year 7 Mathematics: Number (operations with integers)',
    steps: [
      { t: '<b>Integers</b> are whole numbers that can be positive, negative or zero. Sea level is 0. A diver 12 m down is at <b>−12 m</b>.', vis: numberLine(-12, [{ by: 12, text: 'up 12' }]) },
      { t: 'Adding a positive number moves <b>up</b> the number line. −12 + 5 = <b>−7</b>. The diver rose 5 m and is now 7 m down.', vis: numberLine(-12, [{ by: 5, text: '+5' }]) },
      { t: 'Subtracting moves <b>down</b>. 3 − 8 = <b>−5</b>. Go down 3 to reach 0, then 5 more.', vis: numberLine(3, [{ by: -3, text: '−3' }, { by: -5, text: '−5' }]) },
      { t: 'Subtracting a negative is the same as adding: 6 − (−4) = 6 + 4 = <b>10</b>. That\'s how you find the gap between a warm and a freezing temperature.', vis: big('6 − (−4) = 10') },
    ], gens: ['int7a', 'int7b', 'int7c'] },
};

export const GENS = {
  add3() { let a, b; do { a = R(14, 78); b = R(4, 9); } while (a % 10 + b <= 10 || a % 10 === 0);
    const up = Math.ceil(a / 10) * 10, need = up - a, rest = b - need, ans = a + b; const thing = pick([['turtle swims', 'metres'], ['crab walks', 'centimetres'], ['boat travels', 'kilometres']]);
    return { lesson: 'm3-jump', q: `A ${thing[0]} ${a} ${thing[1]}, then ${b} ${thing[1]} more. How far is that altogether?`, o: opts(ans, [ans - 10, ans + 10, ans - 1, ans + 1]),
      hint: `Jump to the next ten first. How many does it take to get from ${a} to ${up}?`, why: `${a} + ${need} = ${up}. That leaves ${b} − ${need} = ${rest} to add. ${up} + ${rest} = ${ans}.` }; },
  sub3() { let a, b; do { a = R(31, 95); b = R(12, 29); } while (a % 10 >= b % 10 || a - b < 5);
    const t = Math.floor(b / 10) * 10, o = b % 10, ans = a - b, wrong = (Math.floor(a / 10) - Math.floor(b / 10)) * 10 + Math.abs(a % 10 - b % 10);
    return { lesson: 'm3-jump', q: `There are ${a} fish around the coral. ${b} swim away. How many are left?`, o: opts(ans, [wrong, ans + 10, ans - 10, ans + 1]),
      hint: `Jump back the tens first (${t}), then the ones (${o}).`, why: `${a} − ${t} = ${a - t}. Then ${a - t} − ${o} = ${ans}.` }; },
  add4() { const a = R(120, 580), b = R(110, 390), ans = a + b; const [ah, at, ao] = [Math.floor(a / 100) * 100, Math.floor(a % 100 / 10) * 10, a % 10], [bh, bt, bo] = [Math.floor(b / 100) * 100, Math.floor(b % 100 / 10) * 10, b % 10];
    const wrong = (ah + bh) + ((at + bt) % 100) + ((ao + bo) % 10);
    return { lesson: 'm4-split', q: `A diver counts ${a} fish in the morning and ${b} fish in the afternoon. How many fish is that altogether?`, o: opts(ans, [wrong, ans + 100, ans - 10, ans + 10]),
      hint: `Split both numbers into hundreds, tens and ones, then add each part.`, why: `Hundreds: ${ah} + ${bh} = ${ah + bh}. Tens: ${at} + ${bt} = ${at + bt}. Ones: ${ao} + ${bo} = ${ao + bo}. Together: ${ah + bh} + ${at + bt} + ${ao + bo} = ${ans}.` }; },
  sub4() { const a = R(400, 950), b = R(120, 380), ans = a - b; const parts = [Math.floor(b / 100) * 100, Math.floor(b % 100 / 10) * 10, b % 10].filter(x => x > 0);
    let cur = a; const steps = parts.map(x => { const t = `${cur} − ${x} = ${cur - x}.`; cur -= x; return t; });
    return { lesson: 'm4-split', q: `The reef aquarium has ${a} fish. ${b} are moved to a new tank. How many fish are still in the first tank?`, o: opts(ans, [ans + 10, ans - 10, ans + 100, ans - 100]),
      hint: `Split ${b} into ${parts.join(', ')}. Jump back one part at a time.`, why: steps.join(' ') }; },
  add5() { const p = R(30, 179) * 5, q2 = R(20, 159) * 5, ans = p + q2; const item = pick([['snorkel', 'pair of flippers'], ['reef poster', 'turtle keyring'], ['bucket hat', 'drink bottle']]);
    const d = Math.floor(p / 100) + Math.floor(q2 / 100), c = p % 100 + q2 % 100;
    return { lesson: 'm5-money', q: `A ${item[0]} costs ${money(p)} and a ${item[1]} costs ${money(q2)}. What is the total cost?`, o: opts(ans, [ans - 100, ans + 100, ans - 10, ans + 10], money),
      hint: `Add the dollars, then add the cents. Remember 100 cents make $1.`, why: `Dollars: ${Math.floor(p / 100)} + ${Math.floor(q2 / 100)} = $${d}. Cents: ${p % 100}c + ${q2 % 100}c = ${c}c${c >= 100 ? ` = ${money(c)}` : ''}. Total: ${money(ans)}.` }; },
  change5() { const paid = pick([1000, 2000, 5000]); const price = R(Math.floor(paid / 500), paid / 5 - 1) * 5; if (price % 100 === 0) return GENS.change5(); const ans = paid - price;
    const nextD = Math.ceil(price / 100) * 100;
    return { lesson: 'm5-money', q: `You pay for a reef tour book costing ${money(price)} with a ${money(paid).replace('.00', '')} note. How much change do you get?`, o: opts(ans, [ans + 100, ans - 100, ans + 10, ans - 10], money),
      hint: `Count up from ${money(price)} to the next whole dollar, then up to ${money(paid)}.`, why: `${money(price)} up to ${money(nextD)} is ${nextD - price}c. ${money(nextD)} up to ${money(paid)} is ${money(paid - nextD)}. Change: ${nextD - price}c + ${money(paid - nextD)} = ${money(ans)}.` }; },
  add6() { return frac(true); }, sub6() { return frac(false); },
  int7a() { const d = R(8, 30), u = R(3, d - 1), ans = -d + u;
    return { lesson: 'm7-integers', q: `A diver is at ${MINUS}${d} m (${d} metres below sea level). The diver swims up ${u} m. What is the diver's new depth?`, o: opts(ans, [-d - u, d - u, ans - 1, ans + 1], n => sgn(n) + ' m'),
      hint: `Start at ${MINUS}${d} on a number line. Swimming up means adding.`, why: `${MINUS}${d} + ${u} = ${sgn(ans)}. The diver is now ${-ans} m below sea level.` }; },
  int7b() { const a = R(2, 15), b = R(3, 22), ans = a + b;
    return { lesson: 'm7-integers', q: `The water in a rock pool is ${a} °C. A freezer is ${MINUS}${b} °C. How many degrees warmer is the rock pool?`, o: opts(ans, [Math.abs(a - b), ans + 1, ans - 1, ans + 10], n => n + ' °C'),
      hint: `Find the gap: ${a} − (${MINUS}${b}). Subtracting a negative is the same as adding.`, why: `${a} − (${MINUS}${b}) = ${a} + ${b} = ${ans}. From ${MINUS}${b} up to 0 is ${b}, then up to ${a} is ${a} more.` }; },
  int7c() { const t = pick(['negadd', 'subneg', 'smallbig']); let a, b, ans, expr, why, cands;
    if (t === 'negadd') { a = R(3, 15); b = R(2, 14); ans = -a - b; expr = `${MINUS}${a} + (${MINUS}${b})`; why = `Adding a negative moves down. Start at ${MINUS}${a} and go down ${b}: ${sgn(ans)}.`; cands = [a + b, -a + b, ans - 1, ans + 1]; }
    else if (t === 'subneg') { a = R(-12, 12); b = R(2, 12); ans = a + b; expr = `${sgn(a)} − (${MINUS}${b})`; why = `Subtracting a negative is the same as adding: ${sgn(a)} + ${b} = ${sgn(ans)}.`; cands = [a - b, -ans, ans + 1, ans - 1]; }
    else { a = R(2, 12); b = R(a + 2, a + 15); ans = a - b; expr = `${a} − ${b}`; why = `Go down ${a} to reach 0, then ${b - a} more: ${sgn(ans)}.`; cands = [b - a, ans - 1, ans + 1, -a - b]; }
    return { lesson: 'm7-integers', q: `What is ${expr}?`, o: opts(ans, cands, sgn), hint: `Use a number line. Adding a positive moves up. Adding a negative or subtracting a positive moves down.`, why: `${expr} = ${sgn(ans)}. ${why}` }; },
};
GENS.int7a.label = GENS.int7b.label = GENS.int7c.label = 'int';

function gcd(a, b) { return b ? gcd(b, a % b) : a; }
function frac(add) {
  const pairs = [[2, 4], [2, 6], [2, 8], [3, 6], [3, 9], [4, 8], [5, 10], [2, 10], [4, 12], [3, 12]];
  let d1, d2, n1, n2, k, top;
  for (;;) { [d1, d2] = pick(pairs); k = d2 / d1; n1 = R(1, d1 - 1); n2 = R(1, d2 - 1); top = add ? n1 * k + n2 : n1 * k - n2; if (top > 0 && top < d2) break; }
  // value of answer = top/d2; compare candidates by value
  const ansV = top / d2; const f = (n, d) => ({ n, d });
  const cands = [f(n1 + n2, d1 + d2), f(add ? n1 + n2 : Math.abs(n1 - n2), d2), f(top + 1, d2), f(top - 1, d2), f(top, d1 + d2)].filter(c => c.n > 0 && c.d > 0);
  for (let m = 2; m < 8; m++) { cands.push(f(top + m, d2)); if (top - m > 0) cands.push(f(top - m, d2)); }
  const out = []; for (const c of cands) { if (out.length >= 3) break; const v = c.n / c.d; if (Math.abs(v - ansV) < 1e-9 || out.some(o => Math.abs(o.n / o.d - v) < 1e-9)) continue; out.push(c); }
  const g = gcd(top, d2); const simp = g > 1 ? ` That is the same as ${top / g}/${d2 / g}.` : '';
  const story = add ? `A diver fills ${n1}/${d1} of a basket with shells, then another ${n2}/${d2}. What fraction of the basket is full now?` : `A tank is ${n1}/${d1} full of sea water. ${n2}/${d2} of the tank is poured out. What fraction is left?`;
  return { lesson: 'm6-fractions', q: story, o: [`${top}/${d2}`, ...out.map(c => `${c.n}/${c.d}`)],
    hint: `Make the parts the same size. ${d1} × ${k} = ${d2}, so change ${n1}/${d1} into ${d2}ths.`, why: `${n1}/${d1} = ${n1 * k}/${d2}. ${n1 * k}/${d2} ${add ? '+' : '−'} ${n2}/${d2} = ${top}/${d2}.${simp}` };
}
export function genFor(lessonId, k = null) { const L = MATHS_LESSONS[lessonId]; const g = GENS[k == null ? pick(L.gens) : L.gens[k % L.gens.length]](); return { subj: 'maths', gen: true, year: L.year, ...g, lesson: lessonId }; }
