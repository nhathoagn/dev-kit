# AGENTS.md

## Architecture & Boundaries
- Feature-based vertical slices: `src/app/` -> `src/features/<domain>/` -> `src/components/`, `src/lib/`, `src/utils/`.
- Never import into another feature's `internal/` files; compose multi-feature flows in `src/app/`.
- Never hand-edit generated files (`*.gen.ts`, `*.gen.tsx`, `locales/generated/*`, `*.po`).

## House Rules (TypeScript & React)
- Functional components and named exports only (except route files required by your framework).
- Use `type` over `interface`, union literals over `enum`, and `import type` for type-only imports.
- Never use `any`, `@ts-ignore`, `@ts-expect-error`, or `eslint-disable` / `oxlint-disable`.
- Prefer event handlers or derived values over `useEffect` for state synchronization.
- Reuse existing helpers in `src/utils/` and UI primitives in `src/components/ui/` before creating new ones.
- Comment only non-obvious WHY (`//`, max 5 lines); never narrate WHAT.

## Scoped Commands
- Typecheck: `pnpm typecheck`
- Lint & format changed files: `pnpm lint <changed-files>`
- Single unit test: `pnpm test <path/to/file.test.tsx>`

## Testing, Lessons & Safety Gates
- Test user-visible behavior via Testing Library (`getByRole`, `user-event`), not internal state.
- Record recurring corrections in `.agents/lessons.md` and review it before repeating similar work.
- Stop and wait for explicit human approval before running `git push` or destructive database migrations.
