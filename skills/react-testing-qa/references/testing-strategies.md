# React Testing & QA Strategies

Synthesized from `grafana`, `appsmith`, `plane`, `backstage`, `twenty`, `posthog`, and `kibana`.

## 1. Test Pyramid by Architecture Layer

| Layer | What to test | Recommended tool / pattern | Reference Repo |
| :--- | :--- | :--- | :--- |
| **Pure Business Logic / State** | Selectors, reducers, services, Kea logics, AST/DSL transforms | Unit tests without JSX mounting (Jest / Vitest / `node --test`) | `posthog`, `AFFiNE`, `appsmith` |
| **React Components** | User-visible output, accessibility roles, click/type interactions | `@testing-library/react` (`getByRole`, `getByText`) + `@testing-library/user-event` | `twenty`, `bulletproof-react`, `grafana` |
| **Visual States** | Variants, loading/error/empty states | Storybook stories co-located next to components (`*.stories.tsx`) | `posthog`, `mantine`, `twenty` |
| **Plugin / Runtime Wiring** | Lazy routes, DI factories, extension inputs | Start dev app / smoke test and verify zero runtime startup warnings | `backstage` |
| **End-to-End Critical Flows** | Auth, dashboards, CRUD workflows | Playwright with stable semantic/e2e selectors & Page Object Models (POM) | `appsmith`, `grafana`, `kibana`, `cal.com` |

## 2. Flaky E2E Triage (`appsmith` Pattern)
Before editing a failing Playwright/Cypress spec:
1. **Determine whether the failure is a product bug or a test bug:**
   - If selectors/waits are valid and the app renders wrong state or returns unexpected HTTP 4xx/5xx -> fix the **product bug**, never relax assertions.
   - If product behavior is verified correct and the failure is due to brittle selectors, timing races, or outdated assertions -> fix the **test spec** using deterministic waits and stable `data-testid` / role selectors.

## 3. Scoped Iteration vs Final Quality Gates
- **During iteration (fast feedback):**
  - Run a single test file (`vitest run <file>`, `jest <file>`).
  - Run scoped typecheck (`tsc --noEmit -p <pkg>/tsconfig.json`, and remember `nx` / build caches can serve stale passes—verify `twenty-shared` or upstream workspace packages are built first).
  - Run diff-scoped lint & format (`git diff --name-only`).
- **Pre-commit React Health Gate (`plane` Pattern):**
  - Run `npx react-doctor@latest --verbose --diff` (when applicable) to check lint, accessibility, bundle size, and architecture regressions against a 0–100 score.

## 4. Dependency-Category Seam Matrix & "Replace, Don't Layer"

When testing a deepened module (see [deep-modules-and-seams.md](../../react-architecture/references/deep-modules-and-seams.md)), let the module's **dependency category** dictate where the seam lives and how tests cross it:

| Dependency Category | Examples in React/TS | Seam & Adapter Strategy | How to Test |
| :--- | :--- | :--- | :--- |
| **1. In-process** | Pure calculators, reducers, state machines, Zod schemas, in-memory state | No external adapter needed | Test directly through the module's interface |
| **2. Local-substitutable** | HTTP via MSW, `MemoryRouter`, in-memory storage, local DB stand-ins (PGLite) | Keep seam internal; do not expose a port solely for tests | Run the deep module against the local stand-in |
| **3. Remote but owned** | Internal backend APIs, microservices, WebSocket gateways | Define a port at the seam (HTTP/WS adapter in prod, in-memory adapter in tests) | Exercise full module logic against the in-memory adapter |
| **4. True external** | Stripe, Google Maps, Auth0, third-party analytics SDKs | Inject the external dependency as a port | Supply a minimal mock adapter at the seam |

### Testing Strategy: Replace, Don't Layer
- **The interface is the test surface:** Callers and tests cross the same seam. Assert on observable outcomes through the interface, never internal state or private helper calls.
- **Delete obsolete shallow tests after deepening:** When shallow helpers or pass-through wrappers are collapsed into a deep module and covered by interface-level tests, delete the old implementation-coupled unit tests instead of layering both.
- **Refactor survivability:** If an internal refactor breaks a test without changing observable behavior, that test is reaching *past* the interface — rewrite it at the seam.
