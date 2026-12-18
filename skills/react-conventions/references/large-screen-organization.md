# Large Screen & Complex Form Organization

> **Core Principle:** Code is written once and read or modified dozens of times. When choosing between *"clever / heavily abstracted"* code and *"explicit, top-to-bottom readable code understandable in 30 seconds"* (with equivalent performance), **always choose the explicit approach**.

---

## 1. Linear Reading Flow & Derived-Field Management

- **Full screen overview in `index.tsx` (~150–200 lines):** Opening the screen entrypoint must immediately show the screen's skeleton in the exact order users interact with it (`Init / Search` → `Panels` → `Submit / Close` → `Dialogs`), without burying long constant tables or per-field handling inside it.
- **Keep a multi-step business flow contiguous in one place:** The conditional chain for a single button (e.g., 4–5 confirmation prompts before saving, payload preparation) must live in **one pure sequential function read top-to-bottom** using early returns—never fragmented across JSX, child hooks, and parent pages.
- **Explicit event handlers over hidden `useEffect` traps:** When a user clicks a button or edits a field that updates other fields, invoke the update handler directly in the event or async handler so readers trace cause and effect from the click. Ban `useWatch` + `useEffect` paired with *"skip first render"* refs whenever direct event handling works.
- **Co-located `applyX` / `clearX` pairs for derived-field cascades:** When changing a source field clears or updates derived fields, place the `applyX` and `clearX` pair next to each other in the same module. If business rules intentionally preserve draft UI values and strip them only on submit, name the submit sanitizer explicitly (`sanitizeOnSubmit` / `build*SavePayload`) so future readers do not mistake it for a display bug.
- **Guard against race conditions and mid-edit record switches:**
  - Every async lookup populating form fields must discard stale responses (request ticket / `AbortController` + active record key verification) when the user types a new code or switches records.
  - Wrap write and key-switch operations in single-flight protection (e.g., `useSingleFlight`).
  - A mutation response must never overwrite edits the user typed after the mutation started: either disable inputs for the duration of the write, or merge the response into current state. Fields that stay editable during the write and are then reset by the response silently discard keystrokes—this is a data-loss bug, not a cosmetic one.
  - State keyed to a view context (row selection, expansion, editing state) must be re-derived from or cleared on context change (filter, page, sort, record key). A bulk action that applies to an item the current view hides is a defect—scope the state by the visible-row key so a hidden row is never selected.
  - Explicitly define and handle behavior when `isDirty` is true and the user switches child records.

---

## 2. Straightforward Code Over Premature Abstraction

- **One flat `useState` + `mode` union over scattered booleans:** Merge mutually exclusive status flags (`isEntryPending`, `isBlankNew`, etc.) into a single union literal field (e.g., `mode: 'idle' | 'entry-loading' | 'blank-new' | 'loaded'`) paired with plainly named transition functions (`openBlankNew`, `applyOrderConfirmed`, `unlockScreen`). This prevents impossible flag combinations without verbose `useReducer` / `switch-case` boilerplate.
- **Never extract wrapper hooks or helpers just to look "tidy":** If 5–10 lines of straightforward code are clear and used in only one place, keep them inline. Ban generic helpers controlled by opaque `boolean` flags that force readers to jump between files.
- **Group props by role when passing deeply:** When passing `> 6–8 props` to a child form or panel, group them into 2–3 role-based objects (`screenData`, `screenFlags`, `actions`). Never hide server data inside React Context or Zustand just to avoid passing props.

---

## 3. "1 File Name = 1 Intent" & Domain Vocabulary Naming

- **Findable via `Ctrl+P` in 5 seconds:** A file name must accurately predict its contents. Only merge small files when they represent sequential steps of **one single flow with a single caller**; never park an unrelated helper inside another file (*misleading file name*).
- **Name `helpers/` files after their concrete content or action:**
  - Good: `da1020-validate.ts` (`validateConfirm`), `da1021-validate.ts` (`validateRegister`), `ma1030-drawing-file-name.ts`, `order-pricing.ts`, `ship-payload.ts`.
  - Bad: generic buckets (`*-rules.ts`, `*-utils.ts`, `*-helpers.ts`, `*-common.ts`, `*-misc.ts`, `*-manager.ts`, `*-handler.ts`, `*-process.ts`, `*-data.ts`, or vague `*-checks.ts`).
  - **Omit redundant qualifiers already implied by the screen/folder:** Use `da1020-validate.ts` instead of `da1020-bulk-confirm-checks.ts` when DA1020 has only one save action.
  - **Do not copy legacy `*-rules` / `*-utils` names:** Never mimic generic `*-rules` filenames from older sibling screens or templates when creating new files; rename old legacy files only when explicitly asked.
- **Ban empty words and terminology collisions:**
  - Avoid vague names such as `Manage`, `Manager`, `Process`, `Handler`, `Common`, `Misc`, `Data`.
  - Never name UI state using terms already claimed by backend or infrastructure concepts (for example, if `lock_session_id` exists, do not call UI state `*Session`—use the repo's UI vocabulary such as `*ScreenState` or `use...RunSearch`).
- **Read conditions like domain sentences:** Wrap magic literal codes (`'19'`, `'00'`, `'03'`) in `UPPER_SNAKE` (`as const`) constants and named predicate functions (`isInternalSalesSection`, `isForeignCurrency`) inside a content-named helper module (e.g., `order-eligibility.ts`, `da1020-validate.ts`).

---

## 4. Compact Folder Tree, Re-render Isolation & No Cross-Screen Imports

- **Do not create tiny fragmented files during refactors:**
  - Standard screens (10–35 fields) should stay compact at ~6–12 files (`index.tsx` + `components/`).
  - When refactoring large screens (> 60 fields), **preserve or reduce the total file count**—never shatter a screen into dozens of `< 50`-line files that force readers to juggle 10 tabs, and adhere to the project's layer structure checks (e.g., `bin/fe-structure`).
- **Scroll to see sub-components; isolate re-renders locally:** Keep parent `Panel` components at **0 `useWatch`** calls and **0 popup state**. Place `useWatch` subscriptions and popup state inside **non-exported private sub-components in the same panel file** (or an existing section) before splitting out a new `.tsx` file—isolating re-renders while keeping reading contiguous.
- **Ban peer cross-screen imports:** Never allow `pages/{group}/{sidA}` to import internal files from `pages/{group}/{sidB}` (enforce mechanically via ESLint `boundaries` / `no-restricted-imports`). Any lookup popup or component shared by 2 or more screens must be promoted to `shared/` or `components/`.

---

## 5. Signpost Comments & `helpers/` Unit Tests as Living Examples

- **3–5 line signpost comments in `index.tsx`:** When a screen carries non-obvious technical constraints (such as why lock/mutation state stays outside `FormProvider`, why one form handles multiple `_intent`s, or a strict `search -> lock -> stamp` sequence), **require a 3–5 line `//` comment at the top of the entrypoint** explaining **WHY** and the main execution path so newcomers grasp the flow in 30 seconds.
- **Unit test `*.test.ts` for `helpers/` with branching rules:** Every pure `helpers/` module (e.g., `*-validate.ts`, `*-payload.ts`, `*-pricing.ts`) containing branching logic or edge cases **must have a corresponding `*.test.ts` file** (placed in the repository's standard test location so structure checks like `bin/fe-structure` pass). Name test cases as clear business sentences so future maintainers understand every boundary condition in 1 minute and can modify code safely.
