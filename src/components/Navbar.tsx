import { useEffect, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';

function SunIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="4.5" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M12 2.5V5M12 19V21.5M2.5 12H5M19 12H21.5M5.28 5.28L7.05 7.05M16.95 16.95L18.72 18.72M18.72 5.28L16.95 7.05M7.05 16.95L5.28 18.72"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function MoonIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M20.2 14.8A8.5 8.5 0 0 1 9.2 3.8a8.5 8.5 0 1 0 11 11Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GridIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect x="2" y="2" width="6.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="11.5" y="2" width="6.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="2" y="11.5" width="6.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <rect x="11.5" y="11.5" width="6.5" height="6.5" rx="2" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

export function Navbar() {
  const [isSticky, setIsSticky] = useState(false);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem('theme') === 'dark';
  });

  useEffect(() => {
    const theme = isDark ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('theme', theme);
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      setIsSticky(window.scrollY > 200);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const closeNav = () => setIsNavOpen(false);

  return (
    <div
      className={`container-fluid nav-bar editorial-navbar sticky-top px-0 py-2${
        isSticky ? ' shadow-sm' : ''
      }`}
      style={{ top: '0px' }}
    >
      <div className="container">
        <nav className="navbar navbar-expand-lg navbar-light">
          <Link to="/" className="navbar-brand p-0 d-flex align-items-center" onClick={closeNav}>
            <i className="fas fa-car-alt me-2"></i>
            <span>MEKINA</span>
          </Link>

          <div className="d-flex align-items-center gap-2 d-lg-none">
            <button
              type="button"
              className="editorial-theme-btn"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
            >
              {isDark ? <SunIcon /> : <MoonIcon />}
            </button>
            <button
              className="navbar-toggler editorial-grid-btn"
              type="button"
              aria-controls="navbarCollapse"
              aria-expanded={isNavOpen}
              aria-label="Toggle navigation"
              onClick={() => setIsNavOpen((prev) => !prev)}
            >
              <GridIcon />
            </button>
          </div>

          <div
            className={`collapse navbar-collapse${isNavOpen ? ' show' : ''}`}
            id="navbarCollapse"
          >
            <div className="navbar-nav mx-auto py-0">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
                onClick={closeNav}
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
                onClick={closeNav}
              >
                About
              </NavLink>
              <NavLink
                to="/vehicles"
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
                onClick={closeNav}
              >
                Vehicles
              </NavLink>
              <NavLink
                to="/team"
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
                onClick={closeNav}
              >
                Team
              </NavLink>
              <NavLink
                to="/deliveries"
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
                onClick={closeNav}
              >
                Deliveries
              </NavLink>
              <NavLink
                to="/contact"
                className={({ isActive }) =>
                  `nav-item nav-link${isActive ? ' active' : ''}`
                }
                onClick={closeNav}
              >
                Contact
              </NavLink>
            </div>

            <div className="d-none d-lg-flex align-items-center gap-2">
              <button
                type="button"
                className="editorial-theme-btn"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
                title={isDark ? 'Light mode' : 'Dark mode'}
              >
                {isDark ? <SunIcon /> : <MoonIcon />}
              </button>
              <Link
                to="/vehicles"
                className="editorial-grid-btn"
                aria-label="Browse vehicles"
                title="Browse vehicles"
              >
                <GridIcon />
              </Link>
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
}
