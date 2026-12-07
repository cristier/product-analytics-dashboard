import { initialProducts } from './products.js';

// Deterministic pseudo-random generator so charts are stable between reloads.
function mulberry32(seed) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const DAYS = 365;
export const DATA_END = new Date(Date.UTC(2026, 11, 6)); // 2026-12-06
const DAY_MS = 86400000;

export const fmtDate = (d) => d.toISOString().slice(0, 10);

// Popularity weight per product (units/day baseline).
const BASE_UNITS = { 1: 14, 2: 22, 3: 5, 4: 1.6, 5: 1.1, 6: 2.2, 7: 9, 8: 3, 9: 7, 10: 1.8, 11: 3.2, 12: 2.5 };

function build() {
  const rand = mulberry32(20261206);
  const rows = [];
  for (let i = DAYS - 1; i >= 0; i--) {
    const date = new Date(DATA_END.getTime() - i * DAY_MS);
    const dow = date.getUTCDay();
    const weekend = dow === 0 || dow === 6 ? 0.72 : 1;
    const growth = 0.75 + ((DAYS - i) / DAYS) * 0.55; // steady growth
    const season = 1 + 0.12 * Math.sin((date.getUTCMonth() / 12) * Math.PI * 2);
    const productRows = initialProducts.map((p) => {
      const units = Math.max(0, Math.round(BASE_UNITS[p.id] * weekend * growth * season * (0.7 + rand() * 0.6)));
      return { productId: p.id, units, revenue: +(units * p.price).toFixed(2) };
    });
    const visitors = Math.round(1800 * weekend * growth * (0.85 + rand() * 0.3));
    const signups = Math.round(visitors * (0.045 + rand() * 0.02));
    const activeUsers = Math.round(visitors * (0.38 + rand() * 0.08));
    const sessions = Math.round(activeUsers * (1.6 + rand() * 0.5));
    const orders = productRows.reduce((s, r) => s + (r.units > 0 ? Math.ceil(r.units / 1.4) : 0), 0);
    rows.push({ date: fmtDate(date), productRows, visitors, signups, activeUsers, sessions, orders });
  }
  return rows;
}

export const dailyData = build();
export const earliestDate = dailyData[0].date;
export const latestDate = dailyData[dailyData.length - 1].date;

export function aggregate({ start, end, category, productId, products = initialProducts }) {
  const byId = Object.fromEntries(products.map((p) => [p.id, p]));
  const allowed = (pr) => {
    const p = byId[pr.productId];
    if (!p) return false;
    if (category && category !== 'all' && p.category !== category) return false;
    if (productId && productId !== 'all' && String(pr.productId) !== String(productId)) return false;
    return true;
  };

  const days = dailyData.filter((d) => d.date >= start && d.date <= end).map((d) => {
    const pr = d.productRows.filter(allowed).map((r) => ({ ...r, cat: byId[r.productId].category }));
    const revenue = pr.reduce((s, r) => s + r.revenue, 0);
    const units = pr.reduce((s, r) => s + r.units, 0);
    // Traffic is site-wide; scale by share of selected products' units for filtered views.
    const totalUnits = d.productRows.reduce((s, r) => s + r.units, 0) || 1;
    const share = units / totalUnits;
    const scale = category === 'all' && productId === 'all' ? 1 : Math.max(share, 0.02);
    return {
      date: d.date,
      revenue,
      units,
      visitors: Math.round(d.visitors * scale),
      signups: Math.round(d.signups * scale),
      activeUsers: Math.round(d.activeUsers * scale),
      sessions: Math.round(d.sessions * scale),
      orders: Math.max(0, Math.round(d.orders * share)),
      productRows: pr,
    };
  });

  const perProduct = {};
  const perCategory = {};
  days.forEach((d) =>
    d.productRows.forEach((r) => {
      const p = byId[r.productId];
      perProduct[p.name] = perProduct[p.name] || { name: p.name, category: p.category, units: 0, revenue: 0 };
      perProduct[p.name].units += r.units;
      perProduct[p.name].revenue += r.revenue;
      perCategory[p.category] = (perCategory[p.category] || 0) + r.revenue;
    })
  );

  return {
    days,
    products: Object.values(perProduct).sort((a, b) => b.revenue - a.revenue),
    categories: Object.entries(perCategory).map(([name, value]) => ({ name, value: +value.toFixed(2) })),
    byCategoryDaily: (cats) =>
      cats.map((c) => ({
        name: c,
        data: days.map((d) => +d.productRows.filter((r) => byId[r.productId].category === c).reduce((s, r) => s + r.revenue, 0).toFixed(2)),
      })),
  };
}

export const money = (n) => n.toLocaleString('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });
export const num = (n) => n.toLocaleString('en-US');
