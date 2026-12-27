// 把全学科题库嵌入体验版单文件，并接入学习中心（幂等，可重复跑）。
//
//   node scripts/build_experience_content.mjs [体验版html路径]
//
// 数据源：src/core/content-index.js（23 科汇总，id 已加科名前缀）。
// 嵌入格式 CONTENT_COMPACT（元组压缩，约 1.2MB，单文件总大小控制在 2MB 内）：
//   每科 [key, group, stage, subject, grades[], semesters[], units[],
//     知识点 [name, gradeIdx, semIdx, unitIdx, prereqIdx[], summary, formula, examFreq],
//     题目   [kpIdx, typeCode(0选择1填空2解答), difficulty, stem, options, answer, explanation, rootCauseHint],
//     探针   [kpIdx, stem, options, answer, note, rootCauseHint, rootKpIdx],
//     深挖   [origId, title, formula, definition, why, example, misconception, kpIdx|kpIdx[], refsOrigIds[]]]
// 深挖正文 [[节点id|文字]] 在科内以 origId 引用，解码端 src/study-center.js。
// 首次运行做结构性接入（学习中心 markup/CSS、首页学段学科联动、
// 难度/错题钩子暴露、旧单题逻辑让位）；之后重跑只刷新标记间的数据与逻辑。

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { CONTENT_SUBJECTS, CONTENT_TOTALS, validateContent } from '../src/core/content-index.js';
import { CHAIN_BRIDGES, CROSS_SUBJECT_EDGES } from '../src/core/knowledge-chain.js';
import { K12KG_SUPPLEMENT } from '../src/core/k12kg-supplement.js';

const ROOT = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const HTML_PATH = process.argv[2]
  || path.join(ROOT, '..', 'your_files', 'U盘AI私教_体验版.html');

const report = validateContent();
if (!report.ok) {
  console.error('题库校验未通过，先修题库再构建：');
  report.errors.slice(0, 20).forEach((e) => console.error(' -', e));
  process.exit(1);
}

// ---------- 编码 ----------
const TYPE_CODE = { choice: 0, fill: 1, solve: 2 };
function encodeSubject(s) {
  const kpIdx = new Map(s.knowledgePoints.map((k, i) => [k.id, i]));
  const grades = [...new Set(s.knowledgePoints.map((k) => k.gradeLabel))];
  const semesters = [...new Set(s.knowledgePoints.map((k) => k.semesterLabel))];
  const units = [...new Set(s.knowledgePoints.map((k) => k.unit))];
  const strip = (t) => (typeof t === 'string' ? t.split(`[[${s.key}:`).join('[[') : t);
  return [
    s.key, s.group, s.stage, s.subject, grades, semesters, units,
    s.knowledgePoints.map((k) => [
      k.name, grades.indexOf(k.gradeLabel), semesters.indexOf(k.semesterLabel),
      units.indexOf(k.unit), k.prerequisites.map((p) => kpIdx.get(p)),
      k.summary, k.formula || '', k.examFreq == null ? '' : k.examFreq,
    ]),
    s.questions.map((q) => [
      kpIdx.get(q.kpId), TYPE_CODE[q.type], q.difficulty, q.stem, q.options,
      q.answer, q.explanation || '', q.rootCauseHint || '',
    ]),
    s.probes.map((p) => [
      kpIdx.get(p.kpId), p.stem, p.options, p.answer,
      p.explanation || p.diagnoses || p.lesson || '', p.rootCauseHint || '',
      p.rootKnowledgePointId ? kpIdx.get(p.rootKnowledgePointId) : -1,
    ]),
    s.deepdiveNodes.map((n) => [
      n.origId, n.title, n.formula || '', strip(n.definition || ''),
      strip(n.why || ''), strip(n.example || ''), strip(n.misconception || ''),
      n.kpId ? kpIdx.get(n.kpId)
        : (n.relatedKpIds || []).map((r) => kpIdx.get(r)),
      (n.refs || []).map((r) => r.slice(s.key.length + 1)),
    ]),
  ];
}
// 字符串表压缩：重复出现的长字符串（讲解/提示/干扰项模板等）抽到
// CONTENT_STRINGS，数据里以 "\u0001<下标>" 引用，单文件省约 130KB。
// 解码端 src/study-center.js 原地展开。阈值取长度>=12 且出现>=2 次，
// 更短的字符串引用本身不划算。
function internStrings(data) {
  const counts = new Map();
  const walkCount = (x) => {
    if (typeof x === 'string') {
      if (x.includes('\u0001')) throw new Error('题库字符串含保留标记 \\u0001，不能做字符串表压缩');
      if (x.length >= 12) counts.set(x, (counts.get(x) || 0) + 1);
    } else if (Array.isArray(x)) x.forEach(walkCount);
  };
  walkCount(data);
  const table = [...counts.entries()].filter(([, n]) => n >= 2).map(([str]) => str);
  const idx = new Map(table.map((str, i) => [str, i]));
  const walkReplace = (arr) => {
    for (let i = 0; i < arr.length; i++) {
      const v = arr[i];
      if (Array.isArray(v)) walkReplace(v);
      else if (typeof v === 'string' && idx.has(v)) arr[i] = '\u0001' + idx.get(v);
    }
  };
  walkReplace(data);
  return table;
}
const compactData = CONTENT_SUBJECTS.map(encodeSubject);
const stringTable = internStrings(compactData);
const compactJson = JSON.stringify(compactData);
const stringsJson = JSON.stringify(stringTable);
if (compactJson.includes('</script') || stringsJson.includes('</script')) {
  throw new Error('题库数据含 </script，不能直接内联');
}

