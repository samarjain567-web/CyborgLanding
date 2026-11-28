import React from 'react';
import { Sun, Moon, ArrowDownRight, Compass } from 'lucide-react';

export default function HeaderManual({ theme, setTheme }) {
  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light');
  };

  const navItems = [
    { label: 'CHASSIS', href: '#chassis', num: '01' },
    { label: 'ACTUATION', href: '#actuation', num: '02' },
    { label: 'SPEC MATRIX', href: '#specs', num: '03' },
    { label: 'CALIPER SIM', href: '#caliper', num: '04' },
  ];

  return (
    <header className="manual-header">
      <div className="manual-container header-inner">
        {/* Left: Serial Stamp & Document Classification */}
        <div className="header-left">
          <div className="stamp-box">SYS.MAN // 2026</div>
          <div className="header-doc-id font-mono">
            <span>DOC: NEXUS-894-REV4</span>
            <span className="doc-divider">/</span>
            <span className="doc-status">DIN EN ISO 13485</span>
          </div>
        </div>

        {/* Center: Minimal Swiss Section Index */}
        <nav className="header-nav" aria-label="Manual Section Index">
          <ul className="nav-index-list font-mono">
            {navItems.map((item) => (
              <li key={item.num}>
                <a href={item.href} className="nav-index-link">
                  <span className="nav-num">{item.num}.</span>
                  <span className="nav-label">{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Right: Tactile Physical Polarity Switch */}
        <div className="header-right">
          <div className="polarity-switch-wrap font-mono">
            <span className="polarity-label">POLARITY:</span>
            <button
              onClick={toggleTheme}
              className="polarity-toggle-switch"
              aria-label={`Toggle theme polarity. Current: ${theme === 'light' ? 'Daylight Blueprint' : 'Night Lab'}`}
            >
              <span className={`switch-tab ${theme === 'light' ? 'active' : ''}`}>
                <Sun size={11} />
                <span>DAY</span>
              </span>
              <span className={`switch-tab ${theme === 'dark' ? 'active' : ''}`}>
                <Moon size={11} />
                <span>NIGHT</span>
              </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
        .manual-header {
          position: sticky;
          top: 0;
          left: 0;
          width: 100%;
          z-index: 1000;
          background: var(--canvas-paper);
          border-bottom: 1px solid var(--hairline-strong);
          height: var(--header-height);
          display: flex;
          align-items: center;
        }

        .header-inner {
          display: flex;
          align-items: center;
          justify-content: space-between;
          width: 100%;
        }

        .header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .header-doc-id {
          font-size: 0.72rem;
          color: var(--ink-secondary);
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }

        .doc-divider {
          color: var(--ink-faint);
        }

        .doc-status {
          color: var(--ink-muted);
        }

        .header-nav {
          display: flex;
        }

        .nav-index-list {
          list-style: none;
          display: flex;
          gap: 2rem;
          margin: 0;
          padding: 0;
        }

        .nav-index-link {
          text-decoration: none;
          color: var(--ink-secondary);
          font-size: 0.76rem;
          display: flex;
          align-items: center;
          gap: 0.35rem;
          padding: 0.4rem 0;
          position: relative;
          transition: color 0.15s;
        }

        .nav-num {
          color: var(--accent-orange);
          font-weight: 600;
        }

        .nav-label {
          font-weight: 500;
          letter-spacing: 0.04em;
        }

        .nav-index-link:hover {
          color: var(--ink-primary);
        }

        .nav-index-link:hover .nav-label {
          text-decoration: underline;
          text-underline-offset: 4px;
        }

        .header-right {
          display: flex;
          align-items: center;
        }

        .polarity-switch-wrap {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.7rem;
        }

        .polarity-label {
          color: var(--ink-muted);
          font-weight: 600;
        }

        .polarity-toggle-switch {
          display: inline-flex;
          border: 1px solid var(--hairline-strong);
          background: var(--canvas-paper);
          padding: 2px;
          cursor: pointer;
          user-select: none;
          box-shadow: 1px 1px 0px var(--hairline-strong);
        }

        .switch-tab {
          display: inline-flex;
          align-items: center;
          gap: 0.3rem;
          padding: 0.2rem 0.55rem;
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--ink-secondary);
          border: 1px solid transparent;
          transition: all 0.15s var(--ease-mechanical);
        }

        .switch-tab.active {
          background: var(--hairline-strong);
          color: var(--canvas-paper);
        }

        @media (max-width: 900px) {
          .header-nav {
            display: none;
          }
          .header-doc-id {
            display: none;
          }
        }
      `}</style>
    </header>
  );
}
