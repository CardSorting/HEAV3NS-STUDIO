'use client';

import { useState, useEffect } from 'react';

interface CodeFloatingDockProps {
  activeCount: number;
  totalInstalls: number;
  progressPercent: number;
  onOpenTelemetry: () => void;
  onOpenRoadmap: () => void;
  onOpenGenesisPass?: () => void;
  onCopyTerminal: () => void;
  onOpenCommandPalette: () => void;
  onDownloadDmg: () => void;
}

export function CodeFloatingDock({
  activeCount = 89,
  totalInstalls = 1420,
  progressPercent = 57,
  onOpenTelemetry,
  onOpenRoadmap,
  onOpenGenesisPass,
  onCopyTerminal,
  onOpenCommandPalette,
  onDownloadDmg,
}: CodeFloatingDockProps) {
  const [visible, setVisible] = useState(false);
  const seatNumber = totalInstalls + 1;

  useEffect(() => {
    const handleScroll = () => {
      // Show dock after scrolling past the initial 240px
      setVisible(window.scrollY > 240);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="floating-dock-wrapper" role="region" aria-label="Ergonomic Action Dock">
      <div className="floating-dock-card">
        {/* 1. Live Active Nodes Pill */}
        <button
          type="button"
          className="floating-dock-item floating-dock-item--live"
          onClick={onOpenTelemetry}
          title="Inspect live sovereign network telemetry & active nodes [Shortcut: T]"
        >
          <span className="status-dot status-dot--acid" />
          <span className="floating-dock-label"><strong>{activeCount}</strong> NODES</span>
        </button>

        <span className="floating-dock-sep" />

        {/* 2. Wave Progress Pill */}
        <button
          type="button"
          className="floating-dock-item"
          onClick={onOpenRoadmap}
          title="View Tier 2 Community Roadmap & Milestone Unlocks [Shortcut: M]"
        >
          <span className="floating-dock-icon">⚡</span>
          <span className="floating-dock-label">TIER 2 ({progressPercent}%)</span>
        </button>

        <span className="floating-dock-sep" />

        {/* 3. Genesis Cockpit Seat Reservation */}
        <button
          type="button"
          className="floating-dock-item"
          onClick={onOpenGenesisPass || onOpenRoadmap}
          title={`Claim Genesis Cockpit #${seatNumber.toLocaleString()}`}
        >
          <span className="floating-dock-icon">🎟️</span>
          <span className="floating-dock-label">SEAT <strong>#{seatNumber.toLocaleString()}</strong></span>
        </button>

        <span className="floating-dock-sep" />

        {/* 4. Quick Copy Terminal 1-Liner */}
        <button
          type="button"
          className="floating-dock-item"
          onClick={onCopyTerminal}
          title="Copy curl installer one-liner [Shortcut: C]"
        >
          <span className="floating-dock-icon">⌨️</span>
          <span className="floating-dock-label">INSTALL</span>
          <span className="store-kbd">C</span>
        </button>

        <span className="floating-dock-sep" />

        {/* 5. GitHub Open Source Repository */}
        <a
          href="https://github.com/CardSorting/HEAV3NS-CODE"
          target="_blank"
          rel="noopener noreferrer"
          className="floating-dock-item"
          title="Open GitHub repository (CardSorting/HEAV3NS-CODE) [Shortcut: G]"
          style={{ textDecoration: 'none' }}
        >
          <span className="floating-dock-icon">🐙</span>
          <span className="floating-dock-label">GITHUB</span>
          <span className="store-kbd">G</span>
        </a>

        <span className="floating-dock-sep" />

        {/* 6. Command Palette */}
        <button
          type="button"
          className="floating-dock-item floating-dock-item--cmd"
          onClick={onOpenCommandPalette}
          title="Open Spotlight Command Palette [Shortcut: ⌘K]"
        >
          <span className="store-kbd">⌘K</span>
        </button>

        {/* 6. Primary Download Button */}
        <button
          type="button"
          className="floating-dock-item floating-dock-item--download"
          onClick={onDownloadDmg}
          title="Download HEAV3NS-CODE Apple Silicon DMG [Shortcut: D]"
        >
          <span className="floating-dock-icon">↓</span>
          <span>GET .DMG</span>
          <span className="store-kbd">D</span>
        </button>
      </div>
    </div>
  );
}