const studyJs = fs.readFileSync(path.join(ROOT, 'src', 'study-center.js'), 'utf8');
const studyCss = fs.readFileSync(path.join(ROOT, 'src', 'study-center.css'), 'utf8');
if (studyJs.includes('</script')) throw new Error('study-center.js 含 </script');

let html = fs.readFileSync(HTML_PATH, 'utf8');
const origBytes = Buffer.byteLength(html);

function replaceBetween(startMark, endMark, replacement, label) {
  const a = html.indexOf(startMark);
  const b = html.indexOf(endMark);
  if (a < 0 || b < 0 || b < a) throw new Error(`找不到标记 ${label}: ${startMark} .. ${endMark}`);
  html = html.slice(0, a + startMark.length) + replacement + html.slice(b);
}
function patchOnce(find, replacement, label, alreadyMark) {
  if (alreadyMark && html.includes(alreadyMark)) return;
  if (!html.includes(find)) throw new Error(`接入补丁找不到原文（${label}）：${find.slice(0, 80)}`);
  html = html.replace(find, replacement);
}

// ---------- 1. 学习中心 CSS ----------
if (html.includes('/*STUDY_CSS_START*/')) {
  replaceBetween('/*STUDY_CSS_START*/', '/*STUDY_CSS_END*/', '\n' + studyCss, 'css');
} else {
  patchOnce('</style>', '/*STUDY_CSS_START*/\n' + studyCss + '/*STUDY_CSS_END*/\n</style>', 'css');
}

// ---------- 2. 学习中心 markup ----------
const studyHtml = `
 <h2>学习中心 · 全学科教材 / 练习 / 刨根问底</h2>
 <div class="sub">按人教版教材目录对齐（讲解与题目自研，不复制教材原文）· 小学 / 初中 / 高中 / 奥数 / 编程全学科可选，点知识点看讲解做 5 题，答错进探针定位终极原因</div>
 <div class="studystats" id="studyStats"></div>
 <div class="chips" id="stageChips"></div>
 <div class="chips" id="subjChips"></div>
 <div class="chips" id="gradeChips"></div>
 <div id="chainMap"></div>
 <div class="cols">
  <div>
   <h3 style="margin-bottom:10px">教材目录（年级 · 单元 · 知识点）</h3>
   <div id="units"></div>
   <button class="reportbtn" id="diagBtn">开始入学诊断测评</button>
  </div>
  <div>
   <h3 style="margin-bottom:10px">知识点讲解</h3>
   <div class="kpdetail" id="kpDetail"></div>
   <h3 style="margin-bottom:10px">练习题（每知识点 5 题）</h3>
   <div class="practice" id="practice"></div>
   <div class="feedback" id="feedback"></div>
   <div class="rootcause" id="rootcause"></div>
   <div class="deepbox" id="deepBox"></div>
  </div>
 </div>
 <div id="report" style="display:none">
  <h3 style="margin:20px 0 4px">测评报告 · 薄弱环节分析</h3>
  <div class="sub" id="reportSub"></div>
  <div class="heat" id="heat"></div>
  <div class="rank" id="rank"></div>
  <div class="plan" id="plan"></div>
 </div>
`;
if (html.includes('<!--STUDY_HTML_START-->')) {
  replaceBetween('<!--STUDY_HTML_START-->', '<!--STUDY_HTML_END-->', studyHtml, 'study html');
} else {
  const a = html.indexOf('<div class="study">');
  const b = html.indexOf('<div class="note">');
  if (a < 0 || b < 0) throw new Error('找不到旧学习中心 markup');
  html = html.slice(0, a) + '<div class="study"><!--STUDY_HTML_START-->' + studyHtml +
    '<!--STUDY_HTML_END--></div>\n' + html.slice(b);
}

// ---------- 3. 题库数据 + 学习中心逻辑 ----------
const studyBlock = '\nconst CONTENT_STRINGS=' + stringsJson + ';\nconst CONTENT_COMPACT=' + compactJson + ';\nconst CHAIN_BRIDGES=' + JSON.stringify(CHAIN_BRIDGES) + ';\nconst CROSS_SUBJECT_EDGES=' + JSON.stringify(CROSS_SUBJECT_EDGES) + ';\nconst K12KG_SUPPLEMENT=' + JSON.stringify(K12KG_SUPPLEMENT) + ';\n' + studyJs + '\n';
if (html.includes('//STUDY_JS_START')) {
  replaceBetween('//STUDY_JS_START', '//STUDY_JS_END', studyBlock, 'study js');
} else {
  const a = html.indexOf('// ===== 学习中心演示');
  const b = html.indexOf('// ===== 刨根问底演示');
  if (a < 0 || b < 0) throw new Error('找不到旧学习中心脚本');
  html = html.slice(0, a) + '//STUDY_JS_START' + studyBlock + '//STUDY_JS_END\n\n' + html.slice(b);
}

