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
      { id: 'showcase', label: 'INTERFACE' },
      { id: 'changelog', label: "WHAT'S NEW", badge: release.versionTag },
      { id: 'specialists', label: 'SPECIALISTS' },
      { id: 'architecture', label: 'ARCHITECTURE' },
      { id: 'specs', label: 'SPECS & PRIVACY' },
      { id: 'benchmarks', label: 'BENCHMARKS' },
    ],
    [release.versionTag]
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
