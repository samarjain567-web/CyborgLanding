import React, { useState, useEffect } from 'react';
import { Shield, Zap, Menu, X, Activity, Cpu } from 'lucide-react';

export default function Navbar({ mode, setMode, onOpenSync }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Architecture', href: '#architecture' },
    { name: 'Neural Modules', href: '#modules' },
    { name: 'Telemetry', href: '#telemetry' },
    { name: 'Sync Protocol', href: '#sync' },
  ];

  return (
    <header className={`hud-navbar ${scrolled ? 'hud-navbar-scrolled' : ''}`}>
      <div className="container nav-container">
        {/* Brand / Logo */}
        <a href="#" className="brand-wrapper" aria-label="NEXUS Cyborg Homepage">
          <div className="brand-logo-hex">
            <svg viewBox="0 0 40 40" width="36" height="36" className="brand-svg">
              {/* Geometric hexagon cyber mark */}
              <polygon
                points="20,2 36,11 36,29 20,38 4,29 4,11"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="brand-hex-outer"
              />
              <circle cx="20" cy="20" r="6" fill="var(--active-accent)" className="brand-node" />
              <line x1="20" y1="4" x2="20" y2="14" stroke="currentColor" strokeWidth="1.5" />
              <line x1="20" y1="26" x2="20" y2="36" stroke="currentColor" strokeWidth="1.5" />
              <line x1="6" y1="12" x2="15" y2="17" stroke="currentColor" strokeWidth="1.5" />
              <line x1="34" y1="28" x2="25" y2="23" stroke="currentColor" strokeWidth="1.5" />
            </svg>
          </div>
          <div className="brand-text">
            <span className="brand-title">NEXUS<span className="brand-slash"> //</span> 2026</span>
            <span className="brand-sub">CYBORG AUGMENTATION</span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav" aria-label="Main Navigation">
          <ul className="nav-list">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a href={link.href} className="nav-link font-mono">
                  <span className="nav-index">0{navLinks.indexOf(link) + 1}.</span> {link.name}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right HUD telemetry badge & Actions */}
        <div className="nav-actions">
          {/* Live status badge */}
          <div className="hud-status-badge font-mono" title="Synaptic uplink operational">
            <span className="status-ping"></span>
            <span className="status-label">SYS.ONLINE</span>
            <span className="status-separator">//</span>
            <span className="status-sync">99.4% SYNC</span>
          </div>

          {/* Mode toggle button (Stealth vs Overclock) */}
          <button
            className={`mode-toggle-btn font-mono ${mode === 'overclock' ? 'active-overclock' : ''}`}
            onClick={() => setMode(mode === 'stealth' ? 'overclock' : 'stealth')}
            aria-label={`Current mode: ${mode}. Click to toggle mode.`}
            title="Toggle System Frequency Mode"
          >
            {mode === 'overclock' ? (
              <>
                <Zap size={14} className="mode-icon text-crimson" />
                <span className="mode-text">OVERCLOCK</span>
              </>
            ) : (
              <>
                <Shield size={14} className="mode-icon text-cyan" />
                <span className="mode-text">STEALTH</span>
              </>
            )}
          </button>

          {/* Direct Sync Modal Button */}
          <button 
            className="btn btn-primary nav-sync-btn"
            onClick={onOpenSync}
            aria-label="Initialize Neural Link"
          >
            <Activity size={15} />
            <span>LINK</span>
          </button>

          {/* Mobile menu toggle */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle mobile menu"
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="mobile-drawer">
          <div className="container mobile-drawer-inner">
            <div className="mobile-status-row font-mono">
              <span className="status-ping"></span>
              <span>SYS.ONLINE // 99.4% SYNC</span>
            </div>
            <ul className="mobile-nav-list">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="mobile-nav-link font-mono"
                    onClick={() => setMobileMenuOpen(false)}
                  >
                    <span>0{navLinks.indexOf(link) + 1}</span>
                    <strong>{link.name}</strong>
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile-drawer-footer">
              <button
                className="btn btn-primary"
                style={{ width: '100%' }}
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSync();
                }}
              >
                <Activity size={16} />
                <span>Initialize Neural Link</span>
              </button>
            </div>
          </div>
        </div>
      )}

      <style>{`
        .hud-navbar {
          position: sticky;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          height: var(--header-height);
          background: rgba(6, 8, 13, 0.7);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border-bottom: 1px solid rgba(255, 255, 255, 0.07);
          transition: var(--transition-smooth);
        }

        .hud-navbar-scrolled {
          background: var(--bg-glass-elevated);
          border-bottom: 1px solid var(--border-cyan);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.6);
        }

        .nav-container {
          display: flex;
          align-items: center;
          justify-content: space-between;
          height: 100%;
        }

        .brand-wrapper {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          text-decoration: none;
          color: inherit;
        }

        .brand-svg {
          color: var(--active-accent);
          filter: drop-shadow(0 0 6px rgba(var(--active-accent-rgb), 0.6));
          transition: var(--transition-smooth);
        }

        .brand-wrapper:hover .brand-svg {
          transform: rotate(30deg);
        }

        .brand-text {
          display: flex;
          flex-direction: column;
        }

        .brand-title {
          font-family: var(--font-display);
          font-size: 1.15rem;
          font-weight: 800;
          letter-spacing: 0.12em;
          color: var(--text-primary);
        }

        .brand-slash {
          color: var(--active-accent);
        }

        .brand-sub {
          font-family: var(--font-mono);
          font-size: 0.65rem;
          color: var(--text-muted);
          letter-spacing: 0.15em;
        }

        .desktop-nav {
          display: flex;
        }

        .nav-list {
          display: flex;
          list-style: none;
          gap: 1.8rem;
          margin: 0;
          padding: 0;
        }

        .nav-link {
          color: var(--text-secondary);
          text-decoration: none;
          font-size: 0.82rem;
          letter-spacing: 0.05em;
          padding: 0.35rem 0;
          position: relative;
          transition: var(--transition-smooth);
        }

        .nav-index {
          color: var(--active-accent);
          font-size: 0.7rem;
          margin-right: 0.2rem;
          opacity: 0.8;
        }

        .nav-link::after {
          content: '';
          position: absolute;
          bottom: 0;
          left: 0;
          width: 0%;
          height: 2px;
          background: var(--active-accent);
          box-shadow: 0 0 8px var(--active-accent);
          transition: var(--transition-smooth);
        }

        .nav-link:hover {
          color: #ffffff;
        }

        .nav-link:hover::after {
          width: 100%;
        }

        .nav-actions {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .hud-status-badge {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(0, 0, 0, 0.45);
          border: 1px solid rgba(0, 240, 255, 0.2);
          border-radius: 4px;
          padding: 0.35rem 0.65rem;
          font-size: 0.72rem;
          color: var(--text-secondary);
          letter-spacing: 0.08em;
        }

        .status-ping {
          width: 7px;
          height: 7px;
          background-color: var(--accent-green);
          border-radius: 50%;
          box-shadow: 0 0 8px var(--accent-green);
          animation: cyberPulse 1.8s infinite;
        }

        .status-sync {
          color: var(--active-accent);
          font-weight: 600;
        }

        .mode-toggle-btn {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          background: rgba(14, 20, 32, 0.85);
          border: 1px solid var(--border-cyan);
          border-radius: var(--radius-sm);
          color: var(--text-primary);
          padding: 0.35rem 0.65rem;
          font-size: 0.72rem;
          letter-spacing: 0.08em;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .mode-toggle-btn:hover {
          border-color: var(--active-accent);
          box-shadow: 0 0 10px rgba(var(--active-accent-rgb), 0.3);
        }

        .mode-toggle-btn.active-overclock {
          border-color: var(--accent-crimson);
          background: rgba(255, 42, 95, 0.12);
        }

        .nav-sync-btn {
          padding: 0.45rem 0.9rem;
          font-size: 0.75rem;
        }

        .mobile-menu-btn {
          display: none;
          background: none;
          border: none;
          color: var(--text-primary);
          cursor: pointer;
          padding: 0.3rem;
        }

        /* Mobile Drawer */
        .mobile-drawer {
          display: none;
          position: absolute;
          top: var(--header-height);
          left: 0;
          width: 100%;
          background: var(--bg-obsidian);
          border-bottom: 1px solid var(--border-cyan);
          padding: 1.5rem 0 2rem;
          box-shadow: 0 20px 40px rgba(0, 0, 0, 0.8);
        }

        .mobile-drawer-inner {
          display: flex;
          flex-direction: column;
          gap: 1.25rem;
        }

        .mobile-status-row {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.8rem;
          color: var(--text-secondary);
          padding-bottom: 0.75rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
        }

        .mobile-nav-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .mobile-nav-link {
          display: flex;
          align-items: center;
          gap: 0.8rem;
          color: var(--text-primary);
          text-decoration: none;
          font-size: 1.05rem;
          padding: 0.6rem 0;
        }

        .mobile-nav-link span {
          color: var(--active-accent);
          font-size: 0.8rem;
        }

        @media (max-width: 992px) {
          .desktop-nav {
            display: none;
          }
          .hud-status-badge {
            display: none;
          }
          .mobile-menu-btn {
            display: block;
          }
          .mobile-drawer {
            display: block;
          }
        }

        @media (max-width: 540px) {
          .nav-sync-btn {
            display: none;
          }
          .brand-sub {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
