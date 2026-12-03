import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import devKitGuards, { handleToolCall } from '../extensions/dev-kit-guards.mjs';
import { evaluateGeneratedFile } from './guard-generated-files.mjs';
import { evaluateGitPush } from './guard-git-push.mjs';
import { buildRulesContext } from './inject-rules.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function runHookCli(scriptName, payloadOrRaw, extraEnv) {
  const input =
    typeof payloadOrRaw === 'string' ? payloadOrRaw : JSON.stringify(payloadOrRaw);
  const out = execFileSync('node', [path.join(__dirname, scriptName)], {
    input,
    encoding: 'utf8',
    env: extraEnv ? { ...process.env, ...extraEnv } : process.env,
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

test('guard-git-push handles Claude Code Bash payloads', () => {
  assert.deepEqual(
    evaluateGitPush({
      hook_event_name: 'PreToolUse',
      tool_name: 'Bash',
      tool_input: { command: 'git status' },
    }),
    {},
  );

  const pushRes = evaluateGitPush({
    hook_event_name: 'PreToolUse',
    tool_name: 'Bash',
    tool_input: { command: 'git push origin feat/new-ui' },
  });
  assert.equal(pushRes.hookSpecificOutput.hookEventName, 'PreToolUse');
  assert.equal(pushRes.hookSpecificOutput.permissionDecision, 'ask');
  assert.ok(pushRes.hookSpecificOutput.permissionDecisionReason);

  for (const branch of ['main', 'master']) {
    const forceRes = evaluateGitPush({
      hook_event_name: 'PreToolUse',
      tool_name: 'Bash',
      tool_input: { command: `git push --force origin ${branch}` },
    });
    assert.equal(forceRes.hookSpecificOutput.hookEventName, 'PreToolUse');
    assert.equal(forceRes.hookSpecificOutput.permissionDecision, 'deny');
    assert.ok(forceRes.hookSpecificOutput.permissionDecisionReason);
  }
});

test('guard-generated-files handles Claude Code Edit and Write payloads', () => {
  assert.deepEqual(
    evaluateGeneratedFile({
      hook_event_name: 'PreToolUse',
      tool_name: 'Edit',
      tool_input: { file_path: '/repo/src/app.tsx' },
    }),
    {},
  );

  const genRes = evaluateGeneratedFile({
    hook_event_name: 'PreToolUse',
    tool_name: 'Write',
    tool_input: { file_path: '/repo/src/routes.gen.ts' },
  });
  assert.equal(genRes.hookSpecificOutput.hookEventName, 'PreToolUse');
  assert.equal(genRes.hookSpecificOutput.permissionDecision, 'ask');
  assert.ok(genRes.hookSpecificOutput.permissionDecisionReason);
});

test('guard CLIs handle Claude Code stdin and CLAUDE_PLUGIN_ROOT fallback', () => {
  const pushCliRes = runHookCli('guard-git-push.mjs', {
    hook_event_name: 'PreToolUse',
    tool_name: 'Bash',
    tool_input: { command: 'git push origin dev' },
  });
  assert.equal(pushCliRes.hookSpecificOutput.permissionDecision, 'ask');

  const genCliRes = runHookCli('guard-generated-files.mjs', {
    hook_event_name: 'PreToolUse',
    tool_name: 'Write',
    tool_input: { file_path: '/repo/src/routes.gen.ts' },
  });
  assert.equal(genCliRes.hookSpecificOutput.permissionDecision, 'ask');

  assert.deepEqual(
    runHookCli('guard-git-push.mjs', 'not-valid-json', { CLAUDE_PLUGIN_ROOT: '/tmp/dev-kit' }),
    {},
  );
  assert.deepEqual(
    runHookCli('guard-generated-files.mjs', '{bad json', { CLAUDE_PLUGIN_ROOT: '/tmp/dev-kit' }),
    {},
  );
});

test('inject-rules builds SessionStart additionalContext from rules/AGENTS.md', () => {
  const res = buildRulesContext();
  assert.equal(res.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(res.hookSpecificOutput.additionalContext, /Dev-Kit Engineering Rules/);
  assert.match(res.hookSpecificOutput.additionalContext, /Rule of Two/);
  assert.deepEqual(buildRulesContext('/nonexistent/AGENTS.md'), {});
});

test('inject-rules CLI handles SessionStart and malformed stdin', () => {
  const res = runHookCli('inject-rules.mjs', { hook_event_name: 'SessionStart' });
  assert.equal(res.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(res.hookSpecificOutput.additionalContext, /Dev-Kit Engineering Rules/);

  const badRes = runHookCli('inject-rules.mjs', '{not-json');
  assert.equal(badRes.hookSpecificOutput.hookEventName, 'SessionStart');
});

test('omp extension registers tool_call and delegates to dev-kit guards', () => {
  const registered = [];
  devKitGuards({
    on(eventName, handler) {
      registered.push([eventName, handler]);
    },
  });
  assert.equal(registered.length, 1);
  assert.equal(registered[0][0], 'tool_call');
  assert.equal(registered[0][1], handleToolCall);

  assert.equal(handleToolCall({ toolName: 'bash', input: { command: 'git status' } }), undefined);
  assert.equal(handleToolCall({ toolName: 'edit', input: { path: 'src/app.tsx' } }), undefined);
  assert.equal(
    handleToolCall({
      parentToolCallId: 'parent-1',
      toolName: 'bash',
      input: { command: 'git push --force origin main' },
    }),
    undefined,
  );

  const pushBlock = handleToolCall({
    toolName: 'bash',
    input: { command: 'git push origin feat/x' },
  });
  assert.equal(pushBlock.block, true);
  assert.match(pushBlock.reason, /git push/);

  const forceBlock = handleToolCall({
    toolName: 'bash',
    input: { command: 'git push --force origin main' },
  });
  assert.equal(forceBlock.block, true);
  assert.match(forceBlock.reason, /disallowed/);

  for (const toolName of ['edit', 'write', 'ast_edit']) {
    const genBlock = handleToolCall({
      toolName,
      input: { path: 'src/routes.gen.ts' },
    });
    assert.equal(genBlock.block, true, `Expected block for ${toolName}`);
    assert.ok(genBlock.reason);
  }

  const poBlock = handleToolCall({
    toolName: 'edit',
    input: { file_path: 'src/locales/vi.po' },
  });
  assert.equal(poBlock.block, true);
});
