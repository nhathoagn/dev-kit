import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { evaluateGeneratedFile } from './guard-generated-files.mjs';
import { evaluateGitPush } from './guard-git-push.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function runHookCli(scriptName, payloadOrRaw) {
  const input =
    typeof payloadOrRaw === 'string' ? payloadOrRaw : JSON.stringify(payloadOrRaw);
  const out = execFileSync('node', [path.join(__dirname, scriptName)], {
    input,
    encoding: 'utf8',
  });
  return JSON.parse(out.trim());
}

test('guard-git-push allows non-push commands', () => {
  assert.deepEqual(
    evaluateGitPush({ toolCall: { args: { CommandLine: 'git status' } } }),
    { decision: 'allow' },
  );
  assert.deepEqual(
    evaluateGitPush({ toolCall: { args: { CommandLine: 'pnpm test' } } }),
    { decision: 'allow' },
  );
});

test('guard-git-push forces ask on normal git push', () => {
  const res = evaluateGitPush({
    toolCall: { args: { CommandLine: 'git push origin feat/new-ui' } },
  });
  assert.equal(res.decision, 'force_ask');
  assert.ok(res.reason);
});

test('guard-git-push denies force push to main or master', () => {
  const resMain = evaluateGitPush({
    toolCall: { args: { CommandLine: 'git push --force origin main' } },
  });
  assert.equal(resMain.decision, 'deny');

  const resMaster = evaluateGitPush({
    toolCall: { args: { CommandLine: 'git push -f origin master' } },
  });
  assert.equal(resMaster.decision, 'deny');
});

test('guard-git-push CLI handles valid and malformed stdin', () => {
  assert.equal(
    runHookCli('guard-git-push.mjs', {
      toolCall: { args: { CommandLine: 'git push origin dev' } },
    }).decision,
    'force_ask',
  );
  assert.deepEqual(runHookCli('guard-git-push.mjs', 'not-valid-json'), {
    decision: 'allow',
  });
});

test('guard-generated-files allows normal source files', () => {
  assert.deepEqual(
    evaluateGeneratedFile({
      toolCall: { args: { Path: '/repo/src/features/auth/login.tsx' } },
    }),
    { decision: 'allow' },
  );
});

test('guard-generated-files asks before editing generated or translation files', () => {
  const targets = [
    '/repo/src/generated/graphql.ts',
    '/repo/frontend/src/scenes/cohorts/cohortLogicType.ts',
    '/repo/src/routes.gen.ts',
    '/repo/src/locales/generated/en.ts',
    '/repo/src/locales/vi.po',
  ];
  for (const target of targets) {
    const res = evaluateGeneratedFile({ toolCall: { args: { Path: target } } });
    assert.equal(res.decision, 'ask', `Expected ask for ${target}`);
    assert.ok(res.reason);
  }
});

test('guard-generated-files CLI handles valid and malformed stdin', () => {
  assert.equal(
    runHookCli('guard-generated-files.mjs', {
      toolCall: { args: { Path: '/repo/src/api.gen.tsx' } },
    }).decision,
    'ask',
  );
  assert.deepEqual(runHookCli('guard-generated-files.mjs', '{bad json'), {
    decision: 'allow',
  });
});
