import { useMemo } from 'react';
import EChart from './EChart.jsx';

// Category distribution — donut chart.
export default function CategoryChart({ categories, onSelectCategory }) {
  const total = categories.reduce((s, c) => s + c.value, 0);
  const option = useMemo(() => ({
    tooltip: { trigger: 'item', formatter: '{b}: ${c} ({d}%)' },
    legend: { top: 0, type: 'scroll' },
    series: [{
      name: 'Revenue', type: 'pie', radius: ['52%', '76%'], center: ['50%', '57%'],
      avoidLabelOverlap: true, itemStyle: { borderColor: '#fff', borderWidth: 3, borderRadius: 6 },
      label: { show: true, position: 'center', formatter: () => `{v|$${Math.round(total / 1000)}k}\n{l|Total revenue}`, rich: { v: { fontSize: 24, fontWeight: 700, color: '#111827' }, l: { fontSize: 12, color: '#6b7280', padding: [6, 0, 0, 0] } } },
      emphasis: { scaleSize: 6, label: { show: true, formatter: '{b|{b}}\n{d|{d}%}', rich: { b: { fontSize: 13, color: '#6b7280' }, d: { fontSize: 24, fontWeight: 700, color: '#111827' } } } },
      labelLine: { show: false },
      data: categories,
    }],
  }), [categories, total]);
  const events = useMemo(() => ({ click: (e) => onSelectCategory?.(e.name) }), [onSelectCategory]);
  return <EChart option={option} onEvents={events} ariaLabel="Category distribution donut chart" />;
}
