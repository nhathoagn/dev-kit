import { pathToFileURL } from 'node:url';

const GIT_PUSH_RE = /\bgit\s+(?:-[^\s]+\s+)*push\b/i;
const FORCE_FLAG_RE = /(?:^|\s)(?:--force(?:-with-lease)?|-f)(?=\s|$)/i;
const PROTECTED_BRANCH_RE = /\b(?:main|master)\b/i;

/**
 * Evaluate a PreToolUse payload for `run_command` and gate `git push`.
 */
export function evaluateGitPush(payload) {
  const args = payload?.toolCall?.args ?? {};
  const cmd = String(args.CommandLine ?? args.commandLine ?? args.command ?? '').trim();

  if (!cmd || !GIT_PUSH_RE.test(cmd)) {
    return { decision: 'allow' };
  }

  if (FORCE_FLAG_RE.test(cmd) && PROTECTED_BRANCH_RE.test(cmd)) {
    return {
      decision: 'deny',
      reason:
        'Blocked by dev-kit guard-git-push: force-pushing to main/master is disallowed.',
    };
  }

  return {
    decision: 'force_ask',
    reason:
      'Human Review Gate (dev-kit): confirm changes before running git push.',
  };
}

async function readStdin() {
  let data = '';
  for await (const chunk of process.stdin) {
    data += chunk;
  }
  return data;
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  let result = { decision: 'allow' };
  try {
    const raw = await readStdin();
    if (raw.trim()) {
      result = evaluateGitPush(JSON.parse(raw));
    }
  } catch {
    result = { decision: 'allow' };
  }
  process.stdout.write(JSON.stringify(result) + '\n');
}
