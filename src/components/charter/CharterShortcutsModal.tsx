'use client';

/** [LAYER: UI] CharterShortcutsModal: Linear/GitHub-style keyboard shortcuts cheatsheet (?) */

import React, { useEffect } from 'react';

interface CharterShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SHORTCUT_GROUPS = [
  {
    title: 'Navigation & Reading',
    items: [
      { key: 'J / ↓', label: 'Scroll to Next Article' },
      { key: 'K / ↑', label: 'Scroll to Previous Article' },
      { key: '1', label: 'Switch to All Articles Lens' },
      { key: '2', label: 'Focus Partnerships Policy (Art. VII)' },
      { key: '3', label: 'Focus Artist Policy (Art. I)' },
      { key: '4', label: 'Focus Conduct & Venue (Art. III)' },
    ],
  },
  {
    title: 'Search & Tools',
    items: [
      { key: '⌘K / /', label: 'Open Spotlight Command Palette' },
      { key: 'C', label: 'Open Legal Citation Generator' },
      { key: 'L', label: 'Copy Permalink for Active Article' },
      { key: 'F', label: 'Toggle Zen Focus Reading Mode' },
      { key: '?', label: 'Open this Keyboard Shortcuts Guide' },
      { key: 'Esc', label: 'Dismiss Active Modal or Clear Search' },
    ],
  },
];

export function CharterShortcutsModal({ isOpen, onClose }: CharterShortcutsModalProps) {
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
      className="charter-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Keyboard Shortcuts"
    >
      <div className="charter-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="charter-modal-header">
          <div className="modal-header-tag">
            <span>KEYBOARD ERGONOMICS // SOVEREIGN SHORTCUTS</span>
            <span className="modal-serial">LINEAR / HIG STANDARD</span>
          </div>
          <button
            type="button"
            className="charter-modal-close-btn"
            onClick={onClose}
            aria-label="Close shortcuts modal"
          >
            ✕
          </button>
        </div>

        <div className="charter-modal-body">
          <div className="shortcuts-grid">
            {SHORTCUT_GROUPS.map((grp) => (
              <div key={grp.title} className="shortcuts-group">
                <h4 className="shortcuts-group-title">{grp.title}</h4>
                <div className="shortcuts-list">
                  {grp.items.map((item) => (
                    <div key={item.key} className="shortcut-row">
                      <span className="shortcut-label">{item.label}</span>
                      <kbd className="shortcut-kbd">{item.key}</kbd>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="charter-modal-footer">
          <span className="modal-footer-hint">
            Press <kbd>?</kbd> anywhere on the page to reopen this guide.
          </span>
          <button
            type="button"
            className="charter-modal-btn charter-modal-btn--primary"
            onClick={onClose}
          >
            Got it (Esc)
          </button>
        </div>
      </div>
    </div>
  );
}
