// Venus maths: Cloud Hopper (mental strategies, multiplication and division), Lava Plains Rover (fractions),
// Maat Mons Climb (adding, subtracting and area) and Lander Trail (money and financial maths). Years 3 to 7.
// Every answer is calculated by code.
import { MATHS_LESSONS, GENS } from './maths.js';
import { big, table, fractionBars } from './vis.js';
import { R, pick, shuffle, th, gcd, four, fourW, dec, money, gridSq, lShape } from './mtools.js';

const simp = (n, d) => { const g = gcd(n, d); return [n / g, d / g]; };
const fs = (n, d) => `${n}/${d}`;
const $c = c => money(c);   // cents -> "$12.50"

Object.assign(MATHS_LESSONS, {
  /* ---------- Cloud Hopper: mental strategies ---------- */
  'm3-doubles': { subj: 'maths', year: 3, title: 'Doubling and halving', ac: 'AC v9 Year 3 Mathematics: Number (mental strategies, including doubling and halving)', zone: 'clouds',
    steps: [
      { t: '<b>Doubling</b> means adding a number to itself, or multiplying by 2. Double 34 = 34 + 34 = <b>68</b>.', vis: big('double 34 = 68') },
      { t: 'Split big numbers to double them: double 47 = double 40 + double 7 = 80 + 14 = <b>94</b>.', vis: big('80 + 14 = 94') },
      { t: '<b>Halving</b> means sharing into 2 equal parts. Half of 86 = half of 80 + half of 6 = 40 + 3 = <b>43</b>.', vis: big('½ of 86 = 43') },
    ], gens: ['db3a', 'db3b'] },
  'm4-remainders': { subj: 'maths', year: 4, title: 'Division with remainders', ac: 'AC v9 Year 4 Mathematics: Number (division, including remainders)', zone: 'clouds',
    steps: [
      { t: 'Sometimes things don\'t share out exactly. 17 balloons shared between 5 pads: each gets 3 (that uses 15), and <b>2 are left over</b>.', vis: big('17 ÷ 5 = 3 r 2') },
      { t: 'Check: (3 × 5) + 2 = 15 + 2 = 17 ✅. The remainder is always smaller than the number you divide by.', vis: big('3 × 5 + 2 = 17') },
      { t: 'In stories, think about what the remainder means. 23 people, 4 seats per cloud-car: 23 ÷ 4 = 5 r 3, so you need <b>6</b> cars so nobody is left behind.', vis: big('5 full cars + 1 more = 6') },
    ], gens: ['rm4a', 'rm4b'] },
  'm5-estimate': { subj: 'maths', year: 5, title: 'Estimating to check', ac: 'AC v9 Year 5 Mathematics: Number (estimate and round to check reasonableness)', zone: 'clouds',
    steps: [
      { t: 'An <b>estimate</b> is a quick, close answer. Round each number, then work it out in your head.', vis: big('49 × 21 ≈ 50 × 20 = 1000') },
      { t: 'Round to the <b>leading digit</b>: 382 + 615 ≈ 400 + 600 = <b>1000</b>.', vis: big('382 ➜ 400 · 615 ➜ 600') },
      { t: 'Use estimates to catch mistakes. If you work out 49 × 21 = 10,290, your estimate of 1000 tells you something went wrong. (The real answer is 1029.)', vis: big('1029 ✅ · 10,290 ❌') },
    ], gens: ['es5a', 'es5b'] },
  'm6-shortdiv': { subj: 'maths', year: 6, title: 'Dividing bigger numbers', ac: 'AC v9 Year 6 Mathematics: Number (multiply and divide larger numbers using efficient strategies)', zone: 'clouds',
    steps: [
      { t: 'Divide one place at a time, from the left. 744 ÷ 6: 7 ÷ 6 = 1 r 1. Carry the 1 to make 14. 14 ÷ 6 = 2 r 2. Carry to make 24. 24 ÷ 6 = 4.', vis: big('744 ÷ 6 = 124') },
      { t: 'Check by multiplying: 124 × 6 = 744 ✅', vis: big('124 × 6 = 744') },
      { t: 'You can also split the number into easy parts: 744 = 600 + 144. 600 ÷ 6 = 100 and 144 ÷ 6 = 24, so the answer is 124.', vis: big('100 + 24 = 124') },
    ], gens: ['sd6a', 'sd6b'] },
  'm7-hcf': { subj: 'maths', year: 7, title: 'Highest common factor and lowest common multiple', ac: 'AC v9 Year 7 Mathematics: Number (factors, multiples, HCF and LCM)', zone: 'clouds',
    steps: [
      { t: 'The <b>highest common factor</b> (HCF) is the biggest number that divides into both. Factors of 12: 1, 2, 3, 4, 6, 12. Factors of 18: 1, 2, 3, 6, 9, 18. HCF = <b>6</b>.', vis: big('HCF(12, 18) = 6') },
      { t: 'The <b>lowest common multiple</b> (LCM) is the smallest number in both times tables. Multiples of 4: 4, 8, <b>12</b>… Multiples of 6: 6, <b>12</b>… LCM = 12.', vis: big('LCM(4, 6) = 12') },
      { t: 'Use LCM for "when do they line up again?" problems. Two cloud lifts leave every 4 and 6 minutes, so they leave together every <b>12</b> minutes.', vis: big('every 12 min') },
    ], gens: ['hc7a', 'hc7b'] },

  /* ---------- Lava Plains Rover: fractions ---------- */
  'm3-unitfrac': { subj: 'maths', year: 3, title: 'Unit fractions', ac: 'AC v9 Year 3 Mathematics: Number (model and represent unit fractions)', zone: 'lavaride',
    steps: [
      { t: 'A <b>unit fraction</b> has 1 on top: 1/2, 1/3, 1/4, 1/5, 1/10. The bottom number says how many <b>equal</b> parts the whole is cut into.', vis: fractionBars([{ n: 1, d: 2 }, { n: 1, d: 4 }]) },
      { t: 'The more parts you cut, the <b>smaller</b> each part. So 1/2 is bigger than 1/4, and 1/3 is bigger than 1/5.', vis: big('1/2 > 1/3 > 1/4 > 1/5') },
      { t: 'It takes 4 quarters to make a whole, and 3 thirds to make a whole.', vis: fractionBars([{ n: 4, d: 4, label: '4/4 = 1' }]) },
    ], gens: ['uf3a', 'uf3b'] },
  'm4-equivfrac': { subj: 'maths', year: 4, title: 'Equivalent fractions', ac: 'AC v9 Year 4 Mathematics: Number (equivalent fractions)', zone: 'lavaride',
    steps: [
      { t: '<b>Equivalent</b> fractions are worth the same amount. 1/2 = 2/4 = 4/8.', vis: fractionBars([{ n: 1, d: 2 }, { n: 2, d: 4 }, { n: 4, d: 8 }]) },
      { t: 'Multiply the top and bottom by the <b>same</b> number. 3/4 × 2/2 = <b>6/8</b>.', vis: big('3/4 = 6/8') },
      { t: 'To find a missing number: 1/3 = ?/12. 3 × 4 = 12, so 1 × 4 = <b>4</b>. 1/3 = 4/12.', vis: big('1/3 = 4/12') },
    ], gens: ['ef4a', 'ef4b'] },
  'm5-comparefrac': { subj: 'maths', year: 5, title: 'Comparing and ordering fractions', ac: 'AC v9 Year 5 Mathematics: Number (compare and order fractions, including on a number line)', zone: 'lavaride',
    steps: [
      { t: 'Same bottom number? Compare the tops. 5/8 is bigger than 3/8.', vis: fractionBars([{ n: 5, d: 8 }, { n: 3, d: 8 }]) },
      { t: 'Different bottoms? Make them the same first. Compare 2/3 and 5/6: 2/3 = 4/6, and 5/6 is bigger than 4/6.', vis: big('2/3 = 4/6 < 5/6') },
      { t: 'On a number line from 0 to 1 cut into eighths, 3/8 is the third mark after 0.', vis: big('0 ─ ─ ─ <b>3/8</b> ─ ─ ─ ─ 1') },
    ], gens: ['cf5a', 'cf5b'] },
  'm6-fdp': { subj: 'maths', year: 6, title: 'Fractions, decimals and percentages', ac: 'AC v9 Year 6 Mathematics: Number (connect fractions, decimals and percentages)', zone: 'lavaride',
    steps: [
      { t: '<b>Per cent</b> means "out of 100". 35% = 35/100 = <b>0.35</b>.', vis: big('35% = 35/100 = 0.35') },
      { t: 'To turn a fraction into a percentage, make the bottom 100: 3/4 = 75/100 = <b>75%</b>. 2/5 = 40/100 = 40%.', vis: table([['Fraction', 'Decimal', 'Per cent'], ['1/2', '0.5', '50%'], ['1/4', '0.25', '25%'], ['1/5', '0.2', '20%'], ['1/10', '0.1', '10%']]) },
      { t: 'To turn a percentage into a fraction, write it over 100 and simplify: 60% = 60/100 = <b>3/5</b>.', vis: big('60/100 = 3/5') },
    ], gens: ['fd6a', 'fd6b'] },
  'm7-fracmult': { subj: 'maths', year: 7, title: 'Multiplying and dividing fractions', ac: 'AC v9 Year 7 Mathematics: Number (multiply and divide fractions)', zone: 'lavaride',
    steps: [
      { t: 'To multiply fractions, multiply the tops and multiply the bottoms. 2/3 × 3/5 = 6/15 = <b>2/5</b>.', vis: big('2/3 × 3/5 = 6/15 = 2/5') },
      { t: '"Of" means multiply: 1/2 of 3/4 = 1/2 × 3/4 = <b>3/8</b>.', vis: big('½ of ¾ = 3/8') },
      { t: 'To divide by a fraction, flip it and multiply. 3 ÷ 1/4 asks "how many quarters in 3?" = 3 × 4 = <b>12</b>.', vis: big('3 ÷ ¼ = 3 × 4 = 12') },
    ], gens: ['fm7a', 'fm7b'] },

  /* ---------- Maat Mons Climb: adding, subtracting and area ---------- */
  'm3-addsub': { subj: 'maths', year: 3, title: 'Adding and subtracting with trading', ac: 'AC v9 Year 3 Mathematics: Number (add and subtract two- and three-digit numbers)', zone: 'maat',
    steps: [
      { t: 'Add the ones, then the tens, then the hundreds. If a column makes 10 or more, <b>trade</b> 10 ones for 1 ten.', vis: table([['', 'H', 'T', 'O'], ['', '2', '4', '7'], ['+', '1', '3', '8'], ['=', '3', '8', '5']]) },
      { t: '7 + 8 = 15: write 5, trade the 10 as 1 ten. Tens: 4 + 3 + 1 = 8. Hundreds: 2 + 1 = 3. Answer: <b>385</b>.', vis: big('247 + 138 = 385') },
      { t: 'Subtracting: 352 − 127. You can\'t take 7 from 2, so trade a ten: 12 − 7 = 5, 4 − 2 = 2, 3 − 1 = 2. Answer: <b>225</b>.', vis: big('352 − 127 = 225') },
    ], gens: ['as3a', 'as3b'] },
  'm4-areagrid': { subj: 'maths', year: 4, title: 'Area on a grid', ac: 'AC v9 Year 4 Mathematics: Measurement (measure and compare area using squares)', zone: 'maat',
    steps: [
      { t: '<b>Area</b> is how much flat space a shape covers. Count the squares inside it.', vis: gridSq(6, 3, [[0, 0], [1, 0], [2, 0], [0, 1], [1, 1], [2, 1]]) },
      { t: 'This shape covers <b>6 squares</b>, so its area is 6 square units.', vis: big('6 squares') },
      { t: 'For a rectangle, count one row and multiply by the number of rows: 3 squares in a row × 2 rows = 6.', vis: big('3 × 2 = 6') },
    ], gens: ['ag4a', 'ag4b'] },
  'm5-arearect': { subj: 'maths', year: 5, title: 'Area of rectangles', ac: 'AC v9 Year 5 Mathematics: Measurement (calculate the area of rectangles)', zone: 'maat',
    steps: [
      { t: 'The area of a rectangle = <b>length × width</b>. A camp floor 8 m long and 5 m wide has an area of 8 × 5 = <b>40 m²</b>.', vis: big('8 m × 5 m = 40 m²') },
      { t: 'Area uses <b>square units</b>: cm² for small things, m² for rooms and floors.', vis: big('cm² · m²') },
      { t: 'Missing side? Divide the area by the side you know. Area 36 m², length 9 m: width = 36 ÷ 9 = <b>4 m</b>.', vis: big('36 ÷ 9 = 4') },
    ], gens: ['ar5a', 'ar5b'] },
  'm6-composite': { subj: 'maths', year: 6, title: 'Area of composite shapes', ac: 'AC v9 Year 6 Mathematics: Measurement (area of shapes made from rectangles)', zone: 'maat',
    steps: [
      { t: 'A <b>composite</b> shape is made of simple shapes. Split an L-shape into two rectangles, find each area, then add.', vis: lShape(10, 8, 4, 5) },
      { t: 'Another way: find the area of the big rectangle, then <b>subtract</b> the missing corner. 10 × 8 − 4 × 5 = 80 − 20 = <b>60 m²</b>.', vis: big('80 − 20 = 60 m²') },
      { t: 'Both ways give the same answer, so you can use one to check the other.', vis: big('✅ = ✅') },
    ], gens: ['cs6x', 'cs6y'] },
  'm7-hectares': { subj: 'maths', year: 7, title: 'Big areas: square metres and hectares', ac: 'AC v9 Year 7 Mathematics: Measurement (area problems with appropriate units)', zone: 'maat',
    steps: [
      { t: 'Land is often measured in <b>hectares</b> (ha). One hectare is a square 100 m by 100 m.', vis: big('1 ha = 100 m × 100 m = 10,000 m²') },
      { t: 'To change hectares to m², multiply by 10,000. 3 ha = <b>30,000 m²</b>.', vis: big('ha × 10,000 = m²') },
      { t: 'A field 400 m by 250 m has area 100,000 m². 100,000 ÷ 10,000 = <b>10 ha</b>.', vis: big('100,000 m² = 10 ha') },
    ], gens: ['ha7a', 'ha7b'] },

  /* ---------- Lander Trail: money and financial maths ---------- */
  'm3-coins': { subj: 'maths', year: 3, title: 'Counting money', ac: 'AC v9 Year 3 Mathematics: Number (represent money values in different ways)', zone: 'venera',
    steps: [
      { t: 'Australian coins: 5c, 10c, 20c, 50c, $1 and $2. Notes: $5, $10, $20, $50, $100.', vis: big('5c 10c 20c 50c $1 $2') },
      { t: 'Count the biggest coins first. $2 + $1 + 50c + 20c = <b>$3.70</b>.', vis: big('$2 ➜ $3 ➜ $3.50 ➜ $3.70') },
      { t: '100 cents = $1. So 250c is the same as <b>$2.50</b>.', vis: big('100c = $1') },
    ], gens: ['co3a', 'co3b'] },
  'm4-change': { subj: 'maths', year: 4, title: 'Working out change', ac: 'AC v9 Year 4 Mathematics: Number (solve problems with money, including change)', zone: 'venera',
    steps: [
      { t: '<b>Change</b> is the money you get back. Change = money paid − price.', vis: big('$10 − $6.40 = $3.60') },
      { t: 'Count up from the price: $6.40 ➜ $6.50 (10c) ➜ $7 (50c) ➜ $10 ($3). Total change: <b>$3.60</b>.', vis: big('10c + 50c + $3 = $3.60') },
      { t: 'When you pay with cash, the total is rounded to the nearest 5 cents, because Australia has had no 1c or 2c coins since 1992.', vis: big('🪙 5c is the smallest coin') },
    ], gens: ['ch4a', 'ch4b'] },
  'm5-bestbuy': { subj: 'maths', year: 5, title: 'Budgets and best buys', ac: 'AC v9 Year 5 Mathematics: Number (financial plans and comparing value)', zone: 'venera',
    steps: [
      { t: 'A <b>budget</b> is a plan for spending. If you have $50 and spend $32.40, you have $50 − $32.40 = <b>$17.60</b> left.', vis: big('$50 − $32.40 = $17.60') },
      { t: 'To find the <b>best buy</b>, compare the price of the same amount. 2 kg for $6 is $3 per kg. 5 kg for $12.50 is $2.50 per kg, so the 5 kg bag is better value.', vis: table([['Bag', 'Price', 'Per kg'], ['2 kg', '$6.00', '$3.00'], ['5 kg', '$12.50', '$2.50 ✅']]) },
      { t: 'The best buy is only good value if you actually need that much!', vis: big('🤔') },
    ], gens: ['bb5a', 'bb5b'] },
  'm6-discount': { subj: 'maths', year: 6, title: 'Discounts and sales', ac: 'AC v9 Year 6 Mathematics: Number (percentage discounts of 10%, 25% and 50%)', zone: 'venera',
    steps: [
      { t: 'A <b>discount</b> is money taken off the price. 10% off means you save 1/10 of the price.', vis: table([['Discount', 'You save'], ['10%', '1/10'], ['25%', '1/4'], ['50%', '1/2']]) },
      { t: 'A $80 telescope with 25% off: you save 80 ÷ 4 = $20. Sale price: 80 − 20 = <b>$60</b>.', vis: big('$80 − $20 = $60') },
      { t: 'Shortcut: 25% off means you pay 75%. 75% of $80 = <b>$60</b>.', vis: big('3/4 of 80 = 60') },
    ], gens: ['dc6a', 'dc6b'] },
  'm7-gst': { subj: 'maths', year: 7, title: 'GST and profit', ac: 'AC v9 Year 7 Mathematics: Number (financial problems, including GST and profit)', zone: 'venera',
    steps: [
      { t: 'In Australia, <b>GST</b> (goods and services tax) is <b>10%</b>, added to the price of most things.', vis: big('price + 10% GST') },
      { t: 'A $60 item plus GST: 10% of 60 = $6, so the total is <b>$66</b>. Shortcut: multiply by 1.1.', vis: big('60 × 1.1 = 66') },
      { t: '<b>Profit</b> = selling price − cost. A shop buys a model lander for $35 and sells it for $52: profit = <b>$17</b>.', vis: big('$52 − $35 = $17') },
    ], gens: ['gs7a', 'gs7b'] },
});

