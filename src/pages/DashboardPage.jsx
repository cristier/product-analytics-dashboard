import { lazy, Suspense } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/common/StatCard.jsx';
import ChartCard from '../components/analytics/ChartCard.jsx';
import Spinner from '../components/common/Spinner.jsx';
import { useSimulatedLoad } from '../components/common/useSimulatedLoad.js';
import { useAnalyticsFilters } from '../hooks/useAnalyticsFilters.js';
import { useProducts } from '../data/ProductsContext.jsx';
import { aggregate, money, num, dailyData } from '../data/analytics.js';

const RevenueChart = lazy(() => import('../components/analytics/RevenueChart.jsx'));
const CategoryChart = lazy(() => import('../components/analytics/CategoryChart.jsx'));

// Strategy B: charts (and ECharts) load on demand; the fallback reserves the chart height (320px) to avoid layout shift.
const chartFallback = (
  <div style={{ height: 320, display: 'grid', placeItems: 'center' }}>
    <Spinner label="Loading chart…" />
  </div>
);

const pct = (cur, prev) => (prev ? ((cur - prev) / prev) * 100 : 0);

export default function DashboardPage() {
  const f = useAnalyticsFilters('30');
  const { products } = useProducts();
  const loading = useSimulatedLoad([], 500);
  const { days, categories, products: ranked } = f.data;

  // Previous equal-length period for deltas.
  const n = days.length;
  const lastIdx = dailyData.findIndex((d) => d.date === f.end);
  const prevDays = aggregate({
    start: dailyData[Math.max(0, lastIdx - 2 * n + 1)].date,
    end: dailyData[Math.max(0, lastIdx - n)].date,
    category: 'all', productId: 'all', products,
  }).days;
  const sum = (arr, k) => arr.reduce((s, d) => s + d[k], 0);
  const rev = sum(days, 'revenue'), prevRev = sum(prevDays, 'revenue');
  const orders = sum(days, 'orders'), prevOrders = sum(prevDays, 'orders');
  const visitors = sum(days, 'visitors'), prevVisitors = sum(prevDays, 'visitors');
  const conv = visitors ? (orders / visitors) * 100 : 0, prevConv = prevVisitors ? (prevOrders / prevVisitors) * 100 : 0;

  return (
    <div className="page">
      <div className="page-head">
        <div>
          <h2>Welcome back, Alex 👋</h2>
          <p className="muted">Here’s how your products performed over the last 30 days.</p>
        </div>
        <Link to="/analytics" className="btn primary">Open full analytics</Link>
      </div>

      {loading ? (
        <div className="card"><Spinner label="Loading dashboard…" /></div>
      ) : (
        <>
          <div className="stat-grid">
            <StatCard label="Revenue" value={money(rev)} delta={pct(rev, prevRev)} hint="vs. previous 30 days" />
            <StatCard label="Orders" value={num(orders)} delta={pct(orders, prevOrders)} hint="vs. previous 30 days" />
            <StatCard label="Visitors" value={num(visitors)} delta={pct(visitors, prevVisitors)} hint="vs. previous 30 days" />
            <StatCard label="Conversion rate" value={`${conv.toFixed(2)}%`} delta={pct(conv, prevConv)} hint="visitor → order" />
          </div>
          <div className="chart-grid">
            <ChartCard title="Revenue" subtitle="Last 30 days" className="span-2"><Suspense fallback={chartFallback}><RevenueChart days={days} /></Suspense></ChartCard>
            <ChartCard title="Revenue by category"><Suspense fallback={chartFallback}><CategoryChart categories={categories} /></Suspense></ChartCard>
            <section className="card chart-card">
              <header className="chart-head"><h3>Top products</h3><span className="muted">By revenue</span></header>
              <ol className="top-list">
                {ranked.slice(0, 5).map((p, i) => (
                  <li key={p.name}>
                    <span className="rank">{i + 1}</span>
                    <span className="grow"><strong>{p.name}</strong><span className="muted">{p.category}</span></span>
                    <span>{money(p.revenue)}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>
        </>
      )}
    </div>
  );
}
