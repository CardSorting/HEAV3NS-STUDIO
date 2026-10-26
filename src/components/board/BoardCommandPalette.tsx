'use client';

/**
 * [LAYER: UI] BoardCommandPalette: Raycast & Linear style Spotlight Command Menu (⌘K / /)
 * Provides instant keyboard-driven search and navigation across directors, sections, provenance, and motifs.
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { type BoardMember, MAJO_BOARD_MEMBER } from '../../domain/board';
import { sound } from '../../core/audio';

export interface BoardCommandItem {
  id: string;
  category: 'Leadership & Dossiers' | 'Biography Sections' | 'Provenance & Motifs' | 'Citations & Tools' | 'Institutional Links';
  label: string;
  description: string;
  icon: string;
  shortcut?: string;
  action: () => void;
}

interface BoardCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  member?: BoardMember;
  onOpenCommission: () => void;
  onOpenDossierArt?: () => void;
  onOpenBannerArt?: () => void;
  onOpenCitation: () => void;
  onOpenShortcuts: () => void;
  onToggleHeraldryDrawer?: () => void;
  onSetViewMode?: (mode: 'grid' | 'ledger') => void;
}

export function BoardCommandPalette({
  isOpen,
  onClose,
  member = MAJO_BOARD_MEMBER,
  onOpenCommission,
  onOpenDossierArt,
  onOpenBannerArt,
  onOpenCitation,
  onOpenShortcuts,
  onToggleHeraldryDrawer,
  onSetViewMode,
}: BoardCommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: BoardCommandItem[] = useMemo(() => {
    const list: BoardCommandItem[] = [
      // 1. Leadership & Dossiers
      {
        id: 'member-egg',
        category: 'Leadership & Dossiers',
        label: 'Egg — Founder, Principal Artist & Producer',
        description: 'Atelier Egg // Sovereign artistic output & application delivery dossier',
        icon: '🎨',
        shortcut: 'E',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          router.push('/board/egg');
        },
      },
      {
        id: 'member-majo',
        category: 'Leadership & Dossiers',
        label: 'MAJO (María José de la Cruz) — Full Biography',
        description: 'Executive Chair & Cultural Ambassador — 8-Section Master Dossier',
        icon: '👑',
        shortcut: 'M',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          router.push('/board/majo');
        },
      },
      {
        id: 'gov-commission-001',
        category: 'Leadership & Dossiers',
        label: 'Executive Commission 001: Foundational Governance Model',
        description: 'Four-part architectural model, museum arbitration rejection, and practitioner autonomy',
        icon: '📜',
        shortcut: 'G',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          router.push('/governance');
        },
      },
      {
        id: 'view-grid',
        category: 'Leadership & Dossiers',
        label: 'Switch to Executive Card Grid View',
        description: 'Displays the rich character card with hoist stripe and regalia details',
        icon: '⊞',
        shortcut: '1',
        action: () => {
          onClose();
          sound.playClick(1000, 0.02);
          onSetViewMode?.('grid');
        },
      },
      {
        id: 'view-ledger',
        category: 'Leadership & Dossiers',
        label: 'Switch to Ledger Table View',
        description: 'Compact institutional register with serial designations and statuses',
        icon: '☰',
        shortcut: '2',
        action: () => {
          onClose();
          sound.playClick(1000, 0.02);
          onSetViewMode?.('ledger');
        },
      },

      // 2. Biography Sections (Jump anchors)
      ...member.biographySections.map((sec) => ({
        id: `sec-${sec.id}`,
        category: 'Biography Sections' as const,
        label: `Section ${sec.number} — ${sec.title}`,
        description: sec.lead || sec.paragraphs[0].slice(0, 85) + '...',
        icon: '§',
        action: () => {
          onClose();
          sound.playClick(1150, 0.02);
          router.push(`/board/majo#${sec.id}`);
        },
      })),

      // 3. Provenance & Motifs
      {
        id: 'prov-commission',
        category: 'Provenance & Motifs',
        label: 'Inspect Commission Record & SHA-256 Provenance',
        description: 'COMM-2026-10-11-DIR-001 forensic hash, authority boundaries, and citations',
        icon: '🔍',
        shortcut: 'P',
        action: () => {
          onClose();
          sound.playClick(1100, 0.02);
          onOpenCommission();
        },
      },
      {
        id: 'art-dossier',
        category: 'Provenance & Motifs',
        label: 'Inspect Character Dossier Sheet Artwork',
        description: 'High-resolution lightbox of the official MAJO Character Dossier art',
        icon: '📜',
        shortcut: 'D',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          onOpenDossierArt?.();
        },
      },
      {
        id: 'art-banner',
        category: 'Provenance & Motifs',
        label: 'Inspect Celestial Crown & Crimson Banner Standard',
        description: 'High-resolution lightbox of the official heraldic standard',
        icon: '🚩',
        shortcut: 'B',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          onOpenBannerArt?.();
        },
      },
      {
        id: 'motifs-drawer',
        category: 'Provenance & Motifs',
        label: 'Explore Institutional Heraldry & Motifs Drawer',
        description: 'Vector inspect the 5 heraldic sigils, meanings, and design tokens',
        icon: '🌸',
        shortcut: 'M',
        action: () => {
          onClose();
          sound.playClick(1100, 0.02);
          onToggleHeraldryDrawer?.();
        },
      },

      // 4. Citations & Tools
      {
        id: 'tool-citation',
        category: 'Citations & Tools',
        label: 'Open Institutional Citation Generator',
        description: 'Format legal & academic citations in APA, Chicago, Bluebook, and BibTeX',
        icon: '📋',
        shortcut: 'C',
        action: () => {
          onClose();
          sound.playClick(1100, 0.02);
          onOpenCitation();
        },
      },
      {
        id: 'tool-shortcuts',
        category: 'Citations & Tools',
        label: 'View All Keyboard Shortcuts Guide',
        description: 'Linear / HIG ergonomics reference sheet',
        icon: '⌨',
        shortcut: '?',
        action: () => {
          onClose();
          sound.playClick(1000, 0.02);
          onOpenShortcuts();
        },
      },

      // 5. Institutional Links
      {
        id: 'link-ai',
        category: 'Institutional Links',
        label: 'Summon MAJO AI DevRel Cockpit',
        description: 'Interactive conversational resident on Cloudflare Workers AI',
        icon: '✦',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          router.push('/majo');
        },
      },
      {
        id: 'link-charter',
        category: 'Institutional Links',
        label: 'Read Charter of Curatorial Conduct',
        description: 'Articles I through X governing participation, sponsorship, and independence',
        icon: '⚖',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          router.push('/charter');
        },
      },
      {
        id: 'link-amendments',
        category: 'Institutional Links',
        label: 'Read Institutional Amendments',
        description: 'Amendments 1, 2, and 3 ratifying computational autonomy and ethics',
        icon: '🏛',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          router.push('/amendments');
        },
      },
    ];

    return list;
  }, [
    member,
    router,
    onClose,
    onOpenCommission,
    onOpenDossierArt,
    onOpenBannerArt,
    onOpenCitation,
    onOpenShortcuts,
    onToggleHeraldryDrawer,
    onSetViewMode,
  ]);

  // Filter commands by query
  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase().trim();
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  // Keyboard navigation inside palette
  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      setSelectedIndex(0);
      return;
    }

    inputRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        sound.playClick(900, 0.02);
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        sound.playClick(950, 0.015);
        setSelectedIndex((prev) =>
          prev < filteredCommands.length - 1 ? prev + 1 : 0
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        sound.playClick(950, 0.015);
        setSelectedIndex((prev) =>
          prev > 0 ? prev - 1 : filteredCommands.length - 1
        );
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, filteredCommands, selectedIndex, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="board-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Board Spotlight Command Palette"
    >
      <div
        className="board-command-palette-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '640px',
          background: 'rgba(12, 14, 11, 0.98)',
          border: '1px solid rgba(212, 175, 55, 0.4)',
          borderRadius: '10px',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.85), 0 0 40px rgba(212, 175, 55, 0.15)',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          maxHeight: '80vh',
        }}
      >
        {/* Search Input Bar */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '16px 20px',
            borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
            background: 'rgba(255, 255, 255, 0.02)',
          }}
        >
          <span style={{ fontSize: '18px', color: '#d4af37' }}>⌘</span>
          <input
            ref={inputRef}
            type="text"
            className="board-command-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelectedIndex(0);
            }}
            placeholder="Type a command, leader, section, or motif..."
            style={{
              flex: 1,
              background: 'transparent',
              border: 'none',
              outline: 'none',
              fontFamily: 'var(--sans)',
              fontSize: '15px',
              color: 'var(--bone)',
            }}
          />
          <kbd
            style={{
              background: 'rgba(255, 255, 255, 0.06)',
              color: 'var(--silver)',
              fontFamily: 'var(--mono)',
              fontSize: '10px',
              padding: '2px 6px',
              borderRadius: '4px',
              border: '1px solid rgba(255, 255, 255, 0.1)',
            }}
          >
            ESC TO EXIT
          </kbd>
        </div>

        {/* Command Results List */}
        <div
          style={{
            overflowY: 'auto',
            padding: '10px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          {filteredCommands.length === 0 ? (
            <div
              style={{
                padding: '36px 20px',
                textAlign: 'center',
                color: 'var(--silver)',
                fontFamily: 'var(--mono)',
                fontSize: '12px',
              }}
            >
              NO COMMANDS MATCHED &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => cmd.action()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '10px 14px',
                    borderRadius: '6px',
                    background: isSelected
                      ? 'rgba(212, 175, 55, 0.14)'
                      : 'transparent',
                    border: isSelected
                      ? '1px solid rgba(212, 175, 55, 0.35)'
                      : '1px solid transparent',
                    cursor: 'pointer',
                    textAlign: 'left',
                    transition: 'background 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0 }}>
                    <span style={{ fontSize: '16px', flexShrink: 0 }}>{cmd.icon}</span>
                    <div style={{ minWidth: 0 }}>
                      <div
                        style={{
                          fontSize: '13px',
                          fontWeight: 600,
                          color: isSelected ? '#ffffff' : 'var(--bone)',
                          fontFamily: 'var(--sans)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {cmd.label}
                      </div>
                      <div
                        style={{
                          fontSize: '11px',
                          color: isSelected ? '#f3e5ab' : 'var(--silver)',
                          whiteSpace: 'nowrap',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                        }}
                      >
                        {cmd.description}
                      </div>
                    </div>
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexShrink: 0 }}>
                    <span
                      style={{
                        fontSize: '9px',
                        fontFamily: 'var(--mono)',
                        color: '#888',
                        textTransform: 'uppercase',
                      }}
                    >
                      {cmd.category}
                    </span>
                    {cmd.shortcut && (
                      <kbd
                        style={{
                          background: isSelected
                            ? 'rgba(212, 175, 55, 0.25)'
                            : 'rgba(255, 255, 255, 0.05)',
                          color: isSelected ? '#ffffff' : '#f3e5ab',
                          fontFamily: 'var(--mono)',
                          fontSize: '10px',
                          padding: '2px 5px',
                          borderRadius: '3px',
                          border: '1px solid rgba(212, 175, 55, 0.25)',
                        }}
                      >
                        {cmd.shortcut}
                      </kbd>
                    )}
                  </div>
                </button>
              );
            })
          )}
        </div>

        {/* Footer Navigation Hints */}
        <footer
          style={{
            padding: '10px 16px',
            borderTop: '1px solid rgba(212, 175, 55, 0.15)',
            background: 'rgba(7, 9, 8, 0.8)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            fontSize: '11px',
            fontFamily: 'var(--mono)',
            color: 'var(--silver)',
          }}
        >
          <div style={{ display: 'flex', gap: '14px' }}>
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Dismiss</span>
          </div>
          <span style={{ color: '#d4af37' }}>BOARD SPOTLIGHT HUD</span>
        </footer>
      </div>
    </div>
  );
}
