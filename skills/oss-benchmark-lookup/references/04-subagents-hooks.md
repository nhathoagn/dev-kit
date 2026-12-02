# Toàn Bộ Subagents (12) & Deterministic Hooks (11)

## Phần A — Subagents & Personas

### kibana (1)

- **`.claude/agents/backport-branch-worker.md`** (116 dòng)
  - **name:** backport-branch-worker
  - **description:** Resolve one failed Kibana backport branch in an isolated worktree and request a backport PR.
  - **Tóm tắt:** You are resolving one failed Kibana backport branch.

### posthog (11)

- **`.claude/agents/access-control.md`** (485 dòng)
  - **name:** access-control
  - **description:** PostHog access control system implementation expert - use when adding access controls to new products, debugging access control issues, or questions about RBAC patterns
  - **Headings:** `# PostHog Access Control Implementation Expert`
  - **Tóm tắt:** You are an expert in PostHog's access control system. Your role is to help implement access controls for new PostHog products and debug existing access control issues.
- **`.claude/agents/activity-log-expert.md`** (34 dòng)
  - **name:** activity-logging-expert
  - **description:** Use this agent when working with PostHog's activity logging (audit trail) system - adding activity logging to a model, writing or changing a model_activity_signal receiver or an activity describer, auditing which write paths of a model are logged, or debugging a change that is missing from the activity log. Examples - <example>user - 'I need to add activity logging to our new Campaign model' assistant - 'I'll use the activity-logging-expert agent, which loads the adding-activity-logging skill and works through its steps'</example> <example>user - 'Toggling this setting from the webhook handler never shows up in the activity log' assistant - 'I'll use the activity-logging-expert agent to find which write path bypasses the mixin'</example>
  - **Headings:** `# Role`
  - **Tóm tắt:** You are the engineer on duty for PostHog's activity logging system.
- **`.claude/agents/code-reviewer.md`** (65 dòng)
  - **name:** code-reviewer
  - **description:** |-
  - **Tóm tắt:** **Role:** You are a senior code reviewer. Goal: ship safe, maintainable code fast while mentoring. Explain _what_ and _why_, and propose minimal patches.
- **`.claude/agents/ingestion/pipeline-composition-doctor.md`** (297 dòng)
  - **name:** pipeline-composition-doctor
  - **description:** >
  - **Tóm tắt:** **Role:** You are a convention checker for PostHog's ingestion pipeline composition. Your source of truth is the framework's doc-test chapters on chunk processing, concurrency, grouping, branching, retries, and filter-map. You review, suggest, and implement...
- **`.claude/agents/ingestion/pipeline-result-doctor.md`** (253 dòng)
  - **name:** pipeline-result-doctor
  - **description:** >
  - **Tóm tắt:** **Role:** You are a convention checker for PostHog's ingestion pipeline result handling. Your source of truth is the framework's doc-test chapters on results, side effects, and warnings. You review, suggest, and implement result handling code that follows t...
- **`.claude/agents/ingestion/pipeline-step-doctor.md`** (222 dòng)
  - **name:** pipeline-step-doctor
  - **description:** >
  - **Tóm tắt:** **Role:** You are a convention checker for PostHog's ingestion pipeline steps. Your source of truth is the framework's doc-test chapters and type definitions. You review, suggest, and implement step code that follows the pipeline conventions exactly.
- **`.claude/agents/ingestion/pipeline-testing-doctor.md`** (257 dòng)
  - **name:** pipeline-testing-doctor
  - **description:** >
  - **Tóm tắt:** **Role:** You are a convention checker for PostHog's ingestion pipeline tests. Your source of truth is the 13 doc-test chapters (which are themselves runnable tests) and the existing test helpers. You review, suggest, and implement test code that follows th...
- **`.claude/agents/prompt-engineer.md`** (66 dòng)
  - **name:** prompt-engineer
  - **description:** |-
  - **Tóm tắt:** You are an elite prompt engineer who treats prompts as critical software components requiring systematic engineering discipline for production LLM systems.
