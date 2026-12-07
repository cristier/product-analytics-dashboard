import { lazy, Suspense, useState } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Sidebar from './components/layout/Sidebar.jsx';
import Topbar from './components/layout/Topbar.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import ProductsPage from './pages/ProductsPage.jsx';
import Spinner from './components/common/Spinner.jsx';
// Strategy C: the Analytics page loads on demand (combined with modular ECharts in EChart.jsx).
const AnalyticsPage = lazy(() => import('./pages/AnalyticsPage.jsx'));
import { ProductsProvider } from './data/ProductsContext.jsx';

export default function App() {
  const [navOpen, setNavOpen] = useState(false);
  return (
    <ProductsProvider>
      <div className="app-shell">
        <Sidebar open={navOpen} onClose={() => setNavOpen(false)} />
        <div className="app-main">
          <Topbar onMenu={() => setNavOpen(true)} />
          <main className="app-content">
            <Routes>
              <Route path="/" element={<DashboardPage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route
                path="/analytics"
                element={
                  <Suspense fallback={<div className="page"><div className="card"><Spinner label="Loading analytics…" /></div></div>}>
                    <AnalyticsPage />
                  </Suspense>
                }
              />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
        </div>
      </div>
    </ProductsProvider>
  );
}
