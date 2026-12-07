import { useMemo } from 'react';
import EChart, { axisStyle } from './EChart.jsx';

// Customer activity — bars (new signups) + line (active users), dual axis.
export default function ActivityChart({ days }) {
  const option = useMemo(() => ({
    legend: { data: ['Active users', 'New signups'], top: 0 },
    xAxis: { type: 'category', data: days.map((d) => d.date), ...axisStyle },
    yAxis: [
      { type: 'value', name: 'Active', ...axisStyle },
      { type: 'value', name: 'Signups', ...axisStyle, splitLine: { show: false } },
    ],
    dataZoom: [{ type: 'inside' }],
    series: [
      { name: 'Active users', type: 'line', smooth: true, showSymbol: false, lineStyle: { width: 2.5 }, data: days.map((d) => d.activeUsers) },
      { name: 'New signups', type: 'bar', yAxisIndex: 1, barMaxWidth: 10, itemStyle: { borderRadius: [3, 3, 0, 0], opacity: 0.8 }, data: days.map((d) => d.signups) },
    ],
  }), [days]);
  return <EChart option={option} ariaLabel="Customer activity chart" />;
}
