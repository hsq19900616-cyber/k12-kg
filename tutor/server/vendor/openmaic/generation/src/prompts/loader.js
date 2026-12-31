// Transpiled from vendored TypeScript (types stripped only) for Node without type-stripping. Source: loader.ts
import { interactiveLibraryPrompt, interactiveLibraryUrl } from '../interactive-libraries.js';
import { readFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { formatOutlineAspectRatios } from '../outline-types.js';
const DEFAULT_PROMPTS_DIR = resolve(dirname(fileURLToPath(import.meta.url)), '../..');
const PROMPT_VARIABLE_DEFAULTS = {
    'requirements-to-outlines': {
        videoAspectRatios: formatOutlineAspectRatios()
    },
    'pbl-actions': {
        projectSummary: '(No generated milestones are available; introduce the project topic without inventing any.)'
    }
};
function isMissingFileError(error) {
    return typeof error === 'object' && error !== null && 'code' in error && error.code === 'ENOENT';
}
export function loadSnippet(snippetId, promptsDir = DEFAULT_PROMPTS_DIR) {
    const snippetPath = join(promptsDir, 'snippets', `${snippetId}.md`);
    try {
        return readFileSync(snippetPath, 'utf-8').trim().replace('{{interactiveLibraryAllowlist}}', interactiveLibraryPrompt());
    } catch  {
        throw new Error(`Snippet not found: ${snippetId}`);
    }
}
export function processSnippets(template, promptsDir = DEFAULT_PROMPTS_DIR) {
    return template.replace(/\{\{snippet:(\w[\w-]*)\}\}/g, (_, snippetId)=>{
        return loadSnippet(snippetId, promptsDir);
    });
}
export function processConditionalBlocks(template, conditions) {
    return template.replace(/\{\{#if (\w+)\}\}([\s\S]*?)\{\{\/if\}\}/g, (_, conditionName, content)=>{
        return conditions[conditionName] ? content : '';
    });
}
export function loadPrompt(promptId, promptsDir = DEFAULT_PROMPTS_DIR) {
    const promptDir = join(promptsDir, 'templates', promptId);
    const systemPath = join(promptDir, 'system.md');
    let systemPrompt;
    try {
        systemPrompt = readFileSync(systemPath, 'utf-8').trim();
    } catch (error) {
        if (isMissingFileError(error)) return null;
        throw error;
    }
    systemPrompt = processSnippets(systemPrompt, promptsDir);
    const userPath = join(promptDir, 'user.md');
    let userPromptTemplate = '';
    try {
        userPromptTemplate = readFileSync(userPath, 'utf-8').trim();
    } catch (error) {
        if (!isMissingFileError(error)) throw error;
    }
    userPromptTemplate = processSnippets(userPromptTemplate, promptsDir);
    systemPrompt = systemPrompt.replaceAll('{{threeModuleUrl}}', interactiveLibraryUrl('three')).replaceAll('{{threeAddonsUrl}}', interactiveLibraryUrl('three', 'examples/jsm/'));
    return {
        id: promptId,
        systemPrompt,
        userPromptTemplate
    };
}
export function interpolateVariables(template, variables) {
    return template.replace(/\{\{(\w+)\}\}/g, (match, key)=>{
        const value = variables[key];
        if (value === undefined) return match;
        if (typeof value === 'object') return JSON.stringify(value, null, 2);
        return String(value);
    });
}
function applyPromptVariableDefaults(promptId, variables) {
    const defaults = PROMPT_VARIABLE_DEFAULTS[promptId];
    if (!defaults) return variables;
    const resolved = {
        ...variables
    };
    for (const [key, value] of Object.entries(defaults)){
        if (resolved[key] === undefined) resolved[key] = value;
    }
    return resolved;
}
export function buildPrompt(promptId, variables, promptsDir = DEFAULT_PROMPTS_DIR) {
    const prompt = loadPrompt(promptId, promptsDir);
    if (!prompt) return null;
    const resolvedVariables = applyPromptVariableDefaults(promptId, variables);
    return {
        system: interpolateVariables(processConditionalBlocks(prompt.systemPrompt, resolvedVariables), resolvedVariables),
        user: interpolateVariables(processConditionalBlocks(prompt.userPromptTemplate, resolvedVariables), resolvedVariables)
    };
}
