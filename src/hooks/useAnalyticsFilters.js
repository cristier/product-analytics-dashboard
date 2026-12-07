import { useMemo, useState } from 'react';
import { aggregate, fmtDate, latestDate, earliestDate, DATA_END } from '../data/analytics.js';
import { useProducts } from '../data/ProductsContext.jsx';

export const RANGES = [
  { key: '7', label: '7D', days: 7 },
  { key: '30', label: '30D', days: 30 },
  { key: '90', label: '90D', days: 90 },
  { key: '180', label: '6M', days: 180 },
  { key: '365', label: '1Y', days: 365 },
  { key: 'custom', label: 'Custom' },
];

const startFor = (days) => fmtDate(new Date(DATA_END.getTime() - (days - 1) * 86400000));

export function useAnalyticsFilters(initialRange = '90') {
  const { products } = useProducts();
  const [range, setRange] = useState(initialRange);
  const [customStart, setCustomStart] = useState(startFor(45));
  const [customEnd, setCustomEnd] = useState(latestDate);
  const [category, setCategory] = useState('all');
  const [productId, setProductId] = useState('all');

  const { start, end } = useMemo(() => {
    if (range === 'custom') {
      const s = customStart <= customEnd ? customStart : customEnd;
      const e = customStart <= customEnd ? customEnd : customStart;
      return { start: s < earliestDate ? earliestDate : s, end: e > latestDate ? latestDate : e };
    }
    return { start: startFor(Number(range)), end: latestDate };
  }, [range, customStart, customEnd]);

  const data = useMemo(
    () => aggregate({ start, end, category, productId, products }),
    [start, end, category, productId, products]
  );

  const changeCategory = (c) => {
    setCategory(c);
    setProductId('all');
  };

  return {
    range, setRange, customStart, setCustomStart, customEnd, setCustomEnd,
    category, setCategory: changeCategory, productId, setProductId,
    start, end, data, products,
    reset: () => { setRange(initialRange); setCategory('all'); setProductId('all'); },
  };
}
