import React, { useState } from 'react';
import { ArrowDownRight, Compass, Crosshair, ChevronRight, CornerDownRight } from 'lucide-react';

export default function HeroBlueprint({ onOpenModal }) {
  const [activePin, setActivePin] = useState('02');

  const pins = {
    '01': {
      id: '01',
      title: 'HYDRAULIC MICRO-ACTUATOR',
      spec: 'Titanium-Alloy Piston // 280 bar Operating Pressure',
      tolerance: '± 0.003 mm',
      material: 'Ti-6Al-4V Grade 5',
      dutyCycle: '10,000,000 Cycles',
      x: 140,
      y: 95,
      angle: '0° HORIZ',
    },
    '02': {
      id: '02',
      title: 'CARBON-NANOTUBE MYOMER TENDON',
      spec: 'Synthetic Kinetic Muscle Bundle // 3.4x Human Peak Force',
      tolerance: '0.04 ms response latency',
      material: 'Multi-walled CNT Matrix',
      dutyCycle: 'Continuous Biomorphic Pulse',
      x: 275,
      y: 195,
      angle: '34° VECTOR',
    },
    '03': {
      id: '03',
      title: 'SYNAPTIC MEMRISTOR BUS',
      spec: 'Axonal Gold Wire-Bonding // 128-Cluster Quantum Array',
      tolerance: '0.38 ms Roundtrip',
      material: 'Au/Pt 99.99% Sintered',
      dutyCycle: '24/7 Galvanic Coupling',
      x: 180,
      y: 290,
      angle: '90° AXIS',
    },
    '04': {
      id: '04',
      title: 'RADIAL BONE-INTEGRATION COLLAR',
      spec: 'Porous Trabecular Titanium Cuff for Direct Osteointegration',
      tolerance: 'DIN 58800 Structural Lock',
      material: 'Additive Laser Melted Ti',
      dutyCycle: 'Lifetime Anchorage',
      x: 340,
      y: 110,
      angle: '12° RADIAL',
    },
  };

  const currentPin = pins[activePin] || pins['02'];

  return (
    <section className="hero-blueprint-section" id="chassis">
      <div className="manual-container">
        {/* Editorial Eyebrow Bar */}
        <div className="hero-eyebrow-grid font-mono">
          <div className="eyebrow-item">
            <span className="eyebrow-key">SECTION:</span>
            <span className="eyebrow-val">01 // KINETIC ACTUATION</span>
          </div>
          <div className="eyebrow-item">
            <span className="eyebrow-key">SCALE:</span>
            <span className="eyebrow-val">1:1 ENGINEERING MANUAL</span>
          </div>
          <div className="eyebrow-item">
            <span className="eyebrow-key">TOLERANCE:</span>
            <span className="eyebrow-val">DIN 7168-m</span>
          </div>
          <div className="eyebrow-item">
            <span className="eyebrow-key">CLASSIFICATION:</span>
            <span className="eyebrow-val">UNRESTRICTED SPEC</span>
          </div>
        </div>

        <hr className="rule-hairline" />

        {/* Asymmetrical Split: Left 60% Editorial / Right 40% Schematic */}
        <div className="hero-asymmetrical-grid">
          {/* Left Column: Heavy Editorial Typography & Specs */}
          <div className="hero-editorial-left">
            <div className="hero-stamp-row">
              <span className="stamp-box stamp-box-accent">FIG. 01 // REV-4</span>
              <span className="serial-stamp">
                SERIAL STAMP: <strong>NX-2026-CHASSIS</strong>
              </span>
            </div>

            <h1 className="hero-headline font-display">
              BIONIC ACTUATION <br />
              <span className="headline-accent">&amp; MECHANICAL CHASSIS</span>
            </h1>

            <div className="hero-thesis-block">
              <p className="hero-thesis font-body">
                Deterministic mechanical coupling manufactured according to DIN 4150 industrial tolerances.
                Zero bio-rejection achieved through titanium-carbide vapor sintering and direct axonal neural interfaces.
              </p>
            </div>

            {/* Tactile Mechanical Action Buttons */}
            <div className="hero-actions-row">
              <a href="#specs" className="tactile-btn tactile-btn-primary">
                <span>INSPECT SPEC MATRIX</span>
                <ArrowDownRight size={16} />
              </a>

              <a href="#caliper" className="tactile-btn">
                <span>OPEN VERNIER CALIPER</span>
              </a>
            </div>

            {/* Engineering Parameter Table */}
            <div className="hero-param-table-wrap">
              <div className="table-header-tag font-mono">
                <span>MECHANICAL ATTRIBUTES // DIN SPECIFICATION</span>
                <span>TABLE 1.1</span>
              </div>
              <table className="hero-param-table font-mono">
                <tbody>
                  <tr>
                    <td className="param-label">TENSILE YIELD STRENGTH</td>
                    <td className="param-value">1,180 MPa</td>
                    <td className="param-note">ASTM B348 Grade 5</td>
                  </tr>
                  <tr>
                    <td className="param-label">AXONAL BUS BANDWIDTH</td>
                    <td className="param-value">18.4 TB/s</td>
                    <td className="param-note">128-Cluster Memristor</td>
                  </tr>
                  <tr>
                    <td className="param-label">BURST ACTUATION FORCE</td>
                    <td className="param-value">4,250 N</td>
                    <td className="param-note">3.4x Peak Human Force</td>
                  </tr>
                  <tr>
                    <td className="param-label">GALVANIC POWER COUPLING</td>
                    <td className="param-value">720 W Continuous</td>
                    <td className="param-note">Metabolic ATP Cell</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Right Column: Architectural Vector Blueprint Schematic */}
          <div className="hero-schematic-right" id="actuation">
            <div className="schematic-frame">
              {/* Schematic Header Bar */}
              <div className="schematic-title-bar font-mono">
                <div className="schematic-title-left">
                  <Crosshair size={13} className="accent-icon" />
                  <span>CAD BLUEPRINT // FOREARM &amp; CARPAL VECTOR</span>
                </div>
                <div className="schematic-title-right">
                  <span>SCALE 100%</span>
                </div>
              </div>

              {/* Vector SVG Blueprint */}
              <div className="schematic-canvas-wrap">
                <svg
                  viewBox="0 0 420 380"
                  className="blueprint-svg"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <defs>
                    <pattern id="cadGrid" width="20" height="20" patternUnits="userSpaceOnUse">
                      <line x1="0" y1="0" x2="20" y2="0" stroke="var(--hairline-rule)" strokeWidth="0.5" />
                      <line x1="0" y1="0" x2="0" y2="20" stroke="var(--hairline-rule)" strokeWidth="0.5" />
                    </pattern>
                  </defs>

                  {/* CAD grid backing */}
                  <rect width="420" height="380" fill="url(#cadGrid)" opacity="0.6" />

                  {/* Dimension Hairlines & Centerlines */}
                  <line x1="30" y1="190" x2="390" y2="190" stroke="var(--ink-muted)" strokeWidth="0.8" strokeDasharray="8 4 2 4" />
                  <line x1="210" y1="30" x2="210" y2="350" stroke="var(--ink-muted)" strokeWidth="0.8" strokeDasharray="8 4 2 4" />

                  {/* Technical Dimension Callouts */}
                  <line x1="60" y1="40" x2="60" y2="340" stroke="var(--ink-secondary)" strokeWidth="0.8" />
                  <line x1="55" y1="40" x2="65" y2="40" stroke="var(--ink-secondary)" strokeWidth="0.8" />
                  <line x1="55" y1="340" x2="65" y2="340" stroke="var(--ink-secondary)" strokeWidth="0.8" />
                  <text x="50" y="195" fill="var(--ink-secondary)" fontSize="9" fontFamily="IBM Plex Mono" textAnchor="end" transform="rotate(-90 50,195)">
                    340.0 mm REF
                  </text>

                  {/* Mechanical Forearm / Carpal Line Art Assembly */}
                  <g className="assembly-lineart" stroke="var(--hairline-strong)" strokeWidth="1.5" fill="none">
                    {/* Radius and Ulna Titanium Structural Shafts */}
                    <rect x="100" y="80" width="80" height="30" strokeWidth="1.5" />
                    <line x1="120" y1="80" x2="120" y2="110" strokeWidth="1" strokeDasharray="2 2" />
                    <line x1="160" y1="80" x2="160" y2="110" strokeWidth="1" strokeDasharray="2 2" />

                    {/* Main Hydraulic Piston Body */}
                    <rect x="100" y="140" width="130" height="42" strokeWidth="1.5" />
                    <line x1="100" y1="154" x2="230" y2="154" strokeWidth="0.8" />
                    <line x1="100" y1="168" x2="230" y2="168" strokeWidth="0.8" />
                    {/* Piston Rod */}
                    <line x1="230" y1="161" x2="310" y2="161" strokeWidth="3" />
                    
                    {/* Articulated Carpal Joint Housing */}
                    <circle cx="315" cy="161" r="28" strokeWidth="1.8" />
                    <circle cx="315" cy="161" r="16" strokeWidth="1" strokeDasharray="3 3" />
                    <circle cx="315" cy="161" r="4" fill="var(--hairline-strong)" />

                    {/* Tendon Guidance Ribs */}
                    <path d="M 120 200 C 180 240, 240 230, 310 185" strokeWidth="1.6" />
                    <path d="M 130 220 C 190 260, 260 250, 320 188" strokeWidth="1.6" />
                    <path d="M 140 240 C 200 280, 270 270, 330 189" strokeWidth="1.6" />

                    {/* Actuation Cable Clamps */}
                    <rect x="170" y="275" width="40" height="25" strokeWidth="1.4" />
                    <circle cx="190" cy="287" r="4" strokeWidth="1" />

                    {/* Radial Bone Lock Cuff */}
                    <path d="M 330 90 L 370 90 L 370 140 L 330 140 Z" strokeWidth="1.5" />
                    <line x1="340" y1="90" x2="340" y2="140" strokeWidth="0.8" />
                    <line x1="350" y1="90" x2="350" y2="140" strokeWidth="0.8" />
                    <line x1="360" y1="90" x2="360" y2="140" strokeWidth="0.8" />

                    {/* Fastener bolts */}
                    <circle cx="110" cy="95" r="3" fill="var(--hairline-strong)" />
                    <circle cx="170" cy="95" r="3" fill="var(--hairline-strong)" />
                    <circle cx="115" cy="161" r="3" fill="var(--hairline-strong)" />
                    <circle cx="215" cy="161" r="3" fill="var(--hairline-strong)" />
                  </g>

                  {/* Interactive Hotspot Callout Pins */}
                  {Object.values(pins).map((pin) => {
                    const isSelected = activePin === pin.id;
                    return (
                      <g
                        key={pin.id}
                        className={`schematic-pin ${isSelected ? 'active' : ''}`}
                        onClick={() => setActivePin(pin.id)}
                        onMouseEnter={() => setActivePin(pin.id)}
                        style={{ cursor: 'pointer' }}
                        tabIndex={0}
                        role="button"
                        aria-label={`Select PIN ${pin.id}: ${pin.title}`}
                      >
                        {/* Target Circle */}
                        <circle
                          cx={pin.x}
                          cy={pin.y}
                          r={isSelected ? 11 : 9}
                          fill={isSelected ? 'var(--accent-orange)' : 'var(--canvas-paper)'}
                          stroke="var(--hairline-strong)"
                          strokeWidth="1.5"
                        />
                        <text
                          x={pin.x}
                          y={pin.y + 3}
                          fill={isSelected ? '#FFFFFF' : 'var(--ink-primary)'}
                          fontSize="8"
                          fontFamily="IBM Plex Mono"
                          fontWeight="700"
                          textAnchor="middle"
                        >
                          {pin.id}
                        </text>

                        {/* Leader Lines */}
                        {isSelected && (
                          <circle
                            cx={pin.x}
                            cy={pin.y}
                            r={18}
                            fill="none"
                            stroke="var(--accent-orange)"
                            strokeWidth="1"
                            strokeDasharray="2 2"
                          />
                        )}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Dynamic Live Spec Readout Table for Selected Pin */}
              <div className="schematic-pin-telemetry font-mono">
                <div className="pin-telemetry-header">
                  <div className="pin-title-block">
                    <span className="pin-index-badge">PIN [{currentPin.id}]</span>
                    <strong className="pin-name">{currentPin.title}</strong>
                  </div>
                  <span className="pin-angle-badge">{currentPin.angle}</span>
                </div>

                <div className="pin-detail-grid">
                  <div className="pin-detail-item">
                    <span className="detail-key">SPECIFICATION:</span>
                    <span className="detail-val">{currentPin.spec}</span>
                  </div>
                  <div className="pin-detail-item">
                    <span className="detail-key">TOLERANCE:</span>
                    <span className="detail-val">{currentPin.tolerance}</span>
                  </div>
                  <div className="pin-detail-item">
                    <span className="detail-key">MATERIAL:</span>
                    <span className="detail-val">{currentPin.material}</span>
                  </div>
                  <div className="pin-detail-item">
                    <span className="detail-key">LIFECYCLE:</span>
                    <span className="detail-val">{currentPin.dutyCycle}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-blueprint-section {
          padding-top: 2.5rem;
          padding-bottom: 4rem;
        }

        .hero-eyebrow-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
          padding-bottom: 0.85rem;
          font-size: 0.72rem;
        }

        .eyebrow-item {
          display: flex;
          gap: 0.4rem;
        }

        .eyebrow-key {
          color: var(--ink-muted);
        }

        .eyebrow-val {
          color: var(--ink-primary);
          font-weight: 600;
        }

        .hero-asymmetrical-grid {
          display: grid;
          grid-template-columns: 1.25fr 1fr;
          gap: 3.5rem;
          padding-top: 3rem;
          align-items: flex-start;
        }

        .hero-editorial-left {
          display: flex;
          flex-direction: column;
        }

        .hero-stamp-row {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }

        .hero-headline {
          font-size: 3.4rem;
          line-height: 0.95;
          margin-bottom: 2rem;
          color: var(--ink-primary);
        }

        .headline-accent {
          color: var(--ink-secondary);
        }

        .hero-thesis-block {
          border-left: 2px solid var(--accent-orange);
          padding-left: 1.25rem;
          margin-bottom: 2.25rem;
        }

        .hero-thesis {
          font-size: 1.05rem;
          color: var(--ink-secondary);
          line-height: 1.6;
          max-width: 620px;
        }

        .hero-actions-row {
          display: flex;
          flex-wrap: wrap;
          gap: 1.2rem;
          margin-bottom: 3rem;
        }

        .hero-param-table-wrap {
          border: 1px solid var(--hairline-strong);
        }

        .table-header-tag {
          display: flex;
          justify-content: space-between;
          background: var(--surface-panel);
          padding: 0.5rem 0.85rem;
          font-size: 0.68rem;
          font-weight: 600;
          color: var(--ink-secondary);
          border-bottom: 1px solid var(--hairline-strong);
        }

        .hero-param-table {
          width: 100%;
          border-collapse: collapse;
          font-size: 0.78rem;
        }

        .hero-param-table tr {
          border-bottom: 1px solid var(--hairline-rule);
        }

        .hero-param-table tr:last-child {
          border-bottom: none;
        }

        .hero-param-table td {
          padding: 0.75rem 0.85rem;
        }

        .param-label {
          color: var(--ink-muted);
          width: 42%;
        }

        .param-value {
          color: var(--ink-primary);
          font-weight: 600;
        }

        .param-note {
          color: var(--ink-secondary);
          text-align: right;
        }

        /* Right Column CAD Schematic */
        .hero-schematic-right {
          position: sticky;
          top: calc(var(--header-height) + 1.5rem);
        }

        .schematic-frame {
          border: 1px solid var(--hairline-strong);
          background: var(--canvas-paper);
          box-shadow: var(--shadow-tactile);
        }

        .schematic-title-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 0.55rem 0.85rem;
          background: var(--surface-panel);
          border-bottom: 1px solid var(--hairline-strong);
          font-size: 0.7rem;
          font-weight: 600;
        }

        .schematic-title-left {
          display: flex;
          align-items: center;
          gap: 0.45rem;
        }

        .accent-icon {
          color: var(--accent-orange);
        }

        .schematic-canvas-wrap {
          width: 100%;
          background: var(--canvas-paper);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .blueprint-svg {
          width: 100%;
          height: auto;
          display: block;
        }

        .schematic-pin-telemetry {
          border-top: 1px solid var(--hairline-strong);
          background: var(--surface-panel);
          padding: 1rem 1.1rem;
        }

        .pin-telemetry-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.85rem;
          border-bottom: 1px dashed var(--hairline-rule);
          padding-bottom: 0.5rem;
        }

        .pin-title-block {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .pin-index-badge {
          background: var(--hairline-strong);
          color: var(--canvas-paper);
          padding: 0.15rem 0.4rem;
          font-size: 0.68rem;
          font-weight: 700;
        }

        .pin-name {
          font-size: 0.82rem;
          color: var(--ink-primary);
        }

        .pin-angle-badge {
          font-size: 0.7rem;
          color: var(--accent-orange);
          font-weight: 600;
        }

        .pin-detail-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.65rem 1rem;
          font-size: 0.72rem;
        }

        .pin-detail-item {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .detail-key {
          color: var(--ink-muted);
          font-size: 0.65rem;
        }

        .detail-val {
          color: var(--ink-primary);
        }

        @media (max-width: 1080px) {
          .hero-asymmetrical-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .hero-headline {
            font-size: 2.8rem;
          }
          .hero-eyebrow-grid {
            grid-template-columns: repeat(2, 1fr);
            gap: 0.75rem;
          }
        }

        @media (max-width: 640px) {
          .hero-headline {
            font-size: 2.2rem;
          }
          .pin-detail-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
