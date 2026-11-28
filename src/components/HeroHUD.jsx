import React, { useState, useEffect } from 'react';
import { 
  Radio, 
  Activity, 
  ChevronRight, 
  Zap, 
  Target, 
  ShieldCheck, 
  Terminal, 
  Cpu, 
  Flame, 
  RotateCw 
} from 'lucide-react';

export default function HeroHUD({ mode, setMode, onOpenSync }) {
  const [activeHotspot, setActiveHotspot] = useState('cortex');
  const [metrics, setMetrics] = useState({
    latency: 0.84,
    bandwidth: 14.8,
    cortexLoad: 42,
    efficiency: 99.4,
  });

  // Hotspot details
  const hotspots = {
    optic: {
      id: 'optic',
      name: 'Optic Sensor Array',
      type: 'MULTI-SPECTRUM OCULAR RETICLE',
      specs: '16K Ultra-Res / 240 FPS / Terahertz Infrared Overlay',
      status: 'CALIBRATED',
      latency: '0.12 ms',
      power: '18W',
      x: 185,
      y: 110,
    },
    cortex: {
      id: 'cortex',
      name: 'Cortex Synaptic Bridge',
      type: 'QUANTUM NEURAL BUS // MK-VII',
      specs: '128-Cluster Memristor Synapse / Direct Bio-Coupling',
      status: 'SYNCHRONIZED',
      latency: '0.42 ms',
      power: '45W',
      x: 200,
      y: 195,
    },
    kinetic: {
      id: 'kinetic',
      name: 'Kinetic Frame Driver',
      type: 'TITANIUM-MYOMER ARTIFICIAL FIBER',
      specs: '3.4x Peak Human Force / Self-Regenerating Carbon Weave',
      status: 'CHARGED',
      latency: '0.98 ms',
      power: '120W',
      x: 235,
      y: 285,
    },
  };

  // Live fluctuating telemetry ticker effect
  useEffect(() => {
    const interval = setInterval(() => {
      const loadMultiplier = mode === 'overclock' ? 1.6 : 1.0;
      setMetrics((prev) => ({
        latency: +(0.8 + (Math.random() * 0.15 - 0.07) * (mode === 'overclock' ? 0.6 : 1.0)).toFixed(2),
        bandwidth: +(14.8 + (Math.random() * 0.8 - 0.4) * loadMultiplier).toFixed(1),
        cortexLoad: Math.min(98, Math.max(30, Math.round(prev.cortexLoad + (Math.random() * 6 - 3) * loadMultiplier))),
        efficiency: +(99.0 + Math.random() * 0.8).toFixed(1),
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, [mode]);

  const currentHotspot = hotspots[activeHotspot] || hotspots.cortex;

  return (
    <section className="hero-section" id="architecture">
      <div className="container hero-container">
        {/* Left Column: Hero Copy & CTA */}
        <div className="hero-content">
          {/* Tactical classification tag */}
          <div className="hud-pill font-mono">
            <Radio size={13} className="text-active animate-pulse-glow" />
            <span>AUGMENTATION SPEC // MK-VII PROTOCOL</span>
          </div>

          <h1 className="hero-title">
            EVOLVING BEYOND <br />
            <span className="gradient-text">BIOLOGICAL LIMITS</span>
          </h1>

          <p className="hero-subtitle">
            Next-generation synthetic kinetic architecture fusing quantum cortical 
            telemetry with titanium-myomer fibers. Uncompromising low-latency human-machine 
            synchronization engineered for extreme cognitive and physical capability.
          </p>

          {/* Action Buttons */}
          <div className="hero-cta-group">
            <button
              className="btn btn-primary hero-btn-glow"
              onClick={onOpenSync}
              aria-label="Initialize Neural Link Modal"
            >
              <Activity size={17} />
              <span>INITIALIZE NEURAL LINK</span>
              <ChevronRight size={16} />
            </button>

            <a href="#modules" className="btn btn-ghost">
              <Terminal size={16} />
              <span>INSPECT SCHEMATICS</span>
            </a>
          </div>

          {/* Live System Metrics Strip */}
          <div className="hero-telemetry-strip hud-corner-brackets glass-panel font-mono">
            <div className="telemetry-item">
              <span className="telemetry-label">CORTEX LATENCY</span>
              <span className="telemetry-val text-active">{metrics.latency} ms</span>
              <span className="telemetry-sub">Ultra-low I/O</span>
            </div>
            <div className="telemetry-divider"></div>
            <div className="telemetry-item">
              <span className="telemetry-label">NEURAL BUS</span>
              <span className="telemetry-val">{metrics.bandwidth} TB/s</span>
              <span className="telemetry-sub">Quantum Channel</span>
            </div>
            <div className="telemetry-divider"></div>
            <div className="telemetry-item">
              <span className="telemetry-label">CORTICAL LOAD</span>
              <span className="telemetry-val" style={{ color: mode === 'overclock' ? 'var(--accent-crimson)' : 'var(--accent-cyan)' }}>
                {metrics.cortexLoad}%
              </span>
              <span className="telemetry-sub">{mode === 'overclock' ? 'BOOST ACTIVE' : 'NOMINAL'}</span>
            </div>
            <div className="telemetry-divider"></div>
            <div className="telemetry-item">
              <span className="telemetry-label">BIO-SYNC</span>
              <span className="telemetry-val text-green">{metrics.efficiency}%</span>
              <span className="telemetry-sub">Optimal Lock</span>
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Cyborg Core HUD */}
        <div className="hero-hud-wrapper">
          <div className="hud-display-card glass-panel hud-corner-brackets">
            {/* Header info bar */}
            <div className="hud-card-header font-mono">
              <div className="hud-header-left">
                <Target size={14} className="text-active" />
                <span>CYBORG.CORE // SCHEMATIC HUD</span>
              </div>
              <div className="hud-header-right">
                <span className="hud-fps">60 FPS</span>
                <span className="hud-mode-pill" style={{ borderColor: 'var(--active-accent)' }}>
                  {mode.toUpperCase()}
                </span>
              </div>
            </div>

            {/* SVG Visualizer Container */}
            <div className="cyborg-svg-container" aria-label="Interactive Cyborg Visor Schematic">
              <svg
                viewBox="0 0 400 400"
                className="cyborg-hud-svg"
                preserveAspectRatio="xMidYMid meet"
              >
                <defs>
                  {/* Dynamic radial glow */}
                  <radialGradient id="hudGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="var(--active-accent)" stopOpacity="0.25" />
                    <stop offset="80%" stopColor="var(--active-accent)" stopOpacity="0.03" />
                    <stop offset="100%" stopColor="transparent" stopOpacity="0" />
                  </radialGradient>
                  
                  {/* Linear gradient for scans */}
                  <linearGradient id="scanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="transparent" />
                    <stop offset="50%" stopColor="var(--active-accent)" stopOpacity="0.4" />
                    <stop offset="100%" stopColor="transparent" />
                  </linearGradient>
                </defs>

                {/* Central Glow Field */}
                <circle cx="200" cy="200" r="160" fill="url(#hudGlow)" />

                {/* Radar Grid Circles */}
                <circle cx="200" cy="200" r="175" fill="none" stroke="rgba(255, 255, 255, 0.06)" strokeWidth="1" />
                <circle cx="200" cy="200" r="145" fill="none" stroke="var(--border-cyan)" strokeWidth="1" strokeDasharray="3 4" />
                <circle cx="200" cy="200" r="105" fill="none" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
                <circle cx="200" cy="200" r="65" fill="none" stroke="var(--border-cyan)" strokeWidth="1" strokeDasharray="6 6" />

                {/* Rotating Outer Reticle Rings */}
                <g className="animate-spin-slow" style={{ transformOrigin: '200px 200px' }}>
                  <circle cx="200" cy="200" r="160" fill="none" stroke="var(--active-accent)" strokeWidth="1.5" strokeDasharray="40 180" opacity="0.6" />
                  <circle cx="200" cy="200" r="160" fill="none" stroke="var(--active-accent)" strokeWidth="1.5" strokeDasharray="15 340" opacity="0.9" />
                  <line x1="200" y1="20" x2="200" y2="35" stroke="var(--active-accent)" strokeWidth="2" />
                  <line x1="200" y1="365" x2="200" y2="380" stroke="var(--active-accent)" strokeWidth="2" />
                  <line x1="20" y1="200" x2="35" y2="200" stroke="var(--active-accent)" strokeWidth="2" />
                  <line x1="365" y1="200" x2="380" y2="200" stroke="var(--active-accent)" strokeWidth="2" />
                </g>

                <g className="animate-spin-reverse" style={{ transformOrigin: '200px 200px' }}>
                  <circle cx="200" cy="200" r="125" fill="none" stroke="var(--active-accent)" strokeWidth="1" strokeDasharray="25 90" opacity="0.4" />
                </g>

                {/* Radar Sweep Arc */}
                <line
                  x1="200"
                  y1="200"
                  x2="200"
                  y2="40"
                  stroke="var(--active-accent)"
                  strokeWidth="1.5"
                  className="animate-spin-slow"
                  style={{ transformOrigin: '200px 200px', opacity: 0.7 }}
                />

                {/* Crosshairs & Compass Markers */}
                <line x1="40" y1="200" x2="360" y2="200" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
                <line x1="200" y1="40" x2="200" y2="360" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
                
                {/* Tactical Degree Scale Marks */}
                {[0, 45, 90, 135, 180, 225, 270, 315].map((angle, i) => (
                  <text
                    key={i}
                    x={200 + Math.cos((angle * Math.PI) / 180) * 185}
                    y={205 + Math.sin((angle * Math.PI) / 180) * 185}
                    fill="var(--text-dim)"
                    fontSize="7"
                    fontFamily="monospace"
                    textAnchor="middle"
                  >
                    {angle}°
                  </text>
                ))}

                {/* Stylized Cybernetic Skull / Visor Vector Art */}
                <g className="cyborg-chassis" opacity="0.9">
                  {/* Cranium / Top Dome */}
                  <path
                    d="M 130 150 Q 200 65 270 150 L 265 210 Q 200 240 135 210 Z"
                    fill="rgba(12, 22, 38, 0.6)"
                    stroke="var(--active-accent)"
                    strokeWidth="1.8"
                  />
                  {/* Cranial Neural Panel Lines */}
                  <path d="M 160 110 L 200 135 L 240 110" fill="none" stroke="var(--active-accent)" strokeWidth="1" opacity="0.7" />
                  <path d="M 200 80 L 200 135" fill="none" stroke="var(--active-accent)" strokeWidth="1" opacity="0.8" />
                  <path d="M 150 140 L 175 160" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
                  <path d="M 250 140 L 225 160" fill="none" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />

                  {/* High-Tech Ocular Visor Bar */}
                  <polygon
                    points="145,175 255,175 245,198 155,198"
                    fill="rgba(0, 240, 255, 0.15)"
                    stroke="var(--active-accent)"
                    strokeWidth="2"
                    style={{ filter: 'drop-shadow(0 0 6px var(--active-accent))' }}
                  />
                  <line x1="165" y1="186" x2="235" y2="186" stroke="var(--text-primary)" strokeWidth="1.5" strokeDasharray="6 3" />
                  <circle cx="178" cy="186" r="3" fill="var(--active-accent)" />
                  <circle cx="222" cy="186" r="3" fill="var(--active-accent)" />

                  {/* Mid-Face Synthetic Conduit & Spine */}
                  <path
                    d="M 175 215 L 200 250 L 225 215"
                    fill="none"
                    stroke="var(--active-accent)"
                    strokeWidth="1.5"
                    opacity="0.8"
                  />
                  <line x1="200" y1="210" x2="200" y2="280" stroke="var(--active-accent)" strokeWidth="2" strokeDasharray="4 2" />

                  {/* Jaw / Kinetic Frame Brace */}
                  <path
                    d="M 160 250 L 180 305 L 220 305 L 240 250"
                    fill="rgba(8, 14, 24, 0.7)"
                    stroke="var(--active-accent)"
                    strokeWidth="1.6"
                  />
                  <line x1="185" y1="290" x2="215" y2="290" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                  <line x1="190" y1="297" x2="210" y2="297" stroke="rgba(255,255,255,0.4)" strokeWidth="1" />
                </g>

                {/* Hotspot 1: Optic Sensor */}
                <g 
                  className={`hotspot-node ${activeHotspot === 'optic' ? 'active' : ''}`}
                  onClick={() => setActiveHotspot('optic')}
                  onMouseEnter={() => setActiveHotspot('optic')}
                  style={{ cursor: 'pointer' }}
                >
                  <circle cx="178" cy="115" r="14" fill="rgba(var(--active-accent-rgb), 0.15)" />
                  <circle cx="178" cy="115" r="6" fill="var(--active-accent)" className="animate-pulse-glow" />
                  <line x1="178" y1="115" x2="105" y2="85" stroke="var(--active-accent)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <circle cx="105" cy="85" r="3" fill="var(--active-accent)" />
                  <text x="100" y="80" fill="var(--text-primary)" fontSize="9" fontFamily="monospace" textAnchor="end">
                    [01] OPTIC SENSOR
                  </text>
                </g>

                {/* Hotspot 2: Cortex Bridge */}
                <g 
                  className={`hotspot-node ${activeHotspot === 'cortex' ? 'active' : ''}`}
                  onClick={() => setActiveHotspot('cortex')}
                  onMouseEnter={() => setActiveHotspot('cortex')}
                  style={{ cursor: 'pointer' }}
                >
                  <circle cx="200" cy="186" r="16" fill="rgba(var(--active-accent-rgb), 0.2)" />
                  <circle cx="200" cy="186" r="7" fill="var(--active-accent)" className="animate-pulse-glow" />
                  <line x1="200" y1="186" x2="310" y2="155" stroke="var(--active-accent)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <circle cx="310" cy="155" r="3" fill="var(--active-accent)" />
                  <text x="316" y="152" fill="var(--text-primary)" fontSize="9" fontFamily="monospace" textAnchor="start">
                    [02] CORTEX SYNAPSE
                  </text>
                </g>

                {/* Hotspot 3: Kinetic Frame */}
                <g 
                  className={`hotspot-node ${activeHotspot === 'kinetic' ? 'active' : ''}`}
                  onClick={() => setActiveHotspot('kinetic')}
                  onMouseEnter={() => setActiveHotspot('kinetic')}
                  style={{ cursor: 'pointer' }}
                >
                  <circle cx="220" cy="295" r="14" fill="rgba(var(--active-accent-rgb), 0.15)" />
                  <circle cx="220" cy="295" r="6" fill="var(--active-accent)" className="animate-pulse-glow" />
                  <line x1="220" y1="295" x2="315" y2="295" stroke="var(--active-accent)" strokeWidth="1.5" strokeDasharray="3 3" />
                  <circle cx="315" cy="295" r="3" fill="var(--active-accent)" />
                  <text x="320" y="292" fill="var(--text-primary)" fontSize="9" fontFamily="monospace" textAnchor="start">
                    [03] KINETIC FRAME
                  </text>
                </g>
              </svg>
            </div>

            {/* Dynamic Active Hotspot HUD Telemetry readout card */}
            <div className="hotspot-telemetry-box glass-panel font-mono">
              <div className="hotspot-header">
                <span className="hotspot-target-tag">TARGET // {currentHotspot.id.toUpperCase()}</span>
                <span className="hotspot-status-badge text-green">● {currentHotspot.status}</span>
              </div>
              <div className="hotspot-name">{currentHotspot.name}</div>
              <div className="hotspot-desc">{currentHotspot.specs}</div>
              <div className="hotspot-metrics-row">
                <span>Latency: <strong>{currentHotspot.latency}</strong></span>
                <span>Power Draw: <strong>{currentHotspot.power}</strong></span>
                <span>Subsystem: <strong>MK-VII</strong></span>
              </div>
            </div>

            {/* Mode Switcher HUD Bar */}
            <div className="hud-card-footer">
              <div className="mode-toggle-group">
                <button
                  className={`hud-mode-btn font-mono ${mode === 'stealth' ? 'selected' : ''}`}
                  onClick={() => setMode('stealth')}
                  aria-pressed={mode === 'stealth'}
                >
                  <ShieldCheck size={14} />
                  <span>STEALTH MODE</span>
                </button>
                <button
                  className={`hud-mode-btn font-mono ${mode === 'overclock' ? 'selected overclock' : ''}`}
                  onClick={() => setMode('overclock')}
                  aria-pressed={mode === 'overclock'}
                >
                  <Flame size={14} />
                  <span>OVERCLOCK MODE</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .hero-section {
          padding-top: 4.5rem;
          padding-bottom: 5.5rem;
          position: relative;
          z-index: 10;
        }

        .hero-container {
          display: grid;
          grid-template-columns: 1.15fr 0.95fr;
          gap: 3.5rem;
          align-items: center;
        }

        .hero-content {
          display: flex;
          flex-direction: column;
          align-items: flex-start;
        }

        .hud-pill {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.35rem 0.85rem;
          background: rgba(14, 20, 32, 0.7);
          border: 1px solid var(--border-cyan);
          border-radius: 9999px;
          font-size: 0.75rem;
          color: var(--text-secondary);
          letter-spacing: 0.08em;
          margin-bottom: 1.5rem;
        }

        .hero-title {
          font-size: 2.9rem;
          line-height: 1.12;
          font-weight: 800;
          letter-spacing: 0.03em;
          margin-bottom: 1.5rem;
        }

        .gradient-text {
          background: linear-gradient(135deg, var(--active-accent) 0%, #ffffff 70%, var(--accent-crimson) 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          filter: drop-shadow(0 0 16px rgba(var(--active-accent-rgb), 0.35));
        }

        .hero-subtitle {
          font-size: 1.05rem;
          color: var(--text-secondary);
          line-height: 1.7;
          margin-bottom: 2.25rem;
          max-width: 580px;
        }

        .hero-cta-group {
          display: flex;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 2.75rem;
        }

        .hero-btn-glow {
          box-shadow: 0 0 25px rgba(var(--active-accent-rgb), 0.45);
        }

        .hero-telemetry-strip {
          width: 100%;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          padding: 1.1rem 1.4rem;
          border-radius: var(--radius-md);
          background: var(--bg-glass);
        }

        .telemetry-item {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .telemetry-label {
          font-size: 0.65rem;
          color: var(--text-muted);
          letter-spacing: 0.08em;
        }

        .telemetry-val {
          font-size: 1.2rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .telemetry-sub {
          font-size: 0.65rem;
          color: var(--text-dim);
        }

        .telemetry-divider {
          display: none;
        }

        /* Right HUD Graphic Card */
        .hero-hud-wrapper {
          position: relative;
        }

        .hud-display-card {
          border-radius: var(--radius-lg);
          padding: 1.25rem;
          position: relative;
          background: var(--bg-glass-elevated);
        }

        .hud-card-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 0.75rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .hud-header-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          letter-spacing: 0.06em;
        }

        .hud-header-right {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .hud-fps {
          color: var(--accent-green);
          font-size: 0.7rem;
        }

        .hud-mode-pill {
          padding: 0.15rem 0.5rem;
          border: 1px solid var(--active-accent);
          border-radius: 3px;
          font-size: 0.65rem;
          color: var(--active-accent);
        }

        .cyborg-svg-container {
          position: relative;
          width: 100%;
          aspect-ratio: 1 / 1;
          max-height: 420px;
          margin: 0.75rem auto;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .cyborg-hud-svg {
          width: 100%;
          height: 100%;
          overflow: visible;
        }

        .hotspot-node:hover text {
          fill: var(--active-accent);
          font-weight: bold;
        }

        .hotspot-telemetry-box {
          padding: 0.85rem 1.1rem;
          border-radius: var(--radius-sm);
          margin-top: 0.5rem;
          border-color: rgba(var(--active-accent-rgb), 0.35);
        }

        .hotspot-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.68rem;
          color: var(--text-muted);
          margin-bottom: 0.3rem;
        }

        .hotspot-name {
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
          margin-bottom: 0.2rem;
          font-family: var(--font-display);
        }

        .hotspot-desc {
          font-size: 0.72rem;
          color: var(--text-secondary);
          margin-bottom: 0.6rem;
        }

        .hotspot-metrics-row {
          display: flex;
          flex-wrap: wrap;
          gap: 1.2rem;
          font-size: 0.72rem;
          color: var(--text-muted);
          border-top: 1px dashed rgba(255, 255, 255, 0.08);
          padding-top: 0.4rem;
        }

        .hotspot-metrics-row strong {
          color: var(--active-accent);
        }

        .hud-card-footer {
          margin-top: 1rem;
        }

        .mode-toggle-group {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 0.6rem;
        }

        .hud-mode-btn {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          padding: 0.65rem 0.5rem;
          background: rgba(14, 20, 32, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          border-radius: var(--radius-sm);
          font-size: 0.75rem;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .hud-mode-btn:hover {
          border-color: var(--active-accent);
          color: var(--text-primary);
        }

        .hud-mode-btn.selected {
          border-color: var(--accent-cyan);
          background: rgba(0, 240, 255, 0.15);
          color: #ffffff;
          box-shadow: 0 0 15px rgba(0, 240, 255, 0.3);
        }

        .hud-mode-btn.selected.overclock {
          border-color: var(--accent-crimson);
          background: rgba(255, 42, 95, 0.2);
          box-shadow: 0 0 20px rgba(255, 42, 95, 0.4);
        }

        .text-green {
          color: var(--accent-green);
        }

        @media (max-width: 1024px) {
          .hero-container {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          .hero-title {
            font-size: 2.4rem;
          }
        }

        @media (max-width: 640px) {
          .hero-title {
            font-size: 1.95rem;
          }
          .hero-telemetry-strip {
            grid-template-columns: repeat(2, 1fr);
            gap: 1rem;
          }
          .mode-toggle-group {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
}
