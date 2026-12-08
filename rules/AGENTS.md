# Dev-Kit Engineering Rules (ReactJS & TypeScript)

- **Precedence:** Project rules (`AGENTS.md`, `CLAUDE.md`, linters) and Specs/CRs override `dev-kit` defaults; never block PRs for OSS differences when following project conventions or legacy parity (e.g., skipped FE unit tests, legacy forms).
- **Severity Split:** Separate **Blocking** bugs (Spec/CR & BE mismatches, data loss, races, security/crashes) from **Non-blocking** notes (`prop drilling`, `inline type`, `duplicate logic`, refactors).
- **Code Review:** Pair `react-conventions`, `react-architecture` (boundaries/state/patterns), `react-testing-qa` (review protocol), + `design-system-ui` (UI PRs).

## 1. Architecture & Module Boundaries
- Prefer vertical slices (`features/<domain>/` or `modules/<domain>/`) over horizontal layers (`controllers/`, `services/`, `repositories/`).
- Never import another feature's `internal/` or across sibling screens (`pages/{group}/{sidA}` -> `{sidB}`); cross via public entrypoints, compose at route/shell, and promote 2+-screen UI/popups to `shared/` or `components/`.
- Keep `index.tsx` (~150–200 lines) in user-action order; large-screen refactors (>60 fields) must keep or reduce file count (no `<50`-line fragments).
- Put domain-agnostic utils in `lib/` / `utils/` and UI primitives in `components/ui/` (`packages/ui`); shared UI must not import features.
- Avoid blanket barrel imports (`index.ts` re-exporting large trees) when subpath imports aid tree-shaking and prevent cycles.

## 2. TypeScript & React Code Style
- Use TS strict mode, functional components, named exports (default only when router/framework requires).
- Prefer `type` over `interface` (except external extends), union literals over `enum`, and `import type`.
- Never silence diagnostics (`any`, `@ts-ignore`, `@ts-expect-error`, `eslint-disable`, `oxlint-disable`)—fix root cause.
- Prefer handlers/derived values over `useEffect` (no `useWatch`/`useEffect` + skip-first-render refs) and reuse repo helpers/UI. Co-locate `applyX`/`clearX`, name cleanups `sanitizeOnSubmit`, guard stale lookups (abort/ticket + key), and single-flight writes.
- Use flat `mode` unions over boolean flags, group `> 6–8` props (`screenData`, `screenFlags`, `actions`; no server data in Context/Zustand), isolate `useWatch`/popups inside private panel sub-components, and keep multi-step flows in one pure function.
- Name by domain intent (`useShipRegister`, `unitPrice`), not layout (`bottomOrder`), empty words (`Manage`, `Process`, `Handler`, `Common`, `Misc`, `Data`), or BE/infra collisions; wrap magic codes in `UPPER_SNAKE` (`as const`) + predicates (`helpers/*-rules.ts`).
- Enforce **SLAP** (1 abstraction level/unit), **Least Surprise** (`get*`/`is*`/`check*` never mutate), and **pragmatic DI** (pass volatile deps via props/params; decouple `DB -> Domain -> API -> UI`).
- Keep comments terse (`//`, max 5 lines) for non-obvious **WHY** (invariants, workarounds) or a 3–5 line `index.tsx` signpost—never **WHAT**.

## 3. Security, Generated Files & Self-Improvement
- Bound all external/HTTP string and array validation schemas (`maxLength` / `maxSize` / `.max()`) to prevent DoS.
- Never hand-edit generated files (`*.gen.ts`, `*.gen.tsx`, `*logicType.ts`, `locales/generated/*`, `*.po`); rerun the generator.
- If `.agents/lessons.md` exists, log recurring user corrections there and review before similar work.

## 4. Verification & Safety Gates
- Run scoped checks (package typecheck, changed-file lint, single test) rather than full-monorepo scans.
- Test behavior via Testing Library (`getByRole`, `user-event`); when FE unit tests apply, add `*.test.ts` (business-sentence names) for branching `helpers/*-rules.ts` / `*-submit-plan.ts`.
- **Rule of Two:** If the same mechanism breaks after a second fix, stop patching and write a short state/contract table first.
- Senior check before finishing: `nesting < 3`, low coupling, safe failures, unit-testable.
- Stop and ask for explicit human approval before `git push` or destructive DB/migration commands.
