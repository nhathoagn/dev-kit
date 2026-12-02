---
name: agent-rules-authoring
description: >-
  Guides authoring and structuring AI agent customizations (AGENTS.md, CLAUDE.md,
  directory-scoped rules, progressive-disclosure skills, subagents, hooks, and lessons loops)
  for any repository. Use when setting up or auditing agent rules, skills, or hooks in a repo.
---

# Authoring Agent Rules, Skills & Hooks

4-tier agent customization architecture distilled from 861 agent, rule, skill, subagent, and hook files across 15 open-source repositories.

## Steps

1. **Design a 4-tier progressive system (do not dump everything into root `AGENTS.md`):**
   - **Tier 1 — Root Always-On (`AGENTS.md` ~50–120 lines, `< 24 KB`):** Keep only architecture boundaries, high-signal house rules, scoped check commands, and critical gotchas (auto-generated files, cache traps). Use symlinks or thin pointers only inside private single-tool repos; keep shared repos self-contained.
   - **Tier 2 — Scoped Rules:** Place directory-scoped `AGENTS.md` inside specialized packages/features (e.g., `packages/ui/AGENTS.md`) instead of bloating the root file.
   - **Tier 3 — On-Demand Skills (`skills/<name>/SKILL.md`):** Move multi-step workflows, migration guides, and bulky references into `skills/*/references/` and `resources/`.
   - **Tier 4 — Deterministic Enforcement & Feedback Loop:** Pair written rules with linters (ESLint/Oxlint/Biome), lifecycle hooks (`hooks.json` guarding `git push` and generated files), and `.agents/lessons.md` to capture recurring corrections.
2. **Start from the vetted template:**
   - Copy and adapt [AGENTS.template.md](./resources/AGENTS.template.md) for new React/TS repositories.
3. **Consult benchmarks & concrete examples:**
   - 4-tier architecture & 15-repo comparison: [four-tier-architecture.md](./references/four-tier-architecture.md)
   - Deep dive into the 10 strongest rule & skill files: [top10-rules-deep-dive.md](./references/top10-rules-deep-dive.md)
