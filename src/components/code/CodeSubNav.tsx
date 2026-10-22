'use client';

import { useEffect, useState, useRef, useMemo } from 'react';
import Image from 'next/image';
import { useLatestRelease } from './useLatestRelease';

interface NavSection {
  id: string;
  label: string;
  badge?: string;
}

interface CodeSubNavProps {
  activeSection: string;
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
  onOpenModal,
  onOpenCommandPalette,
  onOpenTelemetry,
  onOpenRoadmap,
  activeNodesCount = 89,
  progressPercent = 57,
  platformLabel = 'Apple Silicon',
}: CodeSubNavProps) {
  const release = useLatestRelease();
  const [isScrolled, setIsScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const pillsRef = useRef<HTMLDivElement>(null);

  const sections: NavSection[] = useMemo(
    () => [
      { id: 'overview', label: 'OVERVIEW' },
      { id: 'milestones', label: 'MILESTONES', badge: `${progressPercent}%` },
      { id: 'swarm-radar', label: 'SWARM RADAR', badge: 'LIVE' },
      { id: 'showcase', label: 'INTERFACE' },
      { id: 'changelog', label: "WHAT'S NEW", badge: release.versionTag },
      { id: 'specialists', label: 'SPECIALISTS' },
      { id: 'architecture', label: 'ARCHITECTURE' },
      { id: 'repository', label: 'OPEN SOURCE', badge: 'GITHUB' },
      { id: 'specs', label: 'SPECS & PRIVACY' },
      { id: 'benchmarks', label: 'BENCHMARKS' },
      { id: 'flight-deck', label: 'FLIGHT DECK', badge: 'MANIFEST' },
    ],
    [release.versionTag, progressPercent]
  );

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

  // Keep the active pill visible without moving the document's vertical scroll position.
  useEffect(() => {
    const track = pillsRef.current;
    const activeEl = track?.querySelector<HTMLElement>('.store-subnav__pill.is-active');
    if (!track || !activeEl) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const trackRect = track.getBoundingClientRect();
    const activeCenter =
      track.scrollLeft + activeEl.getBoundingClientRect().left - trackRect.left + activeEl.offsetWidth / 2;
    track.scrollTo({
      left: activeCenter - track.clientWidth / 2,
      behavior: reduceMotion ? 'instant' : 'smooth',
    });
  }, [activeSection]);

  return (
    <nav className={`store-subnav ${isScrolled ? 'is-stuck' : ''}`} aria-label="HEAV3NS-CODE page sections">
      <div className="store-subnav__inner">
        {/* Brand & Live Node Status */}
        <div className="store-subnav__brand">
          <a
            href="#overview"
            className="store-subnav__brand-btn"
            aria-label="Scroll to overview"
          >
            <Image
              src="/images/code/AppIcon-Master.png"
              alt="HEAV3NS-CODE icon"
              width={24}
              height={24}
              className="store-subnav__brand-icon"
            />
            <span className="store-subnav__brand-title">HEAV3NS-CODE</span>
          </a>
          <span className="store-subnav__version-tag">{release.versionTag}</span>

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
        <div className="store-subnav__pills" ref={pillsRef}>
          {sections.map((sec) => {
            const isActive = activeSection === sec.id;
            return (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`store-subnav__pill ${isActive ? 'is-active' : ''}`}
              >
                <span>{sec.label}</span>
                {sec.badge && <span className="store-subnav__pill-badge">{sec.badge}</span>}
              </a>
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
            href="https://github.com/CardSorting/HEAV3NS-CODE"
            target="_blank"
            rel="noopener noreferrer"
            className="store-subnav__gh-btn"
            title="View Source on GitHub (CardSorting/HEAV3NS-CODE) [G]"
            aria-label="View Source on GitHub"
          >
            <svg width="13" height="13" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
            </svg>
            <span>GITHUB</span>
          </a>

          <a
            href={release.dmg.url}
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
        style={{ transform: `scaleX(${scrollProgress / 100})` }}
        aria-hidden="true"
      />
    </nav>
  );
}
