---
name: react-testing-qa
description: >-
  Provides behavior-first React unit, integration, Storybook, Playwright E2E, PR/code review
  protocols, and automated React health-check workflows. Use when reviewing React/TS PRs or
  diffs, writing or fixing React tests, stabilizing flaky E2E specs, verifying plugin runtime
  wiring, or auditing React code quality.
---

# React Testing & QA Gates

Testing strategies and quality gates synthesized from `grafana`, `appsmith`, `plane`, `backstage`, `twenty`, `posthog`, and `kibana`.

## Steps

1. **Apply rule precedence & review triage:**
   - **Rule Precedence:** **Project Rules & Business Spec/CR > `dev-kit` QA defaults.** If a project specifies no FE unit tests (or restricts testing to certain layers) or preserves legacy form/layout structure, follow project policy—never flag missing FE unit tests or OSS pattern differences as merge-blocking.
   - **Severity Separation:** Separate **Blocking** business/Spec/BE-contract/runtime defects from **Non-blocking** structural/maintainability items (`prop drilling`, `inline type`, `duplicate logic`, refactor/test follow-ups) so bug-fix rounds stay focused.
2. **Choose the right test layer:**
   - **Pure business logic / state modules:** Unit-test logic directly without mounting JSX when state lives outside React (e.g., pure TS services, Kea logics, Redux reducers/sagas). Commit pure-helper unit tests (`helpers/` calculations, state transitions, normalization) covering boundary inputs (`""`, `"0"`, negative, decimals, malformed strings, `null`/`undefined`) instead of running throwaway scripts and deleting them. When the project enables FE unit tests, every pure `helpers/` module (e.g., `*-validate.ts`, `*-payload.ts`, `*-pricing.ts`) containing branching/edge cases should have a `*.test.ts` file (placed at the repo's standard test path) with test case names written as clear business sentences.
   - **React components:** Test user-visible behavior via Testing Library (`getByRole`, `getByText`, `@testing-library/user-event`), never internal state or CSS/DOM implementation details.
   - **Seam & dependency discipline:** Match test strategy to dependency category (*in-process* direct tests, *local-substitutable* MSW/MemoryRouter stand-ins, *remote-owned* ports & in-memory adapters, *true external* injected mocks) and **replace, don't layer** — delete obsolete unit tests on collapsed shallow wrappers once interface-level tests cover the behavior ([testing-strategies.md](./references/testing-strategies.md)).
   - **UI primitives & complex states:** Add Storybook stories for visual states alongside component tests.
   - **End-to-End flows:** Use stable semantic/test-id selectors (`data-testid` / e2e selectors) and Page Object Models (POM); distinguish product bugs from test-selector/wait bugs before rewriting assertions.
3. **Run scoped verification (avoid slow full-repo runs during iteration):**
   - Run single-file unit tests first, then package-scoped typecheck and diff-scoped lint.
   - For plugin-based or runtime-wired apps, start the dev app / server to verify zero runtime startup warnings (types and lint alone miss wiring errors).
   - When available, run `npx react-doctor@latest --verbose --diff` as a pre-commit React health check.
4. **Consult detailed testing, PR & verification playbooks:**
   - Full multi-repo testing matrix & flaky-test triage flow: [testing-strategies.md](./references/testing-strategies.md)
   - Conventional Commits, Semantic PRs, bug-fix & feature/a11y & Senior maintainability checklists: [pr-and-verification-checklists.md](./references/pr-and-verification-checklists.md)
   - Code review, systematic debugging, targeted tests, mocks, coverage & CI workflows: [review-debug-and-testing-workflows.md](./references/review-debug-and-testing-workflows.md)
