import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import './HeaderStyles.css';

const NAV_LINKS = [
  { label: 'Home', to: '/home' },
  { label: 'Events', to: '/events' },
  { label: 'Create Event', to: '/create-event' },
  { label: 'My Events', to: '/myevents' },
];

function Header() {
  const [city, setCity] = useState('City');
  const [searchText, setSearchText] = useState('');
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  /* ── Scroll detection for bg transition ─────────────────── */
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  /* ── Close mobile menu on route change ──────────────────── */
  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  /* ── Search ──────────────────────────────────────────────── */
  const handleSearch = () => {
    if (searchText.trim()) {
      navigate(`/search?query=${encodeURIComponent(searchText)}&city=${encodeURIComponent(city)}`);
    }
  };

  const isActive = (path) => location.pathname === path;

  return (
    <header className={`nav-header ${scrolled ? 'nav-scrolled' : 'nav-top'}`}>
      <div className="nav-inner">

        {/* ── Logo ─────────────────────────────────────────── */}
        <Link to="/" className="nav-logo">
          <div className="nav-logo-icon">⚡</div>
          <span className="nav-logo-text">Gatherly</span>
        </Link>

        {/* ── Desktop Nav Links ─────────────────────────────── */}
        <nav className="nav-links" aria-label="Main navigation">
          {NAV_LINKS.map(({ label, to }) => (
            <Link
              key={to}
              to={to}
              className={`nav-link ${isActive(to) ? 'nav-link--active' : ''}`}
            >
              {label}
              <span className="nav-link-underline" aria-hidden="true" />
            </Link>
          ))}
        </nav>

        {/* ── Search Bar ───────────────────────────────────── */}
        <div className="nav-search">
          <input
            type="text"
            className="nav-search-input"
            placeholder="Search events…"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
            aria-label="Search events"
          />
          <div className="nav-search-divider" />
          <select
            className="nav-city-select"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            aria-label="Select city"
          >
            <option value="City">All Cities</option>
            <option value="Pune">Pune</option>
            <option value="Mumbai">Mumbai</option>
            <option value="Delhi">Delhi</option>
            <option value="Bangalore">Bangalore</option>
            <option value="Chennai">Chennai</option>
          </select>
          <button className="nav-search-btn" onClick={handleSearch} aria-label="Search">
            <svg viewBox="0 0 24 24" strokeWidth="2.5" fill="none">
              <circle cx="11" cy="11" r="7" />
              <line x1="16.5" y1="16.5" x2="22" y2="22" />
            </svg>
          </button>
        </div>

        {/* ── Auth Buttons ─────────────────────────────────── */}
        <div className="nav-auth">
          <Link to="/login" className="nav-auth-ghost">Login</Link>
          <Link to="/signup" className="nav-auth-primary">Sign Up</Link>
        </div>

        {/* ── Hamburger ────────────────────────────────────── */}
        <button
          className={`nav-hamburger ${mobileOpen ? 'nav-hamburger--open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          <span /><span /><span />
        </button>
      </div>

      {/* ── Mobile Drawer ────────────────────────────────────── */}
      <div className={`nav-drawer ${mobileOpen ? 'nav-drawer--open' : ''}`} aria-hidden={!mobileOpen}>
        {NAV_LINKS.map(({ label, to }) => (
          <Link
            key={to}
            to={to}
            className={`nav-drawer-link ${isActive(to) ? 'nav-drawer-link--active' : ''}`}
          >
            {label}
          </Link>
        ))}
        <div className="nav-drawer-divider" />
        <Link to="/login" className="nav-drawer-link">Login</Link>
        <Link to="/signup" className="nav-drawer-link nav-drawer-link--cta">Sign Up →</Link>
      </div>
    </header>
  );
}

export default Header;
