import fs from 'node:fs';
import { pathToFileURL } from 'node:url';

const MAX_SCAN_BYTES = 256 * 1024;
const SOURCE_EXT_RE = /\.(?:ts|tsx|js|jsx|mjs|cjs)$/i;
const SKIP_PATH_RE = /(?:\.test\.|\.spec\.|[\\/]__tests__[\\/]|\.gen\.tsx?$|logicType\.ts$)/i;
const LEAF_UI_PATH_RE = /(?:^|\/)(?:components|shared)\/ui\//i;
const LEAF_UI_VOLATILE_RE = /\b(?:fetch\s*\(|(?:localStorage|sessionStorage)\.)/;
const EMPTY_CATCH_RE = /\bcatch\s*(?:\([^)]*\))?\s*\{\s*\}/;
const HONEST_READ_DECL_RE =
  /(?:^|[\n;])\s*(?:export\s+)?(?:async\s+)?(?:function\s+((?:is|has|check|get)[A-Z]\w*)\s*\([^)]*\)\s*\{|(?:const|let)\s+((?:is|has|check|get)[A-Z]\w*)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>\s*\{)/g;
const WRITE_EFFECT_RE =
  /(?:localStorage|sessionStorage)\.setItem\s*\(|\.\s*(?:post|put|patch|delete|mutate)\s*\(/;
const FE_SOURCE_PATH_RE = /(?:^|\/)(?:src|app|pages|features|modules|screens|helpers)\//i;
const ALLOWED_LIB_UTILS_RE = /(?:^|\/)(?:lib|shared)\/utils\.(?:ts|tsx|js|jsx)$/i;
const BARE_BUCKET_NAME_RE = /^(?:rules|helpers?|utils?|common|misc|manager|handler|process|data)$/i;
const SEPARATED_BUCKET_SUFFIX_RE =
  /[-_](?:rules|helpers?|utils?|common|misc|manager|handler|process|data)$/i;
const CAMEL_BUCKET_SUFFIX_RE = /(?:Rules|Helpers?|Utils?|Common|Misc|Manager|Handler|Process|Data)$/;

function isClaudeCodePayload(payload) {
  return Boolean(
    payload &&
      typeof payload === 'object' &&
      (payload.hook_event_name || payload.tool_input !== undefined || payload.tool_name),
  );
}

function formatResult(payload, findings) {
  const claude = isClaudeCodePayload(payload);
  if (findings.length === 0) {
    return claude ? {} : { decision: 'allow' };
  }
  const message = `dev-kit clean-code nudge:\n- ${findings.join('\n- ')}`;
  if (!claude) {
    return { decision: 'allow', message };
  }
  return {
    hookSpecificOutput: {
      hookEventName: 'PostToolUse',
      additionalContext: message,
    },
  };
}

function extractBraceBody(source, openBraceIndex) {
  let depth = 0;
  for (let i = openBraceIndex; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === '{') {
      depth += 1;
    } else if (ch === '}') {
      depth -= 1;
      if (depth === 0) {
        return source.slice(openBraceIndex + 1, i);
      }
    }
  }
  return source.slice(openBraceIndex + 1);
}

function findGenericBucketBaseName(normalizedPath) {
  if (!FE_SOURCE_PATH_RE.test(normalizedPath) || ALLOWED_LIB_UTILS_RE.test(normalizedPath)) {
    return null;
  }
  const fileName = normalizedPath.split('/').pop() || '';
  const baseName = fileName.replace(SOURCE_EXT_RE, '');
  if (
    BARE_BUCKET_NAME_RE.test(baseName) ||
    SEPARATED_BUCKET_SUFFIX_RE.test(baseName) ||
    CAMEL_BUCKET_SUFFIX_RE.test(baseName)
  ) {
    return baseName;
  }
  return null;
}

/**
 * Scan source text for high-confidence clean-code / coupling issues without blocking edits.
 */
export function scanCleanCode(targetPath, content) {
  const normalized = String(targetPath || '').replace(/\\/g, '/');
  if (!SOURCE_EXT_RE.test(normalized) || SKIP_PATH_RE.test(normalized)) {
    return [];
  }

  const findings = [];

  const genericBucketName = findGenericBucketBaseName(normalized);
  if (genericBucketName) {
    findings.push(
      `Generic bucket filename "${genericBucketName}": name new files after their concrete action/domain (*-validate.ts, *-payload.ts, *-pricing.ts) without redundant screen qualifiers, and do not copy legacy *-rules/*-utils names (rename legacy files only when asked).`,
    );
  }

  if (LEAF_UI_PATH_RE.test(normalized) && LEAF_UI_VOLATILE_RE.test(content)) {
    findings.push(
      'Leaf UI under components/ui or shared/ui accesses fetch or Web Storage directly; pass data/callbacks via props (Pragmatic DI).',
    );
  }

  if (EMPTY_CATCH_RE.test(content)) {
    findings.push(
      'Empty catch block swallows errors silently; log context, surface a typed failure, or rethrow.',
    );
  }

  HONEST_READ_DECL_RE.lastIndex = 0;
  let match = HONEST_READ_DECL_RE.exec(content);
  while (match) {
    const name = match[1] || match[2];
    const openBraceIndex = match.index + match[0].lastIndexOf('{');
    const body = extractBraceBody(content, openBraceIndex);
    if (WRITE_EFFECT_RE.test(body)) {
      findings.push(
        `Least Surprise: "${name}" looks like a read/check helper but performs a write/mutation; rename or move the side effect out.`,
      );
    }
    match = HONEST_READ_DECL_RE.exec(content);
  }

  return findings;
}

/**
 * Evaluate a PostToolUse payload for edit/write tools and return a non-blocking nudge when needed.
 */
export function evaluateCleanCode(payload) {
  const args = payload?.toolCall?.args ?? payload?.tool_input ?? {};
  const targetPath = String(args.Path ?? args.path ?? args.file_path ?? '').trim();

  if (!targetPath || !SOURCE_EXT_RE.test(targetPath) || SKIP_PATH_RE.test(targetPath)) {
    return formatResult(payload, []);
  }

  try {
    const stat = fs.statSync(targetPath);
    if (!stat.isFile() || stat.size > MAX_SCAN_BYTES) {
      return formatResult(payload, []);
    }
    const content = fs.readFileSync(targetPath, 'utf8');
    return formatResult(payload, scanCleanCode(targetPath, content));
  } catch {
    return formatResult(payload, []);
  }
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
      result = evaluateCleanCode(JSON.parse(raw));
    }
  } catch {
    result = fallback;
  }
  process.stdout.write(JSON.stringify(result) + '\n');
}
