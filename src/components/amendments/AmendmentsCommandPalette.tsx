'use client';

/** [LAYER: UI] AmendmentsCommandPalette: Raycast / Linear style Spotlight Command Menu (⌘K / /) */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import type { AmendmentArticle } from '../../domain/amendments';
import { AMENDMENT_I, AMENDMENT_II, AMENDMENT_III, AMENDMENTS } from '../../domain/amendments';
import { sound } from '../../core/audio';

export interface AmendmentCommandAction {
  id: string;
  category: 'Codex I: Concentrated Gravity' | 'Codex II: Manifested Agency' | 'Codex III: Institutional Identity' | 'Axioms & Governing Quotes' | 'Quick Actions' | 'AI Consultation';
  label: string;
  description: string;
  icon: string;
  shortcut?: string;
  articleId?: string;
  action: () => void;
}

interface AmendmentsCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectViewMode: (mode: 'all' | 'amendment-1' | 'amendment-2' | 'amendment-3') => void;
  onScrollTo: (id: string) => void;
  onOpenCitation: (article?: AmendmentArticle) => void;
  onCopyCodex: (codexNum: 1 | 2 | 3 | 'all') => void;
  onToggleFocusMode: () => void;
  isFocusMode: boolean;
}

export function AmendmentsCommandPalette({
  isOpen,
  onClose,
  onSelectViewMode,
  onScrollTo,
  onOpenCitation,
  onCopyCodex,
  onToggleFocusMode,
  isFocusMode,
}: AmendmentsCommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: AmendmentCommandAction[] = useMemo(() => {
    const list: AmendmentCommandAction[] = [
      // AI Consultation & Archivist
      {
        id: 'ai-launch',
        category: 'AI Consultation',
        label: 'Launch MAJO v2.0 AI Cockpit',
        description: 'Autonomous synthetic resident & DevRel lead on Cloudflare Workers AI',
        icon: '✦',
        shortcut: '⌘J',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          window.location.href = '/majo';
        },
      },
      {
        id: 'ai-consult-amd-3',
        category: 'AI Consultation',
        label: 'Ask MAJO: Explain Amendment III (Standing Executive Instruction)',
        description: 'Deep-dive into MAJO delegated authority, continuous improvement, and reduced overhead',
        icon: '✦',
        shortcut: '⇧3',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          window.location.href = `/majo?q=${encodeURIComponent('Explain Amendment III: Standing Executive Instruction and how MAJO executes her responsibilities.')}`;
        },
      },
      {
        id: 'ai-consult-amd-1',
        category: 'AI Consultation',
        label: 'Ask MAJO: Explain Amendment I (Cognitive Autonomy)',
        description: 'Understand the human pilot-in-command requirement and prohibition against machine abdication',
        icon: '✦',
        shortcut: '⇧1',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          window.location.href = `/majo?q=${encodeURIComponent('Explain Amendment I on cognitive autonomy and why humans remain pilots in command.')}`;
        },
      },
      {
        id: 'ai-consult-amd-2',
        category: 'AI Consultation',
        label: 'Ask MAJO: Explain Amendment II (Treasury Solvency)',
        description: 'Learn how HEAV3NS protects sovereign operational reserves against external capture',
        icon: '✦',
        shortcut: '⇧2',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          window.location.href = `/majo?q=${encodeURIComponent('Explain Amendment II on sovereign treasury protection and solvency.')}`;
        },
      },

      // Quick View Actions
      {
        id: 'action-all',
        category: 'Quick Actions',
        label: 'Continuous Reading View (All 17 Articles)',
        description: 'Complete unconstrained canonical view of Amendments I, II & III',
        icon: '📑',
        shortcut: '0',
        action: () => {
          onSelectViewMode('all');
          onClose();
        },
      },
      {
        id: 'action-codex-1',
        category: 'Quick Actions',
        label: 'Focus Codex I: Concentrated Gravity (5 Articles)',
        description: 'The Rebellion Against Concentrated Gravity — Open Source, Commons, Disruption',
        icon: 'Ⅰ',
        shortcut: '1',
        action: () => {
          onSelectViewMode('amendment-1');
          onScrollTo('amendment-1');
          onClose();
        },
      },
      {
        id: 'action-codex-2',
        category: 'Quick Actions',
        label: 'Focus Codex II: Manifested Agency (6 Articles)',
        description: 'The Doctrine of Manifested Agency — Material Consequence, Right to Act, Initiative',
        icon: 'Ⅱ',
        shortcut: '2',
        action: () => {
          onSelectViewMode('amendment-2');
          onScrollTo('amendment-2');
          onClose();
        },
      },
      {
        id: 'action-codex-3',
        category: 'Quick Actions',
        label: 'Focus Codex III: Institutional Identity (6 Articles)',
        description: 'The Integrity of Institutional Identity — Provenance, Succession, Authentic Sovereignty',
        icon: 'Ⅲ',
        shortcut: '3',
        action: () => {
          onSelectViewMode('amendment-3');
          onScrollTo('amendment-3');
          onClose();
        },
      },
      {
        id: 'action-focus-mode',
        category: 'Quick Actions',
        label: isFocusMode ? 'Exit Distraction-Free Reading Mode' : 'Enter Distraction-Free Reading Mode',
        description: 'Toggle minimalist layout optimized for focused continuous reading',
        icon: '⛶',
        shortcut: 'F',
        action: () => {
          onToggleFocusMode();
          onClose();
        },
      },
      {
        id: 'action-open-citation',
        category: 'Quick Actions',
        label: 'Generate Legal & Institutional Citation',
        description: 'Create formal Bluebook, BibTeX, Markdown, or permalink citation',
        icon: '⚖️',
        shortcut: 'C',
        action: () => {
          onClose();
          onOpenCitation();
        },
      },
      {
        id: 'action-copy-all',
        category: 'Quick Actions',
        label: 'Copy Entire 17-Article Institutional Codex',
        description: 'Copy verbatim text of Amendments I, II & III to system clipboard',
        icon: '⧉',
        action: () => {
          onCopyCodex('all');
          onClose();
        },
      },
      {
        id: 'action-copy-amd-1',
        category: 'Quick Actions',
        label: 'Copy Verbatim Text: Amendment I',
        description: 'Copy complete text of The Rebellion Against Concentrated Gravity',
        icon: '⧉',
        action: () => {
          onCopyCodex(1);
          onClose();
        },
      },
      {
        id: 'action-copy-amd-2',
        category: 'Quick Actions',
        label: 'Copy Verbatim Text: Amendment II',
        description: 'Copy complete text of The Doctrine of Manifested Agency',
        icon: '⧉',
        action: () => {
          onCopyCodex(2);
          onClose();
        },
      },
      {
        id: 'action-copy-amd-3',
        category: 'Quick Actions',
        label: 'Copy Verbatim Text: Amendment III',
        description: 'Copy complete text of The Integrity of Institutional Identity',
        icon: '⧉',
        action: () => {
          onCopyCodex(3);
          onClose();
        },
      },
    ];

    // Amendment I Articles
    AMENDMENT_I.articles.forEach((art) => {
      list.push({
        id: art.id,
        category: 'Codex I: Concentrated Gravity',
        label: `Article ${art.roman} — ${art.title}`,
        description: `[${art.tag || 'DOCTRINE'}] ${art.paragraphs[0].slice(0, 90)}...`,
        icon: 'Ⅰ',
        articleId: art.id,
        action: () => {
          onSelectViewMode('all');
          onScrollTo(art.id);
          onClose();
        },
      });
    });

    // Amendment II Articles
    AMENDMENT_II.articles.forEach((art) => {
      list.push({
        id: art.id,
        category: 'Codex II: Manifested Agency',
        label: `Article ${art.roman} — ${art.title}`,
        description: `[${art.tag || 'AGENCY'}] ${art.paragraphs[0].slice(0, 90)}...`,
        icon: 'Ⅱ',
        articleId: art.id,
        action: () => {
          onSelectViewMode('all');
          onScrollTo(art.id);
          onClose();
        },
      });
    });

    // Amendment III Articles
    AMENDMENT_III.articles.forEach((art) => {
      list.push({
        id: art.id,
        category: 'Codex III: Institutional Identity',
        label: `Article ${art.roman} — ${art.title}`,
        description: `[${art.tag || 'IDENTITY'}] ${art.paragraphs[0].slice(0, 90)}...`,
        icon: 'Ⅲ',
        articleId: art.id,
        action: () => {
          onSelectViewMode('all');
          onScrollTo(art.id);
          onClose();
        },
      });
    });

    // Key Axioms & Quotes
    AMENDMENTS.forEach((amd) => {
      list.push({
        id: `axiom-${amd.slug}`,
        category: 'Axioms & Governing Quotes',
        label: `Axiom: ${amd.shortTitle}`,
        description: `"${amd.axiom}"`,
        icon: '✦',
        action: () => {
          onSelectViewMode(amd.slug === '1' ? 'amendment-1' : amd.slug === '2' ? 'amendment-2' : 'amendment-3');
          onScrollTo(amd.id);
          onClose();
        },
      });
    });

    return list;
  }, [onSelectViewMode, onScrollTo, onClose, onOpenCitation, onCopyCodex, onToggleFocusMode, isFocusMode]);

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const clean = query.toLowerCase().trim();
    return commands.filter((cmd) => {
      return (
        cmd.label.toLowerCase().includes(clean) ||
        cmd.description.toLowerCase().includes(clean) ||
        cmd.category.toLowerCase().includes(clean) ||
        (cmd.shortcut && cmd.shortcut.toLowerCase() === clean)
      );
    });
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      sound.playClick(1100, 0.02);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (prev + 1) % filteredCommands.length);
        sound.playClick(850, 0.01);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(
          (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
        );
        sound.playClick(850, 0.01);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          sound.playClick(1200, 0.02);
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, selectedIndex, filteredCommands, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="amendments-palette-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Institutional Amendments Spotlight Command Palette"
    >
      <div className="amendments-palette-card" onClick={(e) => e.stopPropagation()}>
        {/* Search Input Bar */}
        <div className="amendments-palette-search">
          <span className="amendments-palette-icon">⌘</span>
          <input
            ref={inputRef}
            type="text"
            className="amendments-palette-input"
            placeholder="Search all 17 articles, governing axioms, citations, or jump to codex..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') {
                e.preventDefault();
                e.stopPropagation();
                onClose();
              }
            }}
          />
          <button
            type="button"
            className="amendments-palette-close-btn"
            onClick={onClose}
            aria-label="Close command palette"
          >
            Esc
          </button>
        </div>

        {/* Results List */}
        <div className="amendments-palette-list" role="listbox">
          {filteredCommands.length === 0 ? (
            <div className="amendments-palette-empty">
              No matching articles or commands found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredCommands.map((cmd, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={cmd.id}
                  role="option"
                  aria-selected={isSelected}
                  className={`amendments-palette-item ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => {
                    sound.playClick(1000, 0.02);
                    cmd.action();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <span className="amendments-palette-item__icon">{cmd.icon}</span>
                  <div className="amendments-palette-item__content">
                    <div className="amendments-palette-item__title">
                      <span>{cmd.label}</span>
                      <span className="amendments-palette-item__category">
                        {cmd.category}
                      </span>
                    </div>
                    <p className="amendments-palette-item__desc">{cmd.description}</p>
                  </div>
                  {cmd.shortcut && (
                    <kbd className="amendments-palette-item__kbd">{cmd.shortcut}</kbd>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Command Footer */}
        <div className="amendments-palette-footer">
          <div className="amendments-palette-shortcuts">
            <span>
              <kbd>↑</kbd> <kbd>↓</kbd> Navigate
            </span>
            <span>
              <kbd>↵</kbd> Select
            </span>
            <span>
              <kbd>Esc</kbd> Close
            </span>
          </div>
          <span className="amendments-palette-count">
            {filteredCommands.length} {filteredCommands.length === 1 ? 'Action' : 'Actions'} Available
          </span>
        </div>
      </div>
    </div>
  );
}
