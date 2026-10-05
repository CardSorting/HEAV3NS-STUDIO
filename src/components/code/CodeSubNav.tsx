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
  { id: 'showcase', label: 'INTERFACE' },
  { id: 'changelog', label: "WHAT'S NEW", badge: 'v0.1.0' },
  { id: 'specialists', label: 'SPECIALISTS' },
  { id: 'architecture', label: 'ARCHITECTURE' },
  { id: 'specs', label: 'SPECS & PRIVACY' },
  { id: 'benchmarks', label: 'BENCHMARKS' },
];

interface CodeSubNavProps {
  activeSection: string;
  onSelectSection: (id: string) => void;
  onOpenModal: () => void;
  platformLabel?: string;
}

export function CodeSubNav({
  activeSection,
  onSelectSection,
  onOpenModal,
  platformLabel = 'Apple Silicon',
}: CodeSubNavProps) {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky sub-nav once user scrolls past the top masthead
      setIsScrolled(window.scrollY > 120);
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
        {/* Brand & Mini Specs */}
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

        {/* Compact Right-Side Action Group */}
        <div className="store-subnav__actions">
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
    </nav>
  );
}
