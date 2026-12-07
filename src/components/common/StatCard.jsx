export default function StatCard({ label, value, delta, hint }) {
  const up = delta >= 0;
  return (
    <div className="card stat-card">
      <span className="stat-label">{label}</span>
      <span className="stat-value">{value}</span>
      <span className="stat-foot">
        {delta !== undefined && (
          <span className={`delta ${up ? 'up' : 'down'}`}>{up ? '▲' : '▼'} {Math.abs(delta).toFixed(1)}%</span>
        )}
        <span className="muted">{hint}</span>
      </span>
    </div>
  );
}
