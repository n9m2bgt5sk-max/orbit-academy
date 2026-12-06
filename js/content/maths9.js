// Uranus maths (Miranda Base): Verona Cliff Climb (angles), Crystal Field (multiplying and dividing),
// Ice Rover Loop (money and percentages) and Uranus View Jet Run (time and data). Years 3 to 7.
// Every answer is calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { big, table, chain } from './vis.js';
import { R, pick, shuffle, th, four, fourW, money } from './mtools.js';

const fourS = (c, cands) => { const out = [c]; for (const x of cands) if (x && !out.includes(x) && out.length < 4) out.push(x); return out; };
const $ = c => money(c);   // cents -> "$12.50"
const hm = m => { const h = Math.floor(m / 60) % 24, mm = m % 60; const h12 = h % 12 || 12; return `${h12}:${String(mm).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`; };
const ANG = [['acute', 'less than 90°'], ['right', 'exactly 90°'], ['obtuse', 'between 90° and 180°'], ['straight', 'exactly 180°'], ['reflex', 'between 180° and 360°']];
const angType = a => a < 90 ? 'acute' : a === 90 ? 'right' : a < 180 ? 'obtuse' : a === 180 ? 'straight' : 'reflex';

Object.assign(MATHS_LESSONS, {
  /* ---------- Verona Cliff Climb: angles ---------- */
  'm3-anglecompare': { subj: 'maths', year: 3, title: 'Comparing angles', ac: 'AC v9 Year 3 Mathematics: Space (identify angles as measures of turn and compare them)', zone: 'verona',
    steps: [
      { t: 'An <b>angle</b> is the amount of <b>turn</b> between two lines that meet at a point.', vis: big('∠ turn') },
      { t: 'A <b>right angle</b> is a quarter turn, like the corner of a book. Use it to compare: is an angle <b>smaller</b> or <b>bigger</b> than a right angle?', vis: big('📕 corner = right angle') },
      { t: 'Half a turn is 2 right angles. A full turn is 4 right angles.', vis: table([['Turn', 'Right angles'], ['quarter turn', '1'], ['half turn', '2'], ['three-quarter turn', '3'], ['full turn', '4']]) },
    ], gens: ['ac3a', 'ac3b'] },
  'm4-angletypes': { subj: 'maths', year: 4, title: 'Acute, right and obtuse angles', ac: 'AC v9 Year 4 Mathematics: Space (compare angles with right angles and classify them)', zone: 'verona',
    steps: [
      { t: 'Angles are measured in <b>degrees</b> (°). A right angle is <b>90°</b>.', vis: big('⦜ 90°') },
      { t: 'Smaller than a right angle is <b>acute</b>. Between a right angle and a straight line is <b>obtuse</b>.', vis: table([['Type', 'Size'], ...ANG.slice(0, 4)]) },
      { t: 'A straight line is 180°. An angle bigger than that is <b>reflex</b>.', vis: big('reflex > 180°') },
    ], gens: ['at4a', 'at4b'] },
  'm5-estangle': { subj: 'maths', year: 5, title: 'Estimating angles', ac: 'AC v9 Year 5 Mathematics: Space (estimate, measure and construct angles)', zone: 'verona',
    steps: [
      { t: 'Use <b>benchmark</b> angles to estimate: 45° (half a right angle), 90°, 180° and 360°.', vis: chain(['45°', '90°', '180°', '360°']) },
      { t: 'An angle a bit bigger than a right angle might be about <b>100°</b>. One a bit less than a straight line might be about <b>170°</b>.', vis: big('just over 90° ➜ about 100°') },
      { t: 'A protractor measures exactly. Line up the centre and zero line, then read the scale that starts at 0.', vis: big('📐 start from 0') },
    ], gens: ['ea5a', 'ea5b'] },
  'm6-straightangles': { subj: 'maths', year: 6, title: 'Angles on a line and around a point', ac: 'AC v9 Year 6 Mathematics: Space (angles on a straight line, at a point and vertically opposite)', zone: 'verona',
    steps: [
      { t: 'Angles on a <b>straight line</b> add up to <b>180°</b>.', vis: big('a + b = 180°') },
      { t: 'Angles <b>around a point</b> add up to <b>360°</b>.', vis: big('a + b + c = 360°') },
      { t: 'To find a missing angle, subtract the ones you know: 180° − 65° = <b>115°</b>.', vis: big('180 − 65 = 115°') },
    ], gens: ['sa6a', 'sa6b'] },
  'm7-vertopp': { subj: 'maths', year: 7, title: 'Vertically opposite and complementary angles', ac: 'AC v9 Year 7 Mathematics: Space (angle relationships, including vertically opposite angles)', zone: 'verona',
    steps: [
      { t: 'When two lines cross, the angles opposite each other are <b>vertically opposite</b>, and they are <b>equal</b>.', vis: big('✕ opposite angles are equal') },
      { t: '<b>Complementary</b> angles add to 90°. <b>Supplementary</b> angles add to 180°.', vis: table([['Pair', 'Adds to'], ['complementary', '90°'], ['supplementary', '180°']]) },
      { t: 'If two lines cross and one angle is 40°, the angle opposite is 40° and the ones next to it are 180° − 40° = <b>140°</b>.', vis: big('40°, 140°, 40°, 140°') },
    ], gens: ['vo7a', 'vo7b'] },

  /* ---------- Crystal Field: multiplying and dividing ---------- */
  'm3-arrays': { subj: 'maths', year: 3, title: 'Arrays', ac: 'AC v9 Year 3 Mathematics: Number (multiplication using arrays)', zone: 'crystals',
    steps: [
      { t: 'An <b>array</b> arranges things in equal <b>rows</b> and <b>columns</b>.', vis: big('💎💎💎💎<br>💎💎💎💎<br>💎💎💎💎') },
      { t: '3 rows of 4 crystals: 3 × 4 = <b>12</b>.', vis: big('3 × 4 = 12') },
      { t: 'Turn the array and it shows 4 × 3 = 12 too. The order doesn\'t change the answer.', vis: big('3 × 4 = 4 × 3') },
    ], gens: ['ar3a', 'ar3b'] },
  'm4-factfamilies': { subj: 'maths', year: 4, title: 'Multiplication and division fact families', ac: 'AC v9 Year 4 Mathematics: Number (relationship between multiplication and division)', zone: 'crystals',
    steps: [
      { t: 'Three numbers like 6, 7 and 42 make a <b>fact family</b>.', vis: table([['Facts'], ['6 × 7 = 42'], ['7 × 6 = 42'], ['42 ÷ 6 = 7'], ['42 ÷ 7 = 6']]) },
      { t: 'Division <b>undoes</b> multiplication. If you know 6 × 7 = 42, you know 42 ÷ 7 = 6.', vis: big('× ↔️ ÷') },
      { t: 'Use it to check your answers.', vis: big('✅') },
    ], gens: ['ff4a', 'ff4b'] },
  'm5-longmult': { subj: 'maths', year: 5, title: 'Multiplying two-digit numbers', ac: 'AC v9 Year 5 Mathematics: Number (multiply larger numbers using efficient strategies)', zone: 'crystals',
    steps: [
      { t: 'To work out 24 × 13, split 13 into 10 + 3.', vis: big('24 × 13 = 24 × 10 + 24 × 3') },
      { t: '24 × 10 = 240 and 24 × 3 = 72.', vis: table([['Part', 'Answer'], ['24 × 10', '240'], ['24 × 3', '72']]) },
      { t: 'Add the parts: 240 + 72 = <b>312</b>.', vis: big('240 + 72 = 312') },
    ], gens: ['lm5a', 'lm5b'] },
  'm6-divremain': { subj: 'maths', year: 6, title: 'What to do with remainders', ac: 'AC v9 Year 6 Mathematics: Number (solve division problems and interpret remainders)', zone: 'crystals',
    steps: [
      { t: 'In word problems, the remainder needs <b>thinking about</b>.', vis: big('50 ÷ 8 = 6 r 2') },
      { t: '50 crew need seats on buggies that hold 8. Six buggies seat 48, so you need <b>7</b> buggies (round up).', vis: big('round up ⬆️') },
      { t: '50 crystals packed 8 to a box: you can fill <b>6</b> boxes (round down), with 2 left over.', vis: big('round down ⬇️') },
    ], gens: ['dr6a', 'dr6b'] },
  'm7-cubes': { subj: 'maths', year: 7, title: 'Cube numbers and cube roots', ac: 'AC v9 Year 7 Mathematics: Number (index notation, squares and cubes)', zone: 'crystals',
    steps: [
      { t: 'A <b>cube number</b> is a number multiplied by itself three times: 4³ = 4 × 4 × 4 = <b>64</b>.', vis: big('4³ = 64') },
      { t: 'A crystal block 4 by 4 by 4 is made of 64 small cubes.', vis: big('🧊 4 × 4 × 4') },
      { t: 'The <b>cube root</b> undoes cubing: ∛64 = 4.', vis: big('∛64 = 4') },
    ], gens: ['cu7a', 'cu7b'] },

  /* ---------- Ice Rover Loop: money and percentages ---------- */
  'm3-addmoney': { subj: 'maths', year: 3, title: 'Adding prices', ac: 'AC v9 Year 3 Mathematics: Number (money: add and subtract amounts)', zone: 'icerover',
    steps: [
      { t: 'To add prices, add the <b>dollars</b>, then the <b>cents</b>. 100 cents make 1 dollar.', vis: big('$2.50 + $1.25 = $3.75') },
      { t: 'If the cents go over 100, swap 100 cents for 1 dollar: $1.60 + $1.70 = $3.30.', vis: big('60c + 70c = $1.30') },
      { t: 'Then work out the change by counting up.', vis: big('$3.30 ➜ $5: change $1.70') },
    ], gens: ['am3a', 'am3b'] },
  'm4-budget': { subj: 'maths', year: 4, title: 'Making a budget', ac: 'AC v9 Year 4 Mathematics: Number (money and simple financial plans)', zone: 'icerover',
    steps: [
      { t: 'A <b>budget</b> is a plan for spending money. Add up the costs and check they fit the money you have.', vis: big('💰 $20 budget') },
      { t: 'Snacks $6, drink $4, souvenir $8: total $18. That fits in $20, with $2 left.', vis: table([['Item', 'Cost'], ['snacks', '$6'], ['drink', '$4'], ['souvenir', '$8'], ['total', '$18']]) },
      { t: 'If the total is more than your budget, you need to choose what to leave out.', vis: big('over budget ➜ cut something') },
    ], gens: ['bu4a', 'bu4b'] },
  'm5-percentof': { subj: 'maths', year: 5, title: 'Easy percentages of amounts', ac: 'AC v9 Year 5 Mathematics: Number (percentages, including 10%, 25% and 50%)', zone: 'icerover',
    steps: [
      { t: '<b>Per cent</b> means "out of 100". 50% is a half, 25% is a quarter, 10% is a tenth.', vis: table([['Percent', 'Fraction', 'How to find it'], ['50%', '1/2', '÷ 2'], ['25%', '1/4', '÷ 4'], ['10%', '1/10', '÷ 10']]) },
      { t: '25% of $80 = $80 ÷ 4 = <b>$20</b>.', vis: big('$80 ÷ 4 = $20') },
      { t: 'Build others from 10%: 30% of 60 = 3 × (10% of 60) = 3 × 6 = <b>18</b>.', vis: big('30% = 3 × 10%') },
    ], gens: ['po5a', 'po5b'] },
  'm6-profit': { subj: 'maths', year: 6, title: 'Profit and loss', ac: 'AC v9 Year 6 Mathematics: Number (solve financial problems including profit)', zone: 'icerover',
    steps: [
      { t: '<b>Profit</b> = money made (income) − money spent (costs).', vis: big('profit = income − costs') },
      { t: 'A stall spends $35 on ingredients and sells drinks for $92. Profit = $92 − $35 = <b>$57</b>.', vis: big('$92 − $35 = $57') },
      { t: 'If costs are bigger than income, it is a <b>loss</b>.', vis: big('costs > income ➜ loss') },
    ], gens: ['pl6a', 'pl6b'] },
  'm7-percentinc': { subj: 'maths', year: 7, title: 'Percentage increase and decrease', ac: 'AC v9 Year 7 Mathematics: Number (percentage increase and decrease)', zone: 'icerover',
    steps: [
      { t: 'To <b>increase</b> by a percentage, find the percentage, then <b>add</b> it. $60 increased by 15%: 15% of 60 = 9, so $69.', vis: big('$60 + $9 = $69') },
      { t: 'To <b>decrease</b>, find it and <b>subtract</b> it. $80 decreased by 25%: 25% of 80 = 20, so $60.', vis: big('$80 − $20 = $60') },
      { t: 'Shortcut: increasing by 15% is the same as multiplying by 1.15.', vis: big('× 1.15') },
    ], gens: ['pi7a', 'pi7b'] },

  /* ---------- Uranus View Jet Run: time and data ---------- */
  'm3-quarter': { subj: 'maths', year: 3, title: 'Quarter past and quarter to', ac: 'AC v9 Year 3 Mathematics: Measurement (tell time to the minute, including quarter hours)', zone: 'skyview',
    steps: [
      { t: 'An hour has 60 minutes. A <b>quarter</b> of an hour is <b>15 minutes</b>.', vis: big('60 ÷ 4 = 15') },
      { t: '<b>Quarter past</b> 3 is 3:15. <b>Half past</b> 3 is 3:30. <b>Quarter to</b> 4 is 3:45.', vis: table([['Words', 'Digital'], ['quarter past 3', '3:15'], ['half past 3', '3:30'], ['quarter to 4', '3:45']]) },
      { t: '"Quarter to" means 15 minutes <b>before</b> the next hour.', vis: big('quarter to 4 = 3:45') },
    ], gens: ['qt3a', 'qt3b'] },
  'm4-ampm': { subj: 'maths', year: 4, title: 'am and pm', ac: 'AC v9 Year 4 Mathematics: Measurement (use am and pm notation)', zone: 'skyview',
    steps: [
      { t: '<b>am</b> is from midnight to midday (morning). <b>pm</b> is from midday to midnight (afternoon and night).', vis: big('🌅 am · 🌇 pm') },
      { t: 'Midday is 12:00 pm. Midnight is 12:00 am.', vis: table([['Event', 'Time'], ['breakfast', '7:30 am'], ['lunch', '12:30 pm'], ['dinner', '6:00 pm']]) },
      { t: 'Count across midday carefully: from 11:00 am to 2:00 pm is 3 hours.', vis: big('11 am ➜ 12 pm ➜ 1 pm ➜ 2 pm') },
    ], gens: ['ap4a', 'ap4b'] },
  'm5-linegraph': { subj: 'maths', year: 5, title: 'Reading line graphs', ac: 'AC v9 Year 5 Mathematics: Statistics (interpret line graphs)', zone: 'skyview',
    steps: [
      { t: 'A <b>line graph</b> shows how something changes over time. Time goes along the bottom axis.', vis: big('📈') },
      { t: 'Read a value by going up from the time, then across to the scale.', vis: table([['Hour', 'Temp (°C)'], ['1', '−200'], ['2', '−198'], ['3', '−195']]) },
      { t: 'The <b>steepest</b> part of the line shows the fastest change.', vis: big('steep = fast change') },
    ], gens: ['lg5a', 'lg5b'] },
  'm6-twoway': { subj: 'maths', year: 6, title: 'Two-way tables', ac: 'AC v9 Year 6 Mathematics: Statistics (interpret data in tables)', zone: 'skyview',
    steps: [
      { t: 'A <b>two-way table</b> sorts data by two things at once.', vis: table([['', 'Likes ice', 'Likes rock', 'Total'], ['Year 5', '12', '8', '20'], ['Year 6', '9', '11', '20'], ['Total', '21', '19', '40']]) },
      { t: 'Read across a row and down a column to find where they meet: Year 6 who like rock = <b>11</b>.', vis: big('row × column = cell') },
      { t: 'The totals let you check: 12 + 8 = 20 ✅', vis: big('✅') },
    ], gens: ['tw6a', 'tw6b'] },
  'm7-stemleaf': { subj: 'maths', year: 7, title: 'Stem-and-leaf plots', ac: 'AC v9 Year 7 Mathematics: Statistics (stem-and-leaf plots)', zone: 'skyview',
    steps: [
      { t: 'A <b>stem-and-leaf plot</b> splits each number: the tens digit is the <b>stem</b>, the ones digit is the <b>leaf</b>.', vis: big('34 ➜ stem 3 | leaf 4') },
      { t: 'Stem 2 | 1 5 8 means 21, 25 and 28.', vis: table([['Stem', 'Leaf'], ['1', '2 6'], ['2', '1 5 8'], ['3', '0 4']]) },
      { t: 'It shows every value and the shape of the data at the same time.', vis: big('📊 all the data') },
    ], gens: ['sl7a', 'sl7b'] },
});

