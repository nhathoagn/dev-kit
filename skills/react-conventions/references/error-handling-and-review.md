# Error Handling, Dependency Flow & Code Review Checklist

Synthesized from `cal.com` (`quality-error-handling.md`, `architecture-circular-dependencies.md`, `quality-review-checklist.md`).

## 1. Error Handling Patterns (`cal.com`)
- **Contextual, actionable errors:** Always include relevant entity IDs, inputs, or state in error messages (e.g., `Unable to create booking: user ${userId} has no available slots for ${date}` instead of generic `"Booking failed"`).
- **Decouple domain errors from transport layers:** Keep `features/*` and `services/*` decoupled from HTTP/tRPC/GraphQL frameworks—throw typed domain errors (`ErrorWithCode` / custom domain error classes) inside services and map them to HTTP/RPC status codes only at the controller/router boundary.
- **Form Validation & Error Surface Contract:** Define one validation boundary per field (what FE checks on blur/submit vs what BE owns) so FE and BE never emit stacked duplicate error blocks for the same submit; map server 422 field errors to the matching field highlight and derive error titles from a single source of truth.
- **Shared UI Boundary Check:** Before adding a screen-specific prop, flag, or conditional branch to shared UI primitives (`components/ui/` or shared `components/`), check existing props/hooks and grep all callers to assess blast radius.

## 2. Acyclic Dependency Hierarchy (`cal.com`)
Keep the module dependency graph strictly one-directional (never introduce circular dependencies between layers or packages):

```text
lib / utils / types (lowest — zero feature dependencies)
  ↓
ui primitives / external adapters
  ↓
features / domain modules
  ↓
api / tRPC / transport routers
  ↓
apps / web shell (highest — composes everything)
```

## 3. Code Review Checklist (`cal.com` + Precedence Triage)
- **Precedence (`Project Rules & Spec/CR > dev-kit`):** Defer to repository `AGENTS.md`/`CLAUDE.md`, domain plugins, and approved Specs/CRs. Never block merges for OSS patterns when the code follows project conventions or legacy parity (e.g., no FE unit tests by project rule, or preserving legacy form/layout structure).
- **Severity Split:** Separate **Blocking** Spec/CR, BE-contract, and runtime safety bugs from **Non-blocking** structure/maintainability items (`prop drilling`, `inline type`, `duplicate logic`, file/naming refactors).
- **Architecture, State & Design-Pattern Smells (Non-blocking on legacy; enforce on new slices/refactors):** Check against the 8-signal diagnostic, FSD/vertical-slice boundaries, state-modeling ladder (flat `mode` union for 2–5 linear modes vs. pure `useReducer`/FSM for branching `state × event` matrices), and 6 FE design patterns (`Adapter`, `Composite`, `Observer`, `Strategy`, `Command`, `State`) in [paradigms-patterns-and-fsd.md](../../react-architecture/references/paradigms-patterns-and-fsd.md). Flag impure `helpers/` importing React or calling APIs, cross-slice internal imports, scattered boolean lifecycle flags, or sprawling `if/else` chains replaceable by a `Strategy` / `State` lookup.
- **Screen-state matrix:** On every state transition (init → data → error → recovery/rerender/postback), verify the `shown`/`hidden`/`collapsed`/`disabled` state of each region (filter, header/summary, result table, detail panel, action buttons, error banner) — never text/messages alone. Also check defaults outside `init` (HTML `checked`/`selected`/`value`, DTO, `clear`/lookup reset), hidden event fall-through (`Enter` inside `<form>` submitting implicitly), and CSS cascade at runtime (`getComputedStyle()` + global CSS) before closing a fix or a review.
- **Control flow & JSX:**
  - Prefer early returns (`throw` / `return` early) for null/permission checks to keep nesting `< 3` levels and readable in a single pass.
  - Prefer **Composition (`children` / slots)** over deep prop drilling.
- **Senior Clean Code Self-Check:**
  - **Code Honesty (Command-Query Separation):** Helpers named `isValid*`, `check*`, `can*`, `has*`, or `get*` must remain pure queries—never mutate arguments, component refs, or external state inside them; comments must match actual code behavior.
  - **Change Impact & SRP:** Keep changes isolated to the owning slice; avoid coupling unrelated flows or introducing silent regressions when modifying shared helpers.
  - **Constructive Review:** When flagging an issue during review, state the root cause and provide a concrete fix direction or minimal example.
- **In-flight write & context-keyed state (Blocking):** A mutation response must never reset a form whose fields stayed editable during the write (silent keystroke loss)—require disable-during-write or response-merge. Row selection/expansion must be scoped to the visible context so a bulk action never applies to rows the current filter or page hides.
- **Output encoding (Blocking):** User-controlled data exported to a format with an interpreter must be encoded for that interpreter—CSV/TSV cells leading with `=`, `+`, `-`, `@` need a `'` prefix even when already CSV-quoted; input validation at the boundary does not cover output injection.
- **i18n & Security:**
  - Wrap all user-facing frontend copy in localization helpers (`t(...)`); avoid hardcoding raw UI strings when i18n is configured.
  - Never return secret fields (API keys, credentials, tokens) from API responses; use explicit field selection (`select` instead of blanket `include` in ORM queries) to avoid over-fetching and data leaks.
- **PR Sizing & Splitting:**
  - For large changes (`> 500` lines or `> 10` files), split into sequential, focused PRs by layer or feature boundary (e.g., schema/migrations -> backend logic -> frontend UI -> integration tests).
