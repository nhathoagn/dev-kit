import { execFileSync } from 'node:child_process';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const PROTECTED_BRANCH_EXACT_RE = /^(?:main|master)$/i;
const IGNORED_REF_PREFIX_RE = /^refs\/(?:tags|notes|pull)\//i;
const ENV_ASSIGNMENT_RE = /^[A-Za-z_][A-Za-z0-9_]*=.*$/;
const REDIR_PREFIX_RE = /^(?:[0-9]*(?:>>?|<<?|<&|>&|<>|>\|)|&>>?|<<<)$/;
const SELF_CONTAINED_REDIR_RE = /^[0-9]*(?:<&|>&)(?:[0-9]+|-)$/;

const GIT_GLOBAL_VALUE_FLAGS = new Set([
  '-C',
  '-c',
  '--git-dir',
  '--work-tree',
  '--namespace',
  '--super-prefix',
  '--config-env',
]);

const GIT_PUSH_VALUE_FLAGS = new Set([
  '-o',
  '--push-option',
  '--receive-pack',
  '--exec',
  '--repo',
]);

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

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function parseHeredocDelimiter(line, startIdx) {
  let i = startIdx;
  while (i < line.length && (line[i] === ' ' || line[i] === '\t')) {
    i += 1;
  }
  if (i >= line.length) {
    return null;
  }

  let delim = '';
  while (i < line.length) {
    const ch = line[i];
    if (
      ch === ' ' ||
      ch === '\t' ||
      ch === ';' ||
      ch === '&' ||
      ch === '|' ||
      ch === ')' ||
      ch === '(' ||
      ch === '<' ||
      ch === '>'
    ) {
      break;
    }
    if (ch === "'" || ch === '"') {
      const quote = ch;
      i += 1;
      while (i < line.length && line[i] !== quote) {
        if (quote === '"' && line[i] === '\\' && i + 1 < line.length) {
          i += 1;
        }
        delim += line[i];
        i += 1;
      }
      if (i < line.length && line[i] === quote) {
        i += 1;
      }
      continue;
    }
    if (ch === '\\' && i + 1 < line.length) {
      i += 1;
      delim += line[i];
      i += 1;
      continue;
    }
    delim += ch;
    i += 1;
  }

  if (!delim) {
    return null;
  }
  return { delim, endIdx: i };
}

/**
 * Strip heredoc body lines while preserving the rest of the command line
 * (including `)" && git push ...` or `<<EOF && git push ...`).
 */
