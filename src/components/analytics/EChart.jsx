import { useEffect, useRef } from 'react';
// Strategy C: modular Apache ECharts — register only the charts, components and renderer the app uses.
import * as echarts from 'echarts/core';
import { LineChart, BarChart, PieChart } from 'echarts/charts';
import { GridComponent, TooltipComponent, LegendComponent, DataZoomComponent, MarkLineComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';

echarts.use([
  LineChart, BarChart, PieChart,
  GridComponent, TooltipComponent, LegendComponent, DataZoomComponent, MarkLineComponent,
  CanvasRenderer,
]);

export const PALETTE = ['#4f46e5', '#0ea5e9', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#14b8a6', '#ec4899'];

const base = {
  color: PALETTE,
  textStyle: { fontFamily: 'Inter, system-ui, sans-serif' },
  grid: { left: 12, right: 16, top: 48, bottom: 8, containLabel: true },
  tooltip: { trigger: 'axis', backgroundColor: '#111827', borderWidth: 0, textStyle: { color: '#f9fafb' } },
  legend: { top: 0, textStyle: { color: '#4b5563' }, icon: 'roundRect' },
};

export default function EChart({ option, height = 320, onEvents, ariaLabel }) {
  const ref = useRef(null);
  const chartRef = useRef(null);

  useEffect(() => {
    const chart = echarts.init(ref.current, null, { renderer: 'canvas' });
    chartRef.current = chart;
    const ro = new ResizeObserver(() => chart.resize());
    ro.observe(ref.current);
    return () => { ro.disconnect(); chart.dispose(); chartRef.current = null; };
  }, []);

  useEffect(() => {
    chartRef.current?.setOption({ ...base, ...option }, true);
  }, [option]);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart || !onEvents) return;
    Object.entries(onEvents).forEach(([evt, fn]) => chart.on(evt, fn));
    return () => { if (!chart.isDisposed()) Object.keys(onEvents).forEach((evt) => chart.off(evt)); };
  }, [onEvents]);

  return <div ref={ref} style={{ width: '100%', height }} role="img" aria-label={ariaLabel} />;
}

export const axisStyle = {
  axisLine: { lineStyle: { color: '#e5e7eb' } },
  axisLabel: { color: '#6b7280' },
  splitLine: { lineStyle: { color: '#f3f4f6' } },
};
