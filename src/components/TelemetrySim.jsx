import React, { useState, useMemo } from 'react';
import { Sliders, Activity, Thermometer, Gauge, Zap, RefreshCw } from 'lucide-react';

export default function TelemetrySim() {
  const [neuralLoad, setNeuralLoad] = useState(55); // 0 to 100%
  const [frequency, setFrequency] = useState(120); // 10 to 250 Hz
  const [coolantActive, setCoolantActive] = useState(false);

  // Preset Configurations
  const presets = [
    { name: 'IDLE // REST', load: 15, freq: 24 },
    { name: 'COGNITIVE FOCUS', load: 52, freq: 110 },
    { name: 'COMBAT ENHANCEMENT', load: 84, freq: 195 },
    { name: 'OVERDRIVE MAXIMUM', load: 98, freq: 245 },
  ];

  // Dynamic calculations based on load & frequency
  const telemetry = useMemo(() => {
    // Thermal calculation: baseline 36.5°C + proportional to load & freq
    let thermal = 36.5 + (neuralLoad * 0.12) + (frequency * 0.055);
    if (coolantActive) {
      thermal = Math.max(34.2, thermal - 12.0);
    }

    // Biomechanical efficiency: optimal around 60-80% load and 120-160Hz
    // Degrades if overloaded or extreme frequency creates thermal throttling
    let eff = 99.8 - Math.abs(neuralLoad - 65) * 0.15 - Math.abs(frequency - 140) * 0.04;
    if (thermal > 48.0) {
      eff -= (thermal - 48.0) * 1.5;
    }
    eff = Math.min(99.9, Math.max(72.0, eff));

    // Power consumption in Watts
    const power = Math.round(45 + (neuralLoad * 1.8) + (frequency * 0.85));

    // Latency in ms (inversely related to frequency, higher load increases slightly)
    const latency = +( (120 / Math.max(20, frequency)) * 0.45 + (neuralLoad * 0.003) ).toFixed(2);

    // Thermal status color and label
    let thermalStatus = 'NOMINAL';
    let thermalColor = 'var(--accent-green)';
    if (thermal > 48.0) {
      thermalStatus = 'CRITICAL OVERHEAT';
      thermalColor = 'var(--accent-crimson)';
    } else if (thermal > 42.0) {
      thermalStatus = 'ELEVATED';
      thermalColor = 'var(--accent-amber)';
    }

    return {
      thermal: thermal.toFixed(1),
      thermalStatus,
      thermalColor,
      efficiency: eff.toFixed(1),
      power,
      latency,
    };
  }, [neuralLoad, frequency, coolantActive]);

  // Generate dynamic SVG waveform path based on frequency and neuralLoad
  const waveformPath = useMemo(() => {
    const width = 600;
    const height = 140;
    const midY = height / 2;
    const points = [];
    const totalPoints = 120;
    
    // Wave parameters
    const cycles = (frequency / 250) * 9 + 2; // number of waves
    const amplitude = (neuralLoad / 100) * 48 + 10;

    for (let i = 0; i <= totalPoints; i++) {
      const x = (i / totalPoints) * width;
      const angle = (i / totalPoints) * Math.PI * 2 * cycles;
      
      // Combine fundamental wave with high-order harmonic based on load
      const y = midY + 
        Math.sin(angle) * amplitude * 0.85 + 
        Math.cos(angle * 2.3) * (amplitude * 0.25) * (neuralLoad / 100);

      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    return `M 0,${midY} L ` + points.join(' L ');
  }, [neuralLoad, frequency]);

  // Trigger Coolant Purge
  const handleCoolantPurge = () => {
    setCoolantActive(true);
    setTimeout(() => {
      setCoolantActive(false);
    }, 3500);
  };

  return (
    <section className="section-telemetry" id="telemetry">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <div className="hud-pill font-mono">
            <Sliders size={13} className="text-active" />
            <span>REAL-TIME ADAPTIVE SIMULATION</span>
          </div>
          <h2 className="section-title">
            CYBERNETIC TELEMETRY <span className="text-active">SIMULATOR</span>
          </h2>
          <p className="section-subtitle">
            Manipulate cortical bandwidth parameters to test synthetic nervous system 
            stability. Watch the dynamic waveform visualizer, biomechanical efficiency, 
            and thermal dissipation respond in real-time.
          </p>
        </div>

        {/* Simulator Cockpit Container */}
        <div className="telemetry-cockpit glass-panel hud-corner-brackets">
          {/* Preset Buttons Header */}
          <div className="cockpit-top-bar font-mono">
            <div className="top-bar-label">
              <Activity size={15} className="text-active" />
              <span>DIAGNOSTIC TEST PRESETS:</span>
            </div>
            <div className="preset-btn-group">
              {presets.map((preset) => (
                <button
                  key={preset.name}
                  className={`preset-btn ${neuralLoad === preset.load && frequency === preset.freq ? 'active' : ''}`}
                  onClick={() => {
                    setNeuralLoad(preset.load);
                    setFrequency(preset.freq);
                  }}
                  aria-label={`Activate ${preset.name} preset`}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive SVG Waveform Display */}
          <div className="waveform-display-box">
            <div className="waveform-header font-mono">
              <span className="waveform-tag">SYNAPSE FREQUENCY MONITOR // {frequency} HZ</span>
              <span className="waveform-status text-green">● 60 FPS SAMPLING</span>
            </div>

            <div className="waveform-svg-wrapper">
              <svg viewBox="0 0 600 140" className="waveform-svg" preserveAspectRatio="none">
                <defs>
                  <linearGradient id="waveGlow" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="var(--active-accent)" stopOpacity="0.4" />
                    <stop offset="50%" stopColor="#ffffff" stopOpacity="1" />
                    <stop offset="100%" stopColor="var(--accent-crimson)" stopOpacity="0.8" />
                  </linearGradient>
                </defs>

                {/* Grid guidelines */}
                <line x1="0" y1="70" x2="600" y2="70" stroke="rgba(255, 255, 255, 0.12)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="0" y1="35" x2="600" y2="35" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
                <line x1="0" y1="105" x2="600" y2="105" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
                <line x1="150" y1="0" x2="150" y2="140" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
                <line x1="300" y1="0" x2="300" y2="140" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1" />
                <line x1="450" y1="0" x2="450" y2="140" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />

                {/* Glowing Waveform Path */}
                <path
                  d={waveformPath}
                  fill="none"
                  stroke="url(#waveGlow)"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  style={{
                    filter: 'drop-shadow(0 0 8px var(--active-accent))',
                    transition: 'd 0.08s ease-out'
                  }}
                />
              </svg>
            </div>

            <div className="waveform-footer font-mono">
              <span>AMP: {neuralLoad}%</span>
              <span>PHASE LOCK: 99.8%</span>
              <span>SYNAPSE BUFFER: CLEAN</span>
            </div>
          </div>

          {/* Controls & Metrics Dual Column */}
          <div className="simulator-controls-grid">
            {/* Left: Sliders */}
            <div className="controls-panel">
              <h3 className="panel-heading font-display">CALIBRATION INPUTS</h3>

              {/* Slider 1: Neural Load */}
              <div className="slider-group">
                <div className="slider-header font-mono">
                  <span className="slider-title">NEURAL LOAD</span>
                  <span className="slider-value text-active">{neuralLoad}%</span>
                </div>
                <input
                  type="range"
                  min="5"
                  max="100"
                  value={neuralLoad}
                  onChange={(e) => setNeuralLoad(Number(e.target.value))}
                  className="cyber-slider"
                  aria-label="Neural Load Slider"
                />
                <div className="slider-range-labels font-mono">
                  <span>5% (IDLE)</span>
                  <span>50% (NOMINAL)</span>
                  <span>100% (PEAK)</span>
                </div>
              </div>

              {/* Slider 2: Synaptic Frequency */}
              <div className="slider-group">
                <div className="slider-header font-mono">
                  <span className="slider-title">SYNAPTIC FREQUENCY</span>
                  <span className="slider-value text-active">{frequency} Hz</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="250"
                  value={frequency}
                  onChange={(e) => setFrequency(Number(e.target.value))}
                  className="cyber-slider"
                  aria-label="Synaptic Frequency Slider"
                />
                <div className="slider-range-labels font-mono">
                  <span>10 Hz (THETA)</span>
                  <span>120 Hz (GAMMA)</span>
                  <span>250 Hz (BURST)</span>
                </div>
              </div>

              {/* Emergency Coolant Purge Button */}
              <div className="coolant-trigger-wrapper">
                <button
                  className={`btn coolant-btn font-mono ${coolantActive ? 'active' : ''}`}
                  onClick={handleCoolantPurge}
                  disabled={coolantActive}
                  aria-label="Emergency Coolant Purge"
                >
                  <RefreshCw size={15} className={coolantActive ? 'animate-spin' : ''} />
                  <span>{coolantActive ? 'COOLANT INJECTION ENGAGED...' : 'EMERGENCY COOLANT PURGE'}</span>
                </button>
              </div>
            </div>

            {/* Right: Realtime Output Metrics Cards */}
            <div className="output-metrics-panel">
              <h3 className="panel-heading font-display">TELEMETRY DIAGNOSTICS</h3>

              <div className="metrics-card-grid font-mono">
                {/* Metric 1: Thermal Output */}
                <div className="sim-metric-card">
                  <div className="sim-metric-top">
                    <Thermometer size={16} style={{ color: telemetry.thermalColor }} />
                    <span className="sim-metric-label">CORE TEMPERATURE</span>
                  </div>
                  <div className="sim-metric-val" style={{ color: telemetry.thermalColor }}>
                    {telemetry.thermal} °C
                  </div>
                  <div className="sim-metric-status" style={{ color: telemetry.thermalColor }}>
                    ● {telemetry.thermalStatus}
                  </div>
                </div>

                {/* Metric 2: Efficiency Score */}
                <div className="sim-metric-card">
                  <div className="sim-metric-top">
                    <Gauge size={16} className="text-active" />
                    <span className="sim-metric-label">BIOMECH EFFICIENCY</span>
                  </div>
                  <div className="sim-metric-val text-active">
                    {telemetry.efficiency}%
                  </div>
                  <div className="sim-metric-status text-green">
                    OPTIMAL HARMONIC
                  </div>
                </div>

                {/* Metric 3: Power Consumption */}
                <div className="sim-metric-card">
                  <div className="sim-metric-top">
                    <Zap size={16} className="text-active" />
                    <span className="sim-metric-label">DYNAMIC POWER DRAW</span>
                  </div>
                  <div className="sim-metric-val">
                    {telemetry.power} W
                  </div>
                  <div className="sim-metric-status text-muted">
                    GALVANIC BALANCED
                  </div>
                </div>

                {/* Metric 4: Synaptic Latency */}
                <div className="sim-metric-card">
                  <div className="sim-metric-top">
                    <Activity size={16} className="text-active" />
                    <span className="sim-metric-label">ROUND-TRIP LATENCY</span>
                  </div>
                  <div className="sim-metric-val text-active">
                    {telemetry.latency} ms
                  </div>
                  <div className="sim-metric-status text-green">
                    SYNCHRONIZED
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .section-telemetry {
          padding: 6rem 0;
          position: relative;
          z-index: 10;
        }

        .telemetry-cockpit {
          padding: 2rem;
          border-radius: var(--radius-lg);
          background: var(--bg-glass-elevated);
        }

        .cockpit-top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 1rem;
          padding-bottom: 1.25rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          margin-bottom: 1.5rem;
        }

        .top-bar-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.78rem;
          color: var(--text-secondary);
        }

        .preset-btn-group {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .preset-btn {
          background: rgba(14, 20, 32, 0.7);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: var(--text-secondary);
          padding: 0.35rem 0.75rem;
          border-radius: var(--radius-sm);
          font-size: 0.7rem;
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .preset-btn:hover {
          border-color: var(--active-accent);
          color: #ffffff;
        }

        .preset-btn.active {
          border-color: var(--active-accent);
          background: rgba(var(--active-accent-rgb), 0.15);
          color: var(--active-accent);
          box-shadow: 0 0 10px rgba(var(--active-accent-rgb), 0.25);
        }

        /* Waveform Box */
        .waveform-display-box {
          background: #030508;
          border: 1px solid var(--border-cyan);
          border-radius: var(--radius-md);
          padding: 1.25rem;
          margin-bottom: 2rem;
        }

        .waveform-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.72rem;
          color: var(--text-muted);
          margin-bottom: 0.75rem;
        }

        .waveform-svg-wrapper {
          width: 100%;
          height: 140px;
          overflow: hidden;
          background: rgba(0, 0, 0, 0.5);
          border-radius: 4px;
        }

        .waveform-svg {
          width: 100%;
          height: 100%;
        }

        .waveform-footer {
          display: flex;
          justify-content: space-between;
          font-size: 0.68rem;
          color: var(--text-dim);
          margin-top: 0.75rem;
        }

        /* Controls Grid */
        .simulator-controls-grid {
          display: grid;
          grid-template-columns: 1.15fr 1fr;
          gap: 2.5rem;
        }

        .panel-heading {
          font-size: 1.1rem;
          margin-bottom: 1.25rem;
          letter-spacing: 0.05em;
        }

        .slider-group {
          margin-bottom: 1.6rem;
        }

        .slider-header {
          display: flex;
          justify-content: space-between;
          font-size: 0.8rem;
          margin-bottom: 0.6rem;
        }

        .slider-title {
          color: var(--text-secondary);
        }

        .slider-value {
          font-weight: 700;
        }

        .cyber-slider {
          -webkit-appearance: none;
          appearance: none;
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.12);
          border-radius: 3px;
          outline: none;
          cursor: pointer;
        }

        .cyber-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 18px;
          height: 18px;
          border-radius: 50%;
          background: var(--active-accent);
          cursor: pointer;
          box-shadow: 0 0 12px var(--active-accent);
          border: 2px solid #ffffff;
        }

        .slider-range-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.65rem;
          color: var(--text-dim);
          margin-top: 0.4rem;
        }

        .coolant-trigger-wrapper {
          margin-top: 2rem;
        }

        .coolant-btn {
          width: 100%;
          background: rgba(0, 240, 255, 0.08);
          border: 1px solid var(--active-accent);
          color: var(--active-accent);
          padding: 0.85rem;
          font-size: 0.78rem;
          letter-spacing: 0.06em;
        }

        .coolant-btn:hover {
          background: var(--active-accent);
          color: #06080d;
          box-shadow: 0 0 20px var(--active-accent);
        }

        .coolant-btn.active {
          background: rgba(0, 255, 136, 0.2);
          border-color: var(--accent-green);
          color: var(--accent-green);
        }

        /* Metrics Output */
        .metrics-card-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1rem;
        }

        .sim-metric-card {
          background: rgba(0, 0, 0, 0.35);
          border: 1px solid rgba(255, 255, 255, 0.07);
          border-radius: var(--radius-sm);
          padding: 1.1rem;
          display: flex;
          flex-direction: column;
          gap: 0.35rem;
        }

        .sim-metric-top {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .sim-metric-label {
          font-size: 0.65rem;
          color: var(--text-dim);
        }

        .sim-metric-val {
          font-size: 1.4rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .sim-metric-status {
          font-size: 0.65rem;
          letter-spacing: 0.05em;
        }

        @media (max-width: 992px) {
          .simulator-controls-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .metrics-card-grid {
            grid-template-columns: 1fr;
          }
          .cockpit-top-bar {
            flex-direction: column;
            align-items: flex-start;
          }
        }
      `}</style>
    </section>
  );
}
