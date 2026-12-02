import { pathToFileURL } from 'node:url';

const GENERATED_PATTERNS = [
  /\.gen\.tsx?$/i,
  /logicType\.ts$/i,
  /(?:^|[\\/])locales[\\/]generated[\\/]/i,
  /\.po$/i,
  /(?:^|[\\/])generated[\\/]/i,
];

/**
 * Evaluate a PreToolUse payload for `edit_file` / `write_file` on generated files.
 */
export function evaluateGeneratedFile(payload) {
  const args = payload?.toolCall?.args ?? {};
  const targetPath = String(args.Path ?? args.path ?? args.file_path ?? '').trim();

  if (!targetPath) {
    return { decision: 'allow' };
  }

  const matched = GENERATED_PATTERNS.some((re) => re.test(targetPath));
  if (matched) {
    return {
      decision: 'ask',
      reason:
        'dev-kit guard-generated-files: this looks like an auto-generated or translation catalog file; confirm instead of hand-editing.',
    };
  }

  return { decision: 'allow' };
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
      result = evaluateGeneratedFile(JSON.parse(raw));
    }
  } catch {
    result = { decision: 'allow' };
  }
  process.stdout.write(JSON.stringify(result) + '\n');
}
