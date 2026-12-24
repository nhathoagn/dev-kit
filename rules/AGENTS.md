---
alwaysApply: true
---

# Dev-Kit Engineering Rules (ReactJS & TypeScript)

- **Precedence:** Project rules (`AGENTS.md`, `CLAUDE.md`, linters) & Specs/CRs override `dev-kit`; never block PRs for project conventions or legacy parity (skipped FE tests, legacy forms).
- **Severity Split:** Separate **Blocking** bugs (Spec/BE mismatches, data loss, races, crashes) from **Non-blocking** notes (`prop drilling`, `inline type`, `duplicate logic`, refactors).
- **Code Review:** Always load & pass both `dev-kit:react-conventions` + `dev-kit:react-architecture` (plus `design-system-ui` for UI, `react-testing-qa` for tests) to every FE/audit reviewer.

## 1. Architecture & Module Boundaries
- Prefer vertical slices (`features/<domain>/` or `modules/<domain>/`) over horizontal layers (`controllers/`, `services/`, `repositories/`).
- Never import another feature's `internal/` or across sibling screens (`pages/{group}/{sidA}` -> `{sidB}`); cross via public entrypoints, compose at route/shell, and promote 2+-screen UI/popups to `shared/` or `components/`.
- Keep `index.tsx` (~150–200 lines) in action order; large-screen refactors (>60 fields) keep or reduce file count (no `<50`-line fragments).
- Prefer **deep modules**: pass the **deletion test** (collapse pass-through wrappers) and open a port/seam only with **2+ adapters** (prod + test).
- Put generic utils in `lib/` / `utils/` and UI primitives in `components/ui/` (`packages/ui`); shared UI never imports features.
- Avoid blanket barrel imports (`index.ts` re-exporting large trees) when subpath imports aid tree-shaking and avoid cycles.

## 2. TypeScript & React Code Style
- Use TS strict mode, functional components, named exports (default only when router/framework requires).
- Prefer `type` over `interface` (except external extends), union literals over `enum`, and `import type`.
- Never silence diagnostics (`any`, `@ts-ignore`, `@ts-expect-error`, `eslint-disable`, `oxlint-disable`)—fix root cause.
- Prefer handlers/derived values over `useEffect` (no `useWatch`/`useEffect` + skip-first-render refs); reuse repo helpers/UI. Co-locate `applyX`/`clearX`, name cleanups `sanitizeOnSubmit`, guard stale lookups & double writes.
- Use flat `mode` unions over booleans, group `> 6–8` props (`screenData`, `screenFlags`, `actions`; no server data in Context/Zustand), isolate `useWatch`/popups in private panel sub-components, and keep multi-step flows in one pure function.
- Name files/symbols by concrete action/domain (`da1020-validate.ts`, `useShipRegister`, `unitPrice`)—not layout, empty buckets (`*-rules`, `*-utils`, `*-helpers`, `Manage`, `Process`, `Handler`, `Common`, `Misc`, `Data`), redundant words, BE collisions, or copied legacy `*-rules`; use `UPPER_SNAKE` (`as const`) + named predicates.
- Enforce **SLAP** (1 abstraction/unit), **Least Surprise** (`get*`/`is*`/`check*` never mutate), and **pragmatic DI** (pass volatile deps via props/params; decouple `DB -> Domain -> API -> UI`).
- Keep comments terse (`//`, ≤5 lines) for non-obvious **WHY** (invariants, workarounds) or a 3–5 line `index.tsx` signpost—never **WHAT**.

## 3. Security, Generated Files & Self-Improvement
- Bound external/HTTP string & array schemas (`maxLength` / `maxSize` / `.max()`) against DoS.
- Never hand-edit generated files (`*.gen.ts`, `*.gen.tsx`, `*logicType.ts`, `locales/generated/*`, `*.po`); rerun generator.
- If `.agents/lessons.md` exists, log recurring corrections there and review before similar work.

## 4. Verification & Safety Gates
- Run scoped checks (package typecheck, changed-file lint, single test) over full-monorepo scans.
- Test behavior via Testing Library (`getByRole`, `user-event`); when FE tests apply, add `*.test.ts` (business-sentence names) for branching `helpers/`.
- **Rule of Two:** If the same mechanism breaks after a second fix, stop patching and write a state/contract table first.
- Senior check before finishing: `nesting < 3`, low coupling, safe failures, unit-testable.
- Ask explicit human approval before `git push` or destructive DB/migration commands.
