# 4-Tier Frontend Architecture Map: Paradigms, FSD & Design Patterns

> **Core Lens:** *"Simple screens ask 'What technical piece is it?' → answer with technical units (component, hook). Complex screens ask 'Which business flow does it serve?' → answer with domain slices (lock, checkout, order)."*

> **Rule Precedence (`Project Rules & Spec/CR > dev-kit`):** Apply Vertical Slice, Feature-Sliced Design (FSD), and FSM guidance when designing new modules or executing intentional refactors. When reviewing legacy codebases governed by project conventions (`AGENTS.md`, `CLAUDE.md`, `bin/fe-structure`, legacy parity), treat structural/slice suggestions as **Non-blocking** notes.

---

## 1. The 4-Tier Impact Hierarchy & Cross-Tier Causality

Architectural decisions cascade downward; mistakes at higher tiers carry exponentially larger blast radii:

```text
Tier 4: PARADIGM (Mental Lens)               — How do we view the problem?
  ↓ drives                                     Wrong choice → app-wide rewrite
Tier 3: ARCHITECTURAL PATTERN (Structure)    — How is the system partitioned & connected?
  ↓ drives                                     Wrong choice → folder/module restructuring
Tier 2: DESIGN PATTERN (Localized Solution)  — How do we solve recurring code-level problems?
  ↓ drives                                     Wrong choice → refactor a cluster of files
Tier 1: PRINCIPLE & TECHNIQUE (Hygiene)      — How do we write one function, hook, or file?
                                               Wrong choice → edit 1 function or file
```

**Design top-down, implement bottom-up.**

### Cross-Tier Causality Chains
- **DDD** → leads to **Vertical Slice / FSD** (naturally enforces `SRP` at scale, whereas horizontal `Layered` scatters one domain change across 5–6 technical layers).
- **FSM** → leads to explicit state-transition modeling (flat `mode` union or pure `useReducer` / XState).
- **FP** → leads to **Pure Functions / Immutability** + **SRP / SLAP** in domain helpers.
- **Reactive + Event-Driven** → leads to **Observer** pattern + unidirectional UI/query state (`TanStack Query`, `Flux` / `Zustand`).
- **Strategy** pattern → concrete mechanism to satisfy the **Open/Closed Principle (OCP)**.

---

## 2. Tier 4: Paradigms (Choosing the Mental Lens)

| Paradigm | Views the problem as... | Core primitives | Best fit in Frontend |
|---|---|---|---|
| **Procedural** | Sequential step-by-step execution | `step1() → step2() → step3()` | Linear flows, submit pipelines, CLI/build scripts |
| **Object-Oriented (OOP)** | Stateful entities with behavior | Class, encapsulation, polymorphism | Long-lived engines, canvas/editor models, DI services |
| **Functional (FP)** | Pure transforms over immutable data | Pure functions, immutability, no side-effects | Business rules, validation, pricing/tax math, adapters |
| **Event-Driven** | Broadcast & reaction to occurrences | `emit → listen`, pub/sub decoupling | Cross-widget notifications, telemetry, plugin buses |
| **Reactive** | Data changes automatically propagate | Streams, signals, `TanStack Query`, selectors | Complex reactive UIs, async caches, isolated field watches |
| **Finite State Machine (FSM)** | Explicit states + deterministic transitions | `state + event → nextState` | Stateful lifecycles: lock/unlock, checkout, multi-step submit |
| **Domain-Driven Design (DDD)** | Business domain boundaries & language | Ubiquitous Language, Bounded Context | Large multi-domain apps, complex business workflows |

### Multi-Paradigm Composition in Production React
- **DDD** defines bounded contexts and vertical slice boundaries.
- **FSM** governs complex stateful lifecycles inside a slice.
- **Reactive + Event-Driven** handles UI data subscriptions and decoupled cross-widget events.
- **FP** powers pure business rules, validators, and data transformations (content-named pure modules under `helpers/`, e.g., `*-validate.ts`, `*-pricing.ts`, `*-payload.ts`).

---

## 3. Tier 3: Architectural Patterns

### 3.1 Horizontal / Technical Layering
Partitions code by **technical role** (`UI`, `logic`, `data`):
- **Layered / N-Tier:** `Presentation → Business → Data → Infrastructure`. Simple to bootstrap for small CRUD apps.
- **MVC / MVVM / MVP:** Separates view rendering from controller/view-model coordination.
- **Clean / Hexagonal / Onion Architecture:** Framework-independent domain core at the center; UI, HTTP clients, and storage act as outer adapters.

- **Pros:** Low initial friction; easy to divide tasks by technical specialty.
- **Cons:** As domain complexity grows, one business change ripples across 5–6 horizontal layers.

### 3.2 Vertical / Domain Slicing
Partitions code by **business capability**—each slice owns its UI, logic, and data integration:
- **Vertical Slice Architecture:** Deleting a feature means removing one slice directory rather than hunting across 5–6 global folders.
- **Feature-Sliced Design (FSD)** — 6-layer hierarchy for Frontend (strict **top-down imports only**: each layer may only import from layers strictly below it, never upward or across sibling slices on the same layer):
  ```text
  app/        — providers, router, global initialization, multi-feature composition
  pages/      — route-level screens composing widgets/features
  widgets/    — self-contained composite UI blocks combining features + entities
  features/   — user-facing business actions (e.g., auth, checkout, confirm-order)
  entities/   — core business domain models & read views (e.g., user, order, product)
  shared/     — domain-agnostic ui/, lib/, api/, config/
  ```
