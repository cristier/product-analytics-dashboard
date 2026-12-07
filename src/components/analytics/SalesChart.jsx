import { useMemo } from 'react';
import EChart, { axisStyle } from './EChart.jsx';

// Product sales — horizontal bar chart (units + revenue), top 8 products.
export default function SalesChart({ products, metric, onSelectProduct }) {
  const top = useMemo(() => [...products].sort((a, b) => b[metric] - a[metric]).slice(0, 8).reverse(), [products, metric]);
  const option = useMemo(() => ({
    legend: { show: false },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' }, valueFormatter: (v) => (metric === 'revenue' ? `$${Math.round(v).toLocaleString()}` : `${v.toLocaleString()} units`) },
    grid: { left: 12, right: 24, top: 16, bottom: 8, containLabel: true },
    xAxis: { type: 'value', ...axisStyle },
    yAxis: { type: 'category', data: top.map((p) => p.name), ...axisStyle, splitLine: { show: false } },
    series: [{
      name: metric === 'revenue' ? 'Revenue' : 'Units sold', type: 'bar', barMaxWidth: 22,
      itemStyle: { borderRadius: [0, 6, 6, 0] }, emphasis: { focus: 'series' },
      label: { show: true, position: 'right', color: '#6b7280', formatter: ({ value }) => (metric === 'revenue' ? `$${Math.round(value / 1000)}k` : value.toLocaleString()) },
      data: top.map((p) => Math.round(p[metric])),
    }],
  }), [top, metric]);
  const events = useMemo(() => ({ click: (e) => onSelectProduct?.(e.name) }), [onSelectProduct]);
  return <EChart option={option} onEvents={events} ariaLabel="Product sales bar chart" />;
}
