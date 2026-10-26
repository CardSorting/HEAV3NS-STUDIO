'use client';

/**
 * [LAYER: UI] GovernanceCommandPalette:
 * Spotlight Command Palette (⌘K / /) for the Governance surface.
 * Provides instant keyboard-driven search and navigation across sections, citations, and profiles.
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { sound } from '../../core/audio';

export interface GovCommandItem {
  id: string;
  category:
    | 'Governance Sections'
    | 'Visual Strategy & 4K Graphics'
    | 'Citations & Provenance'
    | 'Leadership Profiles'
    | 'Institutional Links';
  label: string;
  description: string;
  icon: string;
  shortcut?: string;
  action: () => void;
}

interface GovernanceCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectTab: (tab: 'architecture' | 'commission-text' | 'discipline-matrix' | 'audited-systems' | 'minimal-protocol') => void;
  onOpenCitation: () => void;
  onCopyProvenance: () => void;
  onOpenShortcuts: () => void;
  onOpenGraphicInspector?: (graphicId: 'architecture' | 'cycle') => void;
}

export function GovernanceCommandPalette({
  isOpen,
  onClose,
  onSelectTab,
  onOpenCitation,
  onCopyProvenance,
  onOpenShortcuts,
  onOpenGraphicInspector,
}: GovernanceCommandPaletteProps) {
  const router = useRouter();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: GovCommandItem[] = useMemo(() => {
    return [
      // 1. Sections
      {
        id: 'sec-architecture',
        category: 'Governance Sections',
        label: '01. Four-Part Architectural Model Explorer',
        description: 'Philosophy, Religion, Venture, and Museum equipotent expressions',
        icon: '🏛️',
        shortcut: '1',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          onSelectTab('architecture');
        },
      },
      {
        id: 'sec-commission',
        category: 'Governance Sections',
        label: '02. Executive Commission 001 (Full Canonical Text)',
        description: 'Complete foundational document issued by MAJO; Principal: Egg',
        icon: '📜',
        shortcut: '2',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          onSelectTab('commission-text');
        },
      },
      {
        id: 'sec-discipline',
        category: 'Governance Sections',
        label: '03. Evidence & Decision Discipline Matrix',
        description: 'Classified: Established by Commission 001 vs Proposed vs Open Questions',
        icon: '⚖️',
        shortcut: '3',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          onSelectTab('discipline-matrix');
        },
      },
      {
        id: 'sec-audited',
        category: 'Governance Sections',
        label: '04. Audited Workspace Systems & Charters',
        description: 'Verification of existing participant charters, principles, and brand guidance',
        icon: '🔍',
        shortcut: '4',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          onSelectTab('audited-systems');
        },
      },
      {
        id: 'sec-minimal',
        category: 'Governance Sections',
        label: '05. Minimal Governance Arrangements (Anti-Overhead)',
        description: 'The 3-Sentence rule and single-gate boundary protecting production velocity',
        icon: '⚡',
        shortcut: '5',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          onSelectTab('minimal-protocol');
        },
      },

      // 2. Visual Strategy & 4K Graphics
      {
        id: 'graphic-architecture',
        category: 'Visual Strategy & 4K Graphics',
        label: 'Inspect Master Four-Part Architecture Infographic (4K)',
        description: 'Full-resolution master sheet showing severed arbitration and equipotence',
        icon: '🖼️',
        shortcut: 'G',
        action: () => {
          onClose();
          sound.playClick(1150, 0.02);
          if (onOpenGraphicInspector) {
            onOpenGraphicInspector('architecture');
          }
        },
      },
      {
        id: 'graphic-cycle',
        category: 'Visual Strategy & 4K Graphics',
        label: 'Inspect Philosophy-Governed Operating Cycle Astrolabe (4K)',
        description: '6-Phase closed-loop telemetry from Great Basin 40°N 111°W',
        icon: '🪐',
        action: () => {
          onClose();
          sound.playClick(1150, 0.02);
          if (onOpenGraphicInspector) {
            onOpenGraphicInspector('cycle');
          }
        },
      },
      {
        id: 'graphic-schematics',
        category: 'Visual Strategy & 4K Graphics',
        label: 'Jump to Strategy Visual Schematics & Diagrams',
        description: 'Interactive schematics: Severed Arbitration, Founder Shield, Astrolabe, Pyramid',
        icon: '📊',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          onSelectTab('architecture');
          if (typeof window !== 'undefined') {
            const el = document.getElementById('strategy-graphics');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }
        },
      },

      // 2. Citations & Provenance
      {
        id: 'tool-citation',
        category: 'Citations & Provenance',
        label: 'Generate Academic & Institutional Citation',
        description: 'Export citation in BibTeX, APA, Chicago, Bluebook, Markdown, or JSON-LD',
        icon: '📑',
        shortcut: 'C',
        action: () => {
          onClose();
          sound.playClick(1150, 0.02);
          onOpenCitation();
        },
      },
      {
        id: 'tool-provenance',
        category: 'Citations & Provenance',
        label: 'Copy Cryptographic Provenance Hash (SHA-256)',
        description: 'Forensic integrity fingerprint: e9921f716aa4aa...',
        icon: '🔒',
        shortcut: 'P',
        action: () => {
          onClose();
          sound.playClick(1150, 0.02);
          onCopyProvenance();
        },
      },
      {
        id: 'tool-print',
        category: 'Citations & Provenance',
        label: 'Print / Save Official Institutional Monograph',
        description: 'Export high-fidelity, black-and-white archival PDF',
        icon: '🖨️',
        shortcut: '⌘P',
        action: () => {
          onClose();
          sound.playClick(1050, 0.02);
          if (typeof window !== 'undefined') window.print();
        },
      },

      // 3. Leadership Profiles
      {
        id: 'profile-egg',
        category: 'Leadership Profiles',
        label: 'Egg — Founder, Principal Artist and Producer',
        description: 'Atelier Egg // Sovereign artistic output and application delivery dossier',
        icon: '🎨',
        shortcut: 'E',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          router.push('/board/egg');
        },
      },
      {
        id: 'profile-majo',
        category: 'Leadership Profiles',
        label: 'MAJO (María José de la Cruz) — Executive Chair',
        description: 'Executive representative, research commissioning, and archival custody',
        icon: '👑',
        shortcut: 'M',
        action: () => {
          onClose();
          sound.playClick(1200, 0.02);
          router.push('/board/majo');
        },
      },

      // 4. Institutional Links
      {
        id: 'link-board',
        category: 'Institutional Links',
        label: 'Board of Directors & Operational Leadership Directory',
        description: 'Authorized leadership registry and delegated responsibilities',
        icon: '👥',
        shortcut: 'B',
        action: () => {
          onClose();
          sound.playClick(1000, 0.02);
          router.push('/board');
        },
      },
      {
        id: 'link-practitioners',
        category: 'Institutional Links',
        label: 'Practitioner Sovereignty & Autonomy Covenant',
        description: 'Commission 001 Section 5 protections for artists, creators, and toolmakers',
        icon: '🕊️',
        action: () => {
          onClose();
          sound.playClick(1000, 0.02);
          router.push('/practitioners');
        },
      },
      {
        id: 'link-agentic-practitioners',
        category: 'Institutional Links',
        label: 'Agentic Practitioner Protocol & Autonomous Alignment Matrix',
        description: 'AI agent covenants, system prompt spec, and alignment simulator',
        icon: '🤖',
        action: () => {
          onClose();
          sound.playClick(1000, 0.02);
          router.push('/practitioners/agents');
        },
      },
      {
        id: 'link-manifesto',
        category: 'Institutional Links',
        label: 'The HEAV3NS Manifesto',
        description: '11 Codices and declaration for the agent age',
        icon: '📜',
        action: () => {
          onClose();
          sound.playClick(1000, 0.02);
          router.push('/manifesto');
        },
      },
      {
        id: 'link-about',
        category: 'Institutional Links',
        label: 'Operating Principles & Institutional Architecture',
        description: 'Five Truths for a Longer Tomorrow and 30-year roadmap',
        icon: '🗺️',
        action: () => {
          onClose();
          sound.playClick(1000, 0.02);
          router.push('/about#operating-principles');
        },
      },
    ];
  }, [onClose, onSelectTab, onOpenCitation, onCopyProvenance, router]);

  // Filter commands by query
  const filteredCommands = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.description.toLowerCase().includes(q) ||
        cmd.category.toLowerCase().includes(q),
    );
  }, [commands, query]);

  // Reset selected index on query change
  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  // Auto focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 40);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Keyboard navigation inside palette (ArrowDown, ArrowUp, Enter, Esc)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        sound.playClick(1000, 0.015);
        setSelectedIndex((prev) => (prev + 1) % (filteredCommands.length || 1));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        sound.playClick(1000, 0.015);
        setSelectedIndex((prev) => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1));
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (filteredCommands[selectedIndex]) {
          filteredCommands[selectedIndex].action();
        }
      } else if (e.key === 'Escape') {
        e.preventDefault();
        sound.playClick(900, 0.02);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, filteredCommands, selectedIndex]);

  if (!isOpen) return null;

  return (
    <div
      className="board-cmd-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Command Menu"
      onClick={onClose}
    >
      <div className="board-cmd-card" onClick={(e) => e.stopPropagation()}>
        {/* Search Input Bar */}
        <div className="board-cmd-input-bar">
          <span style={{ color: '#d4af37', fontSize: '14px' }}>🔍</span>
          <input
            ref={inputRef}
            type="search"
            className="board-cmd-input"
            placeholder="Type a section, command, or citation..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Command search"
          />
          <span className="board-search-shortcut" title="Press Esc to exit">
            ESC
          </span>
        </div>

        {/* Results List */}
        <div className="board-cmd-results" role="listbox">
          {filteredCommands.length === 0 ? (
            <div className="board-cmd-empty">No matching governance commands found.</div>
          ) : (
            filteredCommands.map((cmd, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <div
                  key={cmd.id}
                  role="option"
                  aria-selected={isSelected}
                  className={`board-cmd-item ${isSelected ? 'board-cmd-item--selected' : ''}`}
                  onClick={() => cmd.action()}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  <span className="board-cmd-item__icon">{cmd.icon}</span>
                  <div className="board-cmd-item__content">
                    <div className="board-cmd-item__label">{cmd.label}</div>
                    <div className="board-cmd-item__desc">{cmd.description}</div>
                  </div>
                  {cmd.shortcut && (
                    <span className="board-cmd-item__shortcut">{cmd.shortcut}</span>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Navigation Hints */}
        <div className="board-cmd-footer">
          <div style={{ display: 'flex', gap: '14px' }}>
            <span><kbd>↑</kbd><kbd>↓</kbd> Navigate</span>
            <span><kbd>↵</kbd> Select</span>
            <span><kbd>Esc</kbd> Close</span>
          </div>
          <div>
            <span>HEAV3NS GOVERNANCE // COMM-001</span>
          </div>
        </div>
      </div>
    </div>
  );
}
