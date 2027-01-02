import { NavLink } from 'react-router-dom';

function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <svg
          className="brand-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="5" y="3" width="14" height="18" rx="2.5" />
          <path d="M9 8h6M9 12h6M9 16h3" />
        </svg>
        <div>
          <h2>Catut<span>.</span></h2>
          <p>Catat utangmu</p>
        </div>
      </div>

      <div className="menu-label">MENU UTAMA</div>

      <nav className="sidebar-nav">
        <NavLink to="/" end>
          <span>⌂</span>
          Dashboard
        </NavLink>

        <NavLink to="/debts">
          <span>▤</span>
          Catatan
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;