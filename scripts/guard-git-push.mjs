import { pathToFileURL } from 'node:url';

const GIT_PUSH_RE = /\bgit\s+(?:-[^\s]+\s+)*push\b/i;
const FORCE_FLAG_RE = /(?:^|\s)(?:--force(?:-with-lease)?|-f)(?=\s|$)/i;
const PROTECTED_BRANCH_RE = /\b(?:main|master)\b/i;

function isClaudeCodePayload(payload) {
  return Boolean(
    payload &&
      typeof payload === 'object' &&
      (payload.hook_event_name || payload.tool_input !== undefined || payload.tool_name),
  );
}

function formatDecision(payload, decision, reason) {
  if (!isClaudeCodePayload(payload)) {
    return reason ? { decision, reason } : { decision };
  }
  if (decision === 'allow') {
    return {};
  }
  return {
    hookSpecificOutput: {
      hookEventName: 'PreToolUse',
      permissionDecision: decision === 'deny' ? 'deny' : 'ask',
      permissionDecisionReason: reason,
    },
  };
}

/**
 * Evaluate a PreToolUse payload for `run_command` / `Bash` and gate `git push`.
 */
export function evaluateGitPush(payload) {
  const args = payload?.toolCall?.args ?? payload?.tool_input ?? {};
  const cmd = String(args.CommandLine ?? args.commandLine ?? args.command ?? '').trim();

  if (!cmd || !GIT_PUSH_RE.test(cmd)) {
    return formatDecision(payload, 'allow');
  }

  if (FORCE_FLAG_RE.test(cmd) && PROTECTED_BRANCH_RE.test(cmd)) {
    return formatDecision(
      payload,
      'deny',
      'Blocked by dev-kit guard-git-push: force-pushing to main/master is disallowed.',
    );
  }

  return formatDecision(
    payload,
    'force_ask',
    'Human Review Gate (dev-kit): confirm changes before running git push.',
  );
}

async function readStdin() {
  let data = '';
  for await (const chunk of process.stdin) {
    data += chunk;
  }
  return data;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const fallback = process.env.CLAUDE_PLUGIN_ROOT ? {} : { decision: 'allow' };
  let result = fallback;
  try {
    const raw = await readStdin();
    if (raw.trim()) {
      result = evaluateGitPush(JSON.parse(raw));
    }
  } catch {
    result = fallback;
  }
  process.stdout.write(JSON.stringify(result) + '\n');
}
