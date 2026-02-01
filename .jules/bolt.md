## 2025-02-01 - [Code Splitting Homepage & Routes]
**Learning:** In projects with many below-the-fold components and secondary routes, granular code-splitting can significantly reduce the initial JS bundle. Using a `SkeletonLoader` with estimated heights minimizes CLS, and wrapping in an `ErrorBoundary` is essential for robustness against network failures during chunk loading.
**Action:** Always check the main landing page for many imports and routes for large library usage (like `react-markdown`) as prime candidates for `React.lazy`.
