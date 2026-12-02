# React & TypeScript House Rules (Synthesized from 15 OSS Repos)

## 1. TypeScript 5.x Discipline (`twenty`, `kibana`, `plane`)
- **Types vs Interfaces:** Prefer `type` over `interface` (use `interface` only when extending third-party declarations). Prefer union string literals or `as const` objects over `enum` (required when `--erasableSyntaxOnly` is active).
- **Type-Only Imports:** Always use `import type` / `export type` (`verbatimModuleSyntax` compatibility and lazy-entry safety like Kibana's `@kbn/eslint/no_sync_import_from_plugin`).
- **Modern TS 5.x Idioms (`plane`):** Use `satisfies` to validate without widening, `const` type parameters (`<const T extends string[]>`), `NoInfer<T>`, `Promise.withResolvers()`, and `using` for disposable resources.
- **Zero Suppression:** Never silence diagnostics with `any`, `@ts-ignore`, `@ts-expect-error`, or `eslint-disable`/`oxlint-disable`. If migrating legacy rules gradually, track baseline exceptions in a dedicated suppression manifest (like Grafana's `eslint-suppressions.json` or Kibana's `.oxlint/`) rather than inline comments.

## 2. React State, Effects & Exports (`twenty`, `posthog`)
- **Functional & Named:** Functional components and named exports only (reserve default exports for framework routes that mandate them). Suffix component prop types with `Props` (`DashboardMenuProps`).
- **Tame `useEffect` & `useState`:**
  - Prefer event handlers or derived selectors over `useEffect` for state updates (`twenty`).
  - For complex multi-part scenes/pages, move state and derived selectors out of JSX into a dedicated logic/store/service layer (`posthog` Kea `*Logic.ts`, `AFFiNE` pure TS services).
- **Reuse Before Rewriting:** Always check shared guards/helpers (`utils/`, `@sniptt/guards`, `lib/`) before writing new utility functions—reimplementing existing helpers is the #1 AI-authored defect noted by `twenty`.

## 3. Imports, Barrel Files & Naming (`cal.com`, `posthog`, `kibana`)
- **Boundary vs Barrel Trade-off:**
  - Enforce feature isolation so Feature A never reaches into Feature B's `internal/` files (`cal.com`, `bulletproof-react`).
  - Avoid large `index.ts` barrel re-exports when they degrade tree-shaking or trigger circular dependencies (`cal.com/agents/rules/quality-avoid-barrel-imports.md`); prefer subpath exports in `package.json#exports` or direct file paths within a feature.
- **Consistent Naming:** Pick one repo convention and stick to it—PascalCase for components/types, camelCase for functions/hooks/logics, descriptive names without cryptic abbreviations (`fieldMetadata`, not `fm`). Avoid generic filenames (`styles.css`) when component-scoped naming (`DashboardMenu.scss`) improves searchability.

## 4. Security, Comments & Auto-Generated Files (`kibana`, `twenty`, `grafana`, `posthog`)
- **Bounded Validation Schemas:** Always cap HTTP request strings/arrays (`maxLength`, `maxSize`, `.max()`) in Zod or schema validators to prevent unbounded-input DoS (`kibana`).
- **Terse `//` Comments:** Max 5 lines, explaining **WHY** (subtle invariant, workaround, external constraint), never **WHAT**. Never paste Slack/Jira/PR chat links in code comments (`grafana`).
- **Generated Files Are Read-Only:** Never manually edit `*logicType.ts` (`posthog`), `*.gen.ts`, `locales/*.po` (`twenty`), or schema-generated artifacts—run the generator and wait for it to finish before judging TypeScript errors.