export function stripHeredocBodies(rawCmd) {
  const lines = String(rawCmd || '').replace(/\r\n/g, '\n').split('\n');
  const outLines = [];
  const pendingHeredocs = [];
  const stack = []; // 'single' | 'double' | 'cmdsubst' | 'backtick'

  const topContext = () => stack[stack.length - 1] || 'top';

  for (let lineIdx = 0; lineIdx < lines.length; lineIdx += 1) {
    const line = lines[lineIdx];

    if (pendingHeredocs.length > 0) {
      const active = pendingHeredocs[0];
      const candidate = active.allowTabs ? line.replace(/^\t+/, '') : line;
      if (candidate === active.delim) {
        pendingHeredocs.shift();
        outLines.push('');
      }
      continue;
    }

    let cleanedLine = '';
    let i = 0;
    while (i < line.length) {
      const ctx = topContext();
      const ch = line[i];

      if (ctx === 'single') {
        cleanedLine += ch;
        if (ch === "'") {
          stack.pop();
        }
        i += 1;
        continue;
      }

      if (ctx === 'double') {
        if (ch === '\\' && i + 1 < line.length) {
          cleanedLine += line.slice(i, i + 2);
          i += 2;
          continue;
        }
        if (ch === '$' && line[i + 1] === '(') {
          cleanedLine += '$(';
          stack.push('cmdsubst');
          i += 2;
          continue;
        }
        if (ch === '`') {
          cleanedLine += '`';
          stack.push('backtick');
          i += 1;
          continue;
        }
        cleanedLine += ch;
        if (ch === '"') {
          stack.pop();
        }
        i += 1;
        continue;
      }

      // Top-level, $(...), or `...`
      if (ch === '\\' && i + 1 < line.length) {
        cleanedLine += line.slice(i, i + 2);
        i += 2;
        continue;
      }
      if (ch === "'") {
        cleanedLine += ch;
        stack.push('single');
        i += 1;
        continue;
      }
      if (ch === '"') {
        cleanedLine += ch;
        stack.push('double');
        i += 1;
        continue;
      }
      if (ch === '$' && line[i + 1] === '(') {
        cleanedLine += '$(';
        stack.push('cmdsubst');
        i += 2;
        continue;
      }
      if (ch === '`') {
        cleanedLine += '`';
        if (ctx === 'backtick') {
          stack.pop();
        } else {
          stack.push('backtick');
        }
        i += 1;
        continue;
      }
      if (ch === ')' && ctx === 'cmdsubst') {
        cleanedLine += ch;
        stack.pop();
        i += 1;
        continue;
      }
      if (ch === '#' && (i === 0 || /\s|[;|&(]/.test(line[i - 1]))) {
        break;
      }

      if (ch === '<' && line[i + 1] === '<' && line[i + 2] !== '<') {
        const allowTabs = line[i + 2] === '-';
        const afterOp = i + (allowTabs ? 3 : 2);
        const parsed = parseHeredocDelimiter(line, afterOp);
        if (parsed) {
          pendingHeredocs.push({ delim: parsed.delim, allowTabs });
          cleanedLine += ' ';
          i = parsed.endIdx;
          continue;
        }
      }

      cleanedLine += ch;
      i += 1;
    }

    outLines.push(cleanedLine);
  }

  return outLines.join('\n');
}

function readBalancedCommandSubst(input, startIdx) {
  let i = startIdx;
  let depth = 1;
  let inner = '';
  let quote = null;

  while (i < input.length && depth > 0) {
    const ch = input[i];
    if (quote === "'") {
      inner += ch;
      if (ch === "'") {
        quote = null;
      }
      i += 1;
      continue;
    }
    if (ch === '\\' && i + 1 < input.length) {
      inner += input.slice(i, i + 2);
      i += 2;
      continue;
    }
    if (quote === '"') {
      inner += ch;
      if (ch === '"') {
        quote = null;
      } else if (ch === '$' && input[i + 1] === '(') {
        depth += 1;
      }
      i += 1;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      inner += ch;
      i += 1;
      continue;
    }
    if (ch === '$' && input[i + 1] === '(') {
      depth += 1;
      inner += '$(';
      i += 2;
      continue;
    }
    if (ch === '(') {
      depth += 1;
      inner += ch;
      i += 1;
      continue;
    }
    if (ch === ')') {
      depth -= 1;
      if (depth === 0) {
        i += 1;
        break;
      }
      inner += ch;
      i += 1;
      continue;
    }
    inner += ch;
    i += 1;
  }

  return { inner, nextIdx: i };
}

function readBalancedBacktick(input, startIdx) {
  let i = startIdx;
  let inner = '';
  while (i < input.length) {
    const ch = input[i];
    if (ch === '\\' && i + 1 < input.length) {
      const next = input[i + 1];
      if (next === '`' || next === '\\' || next === '$') {
        inner += next;
        i += 2;
        continue;
      }
    }
    if (ch === '`') {
      i += 1;
      break;
    }
    inner += ch;
    i += 1;
  }
  return { inner, nextIdx: i };
}

function parseSimpleCommandsRecursive(input, commands) {
  let tokens = [];
  let current = '';
  let hasToken = false;
  let skipNextAsRedirTarget = false;
  let i = 0;

  const flushToken = () => {
    if (!hasToken) {
      return;
    }
    if (skipNextAsRedirTarget) {
      skipNextAsRedirTarget = false;
    } else {
      tokens.push(current);
    }
    current = '';
    hasToken = false;
  };

  const flushCommand = () => {
    flushToken();
    skipNextAsRedirTarget = false;
    if (tokens.length > 0) {
      commands.push(tokens);
      tokens = [];
    }
  };

  const readDoubleQuoted = () => {
    hasToken = true;
    i += 1; // skip opening "
    while (i < input.length) {
      const ch = input[i];
      if (ch === '\\' && i + 1 < input.length) {
        const next = input[i + 1];
        if (next === '\n') {
          i += 2;
          continue;
        }
        if (next === '"' || next === '\\' || next === '$' || next === '`') {
          current += next;
          i += 2;
          continue;
        }
        current += ch + next;
        i += 2;
        continue;
      }
      if (ch === '$' && input[i + 1] === '(') {
        if (input[i + 2] === '(') {
          const { nextIdx } = readBalancedCommandSubst(input, i + 2);
          i = nextIdx;
          continue;
        }
        const { inner, nextIdx } = readBalancedCommandSubst(input, i + 2);
        parseSimpleCommandsRecursive(inner, commands);
        i = nextIdx;
        continue;
      }
      if (ch === '`') {
        const { inner, nextIdx } = readBalancedBacktick(input, i + 1);
        parseSimpleCommandsRecursive(inner, commands);
        i = nextIdx;
        continue;
      }
      if (ch === '"') {
        i += 1;
        break;
      }
      current += ch;
      i += 1;
    }
  };

  const consumeRedirTargetIfAttached = () => {
    if (i >= input.length || /\s|[;|&()]/.test(input[i])) {
      skipNextAsRedirTarget = true;
      return;
    }
    // Consume the attached redirection target token without adding it to `tokens`.
    const savedCurrent = current;
    const savedHasToken = hasToken;
    current = '';
    hasToken = false;
    while (i < input.length && !/\s|[;|&()<>]/.test(input[i])) {
      const ch = input[i];
      if (ch === "'") {
        i += 1;
        while (i < input.length && input[i] !== "'") {
          i += 1;
        }
        if (input[i] === "'") {
          i += 1;
        }
      } else if (ch === '"') {
        readDoubleQuoted();
      } else if (ch === '\\' && i + 1 < input.length) {
        i += 2;
      } else {
        i += 1;
      }
    }
    current = savedCurrent;
    hasToken = savedHasToken;
  };

  while (i < input.length) {
    const ch = input[i];

    if (ch === ' ' || ch === '\t') {
      flushToken();
      i += 1;
      continue;
    }

    if (ch === '\n') {
      flushCommand();
      i += 1;
      continue;
    }

    if (ch === '\\' && i + 1 < input.length) {
      if (input[i + 1] === '\n') {
        i += 2;
        continue;
      }
      hasToken = true;
      current += input[i + 1];
      i += 2;
      continue;
    }

    if (ch === "'") {
      hasToken = true;
      i += 1;
      while (i < input.length && input[i] !== "'") {
        current += input[i];
        i += 1;
      }
      if (input[i] === "'") {
        i += 1;
      }
      continue;
    }

    if (ch === '"') {
      readDoubleQuoted();
      continue;
    }

    if (ch === '$' && input[i + 1] === '(') {
      hasToken = true;
      if (input[i + 2] === '(') {
        const { nextIdx } = readBalancedCommandSubst(input, i + 2);
        i = nextIdx;
        continue;
      }
      const { inner, nextIdx } = readBalancedCommandSubst(input, i + 2);
      parseSimpleCommandsRecursive(inner, commands);
      i = nextIdx;
      continue;
    }

    if (ch === '`') {
      hasToken = true;
      const { inner, nextIdx } = readBalancedBacktick(input, i + 1);
      parseSimpleCommandsRecursive(inner, commands);
      i = nextIdx;
      continue;
    }

    if (ch === '#' && !hasToken) {
      while (i < input.length && input[i] !== '\n') {
        i += 1;
      }
      continue;
    }

    // Command separators: &&, ||, ;, |&, |, &, (, )
    if (ch === ';') {
      flushCommand();
      i += 1;
      continue;
    }
    if (ch === '|') {
      flushCommand();
      i += input[i + 1] === '|' || input[i + 1] === '&' ? 2 : 1;
      continue;
    }
    if (ch === '&') {
      if (input[i + 1] === '>') {
        flushToken();
        i += input[i + 2] === '>' ? 3 : 2;
        consumeRedirTargetIfAttached();
        continue;
      }
      flushCommand();
      i += input[i + 1] === '&' ? 2 : 1;
      continue;
    }
    if (ch === '(' || ch === ')') {
      flushCommand();
      i += 1;
      continue;
    }

    // Redirections: e.g. 2>&1, >&2, >/dev/null, >>out, <<<word, <in
    const redirSlice = input.slice(i);
    const selfFdMatch = redirSlice.match(/^[0-9]*(?:<&|>&)(?:[0-9]+|-)(?=\s|$|[;|&()])/);
    if (!hasToken && selfFdMatch && SELF_CONTAINED_REDIR_RE.test(selfFdMatch[0])) {
      i += selfFdMatch[0].length;
      continue;
    }
    const redirMatch = redirSlice.match(/^(?:[0-9]*(?:>>?|<<<?|<>|>\|))/);
    if (
      redirMatch &&
      REDIR_PREFIX_RE.test(redirMatch[0]) &&
      (!hasToken || /^[0-9]*$/.test(redirMatch[0].replace(/[^0-9].*$/, '')))
    ) {
      const fdDigits = redirMatch[0].match(/^[0-9]+/)?.[0] || '';
      if (!fdDigits || !hasToken) {
        flushToken();
        i += redirMatch[0].length;
        consumeRedirTargetIfAttached();
        continue;
      }
    }

    hasToken = true;
    current += ch;
    i += 1;
  }

  flushCommand();
}

/**
 * Split a shell command string into simple command token lists, stripping
 * heredoc bodies, comments, and redirections while descending into `$(...)` / backticks.
 */
export function extractSimpleCommands(rawCmd) {
  const withoutHeredocs = stripHeredocBodies(rawCmd);
  const commands = [];
  parseSimpleCommandsRecursive(withoutHeredocs, commands);
  return commands;
}

function unwrapCommandTokens(tokens) {
  let idx = 0;

  while (idx < tokens.length) {
    const tok = tokens[idx];
    if (tok === '!' || tok === '{' || tok === '}' || tok === 'time' || tok === 'nohup') {
      idx += 1;
      continue;
    }
    if (ENV_ASSIGNMENT_RE.test(tok)) {
      idx += 1;
      continue;
    }
    if (tok === 'command') {
      idx += 1;
      while (idx < tokens.length && /^-[pvV]+$/.test(tokens[idx])) {
        idx += 1;
      }
      continue;
    }
    if (tok === 'env') {
      idx += 1;
      while (idx < tokens.length) {
        const arg = tokens[idx];
        if (arg === '--') {
          idx += 1;
          break;
        }
        if (arg === '-u' || arg === '-C' || arg === '-S') {
          idx += 2;
          continue;
        }
        if (arg.startsWith('-')) {
          idx += 1;
          continue;
        }
        if (ENV_ASSIGNMENT_RE.test(arg)) {
          idx += 1;
          continue;
        }
        break;
      }
      continue;
    }
    break;
  }

  return tokens.slice(idx);
}

function isGitExecutable(token) {
  if (!token) {
    return false;
  }
  const base = path.posix.basename(token.replace(/\\/g, '/')).toLowerCase();
  return base === 'git' || base === 'git.exe';
}

function parseGitSubcommand(tokens, currentCwd) {
  let effectiveCwd = currentCwd;
  let gitDir = null;
  let i = 1;

  while (i < tokens.length) {
    const tok = tokens[i];
    if (tok === '--') {
      i += 1;
      break;
    }
    if (!tok.startsWith('-') || tok === '-') {
      return { subcommand: tok, args: tokens.slice(i + 1), effectiveCwd, gitDir };
    }

    if (tok === '-C' && i + 1 < tokens.length) {
      effectiveCwd = path.resolve(effectiveCwd, tokens[i + 1]);
      i += 2;
      continue;
    }
    if (tok.startsWith('-C') && tok.length > 2) {
      effectiveCwd = path.resolve(effectiveCwd, tok.slice(2));
      i += 1;
      continue;
    }

    if (tok === '--git-dir' && i + 1 < tokens.length) {
      gitDir = path.resolve(effectiveCwd, tokens[i + 1]);
      i += 2;
      continue;
    }
    if (tok.startsWith('--git-dir=')) {
      gitDir = path.resolve(effectiveCwd, tok.slice('--git-dir='.length));
      i += 1;
      continue;
    }

    if (tok.startsWith('-c') && tok.length > 2) {
      i += 1;
      continue;
    }

    const eqIdx = tok.indexOf('=');
    const flagName = eqIdx === -1 ? tok : tok.slice(0, eqIdx);
    if (GIT_GLOBAL_VALUE_FLAGS.has(flagName)) {
      i += eqIdx === -1 ? 2 : 1;
      continue;
    }

    i += 1;
  }

  if (i < tokens.length) {
    return { subcommand: tokens[i], args: tokens.slice(i + 1), effectiveCwd, gitDir };
  }
  return { subcommand: null, args: [], effectiveCwd, gitDir };
}

function normalizeBranchRef(ref, remote) {
  if (!ref) {
    return null;
  }
  let cleaned = ref.trim();
  if (!cleaned || IGNORED_REF_PREFIX_RE.test(cleaned)) {
    return null;
  }
  cleaned = cleaned.replace(/^refs\/heads\//i, '');
  if (remote) {
    cleaned = cleaned.replace(new RegExp(`^refs/remotes/${escapeRegExp(remote)}/`, 'i'), '');
  }
  cleaned = cleaned.replace(/^refs\/remotes\/[^/]+\//i, '');
  return cleaned || null;
}

function isProtectedBranch(branchName) {
  return Boolean(branchName && PROTECTED_BRANCH_EXACT_RE.test(branchName));
}

function runGitReadOnly(args, cwd, gitDir) {
  try {
    const fullArgs = gitDir ? ['--git-dir', gitDir, ...args] : args;
    return execFileSync('git', fullArgs, {
      cwd,
      encoding: 'utf8',
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 1500,
    }).trim();
  } catch {
    return '';
  }
}

export function resolveGitBranchesFromGit(cwd, gitDir) {
  const rawCurrent = runGitReadOnly(['rev-parse', '--abbrev-ref', 'HEAD'], cwd, gitDir);
  const currentBranch = rawCurrent && rawCurrent !== 'HEAD' ? rawCurrent : null;

  let upstreamBranch = null;
  if (currentBranch) {
    const mergeRef = runGitReadOnly(
      ['config', '--get', `branch.${currentBranch}.merge`],
      cwd,
      gitDir,
    );
    if (mergeRef) {
      upstreamBranch = normalizeBranchRef(mergeRef, null);
    }
  }

  if (!upstreamBranch) {
    const upstreamRef = runGitReadOnly(
      ['rev-parse', '--symbolic-full-name', '@{upstream}'],
      cwd,
      gitDir,
    );
    if (upstreamRef) {
      upstreamBranch = normalizeBranchRef(upstreamRef, null);
    }
  }

  return { currentBranch, upstreamBranch };
}

function parsePushArguments(args) {
  let hasForceFlag = false;
  let repoOption = null;
  let endOfOptions = false;
  const positional = [];

  for (let i = 0; i < args.length; i += 1) {
    const tok = args[i];
    if (!endOfOptions && tok === '--') {
      endOfOptions = true;
      continue;
    }
    if (!endOfOptions && tok.startsWith('-') && tok !== '-') {
      if (tok === '--no-force' || tok === '--no-force-with-lease') {
        hasForceFlag = false;
        continue;
      }
      if (
        tok === '--force' ||
        tok === '--force-with-lease' ||
        tok.startsWith('--force-with-lease=')
      ) {
        hasForceFlag = true;
        continue;
      }
      if (tok === '--repo' && i + 1 < args.length) {
        repoOption = args[i + 1];
        i += 1;
        continue;
      }
      if (tok.startsWith('--repo=')) {
        repoOption = tok.slice('--repo='.length);
        continue;
      }
      if (tok.startsWith('-o') && tok.length > 2) {
        continue;
      }
      const eqIdx = tok.indexOf('=');
      const flagName = eqIdx === -1 ? tok : tok.slice(0, eqIdx);
      if (GIT_PUSH_VALUE_FLAGS.has(flagName)) {
        if (eqIdx === -1 && i + 1 < args.length) {
          i += 1;
        }
        continue;
      }
      if (/^-[A-Za-z0-9]+$/.test(tok) && tok.includes('f')) {
        hasForceFlag = true;
      }
      continue;
    }

    positional.push(tok);
  }

  const remote = repoOption ?? (positional[0] ?? null);
  const refspecs = repoOption !== null ? positional : positional.slice(1);
  return { hasForceFlag, remote, refspecs };
}

function isForcePushToProtectedBranch(pushArgs, effectiveCwd, gitDir, resolveGitBranches) {
  const { hasForceFlag, remote, refspecs } = parsePushArguments(pushArgs);

  let cachedBranches = null;
  const getBranches = () => {
    if (!cachedBranches) {
      cachedBranches = resolveGitBranches(effectiveCwd, gitDir) || {
        currentBranch: null,
        upstreamBranch: null,
      };
    }
    return cachedBranches;
  };

  if (refspecs.length === 0) {
    if (!hasForceFlag) {
      return false;
    }
    const { currentBranch, upstreamBranch } = getBranches();
    if (upstreamBranch) {
      return isProtectedBranch(upstreamBranch) || isProtectedBranch(currentBranch);
    }
    return isProtectedBranch(currentBranch);
  }

  for (const spec of refspecs) {
    const specForced = hasForceFlag || spec.startsWith('+');
    if (!specForced) {
      continue;
    }

    const clean = spec.replace(/^\+/, '');
    if (!clean) {
      continue;
    }

    const colonIdx = clean.indexOf(':');
    if (colonIdx !== -1) {
      const src = clean.slice(0, colonIdx);
      const dst = clean.slice(colonIdx + 1);
      if (dst) {
        if (isProtectedBranch(normalizeBranchRef(dst, remote))) {
          return true;
        }
      } else if (src === 'HEAD' || src === '@') {
        const { currentBranch, upstreamBranch } = getBranches();
        if (isProtectedBranch(currentBranch) || isProtectedBranch(upstreamBranch)) {
          return true;
        }
      } else if (isProtectedBranch(normalizeBranchRef(src, remote))) {
        return true;
      }
      continue;
    }

    if (clean === 'HEAD' || clean === '@') {
      const { currentBranch, upstreamBranch } = getBranches();
      if (isProtectedBranch(currentBranch) || (!currentBranch && isProtectedBranch(upstreamBranch))) {
        return true;
      }
      continue;
    }

    if (isProtectedBranch(normalizeBranchRef(clean, remote))) {
      return true;
    }
  }

  return false;
}

/**
 * Evaluate a PreToolUse payload for `run_command` / `Bash` and gate `git push`.
 */
export function evaluateGitPush(payload, options = {}) {
  const args = payload?.toolCall?.args ?? payload?.tool_input ?? {};
  const cmd = String(args.CommandLine ?? args.commandLine ?? args.command ?? '').trim();

  if (!cmd) {
    return formatDecision(payload, 'allow');
  }

  const baseCwd = payload?.cwd ?? payload?.workspacePaths?.[0] ?? process.cwd();
  const resolveGitBranches = options.resolveGitBranches ?? resolveGitBranchesFromGit;
  let currentCwd = baseCwd;
  let sawGitPush = false;

  for (const rawTokens of extractSimpleCommands(cmd)) {
    const tokens = unwrapCommandTokens(rawTokens);
    if (tokens.length === 0) {
      continue;
    }

    if (tokens[0] === 'cd' && tokens[1] && tokens[1] !== '-') {
      currentCwd = path.resolve(currentCwd, tokens[1]);
      continue;
    }

    if (!isGitExecutable(tokens[0])) {
      continue;
    }

    const parsed = parseGitSubcommand(tokens, currentCwd);
    if (parsed.subcommand !== 'push') {
      continue;
    }

    sawGitPush = true;
    if (
      isForcePushToProtectedBranch(
        parsed.args,
        parsed.effectiveCwd,
        parsed.gitDir,
        resolveGitBranches,
      )
    ) {
      return formatDecision(
        payload,
        'deny',
        'Blocked by dev-kit guard-git-push: force-pushing to main/master is disallowed.',
      );
    }
  }

  if (!sawGitPush) {
    return formatDecision(payload, 'allow');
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