- **Micro-Frontends:** Reserve for multi-team independent deployment (see [blueprints-and-tradeoffs.md](./blueprints-and-tradeoffs.md)).

- **Pros:** High discoverability, safe deletion, clear team ownership, bounded blast radius.
- **Cons:** Requires enforced lint boundaries (`boundaries` / `zones` / `no-cycle`) to prevent cross-slice coupling.

### 3.3 Distributed & Data-Flow Patterns on the Frontend (`CQRS`, `Event-Driven`, `Event Sourcing`)
- **Frontend CQRS:** Separate the **Query path** (fast, cached, read-optimized views via `TanStack Query` / selectors) from the **Command path** (validated, single-flight mutation payloads & intent handlers).
- **Event-Driven Architecture:** Decouple independent modules or plugin extensions via typed event buses instead of direct imports.
- **Event Sourcing:** Persist an append-only event log when undo/redo, collaborative CRDT sync, or audit timelines require replaying state.

### 3.4 UI State Architecture & State-Modeling Ladder (`mode` union vs. `useReducer` / FSM)
Harmonize state complexity with flow complexity (see [large-screen-organization.md](../../react-conventions/references/large-screen-organization.md)):
- **Simple linear lifecycle (2–5 mutually exclusive modes):** Use **1 flat `useState` + `mode` union literal** (`mode: 'idle' | 'entry-loading' | 'blank-new' | 'loaded'`) paired with plainly named transition helpers (`openBlankNew`, `unlockScreen`) instead of `useReducer` boilerplate or scattered boolean flags.
- **Branching `state × event` lifecycle:** Escalate to an explicit **FSM (`state + event → nextState`)** via a pure `useReducer` transition table or XState only when transitions depend on both current state and incoming event, guarded transitions, or overlapping async events (e.g., multi-step checkout, lock/stamp/confirm flows).
- **Shared state:** Keep server data in query caches (`TanStack Query`); reserve unidirectional stores (`Zustand` / `Redux` / `Flux`) strictly for shared client state.

### Architecture Selection Formula
- **Small app, few domain rules** → Layered or lightweight feature folders.
- **Medium–large app, heavy forms & cross-field cascades** → Vertical Slice / FSD (see [vertical-slices.md](./vertical-slices.md)).
- **Multi-team enterprise platform** → FSD / Modular Monorepo + Event-Driven contracts (+ Micro-Frontends / Plugin DI when team autonomy requires it).

---

## 4. Tier 2: The 6 High-Frequency Frontend Design Patterns

Of the 23 GoF patterns (*Creational*: Singleton, Factory, Builder, Prototype; *Structural*: Adapter, Composite, Decorator, Facade, Proxy; *Behavioral*: Observer, Strategy, Command, State, Chain of Responsibility), six recur constantly in React/TypeScript codebases:

1. **Adapter** — Translate across boundaries without leaking raw shapes (`URL query params ↔ form values`, `API DTO ↔ UI ViewModel`).
2. **Composite** — Build uniform component trees (`Panel → Section → Field`) using composable children/slots.
3. **Observer** — Subscribe declaratively to external/reactive changes (`TanStack Query`, isolated leaf `useWatch`, event listeners). Avoid `useWatch` + `useEffect` state-sync chains when direct event handlers apply.
4. **Strategy** — Replace growing `if/else` or `switch` blocks with a `Record<Kind, PureFn>` lookup for pricing, validation, or formatting (enforces `OCP`).
5. **Command** — Model each user submission or workflow intent as an explicit action (`confirm-order`, `invalidate`, `sanitizeOnSubmit` / `build*SavePayload`) guarded by single-flight execution.
6. **State** — Replace scattered status `if/else` checks across JSX with a state descriptor map/object that derives allowed actions, disabled controls, and visible regions consistently.

---

## 5. Tier 1 Principles & 8-Signal Refactoring Diagnostic

Apply Tier 1 foundations—**SOLID** (especially `SRP` and `OCP`), **DRY**, **KISS**, **YAGNI**, **SLAP**, **SoC**, **Pure Functions / Immutability**, **Composition over Inheritance**, and **Declarative / Schema-Driven** forms—using the detailed rules and examples in:
- [clean-code-senior-thinking.md](../../react-conventions/references/clean-code-senior-thinking.md)
- [large-screen-organization.md](../../react-conventions/references/large-screen-organization.md)

### 8-Signal Architecture Smell Checklist
Check how many apply to the module under design or planned refactor:
- [ ] Files routinely exceed ~200 lines (`index.tsx` mixes orchestration with field math or constant tables).
- [ ] Components accept `> 6–8` ungrouped props (or stash server data in Context/Zustand to avoid passing props).
- [ ] Hooks combine deep business `if/else` branching, `setValue` calls, and API requests in one body.
- [ ] Helpers import React, mutate form state (`setValue`), or trigger API calls instead of staying pure (`a → b`).
- [ ] Generic dumping-ground names exist (`rules`, `utils`, `common`, `helpers`, `misc`, `manager`, `handler`, `process`, `data`).
- [ ] Changing one form field risks breaking sibling fields (missing co-located `applyX` / `clearX` pairs).
- [ ] Deleting one feature requires edits across 5–6 folders instead of removing 1 slice folder.
- [ ] Stateful flows (`lock`, `submit`, `checkout`) juggle multiple independent boolean `useState` flags.

**Diagnostic threshold:** Checking **3 or more** signals indicates the module has outgrown horizontal layering + scattered booleans and will benefit (during a planned refactor or new module build) from **Vertical Slice / FSD + explicit State Modeling (`mode` union or FSM) + pure domain helpers**.
