---
name: react-arch-audit
description: >-
  Scans a React/TypeScript codebase for architectural friction and deepening opportunities
  using git hot spots, generates a visual before/after HTML report, and runs a focused
  grilling + Design It Twice interface exploration loop. Use when asked to audit codebase
  architecture, find high-leverage refactors, scan for shallow modules/hooks/wrappers, or
  compare alternative module interfaces before refactoring.
---

# React Architecture Audit & Deepening Workflow

Proactively surface architectural friction and propose **deepening opportunities** that turn shallow React/TypeScript modules into deep ones — optimizing for **leverage**, **locality**, **testability**, and **AI-navigability**.

Built on `dev-kit`'s shared vocabulary in [deep-modules-and-seams.md](../react-architecture/references/deep-modules-and-seams.md) (**module**, **interface**, **implementation**, **depth**, **seam**, **adapter**, **leverage**, **locality**) and **Rule Precedence (`Project Rules & Spec/CR > dev-kit`)**.

## Process

### 1. Scope & Explore (YAGNI via Hot Spots)

Deepening pays off where future changes actually happen — never refactor cold, stable legacy code without a reason:

1. **Scope first:**
   - If the user named a target (a feature slice, screen, package, or pain point), scope to it directly.
   - Otherwise, inspect recent history (`git log --oneline -n 60 --stat` or top-churn paths) to identify **hot spots** that change repeatedly, and explore those first.
2. **Respect project context:**
   - Read local `AGENTS.md` / `CLAUDE.md`, `GLOSSARY.md` (if present), and relevant ADRs (`docs/adr/`).
   - Never re-litigate an ADR unless the architectural friction is severe enough to justify reopening it (mark any ADR conflict explicitly).
   - Preserve project conventions (e.g., legacy screen parity, skipped FE unit tests) — treat structural proposals as **Non-blocking** improvements unless they fix an active defect.
3. **Explore with fresh context:**
   - Spawn a read-only sub-agent (or walk the scoped tree systematically) looking for organic friction rather than rigid checklists:
     - **Bouncing:** Understanding one domain flow requires jumping across 5+ tiny `<50`-line files or thin hooks.
     - **Shallow modules:** Wrappers (`useXxxService`, pass-through hooks, thin HOCs) whose interface is nearly as complex as their implementation.
     - **Lost locality:** Pure helpers extracted solely for unit testing while orchestration bugs hide in callers.
     - **Seam leakage:** Cross-slice `internal/` imports, sibling screen imports (`pages/{group}/{sidA}` -> `{sidB}`), `DB -> API -> UI` shape leakage, or leaf components calling `fetch`/storage directly.
     - **Hypothetical seams:** Single-adapter interfaces/ports/DI factories with no second adapter (prod + test).
     - **Hard-to-test surfaces:** Modules that require reaching past their interface or mocking internals.
   - Apply the **deletion test** to every suspected shallow module: if deleting it makes complexity vanish, flag it for collapse.
   - Classify each candidate's dependencies using the 4-category matrix in [deep-modules-and-seams.md](../react-architecture/references/deep-modules-and-seams.md) (`in-process`, `local-substitutable`, `ports & adapters`, `mock`).

### 2. Present Candidates as a Visual HTML Report

Write a single self-contained HTML report to the OS temp directory (`<tmpdir>/architecture-review-<timestamp>.html` — never pollute the repo), open it for the user (`start` on Windows, `open` on macOS, `xdg-open` on Linux), and print its absolute path.

Follow the scaffold, diagram patterns (Mermaid + hand-built CSS/SVG mass diagrams, cross-sections, call-graph collapse), and concise tone in [html-report.md](./references/html-report.md).

Each candidate card includes:
- **Title & badges:** Recommendation strength (`Strong`, `Worth exploring`, `Speculative`) + dependency category tag.
- **Files:** Monospaced list of involved modules.
- **Before / After visual diagram:** Side-by-side schematic showing shallowness/leakage vs. deepened module.
- **Problem (1 sentence)**, **Solution (1 sentence)**, **Wins** (short bullets phrased in glossary terms: *locality*, *leverage*, *interface*, *seam*), and **ADR callout** (only if revisiting an existing ADR).
- End with a **Top recommendation** card naming which candidate to tackle first and why.

Do **not** propose concrete TypeScript interfaces yet. Ask the user: *"Which of these candidates would you like to explore?"*

### 3. Grilling & Interface Exploration Loop

Once the user picks a candidate, walk the decision tree before writing code:
- Clarify constraints, invariants, ordering rules, error modes, dependency category, seam placement, and which old shallow tests will be deleted under **replace, don't layer** ([testing-strategies.md](../react-testing-qa/references/testing-strategies.md)).
- **Inline side effects as decisions crystallize:**
  - If a new domain concept is named or sharpened and `GLOSSARY.md` exists (or the user wants one), update `GLOSSARY.md`.
  - If the user rejects or defers a candidate for a durable architectural reason, offer to record a short ADR with its **ceiling** (the concrete threshold—e.g. screen count, row count, load—where the ADR expires and future audits should reopen it).
- **Explore alternative interfaces (`Design It Twice`):**
  - Skip this step when the fix is a straightforward deletion or collapse. When the chosen module is a shared primitive, complex hook, or high-leverage seam, follow [design-it-twice.md](./references/design-it-twice.md) to spawn 3+ parallel sub-agents under contrasting design constraints, compare on **depth**, **locality**, and **seam placement**, and give one concrete recommendation (or hybrid).
- **Handoff to implementation:**
  - Once the user approves a refactor direction, execute edits under the repo's verification workflow; if `fe-kit` is active, hand off implementation to `fe-kit`'s edit gates (`Runtime owner`, `Decision`, `Interface depth` / `posd-checklist`) and close with `convergence-gate`.
