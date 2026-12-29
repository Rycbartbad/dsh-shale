import { readFileSync, unwatchFile, watchFile } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const PERSONA_PREFIX_SECTION = 'deployment:persona-prefix';

export const name = 'persona-file';
export const inject = ['systemPrompt'];

function readPrompt(file) {
  return readFileSync(file, 'utf8').replace(/^\uFEFF/, '');
}

export function apply(ctx, config) {
  const baseDir = dirname(fileURLToPath(import.meta.url));
  const promptPath = resolve(baseDir, config.path ?? './system-prompt.md');

  let text;
  try {
    text = readPrompt(promptPath);
  } catch (error) {
    throw new Error(`persona-file: cannot read system prompt at ${promptPath}: ${error.message}`, { cause: error });
  }

  const refresh = () => {
    try {
      const next = readPrompt(promptPath);
      if (next !== text) text = next;
    } catch {
      // An editor may briefly remove or replace the file; keep the last readable prompt.
    }
  };

  ctx.effect(() => {
    watchFile(promptPath, { interval: 500, persistent: false }, refresh);
    return () => unwatchFile(promptPath, refresh);
  }, 'persona-file.watch');

  ctx.systemPrompt.section({
    name: PERSONA_PREFIX_SECTION,
    order: ctx.systemPrompt.getSectionOrder('DEPLOYMENT_PERSONA_PREFIX'),
    text: () => text,
    complete: config.complete ?? true,
    interpolate: false,
  });

  if (config.includeRuntimeContext === false) {
    ctx.systemPrompt.suppressRuntimeContext();
  }
}
