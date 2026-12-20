import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import devKitGuards, { handleToolCall } from '../extensions/dev-kit-guards.mjs';
import { evaluateGeneratedFile } from './guard-generated-files.mjs';
import { evaluateGitPush } from './guard-git-push.mjs';
import { buildRulesContext } from './inject-rules.mjs';
import { evaluateCleanCode, scanCleanCode } from './nudge-clean-code.mjs';
import { validatePlugin } from './validate-plugin.mjs';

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
  assert.doesNotMatch(res.hookSpecificOutput.additionalContext, /alwaysApply/);
  assert.deepEqual(buildRulesContext('/nonexistent/AGENTS.md'), {});
});

test('inject-rules CLI handles SessionStart and malformed stdin', () => {
  const res = runHookCli('inject-rules.mjs', { hook_event_name: 'SessionStart' });
  assert.equal(res.hookSpecificOutput.hookEventName, 'SessionStart');
  assert.match(res.hookSpecificOutput.additionalContext, /Dev-Kit Engineering Rules/);

  const badRes = runHookCli('inject-rules.mjs', '{not-json');
  assert.equal(badRes.hookSpecificOutput.hookEventName, 'SessionStart');
});

test('omp extension registers tool_call and delegates to dev-kit guards', async () => {
  const registered = [];
  devKitGuards({
    on(eventName, handler) {
      registered.push([eventName, handler]);
    },
  });
  assert.equal(registered.length, 1);
  assert.equal(registered[0][0], 'tool_call');
  assert.equal(registered[0][1], handleToolCall);

  assert.equal(await handleToolCall({ toolName: 'bash', input: { command: 'git status' } }), undefined);
  assert.equal(await handleToolCall({ toolName: 'eval', input: { language: 'js', code: 'console.log("ok")' } }), undefined);
  assert.equal(await handleToolCall({ toolName: 'edit', input: { path: 'src/app.tsx' } }), undefined);
  const nestedForceBlock = await handleToolCall({
    parentToolCallId: 'parent-1',
    toolName: 'bash',
    input: { command: 'git push --force origin main' },
  });
  assert.equal(nestedForceBlock.block, true);

  const evalForceBlock = await handleToolCall({
    toolName: 'eval',
    input: { language: 'js', code: 'await sh`git push --force origin main`' },
  });
  assert.equal(evalForceBlock.block, true);
  assert.match(evalForceBlock.reason, /disallowed/);

  const pushBlock = await handleToolCall({
    toolName: 'bash',
    input: { command: 'git push origin feat/x' },
  });
  assert.equal(pushBlock.block, true);
  assert.match(pushBlock.reason, /git push/);

  const forceBlock = await handleToolCall({
    toolName: 'bash',
    input: { command: 'git push --force origin main' },
  });
  assert.equal(forceBlock.block, true);
  assert.match(forceBlock.reason, /disallowed/);

  for (const toolName of ['edit', 'write', 'ast_edit']) {
    const genBlock = await handleToolCall({
      toolName,
      input: { path: 'src/routes.gen.ts' },
    });
    assert.equal(genBlock.block, true, `Expected block for ${toolName}`);
    assert.ok(genBlock.reason);
  }

  const poBlock = await handleToolCall({
    toolName: 'edit',
    input: { file_path: 'src/locales/vi.po' },
  });
  assert.equal(poBlock.block, true);
});

