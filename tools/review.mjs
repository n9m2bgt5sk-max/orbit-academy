// Builds REVIEW.md (questions to check) and QUESTIONS.md (every written question with its answer).
import { POOL, LESSONS, ZONES } from '../js/content/index.js';
import { GENS, MATHS_LESSONS } from '../js/content/maths.js';
import fs from 'fs';
const plain = s => String(s).replace(/\[\[\w\w:([^\]]+)\]\]/g, '$1');
const items = [];
POOL.forEach(q => q.flag && items.push({ where: `Question (${q.subj}, ${q.year ? 'Year ' + q.year : 'all years'})`, q: q.q, a: q.o[0], flag: q.flag }));
Object.entries(LESSONS).forEach(([id, L]) => { (L.tryQs || []).forEach(t => t.flag && items.push({ where: `Practice question in lesson "${L.title}"`, q: t.q, a: t.o[0], flag: t.flag })); if (L.flag) items.push({ where: `Lesson "${L.title}"`, q: '(whole lesson)', a: '', flag: L.flag }); });
// group language flags
const byFlag = {}; items.forEach(i => (byFlag[i.flag] ||= []).push(i));
let md = `# Orbit Academy: questions to review\n\nGolden rule: anything the author is not 100% sure of is listed here. Maths questions are generated and their answers are calculated by code, so they are not listed.\n\n`;
let n = 0;
for (const [flag, list] of Object.entries(byFlag)) {
  md += `## ${++n}. ${flag}\n\n`;
  list.slice(0, list.length > 6 ? 3 : list.length).forEach(i => { md += `- ${i.where}: "${plain(i.q)}" Answer: **${plain(i.a)}**\n`; });
  if (list.length > 6) md += `- …and ${list.length - 3} more ${list[0].where.includes('language') ? 'language ' : ''}items with the same note (see QUESTIONS.md).\n`;
  md += '\n';
}
md += `## ${++n}. Curriculum year placement\n\nEach lesson names the Australian Curriculum v9 strand it teaches, but the exact year placement of each topic was written from the author's knowledge, not checked line by line against the official v9 content descriptions. Please glance down the table below and flag any topic that looks like it belongs in a different year.\n\n`;
for (const z of Object.values(ZONES)) {
  md += `### ${z.emoji} ${z.name}\n\n| Year | Lessons |\n|---|---|\n`;
  for (const y of [3, 4, 5, 6, 7]) { const ls = Object.values(LESSONS).filter(l => l.year === y && (l.zone || 'reef') === z.id); md += `| ${y} | ${ls.map(l => `${l.title} (${l.subj === 'hass' ? 'HASS' : l.subj === 'digital' ? 'Digital Tech' : l.subj[0].toUpperCase() + l.subj.slice(1)})`).join('; ')} |\n`; }
  md += '\n';
}
md += `\n## How to report a problem while playing\n\nEvery question has a small "This looks wrong" link. Reports are listed in Settings, under "This looks wrong" reports.\n`;
fs.writeFileSync('REVIEW.md', md);
// full list
let qm = `# Orbit Academy: every written question\n\nThe first answer listed is the correct one (the game shuffles them). Maths questions are generated with new numbers each time; one example of each type is shown.\n\n`;
for (const y of [3, 4, 5, 6, 7]) {
  qm += `## Year ${y}\n\n`;
  Object.values(MATHS_LESSONS).filter(l => l.year === y).forEach(l => l.gens.forEach(g => { const q = GENS[g](); qm += `- **Maths (example, ${l.title})**: ${q.q} → **${q.o[0]}**. ${q.why}\n`; }));
  POOL.filter(q => q.year === y).forEach(q => { qm += `- **${q.subj}**${q.flag ? ' ⚠️' : ''}: ${q.psg ? '_[passage]_ ' : ''}${plain(q.q)} → **${plain(q.o[0])}** (others: ${q.o.slice(1).map(plain).join(', ')})\n`; });
  qm += '\n';
}
qm += `## Languages (all years)\n\n`;
POOL.filter(q => q.subj === 'language').forEach(q => { qm += `- **${q.lang}**${q.flag ? ' ⚠️' : ''}: ${plain(q.q)} → **${plain(q.o[0])}**\n`; });
qm += `\n## Reading passages\n\n`;
[...new Set(POOL.filter(q => q.psg).map(q => q.year + '|' + q.psg))].forEach(x => { const [y, p] = x.split('|'); qm += `**Year ${y}:** ${p}\n\n`; });
fs.writeFileSync('QUESTIONS.md', qm);
console.log('flag groups', Object.keys(byFlag).length, 'items', items.length);
