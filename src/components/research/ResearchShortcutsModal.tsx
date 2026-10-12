'use client';

/** [LAYER: UI] ResearchShortcutsModal: Accessible keyboard shortcuts cheat sheet */

import React from 'react';
import { sound } from '../../core/audio';

interface ResearchShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResearchShortcutsModal({ isOpen, onClose }: ResearchShortcutsModalProps) {
  if (!isOpen) return null;

  const shortcuts = [
    { key: '⌘K / /', label: 'Command Palette', desc: 'Instant search across sections & quick actions' },
    { key: 'J / ↓', label: 'Next Section', desc: 'Scroll smoothly to the next paper section' },
    { key: 'K / ↑', label: 'Previous Section', desc: 'Scroll back to the preceding paper section' },
    { key: 'F / Z', label: 'Zen Focus Mode', desc: 'Toggle distraction-free full-width reading view' },
    { key: 'T', label: 'Reader Ergonomics', desc: 'Adjust text scale, typography, and paper contrast' },
    { key: 'C', label: 'Generate Citation', desc: 'Open BibTeX, APA, IEEE, and Chicago citation modal' },
    { key: 'D', label: 'Download DOCX', desc: 'Download original Working Paper 1.0 .docx file' },
    { key: 'P', label: 'Print / Export PDF', desc: 'Trigger clean browser print view formatted for academic PDF' },
    { key: 'M', label: 'Copy Markdown', desc: 'Copy formatted markdown of the full paper' },
    { key: '?', label: 'Keyboard Shortcuts', desc: 'Show this interactive help modal' },
    { key: 'ESC', label: 'Dismiss / Close', desc: 'Close any active overlay or modal' },
  ];

  return (
    <div
      className="research-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="shortcuts-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sound.playClick(900, 0.02);
          onClose();
        }
      }}
    >
      <div className="research-modal" style={{ maxWidth: 540 }}>
        <div className="research-modal-header">
          <h3 id="shortcuts-modal-title" className="research-modal-title">
            Keyboard Shortcuts // Navigation Ergonomics
          </h3>
          <button
            type="button"
            className="research-modal-close-btn"
            onClick={() => {
              sound.playClick(900, 0.02);
              onClose();
            }}
            aria-label="Close shortcuts modal"
          >
            ✕
          </button>
        </div>

        <div className="research-modal-body" style={{ maxHeight: 420, overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {shortcuts.map((sc, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '8px 12px',
                  background: 'rgba(255, 255, 255, 0.02)',
                  border: '1px solid var(--line-subtle)',
                  borderRadius: 4,
                }}
              >
                <div>
                  <div style={{ font: '600 13px var(--sans)', color: 'var(--bone)' }}>{sc.label}</div>
                  <div style={{ font: '400 11px var(--mono)', color: 'var(--ash)' }}>{sc.desc}</div>
                </div>
                <kbd
                  style={{
                    font: '700 11px var(--mono)',
                    color: 'var(--acid)',
                    background: 'rgba(0, 0, 0, 0.5)',
                    border: '1px solid var(--line-mid)',
                    padding: '3px 8px',
                    borderRadius: 4,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {sc.key}
                </kbd>
              </div>
            ))}
          </div>
        </div>

        <div className="citation-modal-footer">
          <button
            type="button"
            className="research-action-btn research-action-btn--primary"
            onClick={() => {
              sound.playClick(1000, 0.02);
              onClose();
            }}
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
