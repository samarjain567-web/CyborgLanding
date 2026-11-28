import React from 'react';
import { ArrowUp, ExternalLink, Printer, ShieldCheck } from 'lucide-react';

export default function ColophonFooter() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="manual-colophon-footer">
      <div className="manual-container">
        {/* Top Colophon Boundary Line with Revision Stamp */}
        <div className="colophon-header-stamp font-mono">
          <div className="stamp-left">
            <span className="stamp-box">APPENDIX 04</span>
            <span className="serial-stamp">COLOPHON // TECHNICAL DOCUMENTATION STANDARDS</span>
          </div>
          <div className="stamp-right">
            <span>RELEASE CANDIDATE // REV-4.2</span>
          </div>
        </div>

        <hr className="rule-solid" />

        {/* 4-Column Editorial Colophon Grid */}
        <div className="colophon-main-grid font-mono">
          {/* Col 1: Barcode & Serial Identification */}
          <div className="colophon-col col-barcode">
            <div className="barcode-box">
              {/* Scalable Vector Barcode */}
              <svg viewBox="0 0 200 60" className="barcode-svg" preserveAspectRatio="none">
                <rect width="200" height="60" fill="var(--canvas-paper)" />
                {/* Generated sharp mechanical barcode lines */}
                {[
                  3, 8, 12, 18, 22, 25, 32, 38, 42, 48, 55, 60, 68, 72, 78, 85,
                  92, 98, 105, 112, 118, 125, 130, 138, 142, 150, 158, 165, 172, 178, 185, 192
                ].map((x, i) => (
                  <line
                    key={i}
                    x1={x}
                    y1="5"
                    x2={x}
                    y2="48"
                    stroke="var(--hairline-strong)"
                    strokeWidth={i % 3 === 0 ? 3 : i % 2 === 0 ? 2 : 1}
                  />
                ))}
              </svg>
              <div className="barcode-digits">
                <span>* NX - 2026 - 8940 - REV4 *</span>
              </div>
            </div>
            <p className="barcode-caption font-body">
              Verified physical print serial. Machine-readable DIN identification for medical-grade synthetic actuation.
            </p>
          </div>

          {/* Col 2: Specifications & DIN Standards */}
          <div className="colophon-col">
            <h4 className="col-heading">COMPLIANCE &amp; CERTIFICATION</h4>
            <ul className="col-list">
              <li>DIN EN ISO 13485:2026</li>
              <li>ISO 14971 Risk Management</li>
              <li>DIN 7168-m Linear Tolerances</li>
              <li>ASTM B348 Grade 5 Titanium</li>
              <li>CE 0123 Class III Implantable</li>
            </ul>
          </div>

          {/* Col 3: Editorial Typography & Grid Spec */}
          <div className="colophon-col">
            <h4 className="col-heading">TYPOGRAPHY &amp; PRINT GRID</h4>
            <ul className="col-list">
              <li>Display: Syne / Archivo Black</li>
              <li>Body: Plus Jakarta Sans / Inter</li>
              <li>Telemetry: IBM Plex Mono</li>
              <li>Baseline Grid: 80 mm Unit</li>
              <li>Accent: International Signal Orange</li>
            </ul>
          </div>

          {/* Col 4: Project Attribution & Back to Top */}
          <div className="colophon-col col-actions">
            <h4 className="col-heading">TECHFEST 2026 CHALLENGE</h4>
            <p className="techfest-text font-body">
              Engineered as an uncompromising tactile cybernetic manual. Inspired by Dieter Rams, Teenage Engineering,
              and structural architectural schematics.
            </p>

            <div className="colophon-action-btns">
              <button
                className="tactile-btn tactile-btn-sm"
                onClick={scrollToTop}
                aria-label="Scroll to top of manual"
              >
                <span>PAGE TOP</span>
                <ArrowUp size={13} />
              </button>
            </div>
          </div>
        </div>

        <hr className="rule-hairline" />

        {/* Bottom Colophon Bar */}
        <div className="colophon-bottom-bar font-mono">
          <div className="colophon-copyright">
            <span>© 2026 NEXUS INDUSTRIAL AUGMENTATION ARCHITECTURE. ALL RIGHTS RESERVED.</span>
          </div>
          <div className="colophon-hash">
            <span>HASH: 8F4B-91E2-CORTEX-CAL</span>
          </div>
        </div>
      </div>

      <style>{`
        .manual-colophon-footer {
          background: var(--surface-panel);
          border-top: 1px solid var(--hairline-strong);
          padding: 4rem 0 2.5rem;
          margin-top: 2rem;
        }

        .colophon-header-stamp {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.85rem;
          font-size: 0.72rem;
        }

        .stamp-left {
          display: flex;
          align-items: center;
          gap: 0.85rem;
        }

        .stamp-right {
          color: var(--ink-muted);
        }

        .colophon-main-grid {
          display: grid;
          grid-template-columns: 1.35fr 1fr 1fr 1.25fr;
          gap: 2.5rem;
          padding: 2.5rem 0;
        }

        .col-heading {
          font-size: 0.72rem;
          font-weight: 700;
          color: var(--ink-primary);
          margin-bottom: 1.2rem;
          letter-spacing: 0.04em;
        }

        .col-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.6rem;
          font-size: 0.72rem;
          color: var(--ink-secondary);
        }

        .barcode-box {
          border: 1px solid var(--hairline-strong);
          background: var(--canvas-paper);
          padding: 0.75rem;
          display: flex;
          flex-direction: column;
          align-items: center;
          margin-bottom: 0.85rem;
        }

        .barcode-svg {
          width: 100%;
          height: 44px;
        }

        .barcode-digits {
          font-size: 0.65rem;
          letter-spacing: 0.2em;
          color: var(--ink-primary);
          margin-top: 0.35rem;
        }

        .barcode-caption {
          font-size: 0.75rem;
          color: var(--ink-muted);
          line-height: 1.45;
        }

        .techfest-text {
          font-size: 0.78rem;
          color: var(--ink-secondary);
          line-height: 1.5;
          margin-bottom: 1.25rem;
        }

        .colophon-action-btns {
          display: flex;
          gap: 0.75rem;
        }

        .tactile-btn-sm {
          padding: 0.5rem 0.95rem;
          font-size: 0.72rem;
        }

        .colophon-bottom-bar {
          display: flex;
          justify-content: space-between;
          padding-top: 1.5rem;
          font-size: 0.68rem;
          color: var(--ink-muted);
        }

        @media (max-width: 992px) {
          .colophon-main-grid {
            grid-template-columns: 1fr 1fr;
          }
        }

        @media (max-width: 640px) {
          .colophon-main-grid {
            grid-template-columns: 1fr;
          }
          .colophon-bottom-bar {
            flex-direction: column;
            gap: 0.5rem;
          }
        }
      `}</style>
    </footer>
  );
}
