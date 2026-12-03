---
name: react-conventions
description: >-
  Enforces production React and TypeScript 5.x coding conventions, hook/state discipline,
  barrel-import avoidance, comment hygiene, input-schema bounds, and linter boundary setup.
  Use when writing or reviewing React/TS code, eliminating anti-patterns, or configuring
  ESLint, Oxlint, or Biome in a project.
---

# React & TypeScript Conventions

Production house rules and automated linter templates synthesized from `twenty`, `kibana`, `posthog`, `plane`, `cal.com`, `grafana`, and `bulletproof-react`.

## Steps

1. **Apply core TypeScript & React rules:**
   - Strict TypeScript, functional components, named exports only (unless framework routes require default export).
   - Prefer `type` over `interface` (except extending external interfaces), union literals over `enum`, and explicit `import type`.
   - Use TS 5.x idioms where appropriate (`satisfies`, `const` type parameters, `NoInfer<T>`, `using`, `Promise.withResolvers`), avoiding `enum` when `erasableSyntaxOnly` is enabled.
   - Never silence errors with `any`, `@ts-ignore`, `@ts-expect-error`, or `eslint-disable` / `oxlint-disable`.
   - Prefer event handlers, derived values, or dedicated state logic over `useEffect` for state synchronization.
   - Avoid blanket `index.ts` barrel imports when subpath imports preserve tree-shaking and prevent circular dependencies.
   - Bound HTTP input schemas (`maxLength` / `maxSize` / `.max()`) to prevent unbounded-input DoS.
   - Define a single Form Validation & Error Surface contract per form (FE vs BE boundary, no stacked duplicate FE+BE error blocks, map server 422 field errors to field highlights, single source for error titles).
   - Before adding screen-specific props or branches to shared UI primitives (`components/ui/` or shared `components/`), check existing props and grep all callers for blast radius.
2. **Consult detailed house rules, performance & review checklists:**
   - Full React/TS convention guide: [ts-react-house-rules.md](./references/ts-react-house-rules.md)
   - JS/TS/CSS performance, O(n²) avoidance & bundle-size checklist: [performance-checklist.md](./references/performance-checklist.md)
   - Error handling, acyclic dependency hierarchy & code review checklist: [error-handling-and-review.md](./references/error-handling-and-review.md)
3. **Bootstrap project linting & boundaries:**
   - Copy the appropriate starter config from `./resources/` into the target project root and adapt paths:
     - ESLint flat config with feature `zones` & `no-cycle`: [eslint.boundaries.config.mjs](./resources/eslint.boundaries.config.mjs)
     - Oxlint config with `boundaries` & `no-cycle`: [oxlintrc.template.json](./resources/oxlintrc.template.json)
     - Biome config (lint + format): [biome.template.json](./resources/biome.template.json)
4. **Verify after edits:**
   - Run the project's scoped typecheck, lint on changed files, and relevant unit tests before reporting completion.
