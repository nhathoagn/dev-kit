# Conventional Commits, PR Standards & Verification Checklists

Synthesized from `appsmith` (`semantic-pr-validator.mdc`, `bug-fix-verifier.mdc`, `feature-verifier.mdc`, `test-generator.mdc`).

## 1. Conventional Commits & Semantic PR Titles
Use `<type>(<optional-scope>): <description>` (imperative mood, lowercase first letter, no trailing period):
- **Valid types:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`, `revert`.
- **Examples:**
  - Good: `feat(auth): add oauth callback validation`, `fix(editor): resolve stale selection state`
  - Bad: `Added new feature`, `fix - login bug`, `feat(ui): Added modal.`

## 2. Structured PR Description Rules
- Add a concise **TL;DR** at the top if the description exceeds ~500 words or is highly technical.
- Include **screenshots / recordings** for UI changes and link design docs or issues when available.
- Tailor body content by PR type:
  - `feat`: Motivation, what changed, user-facing behavior, how to verify.
  - `fix`: Root cause, reproduction steps, how it is fixed.
  - `perf`: What was slow, what changed, expected improvement.
  - `refactor`: What was refactored, why, confirmation of no unintended behavior change.
  - `build` / `chore`: What changed, why (compatibility/security), version notes.

## 3. Bug Fix Verification Checklist
- **Reproduction first:** Document minimal reproduction steps and write a **failing test** demonstrating the bug before implementing the fix.
- **Root-cause fix:** Fix the underlying cause (not symptoms), keep diff minimal, remove `console.log`, `alert`, hardcoded values, and stray `TODO`s.
- **Regression guard:** Add unit test for the specific fix + boundary/edge cases + E2E test for user-facing flows; verify existing tests pass with no performance regression.

## 4. Feature & Accessibility Verification Checklist
- **Clean boundaries:** UI components should delegate network/persistence calls to services/hooks/API layers rather than calling raw HTTP endpoints directly inside JSX.
- **Colocated test naming:** Keep unit tests colocated (`ComponentName.test.tsx`) and E2E specs structured (`*.spec.ts`).
- **Accessibility (UI features):** Verify semantic HTML elements, ARIA attributes on interactive controls, and full keyboard navigation (`Tab`, `Enter`, `Escape`, focus management).
