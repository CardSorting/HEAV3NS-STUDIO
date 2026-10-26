'use client';

/**
 * [LAYER: UI] GovernanceShortcutsModal:
 * Keyboard Shortcuts Guide for the Governance & Foundational Model surface.
 */

import React, { useEffect } from 'react';
import { sound } from '../../core/audio';

interface GovernanceShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GOV_SHORTCUTS = [
  {
    title: 'Section & Tab Jumps',
    items: [
      { key: '1', label: 'Four-Part Architecture Explorer' },
      { key: '2', label: 'Full Commission 001 Text' },
      { key: '3', label: 'Evidence & Decision Discipline Matrix' },
      { key: '4', label: 'Audited Existing Systems' },
      { key: '5', label: 'Minimal Governance Arrangements' },
    ],
  },
  {
    title: 'Spotlight & Visual Graphics',
    items: [
      { key: '⌘K / /', label: 'Spotlight Command Palette' },
      { key: 'G', label: 'Inspect 4K Master Infographics Lightbox' },
      { key: 'E', label: 'Jump to Founder Egg Profile' },
      { key: 'M', label: 'Jump to Executive Chair MAJO Profile' },
      { key: 'B', label: 'Jump to Board Directory' },
    ],
  },
  {
    title: 'Citations & Verification',
    items: [
      { key: 'C', label: 'Open Citation Generator (BibTeX / APA / Bluebook)' },
      { key: 'P', label: 'Copy Cryptographic Provenance Hash' },
      { key: '⌘P', label: 'Print or Save Official Institutional Monograph' },
      { key: '?', label: 'Open Keyboard Shortcuts Guide' },
      { key: 'Esc', label: 'Close Active Modal / Reset Focus' },
    ],
  },
];

export function GovernanceShortcutsModal({
  isOpen,
  onClose,
}: GovernanceShortcutsModalProps) {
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
      className="board-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gov-shortcuts-title"
      onClick={onClose}
    >
      <div className="board-modal-card" onClick={(e) => e.stopPropagation()}>
        <header className="board-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#d4af37', fontSize: '14px' }}>⌨</span>
            <span className="board-serial-badge">ERGONOMICS // KEYBOARD HOTKEYS</span>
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
          <div style={{ marginBottom: '20px' }}>
            <h3
              id="gov-shortcuts-title"
              style={{
                fontFamily: 'var(--display)',
                fontSize: '20px',
                color: 'var(--bone)',
                margin: '0 0 6px',
              }}
            >
              Governance Keyboard Navigation
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--silver)', margin: 0 }}>
              World-class keyboard navigation for rapid exploration and archival inspection.
            </p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {GOV_SHORTCUTS.map((group) => (
              <div key={group.title}>
                <h4
                  style={{
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    color: '#d4af37',
                    letterSpacing: '0.1em',
                    margin: '0 0 10px',
                    textTransform: 'uppercase',
                  }}
                >
                  {group.title}
                </h4>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {group.items.map((item) => (
                    <div
                      key={item.key}
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '6px 10px',
                        background: 'rgba(244, 243, 236, 0.03)',
                        borderRadius: '4px',
                        fontSize: '12.5px',
                        color: 'var(--bone)',
                      }}
                    >
                      <span>{item.label}</span>
                      <kbd
                        style={{
                          background: '#070807',
                          border: '1px solid rgba(212, 175, 55, 0.4)',
                          borderRadius: '3px',
                          padding: '2px 8px',
                          fontSize: '11px',
                          fontFamily: 'var(--mono)',
                          color: '#d4af37',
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

          <div style={{ marginTop: '24px', textAlign: 'right' }}>
            <button
              type="button"
              className="member-card__primary-btn"
              onClick={onClose}
              style={{ padding: '8px 20px' }}
            >
              GOT IT
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
