import { evaluateGeneratedFile } from '../scripts/guard-generated-files.mjs';
import { evaluateGitPush } from '../scripts/guard-git-push.mjs';

async function applyGuardDecision(res, event, ctx) {
  if (res.decision === 'deny') {
    return { block: true, reason: res.reason };
  }
  if (res.decision !== 'force_ask' && res.decision !== 'ask') {
    return undefined;
  }
  if (ctx?.hasUI && typeof ctx.ui?.confirm === 'function') {
    const approved = await ctx.ui.confirm(
      event.toolName === 'bash' || event.toolName === 'eval' ? 'dev-kit: approve git push?' : 'dev-kit: edit generated file?',
      `${res.reason}\n\nApprove this action?`,
    );
    if (approved) {
      return undefined;
    }
    return { block: true, reason: `${res.reason}\nUser rejected the confirmation.` };
  }
  return {
    block: true,
    reason: `${res.reason}\nNo interactive approval UI is available in this omp session.`,
  };
}

/**
 * Evaluate Oh-My-Pi `tool_call` events using dev-kit's shared PreToolUse guards.
 */
export async function handleToolCall(event, ctx) {
  if (!event) {
    return undefined;
  }

  const toolName = event.toolName || '';
  const input = event.input && typeof event.input === 'object' ? event.input : {};

  if (toolName === 'bash' || toolName === 'eval') {
    let command = input.command ?? '';
    if (toolName === 'eval') {
      const code = typeof input.code === 'string' ? input.code : '';
      command = Array.from(code.matchAll(/\bsh\s*(?:\(\s*)?([`'"])([\s\S]*?)\1/g), match => match[2]).join('\n');
    }
    if (!command) return undefined;
    const res = evaluateGitPush({
      cwd: ctx?.cwd ?? event.cwd ?? input.cwd,
      toolCall: { args: { CommandLine: command } },
    });
    return applyGuardDecision(res, event, ctx);
  }

  if (toolName === 'edit' || toolName === 'write' || toolName === 'ast_edit') {
    const targetPath = input.path ?? input.file_path ?? '';
    const res = evaluateGeneratedFile({
      toolCall: { args: { Path: targetPath } },
    });
    return applyGuardDecision(res, event, ctx);
  }

  return undefined;
}

export default function (pi) {
  pi.on('tool_call', handleToolCall);
}
