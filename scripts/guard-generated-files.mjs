import { pathToFileURL } from 'node:url';

const GENERATED_PATTERNS = [
  /\.gen\.tsx?$/i,
  /logicType\.ts$/i,
  /(?:^|[\\/])locales[\\/]generated[\\/]/i,
  /\.po$/i,
  /(?:^|[\\/])generated[\\/]/i,
];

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
 * Evaluate a PreToolUse payload for `edit_file` / `write_file` / `Edit` / `Write` on generated files.
 */
export function evaluateGeneratedFile(payload) {
  const args = payload?.toolCall?.args ?? payload?.tool_input ?? {};
  const targetPath = String(
    args.Path ?? args.TargetFile ?? args.path ?? args.file_path ?? '',
  ).trim();

  if (!targetPath) {
    return formatDecision(payload, 'allow');
  }

  const matched = GENERATED_PATTERNS.some((re) => re.test(targetPath));
  if (matched) {
    return formatDecision(
      payload,
      'ask',
      'dev-kit guard-generated-files: this looks like an auto-generated or translation catalog file; confirm instead of hand-editing.',
    );
  }

  return formatDecision(payload, 'allow');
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
      result = evaluateGeneratedFile(JSON.parse(raw));
    }
  } catch {
    result = fallback;
  }
  process.stdout.write(JSON.stringify(result) + '\n');
}
