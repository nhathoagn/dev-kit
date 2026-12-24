---
name: react-conventions
description: >-
  Enforces production React and TypeScript 5.x coding conventions, hook/state discipline,
  large screen and complex form organization, barrel-import avoidance, comment hygiene,
  input-schema bounds, and linter boundary setup. Use when writing or reviewing React/TS
  code, organizing complex screens/forms, eliminating anti-patterns, or configuring ESLint,
  Oxlint, or Biome in a project.
---

# React & TypeScript Conventions

Production house rules and automated linter templates synthesized from `twenty`, `kibana`, `posthog`, `plane`, `cal.com`, `grafana`, and `bulletproof-react`.

## Steps

1. **Apply rule precedence & review triage before flagging issues:**
   - **Rule Precedence:** **Project Rules (`AGENTS.md`/`CLAUDE.md`, repo linters/structure checks) & Business Spec/CR > `dev-kit` general OSS defaults.** Never flag generic OSS conventions as merge-blocking when a screen follows project rules or legacy parity (e.g., project policy skipping FE unit tests, or keeping legacy form/layout structure).
   - **Severity Separation:** Always separate **Blocking** defects (Spec/CR or BE contract mismatches, data loss/corruption, race conditions, security/runtime crashes) from **Non-blocking** structural/maintainability notes (`prop drilling`, `inline type`, `duplicate logic`, naming/file refactors) so structural suggestions do not dilute priority bug-fix rounds.
   - **Mandatory `react-architecture` pairing on reviews:** Whenever reviewing any React/FE screen, PR, or diff—or delegating to FE/audit subagents (including `fe-kit:reviewer`)—always load `dev-kit:react-architecture` and explicitly pass [SKILL.md](../react-architecture/SKILL.md), [paradigms-patterns-and-fsd.md](../react-architecture/references/paradigms-patterns-and-fsd.md), and [deep-modules-and-seams.md](../react-architecture/references/deep-modules-and-seams.md) in every FE/audit reviewer's prompt to check slice/FSD boundaries, cross-screen imports, module depth/deletion test/seam discipline, state-modeling ladder, 6 FE design patterns, and 8-signal smells.
2. **Apply core TypeScript & React rules:**
   - Strict TypeScript, functional components, named exports only (unless framework routes require default export).
   - Prefer `type` over `interface` (except extending external interfaces), union literals over `enum`, and explicit `import type`.
   - Use TS 5.x idioms where appropriate (`satisfies`, `const` type parameters, `NoInfer<T>`, `using`, `Promise.withResolvers`), avoiding `enum` when `erasableSyntaxOnly` is enabled.
   - Never silence errors with `any`, `@ts-ignore`, `@ts-expect-error`, or `eslint-disable` / `oxlint-disable`.
   - Prefer event handlers, derived values, or dedicated state logic over `useEffect` for state synchronization; ban `useWatch`/`useEffect` with "skip first render" refs when direct event handlers work.
   - Keep large screens & complex forms top-to-bottom readable: `index.tsx` (~150–200 lines) in user-action order with a 3–5 line `//` signpost comment for non-obvious constraints, contiguous pure sequential functions for multi-step button flows, and flat `mode` unions over mutually exclusive booleans.
   - Co-locate `applyX`/`clearX` derived-field pairs (naming submit-only cleanups `sanitizeOnSubmit`/`build*SavePayload`), guard async form lookups against stale responses (ticket/abort + record key check) and concurrent writes (single-flight; a mutation response must never overwrite edits typed after the write started—disable inputs during the write or merge the response), clear or re-derive context-keyed state (row selection, expansion, editing) when its context changes (filter/page/sort/record key—a bulk action must never hit an item the current view hides), group `> 6–8` child props by role (never hide server data in Context/Zustand), and isolate `useWatch`/popup state inside non-exported private sub-components within the same panel file.
   - Name files and symbols after their concrete action or domain (`da1020-validate.ts` for `validateConfirm`, `ship-payload.ts`, `drawing-file-name.ts`); ban generic bucket names (`*-rules`, `*-utils`, `*-helpers`, `*-checks`, `Manage`, `Process`, `Handler`, `Common`, `Misc`, `Data`), redundant qualifiers already implied by the screen (e.g., adding `bulk` when the screen has only one save action), BE/infra terminology collisions, and copying legacy `*-rules` names from sibling screens or templates (rename legacy files only when asked). Wrap magic literal codes in `UPPER_SNAKE` (`as const`) and named domain predicates.
   - Avoid blanket `index.ts` barrel imports when subpath imports preserve tree-shaking and prevent circular dependencies.
   - Bound HTTP input schemas (`maxLength` / `maxSize` / `.max()`) to prevent unbounded-input DoS.
   - Encode output for the target interpreter—input validation never replaces output encoding: user-controlled values exported to CSV/TSV must prefix leading `=`, `+`, `-`, `@` with `'` (a quoted CSV cell still evaluates as a spreadsheet formula); apply the same rule to any exported format with an interpreter (HTML, XML, email).
   - Define a single Form Validation & Error Surface contract per form (FE vs BE boundary, no stacked duplicate FE+BE error blocks, map server 422 field errors to field highlights, single source for error titles).
   - Before adding screen-specific props or branches to shared UI primitives (`components/ui/` or shared `components/`), check existing props and grep all callers for blast radius.
   - Verify **screen-state matrix & Senior Clean Code invariants**: check `shown`/`hidden`/`collapsed`/`disabled` across every region on state transitions, keep nesting `< 3` levels, and enforce Code Honesty (query helpers like `isValid`/`check*`/`can*`/`get*` must not mutate inputs or external state).
3. **Consult detailed house rules, performance & review checklists:**
   - Full React/TS convention guide: [ts-react-house-rules.md](./references/ts-react-house-rules.md)
   - JS/TS/CSS performance, O(n²) avoidance & bundle-size checklist: [performance-checklist.md](./references/performance-checklist.md)
   - Error handling, acyclic dependency hierarchy & code review checklist: [error-handling-and-review.md](./references/error-handling-and-review.md)
   - Large screen & complex form organization rules: [large-screen-organization.md](./references/large-screen-organization.md)
   - Clean code, SLAP, low coupling, pragmatic DI & 4-tier Senior checklist: [clean-code-senior-thinking.md](./references/clean-code-senior-thinking.md)
   - 4-tier architecture map, FSD layers, 6 FE design patterns & 8-signal review smells: [paradigms-patterns-and-fsd.md](../react-architecture/references/paradigms-patterns-and-fsd.md)
4. **Bootstrap project linting & boundaries:**
   - Copy the appropriate starter config from `./resources/` into the target project root and adapt paths:
     - ESLint flat config with feature `zones` & `no-cycle`: [eslint.boundaries.config.mjs](./resources/eslint.boundaries.config.mjs)
     - Oxlint config with `boundaries` & `no-cycle`: [oxlintrc.template.json](./resources/oxlintrc.template.json)
     - Biome config (lint + format): [biome.template.json](./resources/biome.template.json)
5. **Verify after edits:**
   - Run the project's scoped typecheck, lint on changed files, and relevant unit tests before reporting completion.
