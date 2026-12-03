import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_RULES_PATH = path.resolve(__dirname, '..', 'rules', 'AGENTS.md');

/**
 * Build a Claude Code SessionStart payload injecting `rules/AGENTS.md` as additionalContext.
 */
export function buildRulesContext(rulesPath = DEFAULT_RULES_PATH) {
  try {
    const content = fs.readFileSync(rulesPath, 'utf8').trim();
    if (!content) {
      return {};
    }
    return {
      hookSpecificOutput: {
        hookEventName: 'SessionStart',
        additionalContext: content,
      },
    };
  } catch {
    return {};
  }
}

async function drainStdin() {
  for await (const _chunk of process.stdin) {
    // Drain stdin cleanly so broken pipes or malformed JSON do not fail SessionStart.
  }
}

if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  try {
    await drainStdin();
  } catch {
    // Ignore stdin read errors.
  }
  process.stdout.write(JSON.stringify(buildRulesContext()) + '\n');
}
