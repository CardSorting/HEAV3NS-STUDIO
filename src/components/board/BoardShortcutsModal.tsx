'use client';

/**
 * [LAYER: UI] BoardShortcutsModal: Linear & Apple HIG Keyboard Shortcuts Guide (?)
 * Displays keyboard ergonomics for fast, world-class directory navigation.
 */

import React, { useEffect } from 'react';
import { sound } from '../../core/audio';

interface BoardShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUT_GROUPS = [
  {
    title: 'Directory Navigation & View',
    items: [
      { key: '⌘K / /', label: 'Open Spotlight Command Palette' },
      { key: '1', label: 'Switch to Executive Card Grid View' },
      { key: '2', label: 'Switch to Ledger Table View' },
      { key: 'J / ↓', label: 'Scroll to Next Section / Member' },
      { key: 'K / ↑', label: 'Scroll to Previous Section / Member' },
    ],
  },
  {
    title: 'Motif & Art Lightbox Inspectors',
    items: [
      { key: 'D', label: 'Inspect Full Character Dossier Artwork (Sheet)' },
      { key: 'B', label: 'Inspect Celestial Banner & Standard Artwork' },
      { key: 'M', label: 'Toggle Institutional Heraldry & Motifs Drawer' },
    ],
  },
  {
    title: 'Governance & Citations',
    items: [
      { key: 'P', label: 'Inspect Commission Record & SHA-256 Provenance' },
      { key: 'C', label: 'Open Institutional Citation Generator' },
      { key: '?', label: 'Open This Keyboard Shortcuts Guide' },
      { key: 'Esc', label: 'Close Active Modal / Reset Search' },
    ],
  },
];

export function BoardShortcutsModal({ isOpen, onClose }: BoardShortcutsModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sound.playClick(900, 0.02);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="board-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="board-shortcuts-title"
    >
      <div
        className="board-modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '620px' }}
      >
        <header className="board-modal-header">
          <div className="board-modal-header__tag">
            <span>KEYBOARD ERGONOMICS // SOVEREIGN SHORTCUTS</span>
            <span className="board-serial-badge">HIG / LINEAR STANDARD</span>
          </div>
          <button
            type="button"
            className="board-modal-close-btn"
            onClick={onClose}
            aria-label="Close shortcuts modal"
          >
            ✕
          </button>
        </header>

        <div className="board-modal-body">
          <div style={{ marginBottom: '18px' }}>
            <h3
              id="board-shortcuts-title"
              style={{
                fontFamily: 'var(--display)',
                fontSize: '20px',
                color: 'var(--bone)',
                margin: '0 0 4px',
              }}
            >
              Keyboard Shortcuts Guide
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--silver)', margin: 0 }}>
              Navigate the Board of Directors with instant tactile keystrokes.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {SHORTCUT_GROUPS.map((grp) => (
              <div key={grp.title}>
                <h4
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    letterSpacing: '0.08em',
                    color: '#d4af37',
                    textTransform: 'uppercase',
                    margin: '0 0 10px',
                    paddingBottom: '4px',
                    borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
                  }}
                >
                  {grp.title}
                </h4>

                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {grp.items.map((item) => (
                    <div
                      key={item.key}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '6px 8px',
                        background: 'rgba(255, 255, 255, 0.02)',
                        borderRadius: '4px',
                      }}
                    >
                      <span style={{ fontSize: '13px', color: 'var(--bone)' }}>{item.label}</span>
                      <kbd
                        style={{
                          background: 'rgba(244, 243, 236, 0.1)',
                          color: '#f3e5ab',
                          fontFamily: 'var(--mono)',
                          fontSize: '11px',
                          padding: '3px 7px',
                          borderRadius: '4px',
                          border: '1px solid rgba(212, 175, 55, 0.35)',
                          boxShadow: '0 2px 0 rgba(0, 0, 0, 0.35)',
                        }}
                      >
                        {item.key}
                      </kbd>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <footer style={{ marginTop: '20px', paddingTop: '14px', borderTop: '1px solid rgba(255, 255, 255, 0.08)', textAlign: 'right' }}>
            <button
              type="button"
              className="member-card__primary-btn"
              onClick={onClose}
              style={{ fontSize: '11px', padding: '6px 16px' }}
            >
              DISMISS (ESC)
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
