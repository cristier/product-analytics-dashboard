import { CATEGORIES } from '../../data/products.js';
import { RANGES } from '../../hooks/useAnalyticsFilters.js';
import { earliestDate, latestDate } from '../../data/analytics.js';

export default function FilterBar({ f }) {
  const inCat = f.products.filter((p) => f.category === 'all' || p.category === f.category);
  return (
    <div className="card filter-bar">
      <div className="seg" role="group" aria-label="Date range">
        {RANGES.map((r) => (
          <button key={r.key} className={f.range === r.key ? 'active' : ''} onClick={() => f.setRange(r.key)}>{r.label}</button>
        ))}
      </div>
      {f.range === 'custom' && (
        <div className="date-range">
          <input type="date" value={f.customStart} min={earliestDate} max={latestDate} onChange={(e) => e.target.value && f.setCustomStart(e.target.value)} aria-label="Start date" />
          <span className="muted">to</span>
          <input type="date" value={f.customEnd} min={earliestDate} max={latestDate} onChange={(e) => e.target.value && f.setCustomEnd(e.target.value)} aria-label="End date" />
        </div>
      )}
      <select value={f.category} onChange={(e) => f.setCategory(e.target.value)} aria-label="Category">
        <option value="all">All categories</option>
        {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
      </select>
      <select value={f.productId} onChange={(e) => f.setProductId(e.target.value)} aria-label="Product">
        <option value="all">All products</option>
        {inCat.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
      </select>
      <button className="btn sm" onClick={f.reset}>Reset</button>
      <span className="muted range-label">{f.start} → {f.end}</span>
    </div>
  );
}
