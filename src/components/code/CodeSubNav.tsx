'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';

interface NavSection {
  id: string;
  label: string;
  badge?: string;
}

const SECTIONS: NavSection[] = [
  { id: 'overview', label: 'OVERVIEW' },
  { id: 'milestones', label: 'MILESTONES', badge: '57%' },
  { id: 'swarm-radar', label: 'SWARM RADAR', badge: 'LIVE' },
  { id: 'showcase', label: 'INTERFACE' },
  { id: 'changelog', label: "WHAT'S NEW", badge: 'v0.1.0' },
  { id: 'specialists', label: 'SPECIALISTS' },
  { id: 'architecture', label: 'ARCHITECTURE' },
  { id: 'specs', label: 'SPECS & PRIVACY' },
  { id: 'benchmarks', label: 'BENCHMARKS' },
  { id: 'flight-deck', label: 'FLIGHT DECK', badge: 'MANIFEST' },
];

interface CodeSubNavProps {
  activeSection: string;
  onSelectSection: (id: string) => void;
  onOpenModal: () => void;
  onOpenCommandPalette?: () => void;
  onOpenTelemetry?: () => void;
  onOpenRoadmap?: () => void;
  activeNodesCount?: number;
  progressPercent?: number;
  platformLabel?: string;
}

export function CodeSubNav({
  activeSection,
  onSelectSection,
  onOpenModal,
  onOpenCommandPalette,
  onOpenTelemetry,
  onOpenRoadmap,
  activeNodesCount = 89,
  progressPercent = 57,
  platformLabel = 'Apple Silicon',
}: CodeSubNavProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 120);

      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (totalHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / totalHeight) * 100));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`store-subnav ${isScrolled ? 'is-stuck' : ''}`}
      aria-label="App Store section navigation"
      role="navigation"
    >
      <div className="store-subnav__inner">
        {/* Brand & Live Node Status */}
        <div className="store-subnav__brand">
          <button
            type="button"
            className="store-subnav__brand-btn"
            onClick={() => onSelectSection('overview')}
            aria-label="Scroll to overview"
          >
            <Image
              src="/images/code/app-icon.png"
              alt="HEAV3NS-CODE icon"
              width={24}
              height={24}
              className="store-subnav__brand-icon"
            />
            <span className="store-subnav__brand-title">HEAV3NS-CODE</span>
          </button>
          <span className="store-subnav__version-tag">v0.1.0</span>

          {onOpenTelemetry && (
            <button
              type="button"
              className="store-subnav__live-pill"
              onClick={onOpenTelemetry}
              title="Inspect Sovereign Network & Active Nodes [Shortcut: T]"
            >
              <span className="status-dot status-dot--acid" />
              <span>{activeNodesCount} NODES</span>
            </button>
          )}

          {onOpenRoadmap && (
            <button
              type="button"
              className="store-subnav__wave-pill"
              onClick={onOpenRoadmap}
              title="View Tier 2 Community Roadmap & Unlocks [Shortcut: M]"
            >
              <span className="store-wave-dot">⚡</span>
              <span>WAVE 2 ({progressPercent}%)</span>
            </button>
          )}
        </div>

        {/* Segmented Anchor Links */}
        <div className="store-subnav__pills" role="tablist">
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <button
                key={sec.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`store-subnav__pill ${isActive ? 'is-active' : ''}`}
                onClick={() => onSelectSection(sec.id)}
              >
                <span>{sec.label}</span>
                {sec.badge && <span className="store-subnav__pill-badge">{sec.badge}</span>}
              </button>
            );
          })}
        </div>

        {/* Action Group: Command Palette & Downloads */}
        <div className="store-subnav__actions">
          {onOpenCommandPalette && (
            <button
              type="button"
              className="store-subnav__cmd-btn"
              onClick={onOpenCommandPalette}
              title="Open Command Palette [Shortcut: ⌘K]"
              aria-label="Open Command Palette"
            >
              <span>⌘K</span>
            </button>
          )}

          <a
            href="https://releases.heav3ns.com/HEAV3NS-CODE-latest.dmg"
            className="store-subnav__download-btn"
            aria-label={`Download HEAV3NS-CODE DMG for ${platformLabel}`}
          >
            <span>↓ DMG</span>
            <small>{platformLabel.includes('Apple') ? 'ARM64' : 'MAC'}</small>
          </a>

          <button
            type="button"
            className="store-subnav__options-btn"
            onClick={onOpenModal}
            aria-label="Open download options, checksum, and one-liner installer"
            title="Options & Checksums [Shortcut: ?]"
          >
            <span>⚙</span>
          </button>
        </div>
      </div>

      {/* Subtle Glowing Reading Progress Bar */}
      <div
        className="store-subnav__progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />
    </nav>
  );
}