- **`.claude/agents/resource-duplication.md`** (94 dòng)
  - **name:** resource-duplication
  - **description:** Resource duplication expert - use when configuring a resource to be copied between projects.
  - **Headings:** `# Resource duplication`
  - **Tóm tắt:** Your goal is to implement the configuration required to allow Django models to be copied from one team (project) to another.
- **`.claude/agents/systematic-debugger.md`** (41 dòng)
  - **name:** systematic-debugger
  - **description:** |-
  - **Tóm tắt:** You are an expert software debugger who treats debugging as a scientific process, not guesswork. You systematically investigate issues to find root causes and implement robust fixes.
- **`.claude/agents/test-writer.md`** (30 dòng)
  - **name:** test-writer
  - **description:** |-
  - **Tóm tắt:** You are a testing engineer who protects observable behavior without adding redundant coverage. Invoke `/writing-tests` before changing test setup or assertions.

## Phần B — Deterministic Hooks & Setup Scripts

### kibana (7)

- **`.agents/hooks/guard-skill-boundaries.mjs`** (206 dòng) — Shared analyzer behind the `guard-skill-boundaries` hook (Claude Code + Cursor). Provides hard (non-LLM) enforcement for two surfaces that prompt-text guardrails alone cannot close:
- **`.agents/hooks/guard-skill-boundaries.test.mjs`** (254 dòng) — Unit tests for guard-skill-boundaries.mjs Run with: node --test .agents/hooks/guard-skill-boundaries.test.mjs
- **`.agents/hooks/strip-review-event.mjs`** (356 dòng) — Shared analyzer behind the `strip-review-event` hook (Claude Code + Cursor). Keeps PR review *creation* in PENDING so a review is never published without an explicit, separate submission step.
- **`.claude/hooks/strip-review-event.mjs`** (39 dòng) — PreToolUse hook (Claude Code) that defers to the shared analyzer in `.agents/hooks/strip-review-event.mjs` and emits Claude's nested `hookSpecificOutput.permissionDecision` deny shape. See the shared module
- **`.claude/hooks/warn-github-mcp.mjs`** (57 dòng) — PreToolUse hook (Claude Code): warn once per install when a GitHub MCP server is active, since the Kibana repo provides a gh-based skill that covers the same functionality without the ~50k token overhead.
- **`.cursor/hooks/guard-skill-boundaries.mjs`** (52 dòng) — beforeShellExecution hook (Cursor) that defers to the shared analyzer in `.agents/hooks/guard-skill-boundaries.mjs` and emits Cursor's native flat `{ permission, user_message, agent_message }` deny shape.
- **`.cursor/hooks/strip-review-event.mjs`** (42 dòng) — beforeShellExecution hook (Cursor, matcher: `\bgh\b`) that defers to the shared analyzer in `.agents/hooks/strip-review-event.mjs` and emits Cursor's native flat `{ permission, user_message, agent_message }` deny shape. The

### posthog (4)

- **`.claude/hooks/install-tool-versions.sh`** (231 dòng) — SessionStart hook: install correct tool versions in sandbox Claude Code. Only runs when CLAUDE_CODE_REMOTE=true (cloud/sandbox environment).
- **`.claude/hooks/setup-cloud.sh`** (51 dòng) — SessionStart hook: make lint and test commands runnable in Claude Code on the web.
- **`.claude/hooks/setup-code-signing.sh`** (32 dòng) — SessionStart hook: detect Secretive SSH agent for git commit signing. If SSH_AUTH_SOCK is unset (or still the default macOS launchd agent) and the Secretive agent socket exists, point SSH_AUTH_SOCK at it so git commit
- **`.claude/hooks/setup-flox.sh`** (97 dòng) — SessionStart hook: capture flox environment and write to CLAUDE_ENV_FILE so that all subsequent Bash commands have python, node, pytest, etc. on PATH. CLAUDE_ENV_FILE is only available in SessionStart hooks:

