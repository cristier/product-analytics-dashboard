import { NavLink } from 'react-router-dom';

const items = [
  { to: '/', label: 'Dashboard', icon: 'M3 12l9-9 9 9M5 10v10h5v-6h4v6h5V10' },
  { to: '/products', label: 'Products', icon: 'M21 8l-9-5-9 5v8l9 5 9-5V8zM3 8l9 5 9-5M12 13v9' },
  { to: '/analytics', label: 'Analytics', icon: 'M4 20V10M10 20V4M16 20v-7M22 20H2' },
];

function Icon({ d }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      <div className={`scrim ${open ? 'show' : ''}`} onClick={onClose} />
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="brand">
          <span className="brand-mark">
            <svg width="20" height="20" viewBox="0 0 32 32"><path d="M5 19h5l3-9 5 13 3-7h6" stroke="#fff" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </span>
          <span className="brand-name">Pulse</span>
        </div>
        <nav className="nav" aria-label="Main">
          <span className="nav-label">Workspace</span>
          {items.map((i) => (
            <NavLink key={i.to} to={i.to} end={i.to === '/'} onClick={onClose} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
              <Icon d={i.icon} />
              {i.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          <div className="plan-card">
            <strong>Growth plan</strong>
            <span>12 of 25 seats used</span>
            <div className="bar"><i style={{ width: '48%' }} /></div>
          </div>
        </div>
      </aside>
    </>
  );
}
