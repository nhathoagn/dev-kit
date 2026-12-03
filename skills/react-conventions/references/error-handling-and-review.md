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

## 3. Code Review Checklist (`cal.com`)
- **Control flow & JSX:**
  - Prefer early returns (`throw` / `return` early) for null/permission checks to keep nesting shallow.
  - Prefer **Composition (`children` / slots)** over deep prop drilling.
- **i18n & Security:**
  - Wrap all user-facing frontend copy in localization helpers (`t(...)`); avoid hardcoding raw UI strings when i18n is configured.
  - Never return secret fields (API keys, credentials, tokens) from API responses; use explicit field selection (`select` instead of blanket `include` in ORM queries) to avoid over-fetching and data leaks.
- **PR Sizing & Splitting:**
  - For large changes (`> 500` lines or `> 10` files), split into sequential, focused PRs by layer or feature boundary (e.g., schema/migrations -> backend logic -> frontend UI -> integration tests).
