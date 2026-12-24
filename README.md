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
- `skills/` — 7 progressive-disclosure skills + ready-to-use linter/template resources & 861-file OSS reference compendium:
  1. `react-architecture` — 4-tier paradigm/FSD/pattern map, deep modules & seam discipline, decision tree, 3 blueprints, 15-repo maps, vertical slices, monorepo tooling
  2. `react-conventions` — TS 5.x + React house rules, anti-patterns, ESLint/Oxlint/Biome boundary templates
  3. `design-system-ui` — Component selection, semantic tokens, portal/overlay checks
  4. `react-testing-qa` — Behavior-first RTL, dependency-category seam testing (*replace, don't layer*), Playwright E2E, `react-doctor`, runtime plugin checks
  5. `react-arch-audit` — Proactive hot-spot architecture scan (`git log`), visual before/after HTML report, grilling loop, and parallel *Design It Twice* interface exploration
  6. `agent-rules-authoring` — 4-tier `AGENTS.md` / scoped rules / skills / hooks design + starter template
  7. `oss-benchmark-lookup` — Full catalog & notes of all 861 agent/rule/skill/doc files across 15 repos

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

## Verifying Hooks & Plugin Locally

```bash
npm test
npm run lint
npm run typecheck
# or directly:
node --test scripts/guards.test.mjs
```

### Active Guard Hooks (`hooks.json` / `hooks/hooks.json` / `extensions/dev-kit-guards.mjs`)

Antigravity (`hooks.json`), Claude Code (`hooks/hooks.json`), and Oh-My-Pi (`extensions/dev-kit-guards.mjs`) run the same two guard rules:

- **`guard-git-push` (`PreToolUse` on `run_command` / `Bash`):**
  - Splits shell chains (`&&`, `||`, `;`, `|`, subshells), strips heredocs/redirections, and ignores commit messages (`-m`, `--message`, heredoc) so only actual `git push` commands are checked.
  - Blocks (`deny`) force-pushing (`--force`, `-f`, `--force-with-lease`, `+refspec`) to `main` / `master` (explicit target refspec or current/upstream branch when omitted).
  - Forces confirmation (`force_ask` in Antigravity, `ask` in Claude Code, native `ctx.ui.confirm` in omp) on any safe `git push`; non-interactive omp sessions still block because human approval is unavailable. Statically visible `git push` text inside omp eval cells is checked best-effort; dynamically hidden commands cannot be inspected.
- **`guard-generated-files` (`PreToolUse` on `edit_file|write_file|replace_file_content|multi_replace_file_content` / `Edit|Write|MultiEdit`):**
  - Prompts (`ask`, or native `ctx.ui.confirm` in omp) before editing auto-generated files (`*.gen.ts`, `*.gen.tsx`, `*logicType.ts`, `locales/generated/*`, `*.po`, `*/generated/*`).
- **`inject-rules` (`SessionStart` in Claude Code `hooks/hooks.json`):**
  - Automatically injects `rules/AGENTS.md` into Claude Code sessions so both Antigravity (via native `rules/`) and Claude Code apply the rules without manual copying.

---

## Ownership With `fe-kit` And `evidence-guard`

When the three plugins run in one flow, ownership is split rather than stacked:

- `dev-kit` owns React/TS engineering conventions, generated-file safety, and human approval before `git push`.
- `fe-kit` owns implementation, architecture and review.
- `evidence-guard` owns executable verification receipts for commit/push/PR evidence.

`dev-kit` works without either plugin. Push approval does not replace verification when `evidence-guard` is active. On omp, the adapter checks direct `sh` literals in eval and handles nested Bash calls at execution, not twice. Dynamic subprocesses and direct filesystem operations can escape these checks.

`rules/AGENTS.md` carries omp rule frontmatter (`alwaysApply: true`) so omp discovers it through the conventional `rules/` plugin surface. Claude Code injection strips that frontmatter before adding the rule content to session context.

---

## Sync Notes (Claude Code / Antigravity & `fe-kit` / `devin-dev-kit`)

- **Cross-host manifest & hook parity:**
  - **Antigravity (`agy`):** Root `plugin.json` + root `hooks.json` + native `rules/AGENTS.md` + `skills/`.
  - **Claude Code (`claude`):** `.claude-plugin/plugin.json` + `.claude-plugin/marketplace.json` + `hooks/hooks.json` (includes `SessionStart` `inject-rules.mjs`) + `skills/`.
  - **Oh-My-Pi (`omp`):** `package.json#omp` + `extensions/dev-kit-guards.mjs` + `rules/AGENTS.md` + `skills/`.
  - All 4 manifests (`plugin.json`, `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `package.json`) share synchronized `version` and `author.name`, verified by `npm run lint` (`scripts/validate-plugin.mjs`).
- **Sync boundaries with `fe-kit` / `devin-dev-kit`:**
  - **Sync both ways:** `scripts/guard-git-push.mjs`, `scripts/guard-generated-files.mjs`, `scripts/inject-rules.mjs`, `scripts/validate-plugin.mjs`, and `scripts/guards.test.mjs` so hook bug fixes (chain splitting, commit/heredoc exclusion, `+refspec` & upstream branch detection) stay aligned.
  - **Do NOT overwrite when syncing from `fe-kit` / `devin-dev-kit` into `dev-kit`:**
    1. Keep `dev-kit`'s **Rule Precedence (`Project Rules & Spec/CR > dev-kit`)** and **Review Severity Split (Blocking Spec/BE-contract/safety defects vs Non-blocking `prop drilling` / `inline type` / `duplicate logic` structure notes)** in `rules/AGENTS.md` and `skills/{react-conventions,react-architecture,design-system-ui,react-testing-qa}/` so project-specific rules (e.g., skipping FE unit tests or preserving legacy form/layout) are never overridden by OSS defaults.
    2. Keep repo-specific identity fields (`name`, `repository`, `omp.extensions`) and host-specific hook paths (`hooks.json` root `./scripts/...` vs `hooks/hooks.json` `${CLAUDE_PLUGIN_ROOT}/scripts/...`) intact.
