import { lazy, Suspense, useState } from 'react';
import FilterBar from '../components/analytics/FilterBar.jsx';
import ChartCard from '../components/analytics/ChartCard.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Spinner from '../components/common/Spinner.jsx';
import { useSimulatedLoad } from '../components/common/useSimulatedLoad.js';
import { useAnalyticsFilters } from '../hooks/useAnalyticsFilters.js';

const RevenueChart = lazy(() => import('../components/analytics/RevenueChart.jsx'));
const SalesChart = lazy(() => import('../components/analytics/SalesChart.jsx'));
const CategoryChart = lazy(() => import('../components/analytics/CategoryChart.jsx'));
const TrendsChart = lazy(() => import('../components/analytics/TrendsChart.jsx'));
const ActivityChart = lazy(() => import('../components/analytics/ActivityChart.jsx'));
const ConversionChart = lazy(() => import('../components/analytics/ConversionChart.jsx'));

// Strategy B: charts (and ECharts) load on demand; the fallback reserves the chart height (320px) to avoid layout shift.
const chartFallback = (
  <div style={{ height: 320, display: 'grid', placeItems: 'center' }}>
    <Spinner label="Loading chart…" />
  </div>
);

export default function AnalyticsPage() {
  const f = useAnalyticsFilters('90');
  const [metric, setMetric] = useState('revenue');
  const loading = useSimulatedLoad([], 600);
  const { days, products, categories } = f.data;

  const pickCategory = (name) => f.setCategory(name);
  const pickProduct = (name) => {
    const p = f.products.find((x) => x.name === name);
    if (p) f.setProductId(String(p.id));
  };

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Analytics</h2>
          <p className="muted">Revenue, sales, audience and conversion performance. Click a bar or donut slice to drill in.</p>
        </div>
      </div>
      <FilterBar f={f} />

      {loading ? (
        <div className="card"><Spinner label="Loading analytics…" /></div>
      ) : days.length === 0 || products.length === 0 ? (
        <div className="card"><EmptyState title="No data for this selection" message="Adjust the date range or product filters." action={<button className="btn" onClick={f.reset}>Reset filters</button>} /></div>
      ) : (
        <div className="chart-grid">
          <ChartCard title="Revenue over time" subtitle="Daily revenue · drag the slider to zoom" className="span-2">
            <Suspense fallback={chartFallback}><RevenueChart days={days} /></Suspense>
          </ChartCard>
          <ChartCard title="Product sales" subtitle="Top 8 products">
            <div className="seg small" role="group" aria-label="Sales metric">
              <button className={metric === 'revenue' ? 'active' : ''} onClick={() => setMetric('revenue')}>Revenue</button>
              <button className={metric === 'units' ? 'active' : ''} onClick={() => setMetric('units')}>Units</button>
            </div>
            <Suspense fallback={chartFallback}><SalesChart products={products} metric={metric} onSelectProduct={pickProduct} /></Suspense>
          </ChartCard>
          <ChartCard title="Category distribution" subtitle="Share of revenue">
            <Suspense fallback={chartFallback}><CategoryChart categories={categories} onSelectCategory={pickCategory} /></Suspense>
          </ChartCard>
          <ChartCard title="Revenue trends" subtitle="Weekly, stacked by category" className="span-2">
            <Suspense fallback={chartFallback}><TrendsChart days={days} categories={categories} /></Suspense>
          </ChartCard>
          <ChartCard title="Customer activity" subtitle="Active users vs. new signups">
            <Suspense fallback={chartFallback}><ActivityChart days={days} /></Suspense>
          </ChartCard>
          <ChartCard title="Conversion rate" subtitle="Weekly, vs. 4% goal">
            <Suspense fallback={chartFallback}><ConversionChart days={days} /></Suspense>
          </ChartCard>
        </div>
      )}
    </div>
  );
}
