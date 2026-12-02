# UI Composition & Design System Guide

Synthesized from `gutenberg` (`design-system-ui-composition`), `kibana` (`AGENTS.md`), `twenty` (`CLAUDE.md` + `DESIGN.md`), `mantine`, and `shadcn/ui`.

## 1. Component Selection & Reuse
- **Check existing primitives first:** Before building a custom button, modal, drawer, select, or popover, inspect the project's shared UI library (`components/ui/`, `packages/ui/`, or Design System MCP tools).
- **Prefer product wrappers over raw third-party primitives (`kibana`, `twenty`):** If the codebase wraps an underlying library (e.g., `@kbn/ui-*` over `@elastic/eui`, or `twenty-ui/icon` over `@tabler/icons-react`), always import from the wrapper so product behavior and accessibility defaults stay consistent.
- **Smallest public composition:** Compose existing components via documented public props and slots; keep product-specific compositions inside the consuming feature/package rather than polluting shared UI primitives.

## 2. Styling, Encapsulation & Design Tokens
- **Respect encapsulation:** Never target another component's internal DOM structure, private/generated CSS class names, or use `!important` to override appearance (`kibana`). If a public API lacks a needed capability, extend its public props cleanly or consult the owning module.
- **Semantic tokens over raw literals:** Choose design tokens by semantic purpose and state (surface, border, text-muted, danger) rather than matching raw hex values (`gutenberg`). Do not mechanically replace every CSS literal with a token if no semantic token applies; reserve inline `style={{...}}` for runtime-computed coordinates/dimensions (`kibana`).
- **Consistent UI copy casing:** Follow the repo's casing standard—e.g., Sentence casing for buttons, tabs, tooltips, and product names (`Save as view`, not `Save As View`, per `posthog`).

## 3. Portals, Overlays & Document Context
- Whenever rendering modals, tooltips, popovers, or drawers through a portal (`gutenberg`):
  - Inspect the actual portal mount container and its `ownerDocument` (important for iframes, shadow roots, or multi-window apps).
  - Verify stylesheet delivery, inherited CSS custom properties/tokens, and keyboard focus trapping/restoration inside that document.

## 4. UI Testing Scope
- Rely on unit tests in the UI library package for primitive behavior; add local tests in the consuming feature only when your integration or state wiring introduces meaningful regression risk (`gutenberg`).
