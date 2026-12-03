# dev-kit — ReactJS & TypeScript Engineering Plugin

A **100% self-contained, zero-symlink** agent plugin distilled from 15 leading ReactJS open-source repositories (`bulletproof-react`, `twenty`, `excalidraw`, `cal.com`, `dub`, `plane`, `mantine`, `shadcn/ui`, `kibana`, `grafana`, `backstage`, `appsmith`, `AFFiNE`, `posthog`, `gutenberg`) and 861 agent/rule/skill/architecture files.

Compatible with **Antigravity (`agy`)**, **Claude Code (`claude`)**, and **Oh-My-Pi (`omp`)** across macOS, Linux, and Windows.

---

## Structure

- `plugin.json` — Antigravity native plugin manifest
- `.claude-plugin/plugin.json` — Claude Code plugin manifest
- `.claude-plugin/marketplace.json` — Claude Code marketplace catalog (`dev-kit@dev-kit`)
- `package.json` — Oh-My-Pi (`omp`) / npm package metadata
- `hooks.json` — Antigravity root lifecycle hooks (`PreToolUse` safety guards)
- `hooks/hooks.json` — Claude Code lifecycle hooks (`PreToolUse` safety guards)
- `rules/AGENTS.md` — Consolidated always-on house rules (< 4 KB)
- `scripts/` — Guard scripts (`guard-git-push.mjs`, `guard-generated-files.mjs`) + `node --test` suite
- `skills/` — 6 progressive-disclosure skills + ready-to-use linter/template resources & 861-file OSS reference compendium:
  1. `react-architecture` — Decision tree, 3 blueprints, 15-repo maps, vertical slices, monorepo tooling
  2. `react-conventions` — TS 5.x + React house rules, anti-patterns, ESLint/Oxlint/Biome boundary templates
  3. `design-system-ui` — Component selection, semantic tokens, portal/overlay checks
  4. `react-testing-qa` — Behavior-first RTL, Playwright E2E, `react-doctor`, runtime plugin checks
  5. `agent-rules-authoring` — 4-tier `AGENTS.md` / scoped rules / skills / hooks design + starter template
  6. `oss-benchmark-lookup` — Full catalog & notes of all 861 agent/rule/skill/doc files across 15 repos

---

## Installation

### 1. Antigravity (`agy`)

- **Global (all projects on your machine):**
  Copy (or `git clone`) this folder to `~/.gemini/config/plugins/dev-kit`.
- **Per-project (shared with your team via Git):**
  Copy this folder into `<your-project>/.agents/plugins/dev-kit` and commit it.

### 2. Claude Code (`claude`)

- **One-step install (Claude Code 2.1.275+):**
  ```bash
  /plugin install dev-kit --marketplace nhathoagn/dev-kit
  ```
- **CLI two-step install:**
  ```bash
  claude plugin marketplace add nhathoagn/dev-kit
  claude plugin install dev-kit@dev-kit
  ```
- **Load directly from a local clone:**
  ```bash
  claude --plugin-dir /path/to/dev-kit
  ```
- Or copy `skills/` into `.claude/skills/` and `rules/AGENTS.md` into `.claude/CLAUDE.md` in a target repository.

### 3. Oh-My-Pi (`omp`)

- Point `omp` to this package directory (uses `package.json#omp.skills`, `package.json#omp.rules`, and `package.json#omp.extensions`), or copy `skills/` and `rules/AGENTS.md` into your workspace's `.agents/` directory.

---

## Verifying Hooks Locally

```bash
npm test
# or directly:
node --test scripts/guards.test.mjs
```

### Active Guard Hooks (`hooks.json` / `hooks/hooks.json` / `extensions/dev-kit-guards.mjs`)

Antigravity (`hooks.json`), Claude Code (`hooks/hooks.json`), and Oh-My-Pi (`extensions/dev-kit-guards.mjs`) run the same two guard rules:

- **`guard-git-push` (`PreToolUse` on `run_command` / `Bash`):**
  - Blocks (`deny`) force-pushing to `main` / `master`.
  - Forces confirmation (`force_ask` in Antigravity, `ask` in Claude Code) on any `git push`.
- **`guard-generated-files` (`PreToolUse` on `edit_file|write_file` / `Edit|Write|MultiEdit`):**
  - Prompts (`ask`) before editing auto-generated files (`*.gen.ts`, `*.gen.tsx`, `*logicType.ts`, `locales/generated/*`, `*.po`, `*/generated/*`).
- **`inject-rules` (`SessionStart` in Claude Code `hooks/hooks.json`):**
  - Automatically injects `rules/AGENTS.md` into Claude Code sessions so both Antigravity (via native `rules/`) and Claude Code apply the rules without manual copying.