test('omp extension uses confirmation UI for ask decisions', async () => {
  const confirmCalls = [];
  const approvingCtx = {
    hasUI: true,
    ui: {
      async confirm(title, message) {
        confirmCalls.push([title, message]);
        return true;
      },
    },
  };
  assert.equal(
    await handleToolCall(
      { toolName: 'bash', input: { command: 'git push origin feat/x' } },
      approvingCtx,
    ),
    undefined,
  );
  assert.equal(confirmCalls.length, 1);
  assert.match(confirmCalls[0][0], /git push/);

  assert.equal(
    await handleToolCall(
      { toolName: 'eval', input: { language: 'js', code: 'await sh`git push origin feat/x`' } },
      approvingCtx,
    ),
    undefined,
  );
  assert.equal(confirmCalls.length, 2);
  assert.match(confirmCalls[1][0], /git push/);
  for (const code of ['await d.commit("git push origin feat/x")', 'await tool.bash({command: "git push origin feat/x"})']) {
    assert.equal(await handleToolCall({ toolName: 'eval', input: { code } }, approvingCtx), undefined);
  }
  assert.equal(confirmCalls.length, 2);
  const chained = await handleToolCall({
    toolName: 'eval', input: { code: 'await sh`git push origin feat/x`; await sh`git push -f origin main`' },
  }, approvingCtx);
  assert.match(chained.reason, /disallowed/);
  assert.equal(confirmCalls.length, 2);

  const rejectingCtx = {
    hasUI: true,
    ui: {
      async confirm() {
        return false;
      },
    },
  };
  const rejected = await handleToolCall(
    { toolName: 'edit', input: { path: 'src/routes.gen.ts' } },
    rejectingCtx,
  );
  assert.equal(rejected.block, true);
  assert.match(rejected.reason, /rejected/);

  let denyConfirmations = 0;
  const denied = await handleToolCall(
    { toolName: 'bash', input: { command: 'git push --force origin main' } },
    {
      hasUI: true,
      ui: {
        async confirm() {
          denyConfirmations += 1;
          return true;
        },
      },
    },
  );
  assert.equal(denied.block, true);
  assert.equal(denyConfirmations, 0);
});

function createTempGitRepo(t, initialBranch = 'main') {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'devkit-push-'));
  t.after(() => {
    fs.rmSync(dir, { recursive: true, force: true });
  });
  execFileSync('git', ['init', '-b', initialBranch], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['config', 'user.email', 'test@example.com'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['config', 'user.name', 'Test User'], { cwd: dir, stdio: 'ignore' });
  fs.writeFileSync(path.join(dir, 'README.md'), 'init\n');
  execFileSync('git', ['add', 'README.md'], { cwd: dir, stdio: 'ignore' });
  execFileSync('git', ['commit', '-m', 'initial commit'], { cwd: dir, stdio: 'ignore' });
  return dir;
}

test('guard-git-push allows commit with main/master in message followed by feature push', () => {
  const agyRes = evaluateGitPush({
    toolCall: { args: { CommandLine: 'git commit -m "merge main" && git push origin feat/x' } },
  });
  assert.equal(agyRes.decision, 'force_ask');

  const claudeRes = evaluateGitPush({
    hook_event_name: 'PreToolUse',
    tool_name: 'Bash',
    tool_input: { command: 'git commit -m "merge main" && git push origin feat/x' },
  });
  assert.equal(claudeRes.hookSpecificOutput.permissionDecision, 'ask');

  const forceFeatureRes = evaluateGitPush({
    toolCall: {
      args: { CommandLine: 'git commit -m "merge main" && git push --force origin feat/x' },
    },
  });
  assert.equal(forceFeatureRes.decision, 'force_ask');

  const msgFlagRes = evaluateGitPush({
    toolCall: {
      args: {
        CommandLine:
          'git commit --message="sync master" && git push --force-with-lease origin feat/main',
      },
    },
  });
  assert.equal(msgFlagRes.decision, 'force_ask');
});

test('guard-git-push ignores heredoc commit bodies and non-push commands mentioning force push', () => {
  const heredocCmd = [
    'git commit -m "$(cat <<\'EOF\'',
    'chore: merge main and document git push --force origin master',
    'EOF',
    ')" && git push -u origin feat/x',
  ].join('\n');

  const heredocRes = evaluateGitPush({
    toolCall: { args: { CommandLine: heredocCmd } },
  });
  assert.equal(heredocRes.decision, 'force_ask');

  const commitOnlyAgy = evaluateGitPush({
    toolCall: { args: { CommandLine: 'git commit -m "fix git push --force origin main"' } },
  });
  assert.deepEqual(commitOnlyAgy, { decision: 'allow' });

  const commitOnlyClaude = evaluateGitPush({
    hook_event_name: 'PreToolUse',
    tool_name: 'Bash',
    tool_input: { command: 'git commit -m "fix git push --force origin main"' },
  });
  assert.deepEqual(commitOnlyClaude, {});
});

test('guard-git-push denies force push, +refspec, and HEAD:main variants targeting main/master', () => {
  const denyCommands = [
    'git push --force origin main',
    'git push origin HEAD:main --force',
    'git push origin +HEAD:main',
    'git push origin +main',
    'git push --force-with-lease origin master',
    'git push -uf origin refs/heads/main',
    'git status || git push -f origin main',
    '(git push -f origin main) 2>&1',
    'git push origin feat/x:refs/heads/main --force',
  ];

  for (const commandLine of denyCommands) {
    const agyRes = evaluateGitPush({ toolCall: { args: { CommandLine: commandLine } } });
    assert.equal(agyRes.decision, 'deny', `Expected deny for: ${commandLine}`);

    const claudeRes = evaluateGitPush({
      hook_event_name: 'PreToolUse',
      tool_name: 'Bash',
      tool_input: { command: commandLine },
    });
    assert.equal(
      claudeRes.hookSpecificOutput.permissionDecision,
      'deny',
      `Expected Claude deny for: ${commandLine}`,
    );
  }

  const safeCommands = [
    'git push origin +feat/x:feat/x',
    'git push --force origin main:feat/copy',
    'git push --force origin feat/main 2>&1',
  ];
  for (const commandLine of safeCommands) {
    const res = evaluateGitPush({ toolCall: { args: { CommandLine: commandLine } } });
    assert.equal(res.decision, 'force_ask', `Expected force_ask for: ${commandLine}`);
  }
});

test('guard-git-push inspects current branch and upstream config in real git repos', (t) => {
  const mainRepo = createTempGitRepo(t, 'main');
  assert.equal(
    evaluateGitPush({
      cwd: mainRepo,
      toolCall: { args: { CommandLine: 'git push --force' } },
    }).decision,
    'deny',
  );
  assert.equal(
    evaluateGitPush({
      cwd: mainRepo,
      toolCall: { args: { CommandLine: 'git push -f origin' } },
    }).decision,
    'deny',
  );
  assert.equal(
    evaluateGitPush({
      cwd: mainRepo,
      toolCall: { args: { CommandLine: 'git push --force origin HEAD' } },
    }).decision,
    'deny',
  );

  // Feature branch whose upstream is misconfigured to track main
  const featTrackingMainRepo = createTempGitRepo(t, 'main');
  execFileSync('git', ['checkout', '-b', 'feat/x'], {
    cwd: featTrackingMainRepo,
    stdio: 'ignore',
  });
  execFileSync('git', ['config', 'branch.feat/x.remote', 'origin'], {
    cwd: featTrackingMainRepo,
    stdio: 'ignore',
  });
  execFileSync('git', ['config', 'branch.feat/x.merge', 'refs/heads/main'], {
    cwd: featTrackingMainRepo,
    stdio: 'ignore',
  });
  assert.equal(
    evaluateGitPush({
      cwd: featTrackingMainRepo,
      toolCall: { args: { CommandLine: 'git push --force' } },
    }).decision,
    'deny',
  );
  assert.equal(
    evaluateGitPush({
      cwd: featTrackingMainRepo,
      toolCall: { args: { CommandLine: 'git push --force origin feat/x' } },
    }).decision,
    'force_ask',
  );

  // Feature branch tracking feat/x (or no upstream)
  const featRepo = createTempGitRepo(t, 'main');
  execFileSync('git', ['checkout', '-b', 'feat/x'], { cwd: featRepo, stdio: 'ignore' });
  execFileSync('git', ['config', 'branch.feat/x.remote', 'origin'], {
    cwd: featRepo,
    stdio: 'ignore',
  });
  execFileSync('git', ['config', 'branch.feat/x.merge', 'refs/heads/feat/x'], {
    cwd: featRepo,
    stdio: 'ignore',
  });
  assert.equal(
    evaluateGitPush({
      cwd: featRepo,
      toolCall: { args: { CommandLine: 'git push --force' } },
    }).decision,
    'force_ask',
  );
});

test('validate-plugin passes manifest, hook, rules size, and link consistency checks', () => {
  const res = validatePlugin();
  assert.deepEqual(res, { ok: true, errors: [] });
});

test('nudge-clean-code stays silent on clean, test, and non-source files', () => {
  assert.deepEqual(
    scanCleanCode('src/components/ui/Button.tsx', 'export function Button({ label }) { return label; }'),
    [],
  );
  assert.deepEqual(
    scanCleanCode('src/components/ui/Avatar.test.tsx', "fetch('/api/me'); try {} catch (e) {}"),
    [],
  );
  assert.deepEqual(scanCleanCode('README.md', 'fetch("/api") catch {}'), []);
});

test('nudge-clean-code detects leaf-UI coupling, empty catch, and Least Surprise writes', () => {
  const leafFindings = scanCleanCode(
    'src/components/ui/Avatar.tsx',
    "export function Avatar() { fetch('/api/me'); return null; }",
  );
  assert.equal(leafFindings.length, 1);
  assert.match(leafFindings[0], /Leaf UI/);

  assert.deepEqual(
    scanCleanCode('src/features/users/api.ts', "export async function load() { return fetch('/api/me'); }"),
    [],
  );

  const storageFindings = scanCleanCode(
    'src/shared/ui/Banner.tsx',
    "const id = localStorage.getItem('banner');",
  );
  assert.equal(storageFindings.length, 1);

  const catchFindings = scanCleanCode('src/features/users/api.ts', 'try { work(); } catch (err) {}');
  assert.equal(catchFindings.length, 1);
  assert.match(catchFindings[0], /Empty catch/);

  const dishonestFindings = scanCleanCode(
    'src/features/auth/check.ts',
    "export async function isValidUser(id) { await api.post('/seen', { id }); return true; }",
  );
  assert.equal(dishonestFindings.length, 1);
  assert.match(dishonestFindings[0], /isValidUser/);

  assert.deepEqual(
    scanCleanCode(
      'src/features/auth/check.ts',
      'export function isValidUser(user) { return Boolean(user && user.active); }',
    ),
    [],
  );
});

test('nudge-clean-code evaluates Antigravity, Claude Code, and malformed CLI payloads', () => {
  const tempRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'dev-kit-nudge-'));
  try {
    const uiDir = path.join(tempRoot, 'src', 'components', 'ui');
    fs.mkdirSync(uiDir, { recursive: true });
    const badFile = path.join(uiDir, 'Avatar.tsx');
    fs.writeFileSync(
      badFile,
      "export function Avatar() { fetch('/api/me'); try {} catch {} return null; }",
      'utf8',
    );

    const agyRes = evaluateCleanCode({ toolCall: { args: { Path: badFile } } });
    assert.equal(agyRes.decision, 'allow');
    assert.match(agyRes.message, /Leaf UI/);
    assert.match(agyRes.message, /Empty catch/);

    const claudeRes = runHookCli('nudge-clean-code.mjs', {
      hook_event_name: 'PostToolUse',
      tool_name: 'Edit',
      tool_input: { file_path: badFile },
    });
    assert.equal(claudeRes.hookSpecificOutput.hookEventName, 'PostToolUse');
    assert.match(claudeRes.hookSpecificOutput.additionalContext, /Leaf UI/);

    assert.deepEqual(runHookCli('nudge-clean-code.mjs', '{bad json'), { decision: 'allow' });
    assert.deepEqual(
      runHookCli('nudge-clean-code.mjs', '{bad json', { CLAUDE_PLUGIN_ROOT: '/tmp/dev-kit' }),
      {},
    );
  } finally {
    fs.rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('nudge-clean-code flags generic bucket filenames and ignores content-named or lib/utils files', () => {
  const flaggedPaths = [
    ['src/pages/da10/da1020/helpers/da1020-rules.ts', 'da1020-rules'],
    ['src/features/orders/order-utils.ts', 'order-utils'],
    ['src/features/orders/OrderManager.ts', 'OrderManager'],
    ['src/pages/da10/da1021/helpers/rules.ts', 'rules'],
    ['src/features/ship/ship-handler.ts', 'ship-handler'],
  ];
  for (const [filePath, expectedBaseName] of flaggedPaths) {
    const findings = scanCleanCode(filePath, 'export const ok = true;');
    assert.equal(findings.length, 1, `Expected 1 finding for ${filePath}`);
    assert.match(findings[0], new RegExp(`Generic bucket filename "${expectedBaseName}"`));
  }

  const allowedPaths = [
    'src/pages/da10/da1020/helpers/da1020-validate.ts',
    'src/pages/da10/da1020/helpers/ship-payload.ts',
    'src/lib/utils.ts',
    'scripts/inject-rules.mjs',
  ];
  for (const filePath of allowedPaths) {
    assert.deepEqual(
      scanCleanCode(filePath, 'export const ok = true;'),
      [],
      `Expected no findings for ${filePath}`,
    );
  }
});