Object.assign(GENS, {
  /* Cloud Hopper */
  db3a() { const n = R(13, 49), c = n * 2;
    return { q: `Double ${n}. What do you get?`, o: four(c, [c + 10, c - 10, n + 2, c + 1]), hint: `Double the tens, double the ones, then add.`, why: `Double ${Math.floor(n / 10) * 10} = ${Math.floor(n / 10) * 20}, double ${n % 10} = ${(n % 10) * 2}. ${Math.floor(n / 10) * 20} + ${(n % 10) * 2} = ${c}.` }; },
  db3b() { const c = R(12, 49), n = c * 2;
    return { q: `What is half of ${n}?`, o: four(c, [c + 10, c - 10, n - 2, c + 1]), hint: 'Halve the tens, halve the ones, then add.', why: `Half of ${n} is ${c}, because ${c} + ${c} = ${n}.` }; },
  rm4a() { const d = R(3, 9), q = R(3, 11), r = R(1, d - 1), n = d * q + r;
    return { q: `What is ${n} ÷ ${d}?`, o: [`${q} r ${r}`, `${q + 1} r ${r}`, `${q} r ${r + 1 === d ? r - 1 || d - 1 : r + 1}`, `${q - 1} r ${r + d > 9 ? r : r + d}`], hint: `How many ${d}s fit into ${n}? What is left over?`, why: `${q} × ${d} = ${q * d}, and ${n} − ${q * d} = ${r}. So ${n} ÷ ${d} = ${q} r ${r}.` }; },
  rm4b() { const d = pick([4, 5, 6, 8]), q = R(3, 9), r = R(1, d - 1), n = d * q + r;
    return { q: `${n} explorers are going up to Cloud Base. Each cloud-car holds ${d}. How many cars are needed so nobody is left behind?`, o: four(q + 1, [q, r, q + 2, d]), hint: `${n} ÷ ${d} has a remainder. The leftover explorers need a car too.`, why: `${n} ÷ ${d} = ${q} r ${r}. ${q} cars are full, and ${r} more explorer${r > 1 ? 's need' : ' needs'} 1 more car: ${q + 1} cars.` }; },
  es5a() { const a = R(2, 9) * 10 + pick([-1, 1, -2, 2]), b = R(2, 9) * 10 + pick([-1, 1, 2, -2]), ra = Math.round(a / 10) * 10, rb = Math.round(b / 10) * 10, c = ra * rb;
    return { q: `Which is the best estimate of ${a} × ${b}?`, o: four(c, [c * 10, c / 10, ra + rb, c * 2]), hint: 'Round each number to the nearest ten first.', why: `${a} ≈ ${ra} and ${b} ≈ ${rb}. ${ra} × ${rb} = ${th(c)}. (Exact: ${th(a * b)}.)` }; },
  es5b() { const a = R(12, 89) * 10 + R(1, 9), b = R(12, 89) * 10 + R(1, 9), ra = Math.round(a / 100) * 100, rb = Math.round(b / 100) * 100, c = ra + rb;
    return { q: `Round each number to the nearest hundred to estimate ${th(a)} + ${th(b)}.`, o: four(c, [c + 100, c - 100, c * 10, c + 1000]), hint: 'Look at the tens digit to round each number to the nearest hundred.', why: `${th(a)} ≈ ${th(ra)} and ${th(b)} ≈ ${th(rb)}. ${th(ra)} + ${th(rb)} = ${th(c)}. (Exact: ${th(a + b)}.)` }; },
  sd6a() { const d = R(3, 9), c = R(102, 299), n = c * d;
    return { q: `What is ${th(n)} ÷ ${d}?`, o: four(c, [c + 10, c - 10, c + 1, Math.floor(c / 10)]), hint: 'Divide one place at a time from the left, carrying any remainder.', why: `${th(n)} ÷ ${d} = ${c}. Check: ${c} × ${d} = ${th(n)}.` }; },
  sd6b() { const d = pick([4, 6, 7, 8, 9]), c = R(24, 125), n = c * d;
    return { q: `${th(n)} balloons are shared equally between ${d} cloud stations. How many does each station get?`, o: four(c, [c + 1, c - 1, c + 10, c * 2]), hint: `Work out ${th(n)} ÷ ${d}.`, why: `${th(n)} ÷ ${d} = ${c}. Check: ${c} × ${d} = ${th(n)}.` }; },
  hc7a() { for (;;) { const h = R(2, 12), a = h * R(2, 9), b = h * R(2, 9); if (a === b || gcd(a, b) !== h) continue;
    return { q: `What is the highest common factor (HCF) of ${a} and ${b}?`, o: four(h, [h * 2, a * b / h, Math.min(a, b), h / 2 === Math.floor(h / 2) ? h / 2 : h + 1, 1]), hint: `List the factors of each number and find the biggest one they share.`, why: `The biggest number that divides into both ${a} and ${b} is ${h}.` }; } },
  hc7b() { for (;;) { const a = R(3, 12), b = R(3, 15); if (a === b || a % b === 0 || b % a === 0) continue; const l = a * b / gcd(a, b);
    return { q: `Two cloud lifts leave together. One leaves every ${a} minutes and the other every ${b} minutes. After how many minutes do they next leave together?`, o: four(l, [a * b === l ? l + a : a * b, a + b, Math.max(a, b), l * 2]).map(x => x + ' min'), hint: 'Find the lowest common multiple (LCM) of the two times.', why: `Multiples of ${a}: ${[1, 2, 3, 4].map(k => a * k).join(', ')}… Multiples of ${b}: ${[1, 2, 3].map(k => b * k).join(', ')}… The first one they share is ${l}.` }; } },

  /* Lava Plains Rover */
  uf3a() { const ds = shuffle([2, 3, 4, 5, 8, 10]).slice(0, 4), ask = pick(['biggest', 'smallest']), c = ask === 'biggest' ? Math.min(...ds) : Math.max(...ds);
    return { q: `Which unit fraction is the ${ask}?`, o: [fs(1, c), ...ds.filter(d => d !== c).map(d => fs(1, d))], hint: 'More equal parts means each part is smaller.', why: `${fs(1, c)} cuts the whole into ${c} parts, ${ask === 'biggest' ? 'the fewest' : 'the most'}, so each part is the ${ask}.` }; },
  uf3b() { const d = pick([2, 3, 4, 5, 6, 8, 10]), nm = { 2: 'halves', 3: 'thirds', 4: 'quarters', 5: 'fifths', 6: 'sixths', 8: 'eighths', 10: 'tenths' }[d];
    return { q: `How many ${nm} make one whole?`, o: four(d, [d - 1, d + 1, 1, d * 2]), vis: fractionBars([{ n: 1, d }]), hint: 'The bottom number tells you how many equal parts make the whole.', why: `${d} ${nm} make a whole: ${d}/${d} = 1.` }; },
  ef4a() { const [n, d] = pick([[1, 2], [1, 3], [2, 3], [1, 4], [3, 4], [2, 5], [1, 5], [3, 5]]), k = R(2, 5), D = d * k;
    return { q: `Fill the gap: ${fs(n, d)} = ?/${D}`, o: four(n * k, [n + k, n * k + 1, D - n, n * k - 1]), hint: `What do you multiply ${d} by to get ${D}? Do the same to the top.`, why: `${d} × ${k} = ${D}, so ${n} × ${k} = ${n * k}. ${fs(n, d)} = ${fs(n * k, D)}.` }; },
  ef4b() { const [n, d] = pick([[1, 2], [1, 3], [2, 3], [3, 4], [2, 5], [1, 4]]), k = R(2, 4);
    return { q: `Which fraction is equivalent to ${fs(n, d)}?`, o: [fs(n * k, d * k), ...[[n + k, d + k], [n * k, d + k], [n + 1, d * k], [n * k + 1, d * k], [n, d * k], [n * k, d * k + 1]].filter(([a, b], i, arr) => a * d !== b * n && arr.findIndex(([x, y]) => x === a && y === b) === i).slice(0, 3).map(([a, b]) => fs(a, b))], hint: 'Multiply the top and the bottom by the same number.', why: `${fs(n, d)} × ${k}/${k} = ${fs(n * k, d * k)}.` }; },
  cf5a() { const d = pick([5, 6, 8, 10, 12]); const ns = shuffle([...Array(d - 1).keys()].map(x => x + 1)).slice(0, 4), ask = pick(['largest', 'smallest']), c = ask === 'largest' ? Math.max(...ns) : Math.min(...ns);
    return { q: `Which fraction is the ${ask}?`, o: [fs(c, d), ...ns.filter(n => n !== c).map(n => fs(n, d))], hint: 'They all have the same bottom number, so compare the tops.', why: `All are ${d}ths, so the one with the ${ask} top number, ${fs(c, d)}, is the ${ask}.` }; },
  cf5b() { const pairs = [[2, 3, 5, 6], [3, 4, 5, 8], [1, 2, 3, 8], [3, 5, 7, 10], [1, 3, 2, 9], [3, 4, 7, 12], [2, 5, 3, 10], [1, 4, 3, 8]]; const [a, b, c, d] = pick(pairs), k = d / b, big1 = a * k > c;
    const win = big1 ? fs(a, b) : fs(c, d);
    return { q: `Which is bigger: ${fs(a, b)} or ${fs(c, d)}?`, o: [win, big1 ? fs(c, d) : fs(a, b), 'They are equal.', 'You can\'t compare them.'], hint: `Change ${fs(a, b)} into ${d}ths first.`, why: `${fs(a, b)} = ${fs(a * k, d)}. ${a * k > c ? `${a * k} > ${c}` : `${c} > ${a * k}`}, so ${win} is bigger.` }; },
  fd6a() { const [n, d] = pick([[1, 2], [1, 4], [3, 4], [1, 5], [2, 5], [3, 5], [4, 5], [1, 10], [3, 10], [7, 10], [9, 10], [1, 20], [3, 20], [1, 25]]), p = n / d * 100;
    return { q: `Write ${fs(n, d)} as a percentage.`, o: four(p, [n * 10, d, n + d, 100 - p, p / 10]).map(x => x + '%'), hint: `Make the bottom number 100.`, why: `${fs(n, d)} = ${p}/100 = ${p}%.` }; },
  fd6b() { const p = pick([10, 20, 25, 30, 40, 50, 60, 70, 75, 80, 90]), [n, d] = simp(p, 100);
    return { q: `Write ${p}% as a fraction in simplest form.`, o: [fs(n, d), fs(p, 10), fs(1, p), fs(d - n > 0 ? d - n : n + 1, d)].filter((x, i, a) => a.indexOf(x) === i).concat([fs(n + 1, d + 1), fs(n, d + 10)]).slice(0, 4), hint: 'Write it over 100, then divide top and bottom by the same number.', why: `${p}% = ${p}/100 = ${fs(n, d)}.` }; },
  fm7a() { for (;;) { const a = R(1, 5), b = R(a + 1, 9), c = R(1, 5), d = R(c + 1, 9); const [n, m] = simp(a * c, b * d); if (m > 60) continue;
    const opts = [fs(n, m), fs(a + c, b + d), fs(a * d, b * c), fs(a * c, b + d)]; if (new Set(opts).size < 4) continue;
    return { q: `What is ${fs(a, b)} × ${fs(c, d)}? Give the answer in simplest form.`, o: opts, hint: 'Multiply the tops, multiply the bottoms, then simplify.', why: `${a} × ${c} = ${a * c} and ${b} × ${d} = ${b * d}. ${fs(a * c, b * d)}${a * c !== n ? ` = ${fs(n, m)}` : ''}.` }; } },
  fm7b() { const w = R(2, 9), d = pick([2, 3, 4, 5, 8]);
    return { q: `How many ${fs(1, d)} m pieces of rover cable can be cut from ${w} m of cable?`, o: four(w * d, [w + d, Math.round(w / d * 10) / 10, w * d + d, w]), hint: `How many ${fs(1, d)}s fit into 1? Then multiply by ${w}.`, why: `${w} ÷ ${fs(1, d)} = ${w} × ${d} = ${w * d} pieces.` }; },

  /* Maat Mons Climb */
  as3a() { const a = R(115, 589), b = R(106, 389), c = a + b;
    return { q: `A climber goes up ${a} m, rests, then climbs ${b} m more. How far is that altogether?`, o: four(c, [c - 10, c + 10, c - 100, c + 1]).map(x => x + ' m'), hint: 'Add the ones, then the tens, then the hundreds. Trade when a column makes 10 or more.', why: `${a} + ${b} = ${c} m.` }; },
  as3b() { const a = R(312, 899), b = R(105, a - 100), c = a - b;
    return { q: `What is ${a} − ${b}?`, o: four(c, [c + 10, c - 10, c + 100, Math.abs(Math.floor(a / 100) - Math.floor(b / 100)) * 100 + Math.abs(a % 100 - b % 100)]), hint: 'Start with the ones. If the top digit is smaller, trade from the next column.', why: `${a} − ${b} = ${c}. Check: ${c} + ${b} = ${a}.` }; },
  ag4a() { const w = R(2, 7), h = R(2, 4), cells = []; for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) cells.push([c + 1, r]);
    return { q: 'What is the area of the shaded shape?', vis: gridSq(w + 3, h + 1, cells), o: four(w * h, [2 * (w + h), w + h, w * h + w, w * h - 1]).map(x => x + ' squares'), hint: 'Count the squares in one row, then multiply by the number of rows.', why: `${w} squares in each row × ${h} rows = ${w * h} squares.` }; },
  ag4b() { for (;;) { const cells = new Set(); const n = R(5, 11); let c = 3, r = 1; cells.add(c + ',' + r); while (cells.size < n) { const [dc, dr] = pick([[1, 0], [-1, 0], [0, 1], [0, -1]]); c = Math.max(0, Math.min(7, c + dc)); r = Math.max(0, Math.min(3, r + dr)); cells.add(c + ',' + r); }
    const list = [...cells].map(s => s.split(',').map(Number));
    return { q: 'Each square is 1 square unit. What is the area of the shaded shape?', vis: gridSq(8, 4, list, '#ff7a2e'), o: four(n, [n + 1, n - 1, n + 2, n * 2]).map(x => x + ' square units'), hint: 'Count every shaded square. Tick them off as you go.', why: `There are ${n} shaded squares, so the area is ${n} square units.` }; } },
  ar5a() { const l = R(4, 15), w = R(2, 9), c = l * w;
    return { q: `A camp floor on Maat Mons is ${l} m long and ${w} m wide. What is its area?`, o: four(c, [2 * (l + w), l + w, c + l, c - w]).map(x => x + ' m²'), hint: 'Area of a rectangle = length × width.', why: `${l} × ${w} = ${c} m².` }; },
  ar5b() { const l = R(4, 12), w = R(3, 9), A = l * w;
    return { q: `A rectangle has an area of ${A} cm² and a length of ${l} cm. What is its width?`, o: four(w, [A - l, w + 1, w - 1, A / 2]).map(x => x + ' cm'), hint: 'Width = area ÷ length.', why: `${A} ÷ ${l} = ${w} cm. Check: ${l} × ${w} = ${A}.` }; },
  cs6x() { for (;;) { const A = R(8, 16), B = R(6, 12), C = R(2, A - 3), D = R(2, B - 2); const ar = A * B - C * D; if (ar <= 0) continue;
    return { q: 'A rock platform is shaped like this L. What is its area?', vis: lShape(A, B, C, D), o: four(ar, [A * B, 2 * (A + B), A * B + C * D, ar - C]).map(x => x + ' m²'), hint: 'Find the area of the whole rectangle, then subtract the missing corner.', why: `Whole rectangle: ${A} × ${B} = ${A * B} m². Missing corner: ${C} × ${D} = ${C * D} m². ${A * B} − ${C * D} = ${ar} m².` }; } },
  cs6y() { const L = R(8, 14), W = R(6, 10), l = R(2, L - 3), w = R(2, W - 3), c = L * W - l * w;
    return { q: `A rectangular deck ${L} m by ${W} m has a rectangular hole ${l} m by ${w} m for a lift shaft. What area of deck is left?`, o: four(c, [L * W, l * w, L * W + l * w, (L - l) * (W - w)]).map(x => x + ' m²'), hint: 'Area of the deck minus area of the hole.', why: `${L} × ${W} = ${L * W}. ${l} × ${w} = ${l * w}. ${L * W} − ${l * w} = ${c} m².` }; },
  ha7a() { const h = pick([2, 3, 4, 5, 7, 8, 12, 15, 2.5, 1.5]), c = h * 10000;
    return { q: `How many square metres are in ${dec(h)} hectares?`, o: four(c, [h * 1000, h * 100, h * 100000, c + 1000]).map(x => x + ' m²'), hint: '1 ha = 10,000 m².', why: `${dec(h)} × 10,000 = ${th(c)} m².` }; },
  ha7b() { for (;;) { const a = R(2, 8) * 50, b = R(2, 8) * 50, m2 = a * b; if (m2 % 5000) continue; const c = m2 / 10000;
    return { q: `A lava field is ${a} m long and ${b} m wide. What is its area in hectares?`, o: four(c, [m2 / 1000, m2 / 100000, c * 2, m2], dec).map(x => x + ' ha'), hint: 'Find the area in m², then divide by 10,000.', why: `${a} × ${b} = ${th(m2)} m². ${th(m2)} ÷ 10,000 = ${dec(c)} ha.` }; } },

  /* Lander Trail */
  co3a() { const set = [200, 100, 50, 20, 10, 5]; const coins = []; const n = R(3, 6); for (let i = 0; i < n; i++) coins.push(pick(set)); coins.sort((a, b) => b - a); const c = coins.reduce((a, b) => a + b, 0);
    const lab = x => x >= 100 ? `$${x / 100}` : `${x}c`;
    return { q: `How much money is this? ${coins.map(lab).join(' + ')}`, o: four(c, [c + 10, c - 10, c + 100, c + 5], $c), hint: 'Start with the biggest coins and count on.', why: `${coins.map(lab).join(' + ')} = ${$c(c)}.` }; },
  co3b() { const c = R(3, 40) * 10;
    return { q: `${c} cents is the same as…`, o: [$c(c), `$${c}.00`, `$${(c / 10).toFixed(2)}`, $c(c + 100)], hint: '100 cents = $1.', why: `${c}c = ${$c(c)}, because 100c = $1.` }; },
  ch4a() { const paid = pick([500, 1000, 2000]), price = R(4, paid / 5 - 4) * 5, c = paid - price;
    return { q: `A space snack costs ${$c(price)}. You pay with a ${$c(paid).replace('.00', '')} note. How much change do you get?`, o: four(c, [c + 10, c - 10, c + 100, paid - price - 5, c + 50], $c), hint: 'Count up from the price to the amount you paid.', why: `${$c(paid)} − ${$c(price)} = ${$c(c)}.` }; },
  ch4b() { const a = R(20, 300) * 5, b = R(20, 300) * 5, paid = Math.ceil((a + b) / 1000) * 1000 + (Math.random() < 0.5 ? 1000 : 0), c = paid - a - b;
    return { q: `You buy a map for ${$c(a)} and a torch for ${$c(b)}. You pay ${$c(paid).replace('.00', '')}. How much change?`, o: four(c, [c + 100, c - 100, paid - a, paid - b, c + 50], $c), hint: 'Add the prices first, then subtract from what you paid.', why: `${$c(a)} + ${$c(b)} = ${$c(a + b)}. ${$c(paid)} − ${$c(a + b)} = ${$c(c)}.` }; },
  bb5a() { const budget = pick([2000, 5000, 10000]), items = [R(150, 900) * 5, R(100, 600) * 5]; if (items[0] + items[1] >= budget) return GENS.bb5a(); const c = budget - items[0] - items[1];
    return { q: `Your budget is ${$c(budget).replace('.00', '')}. You spend ${$c(items[0])} and ${$c(items[1])}. How much of your budget is left?`, o: four(c, [c + 100, c - 100, budget - items[0], items[0] + items[1], c + 10], $c), hint: 'Add what you spent, then take it away from the budget.', why: `${$c(items[0])} + ${$c(items[1])} = ${$c(items[0] + items[1])}. ${$c(budget)} − ${$c(items[0] + items[1])} = ${$c(c)}.` }; },
  bb5b() { for (;;) { const s1 = R(1, 3), s2 = R(s1 + 1, 6), u1 = R(20, 60) * 10, u2 = u1 + pick([-1, 1]) * R(2, 8) * 10; if (u2 <= 0) continue;
    const p1 = s1 * u1, p2 = s2 * u2, best = u1 < u2 ? 'A' : 'B';
    return { q: `Which bag of rover snacks is better value? Bag A: ${s1} kg for ${$c(p1)}. Bag B: ${s2} kg for ${$c(p2)}.`, o: [`Bag ${best}`, `Bag ${best === 'A' ? 'B' : 'A'}`, 'They are the same value.', 'You can\'t tell from the prices.'], hint: 'Work out the price of 1 kg for each bag.', why: `Bag A: ${$c(p1)} ÷ ${s1} = ${$c(u1)} per kg. Bag B: ${$c(p2)} ÷ ${s2} = ${$c(u2)} per kg. Bag ${best} costs less per kg.` }; } },
  dc6a() { const pct = pick([10, 25, 50]), price = pick([20, 40, 60, 80, 120, 160, 200, 240]) * 100, save = price * pct / 100, c = price - save;
    return { q: `A model lander costs ${$c(price)}. It is on sale with ${pct}% off. What is the sale price?`, o: four(c, [save, price - pct * 100, price + save, c - save], $c), hint: `Work out ${pct}% of the price, then take it off.`, why: `${pct}% of ${$c(price)} is ${$c(save)}. ${$c(price)} − ${$c(save)} = ${$c(c)}.` }; },
  dc6b() { const pct = pick([10, 25, 50]), price = R(2, 30) * 400, save = price * pct / 100;
    return { q: `How much do you save with ${pct}% off a ${$c(price)} telescope?`, o: four(save, [price - save, pct * 100, save * 2, save / 2], $c), hint: pct === 10 ? 'Divide by 10.' : pct === 25 ? 'Divide by 4.' : 'Divide by 2.', why: `${pct}% of ${$c(price)} = ${$c(save)}.` }; },
  gs7a() { const p = R(4, 90) * 100, c = p * 11 / 10;
    return { q: `A camera costs ${$c(p)} before GST. What does it cost with 10% GST added?`, o: four(c, [p + 1000, p * 2, p / 10, p * 1.01], $c), hint: '10% of the price, added on. Or multiply by 1.1.', why: `10% of ${$c(p)} = ${$c(p / 10)}. ${$c(p)} + ${$c(p / 10)} = ${$c(c)}.` }; },
  gs7b() { const cost = R(10, 80) * 100 + pick([0, 50]), sell = cost + R(3, 40) * 100, c = sell - cost;
    return { q: `A shop buys a model lander for ${$c(cost)} and sells it for ${$c(sell)}. What is the profit?`, o: four(c, [sell + cost, c + 100, c - 100, sell], $c), hint: 'Profit = selling price − cost.', why: `${$c(sell)} − ${$c(cost)} = ${$c(c)}.` }; },
});
