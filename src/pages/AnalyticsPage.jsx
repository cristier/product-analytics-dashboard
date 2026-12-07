// Direct, eager imports of every chart — intentionally no React.lazy / dynamic import().
import { useState } from 'react';
import FilterBar from '../components/analytics/FilterBar.jsx';
import ChartCard from '../components/analytics/ChartCard.jsx';
import RevenueChart from '../components/analytics/RevenueChart.jsx';
import SalesChart from '../components/analytics/SalesChart.jsx';
import CategoryChart from '../components/analytics/CategoryChart.jsx';
import TrendsChart from '../components/analytics/TrendsChart.jsx';
import ActivityChart from '../components/analytics/ActivityChart.jsx';
import ConversionChart from '../components/analytics/ConversionChart.jsx';
import EmptyState from '../components/common/EmptyState.jsx';
import Spinner from '../components/common/Spinner.jsx';
import { useSimulatedLoad } from '../components/common/useSimulatedLoad.js';
import { useAnalyticsFilters } from '../hooks/useAnalyticsFilters.js';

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
            <RevenueChart days={days} />
          </ChartCard>
          <ChartCard title="Product sales" subtitle="Top 8 products">
            <div className="seg small" role="group" aria-label="Sales metric">
              <button className={metric === 'revenue' ? 'active' : ''} onClick={() => setMetric('revenue')}>Revenue</button>
              <button className={metric === 'units' ? 'active' : ''} onClick={() => setMetric('units')}>Units</button>
            </div>
            <SalesChart products={products} metric={metric} onSelectProduct={pickProduct} />
          </ChartCard>
          <ChartCard title="Category distribution" subtitle="Share of revenue">
            <CategoryChart categories={categories} onSelectCategory={pickCategory} />
          </ChartCard>
          <ChartCard title="Revenue trends" subtitle="Weekly, stacked by category" className="span-2">
            <TrendsChart days={days} categories={categories} />
          </ChartCard>
          <ChartCard title="Customer activity" subtitle="Active users vs. new signups">
            <ActivityChart days={days} />
          </ChartCard>
          <ChartCard title="Conversion rate" subtitle="Weekly, vs. 4% goal">
            <ConversionChart days={days} />
          </ChartCard>
        </div>
      )}
    </div>
  );
}
