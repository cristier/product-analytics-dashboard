import { useMemo } from 'react';
import EChart, { axisStyle } from './EChart.jsx';

// Conversion rate — weekly line chart with a goal markLine.
export default function ConversionChart({ days }) {
  const option = useMemo(() => {
    const weeks = [];
    for (let i = 0; i < days.length; i += 7) weeks.push(days.slice(i, i + 7));
    const rate = (w, k) => {
      const v = w.reduce((s, d) => s + d.visitors, 0) || 1;
      return +((w.reduce((s, d) => s + d[k], 0) / v) * 100).toFixed(2);
    };
    return {
      legend: { data: ['Visitor → order', 'Visitor → signup'], top: 0 },
      tooltip: { trigger: 'axis', valueFormatter: (v) => `${v}%` },
      xAxis: { type: 'category', data: weeks.map((w) => w[0].date), ...axisStyle },
      yAxis: { type: 'value', ...axisStyle, axisLabel: { color: '#6b7280', formatter: '{value}%' } },
      series: [
        {
          name: 'Visitor → order', type: 'line', smooth: true, symbolSize: 7, lineStyle: { width: 2.5 },
          markLine: { silent: true, symbol: 'none', lineStyle: { color: '#ef4444', type: 'dashed' }, label: { formatter: 'Goal 4%' }, data: [{ yAxis: 4 }] },
          data: weeks.map((w) => rate(w, 'orders')),
        },
        { name: 'Visitor → signup', type: 'line', smooth: true, symbolSize: 7, lineStyle: { width: 2.5 }, data: weeks.map((w) => rate(w, 'signups')) },
      ],
    };
  }, [days]);
  return <EChart option={option} ariaLabel="Conversion rate chart" />;
}
