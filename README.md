# Pulse — Product Analytics Dashboard (baseline, unoptimised)

React + Vite + React Router + Apache ECharts. Dashboard, Products (full CRUD) and Analytics (6 ECharts charts) pages.

> **This is the deliberately UNOPTIMISED starting point** for a JS bundle-optimisation assignment: all pages are imported eagerly, the full `echarts` package is imported, and there is no lazy loading or manual chunking. See `baseline-measurements.md`.

## Requirements
Node.js 20.19+ (or 22.12+), npm 10+.

## Install & run
```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build into dist/
npm run preview    # serve the production build
```

## Structure
- `src/pages/` – DashboardPage, ProductsPage, AnalyticsPage (imported directly in `App.jsx`)
- `src/components/layout|products|analytics|common/`
- `src/components/analytics/EChart.jsx` – `import * as echarts from 'echarts'`
- `src/data/` – mock products and a deterministic 365-day analytics dataset
- `src/hooks/useAnalyticsFilters.js` – date range / category / product filters

## Features
- Products: search, category + status filters, add / edit / delete (in-memory state), validation, empty and loading states.
- Analytics: date-range presets + custom range, category/product filters, revenue line (zoom), product sales bar (revenue/units, click to drill in), category donut (click to filter), stacked area trends, customer activity (dual axis), conversion rate (goal line). Tooltips and legends on all charts; charts resize with their container.
