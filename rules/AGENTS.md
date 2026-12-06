# Dev-Kit Engineering Rules (ReactJS & TypeScript)

- **Precedence (`Project Rules & Spec/CR > dev-kit`):** Project rules (`AGENTS.md`, `CLAUDE.md`, repo linters) and approved Specs/CRs override `dev-kit` OSS defaults. Never mark OSS pattern differences as merge-blocking when following project conventions or legacy parity (e.g., skipping FE unit tests, keeping legacy form/layout).
- **Review Severity Split:** Separate **Blocking** defects (Spec/CR & BE contract mismatches, data loss, race conditions, security/runtime crashes) from **Non-blocking** structure notes (`prop drilling`, `inline type`, `duplicate logic`, layout refactors) so bug-fix rounds stay focused.

## 1. Architecture & Module Boundaries
- Prefer vertical slices (`features/<domain>/` or `modules/<domain>/`) over horizontal layers (`controllers/`, `services/`, `repositories/`).
- Never import another feature's `internal/` or across sibling screens (`pages/{group}/{sidA}` -> `{sidB}`); cross via public entrypoints, compose at route/shell, and promote 2+-screen UI/popups to `shared/` or `components/`.
- Keep `index.tsx` (~150–200 lines) in user-action order (`init/search -> panels -> submit -> dialogs`); large-screen refactors (>60 fields) must keep or reduce file count (no `<50`-line fragmentation).
- Put domain-agnostic utils in `lib/` / `utils/` and UI primitives in `components/ui/` (`packages/ui`); shared UI must not import features.
- Avoid blanket barrel imports (`index.ts` re-exporting large trees) when subpath imports aid tree-shaking and prevent cycles.

## 2. TypeScript & React Code Style
- Use TS strict mode, functional components, and named exports (default exports only when required by router/framework).
- Prefer `type` over `interface` (except extending third-party interfaces), union literals over `enum`, and `import type`.
- Never silence diagnostics with `any`, `@ts-ignore`, `@ts-expect-error`, or `eslint-disable` / `oxlint-disable`—fix the root cause.
- Prefer event handlers or derived values over `useEffect` (no `useWatch`/`useEffect` + skip-first-render refs) and reuse repo helpers/UI. Co-locate `applyX`/`clearX`, name submit cleanups (`sanitizeOnSubmit`), drop stale lookups (ticket/abort + key check), and single-flight writes/key-switches.
- Prefer flat explicit code: `mode` unions over mutually exclusive booleans, group `> 6–8` child props (`screenData`, `screenFlags`, `actions`; never hide server data in Context/Zustand), isolate `useWatch`/popup state in private sub-components inside the panel file, and keep multi-step button flows in one sequential pure function.
- Name by domain intent (`useShipRegister`, `unitPrice`), not layout (`bottomOrder`), empty words (`Manage`, `Process`, `Handler`, `Common`, `Misc`, `Data`), or BE/infra collisions; wrap magic codes in `UPPER_SNAKE` (`as const`) + predicates (`helpers/*-rules.ts`).
- Keep comments terse (`//`, max 5 lines) for non-obvious **WHY** (invariants, workarounds) or a 3–5 line `index.tsx` signpost—never **WHAT**.

## 3. Security, Generated Files & Self-Improvement
- Bound all external/HTTP string and array validation schemas (`maxLength` / `maxSize` / `.max()`) to prevent DoS.
- Never hand-edit generated files (`*.gen.ts`, `*.gen.tsx`, `*logicType.ts`, `locales/generated/*`, `*.po`); rerun the generator.
- If `.agents/lessons.md` exists, log recurring user corrections there and review before similar work.

## 4. Verification & Safety Gates
- Run scoped checks after edits (package typecheck, changed-file lint, single test) instead of full-monorepo scans unless requested.
- Test user-visible behavior via Testing Library (`getByRole`, `user-event`), not internals; when FE unit tests apply, add `*.test.ts` with business-sentence names for branching `helpers/*-rules.ts` / `*-submit-plan.ts`.
- **Rule of Two:** If the same mechanism breaks after a second fix, stop patching and write a short state/contract table first.
- Stop and ask for explicit human approval before `git push` or destructive DB/migration commands.
