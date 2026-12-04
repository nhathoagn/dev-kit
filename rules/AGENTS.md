# Dev-Kit Engineering Rules (ReactJS & TypeScript)

Match surrounding local conventions first; these house rules fill gaps where a repo has no stricter local rule.

## 1. Architecture & Module Boundaries
- Prefer domain-oriented vertical slices (`features/<domain>/` or `modules/<domain>/`) over horizontal technical layers (`controllers/`, `services/`, `repositories/`).
- Never import another feature's `internal/` or across sibling screens (`pages/{group}/{sidA}` -> `{sidB}`); cross via public entrypoints, compose at route/shell, and move 2+-screen components/popups to `shared/` or `components/`.
- Keep `index.tsx` (~150–200 lines) top-to-bottom in user-action order (`init/search -> panels -> submit -> dialogs`); large-screen refactors (>60 fields) must keep or reduce file count (no `<50`-line fragmentation).
- Place domain-agnostic utilities in shared `lib/` / `utils/` and reusable UI primitives in `components/ui/` (or `packages/ui`); shared UI must never import from domain features.
- Avoid blanket barrel imports (`index.ts` re-exporting large trees) when direct subpath imports improve tree-shaking and prevent circular dependencies.

## 2. TypeScript & React Code Style
- Use TypeScript strict mode, functional components, and named exports (default exports only where a router/framework requires them).
- Prefer `type` over `interface` (except extending third-party interfaces), union literals over `enum`, and explicit `import type` for type-only imports.
- Never use `any`, `@ts-ignore`, `@ts-expect-error`, or `eslint-disable` / `oxlint-disable` to silence diagnostics—fix the root cause.
- Prefer event handlers or derived values over `useEffect` (no `useWatch`/`useEffect` + skip-first-render refs) and reuse existing repo helpers/UI primitives. Co-locate `applyX`/`clearX` pairs, name submit cleanups (`sanitizeOnSubmit`), drop stale async lookups (ticket/abort + key check), and single-flight writes/key-switches.
- Prefer flat explicit code: use a `mode` union over mutually exclusive booleans, group `> 6–8` child props by role (`screenData`, `screenFlags`, `actions`; never hide server data in Context/Zustand), isolate `useWatch`/popup state in private sub-components within the panel file, and keep multi-step button flows in one sequential pure function.
- Name after domain intent (`useShipRegister`, `unitPrice`), not layout (`bottomOrder`), empty words (`Manage`, `Process`, `Handler`, `Common`, `Misc`, `Data`), or BE/infra term collisions; wrap magic codes in `UPPER_SNAKE` (`as const`) + named predicates (`helpers/*-rules.ts`).
- Keep comments terse (`//`, max 5 lines) for non-obvious **WHY** (invariants, workarounds) or a 3–5 line `index.tsx` signpost explaining **WHY** and main flow—never **WHAT**.

## 3. Security, Generated Files & Self-Improvement
- Bound all external/HTTP string and array validation schemas (`maxLength` / `maxSize` / `.max()`) to prevent unbounded-input DoS.
- Never hand-edit auto-generated files (`*.gen.ts`, `*.gen.tsx`, `*logicType.ts`, `locales/generated/*`, `*.po`); rerun the project's generator instead.
- If a project maintains `.agents/lessons.md`, record recurring user corrections there and review it before repeating similar work.

## 4. Verification & Safety Gates
- Run scoped checks after edits (typecheck `--project` / single package, lint changed files, single test file) rather than full-monorepo scans unless requested.
- Test user-visible behavior via Testing Library (`getByRole`, `user-event`), not internals; add `*.test.ts` with business-sentence names for branching `helpers/*-rules.ts` / `*-submit-plan.ts`.
- **Rule of Two:** If the same mechanism breaks again after a second fix, stop patching and write a short state/contract table before editing further.
- Stop and ask for explicit human approval before running `git push` or destructive database/migration commands.
