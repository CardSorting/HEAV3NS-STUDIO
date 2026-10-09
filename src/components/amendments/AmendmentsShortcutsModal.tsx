'use client';

import React, { useEffect } from 'react';

interface AmendmentsShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AmendmentsShortcutsModal({
  isOpen,
  onClose,
}: AmendmentsShortcutsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="amendments-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Institutional Amendments Keyboard Shortcuts Guide"
    >
      <div className="amendments-modal-card amendments-modal-card--shortcuts" onClick={(e) => e.stopPropagation()}>
        <div className="amendments-modal-header">
          <div className="amendments-modal-title-group">
            <span className="amendments-modal-icon">⌨️</span>
            <div>
              <h2 className="amendments-modal-title">DOCTRINE ERGONOMICS & KEYBOARD SHORTCUTS</h2>
              <p className="amendments-modal-subtitle">
                Familiar industry-standard hotkeys for rapid navigation, filtering, and governance
              </p>
            </div>
          </div>
          <button
            type="button"
            className="amendments-modal-close"
            onClick={onClose}
            aria-label="Close shortcuts guide"
          >
            ✕
          </button>
        </div>

        <div className="shortcuts-grid">
          {/* Section: Global & Search */}
          <div className="shortcut-category">
            <h3 className="shortcut-cat-title">GLOBAL DISCOVERY & SPOTLIGHT</h3>
            <div className="shortcut-row">
              <span className="shortcut-desc">Open Spotlight Command Menu</span>
              <div className="shortcut-keys">
                <kbd>⌘</kbd> <kbd>K</kbd> / <kbd>/</kbd>
              </div>
            </div>
            <div className="shortcut-row">
              <span className="shortcut-desc">Dismiss modals or clear filter</span>
              <div className="shortcut-keys">
                <kbd>Esc</kbd>
              </div>
            </div>
            <div className="shortcut-row">
              <span className="shortcut-desc">Open this keyboard guide</span>
              <div className="shortcut-keys">
                <kbd>?</kbd>
              </div>
            </div>
          </div>

          {/* Section: Codex Lenses */}
          <div className="shortcut-category">
            <h3 className="shortcut-cat-title">CODEX LENSES & JUMPS</h3>
            <div className="shortcut-row">
              <span className="shortcut-desc">Continuous View (All 17 Articles)</span>
              <div className="shortcut-keys">
                <kbd>0</kbd>
              </div>
            </div>
            <div className="shortcut-row">
              <span className="shortcut-desc">Filter Codex I: Concentrated Gravity</span>
              <div className="shortcut-keys">
                <kbd>1</kbd>
              </div>
            </div>
            <div className="shortcut-row">
              <span className="shortcut-desc">Filter Codex II: Manifested Agency</span>
              <div className="shortcut-keys">
                <kbd>2</kbd>
              </div>
            </div>
            <div className="shortcut-row">
              <span className="shortcut-desc">Filter Codex III: Institutional Identity</span>
              <div className="shortcut-keys">
                <kbd>3</kbd>
              </div>
            </div>
          </div>

          {/* Section: Reading Controls */}
          <div className="shortcut-category">
            <h3 className="shortcut-cat-title">READING ERGONOMICS & TOOLS</h3>
            <div className="shortcut-row">
              <span className="shortcut-desc">Toggle Distraction-Free Focus Mode</span>
              <div className="shortcut-keys">
                <kbd>F</kbd>
              </div>
            </div>
            <div className="shortcut-row">
              <span className="shortcut-desc">Open Legal Citation Generator</span>
              <div className="shortcut-keys">
                <kbd>C</kbd>
              </div>
            </div>
            <div className="shortcut-row">
              <span className="shortcut-desc">Cycle typography reading density</span>
              <div className="shortcut-keys">
                <kbd>T</kbd>
              </div>
            </div>
            <div className="shortcut-row">
              <span className="shortcut-desc">Toggle audio feedback synthesizer</span>
              <div className="shortcut-keys">
                <kbd>M</kbd>
              </div>
            </div>
          </div>
        </div>

        <div className="amendments-modal-footer">
          <span className="citation-telemetry">
            PRO-TIP: Press <kbd>/</kbd> anywhere outside inputs to search
          </span>
          <button
            type="button"
            className="amendments-modal-cancel-btn"
            onClick={onClose}
          >
            Got it [Esc]
          </button>
        </div>
      </div>
    </div>
  );
}
