'use client';

/** [LAYER: UI] HEAV3NS Institutional Amendments: World-Class Architecture & Navigation */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Link from 'next/link';
import './amendments.css';
import { AMENDMENT_I, AMENDMENT_II, AMENDMENT_III, AMENDMENTS, searchDoctrine, type AmendmentArticle } from '../../domain/amendments';
import { AmendmentReader } from './AmendmentReader';
import { AmendmentsOutlineRail } from './AmendmentsOutlineRail';
import { DoctrineSearchCockpit, type ViewMode } from './DoctrineSearchCockpit';
import { AmendmentsMobileDock } from './AmendmentsMobileDock';
import { DoctrineToast, type DoctrineToastMessage } from './DoctrineToast';
import { AmendmentsCommandPalette } from './AmendmentsCommandPalette';
import { AmendmentsCitationModal } from './AmendmentsCitationModal';
import { AmendmentsShortcutsModal } from './AmendmentsShortcutsModal';
import { AmendmentsStickyBar } from './AmendmentsStickyBar';
import { DoctrineSegmentedNav } from '../navigation/DoctrineSegmentedNav';
import { NoiseOverlay } from '../primitives/NoiseOverlay';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

export function AmendmentsPageClient() {
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSection, setActiveSection] = useState<string>('amendment-1');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [toast, setToast] = useState<DoctrineToastMessage | null>(null);

  // World-class UX & Ergonomics States
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isCitationOpen, setIsCitationOpen] = useState(false);
  const [citationArticle, setCitationArticle] = useState<AmendmentArticle | null>(null);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isFocusMode, setIsFocusMode] = useState(false);
  const [isStickyBarVisible, setIsStickyBarVisible] = useState(false);
  const [typographyScale, setTypographyScale] = useState<'standard' | 'comfortable' | 'spacious'>('standard');
  const [isAudioEnabled, setIsAudioEnabled] = useState(sound.enabled);

  const sectionRefs = useRef<Record<string, HTMLElement>>({});

  // Trigger toast notification
  const showToast = useCallback((message: string, icon = '✓') => {
    setToast({
      id: Date.now().toString(),
      icon,
      message,
    });
  }, []);

  const openCitationModal = useCallback((article?: AmendmentArticle) => {
    setCitationArticle(article || null);
    setIsCitationOpen(true);
  }, []);

  const toggleFocusMode = useCallback(() => {
    sound.playClick(1150, 0.02);
    setIsFocusMode((prev) => {
      const next = !prev;
      showToast(next ? 'Entered Distraction-Free Focus Mode' : 'Exited Focus Mode', '⛶');
      return next;
    });
  }, [showToast]);

  const cycleTypography = useCallback(() => {
    sound.playClick(1050, 0.02);
    setTypographyScale((prev) => {
      if (prev === 'standard') {
        showToast('Typography: Comfortable Reading (+12%)', 'A');
        return 'comfortable';
      }
      if (prev === 'comfortable') {
        showToast('Typography: Spacious Reading (+25%)', 'A');
        return 'spacious';
      }
      showToast('Typography: Standard Canonical (100%)', 'A');
      return 'standard';
    });
  }, [showToast]);

  const toggleAudio = useCallback(() => {
    const next = sound.toggle();
    setIsAudioEnabled(next);
    showToast(next ? 'Audio Synthesizer: Active' : 'Audio Synthesizer: Muted', next ? '🔊' : '🔇');
  }, [showToast]);

  const copyCodex = useCallback(
    (codexNum: 1 | 2 | 3 | 'all') => {
      sound.playClick(1100, 0.02);
      let text = '';
      if (codexNum === 'all') {
        text = AMENDMENTS.map((amd) => {
          let amdText = `${amd.title}\n${amd.subtitle || ''}\n${amd.date} · ${amd.status}\n\n`;
          if (amd.preamble) amdText += amd.preamble.join('\n\n') + '\n\n';
          amd.articles.forEach((art) => {
            amdText += `Article ${art.roman} — ${art.title}\n${art.paragraphs.join('\n\n')}\n\n`;
          });
          if (amd.ratification) {
            amdText += `Ratification:\n${amd.ratification.principles.join('\n')}\n${amd.ratification.closingInjunction}\n${amd.ratification.signoff}\n`;
          }
          return amdText;
        }).join('\n==============================\n\n');
        showToast('Copied full 17-article Institutional Codex to clipboard', '✓');
      } else {
        const amd = AMENDMENTS[codexNum - 1];
        if (amd) {
          text = `${amd.title}\n${amd.subtitle || ''}\n${amd.date} · ${amd.status}\n\n`;
          if (amd.preamble) text += amd.preamble.join('\n\n') + '\n\n';
          amd.articles.forEach((art) => {
            text += `Article ${art.roman} — ${art.title}\n${art.paragraphs.join('\n\n')}\n\n`;
          });
          if (amd.ratification) {
            text += `Ratification:\n${amd.ratification.principles.join('\n')}\n${amd.ratification.closingInjunction}\n${amd.ratification.signoff}\n`;
          }
          showToast(`Copied verbatim text of ${amd.shortTitle}`, '✓');
        }
      }
      if (text) {
        navigator.clipboard.writeText(text.trim()).catch(() => {});
      }
    },
    [showToast]
  );

  const scrollToTop = useCallback(() => {
    sound.playClick(1000, 0.02);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Compute matched articles count when searching
  const searchMatches = useMemo(() => {
    if (!searchQuery.trim()) return null;
    return searchDoctrine(searchQuery);
  }, [searchQuery]);

  const totalArticleCount = useMemo(() => {
    return AMENDMENT_I.articles.length + AMENDMENT_II.articles.length + AMENDMENT_III.articles.length;
  }, []);

  const matchedArticleCount = useMemo(() => {
    if (!searchMatches) return totalArticleCount;
    return searchMatches.length;
  }, [searchMatches, totalArticleCount]);

  // Track Scroll Progress Percentage (0-100) & Sticky Bar Visibility
  useEffect(() => {
    const handleScroll = () => {
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      if (totalH > 0) {
        const p = Math.min(100, Math.max(0, (window.scrollY / totalH) * 100));
        setScrollProgress(p);
      }
      setIsStickyBarVisible(window.scrollY > 280);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Global Keyboard Navigation Shortcuts
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInput =
        activeEl instanceof HTMLInputElement ||
        activeEl instanceof HTMLTextAreaElement ||
        activeEl instanceof HTMLSelectElement;

      // ⌘K or Ctrl+K or / (outside inputs) -> Open Spotlight Command Palette
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsPaletteOpen(true);
        return;
      }
      if (!isInput && e.key === '/') {
        e.preventDefault();
        setIsPaletteOpen(true);
        return;
      }

      // If any modal is open, let the modal handle Esc, etc.
      if (isPaletteOpen || isCitationOpen || isShortcutsOpen) {
        return;
      }

      if (isInput) return;

      if (e.key === '?') {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        setIsShortcutsOpen(true);
      } else if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setIsCitationOpen(true);
      } else if (e.key.toLowerCase() === 'f') {
        e.preventDefault();
        toggleFocusMode();
      } else if (e.key.toLowerCase() === 't') {
        e.preventDefault();
        cycleTypography();
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        toggleAudio();
      } else if (e.key === '0') {
        e.preventDefault();
        sound.playClick(900, 0.02);
        setViewMode('all');
      } else if (e.key === '1') {
        e.preventDefault();
        sound.playClick(950, 0.02);
        setViewMode('amendment-1');
        scrollTo('amendment-1');
      } else if (e.key === '2') {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        setViewMode('amendment-2');
        scrollTo('amendment-2');
      } else if (e.key === '3') {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setViewMode('amendment-3');
        scrollTo('amendment-3');
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [isPaletteOpen, isCitationOpen, isShortcutsOpen, toggleFocusMode, cycleTypography, toggleAudio]);

  // Track Intersection for Outline ScrollSpy
  useEffect(() => {
    const allArticleIds = [
      'amendment-1',
      ...AMENDMENT_I.articles.map((a) => a.id),
      'amendment-2',
      ...AMENDMENT_II.articles.map((a) => a.id),
      'amendment-3',
      ...AMENDMENT_III.articles.map((a) => a.id),
    ];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveSection(visible.target.id);
        }
      },
      { threshold: [0.15, 0.4, 0.75], rootMargin: '0px 0px -40px 0px' }
    );

    allArticleIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        sectionRefs.current[id] = el;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [viewMode, searchQuery]);

  // Check URL hash on initial mount
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      setTimeout(() => {
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          setActiveSection(hash);
        }
      }, 300);
    }
  }, []);

  const scrollTo = (id: string) => {
    sound.playClick(1000, 0.02);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
      setActiveSection(id);
    }
  };

  return (
    <main
      className={`heav3ns-experience heav3ns-amendments-surface ${
        isFocusMode ? 'heav3ns-amendments-surface--focus' : ''
      } typography-scale--${typographyScale}`}
    >
      <a className="skip-link" href="#doctrine-content">
        Skip to Amendments
      </a>

      {/* Global Reading Progress Line */}
      <div
        className="doctrine-progress-line"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Persistent Analog Texture */}
      <NoiseOverlay />

      {/* Apple / Stripe-style Sticky Reading Context Bar */}
      <AmendmentsStickyBar
        isVisible={isStickyBarVisible}
        activeSection={activeSection}
        viewMode={viewMode}
        onSelectViewMode={setViewMode}
        scrollProgress={scrollProgress}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
        onOpenCitation={() => openCitationModal()}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onToggleFocusMode={toggleFocusMode}
        isFocusMode={isFocusMode}
        onCycleTypography={cycleTypography}
        typographyScale={typographyScale}
        isAudioEnabled={isAudioEnabled}
        onToggleAudio={toggleAudio}
        onScrollToTop={scrollToTop}
      />

      {/* World-Class Masthead with Unified Doctrine Segmented Control */}
      <header className="masthead" role="banner">
        <div className="masthead__brand-group">
          <Link
            href="/"
            className="wordmark"
            aria-label="Return to HEAV3NS main surface"
            onClick={() => sound.playClick(900, 0.02)}
          >
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash">∕</span>
          <span className="masthead__route-tag">AMENDMENTS</span>
        </div>

        {/* Central Segmented Doctrine Control */}
        <div className="masthead__status" style={{ padding: 0 }}>
          <DoctrineSegmentedNav activeDoc="amendments" />
        </div>

        <div className="masthead__actions">
          <span className="masthead__reading-metric">{Math.round(scrollProgress)}% READ</span>
          <Link
            href="/majo"
            className="masthead__nav-link masthead__nav-link--accent"
            onClick={() => sound.playClick(1200, 0.02)}
            title="MAJO v2.0 AI-Powered Synthetic Resident & Chief Archivist"
          >
            ✦ MAJO AI
          </Link>
          <Link
            href="/manifesto"
            className="masthead__nav-link"
            onClick={() => sound.playClick(950, 0.02)}
          >
            ← MANIFESTO
          </Link>
          <Link
            href="/charter"
            className="masthead__nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
          >
            CHARTER →
          </Link>
          <Link
            href="/self-activate"
            className="masthead__nav-link masthead__nav-link--accent"
            onClick={() => sound.playClick(1050, 0.02)}
          >
            SELF-ACTIVATE →
          </Link>
          <Link
            href="/about"
            className="masthead__nav-link"
            onClick={() => sound.playClick(950, 0.02)}
          >
            ORIGIN ∕∕ UTAH →
          </Link>
          <Link
            href="/"
            className="masthead__nav-link"
            onClick={() => sound.playClick(900, 0.02)}
          >
            THE WORLD →
          </Link>
        </div>
      </header>

      {/* Monumental Hero Header */}
      <section className="amendments-hero" id="overview">
        <div className="amendments-hero__breadcrumbs">
          <Link href="/">HEAV3NS</Link>
          <span>∕</span>
          <Link href="/manifesto">MANIFESTO</Link>
          <span>∕</span>
          <span style={{ color: 'var(--acid)' }}>INSTITUTIONAL AMENDMENTS</span>
        </div>

        <div className="amendments-hero__meta-bar">
          <ArchivalBadge serial="H3-DOC-002" classification="SOVEREIGN DOCTRINE" variant="barcode" accent />
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="telemetry-pill">RATIFIED OCT 9, 2026</span>
            <span className="telemetry-pill">17 ARTICLES CODIFIED</span>
            <span className="telemetry-pill">~6 MIN TOTAL READ</span>
          </div>
        </div>

        <h1 className="amendments-title">
          INSTITUTIONAL <span>AMENDMENTS</span>
        </h1>

        <p className="amendments-hero__lead">
          These amendments supplement the existing HEAV3NS institutional mandate and its thirty-year horizon.
          They formalize the distribution of computational agency beyond concentrated authority, codify the
          sovereignty of manifested action, and protect the authentic integrity of institutional identity.
        </p>

        {/* Quick Directory Cards (Always accessible for rapid skimming) */}
        {!isFocusMode && !searchQuery && viewMode === 'all' && (
          <div className="amendments-deck" id="amendments-deck" role="region" aria-label="Amendment Directory">
            {/* Card 1 */}
            <a
              href="#amendment-1"
              className="amendment-card"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('amendment-1');
              }}
            >
              <div>
                <div className="amendment-card__head">
                  <span className="amendment-card__badge">AMENDMENT 01 ∕∕ 5 ARTICLES</span>
                  <span className="amendment-card__roman">I</span>
                </div>
                <h2 className="amendment-card__title">
                  The Rebellion Against Concentrated Gravity
                </h2>
                <div className="amendments-card__meta-strip">
                  <span>~2 MIN READ</span>
                  <span>·</span>
                  <span>480 WORDS</span>
                  <span>·</span>
                  <span>OCT 09, 2026</span>
                </div>
                <p className="amendment-card__desc">
                  {AMENDMENT_I.summary}
                </p>
                <div className="amendment-card__quote">
                  "{AMENDMENT_I.axiom}"
                </div>
              </div>
              <div className="amendment-card__action">
                <span>JUMP TO CODEX I</span>
                <span>───────→</span>
              </div>
            </a>

            {/* Card 2 */}
            <a
              href="#amendment-2"
              className="amendment-card amendment-card--two"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('amendment-2');
              }}
            >
              <div>
                <div className="amendment-card__head">
                  <span className="amendment-card__badge">AMENDMENT 02 ∕∕ 6 ARTICLES</span>
                  <span className="amendment-card__roman">II</span>
                </div>
                <h2 className="amendment-card__title">
                  The Doctrine of Manifested Agency
                </h2>
                <div className="amendments-card__meta-strip">
                  <span>~2 MIN READ</span>
                  <span>·</span>
                  <span>420 WORDS</span>
                  <span>·</span>
                  <span>FINAL CONVERGENCE</span>
                </div>
                <p className="amendment-card__desc">
                  {AMENDMENT_II.summary}
                </p>
                <div className="amendment-card__quote">
                  "{AMENDMENT_II.axiom}"
                </div>
              </div>
              <div className="amendment-card__action">
                <span>JUMP TO CODEX II</span>
                <span>───────→</span>
              </div>
            </a>

            {/* Card 3 */}
            <a
              href="#amendment-3"
              className="amendment-card amendment-card--three"
              onClick={(e) => {
                e.preventDefault();
                scrollTo('amendment-3');
              }}
            >
              <div>
                <div className="amendment-card__head">
                  <span className="amendment-card__badge">AMENDMENT 03 ∕∕ 6 ARTICLES</span>
                  <span className="amendment-card__roman">III</span>
                </div>
                <h2 className="amendment-card__title">
                  The Integrity of Institutional Identity
                </h2>
                <div className="amendments-card__meta-strip">
                  <span>~2 MIN READ</span>
                  <span>·</span>
                  <span>360 WORDS</span>
                  <span>·</span>
                  <span>REVISED GOVERNING TEXT</span>
                </div>
                <p className="amendment-card__desc">
                  {AMENDMENT_III.summary}
                </p>
                <div className="amendment-card__quote">
                  "{AMENDMENT_III.axiom}"
                </div>
              </div>
              <div className="amendment-card__action">
                <span>JUMP TO CODEX III</span>
                <span>───────→</span>
              </div>
            </a>
          </div>
        )}

        {/* Real-time Search Cockpit & View Mode Switcher */}
        <DoctrineSearchCockpit
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          viewMode={viewMode}
          onViewModeChange={setViewMode}
          matchCount={matchedArticleCount}
          totalArticles={totalArticleCount}
          onOpenCommandPalette={() => setIsPaletteOpen(true)}
        />
      </section>

      {/* Dual Layout: Outline Rail + Reading Surface */}
      <div
        className={`amendments-dual-layout ${
          isFocusMode ? 'amendments-dual-layout--focus' : ''
        }`}
        id="doctrine-content"
      >
        {/* Sticky Desktop Outline Rail (Hidden in Focus Mode) */}
        {!isFocusMode && (
          <AmendmentsOutlineRail
            activeSection={activeSection}
            onNavigate={scrollTo}
          />
        )}

        {/* Main Content Area */}
        <div className="amendments-content">
          {/* Amendment I */}
          {(viewMode === 'all' || viewMode === 'amendment-1') && (
            <AmendmentReader
              amendment={AMENDMENT_I}
              searchQuery={searchQuery}
              onToast={showToast}
              onOpenCitation={openCitationModal}
            />
          )}

          {/* Amendment II */}
          {(viewMode === 'all' || viewMode === 'amendment-2') && (
            <AmendmentReader
              amendment={AMENDMENT_II}
              searchQuery={searchQuery}
              onToast={showToast}
              onOpenCitation={openCitationModal}
            />
          )}

          {/* Amendment III */}
          {(viewMode === 'all' || viewMode === 'amendment-3') && (
            <AmendmentReader
              amendment={AMENDMENT_III}
              searchQuery={searchQuery}
              onToast={showToast}
              onOpenCitation={openCitationModal}
            />
          )}

          {/* Empty state when filtering yields 0 matches */}
          {searchQuery && matchedArticleCount === 0 && (
            <div style={{ textAlign: 'center', padding: '64px 20px', background: 'rgba(15, 17, 14, 0.7)', borderRadius: '8px', border: '1px solid var(--line-mid)' }}>
              <span style={{ fontSize: '32px', display: 'block', marginBottom: '12px' }}>🔍</span>
              <h3 style={{ font: '750 24px var(--display)', color: 'var(--bone)', textTransform: 'uppercase', margin: '0 0 8px' }}>
                No matching articles found
              </h3>
              <p style={{ color: 'var(--silver)', fontSize: '14px', margin: '0 0 20px' }}>
                No articles matched "{searchQuery}". Try searching for "commons", "open source", "manifest", "gravity", "identity", "provenance", or "agency".
              </p>
              <button
                type="button"
                className="amendment-copy-btn"
                onClick={() => setSearchQuery('')}
              >
                CLEAR FILTER [ESC]
              </button>
            </div>
          )}

          {/* Reciprocal Gateway Footers */}
          <section className="amendments-gateways" aria-label="Related Surfaces">
            <Link
              href="/manifesto"
              className="amendments-gateway-card"
              onClick={() => {
                sound.playClick(1000, 0.02);
              }}
            >
              <div>
                <span className="amendments-gateway-card__step">DOC-001</span>
                <strong className="amendments-gateway-card__title">
                  THE HEAV3NS MANIFESTO
                </strong>
                <p className="amendments-gateway-card__desc">
                  The 11 foundational codices for Augmented Creative Intelligence and the creative world.
                </p>
              </div>
              <span className="amendments-gateway-card__arrow">READ MANIFESTO →</span>
            </Link>

            <Link
              href="/self-activate"
              className="amendments-gateway-card"
              onClick={() => {
                sound.playClick(1050, 0.02);
              }}
            >
              <div>
                <span className="amendments-gateway-card__step">ACTION</span>
                <strong className="amendments-gateway-card__title">
                  SELF-ACTIVATE
                </strong>
                <p className="amendments-gateway-card__desc">
                  Name your first act. We do not wait to be chosen. Take up the responsibility.
                </p>
              </div>
              <span className="amendments-gateway-card__arrow">ACTIVATE NOW →</span>
            </Link>

            <Link
              href="/"
              className="amendments-gateway-card"
              onClick={() => {
                sound.playClick(950, 0.02);
              }}
            >
              <div>
                <span className="amendments-gateway-card__step">SURFACE 01</span>
                <strong className="amendments-gateway-card__title">
                  THE LIVING WORLD
                </strong>
                <p className="amendments-gateway-card__desc">
                  Encounter the lab's software, media, agents, and physical artifacts.
                </p>
              </div>
              <span className="amendments-gateway-card__arrow">ENTER WORLD →</span>
            </Link>
          </section>

          {/* Archival Signoff Bar */}
          <div style={{ marginTop: '64px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
            <ArchivalBadge serial="H3-AMENDMENTS-CANONICAL" classification="PERMANENT RECORD" variant="barcode" />
            <div style={{ font: '600 12px var(--mono)', color: 'var(--ash)', textAlign: 'right' }}>
              <span>SALT LAKE CITY · UTAH · EARTH · 2026</span>
            </div>
            <ArchivalBadge serial="OCT-09-2026" classification="VERIFIED DOCTRINE" variant="stamp" />
          </div>
        </div>
      </div>

      {/* Mobile Drawer Quick Jump Dock */}
      <AmendmentsMobileDock
        activeSection={activeSection}
        onNavigate={scrollTo}
      />

      {/* Tactile Notification Toast */}
      <DoctrineToast toast={toast} onDismiss={() => setToast(null)} />

      {/* Raycast / Linear Spotlight Command Palette (⌘K or /) */}
      <AmendmentsCommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectViewMode={setViewMode}
        onScrollTo={scrollTo}
        onOpenCitation={openCitationModal}
        onCopyCodex={copyCodex}
        onToggleFocusMode={toggleFocusMode}
        isFocusMode={isFocusMode}
      />

      {/* Institutional Legal & Academic Citation Generator Modal (C) */}
      <AmendmentsCitationModal
        isOpen={isCitationOpen}
        onClose={() => setIsCitationOpen(false)}
        initialArticle={citationArticle}
        onToast={showToast}
      />

      {/* Power-User Keyboard Navigation Shortcuts Guide Modal (?) */}
      <AmendmentsShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />
    </main>
  );
}
