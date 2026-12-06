---
name: design-system-ui
description: >-
  Guides UI component selection, design-system composition, semantic design tokens,
  icon discipline, and portal/overlay verification. Use when building or refactoring React UI
  components, styling with design tokens, migrating component libraries, or reviewing UI PRs.
---

# Design System & UI Composition

Best practices distilled from `gutenberg`, `kibana`, `twenty`, `mantine`, and `shadcn/ui`.

## Steps

1. **Apply rule precedence & review triage:**
   - **Rule Precedence:** **Project Rules & Approved Spec/CR (including legacy form/layout parity) > `dev-kit` UI defaults.** Never raise merge-blocking errors against OSS token, wrapper, or casing guidelines when a screen intentionally preserves project conventions or legacy form/layout structure.
   - **Severity Separation:** Separate **Blocking** functional/contract UI bugs (broken interactions, missing Spec/CR fields, wrong BE error/payload mapping, broken portal focus) from **Non-blocking** structural/style suggestions (`prop drilling`, `inline type`, `duplicate logic`, token/composition polish).
2. **Check existing primitives before building new UI:**
   - Inspect the project's UI package / component registry first (e.g., `components/ui/`, `packages/ui/`, or Design System MCP tools).
   - Never duplicate an existing Button, Modal/Dialog, Select, or icon wrapper; extend public props or compose existing primitives instead.
   - Import icons only from the project's canonical icon wrapper if one exists (avoid bypassing directly to raw icon packs when wrapped).
3. **Respect component encapsulation & tokens:**
   - Customize components via documented public props and composition slots.
   - Never target internal DOM structure, private/generated CSS class names, or use `!important` overrides.
   - Use semantic design tokens based on element purpose and state, not raw hex matches; reserve inline styles for runtime-computed values.
   - Use consistent UI copy casing (e.g., Sentence casing for buttons, tabs, and tooltips when standard in the repo).
4. **Verify overlays, portals, and accessibility:**
   - For modals, popovers, and drawers, inspect the actual portal container and `ownerDocument` to confirm stylesheet delivery, inherited tokens, and focus trapping.
   - Consult [ui-composition-guide.md](./references/ui-composition-guide.md) for the complete checklist and migration rules.
