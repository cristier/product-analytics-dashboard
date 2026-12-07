import { useMemo } from 'react';
import EChart, { axisStyle } from './EChart.jsx';

// Revenue over time — line chart with zoom slider.
export default function RevenueChart({ days }) {
  const option = useMemo(() => ({
    legend: { data: ['Revenue', '7-day average'], top: 0 },
    xAxis: { type: 'category', data: days.map((d) => d.date), boundaryGap: false, ...axisStyle },
    yAxis: { type: 'value', ...axisStyle, axisLabel: { color: '#6b7280', formatter: (v) => `$${v / 1000}k` } },
    tooltip: { trigger: 'axis', valueFormatter: (v) => `$${Math.round(v).toLocaleString()}` },
    dataZoom: [{ type: 'inside' }, { type: 'slider', height: 18, bottom: 0 }],
    grid: { left: 12, right: 16, top: 48, bottom: 40, containLabel: true },
    series: [
      { name: 'Revenue', type: 'line', smooth: true, showSymbol: false, lineStyle: { width: 2.5 }, data: days.map((d) => Math.round(d.revenue)) },
      {
        name: '7-day average', type: 'line', smooth: true, showSymbol: false, lineStyle: { width: 2, type: 'dashed' },
        data: days.map((_, i) => {
          const w = days.slice(Math.max(0, i - 6), i + 1);
          return Math.round(w.reduce((s, d) => s + d.revenue, 0) / w.length);
        }),
      },
    ],
  }), [days]);
  return <EChart option={option} ariaLabel="Revenue over time line chart" />;
}