// ---------- 4. 首页学段/年级/科目联动到全学科 ----------
patchOnce(
  '<select id="homeStage"><option>小学</option><option selected>初中</option><option>高中</option></select>',
  '<select id="homeStage"><option>小学</option><option selected>初中</option><option>高中</option><option>奥数</option></select>',
  'homeStage 奥数', '<option>奥数</option></select>');
patchOnce(
  '<option>奥数</option></select>',
  '<option>奥数</option><option>编程</option></select>',
  'homeStage 编程', '<option>编程</option></select>');
// 首页简化版已无「教材练习」入口文案时跳过（学习中心仍在，入口为继续学习/更多功能）。
if (html.includes('<b>教材练习</b><span>按教材单元目录练习</span>')) {
  patchOnce('<b>教材练习</b><span>按教材单元目录练习</span>',
    '<b>教材练习</b><span>全学科目录 · 每知识点 5 题 · 答错刨根问底</span>',
    'home entry', '全学科目录 · 每知识点 5 题');
}

if (!html.includes('__studyAPI.gradesOf')) {
  const a = html.indexOf("const stageSel=document.getElementById('homeStage')");
  const b = html.indexOf('stageSel.onchange', a);
  if (a < 0 || b < 0) throw new Error('找不到首页同步代码');
  const sync = `const stageSel=document.getElementById('homeStage'),gradeSel=document.getElementById('homeGrade'),subjSel=document.getElementById('homeSubject');
 function fillGrades(){
   const grades=window.__studyAPI?__studyAPI.gradesOf(stageSel.value):[];
   const curG=gradeSel.value;
   gradeSel.innerHTML=grades.map(g=>'<option>'+g+'</option>').join('');
   gradeSel.value=grades.includes(curG)?curG:(grades[Math.min(1,grades.length-1)]||'');
   const subjects=window.__studyAPI?__studyAPI.subjectsOf(stageSel.value):[];
   const curS=subjSel.value;
   subjSel.innerHTML=subjects.map(s=>'<option>'+s+'</option>').join('');
   subjSel.value=subjects.includes(curS)?curS:(subjects[0]||'');
 }
 function syncHome(){
   fillGrades();
   curStage=stageSel.value;curSubj=subjSel.value;curGrade=gradeSel.value||'全部年级';curKpIdx=-1;answered=false;renderStudy();
   document.getElementById('mineStage').textContent=stageSel.value+' · '+gradeSel.value+' · '+subjSel.value;
 }
 `;
  html = html.slice(0, a) + sync + html.slice(b);
}

// ---------- 5. 旧逻辑让位与钩子（难度自适应/错题本/计划继续生效） ----------
patchOnce("nextBtn.textContent='下一题（按当前难度出题）';",
  "nextBtn.textContent='下一题（本知识点练习）';", 'nextBtn label', '下一题（本知识点练习）');
patchOnce('function nextQuestion(){\n  const bank=',
  'function nextQuestion(){\n  if(window.__studyNextQuestion){window.__studyNextQuestion();return}\n  const bank=',
  'nextQuestion delegate', '__studyNextQuestion){window.__studyNextQuestion');
patchOnce('if(!b||variantActive||answered)return;',
  'if(!b||variantActive||answered||window.__studyOwnsPractice)return;',
  'legacy practice guard', '__studyOwnsPractice)return');
patchOnce("function startRootCause(){rootMsg='';renderRoot('probe1')}",
  "function startRootCause(){rootMsg='';document.getElementById('rootcause').dataset.legacy='1';renderRoot('probe1')}",
  'legacy rootcause mark', "dataset.legacy='1'");
patchOnce("if(t.includes('闭环完成')&&!rootDoneFlag){",
  "if(t.includes('闭环完成')&&!rootDoneFlag&&$('rootcause').dataset.legacy==='1'){",
  'rootcause observer guard', "dataset.legacy==='1'");
patchOnce('window.__optState=()=>O;',
  'window.__tutorHooks={adapt:addapt,addMistake:addMistake,autoTask:autoTask};\n window.__optState=()=>O;',
  'tutor hooks', '__tutorHooks');

fs.writeFileSync(HTML_PATH, html);
console.log(`题库校验通过：${CONTENT_TOTALS.subjects} 科 / ${CONTENT_TOTALS.knowledgePoints} 知识点 / ` +
  `${CONTENT_TOTALS.questions} 题 / ${CONTENT_TOTALS.probes} 探针 / ${CONTENT_TOTALS.deepdiveNodes} 深挖`);
console.log(`压缩数据 ${Buffer.byteLength(compactJson)} 字节 + 字符串表 ${stringTable.length} 条 ` +
  `${Buffer.byteLength(stringsJson)} 字节；体验版 ${origBytes} -> ${Buffer.byteLength(html)} 字节 -> ${HTML_PATH}`);
