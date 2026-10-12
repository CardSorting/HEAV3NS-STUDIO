'use client';

/** [LAYER: UI] ResearchCommandPalette:
 * Spotlight Command Menu (⌘K / /) for Research Papers.
 * Mirrors Linear, GitHub, and Raycast with categorized groups and shortcut badges.
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import type { ResearchPaper } from '../../domain/research-papers';
import { sound } from '../../core/audio';

export interface ResearchCommandAction {
  id: string;
  category: 'Paper Sections' | 'Reading Ergonomics' | 'Exports & Downloads' | 'Lab Navigation';
  label: string;
  description: string;
  icon: string;
  shortcut?: string;
  action: () => void;
}

interface ResearchCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  paper: ResearchPaper;
  onScrollTo: (id: string) => void;
  onOpenCitation: () => void;
  onToggleZenMode: () => void;
  isZenMode: boolean;
  onToggleSettings: () => void;
  onPrintPdf: () => void;
  onSelectView: (view: 'editorial' | 'reader' | 'simulator' | 'library') => void;
  onDownloadDocx: () => void;
  onOpenShortcuts: () => void;
  onSelectPaper?: (paperId: string) => void;
}

export function ResearchCommandPalette({
  isOpen,
  onClose,
  paper,
  onScrollTo,
  onOpenCitation,
  onToggleZenMode,
  isZenMode,
  onToggleSettings,
  onPrintPdf,
  onSelectView,
  onDownloadDocx,
  onOpenShortcuts,
  onSelectPaper,
}: ResearchCommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: ResearchCommandAction[] = useMemo(() => {
    const list: ResearchCommandAction[] = [
      // Exports & Downloads
      {
        id: 'download-docx',
        category: 'Exports & Downloads',
        label:
          paper.id === 'wp-002'
            ? 'Download Curatorial Paper (PDF)'
            : 'Download Paper (DOCX)',
        description:
          paper.id === 'wp-002'
            ? '01-environment-as-executable-artifact.pdf (134.5 KB)'
            : 'HEAV3NS_Intent_Driven_Development_Thesis.docx (41.7 KB original)',
        icon: '📥',
        shortcut: 'D',
        action: () => {
          onClose();
          onDownloadDocx();
        },
      },
      {
        id: 'open-citation',
        category: 'Exports & Downloads',
        label: 'Generate Academic Citation',
        description: 'Export BibTeX, APA 7th, IEEE, Chicago, Harvard, Markdown',
        icon: '📋',
        shortcut: 'C',
        action: () => {
          onClose();
          onOpenCitation();
        },
      },
      {
        id: 'print-pdf',
        category: 'Exports & Downloads',
        label: 'Print / Save Clean Academic PDF',
        description: 'Formats document for academic journal distribution & printer export',
        icon: '🖨',
        shortcut: 'P',
        action: () => {
          onClose();
          onPrintPdf();
        },
      },

      // Reading Ergonomics
      {
        id: 'toggle-settings',
        category: 'Reading Ergonomics',
        label: 'Reading Ergonomics (Typography & Paper Tone)',
        description: 'Adjust font scale (A-/A+), Sans/Serif/Mono, and paper contrast tone',
        icon: 'Aa',
        shortcut: 'T',
        action: () => {
          onClose();
          onToggleSettings();
        },
      },
      {
        id: 'toggle-zen',
        category: 'Reading Ergonomics',
        label: isZenMode ? 'Exit Zen Focus Mode' : 'Enter Zen Focus Mode',
        description: 'Concentrated full-width distraction-free typography reading',
        icon: '👁',
        shortcut: 'F / Z',
        action: () => {
          onClose();
          onToggleZenMode();
        },
      },
      {
        id: 'open-shortcuts',
        category: 'Reading Ergonomics',
        label: 'Keyboard Shortcuts Cheat Sheet',
        description: 'View full list of keyboard controls (J/K, F, C, D, P, T)',
        icon: '⌨',
        shortcut: '?',
        action: () => {
          onClose();
          onOpenShortcuts();
        },
      },

      // Lab Navigation & Views
      {
        id: 'view-editorial',
        category: 'Lab Navigation',
        label: 'View: Research Editorial Homepage',
        description: 'Lead cover stories, BROCWIN spotlight, research pillars & dispatches',
        icon: '✦',
        shortcut: '1',
        action: () => {
          onClose();
          onSelectView('editorial');
        },
      },
      {
        id: 'select-wp-001',
        category: 'Lab Navigation',
        label: 'Select Paper: WP-001 (Intent-Driven Development)',
        description: 'Read ratified monograph on computational fabrication & contracts',
        icon: '📄',
        action: () => {
          onClose();
          if (onSelectPaper) onSelectPaper('wp-001');
          onSelectView('reader');
        },
      },
      {
        id: 'select-wp-002',
        category: 'Lab Navigation',
        label: 'Select Paper: WP-002 (BROCWIN: Environment as Artifact)',
        description: 'Read ratified monograph on synthetic compatibility runtime & 440s boot telemetry',
        icon: '📄',
        action: () => {
          onClose();
          if (onSelectPaper) onSelectPaper('wp-002');
          onSelectView('reader');
        },
      },
      {
        id: 'view-reader',
        category: 'Lab Navigation',
        label: `View: Monograph Deep Reader (${paper.serial})`,
        description: `Complete text and interactive structure of ${paper.serial}`,
        icon: '📖',
        shortcut: '2',
        action: () => {
          onClose();
          onSelectView('reader');
        },
      },
      {
        id: 'view-simulator',
        category: 'Lab Navigation',
        label: 'View: Fabrication Cycle Simulator',
        description: 'Interactive laboratory walking through the worked thesis example',
        icon: '⚙',
        shortcut: '3',
        action: () => {
          onClose();
          onSelectView('simulator');
        },
      },
      {
        id: 'view-library',
        category: 'Lab Navigation',
        label: 'View: Working Papers Library & Archive',
        description: 'Complete research dispatches catalog and series register',
        icon: '📚',
        shortcut: '4',
        action: () => {
          onClose();
          onSelectView('library');
        },
      },
      {
        id: 'nav-code',
        category: 'Lab Navigation',
        label: 'Open HEAV3NS-CODE Studio',
        description: 'Flagship IDE and computational instrument analyzed in this paper',
        icon: '⌘',
        action: () => {
          onClose();
          window.location.href = '/code';
        },
      },
      {
        id: 'nav-majo',
        category: 'Lab Navigation',
        label: 'Consult MAJO AI Synthetic Resident',
        description: 'Query MAJO about Intent-Driven Development and Whitecoat research',
        icon: '✦',
        action: () => {
          onClose();
          window.location.href = '/majo';
        },
      },

      // Paper Sections
      {
        id: 'sec-abstract',
        category: 'Paper Sections',
        label: 'Abstract',
        description: 'Summary of intent-driven development and pressure molding analogy',
        icon: '§',
        action: () => {
          onClose();
          onSelectView('reader');
          onScrollTo('abstract');
        },
      },
    ];

    paper.sections.forEach((sec) => {
      list.push({
        id: `sec-${sec.id}`,
        category: 'Paper Sections',
        label: `${sec.number ? sec.number + '. ' : ''}${sec.title}`,
        description: sec.paragraphs[0] ? sec.paragraphs[0].slice(0, 80) + '...' : '',
        icon: '§',
        action: () => {
          onClose();
          onSelectView('reader');
          onScrollTo(sec.id);
        },
      });
    });

    list.push({
      id: 'sec-attribution',
      category: 'Paper Sections',
      label: 'Status and Attribution Notice',
      description: 'Founding Custodian stated thesis and archival disclaimer',
      icon: '※',
      action: () => {
        onClose();
        onSelectView('reader');
        onScrollTo('attribution');
      },
    });

    return list;
  }, [
    paper,
    isZenMode,
    onScrollTo,
    onOpenCitation,
    onToggleZenMode,
    onToggleSettings,
    onPrintPdf,
    onSelectView,
    onDownloadDocx,
    onOpenShortcuts,
    onClose,
  ]);

  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [filteredCommands]);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        sound.playClick(1000, 0.01);
        setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredCommands.length));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        sound.playClick(1000, 0.01);
        setSelectedIndex(
          (prev) => (prev - 1 + filteredCommands.length) % Math.max(1, filteredCommands.length)
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          sound.playClick(1200, 0.02);
          filteredCommands[selectedIndex].action();
        }
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="research-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Research Command Palette"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="research-modal" style={{ maxWidth: 640 }}>
        <div style={{ padding: '16px 20px', borderBottom: '1px solid var(--line-mid)' }}>
          <input
            ref={inputRef}
            type="text"
            className="rail-search-input"
            style={{ fontSize: 14, padding: '10px 14px' }}
            placeholder="Search sections, actions, typography settings, or tools..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div style={{ maxHeight: 380, overflowY: 'auto', padding: '10px' }}>
          {filteredCommands.length === 0 ? (
            <div
              style={{
                padding: 24,
                textAlign: 'center',
                color: 'var(--ash)',
                font: '12px var(--mono)',
              }}
            >
              NO MATCHING COMMANDS FOUND
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSel = idx === selectedIndex;
              return (
                <div
                  key={cmd.id}
                  onClick={() => {
                    sound.playClick(1100, 0.02);
                    cmd.action();
                  }}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: 4,
                    cursor: 'pointer',
                    background: isSel ? 'rgba(203, 255, 24, 0.08)' : 'transparent',
                    borderLeft: isSel ? '2px solid var(--acid)' : '2px solid transparent',
                    color: isSel ? 'var(--bone)' : 'var(--silver)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span style={{ fontSize: 14, opacity: 0.8 }}>{cmd.icon}</span>
                    <div>
                      <div
                        style={{
                          font: '600 13px var(--sans)',
                          color: isSel ? 'var(--bone)' : 'var(--bone-warm)',
                        }}
                      >
                        {cmd.label}
                      </div>
                      <div style={{ font: '400 11px var(--mono)', color: 'var(--ash)' }}>
                        {cmd.description}
                      </div>
                    </div>
                  </div>
                  {cmd.shortcut && (
                    <span
                      style={{
                        font: '600 10px var(--mono)',
                        padding: '2px 6px',
                        background: 'rgba(0,0,0,0.4)',
                        border: '1px solid var(--line-subtle)',
                        borderRadius: 3,
                        color: 'var(--acid)',
                      }}
                    >
                      {cmd.shortcut}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>

        <div
          style={{
            padding: '10px 16px',
            borderTop: '1px solid var(--line-subtle)',
            background: 'rgba(0,0,0,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            font: '500 10px var(--mono)',
            color: 'var(--ash)',
          }}
        >
          <span>Use ↑↓ to navigate, Enter to select</span>
          <span>ESC to close</span>
        </div>
      </div>
    </div>
  );
}