Object.assign(GENS, {
  /* Verona Cliff Climb */
  ac3a() { const t = pick([['a quarter turn', 1], ['a half turn', 2], ['a three-quarter turn', 3], ['a full turn', 4]]);
    return { q: `How many right angles make ${t[0]}?`, o: four(t[1], [1, 2, 3, 4, 5]), hint: 'A right angle is a quarter turn.', why: `${t[0][0].toUpperCase() + t[0].slice(1)} is ${t[1]} right angle${t[1] > 1 ? 's' : ''}.` }; },
  ac3b() { const it = pick([['the corner of a book', 'equal to'], ['the corner of a square tile', 'equal to'], ['the hands of a clock at 3 o\'clock', 'equal to'], ['the hands of a clock at 1 o\'clock', 'smaller than'], ['the tip of a pizza slice', 'smaller than'], ['an open book lying nearly flat', 'bigger than'], ['the hands of a clock at 5 o\'clock', 'bigger than']]);
    return { q: `Compared with a right angle, the angle made by ${it[0]} is…`, o: fourS(`${it[1]} a right angle`, ['smaller than a right angle', 'equal to a right angle', 'bigger than a right angle', 'the same as a full turn']), hint: 'Picture the corner of a book.', why: `It is ${it[1]} a right angle.` }; },
  at4a() { const a = pick([R(10, 85), 90, R(95, 175), 180, R(190, 350)]); const c = angType(a);
    return { q: `What type of angle is ${a}°?`, o: fourW(c, ANG.map(x => x[0])), hint: 'Compare with 90° and 180°.', why: `${a}° is ${ANG.find(x => x[0] === c)[1]}, so it is ${c === 'acute' || c === 'obtuse' ? 'an ' : 'a '}${c} angle.` }; },
  at4b() { const ty = pick(['acute', 'obtuse', 'reflex']); const ex = { acute: R(15, 85), obtuse: R(95, 175), reflex: R(190, 350) }; const others = { acute: [R(95, 175), 90, R(190, 300)], obtuse: [R(15, 85), 180, R(190, 300)], reflex: [R(15, 85), R(95, 175), 180] }[ty];
    return { q: `Which angle is ${ty === 'acute' || ty === 'obtuse' ? 'an' : 'a'} ${ty} angle?`, o: four(ex[ty], others, v => v + '°'), hint: 'Acute < 90°, obtuse between 90° and 180°, reflex > 180°.', why: `${ex[ty]}° is ${ANG.find(x => x[0] === ty)[1]}.` }; },
  ea5a() { const t = pick([[45, 'half a right angle'], [90, 'a quarter turn'], [180, 'a straight line'], [360, 'a full turn'], [270, 'three quarter turns']]);
    return { q: `How many degrees is ${t[1]}?`, o: four(t[0], [45, 90, 180, 270, 360, 100], v => v + '°'), hint: 'A right angle is 90°.', why: `${t[1][0].toUpperCase() + t[1].slice(1)} is ${t[0]}°.` }; },
  ea5b() { const d = pick([['a bit more than a right angle', 100, [45, 170, 260]], ['a bit less than a right angle', 80, [130, 175, 20]], ['about half a right angle', 45, [90, 135, 170]], ['a bit less than a straight line', 170, [100, 90, 200]], ['a bit more than a straight line', 200, [170, 90, 300]]]);
    return { q: `An angle looks ${d[0]}. Which is the best estimate?`, o: four(d[1], d[2], v => v + '°'), hint: 'Use 45°, 90° and 180° as benchmarks.', why: `${d[0][0].toUpperCase() + d[0].slice(1)} is about ${d[1]}°.` }; },
  sa6a() { const a = R(15, 165), c = 180 - a;
    return { q: `Two angles sit on a straight line. One is ${a}°. What is the other?`, o: four(c, [360 - a, 90 - a, a, c + 10], v => v + '°'), hint: 'Angles on a straight line add to 180°.', why: `180° − ${a}° = ${c}°.` }; },
  sa6b() { const a = R(60, 150), b = R(50, 150); const c = 360 - a - b; if (c < 20) return GENS.sa6b();
    return { q: `Three angles meet at a point. Two are ${a}° and ${b}°. What is the third?`, o: four(c, [180 - a - b > 0 ? 180 - a - b : c + 20, a + b, c - 10, c + 10], v => v + '°'), hint: 'Angles around a point add to 360°.', why: `360° − ${a}° − ${b}° = ${c}°.` }; },
  vo7a() { const a = R(20, 160); if (a === 90) return GENS.vo7a(); const ask = pick(['opposite', 'next to']);
    const c = ask === 'opposite' ? a : 180 - a;
    return { q: `Two straight lines cross. One angle is ${a}°. What is the angle ${ask === 'opposite' ? 'vertically opposite it' : 'next to it (on the same straight line)'}?`, o: four(c, [ask === 'opposite' ? 180 - a : a, 360 - a, 90 - a > 0 ? 90 - a : c + 15, c + 10], v => v + '°'), hint: ask === 'opposite' ? 'Vertically opposite angles are equal.' : 'Angles on a straight line add to 180°.', why: ask === 'opposite' ? `Vertically opposite angles are equal: ${a}°.` : `180° − ${a}° = ${c}°.` }; },
  vo7b() { const a = R(10, 80), kind = pick(['complementary', 'supplementary']); const c = (kind === 'complementary' ? 90 : 180) - a;
    return { q: `What angle is ${kind} to ${a}°?`, o: four(c, [kind === 'complementary' ? 180 - a : 90 - a, 360 - a, a, c + 5], v => v + '°'), hint: 'Complementary adds to 90°, supplementary adds to 180°.', why: `${kind === 'complementary' ? 90 : 180}° − ${a}° = ${c}°.` }; },

  /* Crystal Field */
  ar3a() { const r = R(2, 9), c = R(2, 9);
    return { q: `A crystal array has ${r} rows with ${c} crystals in each row. How many crystals?`, o: four(r * c, [r + c, r * c + r, r * c - c, (r + 1) * c]), hint: 'Rows × crystals in each row.', why: `${r} × ${c} = ${r * c}.` }; },
  ar3b() { const r = R(2, 6), c = R(3, 8);
    return { q: `Which multiplication matches ${r} rows of ${c}?`, o: fourS(`${r} × ${c}`, [`${r} + ${c}`, `${r} × ${c + 1}`, `${c} − ${r}`, `${r + 1} × ${c}`]), hint: 'Rows times how many in each row.', why: `${r} rows of ${c} is ${r} × ${c} = ${r * c}.` }; },
  ff4a() { const a = R(3, 12), b = R(3, 12), p = a * b;
    return { q: `You know ${a} × ${b} = ${p}. What is ${p} ÷ ${b}?`, o: four(a, [b, p - b, a + 1, p / 2]), hint: 'Division undoes multiplication.', why: `${p} ÷ ${b} = ${a}, because ${a} × ${b} = ${p}.` }; },
  ff4b() { const a = R(3, 9), b = R(3, 9); if (a === b) return GENS.ff4b(); const p = a * b;
    return { q: `Which is NOT in the fact family for ${a}, ${b} and ${p}?`, o: fourS(`${p} × ${a} = ${p * a}`, [`${a} × ${b} = ${p}`, `${b} × ${a} = ${p}`, `${p} ÷ ${a} = ${b}`, `${p} ÷ ${b} = ${a}`]), hint: 'Every fact uses only these three numbers.', why: `${p} × ${a} uses a different answer, so it is not in the family.` }; },
  lm5a() { const a = R(12, 49), b = R(11, 29), c = a * b; const t = Math.floor(b / 10) * 10, o = b % 10;
    return { q: `${a} × ${b} = ?`, o: four(c, [a * t + o, a * t, c + a, c - 10, a * (b + 1)]), hint: `Split ${b} into ${t} + ${o}.`, why: `${a} × ${t} = ${a * t}${o ? ` and ${a} × ${o} = ${a * o}. ${a * t} + ${a * o} = ${c}` : ''}.` }; },
  lm5b() { const n = R(12, 35), each = R(11, 48), c = n * each;
    return { q: `Each crystal crate holds ${each} crystals. How many crystals are in ${n} crates?`, o: four(c, [n + each, c + each, c - n, n * (each - 1)]), hint: `Work out ${n} × ${each}.`, why: `${n} × ${each} = ${th(c)}.` }; },
  dr6a() { const cap = R(4, 9), n = cap * R(3, 9) + R(1, cap - 1); const c = Math.ceil(n / cap);
    return { q: `${n} crew need rides. Each buggy seats ${cap}. How many buggies are needed so everyone gets a seat?`, o: four(c, [c - 1, c + 1, n - cap, n % cap]), hint: 'Nobody can be left behind, so round up.', why: `${n} ÷ ${cap} = ${Math.floor(n / cap)} r ${n % cap}. The ${n % cap} left over need one more buggy: ${c}.` }; },
  dr6b() { const box = R(4, 9), n = box * R(3, 9) + R(1, box - 1); const c = Math.floor(n / box);
    return { q: `${n} crystals are packed ${box} to a box. How many boxes can be completely filled?`, o: four(c, [c + 1, n % box, c - 1, n - box]), hint: 'Only full boxes count, so round down.', why: `${n} ÷ ${box} = ${c} r ${n % box}. Only ${c} boxes are full.` }; },
  cu7a() { const r = R(2, 10), c = r ** 3;
    return { q: `What is ${r}³?`, o: four(c, [r * 3, r * r, c + r, (r + 1) ** 3]), hint: `${r} × ${r} × ${r}.`, why: `${r} × ${r} × ${r} = ${th(c)}.` }; },
  cu7b() { const r = R(2, 10), n = r ** 3;
    return { q: `What is ∛${th(n)}?`, o: four(r, [r * 3, r + 1, r * r, r - 1]), hint: 'Which number times itself three times makes it?', why: `${r} × ${r} × ${r} = ${th(n)}, so ∛${th(n)} = ${r}.` }; },

  /* Ice Rover Loop */
  am3a() { const a = R(1, 9) * 100 + pick([0, 5, 10, 20, 25, 40, 50, 60, 75, 80, 90]), b = R(1, 5) * 100 + pick([0, 5, 10, 20, 25, 40, 50, 60, 75, 80, 90]); const c = a + b;
    return { q: `A space snack costs ${$(a)} and a drink costs ${$(b)}. What is the total?`, o: fourS($(c), [$(c + 100), $(c - 100), $(c + 10), $(Math.abs(a - b) || c + 50)]), hint: 'Add the dollars, then the cents.', why: `${$(a)} + ${$(b)} = ${$(c)}.` }; },
  am3b() { const p = R(1, 9) * 100 + pick([20, 30, 45, 50, 65, 80, 95]), pay = p < 500 ? 500 : 1000; const c = pay - p;
    return { q: `You buy a postcard for ${$(p)} and pay with ${$(pay)}. How much change?`, o: fourS($(c), [$(c + 100), $(c + 5), $(p), $(c + 50)]), hint: `Count up from ${$(p)} to ${$(pay)}.`, why: `${$(pay)} − ${$(p)} = ${$(c)}.` }; },
  bu4a() { const items = shuffle([['snacks', R(3, 9)], ['drink', R(2, 6)], ['souvenir', R(5, 15)], ['postcard', R(1, 4)]]).slice(0, 3); const tot = items.reduce((s, x) => s + x[1], 0), bud = Math.ceil((tot + R(1, 8)) / 5) * 5;
    return { q: `Your budget is $${bud}. You buy ${items.map(x => `${x[0]} ($${x[1]})`).join(', ')}. How much is left?`, o: four(bud - tot, [tot, bud - tot + 2, bud - tot - 1, bud], v => '$' + v), hint: 'Add the costs, then subtract from the budget.', why: `$${items.map(x => x[1]).join(' + $')} = $${tot}. $${bud} − $${tot} = $${bud - tot}.` }; },
  bu4b() { const bud = pick([10, 15, 20, 25]); const opts = [R(2, 8), R(3, 9), R(4, 12)]; const tot = opts.reduce((a, b) => a + b, 0); const fits = tot <= bud;
    return { q: `Budget: $${bud}. You want items costing $${opts.join(', $')}. Can you afford all of them?`, o: fits ? [`Yes, the total is $${tot}.`, `No, the total is $${tot}.`, `Yes, the total is $${tot + 10}.`, `No, the total is $${bud + 5}.`] : [`No, the total is $${tot}.`, `Yes, the total is $${tot}.`, `Yes, the total is $${bud - 1}.`, `No, the total is $${tot + 10}.`], hint: 'Add them up and compare with the budget.', why: `$${opts.join(' + $')} = $${tot}, which is ${fits ? 'within' : 'more than'} $${bud}.` }; },
  po5a() { const p = pick([10, 25, 50]), n = pick([20, 40, 60, 80, 100, 120, 200, 240, 400]); const c = n * p / 100;
    return { q: `What is ${p}% of ${n}?`, o: four(c, [n / (p === 10 ? 4 : 10), n - c, c * 2, p], th), hint: p === 50 ? 'Halve it.' : p === 25 ? 'Divide by 4.' : 'Divide by 10.', why: `${p}% of ${n} = ${n} ÷ ${100 / p} = ${th(c)}.` }; },
  po5b() { const k = pick([2, 3, 4, 6, 7, 9]), n = R(2, 20) * 10; const c = n * k / 10;
    return { q: `What is ${k * 10}% of $${n}?`, o: four(c, [n / 10, c + n / 10, n - c, k * n], v => '$' + th(v)), hint: `Find 10%, then multiply by ${k}.`, why: `10% of $${n} = $${n / 10}. × ${k} = $${th(c)}.` }; },
  pl6a() { const cost = R(15, 80), inc = cost + R(5, 90);
    return { q: `A stall spends $${cost} and earns $${inc}. What is the profit?`, o: four(inc - cost, [inc + cost, inc, inc - cost + 10], v => '$' + v), hint: 'Profit = income − costs.', why: `$${inc} − $${cost} = $${inc - cost}.` }; },
  pl6b() { const n = R(10, 40), price = R(2, 6), cost = R(10, 120); const inc = n * price, p = inc - cost;
    return { q: `You sell ${n} ice-crystal badges for $${price} each. Materials cost $${cost}. What was the result?`, o: p >= 0 ? [`profit of $${p}`, `loss of $${p}`, `profit of $${inc}`, `profit of $${p + price}`] : [`loss of $${-p}`, `profit of $${-p}`, `loss of $${cost}`, `loss of $${-p + price}`], hint: 'Income = number sold × price. Then subtract costs.', why: `Income = ${n} × $${price} = $${inc}. $${inc} − $${cost} = ${p >= 0 ? `$${p} profit` : `−$${-p}, a loss of $${-p}`}.` }; },
  pi7a() { const p = pick([10, 15, 20, 25, 30, 40, 50]), n = R(2, 20) * 20; const ch = n * p / 100, up = Math.random() < 0.5, c = up ? n + ch : n - ch;
    return { q: `$${n} ${up ? 'increased' : 'decreased'} by ${p}% is…`, o: four(c, [up ? n - ch : n + ch, ch, n + p, c + 10], v => '$' + th(v)), hint: `Find ${p}% of ${n}, then ${up ? 'add' : 'subtract'} it.`, why: `${p}% of $${n} = $${th(ch)}. $${n} ${up ? '+' : '−'} $${th(ch)} = $${th(c)}.` }; },
  pi7b() { const old = R(2, 20) * 20, p = pick([10, 20, 25, 50]), now = old * (100 + p) / 100;
    return { q: `A ticket price rose from $${old} to $${th(now)}. What was the percentage increase?`, o: four(p, [now - old, p * 2, 100 - p, p + 5], v => v + '%'), hint: 'Increase ÷ original × 100.', why: `Increase = $${th(now - old)}. ${th(now - old)} ÷ ${old} × 100 = ${p}%.` }; },

  /* Uranus View Jet Run */
  qt3a() { const h = R(1, 11), m = pick([15, 30, 45]); const words = m === 15 ? `quarter past ${h}` : m === 30 ? `half past ${h}` : `quarter to ${h + 1 > 12 ? 1 : h + 1}`;
    return { q: `What is "${words}" in digital time?`, o: fourS(`${h}:${m}`, [`${h}:${m === 45 ? 15 : 45}`, `${h + 1 > 12 ? 1 : h + 1}:${m}`, `${h}:${m === 30 ? 50 : m + 5}`, `${h - 1 || 12}:${m}`]), hint: 'Quarter = 15 minutes. Quarter to = 15 minutes before the next hour.', why: `${words[0].toUpperCase() + words.slice(1)} is ${h}:${m}.` }; },
  qt3b() { const h = R(1, 11), m = pick([15, 30, 45]); const w = m === 15 ? `quarter past ${h}` : m === 30 ? `half past ${h}` : `quarter to ${h + 1}`;
    return { q: `The clock shows ${h}:${m}. How do you say it?`, o: fourS(w, [`quarter past ${h}`, `half past ${h}`, `quarter to ${h + 1}`, `quarter to ${h}`, `quarter past ${h + 1}`]), hint: '15 = quarter past, 30 = half past, 45 = quarter to the next hour.', why: `${h}:${m} is ${w}.` }; },
  ap4a() { const ev = pick([['breakfast', 'am'], ['the sunrise', 'am'], ['school lunch', 'pm'], ['dinner', 'pm'], ['bedtime', 'pm'], ['the morning bell', 'am']]);
    return { q: `Is ${ev[0]} usually in the am or pm?`, o: ev[1] === 'am' ? ['am', 'pm', 'both', 'neither'] : ['pm', 'am', 'both', 'neither'], hint: 'am is before midday, pm is after.', why: `${ev[0][0].toUpperCase() + ev[0].slice(1)} is usually ${ev[1] === 'am' ? 'before' : 'after'} midday, so ${ev[1]}.` }; },
  ap4b() { const s = R(8, 11) * 60 + pick([0, 30]), d = R(2, 5) * 60 + pick([0, 30]), e = s + d;
    return { q: `A jet run starts at ${hm(s)} and lasts ${Math.floor(d / 60)} h${d % 60 ? ' 30 min' : ''}. When does it finish?`, o: fourS(hm(e), [hm(e - 60), hm(e + 60), hm(e).replace('pm', 'am'), hm(e + 30)]), hint: 'Count on, and remember to switch to pm after midday.', why: `${hm(s)} + ${Math.floor(d / 60)} h${d % 60 ? ' 30 min' : ''} = ${hm(e)}.` }; },
  lg5a() { const base = -R(195, 215); const v = [0, 1, 2, 3, 4].map(k => base + k * R(1, 4)); const i = R(0, 4);
    return { q: `A line graph of Miranda temperatures shows: ${v.map((x, k) => `hour ${k + 1}: ${'−' + Math.abs(x)} °C`).join(', ')}. What was the temperature at hour ${i + 1}?`, o: fourS('−' + Math.abs(v[i]) + ' °C', v.map(x => '−' + Math.abs(x) + ' °C').concat(['−' + Math.abs(v[i] + 5) + ' °C', '−' + Math.abs(v[i] - 5) + ' °C'])), hint: 'Find the hour, then read the value.', why: `At hour ${i + 1} it was −${Math.abs(v[i])} °C.` }; },
  lg5b() { const v = [R(10, 30)]; const steps = shuffle([R(1, 3), R(1, 3), R(6, 10), R(1, 3)]); for (const s of steps) v.push(v[v.length - 1] + s); const big = steps.indexOf(Math.max(...steps));
    return { q: `A graph of crystals grown by hour: ${v.map((x, k) => `hour ${k}: ${x}`).join(', ')}. Between which hours did the line rise most steeply?`, o: fourS(`hour ${big} and hour ${big + 1}`, [0, 1, 2, 3].filter(k => k !== big).map(k => `hour ${k} and hour ${k + 1}`)), hint: 'Find the biggest jump between neighbours.', why: `From hour ${big} to ${big + 1} it rose by ${steps[big]}, the biggest jump.` }; },
  tw6a() { const a = R(5, 20), b = R(5, 20), c = R(5, 20), d = R(5, 20); const cells = { 'Year 5 who like ice': a, 'Year 5 who like rock': b, 'Year 6 who like ice': c, 'Year 6 who like rock': d }; const [k, v] = pick(Object.entries(cells));
    return { q: `Survey: Year 5: ice ${a}, rock ${b}. Year 6: ice ${c}, rock ${d}. How many ${k.replace('who like', 'students like')}?`, o: four(v, [a + b, c + d, a + c, b + d, v + 1]), hint: 'Find the row and column.', why: `The table shows ${v}.` }; },
  tw6b() { const a = R(5, 20), b = R(5, 20), c = R(5, 20), d = R(5, 20); const ask = pick([['students like ice altogether', a + c], ['students like rock altogether', b + d], ['Year 5 students were surveyed', a + b], ['Year 6 students were surveyed', c + d]]);
    return { q: `Survey: Year 5: ice ${a}, rock ${b}. Year 6: ice ${c}, rock ${d}. How many ${ask[0]}?`, o: four(ask[1], [a + b + c + d, ask[1] + 1, Math.max(a, b, c, d), ask[1] - 2]), hint: 'Add along the row or down the column.', why: `The total is ${ask[1]}.` }; },
  sl7a() { const stem = R(1, 8), leaves = [...new Set(Array.from({ length: 5 }, () => R(0, 9)))].sort((x, y) => x - y); const i = R(0, leaves.length - 1); const c = stem * 10 + leaves[i];
    return { q: `In a stem-and-leaf plot, the row "${stem} | ${leaves.join(' ')}" includes which value?`, o: four(c, [leaves[i] * 10 + stem, stem + leaves[i], c + 10, stem * 100 + leaves[i]]), hint: 'Stem = tens, leaf = ones.', why: `Stem ${stem} and leaf ${leaves[i]} make ${c}.` }; },
  sl7b() { const rows = [[1, [2, 6]], [2, [1, 5, 8]], [3, [0, 4, 4]]].map(([s, l]) => [s + R(0, 3), l.map(x => Math.min(9, x + R(0, 1))).sort((a, b) => a - b)]); if (rows[0][0] >= rows[1][0] || rows[1][0] >= rows[2][0]) return GENS.sl7b(); const all = rows.flatMap(([s, l]) => l.map(x => s * 10 + x)); const ask = pick(['how many values', 'the largest value', 'the smallest value']); const c = ask === 'how many values' ? all.length : ask === 'the largest value' ? Math.max(...all) : Math.min(...all);
    return { q: `Stem-and-leaf plot: ${rows.map(([s, l]) => `${s} | ${l.join(' ')}`).join(' ; ')}. What is ${ask === 'how many values' ? 'the number of values' : ask}?`, o: four(c, [rows.length, all.length + 1, Math.max(...all) - Math.min(...all), c + 10, c - 1]), hint: 'Each leaf is one value. Stem = tens, leaf = ones.', why: ask === 'how many values' ? `There are ${all.length} leaves, so ${all.length} values.` : `The ${ask.slice(4)} is ${c}.` }; },
});
