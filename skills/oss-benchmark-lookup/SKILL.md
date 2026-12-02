---
name: oss-benchmark-lookup
description: >-
  Provides an indexed lookup hub for all 861 agent, rule, skill, subagent, hook, and
  architecture files cataloged across 15 open-source ReactJS repositories. Use when looking
  up real-world examples, exact file paths, or cross-repo patterns for rules, skills, or hooks.
---

# Open-Source Benchmark Lookup (15 Repos / 861 Files)

Use this skill as a **reference hub**—read only the specific reference file matching what you need instead of loading everything at once.

## Reference Index

| Need | Read |
| :--- | :--- |
| Overview counts, format breakdown & Top 10 highlights | [catalog-index.md](./references/catalog-index.md) |
| Per-repo summary table of all 861 files | [00-full-notes-readme.md](./references/00-full-notes-readme.md) |
| All **266** `AGENTS.md`, `CLAUDE.md`, `copilot-instructions.md`, `.cursorrules` | [01-entry-agents.md](./references/01-entry-agents.md) |
| All **65** scoped rules (`.mdc`, `.instructions.md`, `cal.com/agents/rules/*.md`) | [02-scoped-rules.md](./references/02-scoped-rules.md) |
| All **461** `SKILL.md` files across 15 repos | [03-skills.md](./references/03-skills.md) |
| All **12** subagents & **11** deterministic hooks/scripts | [04-subagents-hooks.md](./references/04-subagents-hooks.md) |
| All **46** `ARCHITECTURE.md`, `DESIGN.md`, `CONTRIBUTING.md`, `lessons.md` | [05-arch-lessons.md](./references/05-arch-lessons.md) |

## Lookup Workflow

1. Identify which category matches the user's question (entry rule, scoped rule, skill, subagent/hook, or architecture doc).
2. Search or read only the matching file in `./references/` above.
3. Return exact file paths, patterns, and trade-offs tailored to the user's project scale.
