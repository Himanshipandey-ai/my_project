import { useState } from 'react';
import { Link, useNavigate } from 'react-router';
import { DASHBOARDS, ROUTES } from '../config';
import { getUser, logout } from '../services/api';

// Each page puts its own menu links between <Navbar> and </Navbar>.
// Pages that already have a dashboard link in the menu use <Navbar hideDashboardButton>.
export default function Navbar({ children, hideDashboardButton }) {
  const [menuOpen, setMenuOpen] = useState(false); // only used on phones
  const navigate = useNavigate();
  const user = getUser();

  function handleLogout() {
    logout();
    navigate(ROUTES.login);
  }

  return (
    <header className="site-header">
      <nav className={menuOpen ? 'navbar nav-open' : 'navbar'}>
        <Link to={ROUTES.home} className="logo">Quick<span>Ride</span></Link>
        <button
          type="button"
          className="nav-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          &#9776;
        </button>
        <ul className="nav-links" onClick={() => setMenuOpen(false)}>
          {children}
        </ul>

        {user ? (
          <div className="nav-actions">
            {!hideDashboardButton && (
              <Link to={DASHBOARDS[user.role]} className="btn btn-outline-light btn-sm">Dashboard</Link>
            )}
            <button type="button" className="btn btn-sky btn-sm" onClick={handleLogout}>Logout</button>
          </div>
        ) : (
          <div className="nav-actions">
            <Link to={ROUTES.login} className="btn btn-outline-light btn-sm">Login</Link>
            <Link to={ROUTES.register} className="btn btn-sky btn-sm">Get Started</Link>
          </div>
        )}
      </nav>
    </header>
  );
}
