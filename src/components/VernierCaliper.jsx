import React, { useState, useRef, useEffect, useMemo } from 'react';
import { Sliders, RefreshCw, AlertTriangle, Compass, CheckCircle } from 'lucide-react';

export default function VernierCaliper() {
  // Caliper millimeter measurement value: 0.00 mm to 100.00 mm
  const [measurement, setMeasurement] = useState(48.5);
  const [frequencyPreset, setFrequencyPreset] = useState('NOMINAL');
  const [isDragging, setIsDragging] = useState(false);
  const scaleTrackRef = useRef(null);

  // Drag handler for Vernier Caliper Scale
  const handlePointerMove = (e) => {
    if (!isDragging || !scaleTrackRef.current) return;
    const rect = scaleTrackRef.current.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const offsetX = Math.max(0, Math.min(rect.width, clientX - rect.left));
    const rawVal = (offsetX / rect.width) * 100;
    setMeasurement(+rawVal.toFixed(2));
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handlePointerMove);
      window.addEventListener('mouseup', handlePointerUp);
      window.addEventListener('touchmove', handlePointerMove);
      window.addEventListener('touchend', handlePointerUp);
    }
    return () => {
      window.removeEventListener('mousemove', handlePointerMove);
      window.removeEventListener('mouseup', handlePointerUp);
      window.removeEventListener('touchmove', handlePointerMove);
      window.removeEventListener('touchend', handlePointerUp);
    };
  }, [isDragging]);

  // Telemetry outputs derived from caliper position
  const telemetry = useMemo(() => {
    // Actuator Stroke Displacement (mm)
    const displacement = measurement;
    // Shear Stress (MPa) = baseline 120 + 8.4 * displacement
    const shearStress = +(120 + displacement * 7.8).toFixed(1);
    // Kinetic Torque Output (Nm)
    const torque = +(45 + (displacement / 100) * 310).toFixed(1);
    // Operating Temp (°C)
    const thermal = +(36.2 + (displacement / 100) * 14.8).toFixed(1);
    // Acoustic Decibels (dB)
    const acoustic = +(18.0 + (displacement / 100) * 44.5).toFixed(1);

    return {
      displacement,
      shearStress,
      torque,
      thermal,
      acoustic,
      toleranceStatus: displacement > 85 ? 'WARNING // MAXIMUM EXTENSION' : 'WITHIN DIN 7168 TOLERANCE',
      statusColor: displacement > 85 ? 'var(--accent-orange)' : 'var(--accent-green-tactile)',
    };
  }, [measurement]);

  // Generate dynamic mechanical stress-strain waveform SVG
  const waveformPath = useMemo(() => {
    const width = 640;
    const height = 130;
    const midY = height / 2;
    const points = [];
    const count = 100;

    // Harmonic frequency based on measurement
    const freqFactor = (measurement / 100) * 8 + 2;
    const amplitude = (measurement / 100) * 44 + 8;

    for (let i = 0; i <= count; i++) {
      const x = (i / count) * width;
      const angle = (i / count) * Math.PI * 2 * freqFactor;
      // Mechanical crisp harmonic wave with zero blur
      const y = midY + Math.sin(angle) * amplitude * 0.85 + Math.cos(angle * 2.1) * (amplitude * 0.25);
      points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
    }

    return `M 0,${midY} L ` + points.join(' L ');
  }, [measurement]);

  // Preset quick buttons
  const presets = [
    { name: 'CAL-01: ZERO REFERENCE', val: 0.0 },
    { name: 'CAL-02: 25.00 mm (IDLE)', val: 25.0 },
    { name: 'CAL-03: 50.00 mm (DIN NOMINAL)', val: 50.0 },
    { name: 'CAL-04: 85.00 mm (PEAK STRESS)', val: 85.0 },
  ];

  return (
    <section className="vernier-caliper-section" id="caliper">
      <div className="manual-container">
        {/* Section Header */}
        <div className="caliper-header-block">
          <div className="caliper-meta font-mono">
            <span className="stamp-box stamp-box-accent">SECTION 03</span>
            <span className="serial-stamp">PRECISION CALIPER &amp; STRESS-TEST TELEMETRY</span>
          </div>
          <h2 className="caliper-title font-display">
            TACTILE VERNIER <span className="headline-accent">CALIBRATION</span>
          </h2>
          <p className="caliper-subtitle font-body">
            Direct physical vernier scale for fine-tuning bionic hydraulic extension and actuator pre-load.
            Drag the mechanical caliper jaw horizontally to read metric tolerances and stress-strain curves.
          </p>
        </div>

        {/* The Tactile Precision Caliper Apparatus */}
        <div className="caliper-apparatus-frame">
          {/* Top Apparatus Bar */}
          <div className="apparatus-top-bar font-mono">
            <div className="apparatus-id">
              <Compass size={14} className="accent-icon" />
              <span>VERNIER CALIPER // DIN 862 // 0.05 MM VERNIER CONSTANT</span>
            </div>
            <div className="apparatus-readout">
              <span className="readout-label">MEASURED DISPLACEMENT:</span>
              <strong className="readout-digital">{measurement.toFixed(2)} mm</strong>
            </div>
          </div>

          {/* Interactive Mechanical Scale Body */}
          <div className="scale-body-container">
            {/* The Main Stainless Steel Ruler Scale */}
            <div
              className="vernier-scale-track"
              ref={scaleTrackRef}
              onMouseDown={(e) => {
                setIsDragging(true);
                const rect = scaleTrackRef.current.getBoundingClientRect();
                const offsetX = Math.max(0, Math.min(rect.width, e.clientX - rect.left));
                setMeasurement(+((offsetX / rect.width) * 100).toFixed(2));
              }}
              onTouchStart={(e) => {
                setIsDragging(true);
                const rect = scaleTrackRef.current.getBoundingClientRect();
                const offsetX = Math.max(0, Math.min(rect.width, e.touches[0].clientX - rect.left));
                setMeasurement(+((offsetX / rect.width) * 100).toFixed(2));
              }}
            >
              {/* Millimeter Ticks: 0 to 100 mm */}
              <div className="scale-ticks-layer" aria-hidden="true">
                {Array.from({ length: 51 }).map((_, i) => {
                  const mm = i * 2;
                  const isMajor = mm % 10 === 0;
                  const isMid = mm % 5 === 0 && !isMajor;
                  return (
                    <div
                      key={mm}
                      className={`scale-tick ${isMajor ? 'tick-major' : isMid ? 'tick-mid' : 'tick-minor'}`}
                      style={{ left: `${(mm / 100) * 100}%` }}
                    >
                      {isMajor && <span className="tick-number font-mono">{mm}</span>}
                    </div>
                  );
                })}
              </div>

              {/* Draggable Physical Caliper Sliding Jaw & Hairline Needle */}
              <div
                className="caliper-sliding-jaw"
                style={{ left: `${measurement}%` }}
              >
                {/* Precision Orange Hairline Indicator Needle */}
                <div className="vernier-hairline-needle"></div>
                {/* Physical Knurled Thumbscrew Grip */}
                <div className="jaw-knurled-grip">
                  <div className="grip-ridge"></div>
                  <div className="grip-ridge"></div>
                  <div className="grip-ridge"></div>
                  <div className="grip-ridge"></div>
                </div>
                {/* Vernier sub-scale label plate */}
                <div className="jaw-plate font-mono">
                  <span>0.05 MM</span>
                </div>
              </div>
            </div>
          </div>

          {/* Preset Buttons Bar */}
          <div className="caliper-presets-bar font-mono">
            <span className="preset-label">CALIBRATION PRESETS:</span>
            <div className="preset-btn-list">
              {presets.map((preset) => (
                <button
                  key={preset.name}
                  className={`cal-preset-btn ${measurement === preset.val ? 'active' : ''}`}
                  onClick={() => setMeasurement(preset.val)}
                >
                  {preset.name}
                </button>
              ))}
            </div>
          </div>

          {/* Mechanical Waveform Stress Graph */}
          <div className="stress-waveform-block">
            <div className="waveform-header-row font-mono">
              <div className="wave-title">
                <span className="wave-bullet">■</span>
                <span>DYNAMIC SHEAR STRESS HARMONIC // 100 Hz SAMPLING</span>
              </div>
              <div className="wave-status" style={{ color: telemetry.statusColor }}>
                {telemetry.toleranceStatus}
              </div>
            </div>

            <div className="waveform-canvas-box">
              <svg viewBox="0 0 640 130" className="waveform-sharp-svg" preserveAspectRatio="none">
                {/* Center grid rule */}
                <line x1="0" y1="65" x2="640" y2="65" stroke="var(--hairline-rule)" strokeWidth="1" strokeDasharray="4 4" />
                <line x1="0" y1="30" x2="640" y2="30" stroke="var(--hairline-rule)" strokeWidth="0.5" />
                <line x1="0" y1="100" x2="640" y2="100" stroke="var(--hairline-rule)" strokeWidth="0.5" />
                
                {/* Stress waveform: 1.5px solid sharp stroke, zero blur glow */}
                <path
                  d={waveformPath}
                  fill="none"
                  stroke="var(--hairline-strong)"
                  strokeWidth="1.6"
                  strokeLinecap="square"
                />
              </svg>
            </div>

            <div className="waveform-axis-labels font-mono">
              <span>0.0 MS (REST)</span>
              <span>TIME DOMAIN // 1:1 RATIO</span>
              <span>50.0 MS (CYCLE END)</span>
            </div>
          </div>

          {/* Output Telemetry Grid */}
          <div className="caliper-telemetry-grid font-mono">
            <div className="telemetry-card">
              <span className="telem-key">ACTUATOR EXTENSION</span>
              <strong className="telem-val">{telemetry.displacement} mm</strong>
              <span className="telem-sub">Displacement Axis</span>
            </div>
            <div className="telemetry-card">
              <span className="telem-key">SHEAR STRESS</span>
              <strong className="telem-val">{telemetry.shearStress} MPa</strong>
              <span className="telem-sub">Yield Limit 1,180 MPa</span>
            </div>
            <div className="telemetry-card">
              <span className="telem-key">KINETIC TORQUE</span>
              <strong className="telem-val">{telemetry.torque} Nm</strong>
              <span className="telem-sub">Output at Radial Joint</span>
            </div>
            <div className="telemetry-card">
              <span className="telem-key">OPERATING TEMP</span>
              <strong className="telem-val">{telemetry.thermal} °C</strong>
              <span className="telem-sub">Passive Heat Sink Active</span>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        .vernier-caliper-section {
          padding: 5rem 0;
          border-top: 1px solid var(--hairline-strong);
        }

        .caliper-header-block {
          margin-bottom: 2.5rem;
        }

        .caliper-meta {
          display: flex;
          align-items: center;
          gap: 0.85rem;
          margin-bottom: 0.85rem;
        }

        .caliper-title {
          font-size: 2.8rem;
          margin-bottom: 1rem;
        }

        .caliper-subtitle {
          font-size: 1rem;
          color: var(--ink-secondary);
          max-width: 680px;
          line-height: 1.6;
        }

        /* Caliper Frame */
        .caliper-apparatus-frame {
          border: 1px solid var(--hairline-strong);
          background: var(--canvas-paper);
          box-shadow: var(--shadow-tactile);
        }

        .apparatus-top-bar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          background: var(--surface-panel);
          border-bottom: 1px solid var(--hairline-strong);
          padding: 0.65rem 1rem;
          font-size: 0.72rem;
        }

        .apparatus-id {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-weight: 600;
        }

        .apparatus-readout {
          display: flex;
          align-items: center;
          gap: 0.6rem;
        }

        .readout-label {
          color: var(--ink-muted);
        }

        .readout-digital {
          font-size: 1.1rem;
          color: var(--accent-orange);
          background: var(--canvas-paper);
          border: 1px solid var(--hairline-strong);
          padding: 0.15rem 0.5rem;
        }

        /* Scale Body */
        .scale-body-container {
          padding: 3rem 2rem;
          background: var(--canvas-paper);
          border-bottom: 1px solid var(--hairline-strong);
          position: relative;
        }

        .vernier-scale-track {
          position: relative;
          height: 70px;
          background: var(--surface-panel);
          border: 1px solid var(--hairline-strong);
          cursor: ew-resize;
          user-select: none;
        }

        .scale-ticks-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }

        .scale-tick {
          position: absolute;
          top: 0;
          width: 1px;
          background: var(--hairline-strong);
        }

        .tick-major {
          height: 36px;
          background: var(--hairline-strong);
        }

        .tick-mid {
          height: 24px;
          background: var(--ink-secondary);
        }

        .tick-minor {
          height: 14px;
          background: var(--ink-muted);
        }

        .tick-number {
          position: absolute;
          top: 42px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 0.65rem;
          font-weight: 600;
          color: var(--ink-secondary);
        }

        /* Sliding Jaw */
        .caliper-sliding-jaw {
          position: absolute;
          top: -12px;
          bottom: -12px;
          width: 32px;
          transform: translateX(-50%);
          display: flex;
          flex-direction: column;
          align-items: center;
          pointer-events: none;
          z-index: 10;
        }

        .vernier-hairline-needle {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 50%;
          width: 2px;
          background: var(--accent-orange);
          transform: translateX(-50%);
          box-shadow: 0 0 0 1px #FFFFFF;
        }

        .jaw-knurled-grip {
          width: 24px;
          height: 20px;
          background: var(--hairline-strong);
          border: 1px solid var(--canvas-paper);
          display: flex;
          justify-content: space-around;
          align-items: center;
          padding: 2px 4px;
          position: absolute;
          top: -20px;
        }

        .grip-ridge {
          width: 1px;
          height: 100%;
          background: var(--canvas-paper);
        }

        .jaw-plate {
          position: absolute;
          bottom: -22px;
          background: var(--hairline-strong);
          color: var(--canvas-paper);
          font-size: 0.55rem;
          padding: 0.1rem 0.35rem;
          font-weight: 700;
          white-space: nowrap;
        }

        /* Presets Bar */
        .caliper-presets-bar {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.85rem 1rem;
          background: var(--surface-panel);
          border-bottom: 1px solid var(--hairline-strong);
          font-size: 0.7rem;
        }

        .preset-label {
          color: var(--ink-muted);
          font-weight: 600;
        }

        .preset-btn-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }

        .cal-preset-btn {
          background: var(--canvas-paper);
          border: 1px solid var(--hairline-strong);
          color: var(--ink-primary);
          padding: 0.3rem 0.65rem;
          font-size: 0.68rem;
          font-weight: 600;
          cursor: pointer;
          transition: var(--transition-snap);
        }

        .cal-preset-btn:hover {
          background: var(--surface-elevated);
        }

        .cal-preset-btn.active {
          background: var(--hairline-strong);
          color: var(--canvas-paper);
        }

        /* Waveform */
        .stress-waveform-block {
          padding: 1.25rem;
          background: var(--canvas-paper);
          border-bottom: 1px solid var(--hairline-strong);
        }

        .waveform-header-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.7rem;
          margin-bottom: 0.75rem;
        }

        .wave-title {
          display: flex;
          align-items: center;
          gap: 0.45rem;
          font-weight: 600;
        }

        .wave-bullet {
          color: var(--accent-orange);
          font-size: 0.6rem;
        }

        .waveform-canvas-box {
          border: 1px solid var(--hairline-strong);
          background: var(--surface-panel);
          height: 130px;
        }

        .waveform-sharp-svg {
          width: 100%;
          height: 100%;
        }

        .waveform-axis-labels {
          display: flex;
          justify-content: space-between;
          font-size: 0.65rem;
          color: var(--ink-muted);
          margin-top: 0.45rem;
        }

        /* Output Grid */
        .caliper-telemetry-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
        }

        .telemetry-card {
          padding: 1rem 1.25rem;
          border-right: 1px solid var(--hairline-strong);
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
        }

        .telemetry-card:last-child {
          border-right: none;
        }

        .telem-key {
          font-size: 0.65rem;
          color: var(--ink-muted);
        }

        .telem-val {
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--ink-primary);
        }

        .telem-sub {
          font-size: 0.65rem;
          color: var(--ink-secondary);
        }

        @media (max-width: 900px) {
          .caliper-telemetry-grid {
            grid-template-columns: repeat(2, 1fr);
          }
          .telemetry-card:nth-child(2) {
            border-right: none;
          }
          .telemetry-card:nth-child(1), .telemetry-card:nth-child(2) {
            border-bottom: 1px solid var(--hairline-strong);
          }
        }

        @media (max-width: 640px) {
          .caliper-title {
            font-size: 2rem;
          }
          .caliper-telemetry-grid {
            grid-template-columns: 1fr;
          }
          .telemetry-card {
            border-right: none;
            border-bottom: 1px solid var(--hairline-strong);
          }
        }
      `}</style>
    </section>
  );
}
