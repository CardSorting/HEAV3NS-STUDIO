'use client';

/** [LAYER: UI] CharterCommandPalette: World-class Spotlight Command Menu (⌘K / /) */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import type { CharterArticle, CharterCategory } from '../../domain/charter';
import { CHARTER_ARTICLES, CHARTER_DATA } from '../../domain/charter';
import { sound } from '../../core/audio';

export interface CommandPaletteAction {
  id: string;
  category: 'Partnerships Policy' | 'Artist Policy' | 'Conduct & Venue' | 'Axioms & Quotes' | 'Quick Actions' | 'AI Consultation';
  label: string;
  description: string;
  icon: string;
  shortcut?: string;
  articleId?: string;
  action: () => void;
}

interface CharterCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectCategory: (cat: 'all' | CharterCategory) => void;
  onScrollTo: (id: string) => void;
  onOpenCitation: (article?: CharterArticle) => void;
  onCopyFullCharter: () => void;
  onToggleZenMode: () => void;
  isZenMode: boolean;
}

export function CharterCommandPalette({
  isOpen,
  onClose,
  onSelectCategory,
  onScrollTo,
  onOpenCitation,
  onCopyFullCharter,
  onToggleZenMode,
  isZenMode,
}: CharterCommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandPaletteAction[] = useMemo(() => {
    const list: CommandPaletteAction[] = [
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
        id: 'ai-consult-article-7',
        category: 'AI Consultation',
        label: 'Ask MAJO: Explain Article VII (Sponsors & Independence)',
        description: 'Deep-dive into sponsor boundaries and why funding confers zero curatorial authority',
        icon: '✦',
        shortcut: '⇧7',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          window.location.href = `/majo?q=${encodeURIComponent('Explain Charter Article VII on sponsor boundaries and institutional independence.')}`;
        },
      },
      {
        id: 'ai-consult-artists',
        category: 'AI Consultation',
        label: 'Ask MAJO: Explain Curatorial Sovereignty & Artist Rights',
        description: 'Inquire about expression freedom and computational provenance protections',
        icon: '✦',
        shortcut: '⇧1',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          window.location.href = `/majo?q=${encodeURIComponent('Explain how HEAV3NS protects artist sovereignty and provenance under Charter Article I.')}`;
        },
      },
      {
        id: 'ai-consult-covenant',
        category: 'AI Consultation',
        label: 'Ask MAJO: Explain The Sovereign Covenant (Article X)',
        description: 'Understand the non-negotiable founding covenant and conditions of participation',
        icon: '✦',
        shortcut: '⇧0',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          window.location.href = `/majo?q=${encodeURIComponent('Explain the non-negotiable founding conditions of the HEAV3NS Sovereign Covenant.')}`;
        },
      },

      // Quick Actions
      {
        id: 'action-all',
        category: 'Quick Actions',
        label: 'View All Articles (10 Articles + Covenant)',
        description: 'Complete unconstrained charter and founding conditions',
        icon: '✦',
        shortcut: '1',
        action: () => {
          onSelectCategory('all');
          onClose();
        },
      },
      {
        id: 'action-partnerships',
        category: 'Quick Actions',
        label: 'Focus: Institutional Partnerships & Sponsors',
        description: 'Commercial partner independence, sponsorship rules, and brand protections',
        icon: '🤝',
        shortcut: '2',
        action: () => {
          onSelectCategory('partnerships');
          onScrollTo('article-7-sponsors-patrons-and-commercial-partners');
          onClose();
        },
      },
      {
        id: 'action-artists',
        category: 'Quick Actions',
        label: 'Focus: Artist Policy & Curatorial Sovereignty',
        description: 'Creative freedom, attribution, computational provenance, and selection standards',
        icon: '🎨',
        shortcut: '3',
        action: () => {
          onSelectCategory('artist-policy');
          onScrollTo('article-1-freedom-of-artistic-expression');
          onClose();
        },
      },
      {
        id: 'action-conduct',
        category: 'Quick Actions',
        label: 'Focus: Venue Conduct, Respect & Safety',
        description: 'Prohibited harassment, physical venue rules, and access revocation',
        icon: '🏛️',
        shortcut: '4',
        action: () => {
          onSelectCategory('conduct');
          onScrollTo('article-3-respect-for-participants');
          onClose();
        },
      },
      {
        id: 'action-copy-charter',
        category: 'Quick Actions',
        label: 'Copy Full Charter to Clipboard',
        description: 'Export all 10 articles, preamble, and institutional covenant',
        icon: '📄',
        shortcut: '⇧C',
        action: () => {
          onClose();
          onCopyFullCharter();
        },
      },
      {
        id: 'action-cite',
        category: 'Quick Actions',
        label: 'Generate Legal Citation',
        description: 'Format Bluebook, BibTeX, Markdown, or web citations',
        icon: '⚖️',
        shortcut: 'C',
        action: () => {
          onClose();
          onOpenCitation();
        },
      },
      {
        id: 'action-zen',
        category: 'Quick Actions',
        label: isZenMode ? 'Exit Zen Focus Reading Mode' : 'Enter Zen Focus Reading Mode',
        description: 'Full-bleed typography with sidebars collapsed for deep study',
        icon: '👁️',
        shortcut: 'F',
        action: () => {
          onClose();
          onToggleZenMode();
        },
      },
      {
        id: 'action-print',
        category: 'Quick Actions',
        label: 'Print or Save to PDF',
        description: 'Browser print dialogue formatted for clean documentation',
        icon: '⎙',
        shortcut: 'P',
        action: () => {
          onClose();
          setTimeout(() => window.print(), 200);
        },
      },

      // Preamble & Covenant
      {
        id: 'nav-preamble',
        category: 'Conduct & Venue',
        label: 'Preamble: Founding Institutional Conditions',
        description: 'Open to interpretation, but not to disorder',
        icon: '📜',
        articleId: 'preamble',
        action: () => {
          onClose();
          onScrollTo('preamble');
        },
      },
      {
        id: 'nav-covenant',
        category: 'Conduct & Venue',
        label: 'The Institutional Covenant & Final Declaration',
        description: 'The work is present. The encounter is voluntary. Access is binding.',
        icon: '🏛️',
        articleId: 'institutional-covenant',
        action: () => {
          onClose();
          onScrollTo('institutional-covenant');
        },
      },
    ];

    // Add all 10 articles
    CHARTER_ARTICLES.forEach((art) => {
      let cat: CommandPaletteAction['category'] = 'Conduct & Venue';
      let icon = '🏛️';
      if (art.category === 'partnerships') {
        cat = 'Partnerships Policy';
        icon = '🤝';
      } else if (art.category === 'artist-policy') {
        cat = 'Artist Policy';
        icon = '🎨';
      }

      list.push({
        id: art.id,
        category: cat,
        label: `Article ${art.roman} — ${art.title}`,
        description: art.keyAxiom || art.paragraphs[0],
        icon,
        shortcut: art.roman,
        articleId: art.id,
        action: () => {
          onClose();
          onScrollTo(art.id);
        },
      });

      // Add Axiom quote if present
      if (art.keyAxiom) {
        list.push({
          id: `axiom-${art.id}`,
          category: 'Axioms & Quotes',
          label: `Axiom: "${art.keyAxiom}"`,
          description: `Core principle ratified in Article ${art.roman} (${art.title})`,
          icon: '💬',
          articleId: art.id,
          action: () => {
            onClose();
            onScrollTo(art.id);
          },
        });
      }
    });

    return list;
  }, [
    isZenMode,
    onClose,
    onSelectCategory,
    onScrollTo,
    onCopyFullCharter,
    onOpenCitation,
    onToggleZenMode,
  ]);

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const clean = query.toLowerCase().trim();
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(clean) ||
        c.description.toLowerCase().includes(clean) ||
        c.category.toLowerCase().includes(clean) ||
        (c.shortcut && c.shortcut.toLowerCase() === clean)
    );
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
      className="charter-palette-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Doctrine Command Palette"
    >
      <div className="charter-palette-card" onClick={(e) => e.stopPropagation()}>
        {/* Search Input Bar */}
        <div className="charter-palette-search">
          <span className="charter-palette-icon">⌘</span>
          <input
            ref={inputRef}
            type="text"
            className="charter-palette-input"
            placeholder="Search articles, partnerships policy, artist rights, axioms, or commands..."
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
            className="charter-palette-close-btn"
            onClick={onClose}
            aria-label="Close command palette"
          >
            Esc
          </button>
        </div>

        {/* Results List */}
        <div className="charter-palette-list" role="listbox">
          {filteredCommands.length === 0 ? (
            <div className="charter-palette-empty">
              No matching articles or commands found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredCommands.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={item.id}
                  role="option"
                  aria-selected={isSelected}
                  className={`charter-palette-item ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => {
                    sound.playClick(1200, 0.02);
                    item.action();
                  }}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <div className="charter-palette-item__icon">{item.icon}</div>
                  <div className="charter-palette-item__content">
                    <div className="charter-palette-item__title">
                      <span>{item.label}</span>
                      <span className="charter-palette-item__category">
                        {item.category}
                      </span>
                    </div>
                    <div className="charter-palette-item__desc">
                      {item.description}
                    </div>
                  </div>
                  {item.shortcut && (
                    <span className="charter-palette-item__kbd">
                      {item.shortcut}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Navigation Bar */}
        <div className="charter-palette-footer">
          <div className="charter-palette-shortcuts">
            <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
            <span><kbd>↵</kbd> select</span>
            <span><kbd>esc</kbd> close</span>
          </div>
          <span className="charter-palette-count">
            {filteredCommands.length} results
          </span>
        </div>
      </div>
    </div>
  );
}
