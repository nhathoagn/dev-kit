# Performance & Bundle Size Checklist (JS/TS, React, CSS)

Synthesized from `appsmith` (`performance-optimizer.mdc`), `cal.com` (`performance-avoid-quadratic.md`, `quality-review-checklist.md`), and `kibana` (`optimize-bundle-size`).

## 1. JavaScript / TypeScript & Algorithms (`appsmith`, `cal.com`)
- **Avoid `O(n²)` complexity:** Never nest `.map()`, `.forEach()`, `.some()`, `.find()`, or `.filter()` inside another loop over large datasets.
  - Replace repeated linear scans (`.find` / `.includes`) with `Map` or `Set` for `O(1)` lookups.
  - For sorted ranges / scheduling / overlaps, use sorting + early exit, two-pointer scans, or binary search (`O(n log n)`).
- **Single-pass transforms:** Avoid chaining `.map().filter()` on large arrays when a single pass (`reduce` or loop) suffices.
- **Date handling in hot loops (`cal.com`):** Prefer native `Date` (`.valueOf()` comparisons) or Day.js `.utc()` over repeated timezone-heavy `.add`/`.diff`/`.isBefore` calls inside loops.
- **Event & Animation hygiene (`appsmith`):**
  - Pair every `addEventListener` with `removeEventListener` (and clean up timers/observers) to prevent memory leaks.
  - Batch DOM mutations and use `requestAnimationFrame` for visual animations instead of `setTimeout`.
  - Memoize genuinely expensive derived computations (`useMemo`, `useCallback`, memoized selectors) without over-memoizing trivial primitives.

## 2. CSS & Rendering Performance (`appsmith`)
- Avoid universal selectors (`* {}`) and deeply nested selectors; prefer flat class selectors over element-type selectors.
- Minimize expensive paint properties (`box-shadow`, `border-radius`, `filter`, `backdrop-filter`) on elements that repaint or animate frequently.
- Apply CSS containment (`contain: layout` / `contain: content`) on isolated heavy subtrees where appropriate.

## 3. Bundle Size & Initial Load (`kibana`)
- Keep entry-chunk (`page load`) bundle size small; move non-critical UI (modals, drawers, charts, editors) behind `React.lazy(() => import(...))`.
- Never import broad barrel files (`index.ts`) from entry/startup contracts—import only the exact modules needed at startup.
- Measure bundle impact before/after significant dependency additions and avoid pulling heavy runtime dependencies into shared entry points.
