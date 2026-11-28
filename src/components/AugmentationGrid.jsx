import React, { useState } from 'react';
import { 
  Cpu, 
  Eye, 
  Activity, 
  BatteryCharging, 
  CheckCircle2, 
  Play, 
  AlertTriangle, 
  Terminal, 
  Layers, 
  SlidersHorizontal 
} from 'lucide-react';

export default function AugmentationGrid() {
  const [activeModuleIndex, setActiveModuleIndex] = useState(0);
  const [runningSelfTest, setRunningSelfTest] = useState(false);
  const [testLog, setTestLog] = useState('DIAGNOSTICS READY. ALL SUBSYSTEMS NOMINAL.');

  const modules = [
    {
      id: 'cortex',
      code: 'MOD-01 // QUANTUM',
      title: 'Neuro-Link Cortex',
      tagline: 'Ultra-low-latency synaptic I/O array',
      description: 'Direct cortical mesh implant featuring 128-core bio-memristive nodes. Translates motor impulses to machine execution at sub-millisecond quantum latency.',
      icon: Cpu,
      stats: {
        latency: '0.38 ms',
        powerDraw: '42 Watts',
        syncScore: 99.8,
        thermal: '36.4 °C',
        bandwidth: '18.4 TB/s',
      },
      specs: [
        'Quantum memristor bio-interface',
        'Bi-directional axonal telemetry',
        'Auto-tuning synaptic compensation'
      ],
      badge: 'CORTICAL TIER 1',
    },
    {
      id: 'ocular',
      code: 'MOD-02 // OPTIC',
      title: 'Ocular HUD Array',
      tagline: 'Multi-spectrum augmented vision system',
      description: 'Micro-LED retinal array with terahertz infrared, ultraviolet, and tactical biometric overlays. Real-time kinematic tracking and HUD computational telemetry.',
      icon: Eye,
      stats: {
        latency: '0.12 ms',
        powerDraw: '16 Watts',
        syncScore: 99.4,
        thermal: '34.8 °C',
        bandwidth: '8.2 TB/s',
      },
      specs: [
        '16K micro-polarizing display',
        'Thermal & terahertz spectrum vision',
        'Automated facial telemetry & ballistic solver'
      ],
      badge: 'OPTICAL TIER 1',
    },
    {
      id: 'myomer',
      code: 'MOD-03 // KINETIC',
      title: 'Titanium Myomer Frame',
      tagline: 'High-density artificial muscle fibers',
      description: 'Carbon-nanotube artificial muscle fiber matrix wrapped in aerospace-grade titanium alloy. Delivers 3.4x peak human kinetic force with instant haptic recoil dampening.',
      icon: Activity,
      stats: {
        latency: '0.85 ms',
        powerDraw: '135 Watts',
        syncScore: 98.9,
        thermal: '39.2 °C',
        bandwidth: '4.6 TB/s',
      },
      specs: [
        '3.4x explosive kinetic output',
        'Self-healing carbon fiber weave',
        'Zero-backlash hydraulic servos'
      ],
      badge: 'STRUCTURAL TIER 2',
    },
    {
      id: 'bio-reactor',
      code: 'MOD-04 // POWER',
      title: 'Bio-Electric Cell',
      tagline: 'Self-sustaining galvanic micro-reactor',
      description: 'Continuously synthesizes bodily ATP and metabolic glucose into clean electrical current. Delivers up to 720W burst energy with solid-state backup capacitor reserves.',
      icon: BatteryCharging,
      stats: {
        latency: '0.04 ms',
        powerDraw: '720W Peak (Net +50W)',
        syncScore: 99.9,
        thermal: '37.1 °C',
        bandwidth: '1.2 TB/s',
      },
      specs: [
        'Galvanic glucose oxidation engine',
        'Micro-reactor solid electrolyte',
        'Zero-recharge perpetual lifecycle'
      ],
      badge: 'POWER TIER 1',
    },
  ];

  const currentModule = modules[activeModuleIndex];

  // Self test action simulation
  const handleRunSelfTest = () => {
    if (runningSelfTest) return;
    setRunningSelfTest(true);
    setTestLog(`INITIATING CALIBRATION ON [${currentModule.title.toUpperCase()}]...`);

    setTimeout(() => {
      setTestLog(`POLARIZING SYNAPSE BUS... LATENCY VERIFIED AT ${currentModule.stats.latency}.`);
    }, 900);

    setTimeout(() => {
      setTestLog(`THERMAL EQUILIBRIUM: ${currentModule.stats.thermal}. DIAGNOSTIC 100% PASSED.`);
      setRunningSelfTest(false);
    }, 2000);
  };

  return (
    <section className="section-augmentation" id="modules">
      <div className="container">
        {/* Section Heading */}
        <div className="section-header">
          <div className="hud-pill font-mono">
            <Layers size={13} className="text-active" />
            <span>NEURAL & CYBERNETIC SUBSYSTEMS</span>
          </div>
          <h2 className="section-title">
            AUGMENTATION <span className="text-active">BLUEPRINT</span>
          </h2>
          <p className="section-subtitle">
            Modular cybernetic enhancements engineered with aircraft-grade titanium,
            quantum synaptic buses, and galvanic bio-reactors. Select any subsystem to open
            the inline diagnostic telemetry panel.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="bento-grid">
          {modules.map((mod, index) => {
            const Icon = mod.icon;
            const isSelected = index === activeModuleIndex;

            return (
              <div
                key={mod.id}
                className={`bento-card glass-panel hud-corner-brackets ${isSelected ? 'selected' : ''}`}
                onClick={() => setActiveModuleIndex(index)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    setActiveModuleIndex(index);
                  }
                }}
                aria-pressed={isSelected}
                aria-label={`Inspect ${mod.title} subsystem`}
              >
                <div className="card-top font-mono">
                  <span className="card-code">{mod.code}</span>
                  <span className="card-badge">{mod.badge}</span>
                </div>

                <div className="card-icon-wrapper">
                  <Icon size={26} className="card-icon" />
                </div>

                <h3 className="card-title">{mod.title}</h3>
                <p className="card-tagline font-mono">{mod.tagline}</p>
                <p className="card-desc">{mod.description}</p>

                {/* Subsystem quick metrics */}
                <div className="card-mini-metrics font-mono">
                  <div className="mini-metric">
                    <span>LATENCY</span>
                    <strong>{mod.stats.latency}</strong>
                  </div>
                  <div className="mini-metric">
                    <span>SYNC</span>
                    <strong className="text-active">{mod.stats.syncScore}%</strong>
                  </div>
                </div>

                <div className="card-cta font-mono">
                  <span>{isSelected ? '● ACTIVE INSPECTOR' : 'INSPECT TELEMETRY →'}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Inline Interactive Diagnostic Inspector Panel */}
        <div className="diagnostic-inspector glass-card-elevated hud-corner-brackets" id="diagnostics-panel">
          <div className="inspector-header font-mono">
            <div className="inspector-title-row">
              <Terminal size={16} className="text-active" />
              <span>DIAGNOSTIC TELEMETRY INSPECTOR // {currentModule.code}</span>
            </div>
            <div className="inspector-actions">
              <button
                className={`btn btn-primary self-test-btn ${runningSelfTest ? 'btn-loading' : ''}`}
                onClick={handleRunSelfTest}
                disabled={runningSelfTest}
                aria-label="Run subsystem self test"
              >
                <Play size={13} />
                <span>{runningSelfTest ? 'RUNNING TEST...' : 'RUN SELF-TEST'}</span>
              </button>
            </div>
          </div>

          <div className="inspector-body">
            {/* Left: Active Module Details & Specs */}
            <div className="inspector-specs">
              <span className="inspector-subsystem-code font-mono text-active">{currentModule.code}</span>
              <h3 className="inspector-subsystem-name">{currentModule.title}</h3>
              <p className="inspector-subsystem-desc">{currentModule.description}</p>

              <div className="specs-checklist">
                <span className="specs-header font-mono">ARCHITECTURE HIGHLIGHTS:</span>
                <ul>
                  {currentModule.specs.map((spec, i) => (
                    <li key={i} className="font-mono">
                      <CheckCircle2 size={13} className="text-active" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right: Real-time Telemetry Gauges & Sync Bar */}
            <div className="inspector-gauges">
              {/* Sync Bar */}
              <div className="gauge-row">
                <div className="gauge-label-row font-mono">
                  <span>SYNCHRONIZATION COUPLING</span>
                  <strong className="text-active">{currentModule.stats.syncScore}%</strong>
                </div>
                <div className="sync-bar-track">
                  <div
                    className="sync-bar-fill"
                    style={{ width: `${currentModule.stats.syncScore}%` }}
                  ></div>
                </div>
              </div>

              {/* Grid of Telemetry values */}
              <div className="gauge-quad-grid font-mono">
                <div className="gauge-box">
                  <span className="gauge-title">BUS LATENCY</span>
                  <span className="gauge-val text-active">{currentModule.stats.latency}</span>
                  <span className="gauge-note">Threshold &lt; 1.0 ms</span>
                </div>
                <div className="gauge-box">
                  <span className="gauge-title">POWER CONSUMPTION</span>
                  <span className="gauge-val">{currentModule.stats.powerDraw}</span>
                  <span className="gauge-note">Dynamic regulation</span>
                </div>
                <div className="gauge-box">
                  <span className="gauge-title">THERMAL OUTPUT</span>
                  <span className="gauge-val">{currentModule.stats.thermal}</span>
                  <span className="gauge-note">Fluid cooling active</span>
                </div>
                <div className="gauge-box">
                  <span className="gauge-title">THROUGHPUT</span>
                  <span className="gauge-val text-active">{currentModule.stats.bandwidth}</span>
                  <span className="gauge-note">Optical bus</span>
                </div>
              </div>

              {/* Diagnostic Terminal Stream */}
              <div className="terminal-stream font-mono">
                <div className="terminal-title-bar">
                  <span>CONSOLE OUTPUT</span>
                  <span className="terminal-status">LIVE STREAM</span>
                </div>
                <div className="terminal-text">
                  <span className="terminal-prompt">&gt;</span> {testLog}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .section-augmentation {
          padding: 6rem 0;
          position: relative;
          z-index: 10;
        }

        .section-header {
          text-align: center;
          max-width: 680px;
          margin: 0 auto 3.5rem;
          display: flex;
          flex-direction: column;
          align-items: center;
        }

        .section-title {
          font-size: 2.3rem;
          margin: 0.8rem 0;
          letter-spacing: 0.05em;
        }

        .section-subtitle {
          font-size: 0.98rem;
          color: var(--text-secondary);
          line-height: 1.65;
        }

        /* Bento Grid */
        .bento-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.4rem;
          margin-bottom: 2.5rem;
        }

        .bento-card {
          padding: 1.5rem;
          border-radius: var(--radius-md);
          display: flex;
          flex-direction: column;
          cursor: pointer;
          transition: var(--transition-smooth);
          position: relative;
          background: var(--bg-glass);
        }

        .bento-card:hover {
          transform: translateY(-4px);
        }

        .bento-card.selected {
          border-color: var(--active-accent);
          background: var(--bg-glass-elevated);
          box-shadow: 0 0 25px rgba(var(--active-accent-rgb), 0.25);
        }

        .card-top {
          display: flex;
          justify-content: space-between;
          align-items: center;
          font-size: 0.65rem;
          color: var(--text-muted);
          margin-bottom: 1.1rem;
        }

        .card-badge {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 0.15rem 0.45rem;
          border-radius: 3px;
        }

        .card-icon-wrapper {
          width: 48px;
          height: 48px;
          border-radius: var(--radius-sm);
          background: rgba(var(--active-accent-rgb), 0.1);
          border: 1px solid var(--border-cyan);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--active-accent);
          margin-bottom: 1.2rem;
          transition: var(--transition-smooth);
        }

        .bento-card:hover .card-icon-wrapper,
        .bento-card.selected .card-icon-wrapper {
          background: var(--active-accent);
          color: #06080d;
          box-shadow: 0 0 15px var(--active-accent);
        }

        .card-title {
          font-size: 1.15rem;
          margin-bottom: 0.4rem;
          letter-spacing: 0.03em;
        }

        .card-tagline {
          font-size: 0.72rem;
          color: var(--active-accent);
          margin-bottom: 0.75rem;
        }

        .card-desc {
          font-size: 0.82rem;
          color: var(--text-secondary);
          line-height: 1.55;
          margin-bottom: 1.25rem;
          flex-grow: 1;
        }

        .card-mini-metrics {
          display: flex;
          justify-content: space-between;
          padding: 0.65rem 0;
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 0.68rem;
          margin-bottom: 0.85rem;
        }

        .mini-metric {
          display: flex;
          flex-direction: column;
          gap: 0.15rem;
        }

        .mini-metric span {
          color: var(--text-dim);
        }

        .card-cta {
          font-size: 0.72rem;
          color: var(--text-muted);
          transition: var(--transition-smooth);
        }

        .bento-card:hover .card-cta,
        .bento-card.selected .card-cta {
          color: var(--active-accent);
        }

        /* Inspector Panel */
        .diagnostic-inspector {
          padding: 1.8rem;
          border-radius: var(--radius-lg);
          margin-top: 1.5rem;
        }

        .inspector-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1.1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 1.5rem;
        }

        .inspector-title-row {
          display: flex;
          align-items: center;
          gap: 0.6rem;
          font-size: 0.82rem;
          color: var(--text-primary);
          letter-spacing: 0.05em;
        }

        .self-test-btn {
          padding: 0.45rem 0.95rem;
          font-size: 0.75rem;
        }

        .btn-loading {
          opacity: 0.7;
          pointer-events: none;
        }

        .inspector-body {
          display: grid;
          grid-template-columns: 1fr 1.25fr;
          gap: 2.5rem;
          align-items: flex-start;
        }

        .inspector-specs {
          display: flex;
          flex-direction: column;
        }

        .inspector-subsystem-code {
          font-size: 0.75rem;
          margin-bottom: 0.35rem;
          letter-spacing: 0.08em;
        }

        .inspector-subsystem-name {
          font-size: 1.6rem;
          margin-bottom: 0.85rem;
        }

        .inspector-subsystem-desc {
          font-size: 0.9rem;
          color: var(--text-secondary);
          line-height: 1.6;
          margin-bottom: 1.4rem;
        }

        .specs-checklist {
          background: rgba(0, 0, 0, 0.35);
          padding: 1.1rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .specs-header {
          font-size: 0.7rem;
          color: var(--text-dim);
          display: block;
          margin-bottom: 0.65rem;
        }

        .specs-checklist ul {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .specs-checklist li {
          display: flex;
          align-items: center;
          gap: 0.55rem;
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        /* Gauges */
        .inspector-gauges {
          display: flex;
          flex-direction: column;
          gap: 1.35rem;
        }

        .gauge-row {
          background: rgba(0, 0, 0, 0.35);
          padding: 1rem 1.2rem;
          border-radius: var(--radius-sm);
          border: 1px solid rgba(255, 255, 255, 0.05);
        }

        .gauge-label-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.78rem;
          margin-bottom: 0.65rem;
        }

        .sync-bar-track {
          height: 8px;
          background: rgba(255, 255, 255, 0.08);
          border-radius: 4px;
          overflow: hidden;
          position: relative;
        }

        .sync-bar-fill {
          height: 100%;
          background: linear-gradient(90deg, var(--active-accent), #ffffff);
          border-radius: 4px;
          box-shadow: 0 0 10px var(--active-accent);
          transition: width 0.6s cubic-bezier(0.16, 1, 0.3, 1);
        }

        .gauge-quad-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.85rem;
        }

        .gauge-box {
          background: rgba(0, 0, 0, 0.3);
          border: 1px solid rgba(255, 255, 255, 0.06);
          padding: 0.85rem 1rem;
          border-radius: var(--radius-sm);
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .gauge-title {
          font-size: 0.65rem;
          color: var(--text-dim);
          letter-spacing: 0.05em;
        }

        .gauge-val {
          font-size: 1.25rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .gauge-note {
          font-size: 0.65rem;
          color: var(--text-muted);
        }

        /* Terminal Stream */
        .terminal-stream {
          background: #040609;
          border: 1px solid rgba(0, 240, 255, 0.2);
          border-radius: var(--radius-sm);
          padding: 0.85rem 1.1rem;
        }

        .terminal-title-bar {
          display: flex;
          justify-content: space-between;
          font-size: 0.65rem;
          color: var(--text-dim);
          border-bottom: 1px solid rgba(255, 255, 255, 0.05);
          padding-bottom: 0.4rem;
          margin-bottom: 0.5rem;
        }

        .terminal-status {
          color: var(--accent-green);
        }

        .terminal-text {
          font-size: 0.78rem;
          color: var(--text-primary);
          line-height: 1.4;
        }

        .terminal-prompt {
          color: var(--active-accent);
          margin-right: 0.4rem;
        }

        @media (max-width: 1100px) {
          .bento-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .inspector-body {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .bento-grid {
            grid-template-columns: 1fr;
          }
          .gauge-quad-grid {
            grid-template-columns: 1fr;
          }
          .section-title {
            font-size: 1.85rem;
          }
        }
      `}</style>
    </section>
  );
}
