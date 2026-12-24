# Deep Modules, Seams & Interface Discipline

Shared vocabulary and design tests for evaluating module depth between macro architecture (FSD / vertical slices) and micro clean code (SLAP / pure helpers).

> **Rule Precedence (`Project Rules & Spec/CR > dev-kit`):** Apply these principles when designing new slices, shared hooks/primitives, or planned refactors. On legacy screens governed by project structure rules, report shallow wrappers or hypothetical seams as **Non-blocking** notes.

---

## 1. Shared Vocabulary

Use precise architectural nouns when designing or reviewing module boundaries:

- **Module:** Anything with an **interface** and an **implementation** (a pure helper, custom hook, feature slice, package, or React-free service). Scale-agnostic.
- **Interface:** Everything a caller must know to use the module correctly — not just TypeScript types or props, but also invariants, ordering constraints, error modes, required config, and performance characteristics.
- **Implementation:** The body of code hidden inside the module.
- **Depth:** Leverage at the interface — how much behavior a caller (or test) exercises per unit of interface they must learn. Not a line-count ratio.
  - **Deep module:** Small interface, substantial behavior hidden inside.
  - **Shallow module:** Interface nearly as complex as the implementation (thin pass-through wrappers, 1-to-1 forwarding hooks, `<50`-line fragment files).
- **Seam:** A location where behavior can be altered without editing the caller — where a module's interface lives. Where to place a seam is a separate design decision from what goes behind it.
- **Adapter:** A concrete implementation filling a slot at a seam (e.g., HTTP adapter in production, in-memory adapter in tests).
- **Leverage:** What callers gain from depth (one interface pays back across N call sites and M tests).
- **Locality:** What maintainers gain from depth (changes, bugs, domain knowledge, and verification concentrate in one module instead of scattering across callers).

---

## 2. Core Principles & Self-Checks

### The Deletion Test
Imagine deleting the module (wrapper hook, helper, or pass-through service):
- If complexity **vanishes**, it was a shallow pass-through — collapse or inline it.
- If complexity **reappears across N callers**, it earns its keep as a deep module.

### Seam Discipline (`1 adapter = hypothetical, 2 adapters = real`)
- **Do not introduce a port/seam unless at least two adapters are justified** (typically production + test, or two real runtime targets). A single-adapter interface/port is pure indirection.
- **Internal seams vs. external seams:** A deep module may compose small swappable parts internally (private to its implementation and internal tests) without exposing them through its external interface.

### Interface as the Test Surface
- Callers and tests should cross the **same seam**. If tests must reach *past* the interface into private helpers or internal hook state, the module's seam is likely in the wrong place.
- Good interfaces for testability:
  1. **Accept volatile dependencies, don't instantiate them** (props/parameter injection for clock, HTTP client, storage, 3rd-party SDKs).
  2. **Return results instead of mutating callers** (pure return values over side-effecting `void` mutators).
  3. **Minimize surface area** (fewer entry points and options = fewer tests and simpler setup).

---

## 3. React & TypeScript Deepening Signals

Watch for these recurring shallow-module smells in React/TS codebases:

| Shallow Smell | Deepening Move | Gain (Leverage & Locality) |
| :--- | :--- | :--- |
| Thin `useXxxService` hook forwarding 1-1 to a single query/mutation | Merge query + schema + cache invalidation + error mapping into one deep feature hook or call directly | Fewer hops; cache invalidation stays local to the mutation |
| Pure helper extracted *only* for unit testing while orchestration bugs hide in callers | Collapse back behind the feature module's interface and test the behavior through that seam | Restores locality; tests catch real wiring bugs |
| `interface IOrderRepo` with only one `HttpOrderRepo` and no test fake | Delete the hypothetical seam; introduce a port only when a second adapter exists | Removes indirection and keeps types flat |
| `<50`-line fragmented files splitting one form flow across 8 siblings | Consolidate related sequential steps into one cohesive module with a small public interface | Callers learn one interface instead of bouncing across files |
| Leaf component calling `fetch` / `localStorage` directly | Move I/O behind the slice's data seam and pass data/callbacks down | UI stays pure and testable through props/behavior |

---

## 4. Dependency Categories When Deepening

Classify a candidate's dependencies before merging modules (pairs with [testing-strategies.md](../../react-testing-qa/references/testing-strategies.md)):

1. **In-process** (pure transforms, reducers, state machines, in-memory state): Always deepenable — merge and test directly through the new interface; no adapter needed.
2. **Local-substitutable** (MSW, MemoryRouter, fake storage, PGLite): Deepenable when a local stand-in exists; keep the seam internal and run tests against the stand-in without adding an external port.
3. **Remote but owned** (internal REST/GraphQL/RPC services): Define a port at the seam with a production transport adapter and an in-memory test adapter so domain logic stays in one deep module.
4. **True external** (Stripe, Maps, Auth0, analytics SDKs): Inject the external dependency as a port and provide a mock adapter in tests.
