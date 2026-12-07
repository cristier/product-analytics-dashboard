export default function ChartCard({ title, subtitle, children, className = '' }) {
  return (
    <section className={`card chart-card ${className}`}>
      <header className="chart-head">
        <h3>{title}</h3>
        {subtitle && <span className="muted">{subtitle}</span>}
      </header>
      {children}
    </section>
  );
}
