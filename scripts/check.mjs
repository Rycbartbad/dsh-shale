#!/usr/bin/env node
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const read = (file) => readFileSync(resolve(root, file), 'utf8');

const pkg = JSON.parse(read('package.json'));
assert.equal(pkg.name, 'dsh-shale');
assert.equal(pkg.type, 'module');
assert.equal(pkg.dsh?.bundle?.patch, './cordis.patch.yml');
assert.equal(pkg.exports?.['./persona-file.mjs'], './persona-file.mjs');
assert.equal(pkg.exports?.['./icon'], './assets/icon.svg');
assert.equal(pkg.exports?.['./package.json'], './package.json');

for (const file of [
  'cordis.patch.yml',
  'persona-file.mjs',
  'prompt/system-prompt.md',
  'locale/en.json',
  'locale/zh.json',
  'assets/icon.svg',
  'AGENTS.md',
  'README.md',
  'LICENSE',
]) {
  assert.ok(existsSync(resolve(root, file)), `missing required file: ${file}`);
}

for (const file of pkg.files) {
  if (file.includes('*')) continue;
  assert.ok(existsSync(resolve(root, file)), `files entry missing: ${file}`);
}

for (const file of ['locale/en.json', 'locale/zh.json']) {
  const locale = JSON.parse(read(file));
  assert.equal(locale.meta?.title, 'Shale 模式');
  assert.ok(locale.meta?.description?.includes('prompt/system-prompt.md'));
}

const patch = read('cordis.patch.yml');
assert.match(patch, /^\s*- id: preset-shale$/m);
assert.match(patch, /^\s*id: shale$/m);
assert.match(patch, /^\s*name: Shale 模式$/m);
assert.match(patch, /'dsh-shale\/persona-file\.mjs'/);
assert.match(patch, /path: '\.\/prompt\/system-prompt\.md'/);

const agents = read('AGENTS.md');
for (const token of ['prompt/system-prompt.md', 'persona-file.mjs', 'cordis.patch.yml']) {
  assert.ok(agents.includes(token), `AGENTS.md should mention ${token}`);
}

const mod = await import(`${pathToFileURL(resolve(root, 'persona-file.mjs')).href}?check=${Date.now()}`);
assert.equal(mod.name, 'persona-file');
assert.deepEqual(mod.inject, ['systemPrompt']);
assert.equal(typeof mod.apply, 'function');

let section = null;
let suppressed = false;
let cleanup = null;
const ctx = {
  systemPrompt: {
    getSectionOrder: () => 1,
    section: (value) => {
      section = value;
    },
    suppressRuntimeContext: () => {
      suppressed = true;
    },
  },
  effect: (fn) => {
    const dispose = fn();
    if (typeof dispose === 'function') cleanup = dispose;
  },
};

try {
  mod.apply(ctx, { path: './prompt/system-prompt.md', complete: true, includeRuntimeContext: false });
  const prompt = read('prompt/system-prompt.md').replace(/^\uFEFF/, '');
  assert.ok(prompt.length > 100, 'prompt is unexpectedly short');
  assert.ok(section, 'persona section was not registered');
  assert.equal(section.name, 'deployment:persona-prefix');
  assert.equal(section.complete, true);
  assert.equal(section.interpolate, false);
  assert.equal(section.text(), prompt);
  assert.equal(suppressed, true);
} finally {
  cleanup?.();
}

console.log(`[check] OK: ${pkg.name}@${pkg.version}, preset shale, prompt ${read('prompt/system-prompt.md').length} chars`);
