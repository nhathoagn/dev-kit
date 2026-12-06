import { evaluateGeneratedFile } from '../scripts/guard-generated-files.mjs';
import { evaluateGitPush } from '../scripts/guard-git-push.mjs';

/**
 * Evaluate Oh-My-Pi `tool_call` events using dev-kit's shared PreToolUse guards.
 */
export function handleToolCall(event) {
  if (!event || event.parentToolCallId) {
    return undefined;
  }

  const toolName = event.toolName || '';
  const input = event.input && typeof event.input === 'object' ? event.input : {};

  if (toolName === 'bash') {
    const res = evaluateGitPush({
      cwd: event.cwd ?? input.cwd,
      toolCall: { args: { CommandLine: input.command ?? '' } },
    });
    if (res.decision === 'deny' || res.decision === 'force_ask' || res.decision === 'ask') {
      return { block: true, reason: res.reason };
    }
    return undefined;
  }

  if (toolName === 'edit' || toolName === 'write' || toolName === 'ast_edit') {
    const targetPath = input.path ?? input.file_path ?? '';
    const res = evaluateGeneratedFile({
      toolCall: { args: { Path: targetPath } },
    });
    if (res.decision === 'deny' || res.decision === 'ask' || res.decision === 'force_ask') {
      return { block: true, reason: res.reason };
    }
    return undefined;
  }

  return undefined;
}

export default function (pi) {
  pi.on('tool_call', handleToolCall);
}
