# Dev-Kit Engineering Rules (ReactJS & TypeScript)

Match surrounding local conventions first; these house rules fill gaps where a repo has no stricter local rule.

## 1. Architecture & Module Boundaries
- Prefer domain-oriented vertical slices (`features/<domain>/` or `modules/<domain>/`) over horizontal technical layers (`controllers/`, `services/`, `repositories/`).
- Never import into another feature's `internal/` files directly. Cross feature boundaries only through public entrypoints or compose multi-feature flows at the route/app shell layer.
- Place domain-agnostic utilities in shared `lib/` / `utils/` and reusable UI primitives in `components/ui/` (or `packages/ui`); shared UI must never import from domain features.
- Avoid blanket barrel imports (`index.ts` re-exporting large trees) when direct subpath imports improve tree-shaking and prevent circular dependencies.

## 2. TypeScript & React Code Style
- Use TypeScript strict mode, functional components, and named exports (default exports only where a router/framework requires them).
- Prefer `type` over `interface` (except extending third-party interfaces), union literals over `enum`, and explicit `import type` for type-only imports.
- Never use `any`, `@ts-ignore`, `@ts-expect-error`, or `eslint-disable` / `oxlint-disable` to silence diagnostics—fix the root cause.
- Prefer event handlers or derived values over `useEffect` for state synchronization; avoid duplicating existing helpers or UI primitives already in the repo.
- Name hooks, helpers, and constants after domain intent (`useShipRegister`, `unitPrice`), not layout position (`bottomOrder`) or opaque codes (`Editor`, `CODE_40`).
- Keep comments terse (`//`, max 5 lines), explaining non-obvious **WHY** (invariants, workarounds), never narrating **WHAT**.

## 3. Security, Generated Files & Self-Improvement
- Bound all external/HTTP string and array validation schemas (`maxLength` / `maxSize` / `.max()`) to prevent unbounded-input DoS.
- Never hand-edit auto-generated files (`*.gen.ts`, `*.gen.tsx`, `*logicType.ts`, `locales/generated/*`, `*.po`); rerun the project's generator instead.
- If a project maintains `.agents/lessons.md`, record recurring user corrections there and review it before repeating similar work.

## 4. Verification & Safety Gates
- Run scoped checks after edits (typecheck `--project` / single package, lint changed files, single test file) rather than full-monorepo scans unless requested.
- Test user-visible behavior via Testing Library (`getByRole`, `user-event`), not internal implementation details.
- **Rule of Two:** If the same mechanism breaks again after a second fix, stop patching and write a short state/contract table before editing further.
- Stop and ask for explicit human approval before running `git push` or destructive database/migration commands.
