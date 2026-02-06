## 2025-05-15 - [Suspense Fallback CLS]
**Learning:** Using a high fixed height (e.g., `100vh`) for a `Suspense` fallback can cause significant Cumulative Layout Shift (CLS) when the component eventually loads, especially if the loaded component is shorter or the viewport is large. A minimal or natural-height fallback (or a specialized skeleton loader) is preferred to reserve space without causing drastic shifts.
**Action:** Always use fixed-height placeholders (like `SkeletonLoader`) or minimal height fallbacks for `Suspense` boundaries to minimize CLS.

## 2025-05-15 - [Pre-existing Jest/ESM Failures]
**Learning:** This codebase has a pre-existing issue where `react-markdown` (and potentially other ESM-only packages) cause Jest to fail because it cannot parse them. This is a known environment limitation in this specific CRA setup.
**Action:** When running tests, distinguish between new failures and the pre-existing `react-markdown` error. Do not attempt to fix the environment unless explicitly tasked, as it involves significant architectural changes to the test runner.

## 2025-05-15 - [Scope Control: ONE Optimization]
**Learning:** For performance agents like Bolt, strictly adhering to the "ONE small improvement" rule is crucial for focused review and reduced regression risk. Bundling multiple optimizations (e.g., code splitting + image lazy loading) makes it harder to isolate issues like CLS or build failures.
**Action:** Focus on the single highest-impact optimization first. If others are identified, document them for future PRs instead of including them in the current one.
