// Adapter layer over vendored upstream code in ./vendor (verbatim files,
// licenses kept beside them; see vendor/NOTICE.md). Nothing here reimplements
// the upstream logic: OpenMAIC prompts are loaded by OpenMAIC's own loader,
// OpenLingo SRS is OpenLingo's calculateNextReview, DeepTutor mastery and
// StoryCraft prompt/parse run their Python via vendor_bridge.py.
import fs from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { buildPrompt } from './vendor/openmaic/generation/src/prompts/loader.js';
import { formatAgentsForPrompt } from './vendor/openmaic/generation/src/prompt-formatters.js';
import { calculateNextReview } from './vendor/openlingo/srs.js';
import { CHAT_SYSTEM_PROMPT } from './vendor/openlingo/prompts/chat-system.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const VENDOR = path.join(HERE, 'vendor');

export const VENDOR_MODULES = [
  { project: 'OpenMAIC', repo: 'THU-MAIC/OpenMAIC', commit: 'd7b831d', license: 'MIT',
    wired: 'generation prompt loader + templates + prompt-formatters (classroom)' },
  { project: 'DeepTutor', repo: 'HKUDS/DeepTutor', commit: '514d192', license: 'Apache-2.0',
    wired: 'learning/mastery.py compute_mastery (/brain/mastery)' },
  { project: 'VisualLearning.Skill', repo: 'andrewalumkal/VisualLearning.Skill', commit: '14799af', license: 'MIT',
    wired: 'SKILL.md loaded into animation/visual generation' },
  { project: 'Math-To-Manim', repo: 'HarleyCoops/Math-To-Manim', commit: '22a0681', license: 'MIT',
    wired: 'prime/charter.py PRIME_SYSTEM_CHARTER (animation)' },
  { project: 'StoryCraft', repo: 'cn-vhql/StoryCraft', commit: '89c91ec', license: 'MIT',
    wired: 'TextGenerator._build_prompt/_parse_response (story_text)' },
  { project: 'OpenLingo', repo: 'pretzelai/openlingo', commit: '88b1408', license: 'MIT',
    wired: 'lib/srs.ts calculateNextReview (/brain/srs) + chat-system prompt (lingo_turn)' },
];

/** OpenMAIC's own buildPrompt over its vendored templates/snippets. */
export function openmaicPrompt(promptId, variables = {}) {
  const built = buildPrompt(promptId, {
    hasSourceImages: false, imageEnabled: false, mediaEnabled: false,
    videoEnabled: false, generatedImageEnabled: false,
    generatedVideoEnabled: false, imageElementEnabled: false,
    ...variables,
  });
  if (!built) throw new Error(`OpenMAIC template not vendored: ${promptId}`);
  return built;
}

export { formatAgentsForPrompt };

/** OpenLingo SM-2, verbatim. quality 0..5. */
export function srsNext(state, quality) {
  const q = Math.min(5, Math.max(0, Math.round(Number(quality) || 0)));
  const r = calculateNextReview({
    easeFactor: Number(state?.easeFactor) || 2.5,
    interval: Math.max(0, Number(state?.interval) || 0),
    repetitions: Math.max(0, Math.floor(Number(state?.repetitions) || 0)),
    status: ['new', 'learning', 'review'].includes(state?.status) ? state.status : 'new',
  }, q);
  return { ...r, nextReviewAt: r.nextReviewAt.toISOString() };
}

/** OpenLingo chat tutor system prompt with its {placeholders} filled. */
export function lingoSystem({ nativeLanguage = '中文', targetLanguage = 'English', memory = '' } = {}) {
  return CHAT_SYSTEM_PROMPT.defaultTemplate
    .replaceAll('{current_date}', new Date().toISOString().slice(0, 10))
    .replaceAll('{memory}', memory || '(no memory yet)')
    .replaceAll('{native_language}', nativeLanguage)
    .replaceAll('{target_language}', targetLanguage)
    .replaceAll('{exercise_syntax}', '(exercises are returned as structured JSON by the adapter)');
}

let _visualSkill = null;
/** VisualLearning.Skill SKILL.md body (frontmatter stripped). */
export function visualSkill() {
  if (_visualSkill === null) {
    const raw = fs.readFileSync(path.join(VENDOR, 'visuallearning', 'SKILL.md'), 'utf8');
    _visualSkill = raw.replace(/^---[\s\S]*?---\s*/, '');
  }
  return _visualSkill;
}

/** Run a vendored Python module op via vendor_bridge.py. */
export function pyBridge(op, args = {}, { python = process.env.PYTHON_BIN || 'python3', timeoutMs = 15000 } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(python, [path.join(HERE, 'vendor_bridge.py')], {
      stdio: ['pipe', 'pipe', 'pipe'],
    });
    let out = '', err = '';
    const timer = setTimeout(() => { child.kill('SIGKILL'); reject(new Error(`vendor_bridge ${op} timeout`)); }, timeoutMs);
    child.stdout.on('data', (d) => { out += d; });
    child.stderr.on('data', (d) => { err += d; });
    child.on('error', (e) => { clearTimeout(timer); reject(e); });
    child.on('close', (code) => {
      clearTimeout(timer);
      let parsed;
      try { parsed = JSON.parse(out); } catch {
        return reject(new Error(`vendor_bridge ${op} bad output: ${err.slice(0, 200)}`));
      }
      if (code !== 0 || parsed.error) return reject(new Error(parsed.error || `vendor_bridge ${op} exit ${code}`));
      resolve(parsed);
    });
    child.stdin.end(JSON.stringify({ op, args }));
  });
}

export const deeptutorMastery = async (attempts) =>
  (await pyBridge('mastery', { attempts })).mastery;
export const storycraftPrompt = async (args) =>
  (await pyBridge('story_prompt', args)).prompt;
export const manimCharter = async () =>
  (await pyBridge('manim_charter')).charter;
