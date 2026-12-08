# Code Review, Systematic Debugging & Targeted Testing Workflows

Synthesized from `posthog/.claude/agents/` (`code-reviewer.md`, `systematic-debugger.md`, `test-writer.md`), `cal.com/agents/rules/` (`testing-mocking.md`, `testing-coverage-requirements.md`, `testing-incremental.md`), and `appsmith/.cursor/rules/verification/workflow-validator.mdc`.

---

## 1. Code Review Protocol (`posthog/code-reviewer`)
Goal: ship safe, maintainable code fast while explaining **what** and **why** with minimal `diff` patches.

- **Precedence Rule:** **Project Rules & Business Spec/CR > `dev-kit` general OSS checklist.** Never block merge on generic OSS conventions when code follows local project rules or legacy parity (e.g., project policy skipping FE unit tests, or preserving legacy form/layout structure).
- **Skills to Apply:** Run `react-conventions` (code hygiene, hooks/state discipline, error handling, performance), `react-architecture` ([SKILL.md](../../react-architecture/SKILL.md) — vertical-slice/FSD boundaries, state-modeling ladder, 6 FE design patterns, 8-signal diagnostic), `react-testing-qa` (this review protocol, PR/a11y/test gates), and `design-system-ui` ([SKILL.md](../../design-system-ui/SKILL.md) — when the diff touches UI components, tokens/styles, icons, or overlays/portals).
- **Priority Order:**
  1. **Tier 1 — Blocking (Business, BE Contract & Runtime Safety):** Spec/CR deviations, BE API/payload contract mismatches, logic errors, security risks, data loss/corruption, race conditions, nullability/NPEs, unhandled runtime errors.
  2. **Tier 2 — Project-Mandated Gate Violations (Blocking only when required by project rules):** Violations of explicit repo `AGENTS.md`/`CLAUDE.md`, CI gates, or approved CR constraints.
  3. **Tier 3 — Non-Blocking Structure, Maintainability & Performance (`Consider / Follow-up`):** `prop drilling`, `inline type`, `duplicate logic`, naming/splitting refactors, architecture/pattern smells (cross-slice coupling, impure domain helpers, scattered boolean mode flags vs. flat `mode` union / FSM, missing `Adapter`/`Strategy`/`State` tables — see [paradigms-patterns-and-fsd.md](../../react-architecture/references/paradigms-patterns-and-fsd.md)), unmemoized render work, full-library imports, duplication, docs, formatting — always reported separately so priority bug-fix rounds are never diluted.
- **Output Format:** Group findings under `Blocking Issues (Spec / BE Contract / Safety)`, `Project Gate Violations`, `Non-Blocking Structure & Maintainability`, `Performance Notes`, `Positive Observations`, and `Overall Assessment` (`Approve` | `Request Changes` | `Comment Only`) citing exact `Lxx-yy` line ranges and brief `diff` snippets.

---

## 2. Systematic Debugging Protocol (`posthog/systematic-debugger`)
Treat debugging as a scientific process—never guess or randomly mutate code.

1. **Assessment:** Read errors literally, pinpoint exact file/line, note whether failure is deterministic or intermittent.
2. **Evidence Gathering:** Trace data flow, collect logs/stack traces, diff working vs broken state, inspect recent changes and side effects.
3. **Hypothesis Formation:** Clarify intended behavior first, rank concrete hypotheses by likelihood (recent edits first), consider edge cases and concurrency.
4. **Investigation:** Build minimal reproduction, change one variable at a time, verify assumptions explicitly before editing.
5. **Solution & Prevention:** Fix root cause (not symptoms), add regression tests covering edge cases, clean up debug logging.
- **When Stuck (After 3 Attempts):** Stop, step back, walk through the flow step-by-step, question fundamental assumptions, search for similar patterns, or step up/down one abstraction level.

---

## 3. Targeted Test Writing, Mocks, Coverage & Incremental Fixing (`posthog`, `cal.com`)
- **Prevent Redundant Tests (`posthog/test-writer`):**
  - Before writing a test, name the exact realistic regression and input that would fail, and check the nearest existing test first.
  - Extend existing tests when testing a variation of existing behavior; do not generate bloated redundant suites.
  - Assert observable public outcomes—not private calls or internal execution order—at the cheapest reliable boundary.
  - For bug fixes, verify the regression test fails on pre-fix code for the right reason when practical.
- **Interface Fakes Over Deep Mocks (`cal.com/testing-mocking`):**
  - Prefer lightweight fake implementations satisfying the required interface over brittle `mockDeep` structures that cause persistent type mismatches and false positives.
- **Coverage Target (`cal.com/testing-coverage-requirements`):**
  - Aim for **80%+** test coverage on newly added/modified code (near-100% for pure business logic/utilities), covering empty states, boundary conditions, and error paths.
- **Incremental Fixing (`cal.com/testing-incremental`):**
  - Fix typecheck errors **first** (they often cause cascading test failures), then resolve failing unit tests **one file at a time** until clean before moving to the next file.

---

## 4. GitHub Actions CI Workflow Validation (`appsmith/workflow-validator`)
When creating or editing `.github/workflows/*.yml`:
- Ensure top-level `name`, `on` trigger, `jobs`, and explicit `runs-on` per job.
- Pin maintained action versions (e.g., `@v4` for `actions/checkout`, `actions/setup-node`) instead of deprecated tags.
- Declare explicit least-privilege `permissions` blocks whenever a workflow needs write access, and verify referenced secrets/inputs exist.
