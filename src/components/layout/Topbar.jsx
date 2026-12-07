import { useLocation } from 'react-router-dom';

const titles = { '/': 'Dashboard', '/products': 'Products', '/analytics': 'Analytics' };

export default function Topbar({ onMenu }) {
  const { pathname } = useLocation();
  return (
    <header className="topbar">
      <button className="icon-btn menu-btn" onClick={onMenu} aria-label="Open navigation">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M3 6h18M3 12h18M3 18h18" /></svg>
      </button>
      <h1 className="topbar-title">{titles[pathname] || 'Dashboard'}</h1>
      <div className="topbar-right">
        <span className="chip">Dec 6, 2026</span>
        <span className="avatar" title="Alex Morgan">AM</span>
      </div>
    </header>
  );
}
