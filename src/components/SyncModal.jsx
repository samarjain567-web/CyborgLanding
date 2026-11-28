import React, { useState, useEffect } from 'react';
import { X, CheckCircle, Radio, Shield, Activity, RefreshCw } from 'lucide-react';

export default function SyncModal({ isOpen, onClose }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [syncComplete, setSyncComplete] = useState(false);

  const steps = [
    'POLARIZING BIOMETRIC RETICLE...',
    'PAIRING MEMRISTOR SYNAPSE CLUSTER...',
    'CALIBRATING TERAHERTZ FREQUENCY (140 HZ)...',
    'ESTABLISHING QUANTUM CORTEX TUNNEL...',
    'NEURAL LINK ESTABLISHED // FULL INTEGRATION'
  ];

  useEffect(() => {
    if (!isOpen) {
      setProgress(0);
      setStepIndex(0);
      setSyncComplete(false);
      return;
    }

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setSyncComplete(true);
          return 100;
        }
        const next = prev + 5;
        if (next >= 85) setStepIndex(4);
        else if (next >= 65) setStepIndex(3);
        else if (next >= 40) setStepIndex(2);
        else if (next >= 15) setStepIndex(1);
        return next;
      });
    }, 120);

    return () => clearInterval(interval);
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="modal-backdrop" onClick={onClose} role="dialog" aria-modal="true" aria-label="Biometric Neural Link Boot Modal">
      <div className="modal-card glass-card-elevated hud-corner-brackets" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="modal-header font-mono">
          <div className="modal-header-left">
            <Radio size={15} className="text-active animate-pulse-glow" />
            <span>BIOMETRIC BOOT // MK-VII SYNC PROTOCOL</span>
          </div>
          <button className="modal-close-btn" onClick={onClose} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          <div className="sync-graphic-container">
            <div className="sync-hex-radar">
              <svg viewBox="0 0 100 100" className="modal-radar-svg">
                <circle cx="50" cy="50" r="45" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
                <circle cx="50" cy="50" r="35" fill="none" stroke="var(--border-cyan)" strokeWidth="1" strokeDasharray="4 4" />
                <circle
                  cx="50"
                  cy="50"
                  r="25"
                  fill="none"
                  stroke="var(--active-accent)"
                  strokeWidth="2"
                  strokeDasharray="157"
                  strokeDashoffset={157 - (157 * progress) / 100}
                  className="progress-circle"
                />
                <circle cx="50" cy="50" r="8" fill="var(--active-accent)" className="animate-pulse-glow" />
              </svg>
              <div className="radar-center-text font-mono">
                <span>{progress}%</span>
              </div>
            </div>
          </div>

          <div className="sync-status-details font-mono">
            <span className="current-step-label text-active">
              {syncComplete ? '● LINK ACTIVE' : '● BOOTING SYNC...'}
            </span>
            <h4 className="current-step-text">{steps[stepIndex]}</h4>
          </div>

          {/* Progress Bar */}
          <div className="sync-bar-track">
            <div className="sync-bar-fill" style={{ width: `${progress}%` }}></div>
          </div>

          {/* Telemetry rows */}
          <div className="modal-telemetry-grid font-mono">
            <div className="modal-telem-item">
              <span>LATENCY</span>
              <strong>0.34 ms</strong>
            </div>
            <div className="modal-telem-item">
              <span>CHANNEL</span>
              <strong>ENCRYPTED</strong>
            </div>
            <div className="modal-telem-item">
              <span>BANDWIDTH</span>
              <strong>18.4 TB/s</strong>
            </div>
          </div>

          {/* Action button */}
          <div className="modal-actions">
            {syncComplete ? (
              <button className="btn btn-primary" style={{ width: '100%' }} onClick={onClose}>
                <CheckCircle size={16} />
                <span>CONFIRM TELEMETRY LOCK</span>
              </button>
            ) : (
              <button className="btn btn-ghost" style={{ width: '100%' }} disabled>
                <RefreshCw size={15} className="animate-spin" />
                <span>CALIBRATING SYNAPSE BUS...</span>
              </button>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .modal-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(3, 5, 8, 0.85);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 9999;
          padding: 1.5rem;
        }

        .modal-card {
          width: 100%;
          max-width: 500px;
          border-radius: var(--radius-lg);
          padding: 1.5rem;
          background: var(--bg-glass-elevated);
        }

        .modal-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-bottom: 1rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.08);
          font-size: 0.75rem;
          color: var(--text-secondary);
        }

        .modal-header-left {
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }

        .modal-close-btn {
          background: none;
          border: none;
          color: var(--text-muted);
          cursor: pointer;
          transition: var(--transition-smooth);
        }

        .modal-close-btn:hover {
          color: #ffffff;
        }

        .sync-graphic-container {
          display: flex;
          justify-content: center;
          padding: 1.5rem 0 1rem;
        }

        .sync-hex-radar {
          position: relative;
          width: 110px;
          height: 110px;
        }

        .modal-radar-svg {
          width: 100%;
          height: 100%;
          transform: rotate(-90deg);
        }

        .radar-center-text {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 0.95rem;
          font-weight: 700;
          color: var(--text-primary);
        }

        .sync-status-details {
          text-align: center;
          margin-bottom: 1.25rem;
        }

        .current-step-label {
          font-size: 0.7rem;
          letter-spacing: 0.08em;
          display: block;
          margin-bottom: 0.35rem;
        }

        .current-step-text {
          font-size: 0.88rem;
          color: var(--text-primary);
        }

        .modal-telemetry-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 0.75rem;
          background: rgba(0, 0, 0, 0.35);
          padding: 0.85rem;
          border-radius: var(--radius-sm);
          margin: 1.25rem 0;
          text-align: center;
        }

        .modal-telem-item {
          display: flex;
          flex-direction: column;
          gap: 0.2rem;
          font-size: 0.7rem;
        }

        .modal-telem-item span {
          color: var(--text-dim);
        }

        .modal-telem-item strong {
          color: var(--text-primary);
        }
      `}</style>
    </div>
  );
}
