import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import Logo from './Logo';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/apply-pay', label: 'Apply & Pay' },
  { to: '/category', label: 'Category' },
  { to: '/feedback', label: 'Feedback' },
  { to: '/contact', label: 'Contact Us' }
];

/**
 * Responsive Navigation Bar Component.
 * - Left: Custom SVG Logo + "Digital E-Bus Pass" (Bengaluru)
 * - Center: 6 navigation links with active route highlighting
 * - Right: Dark/Light toggle, logged-in user photo & name, and Logout button
 */
export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { theme, toggleTheme } = useTheme();
  const { user, logout } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    showToast('You have been signed out safely.', 'info', 'Session Ended');
    navigate('/login');
  };

  return (
    <>
      <header className="navbar">
        <div className="container navbar-inner">
          {/* Left: Brand Logo */}
          <Link to="/" className="brand-link" onClick={() => setMobileMenuOpen(false)}>
            <Logo size={42} />
            <div className="brand-text">
              <span className="brand-name">Digital E-Bus Pass</span>
              <span className="brand-tagline">Bengaluru Smart Bus Transit Portal</span>
            </div>
          </Link>

          {/* Center: Desktop Page Links */}
          <nav aria-label="Main navigation">
            <ul className="nav-links">
              {NAV_ITEMS.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
                  >
                    {item.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>

          {/* Right: Theme Toggle, User Profile, Logout & Mobile Menu Button */}
          <div className="nav-actions">
            <button
              type="button"
              className="theme-toggle-btn"
              onClick={toggleTheme}
              title={theme === 'light' ? 'Switch to Dark Mode' : 'Switch to Light Mode'}
              aria-label="Toggle dark or light theme"
            >
              {theme === 'light' ? '🌙' : '☀️'}
            </button>

            <div className="desktop-user-controls" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              {user ? (
                <>
                  <div className="user-chip" title={user.email}>
                    <img
                      src={user.profilePhotoUrl}
                      alt={user.fullName}
                      className="user-avatar"
                    />
                    <span className="user-name">{user.fullName}</span>
                  </div>
                  <button type="button" className="logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </>
              ) : (
                <Link to="/login" className="btn btn-primary" style={{ padding: '8px 16px', fontSize: '0.86rem' }}>
                  Sign In
                </Link>
              )}
            </div>

            <button
              type="button"
              className="mobile-menu-btn"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? '✕' : '☰'}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      <div className={`mobile-drawer ${mobileMenuOpen ? 'open' : ''}`}>
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            end={item.to === '/'}
            onClick={() => setMobileMenuOpen(false)}
            className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
          >
            {item.label}
          </NavLink>
        ))}

        <div className="mobile-drawer-user">
          {user ? (
            <>
              <div className="user-chip">
                <img src={user.profilePhotoUrl} alt={user.fullName} className="user-avatar" />
                <span className="user-name">{user.fullName}</span>
              </div>
              <button type="button" className="logout-btn" onClick={handleLogout}>
                Logout
              </button>
            </>
          ) : (
            <Link
              to="/login"
              className="btn btn-primary"
              style={{ width: '100%' }}
              onClick={() => setMobileMenuOpen(false)}
            >
              Sign In to Digital E-Bus Pass
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
