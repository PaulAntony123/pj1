import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import './Navbar.css';

const navLinks = [
  { path: '/', label: 'HOME', icon: '⬡' },
  { path: '/player-profile', label: 'PROFILE', icon: '◈' },
  { path: '/player-rank', label: 'RANK', icon: '◆' },
  { path: '/game-updates', label: 'UPDATES', icon: '⟳' },
  { path: '/season-highlights', label: 'SEASON', icon: '✦' },
  { path: '/game-highlights', label: 'HIGHLIGHTS', icon: '▶' },
  { path: '/news-feeds', label: 'NEWS', icon: '◉' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="main-navbar">
      {/* Background */}
      <div className="navbar-bg" />

      <div className="navbar-inner page-container">
        {/* Logo */}
        <NavLink to="/" className="navbar-logo">
          <div className="navbar-logo-emblem">
            <svg viewBox="0 0 40 40" fill="none">
              <polygon points="20,2 37,11 37,29 20,38 3,29 3,11" stroke="#FF6B00" strokeWidth="1.5" fill="none" />
              <text x="20" y="24" textAnchor="middle" fill="#FF6B00" fontSize="11" fontFamily="Bebas Neue">COD</text>
            </svg>
          </div>
          <div className="navbar-logo-text">
            <span className="navbar-logo-main display">GAMING HUB</span>
            <span className="navbar-logo-sub ui-text">SEASON IV</span>
          </div>
        </NavLink>

        {/* Desktop Nav */}
        <ul className="navbar-links">
          {navLinks.map((link) => (
            <li key={link.path}>
              <NavLink
                to={link.path}
                className={({ isActive }) => `navbar-link ui-text ${isActive ? 'active' : ''}`}
                end={link.path === '/'}
              >
                <span className="navbar-link-icon">{link.icon}</span>
                {link.label}
              </NavLink>
            </li>
          ))}
        </ul>

        {/* Status indicator */}
        <div className="navbar-status ui-text">
          <span className="status-dot" />
          <span className="status-text">ONLINE</span>
        </div>

        {/* Mobile hamburger */}
        <button
          className={`navbar-hamburger ${mobileOpen ? 'open' : ''}`}
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          id="navbar-hamburger"
        >
          <span /><span /><span />
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar-mobile"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <ul className="navbar-mobile-links">
              {navLinks.map((link, i) => (
                <motion.li
                  key={link.path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                >
                  <NavLink
                    to={link.path}
                    className={({ isActive }) => `navbar-mobile-link ui-text ${isActive ? 'active' : ''}`}
                    end={link.path === '/'}
                  >
                    <span className="navbar-link-icon">{link.icon}</span>
                    {link.label}
                  </NavLink>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
