---
name: react-architecture
description: >-
  Guides and audits ReactJS and TypeScript application architecture, folder layout, module
  boundaries, Feature-Sliced Design (FSD), paradigm/pattern selection, monorepo decomposition,
  and vertical-slice design. Use when reviewing React/TS screens, PRs, or diffs with dev-kit
  (always pair with react-conventions on FE/audit reviews to check boundaries, cross-screen
  imports, vertical slices, state modeling, and 8-signal design-pattern smells), starting a
  new React project, refactoring directory structure, choosing single-app vs monorepo, or
  designing plugin/DI boundaries.
---

# React Architecture & Module Boundaries

Distilled from 15 open-source React codebases (`bulletproof-react`, `twenty`, `posthog`, `cal.com`, `plane`, `dub`, `excalidraw`, `appsmith`, `backstage`, `grafana`, `kibana`, `AFFiNE`, `gutenberg`, `mantine`, `ui`).

## Steps

1. **Apply rule precedence & review triage:**
   - **Rule Precedence:** **Project Rules (`AGENTS.md`/`CLAUDE.md`, `bin/fe-structure`, legacy parity) & Business Spec/CR > `dev-kit` OSS architecture defaults.** Never mark OSS folder/vertical-slice deviations as merge-blocking when code follows project conventions or preserves legacy form/layout structure.
   - **Severity Separation:** Report structural/maintainability notes (`prop drilling`, `inline type`, `duplicate logic`, module granularity) as **Non-blocking** improvements separated from **Blocking** business-logic, Spec/CR, or BE-contract defects.
2. **Select the right complexity tier** (avoid over-engineering):
   - **1 app, 1–3 devs (CRUD / standard dashboard):** Feature-based SPA (`src/app/` composing independent `src/features/<domain>/` + shared `src/components/`, `src/lib/`).
   - **1 complex app, 4–15 devs (heavy state / analytics / editor):** Modular domain folders (`modules/<domain>/` or `scenes/<domain>/`) separating logic (`*Logic.ts`, hooks, or pure TS services) from JSX views.
   - **2+ apps or shared SDK/UI kit:** Monorepo (`pnpm` + `Turborepo` or `Nx`) with `apps/` (`web`, `admin`, `docs`) and `packages/` (`ui`, `features/*`, `services`, `types`).
   - **Multi-team platform / 3rd-party plugins / multi-target (Web + Electron + Mobile):** Core runtime + DI (`ApiRef`, `Framework.scope`) + lazy plugin extensions, keeping core business logic 100% React-free.
3. **Enforce feature boundaries & vertical slices:**
   - Organize by domain vertical slice, not horizontal technical layers (`controllers/`, `services/`, `repositories/`).
   - Never import into another feature's `internal/` files or across sibling screens/pages (`pages/{group}/{sidA}` -> `{sidB}`); cross boundaries only via public entrypoints, compose multi-feature flows at the route/app shell layer, and promote lookup popups/components shared by 2+ screens to `shared/` or `components/`.
   - Keep standard screens compact (6–12 files) and preserve or reduce total file count when refactoring large screens (>60 fields) instead of shattering into dozens of `<50`-line files.
   - Apply **deep-module & seam discipline** ([deep-modules-and-seams.md](./references/deep-modules-and-seams.md)): run the **deletion test** on thin wrappers/pass-through hooks (if deleting it makes complexity vanish, collapse it), and introduce a port/seam only when **2+ real adapters** exist (prod + test or multi-target).
   - Keep `DB -> Domain -> API -> UI` shapes decoupled and use pragmatic DI (props/parameter injection for volatile dependencies; avoid DI containers on small/medium apps).
   - Enforce boundaries mechanically with ESLint `zones`, Oxlint `boundaries`/`no-cycle`, `knip` (dead code), and `syncpack` (workspace version alignment).
4. **Run the Architecture Review Checklist (when reviewing React/TS PRs or diffs):**
   - **Boundary & dependency direction:** No cross-slice `internal/` imports, no sibling screen imports (`pages/{group}/{sidA}` -> `{sidB}`), no upward FSD imports (`shared`/`entities`/`features` importing from `widgets`/`pages`/`app`), no `DB -> Domain -> API -> UI` shape leakage, and no leaf UI calling `fetch`/storage directly.
   - **Module depth & seams:** Flag shallow pass-through wrappers failing the deletion test, single-adapter hypothetical ports, or interfaces leaking invariants/ordering constraints across seams.
   - **State-modeling ladder:** Flag scattered boolean lifecycle flags; prefer 1 flat `mode` union for 2–5 linear modes or pure `useReducer`/FSM for branching `state × event` matrices; keep server data in query caches rather than Context/Zustand.
   - **6 FE design patterns & 8-signal smells:** Check `Adapter`, `Composite`, `Observer`, `Strategy`, `Command`, `State` opportunities and the 8-signal diagnostic in [paradigms-patterns-and-fsd.md](./references/paradigms-patterns-and-fsd.md) (impure `helpers/`, `>6–8` ungrouped props, `>200`-line god `index.tsx`, sprawling `if/else` replaceable by `Strategy`/`State` lookup).
   - **Precedence & severity:** Report architecture/slice/pattern notes as **Non-blocking** on legacy screens following project conventions; enforce on new slices or planned refactors.
5. **Consult deep references on demand:**
   - Deep modules, deletion test, seam discipline & dependency categories: [deep-modules-and-seams.md](./references/deep-modules-and-seams.md)
   - 4-tier architecture map (DDD/FSM/FP paradigms, FSD layers, CQRS, 6 FE design patterns & 8-signal diagnostic): [paradigms-patterns-and-fsd.md](./references/paradigms-patterns-and-fsd.md)
   - Decision tree, 3 blueprints, and 5 over-engineering traps: [blueprints-and-tradeoffs.md](./references/blueprints-and-tradeoffs.md)
   - Directory maps & boundary models across 15 repos: [folder-maps-15-repos.md](./references/folder-maps-15-repos.md)
   - Four concrete vertical-slice walkthroughs: [vertical-slices.md](./references/vertical-slices.md)
   - Root tooling, linters, TS `references`, and monorepo setups: [tooling-and-monorepo.md](./references/tooling-and-monorepo.md)
   - Large screen & complex form organization rules: [large-screen-organization.md](../react-conventions/references/large-screen-organization.md)
   - Code review checklist & acyclic dependency hierarchy: [error-handling-and-review.md](../react-conventions/references/error-handling-and-review.md)
   - 3-tier Code Review Protocol (`Blocking` vs `Non-blocking` output format): [review-debug-and-testing-workflows.md](../react-testing-qa/references/review-debug-and-testing-workflows.md)
