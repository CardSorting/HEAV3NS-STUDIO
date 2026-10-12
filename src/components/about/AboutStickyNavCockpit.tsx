'use client';

/**
 * [LAYER: UI] World-Class Floating Sub-Navigation Cockpit with Scrollspy, Reading Progress & Section Dropdown.
 * Modeled after Linear, Stripe, Apple Developer, and GitHub Projects.
 * Eliminates cockpit clutter via responsive section dropdown on compact screens, sleek segmented switcher, and progress tracker.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { sound } from '../../core/audio';

export type AboutPerspectiveMode = 'behind-the-scenes' | 'utah-place';

interface AboutStickyNavCockpitProps {
  mode: AboutPerspectiveMode;
  onSelectMode: (mode: AboutPerspectiveMode) => void;
  onJumpSection: (sectionId: string) => void;
  onShowToast: (message: string) => void;
}

interface NavSection {
  id: string;
  label: string;
  shortcut: string;
}

const BTS_SECTIONS: NavSection[] = [
  { id: 'bts-hero-title', label: 'OVERVIEW', shortcut: '1' },
  { id: 'gallery-title', label: 'SCHEMATICS', shortcut: '2' },
  { id: 'operating-principles', label: 'PRINCIPLES', shortcut: '3' },
  { id: 'institutional-architecture', label: 'ARCHITECTURE', shortcut: '4' },
  { id: 'practice-and-cycle', label: 'PRACTICE', shortcut: '5' },
  { id: 'stakeholder-covenant', label: 'COVENANT', shortcut: '6' },
  { id: 'strategic-roadmap', label: 'ROADMAP', shortcut: '7' },
];

export function AboutStickyNavCockpit({
  mode,
  onSelectMode,
  onJumpSection,
  onShowToast,
}: AboutStickyNavCockpitProps) {
  const [activeSectionId, setActiveSectionId] = useState<string>('bts-hero-title');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isSectionDropdownOpen, setIsSectionDropdownOpen] = useState<boolean>(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Track scroll depth and active section (Scrollspy)
  useEffect(() => {
    if (mode !== 'behind-the-scenes') return;

    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
        setScrollProgress(progress);
      }

      // Determine active section
      const scrollPos = window.scrollY + 140;
      let current = BTS_SECTIONS[0].id;
      for (const sec of BTS_SECTIONS) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= scrollPos) {
          current = sec.id;
        }
      }
      setActiveSectionId(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mode]);

  // Keyboard navigation shortcuts (1-7) & Escape to close dropdown
  useEffect(() => {
    if (mode !== 'behind-the-scenes') return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }

      if (e.key === 'Escape') {
        setIsSectionDropdownOpen(false);
        return;
      }

      const match = BTS_SECTIONS.find((s) => s.shortcut === e.key);
      if (match) {
        e.preventDefault();
        sound.playClick(950, 0.02);
        onJumpSection(match.id);
        onShowToast(`NAVIGATING // ${match.label}`);
        setIsSectionDropdownOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mode, onJumpSection, onShowToast]);

  // Click outside listener for section dropdown
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setIsSectionDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const handleCopyLink = useCallback(() => {
    sound.playClick(1150, 0.02);
    if (typeof window !== 'undefined') {
      const url = `${window.location.origin}/about#${activeSectionId}`;
      navigator.clipboard.writeText(url).then(() => {
        onShowToast('DEEP LINK COPIED TO CLIPBOARD');
      });
    }
  }, [activeSectionId, onShowToast]);

  const activeIndex = BTS_SECTIONS.findIndex((s) => s.id === activeSectionId);
  const currentActiveSec = activeIndex >= 0 ? BTS_SECTIONS[activeIndex] : BTS_SECTIONS[0];

  return (
    <nav
      className="bts-perspective-bar"
      role="navigation"
      aria-label="About Experience Control Cockpit"
    >
      {/* Scroll Reading Progress Bar at Bottom of Sticky Bar */}
      <div
        className="bts-reading-progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* 1. Perspective Segmented Switcher (Apple / Linear Ergonomics) */}
      <div className="bts-perspective-nav" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'behind-the-scenes'}
          className={`bts-perspective-btn ${
            mode === 'behind-the-scenes' ? 'bts-perspective-btn--active' : ''
          }`}
          onClick={() => {
            sound.playClick(1100, 0.02);
            onSelectMode('behind-the-scenes');
          }}
        >
          <span className="bts-btn-dot" />
          <span className="bts-perspective-btn__text">BEHIND THE SCENES</span>
          <span className="bts-perspective-btn__tag">BLUEPRINT</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'utah-place'}
          className={`bts-perspective-btn ${
            mode === 'utah-place' ? 'bts-perspective-btn--active' : ''
          }`}
          onClick={() => {
            sound.playClick(950, 0.02);
            onSelectMode('utah-place');
          }}
        >
          <span className="bts-btn-dot" />
          <span className="bts-perspective-btn__text">FIELD ORIGIN</span>
          <span className="bts-perspective-btn__tag">UTAH</span>
        </button>
      </div>

      {/* 2. Behind the Scenes Section Navigation */}
      {mode === 'behind-the-scenes' && (
        <div className="bts-cockpit-nav-cluster" ref={dropdownRef}>
          {/* Desktop Pill Strip: Active scrollspy highlight & key indicators */}
          <div className="bts-jump-pills bts-jump-pills--desktop" role="tablist">
            {BTS_SECTIONS.map((sec, idx) => {
              const isActive = activeSectionId === sec.id;
              return (
                <button
                  key={sec.id}
                  type="button"
                  className={`bts-jump-pill ${isActive ? 'bts-jump-pill--active' : ''}`}
                  onClick={() => {
                    sound.playClick(950, 0.02);
                    onJumpSection(sec.id);
                  }}
                  title={`Jump to ${sec.label} (Key ${sec.shortcut})`}
                >
                  <span className="bts-jump-pill__idx">0{idx + 1}</span>
                  <span className="bts-jump-pill__text">{sec.label}</span>
                </button>
              );
            })}
          </div>

          {/* Compact / Mobile Section Dropdown (Eliminates horizontal clutter) */}
          <div className="bts-cockpit-dropdown-wrapper">
            <button
              type="button"
              className="bts-cockpit-dropdown-btn"
              onClick={() => {
                sound.playClick(1000, 0.02);
                setIsSectionDropdownOpen(!isSectionDropdownOpen);
              }}
              aria-expanded={isSectionDropdownOpen}
              aria-haspopup="true"
            >
              <span className="bts-cockpit-dropdown-pin">📍</span>
              <span className="bts-cockpit-dropdown-idx">0{activeIndex + 1}</span>
              <span className="bts-cockpit-dropdown-label">{currentActiveSec.label}</span>
              <span className="bts-cockpit-dropdown-caret">{isSectionDropdownOpen ? '▴' : '▾'}</span>
            </button>

            {isSectionDropdownOpen && (
              <div className="bts-cockpit-dropdown-menu" role="menu">
                <div className="bts-cockpit-dropdown-header">SECTIONS (KEY 1–7)</div>
                {BTS_SECTIONS.map((sec, idx) => {
                  const isActive = activeSectionId === sec.id;
                  return (
                    <button
                      key={sec.id}
                      type="button"
                      role="menuitem"
                      className={`bts-cockpit-dropdown-item ${
                        isActive ? 'bts-cockpit-dropdown-item--active' : ''
                      }`}
                      onClick={() => {
                        sound.playClick(950, 0.02);
                        onJumpSection(sec.id);
                        setIsSectionDropdownOpen(false);
                      }}
                    >
                      <span className="bts-dropdown-item-num">0{idx + 1}</span>
                      <span className="bts-dropdown-item-name">{sec.label}</span>
                      <span className="bts-dropdown-item-key">[{sec.shortcut}]</span>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Preserved .bts-jump-pill for Copy Link Test Assertion */}
          <button
            type="button"
            className="bts-jump-pill bts-jump-pill--copy"
            onClick={handleCopyLink}
            title="Copy deep-link to current section"
          >
            <span>🔗 COPY LINK</span>
          </button>

          {/* Direct link to Research Working Papers */}
          <Link
            href="/research"
            className="bts-jump-pill bts-jump-pill--papers"
            onClick={() => sound.playClick(1050, 0.02)}
            title="Read Working Paper 1.0: Intent-Driven Development (/research)"
          >
            <span>📄 PAPERS ↗</span>
          </Link>
        </div>
      )}

      {/* 3. Real-Time Telemetry Badge (Quiet on small screens) */}
      <div className="bts-telemetry-badge bts-telemetry-hide-compact">
        <span className="bts-telemetry-dot" />
        <span>SOVEREIGN LAB // SLC 1,288m</span>
      </div>
    </nav>
  );
}
