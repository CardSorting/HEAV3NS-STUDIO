'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { useLatestRelease } from './useLatestRelease';

export interface CommandItem {
  id: string;
  category: 'Actions' | 'Navigation' | 'Telemetry & Privacy' | 'External';
  label: string;
  description: string;
  icon: string;
  shortcut?: string;
  action: () => void;
}

interface CodeCommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenInstallModal: (tab?: string) => void;
  onOpenTelemetryModal: () => void;
  onOpenRoadmapModal?: () => void;
  onScrollToSection: (id: string) => void;
  onCopyTerminal: () => void;
  onDownloadDmg: () => void;
}

export function CodeCommandPalette({
  isOpen,
  onClose,
  onOpenInstallModal,
  onOpenTelemetryModal,
  onOpenRoadmapModal,
  onScrollToSection,
  onCopyTerminal,
  onDownloadDmg,
}: CodeCommandPaletteProps) {
  const release = useLatestRelease();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const commands: CommandItem[] = useMemo(
    () => [
      {
        id: 'download-dmg',
        category: 'Actions',
        label: `Download Apple Silicon DMG (${release.versionTag})`,
        description: `Universal M1–M4 precompiled release package (~${release.dmg.sizeFormatted}B)`,
        icon: '💿',
        shortcut: 'D',
        action: () => {
          onClose();
          onDownloadDmg();
        },
      },
      {
        id: 'copy-terminal',
        category: 'Actions',
        label: 'Copy Terminal 1-Liner',
        description: 'curl -fsSL https://heav3ns.com/install.sh | bash',
        icon: '⌨️',
        shortcut: 'C',
        action: () => {
          onClose();
          onCopyTerminal();
        },
      },
      {
        id: 'open-install-modal',
        category: 'Actions',
        label: 'View All Install Options & Checksums',
        description: 'Direct download, terminal script, Gatekeeper, and verify tabs',
        icon: '⚙️',
        shortcut: '?',
        action: () => {
          onClose();
          onOpenInstallModal('direct');
        },
      },
      {
        id: 'signature-verification',
        category: 'Actions',
        label: 'Verify Apple Signature',
        description: 'spctl --assess --type execute --verbose=2 /Applications/HEAV3NS-CODE.app',
        icon: '🛡️',
        shortcut: 'G',
        action: () => {
          onClose();
          onOpenInstallModal('gatekeeper');
        },
      },
      {
        id: 'verify-checksum',
        category: 'Actions',
        label: 'Cryptographic Checksum Verifier',
        description: 'In-browser WebCrypto SHA-256 verification and drag-and-drop',
        icon: '🔑',
        shortcut: 'V',
        action: () => {
          onClose();
          onOpenInstallModal('verify');
        },
      },
      {
        id: 'telemetry-hud',
        category: 'Telemetry & Privacy',
        label: 'Inspect Sovereign Network & Active Nodes',
        description: 'Live active nodes count, edge latency, and zero-telemetry guarantee',
        icon: '🌐',
        shortcut: 'T',
        action: () => {
          onClose();
          onOpenTelemetryModal();
        },
      },
      {
        id: 'community-roadmap',
        category: 'Telemetry & Privacy',
        label: 'Community Milestones & Sovereign Roadmap',
        description: 'Tier 2 unlock progress, remaining Genesis spots, and feature unlocks',
        icon: '🏆',
        shortcut: 'M',
        action: () => {
          onClose();
          onOpenRoadmapModal?.();
        },
      },
      {
        id: 'claim-genesis',
        category: 'Actions',
        label: 'Claim Genesis Cockpit Allocation Pass',
        description: 'Reserve next available operator seat with permanent local privileges',
        icon: '🎟️',
        shortcut: 'P',
        action: () => {
          onClose();
          onOpenRoadmapModal?.();
        },
      },
      {
        id: 'nav-overview',
        category: 'Navigation',
        label: 'Jump to Overview',
        description: 'Hero card, download actions, and platform specifications',
        icon: '🏠',
        action: () => {
          onClose();
          onScrollToSection('overview');
        },
      },
      {
        id: 'nav-milestones',
        category: 'Navigation',
        label: 'Jump to Community Milestones & Swarm',
        description: 'Live wave progress, seat allocation, and feature unlocks',
        icon: '⚡',
        action: () => {
          onClose();
          onScrollToSection('milestones');
        },
      },
      {
        id: 'nav-swarm-radar',
        category: 'Navigation',
        label: 'Jump to Cinematic Swarm Radar & Adoption Curve',
        description: 'Global Anycast topology map, live 3D radar sweep, and S-Curve trajectory',
        icon: '🌐',
        shortcut: 'R',
        action: () => {
          onClose();
          onScrollToSection('swarm-radar');
        },
      },
      {
        id: 'nav-showcase',
        category: 'Navigation',
        label: 'Jump to Interface Showcase',
        description: 'High-density terminal workspace, visualizer, and pod layout',
        icon: '🖥️',
        action: () => {
          onClose();
          onScrollToSection('showcase');
        },
      },
      {
        id: 'nav-changelog',
        category: 'Navigation',
        label: `Jump to What's New in ${release.versionTag}`,
        description: 'Release history, inside-out signing, and dyld hardening',
        icon: '📜',
        action: () => {
          onClose();
          onScrollToSection('changelog');
        },
      },
      {
        id: 'nav-specialists',
        category: 'Navigation',
        label: 'Jump to Specialists & Roles',
        description: 'Autonomous coder, SRE, researcher, and inspector personas',
        icon: '👥',
        action: () => {
          onClose();
          onScrollToSection('specialists');
        },
      },
      {
        id: 'nav-architecture',
        category: 'Navigation',
        label: 'Jump to Technical Architecture',
        description: 'Native AppKit shell, local Node bridge, and Sparkle OTA',
        icon: '🏛️',
        action: () => {
          onClose();
          onScrollToSection('architecture');
        },
      },
      {
        id: 'nav-repository',
        category: 'Navigation',
        label: 'Jump to Open Source Repository & Architecture Hub',
        description: 'CardSorting/HEAV3NS-CODE Apache-2.0 blueprints, git clone & ADR specs',
        icon: '🐙',
        shortcut: 'S',
        action: () => {
          onClose();
          onScrollToSection('repository');
        },
      },
      {
        id: 'nav-specs',
        category: 'Navigation',
        label: 'Jump to Specs & Privacy Matrix',
        description: 'System requirements, permissions, and zero telemetry guarantee',
        icon: '📋',
        action: () => {
          onClose();
          onScrollToSection('specs');
        },
      },
      {
        id: 'nav-benchmarks',
        category: 'Navigation',
        label: 'Jump to Benchmarks',
        description: 'Flight harness, memory footprint, and sub-millisecond dispatch',
        icon: '⚡',
        action: () => {
          onClose();
          onScrollToSection('benchmarks');
        },
      },
      {
        id: 'ext-github',
        category: 'External',
        label: 'Open GitHub Repository (CardSorting/HEAV3NS-CODE)',
        description: 'Explore open-source source code, Apache 2.0 license & issues',
        icon: '🐙',
        shortcut: 'G',
        action: () => {
          onClose();
          window.open('https://github.com/CardSorting/HEAV3NS-CODE', '_blank');
        },
      },
      {
        id: 'ext-gumroad',
        category: 'External',
        label: 'Open Gumroad Storefront ($0+ PWYW)',
        description: 'Library receipt and optional backer contribution',
        icon: '🛍️',
        action: () => {
          onClose();
          window.open('https://goldeneggie.gumroad.com/l/hkipiu', '_blank');
        },
      },
    ],
    [
      onClose,
      onDownloadDmg,
      onCopyTerminal,
      onOpenInstallModal,
      onOpenTelemetryModal,
      onOpenRoadmapModal,
      onScrollToSection,
    ]
  );

  const filteredCommands = useMemo(() => {
    if (!query.trim()) return commands;
    const q = query.toLowerCase();
    return commands.filter(
      (c) =>
        c.label.toLowerCase().includes(q) ||
        c.description.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 50);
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
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex(
          (prev) => (prev - 1 + filteredCommands.length) % filteredCommands.length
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
  }, [isOpen, selectedIndex, filteredCommands, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="command-palette-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Command Palette"
    >
      <div
        className="command-palette-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="command-palette-search">
          <span className="command-palette-icon">⌘</span>
          <input
            ref={inputRef}
            type="text"
            className="command-palette-input"
            placeholder="Type a command, section name, or press Esc to close..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="button"
            className="command-palette-close-btn"
            onClick={onClose}
            aria-label="Close command palette"
          >
            Esc
          </button>
        </div>

        {/* Command Results List */}
        <div className="command-palette-list" role="listbox">
          {filteredCommands.length === 0 ? (
            <div className="command-palette-empty">
              No matching commands found for &ldquo;{query}&rdquo;
            </div>
          ) : (
            filteredCommands.map((item, index) => {
              const isSelected = index === selectedIndex;
              return (
                <div
                  key={item.id}
                  role="option"
                  aria-selected={isSelected}
                  className={`command-palette-item ${isSelected ? 'is-selected' : ''}`}
                  onClick={() => item.action()}
                  onMouseEnter={() => setSelectedIndex(index)}
                >
                  <div className="command-palette-item__icon">{item.icon}</div>
                  <div className="command-palette-item__content">
                    <div className="command-palette-item__title">
                      <span>{item.label}</span>
                      <span className="command-palette-item__category">
                        {item.category}
                      </span>
                    </div>
                    <div className="command-palette-item__desc">
                      {item.description}
                    </div>
                  </div>
                  {item.shortcut && (
                    <span className="command-palette-item__kbd store-kbd">
                      {item.shortcut}
                    </span>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Footer Navigation Bar */}
        <div className="command-palette-footer">
          <div className="command-palette-shortcuts">
            <span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span>
            <span><kbd>↵</kbd> to select</span>
            <span><kbd>esc</kbd> to close</span>
          </div>
          <span className="command-palette-count">
            {filteredCommands.length} commands
          </span>
        </div>
      </div>
    </div>
  );
}
