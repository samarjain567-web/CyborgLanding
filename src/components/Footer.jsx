import React from 'react';
import { Github, Terminal, Shield, Cpu, ExternalLink, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="hud-footer" id="sync">
      <div className="container">
        {/* Main Footer Row */}
        <div className="footer-main-grid">
          {/* Col 1: Brand & Bio */}
          <div className="footer-col brand-col">
            <div className="footer-brand">
              <span className="font-display footer-logo-text">NEXUS // CYBORG 2026</span>
              <span className="footer-tag font-mono">TECHNICAL FESTIVAL SHOWCASE</span>
            </div>
            <p className="footer-desc">
              Pioneering the convergence of neuro-synaptic computation, bionic kinetic augmentation,
              and real-time cortical telemetry. Built for the Techfest Web Design Challenge 2026.
            </p>
            <div className="footer-version-tag font-mono">
              <span className="version-bullet"></span>
              <span>BUILD SPEC: v2.6.0-CYBORG // RELEASE CANDIDATE</span>
            </div>
          </div>

          {/* Col 2: Architecture Navigation */}
          <div className="footer-col font-mono">
            <h4 className="footer-col-title">SUBSYSTEMS</h4>
            <ul className="footer-links">
              <li><a href="#architecture">Neuro-Link Cortex</a></li>
              <li><a href="#modules">Ocular HUD Array</a></li>
              <li><a href="#modules">Titanium Myomer Frame</a></li>
              <li><a href="#modules">Bio-Electric Galvanic Cell</a></li>
            </ul>
          </div>

          {/* Col 3: Telemetry & Specs */}
          <div className="footer-col font-mono">
            <h4 className="footer-col-title">PROTOCOLS</h4>
            <ul className="footer-links">
              <li><a href="#telemetry">Adaptive Synaptic Simulator</a></li>
              <li><a href="#diagnostics-panel">Inline Diagnostic Inspector</a></li>
              <li><a href="#architecture">Overclock Frequency Mode</a></li>
              <li><a href="#architecture">Biometric Boot & Calibration</a></li>
            </ul>
          </div>

          {/* Col 4: Techfest & Repo Links */}
          <div className="footer-col font-mono">
            <h4 className="footer-col-title">PROJECT TELEMETRY</h4>
            <div className="footer-status-card">
              <div className="status-row">
                <span>SYSTEM UPTIME</span>
                <strong className="text-green">99.98%</strong>
              </div>
              <div className="status-row">
                <span>CORTEX LATENCY</span>
                <strong className="text-active">0.38 ms</strong>
              </div>
              <div className="status-row">
                <span>SECURITY CIPHER</span>
                <span>SHA-512-QUANTUM</span>
              </div>
            </div>

            <div className="footer-actions">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="btn btn-ghost footer-git-btn"
                aria-label="View on GitHub"
              >
                <Github size={15} />
                <span>GITHUB REPO</span>
                <ExternalLink size={12} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="footer-bottom font-mono">
          <div className="copyright-text">
            © 2026 NEXUS AUGMENTATION LABS // TECHFEST WEB DESIGN CHALLENGE. ALL RIGHTS RESERVED.
          </div>
          <button className="scroll-top-btn" onClick={scrollToTop} aria-label="Scroll to top of page">
            <span>BACK TO TOP</span>
            <ArrowUp size={14} />
          </button>
        </div>
      </div>

      <style>{`
        .hud-footer {
          background: #040609;
          border-top: 1px solid var(--border-cyan);
          padding: 5rem 0 2.5rem;
          position: relative;
          z-index: 10;
        }

        .footer-main-grid {
          display: grid;
          grid-template-columns: 1.5fr 1fr 1fr 1.25fr;
          gap: 3rem;
          margin-bottom: 4rem;
        }

        .footer-brand {
          display: flex;
          flex-direction: column;
          margin-bottom: 1rem;
        }

        .footer-logo-text {
          font-size: 1.2rem;
          font-weight: 800;
          letter-spacing: 0.08em;
          color: var(--text-primary);
        }

        .footer-tag {
          font-size: 0.65rem;
          color: var(--active-accent);
          letter-spacing: 0.1em;
        }

        .footer-desc {
          font-size: 0.85rem;
          color: var(--text-muted);
          line-height: 1.65;
          margin-bottom: 1.4rem;
        }

        .footer-version-tag {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.7rem;
          color: var(--text-secondary);
          background: rgba(14, 20, 32, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.08);
          padding: 0.35rem 0.65rem;
          border-radius: var(--radius-sm);
        }

        .version-bullet {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--active-accent);
          box-shadow: 0 0 6px var(--active-accent);
        }

        .footer-col-title {
          font-size: 0.75rem;
          color: var(--text-primary);
          letter-spacing: 0.08em;
          margin-bottom: 1.25rem;
        }

        .footer-links {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .footer-links a {
          color: var(--text-muted);
          text-decoration: none;
          font-size: 0.78rem;
          transition: var(--transition-smooth);
        }

        .footer-links a:hover {
          color: var(--active-accent);
          padding-left: 4px;
        }

        .footer-status-card {
          background: rgba(14, 20, 32, 0.5);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: var(--radius-sm);
          padding: 0.85rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.45rem;
          margin-bottom: 1.25rem;
        }

        .status-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          color: var(--text-dim);
        }

        .status-row strong {
          color: var(--text-primary);
        }

        .footer-git-btn {
          width: 100%;
          padding: 0.55rem 0.9rem;
          font-size: 0.75rem;
        }

        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid rgba(255, 255, 255, 0.06);
          font-size: 0.72rem;
          color: var(--text-dim);
        }

        .scroll-top-btn {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: none;
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          padding: 0.4rem 0.8rem;
          border-radius: var(--radius-sm);
          cursor: pointer;
          font-family: var(--font-mono);
          font-size: 0.7rem;
          transition: var(--transition-smooth);
        }

        .scroll-top-btn:hover {
          border-color: var(--active-accent);
          color: var(--active-accent);
        }

        @media (max-width: 992px) {
          .footer-main-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2.5rem;
          }
        }

        @media (max-width: 640px) {
          .footer-main-grid {
            grid-template-columns: 1fr;
          }
          .footer-bottom {
            flex-direction: column;
            gap: 1rem;
            align-items: flex-start;
          }
        }
      `}</style>
    </footer>
  );
}
