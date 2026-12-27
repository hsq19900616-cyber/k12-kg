// 把现有题库 JS 导出为 JSON，供 tools_py 质检/查环/近重复使用。
// 只读 import，不改题库 JS 与体验版。
// 用法：node tools_py/export_bank.mjs [输出路径]   （缺省 stdout）
// 输出：{subjects: CONTENT_SUBJECTS, bridges: [[fromKpId, toKpId, why]],
//        totals: CONTENT_TOTALS}
import { writeFileSync } from 'node:fs';
import { CONTENT_SUBJECTS, CONTENT_BY_KEY, CONTENT_TOTALS }
  from '../src/core/content-index.js';
import { CHAIN_BRIDGES } from '../src/core/knowledge-chain.js';

const bridges = CHAIN_BRIDGES.map(([fk, fi, tk, ti, why]) => [
  CONTENT_BY_KEY[fk].knowledgePoints[fi].id,
  CONTENT_BY_KEY[tk].knowledgePoints[ti].id,
  why || '',
]);

const payload = JSON.stringify(
  { subjects: CONTENT_SUBJECTS, bridges, totals: CONTENT_TOTALS });
const out = process.argv[2];
if (out) {
  writeFileSync(out, payload);
  console.error(`exported ${CONTENT_TOTALS.subjects} subjects, ` +
    `${CONTENT_TOTALS.knowledgePoints} KPs, ` +
    `${CONTENT_TOTALS.questions} questions, ` +
    `${CONTENT_TOTALS.probes} probes, ${bridges.length} bridges -> ${out}`);
} else {
  process.stdout.write(payload);
}
