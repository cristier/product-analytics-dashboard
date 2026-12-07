# Baseline bundle measurements (unoptimised)

Measured on 2026-12-07 with `npm run build` (Vite 8.4.1), Node v20.19.4.

| Metric | Value |
|---|---|
| Initial JS bundle (raw) |  1403967 bytes (≈ 1,404 kB / 1.34 MiB) — `dist/assets/index-*.js` |
| Initial JS bundle (gzip, as reported by Vite) | 461.52 kB |
| Initial JS bundle (gzip -9, measured with `gzip`) |   455514 bytes (≈ 455.5 kB / 444.8 KiB) |
| Total JS size |  1403967 bytes raw — a single JS chunk, no other JS files |
| CSS | 8.51 kB raw, 2.49 kB gzip (not counted in the JS figures) |
| 250 KB gzipped budget | **Exceeded** by roughly 205 kB (~1.8× the budget) |

Vite also prints the "chunks larger than 500 kB" warning. It was left as is.

## Main dependencies
echarts 6.1.0, react 19.3.1, react-dom 19.3.1, react-router-dom 7.18.7 (dev: vite 8.4.1, @vitejs/plugin-react 6.3.1).

## Apache ECharts integration
`src/components/analytics/EChart.jsx` does `import * as echarts from 'echarts'` (the full package, all chart types, components and renderers). Every chart (Revenue line, Product sales bar, Category donut, Revenue trends area, Customer activity bar+line, Conversion rate line) goes through this wrapper. Dashboard also reuses two of them.

## Why analytics dependencies are loaded upfront
- `App.jsx` statically imports DashboardPage, ProductsPage and AnalyticsPage; no `React.lazy`, `Suspense` or `import()`.
- `AnalyticsPage` statically imports every chart component, and the Dashboard imports chart components too.
- ECharts is imported via the full package entry rather than modular imports.
- `vite.config.js` has no `manualChunks`, no code-splitting config and no bundle plugins.

So the full ECharts library lands in the entry chunk and is downloaded and parsed even on the Products page. No padding code or unused dependencies were added; the size comes from ECharts (the bulk) plus React, React Router and app code.
