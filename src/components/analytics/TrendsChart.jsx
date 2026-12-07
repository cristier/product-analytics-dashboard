import { useMemo } from 'react';
import EChart, { axisStyle } from './EChart.jsx';

// Revenue trends — stacked area chart by category, weekly buckets.
export default function TrendsChart({ days, categories }) {
  const option = useMemo(() => {
    const weeks = [];
    for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
    const names = categories.map((c) => c.name);
    return {
      legend: { data: names, top: 0 },
      tooltip: { trigger: 'axis', valueFormatter: (v) => `$${Math.round(v).toLocaleString()}` },
      xAxis: { type: 'category', boundaryGap: false, data: weeks.map((w) => w[0].date), ...axisStyle },
      yAxis: { type: 'value', ...axisStyle, axisLabel: { color: '#6b7280', formatter: (v) => `$${v / 1000}k` } },
      series: names.map((n) => ({
        name: n, type: 'line', stack: 'total', smooth: true, showSymbol: false, areaStyle: { opacity: 0.55 },
        emphasis: { focus: 'series' }, lineStyle: { width: 1.5 },
        data: weeks.map((w) => Math.round(w.reduce((s, d) => s + d.productRows.filter((r) => r.cat === n).reduce((a, r) => a + r.revenue, 0), 0))),
      })),
    };
  }, [days, categories]);
  return <EChart option={option} ariaLabel="Revenue trends stacked area chart" />;
}
