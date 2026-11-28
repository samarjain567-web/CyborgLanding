import React, { useState } from 'react';
import { ChevronDown, ChevronUp, SlidersHorizontal, ArrowUpRight, Check, Activity, ShieldAlert } from 'lucide-react';

export default function SpecMatrix() {
  const [expandedRow, setExpandedRow] = useState(0);

  const subsystems = [
    {
      code: 'SYS-01 // AXON',
      title: 'QUANTUM SYNAPTIC I/O BUS',
      category: 'CORTICAL NEURAL INTERFACE',
      mass: '42.6 g',
      power: '38 W (Galvanic)',
      latency: '0.38 ms',
      status: 'VERIFIED DIN-4150',
      description: 'Axonal memristor bridge fabricated with 99.99% sintered gold and platinum wire-bonding. Directly captures and decrypts motor-cortex nerve impulses at quantum state precision.',
      tolerances: {
        yieldStrength: 'N/A (Cerebral Micro-Mesh)',
        tempRange: '-10°C to +44°C',
        fatigueLife: '100,000,000 Spikes',
        impedance: '12.4 kΩ @ 1 kHz',
      },
      diagramType: 'neural',
    },
    {
      code: 'SYS-02 // OPTIC',
      title: 'MULTI-SPECTRUM OCULAR RETICLE',
      category: 'TACTICAL AUGMENTED SENSING',
      mass: '18.2 g',
      power: '14 W',
      latency: '0.12 ms',
      status: 'CALIBRATED ISO-13485',
      description: '16K micro-LED retinal array with integrated terahertz infrared, ultraviolet, and kinematic tracking. Hardware-level ballistic trajectory computation and zero-drift calibration.',
      tolerances: {
        yieldStrength: '780 MPa (Sapphire Crystal)',
        tempRange: '-40°C to +85°C',
        fatigueLife: '50,000 Operating Hours',
        impedance: '8.2 kΩ',
      },
      diagramType: 'reticle',
    },
    {
      code: 'SYS-03 // MYOMER',
      title: 'TITANIUM-MYOMER ARTIFICIAL MUSCLE',
      category: 'HIGH-OUTPUT KINETIC ACTUATION',
      mass: '1,420 g',
      power: '240 W Burst',
      latency: '0.85 ms',
      status: 'RATED ASTM-B348',
      description: 'Multi-walled carbon-nanotube artificial muscle fiber matrix wrapped in aerospace-grade Ti-6Al-4V titanium. Generates 4,250 N explosive kinetic force with instantaneous mechanical damping.',
      tolerances: {
        yieldStrength: '1,180 MPa',
        tempRange: '-20°C to +75°C',
        fatigueLife: '10,000,000 Extension Cycles',
        impedance: '4.8 kΩ',
      },
      diagramType: 'actuator',
    },
    {
      code: 'SYS-04 // CELL',
      title: 'GALVANIC BIO-ELECTRIC MICRO-REACTOR',
      category: 'PERPETUAL POWER GENERATION',
      mass: '310 g',
      power: '+720 W Net Surplus',
      latency: '0.04 ms',
      status: 'ZERO-EMISSION DIN-EN',
      description: 'Biochemical solid-electrolyte engine that oxidizes blood glucose and dissolved ATP into clean continuous DC current. Completely eliminates battery maintenance and external charging.',
      tolerances: {
        yieldStrength: '940 MPa (Hermetic Zirconia)',
        tempRange: '+34°C to +41°C (Regulated)',
        fatigueLife: '25-Year Perpetual Lifecycle',
        impedance: '1.2 Ω Internal',
      },
      diagramType: 'reactor',
    },
  ];

  return (
    <section className="spec-matrix-section" id="specs">
      <div className="manual-container">
        {/* Section Header */}
        <div className="matrix-header-block">
          <div className="matrix-meta-row font-mono">
            <span className="stamp-box">SECTION 02</span>
            <span className="serial-stamp">HARDWARE SPECIFICATION MATRIX // FULL INVENTORY</span>
          </div>
          <h2 className="matrix-title font-display">
            SUBSYSTEM <span className="headline-accent">CLASSIFICATION</span>
          </h2>
          <p className="matrix-subtitle font-body">
            Technical inventory of cybernetic assemblies, weight budgets, material tolerances, and DIN testing results.
            Click any row to expand technical cross-section diagrams and stress-test curves.
          </p>
        </div>

        {/* Structured Border-Collapsed Spec Matrix Table */}
        <div className="matrix-table-wrap">
          <div className="table-column-headers font-mono">
            <div className="col-cell col-code">ITEM CODE</div>
            <div className="col-cell col-name">SUBSYSTEM IDENTIFIER</div>
            <div className="col-cell col-mass">MASS BUDGET</div>
            <div className="col-cell col-power">POWER LOAD</div>
            <div className="col-cell col-lat">LATENCY</div>
            <div className="col-cell col-status">COMPLIANCE</div>
            <div className="col-cell col-exp">ACTIONS</div>
          </div>

          <div className="matrix-rows-list">
            {subsystems.map((sub, index) => {
              const isExpanded = expandedRow === index;
              return (
                <div key={sub.code} className={`matrix-row-item ${isExpanded ? 'row-expanded' : ''}`}>
                  {/* Row Trigger */}
                  <div
                    className="row-summary font-mono"
                    onClick={() => setExpandedRow(isExpanded ? null : index)}
                    role="button"
                    tabIndex={0}
                    aria-expanded={isExpanded}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        setExpandedRow(isExpanded ? null : index);
                      }
                    }}
                  >
                    <div className="col-cell col-code">
                      <span className="sub-code-text">{sub.code}</span>
                    </div>
                    <div className="col-cell col-name">
                      <strong className="sub-title-text">{sub.title}</strong>
                      <span className="sub-cat-text">{sub.category}</span>
                    </div>
                    <div className="col-cell col-mass">{sub.mass}</div>
                    <div className="col-cell col-power">{sub.power}</div>
                    <div className="col-cell col-lat font-bold">{sub.latency}</div>
                    <div className="col-cell col-status">
                      <span className="status-indicator">
                        <Check size={11} className="check-icon" />
                        <span>{sub.status}</span>
                      </span>
                    </div>
                    <div className="col-cell col-exp">
                      <button className="row-toggle-btn" aria-label="Toggle details">
                        {isExpanded ? <ChevronUp size={15} /> : <ChevronDown size={15} />}
                      </button>
                    </div>
                  </div>

                  {/* Expanded Accordion Drawer */}
                  {isExpanded && (
                    <div className="row-drawer">
                      <div className="drawer-grid">
                        {/* Drawer Left: Technical Description & Material Tolerances */}
                        <div className="drawer-left font-mono">
                          <div className="drawer-block-title">
                            <span>ENGINEERING MEMO // ARCHITECTURAL NOTES</span>
                          </div>
                          <p className="drawer-desc font-body">{sub.description}</p>

                          <div className="tolerance-table-wrap">
                            <span className="tolerance-header">MATERIAL TOLERANCES &amp; BOUNDARIES:</span>
                            <table className="tolerance-table">
                              <tbody>
                                <tr>
                                  <td className="tol-key">YIELD STRENGTH</td>
                                  <td className="tol-val">{sub.tolerances.yieldStrength}</td>
                                </tr>
                                <tr>
                                  <td className="tol-key">OPERATING TEMP</td>
                                  <td className="tol-val">{sub.tolerances.tempRange}</td>
                                </tr>
                                <tr>
                                  <td className="tol-key">FATIGUE LIFECYCLE</td>
                                  <td className="tol-val">{sub.tolerances.fatigueLife}</td>
                                </tr>
                                <tr>
                                  <td className="tol-key">COUPLING IMPEDANCE</td>
                                  <td className="tol-val">{sub.tolerances.impedance}</td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                        </div>

                        {/* Drawer Right: Vector Cross-Section Diagram */}
                        <div className="drawer-right">
                          <div className="cross-section-header font-mono">
                            <span>CAD CROSS-SECTION // SCHEMATIC VIEW</span>
                            <span className="view-id">ISO-2768</span>
                          </div>

                          <div className="cross-section-canvas">
                            <svg viewBox="0 0 340 180" className="cross-svg" preserveAspectRatio="none">
                              {/* Background fine grid */}
                              <line x1="0" y1="45" x2="340" y2="45" stroke="var(--hairline-rule)" strokeWidth="0.8" strokeDasharray="3 3" />
                              <line x1="0" y1="90" x2="340" y2="90" stroke="var(--hairline-rule)" strokeWidth="0.8" />
                              <line x1="0" y1="135" x2="340" y2="135" stroke="var(--hairline-rule)" strokeWidth="0.8" strokeDasharray="3 3" />
                              <line x1="170" y1="0" x2="170" y2="180" stroke="var(--hairline-rule)" strokeWidth="0.8" />

                              {sub.diagramType === 'actuator' && (
                                <g stroke="var(--hairline-strong)" strokeWidth="1.5" fill="none">
                                  {/* Mechanical Piston Cutaway */}
                                  <rect x="50" y="40" width="160" height="100" />
                                  <rect x="60" y="50" width="40" height="80" fill="var(--surface-elevated)" />
                                  <line x1="100" y1="90" x2="270" y2="90" strokeWidth="3" />
                                  <rect x="230" y="60" width="40" height="60" strokeWidth="1.5" />
                                  <circle cx="280" cy="90" r="14" strokeWidth="1.5" />
                                  {/* Hatching */}
                                  <line x1="50" y1="40" x2="70" y2="20" stroke="var(--accent-orange)" strokeWidth="1" />
                                  <line x1="70" y1="40" x2="90" y2="20" stroke="var(--accent-orange)" strokeWidth="1" />
                                  <line x1="90" y1="40" x2="110" y2="20" stroke="var(--accent-orange)" strokeWidth="1" />
                                </g>
                              )}

                              {sub.diagramType === 'neural' && (
                                <g stroke="var(--hairline-strong)" strokeWidth="1.4" fill="none">
                                  {/* Memristor Cross-hatch matrix */}
                                  <circle cx="170" cy="90" r="60" strokeWidth="1.5" />
                                  <circle cx="170" cy="90" r="30" strokeWidth="1" strokeDasharray="3 3" />
                                  <circle cx="170" cy="90" r="8" fill="var(--accent-orange)" />
                                  <line x1="70" y1="90" x2="270" y2="90" strokeWidth="1.2" />
                                  <line x1="170" y1="20" x2="170" y2="160" strokeWidth="1.2" />
                                  <line x1="100" y1="40" x2="240" y2="140" strokeWidth="1" strokeDasharray="4 2" />
                                  <line x1="100" y1="140" x2="240" y2="40" strokeWidth="1" strokeDasharray="4 2" />
                                </g>
                              )}

                              {sub.diagramType === 'reticle' && (
                                <g stroke="var(--hairline-strong)" strokeWidth="1.4" fill="none">
                                  {/* Optical Reticle Array */}
                                  <rect x="90" y="30" width="160" height="120" strokeWidth="1.5" />
                                  <circle cx="170" cy="90" r="45" strokeWidth="1.4" />
                                  <line x1="170" y1="35" x2="170" y2="145" stroke="var(--accent-orange)" strokeWidth="1" />
                                  <line x1="95" y1="90" x2="245" y2="90" stroke="var(--accent-orange)" strokeWidth="1" />
                                  <rect x="150" y="70" width="40" height="40" strokeWidth="1" strokeDasharray="2 2" />
                                </g>
                              )}

                              {sub.diagramType === 'reactor' && (
                                <g stroke="var(--hairline-strong)" strokeWidth="1.4" fill="none">
                                  {/* Galvanic Reactor Chamber */}
                                  <polygon points="170,25 260,80 260,140 170,170 80,140 80,80" strokeWidth="1.6" />
                                  <circle cx="170" cy="95" r="35" strokeWidth="1.2" />
                                  <circle cx="170" cy="95" r="12" fill="var(--accent-orange)" />
                                  <line x1="80" y1="110" x2="260" y2="110" strokeWidth="0.8" strokeDasharray="2 2" />
                                </g>
                              )}
                            </svg>
                          </div>

                          <div className="cross-section-footer font-mono">
                            <span>SCALE: 1:2.5 CAD VER</span>
                            <span className="accent-text">DIMENSIONS IN MM</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style>{`
        .spec-matrix-section {
          padding: 5rem 0;
          border-top: 1px solid var(--hairline-strong);
        }

        .matrix-header-block {
          margin-bottom: 2.5rem;
        }

        .matrix-meta-row {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-bottom: 0.85rem;
        }

        .matrix-title {
          font-size: 2.8rem;
          margin-bottom: 1rem;
        }

        .matrix-subtitle {
          font-size: 1rem;
          color: var(--ink-secondary);
          max-width: 680px;
          line-height: 1.6;
        }

        /* Matrix Table Styling (Border-Collapsed Swiss Style) */
        .matrix-table-wrap {
          border: 1px solid var(--hairline-strong);
          background: var(--canvas-paper);
        }

        .table-column-headers {
          display: grid;
          grid-template-columns: 140px 1.8fr 110px 130px 100px 170px 60px;
          background: var(--surface-panel);
          border-bottom: 1px solid var(--hairline-strong);
          font-size: 0.68rem;
          font-weight: 700;
          color: var(--ink-secondary);
        }

        .col-cell {
          padding: 0.75rem 0.85rem;
          display: flex;
          align-items: center;
        }

        .matrix-rows-list {
          display: flex;
          flex-direction: column;
        }

        .matrix-row-item {
          border-bottom: 1px solid var(--hairline-rule);
          transition: background 0.15s;
        }

        .matrix-row-item:last-child {
          border-bottom: none;
        }

        .matrix-row-item.row-expanded {
          background: var(--surface-panel);
          border-bottom: 1px solid var(--hairline-strong);
        }

        .row-summary {
          display: grid;
          grid-template-columns: 140px 1.8fr 110px 130px 100px 170px 60px;
          font-size: 0.75rem;
          cursor: pointer;
          user-select: none;
        }

        .row-summary:hover {
          background: var(--surface-panel);
        }

        .sub-code-text {
          color: var(--ink-muted);
          font-weight: 600;
        }

        .col-name {
          flex-direction: column;
          align-items: flex-start;
          justify-content: center;
          gap: 0.15rem;
        }

        .sub-title-text {
          color: var(--ink-primary);
          font-size: 0.78rem;
        }

        .sub-cat-text {
          font-size: 0.65rem;
          color: var(--ink-muted);
        }

        .status-indicator {
          display: flex;
          align-items: center;
          gap: 0.35rem;
          font-size: 0.68rem;
          color: var(--ink-primary);
        }

        .check-icon {
          color: var(--accent-orange);
        }

        .row-toggle-btn {
          background: none;
          border: 1px solid var(--hairline-rule);
          color: var(--ink-primary);
          cursor: pointer;
          padding: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Drawer Details */
        .row-drawer {
          border-top: 1px dashed var(--hairline-strong);
          padding: 1.5rem;
          background: var(--canvas-paper);
        }

        .drawer-grid {
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 2.5rem;
        }

        .drawer-block-title {
          font-size: 0.7rem;
          color: var(--ink-muted);
          margin-bottom: 0.75rem;
          letter-spacing: 0.05em;
        }

        .drawer-desc {
          font-size: 0.88rem;
          color: var(--ink-secondary);
          line-height: 1.6;
          margin-bottom: 1.5rem;
        }

        .tolerance-table-wrap {
          border: 1px solid var(--hairline-rule);
          background: var(--surface-panel);
          padding: 0.85rem 1rem;
        }

        .tolerance-header {
          display: block;
          font-size: 0.68rem;
          color: var(--ink-muted);
          margin-bottom: 0.65rem;
          font-weight: 600;
        }

        .tolerance-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.72rem;
        }

        .tolerance-table tr {
          border-bottom: 1px solid var(--hairline-rule);
        }

        .tolerance-table tr:last-child {
          border-bottom: none;
        }

        .tolerance-table td {
          padding: 0.45rem 0;
        }

        .tol-key {
          color: var(--ink-muted);
          width: 48%;
        }

        .tol-val {
          color: var(--ink-primary);
          font-weight: 600;
        }

        /* Right Cross-section */
        .drawer-right {
          border: 1px solid var(--hairline-strong);
          background: var(--canvas-paper);
          display: flex;
          flex-direction: column;
        }

        .cross-section-header {
          display: flex;
          justify-content: space-between;
          background: var(--surface-panel);
          padding: 0.45rem 0.75rem;
          font-size: 0.68rem;
          border-bottom: 1px solid var(--hairline-strong);
          font-weight: 600;
        }

        .view-id {
          color: var(--accent-orange);
        }

        .cross-section-canvas {
          padding: 1rem;
          background: var(--canvas-paper);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cross-svg {
          width: 100%;
          height: 160px;
        }

        .cross-section-footer {
          display: flex;
          justify-content: space-between;
          padding: 0.45rem 0.75rem;
          background: var(--surface-panel);
          font-size: 0.65rem;
          border-top: 1px solid var(--hairline-strong);
          color: var(--ink-muted);
        }

        .accent-text {
          color: var(--accent-orange);
          font-weight: 600;
        }

        @media (max-width: 1024px) {
          .table-column-headers, .row-summary {
            grid-template-columns: 120px 1.5fr 100px 50px;
          }
          .col-mass, .col-power, .col-status {
            display: none;
          }
          .drawer-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .matrix-title {
            font-size: 2rem;
          }
          .table-column-headers, .row-summary {
            grid-template-columns: 90px 1fr 40px;
          }
          .col-lat {
            display: none;
          }
        }
      `}</style>
    </section>
  );
}
