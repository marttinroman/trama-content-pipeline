#!/usr/bin/env bun
import { readdir, readFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join, resolve } from 'node:path';

const REQUIRED_FILES = [
  'dossier.md',
  'article.en.md',
  'article.es.md',
  'manifest.json',
  'linkedin.md',
  'youtube-script.md',
  'trama-brief-flujo.md',
  'trama-brief-3d.md',
  'trama-eval.md',
];

const FORBIDDEN_PATTERNS = [
  '/Users/',
  'waka_',
  'API_KEY=',
  'OAUTH_TOKEN=',
  'SECRET_KEY=',
  'PASSWORD=',
];

async function validateDraft(draftDir: string): Promise<string[]> {
  const errors: string[] = [];

  for (const f of REQUIRED_FILES) {
    const p = join(draftDir, f);
    if (!existsSync(p)) {
      errors.push(`Missing required file: ${f}`);
      continue;
    }
    const text = await readFile(p, 'utf8');
    if (text.trim().length === 0) {
      errors.push(`Empty file: ${f}`);
    }
    for (const bad of FORBIDDEN_PATTERNS) {
      if (text.includes(bad)) {
        errors.push(`Security guardrail: forbidden pattern "${bad}" found in ${f}`);
      }
    }
  }

  const manifestPath = join(draftDir, 'manifest.json');
  if (existsSync(manifestPath)) {
    try {
      const m = JSON.parse(await readFile(manifestPath, 'utf8')) as Record<string, any>;
      for (const key of ['slug', 'date', 'category', 'tags', 'readTime', 'media', 'title', 'summary', 'body']) {
        if (!(key in m)) errors.push(`manifest.json missing field: ${key}`);
      }
      if (typeof m.slug === 'string' && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(m.slug)) {
        errors.push(`manifest.json invalid slug: ${m.slug}`);
      }
      if (typeof m.date === 'string' && !/^\d{4}-\d{2}-\d{2}$/.test(m.date)) {
        errors.push(`manifest.json invalid date: ${m.date}`);
      }
      for (const field of ['title', 'summary', 'body', 'media']) {
        if (!m[field]?.en || !m[field]?.es) {
          errors.push(`manifest.json missing bilingual parity (en/es) in "${field}"`);
        }
      }
    } catch (err) {
      errors.push(`manifest.json invalid JSON: ${(err as Error).message}`);
    }
  }

  const enPath = join(draftDir, 'article.en.md');
  const esPath = join(draftDir, 'article.es.md');
  if (existsSync(enPath)) {
    const en = await readFile(enPath, 'utf8');
    if (!en.includes('## Sources')) errors.push('article.en.md missing "## Sources" section');
  }
  if (existsSync(esPath)) {
    const es = await readFile(esPath, 'utf8');
    if (!es.includes('## Fuentes')) errors.push('article.es.md missing "## Fuentes" section');
  }

  return errors;
}

async function main() {
  const root = resolve(import.meta.dir, '..');
  const targetArg = process.argv[2];
  const draftsRoot = join(root, 'drafts');

  const targets: string[] = [];
  if (targetArg && targetArg !== '--all') {
    targets.push(resolve(draftsRoot, targetArg));
  } else if (existsSync(draftsRoot)) {
    const entries = await readdir(draftsRoot, { withFileTypes: true });
    for (const e of entries) {
      if (e.isDirectory()) targets.push(join(draftsRoot, e.name));
    }
  }

  if (targets.length === 0) {
    console.log('[validate-draft] No drafts found to validate.');
    return;
  }

  let failed = 0;
  for (const dir of targets) {
    const errs = await validateDraft(dir);
    if (errs.length > 0) {
      failed++;
      console.error(`[FAIL] ${dir}`);
      for (const e of errs) console.error(`  - ${e}`);
    } else {
      console.log(`[OK]   ${dir}`);
    }
  }

  if (failed > 0) process.exitCode = 1;
}

main().catch((err) => {
  console.error((err as Error).message);
  process.exitCode = 1;
});
