'use client';

/**
 * [LAYER: UI] World-Class Grouped Header Navigation for HEAV3NS.
 * Modeled after Stripe, Linear, Apple, OpenAI, and Vercel.
 * Eliminates navbar clutter via structured flyouts, prominent Research Papers standing,
 * direct 1-click action shortcuts, and an accessible mobile sheet drawer.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import { sound } from '../../core/audio';
import { type AboutPerspectiveMode } from './AboutStickyNavCockpit';

interface AboutMastheadProps {
  perspectiveMode: AboutPerspectiveMode;
  sceneTitle?: string;
  onOpenMobileMenu?: () => void;
}

type NavDropdownType = 'research' | 'doctrine' | 'code' | 'lab' | null;

export function AboutMasthead({
  perspectiveMode,
  sceneTitle,
}: AboutMastheadProps) {
  const [activeDropdown, setActiveDropdown] = useState<NavDropdownType>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const navRef = useRef<HTMLDivElement>(null);
  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const openTimestampRef = useRef<number>(0);

  const openDropdown = useCallback((menu: NavDropdownType) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    openTimestampRef.current = Date.now();
    setActiveDropdown(menu);
  }, []);

  const closeDropdownWithDelay = useCallback(() => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    leaveTimerRef.current = setTimeout(() => {
      setActiveDropdown(null);
      leaveTimerRef.current = null;
    }, 180);
  }, []);

  const toggleDropdown = useCallback((menu: NavDropdownType) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    sound.playClick(1000, 0.02);
    const timeSinceHover = Date.now() - openTimestampRef.current;
    setActiveDropdown((current) => {
      if (current === menu && timeSinceHover < 350) {
        return menu;
      }
      return current === menu ? null : menu;
    });
  }, []);

  const closeAll = useCallback(() => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);
  }, []);

  // Close dropdown on outside click or Escape
  useEffect(() => {
    const handleOutsideClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        closeAll();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAll();
      }
    };

    document.addEventListener('mousedown', handleOutsideClick);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      window.removeEventListener('keydown', handleKeyDown);
      if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);
    };
  }, [closeAll]);

  return (
    <header className="masthead masthead--with-cinematics bts-masthead-master" role="banner" ref={navRef}>
      {/* 1. Left: Sovereign Wordmark & Context Tag */}
      <div className="masthead__brand-group">
        <Link
          href="/"
          className="wordmark"
          aria-label="Return to HEAV3NS main surface"
          onClick={() => sound.playClick(900, 0.02)}
        >
          HEAV<span>3</span>NS
        </Link>
        <span className="masthead__slash" aria-hidden="true">∕</span>
        <span className="masthead__route-tag">
          {perspectiveMode === 'behind-the-scenes'
            ? 'ABOUT'
            : (sceneTitle ? sceneTitle.toUpperCase() : 'ORIGINS')}
        </span>
      </div>

      {/* 2. Center: Grouped Primary Navigation (Stripe / OpenAI / Linear Architecture) */}
      <nav className="bts-masthead-center-nav" aria-label="Main Navigation">
        {/* Exact Link for Cinematics: Always 1-click access */}
        <Link
          href="/cinematics"
          className="bts-header-nav-item bts-header-nav-item--cinematics"
          onClick={() => sound.playClick(1050, 0.02)}
        >
          CINEMATICS
        </Link>

        {/* 1. RESEARCH & PAPERS Group Flyout (Prominent First-Class Standing) */}
        <div
          className="bts-nav-dropdown-wrapper"
          onMouseEnter={() => openDropdown('research')}
          onMouseLeave={closeDropdownWithDelay}
        >
          <button
            type="button"
            className={`bts-header-nav-item bts-header-nav-btn bts-header-nav-item--research ${
              activeDropdown === 'research' ? 'bts-header-nav-item--active' : ''
            }`}
            aria-expanded={activeDropdown === 'research'}
            aria-haspopup="true"
            onClick={() => toggleDropdown('research')}
          >
            <span className="bts-nav-badge-pill">WP-001</span>
            <span>RESEARCH</span>
            <span className="bts-dropdown-caret" aria-hidden="true">
              {activeDropdown === 'research' ? '▴' : '▾'}
            </span>
          </button>

          {activeDropdown === 'research' && (
            <div
              className="bts-nav-flyout-menu bts-nav-flyout-menu--research"
              role="menu"
              onMouseEnter={() => openDropdown('research')}
              onMouseLeave={closeDropdownWithDelay}
            >
              <div className="bts-flyout-header">
                <span>WORKING PAPERS SERIES // PEER ARCHIVE</span>
                <span className="bts-flyout-header__badge">ACADEMIC</span>
              </div>

              {/* Featured Flagship Paper (WP-001) */}
              <Link
                href="/research"
                role="menuitem"
                className="bts-flyout-item bts-flyout-item--featured"
                onClick={() => {
                  sound.playClick(1150, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__badge-row">
                    <span className="bts-badge bts-badge--gold">WORKING PAPER 1.0</span>
                    <span className="bts-badge bts-badge--acid">ACTIVE</span>
                  </div>
                  <div className="bts-flyout-item__title">
                    <span>INTENT-DRIVEN DEVELOPMENT</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">
                    Computational Fabrication, Contracts & Artistic Use of HEAV3NS-CODE
                  </div>
                </div>
              </Link>

              {/* Ratified Monograph WP-002 (BROCWIN) */}
              <Link
                href="/research#wp-002"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1050, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__badge-row">
                    <span className="bts-badge bts-badge--cyan">WP-002 RATIFIED</span>
                    <span className="bts-badge">WASM RUNTIME</span>
                  </div>
                  <div className="bts-flyout-item__title">
                    <span>BROCWIN: THE ENVIRONMENT AS ARTIFACT</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">
                    Synthetic Compatibility Runtime, 440s Boot Telemetry & Curatorial Monograph
                  </div>
                </div>
              </Link>

              {/* Working Papers Catalog */}
              <Link
                href="/papers"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>WORKING PAPERS CATALOG</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">
                    Full repository of monographs and dispatches (WP-001 through WP-005)
                  </div>
                </div>
              </Link>

              {/* Fabrication Simulator */}
              <Link
                href="/research#simulator"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>FABRICATION SIMULATOR</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">
                    Interactive Prompt → Heat → Mold computational execution state machine
                  </div>
                </div>
              </Link>

              {/* Citation & BibTeX Generator */}
              <Link
                href="/research#citations"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>CITATION & BIBTEX GENERATOR</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">
                    Export academic citations in APA, IEEE, Chicago, Harvard & BibTeX
                  </div>
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* 2. Doctrine Group Flyout */}
        <div
          className="bts-nav-dropdown-wrapper"
          onMouseEnter={() => openDropdown('doctrine')}
          onMouseLeave={closeDropdownWithDelay}
        >
          <button
            type="button"
            className={`bts-header-nav-item bts-header-nav-btn ${
              activeDropdown === 'doctrine' ? 'bts-header-nav-item--active' : ''
            }`}
            aria-expanded={activeDropdown === 'doctrine'}
            aria-haspopup="true"
            onClick={() => toggleDropdown('doctrine')}
          >
            <span>DOCTRINE</span>
            <span className="bts-dropdown-caret" aria-hidden="true">
              {activeDropdown === 'doctrine' ? '▴' : '▾'}
            </span>
          </button>

          {activeDropdown === 'doctrine' && (
            <div
              className="bts-nav-flyout-menu"
              role="menu"
              onMouseEnter={() => openDropdown('doctrine')}
              onMouseLeave={closeDropdownWithDelay}
            >
              <div className="bts-flyout-header">
                <span>INSTITUTIONAL DOCTRINE</span>
                <span className="bts-flyout-header__badge">COVENANTS</span>
              </div>
              <Link
                href="/manifesto"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>MANIFESTO</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">11 Codices for Augmented Creative Intelligence</div>
                </div>
              </Link>
              <Link
                href="/amendments"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>AMENDMENTS I–III</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">Governing axioms on commons & manifested agency</div>
                </div>
              </Link>
              <Link
                href="/charter"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>PARTICIPANT CHARTER</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">Public participation covenants & curatorial conduct</div>
                </div>
              </Link>
              <Link
                href="/partnerships"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>PARTNERSHIPS POLICY</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">Commercial independence & institutional sponsor standards</div>
                </div>
              </Link>
              <Link
                href="/board"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1050, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span style={{ color: '#d4af37' }}>✦ BOARD OF DIRECTORS</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">Authorized operational leadership & delegated responsibilities</div>
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* 3. Systems & Code Group Flyout */}
        <div
          className="bts-nav-dropdown-wrapper"
          onMouseEnter={() => openDropdown('code')}
          onMouseLeave={closeDropdownWithDelay}
        >
          <button
            type="button"
            className={`bts-header-nav-item bts-header-nav-btn ${
              activeDropdown === 'code' ? 'bts-header-nav-item--active' : ''
            }`}
            aria-expanded={activeDropdown === 'code'}
            aria-haspopup="true"
            onClick={() => toggleDropdown('code')}
          >
            <span>SYSTEMS</span>
            <span className="bts-dropdown-caret" aria-hidden="true">
              {activeDropdown === 'code' ? '▴' : '▾'}
            </span>
          </button>

          {activeDropdown === 'code' && (
            <div
              className="bts-nav-flyout-menu"
              role="menu"
              onMouseEnter={() => openDropdown('code')}
              onMouseLeave={closeDropdownWithDelay}
            >
              <div className="bts-flyout-header">
                <span>DEVELOPER CLIENTS & TOOLS</span>
                <span className="bts-flyout-header__badge">SOFTWARE</span>
              </div>
              <Link
                href="/code"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>HEAV3NS-CODE</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">Desktop App Store & sovereign developer environment</div>
                </div>
              </Link>
              <Link
                href="/download"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>DIRECT DOWNLOADS</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">macOS DMG, Standalone ZIP, and Homebrew tap</div>
                </div>
              </Link>
              <Link
                href="/download#terminal"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>TERMINAL INSTALLER</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">curl -fsSL https://heav3ns.com/install.sh | bash</div>
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* 4. Lab & Residency Group Flyout */}
        <div
          className="bts-nav-dropdown-wrapper"
          onMouseEnter={() => openDropdown('lab')}
          onMouseLeave={closeDropdownWithDelay}
        >
          <button
            type="button"
            className={`bts-header-nav-item bts-header-nav-btn ${
              activeDropdown === 'lab' ? 'bts-header-nav-item--active' : ''
            }`}
            aria-expanded={activeDropdown === 'lab'}
            aria-haspopup="true"
            onClick={() => toggleDropdown('lab')}
          >
            <span>LAB & RESIDENCY</span>
            <span className="bts-dropdown-caret" aria-hidden="true">
              {activeDropdown === 'lab' ? '▴' : '▾'}
            </span>
          </button>

          {activeDropdown === 'lab' && (
            <div
              className="bts-nav-flyout-menu"
              role="menu"
              onMouseEnter={() => openDropdown('lab')}
              onMouseLeave={closeDropdownWithDelay}
            >
              <div className="bts-flyout-header">
                <span>SYNTHETIC RESIDENCY & AGENCY</span>
                <span className="bts-flyout-header__badge">AGENTS</span>
              </div>
              <Link
                href="/majo"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span style={{ color: 'var(--acid)' }}>✦ MAJO v2.0 AI CHAIR</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">Synthetic Resident & Executive Archivist</div>
                </div>
              </Link>
              <Link
                href="/board/majo"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1050, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span style={{ color: '#d4af37' }}>✦ MAJO (BOARD PROFILE)</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">Executive Chair & Synthetic Resident Dossier</div>
                </div>
              </Link>
              <Link
                href="/self-activate"
                role="menuitem"
                className="bts-flyout-item"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  closeAll();
                }}
              >
                <div className="bts-flyout-item__content">
                  <div className="bts-flyout-item__title">
                    <span>SELF-ACTIVATE</span>
                    <span className="bts-flyout-arrow">→</span>
                  </div>
                  <div className="bts-flyout-item__desc">Field guide to creative agency without permission</div>
                </div>
              </Link>
            </div>
          )}
        </div>
      </nav>

      {/* 3. Right: Fast Actions & CTA (Direct 1-Click Papers Access) */}
      <div className="bts-masthead-actions-right">
        {/* Direct 1-Click Papers Link: Familiar pattern mirroring Stripe Docs / OpenAI Research */}
        <Link
          href="/research"
          className="bts-header-nav-item bts-header-nav-item--papers-direct bts-nav-hide-mobile"
          onClick={() => sound.playClick(1050, 0.02)}
          title="Direct link to Working Papers library (/research)"
        >
          <span>PAPERS ↗</span>
        </Link>

        <Link
          href="/directory"
          className="bts-header-nav-item bts-header-nav-item--muted bts-nav-hide-mobile"
          onClick={() => sound.playClick(950, 0.02)}
          title="Search directory cockpit (/)"
        >
          <span>DIRECTORY ↗</span>
        </Link>

        <Link
          href="/contact"
          className="bts-header-cta-btn bts-nav-hide-mobile"
          onClick={() => sound.playClick(1050, 0.02)}
        >
          INQUIRE →
        </Link>

        {/* Mobile Menu Hamburger Toggle */}
        <button
          type="button"
          className="bts-mobile-menu-toggle"
          aria-label={isMobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMobileMenuOpen}
          onClick={() => {
            sound.playClick(1000, 0.02);
            setIsMobileMenuOpen(!isMobileMenuOpen);
          }}
        >
          {isMobileMenuOpen ? '✕' : '☰'}
        </button>
      </div>

      {/* 4. Mobile Sliding Drawer Sheet */}
      {isMobileMenuOpen && (
        <div className="bts-mobile-nav-sheet" role="dialog" aria-modal="true" aria-label="Mobile Navigation Drawer">
          <div className="bts-mobile-sheet-header">
            <div className="wordmark">
              HEAV<span>3</span>NS
            </div>
            <button
              type="button"
              className="bts-mobile-sheet-close"
              onClick={closeAll}
              aria-label="Close menu"
            >
              ✕
            </button>
          </div>

          <div className="bts-mobile-sheet-scroll">
            {/* Top Level: Flagship Media & About */}
            <div className="bts-mobile-nav-group">
              <span className="bts-mobile-group-label">FLAGSHIP MEDIA & ABOUT</span>
              <Link href="/cinematics" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>CINEMATICS VAULT</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/about" className="bts-mobile-nav-link bts-mobile-nav-link--active" onClick={closeAll}>
                <span>BEHIND THE SCENES // ABOUT</span>
                <span className="bts-mobile-arrow">✓</span>
              </Link>
            </div>

            {/* Dedicated Research & Working Papers Group */}
            <div className="bts-mobile-nav-group">
              <span className="bts-mobile-group-label">RESEARCH & WORKING PAPERS</span>
              <Link href="/research" className="bts-mobile-nav-link bts-mobile-nav-link--research" onClick={closeAll}>
                <div>
                  <div style={{ color: 'var(--bone)', fontWeight: 700 }}>WP-001: INTENT-DRIVEN DEVELOPMENT</div>
                  <div style={{ fontSize: '11px', color: 'var(--silver)', marginTop: '2px' }}>
                    Computational Fabrication & Behavioral Contracts
                  </div>
                </div>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/research#wp-002" className="bts-mobile-nav-link" onClick={closeAll}>
                <div>
                  <div style={{ color: 'var(--cyan)', fontWeight: 700 }}>WP-002: BROCWIN (THE ENVIRONMENT AS ARTIFACT)</div>
                  <div style={{ fontSize: '11px', color: 'var(--silver)', marginTop: '2px' }}>
                    Synthetic Compatibility Runtime & 440s Boot Telemetry
                  </div>
                </div>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/papers" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>WORKING PAPERS CATALOG (5 PAPERS)</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/research#simulator" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>INTERACTIVE FABRICATION SIMULATOR</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/research#citations" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>ACADEMIC CITATIONS & BIBTEX</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
            </div>

            {/* Doctrine & Covenants */}
            <div className="bts-mobile-nav-group">
              <span className="bts-mobile-group-label">DOCTRINE & COVENANTS</span>
              <Link href="/manifesto" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>MANIFESTO</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/amendments" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>AMENDMENTS I–III</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/charter" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>PARTICIPANT CHARTER</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/partnerships" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>PARTNERSHIPS POLICY</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/board" className="bts-mobile-nav-link" onClick={closeAll}>
                <span style={{ color: '#d4af37' }}>✦ BOARD OF DIRECTORS</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
            </div>

            {/* Systems & Tools */}
            <div className="bts-mobile-nav-group">
              <span className="bts-mobile-group-label">SYSTEMS & TOOLS</span>
              <Link href="/code" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>HEAV3NS-CODE APP</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/download" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>DIRECT DOWNLOADS</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/majo" className="bts-mobile-nav-link" onClick={closeAll}>
                <span style={{ color: 'var(--acid)' }}>✦ MAJO AI RESIDENT</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/board/majo" className="bts-mobile-nav-link" onClick={closeAll}>
                <span style={{ color: '#d4af37' }}>✦ MAJO (BOARD DOSSIER)</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
              <Link href="/self-activate" className="bts-mobile-nav-link" onClick={closeAll}>
                <span>SELF-ACTIVATE GUIDE</span>
                <span className="bts-mobile-arrow">→</span>
              </Link>
            </div>

            <div className="bts-mobile-sheet-footer">
              <Link href="/directory" className="bts-mobile-sheet-sub-link" onClick={closeAll}>
                <span>DIRECTORY & SITEMAP (41 NODES) ↗</span>
              </Link>
              <Link href="/contact" className="bts-header-cta-btn bts-header-cta-btn--full" onClick={closeAll}>
                INQUIRE // EXECUTIVE DESK →
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
