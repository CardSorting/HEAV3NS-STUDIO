'use client';

/** [LAYER: UI] HEAV3NS Institutional Amendments: World-Class Architecture & Navigation */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Link from 'next/link';
import './amendments.css';
import { AMENDMENT_I, AMENDMENT_II, AMENDMENTS, searchDoctrine } from '../../domain/amendments';
import { AmendmentReader } from './AmendmentReader';
import { AmendmentsOutlineRail } from './AmendmentsOutlineRail';
import { DoctrineSearchCockpit, type ViewMode } from './DoctrineSearchCockpit';
import { AmendmentsMobileDock } from './AmendmentsMobileDock';
import { DoctrineToast, type DoctrineToastMessage } from './DoctrineToast';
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

  const sectionRefs = useRef<Record<string, HTMLElement>>({});

  // Trigger toast notification
  const showToast = useCallback((message: string, icon = '✓') => {
    setToast({
      id: Date.now().toString(),
      icon,
      message,
    });
  }, []);

  // Compute matched articles count when searching
  const searchMatches = useMemo(() => {
    if (!searchQuery.trim()) return null;
    return searchDoctrine(searchQuery);
  }, [searchQuery]);

  const totalArticleCount = useMemo(() => {
    return AMENDMENT_I.articles.length + AMENDMENT_II.articles.length;
  }, []);

  const matchedArticleCount = useMemo(() => {
    if (!searchMatches) return totalArticleCount;
    return searchMatches.length;
  }, [searchMatches, totalArticleCount]);

  // Track Scroll Progress Percentage (0-100)
  useEffect(() => {
    const handleScroll = () => {
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      if (totalH > 0) {
        const p = Math.min(100, Math.max(0, (window.scrollY / totalH) * 100));
        setScrollProgress(p);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Track Intersection for Outline ScrollSpy
  useEffect(() => {
    const allArticleIds = [
      'amendment-1',
      ...AMENDMENT_I.articles.map((a) => a.id),
      'amendment-2',
      ...AMENDMENT_II.articles.map((a) => a.id),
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
    <main className="heav3ns-experience heav3ns-amendments-surface">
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
            <span className="telemetry-pill">11 ARTICLES CODIFIED</span>
            <span className="telemetry-pill">~4 MIN TOTAL READ</span>
          </div>
        </div>

        <h1 className="amendments-title">
          INSTITUTIONAL <span>AMENDMENTS</span>
        </h1>

        <p className="amendments-hero__lead">
          These amendments supplement the existing HEAV3NS institutional mandate and its thirty-year horizon.
          They formalize the distribution of computational agency beyond concentrated authority and codify the
          sovereignty of manifested action.
        </p>

        {/* Quick Directory Cards (Always accessible for rapid skimming) */}
        {!searchQuery && viewMode === 'all' && (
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
        />
      </section>

      {/* Dual Layout: Outline Rail + Reading Surface */}
      <div className="amendments-dual-layout" id="doctrine-content">
        {/* Sticky Desktop Outline Rail */}
        <AmendmentsOutlineRail
          activeSection={activeSection}
          onNavigate={scrollTo}
        />

        {/* Main Content Area */}
        <div className="amendments-content">
          {/* Amendment I */}
          {(viewMode === 'all' || viewMode === 'amendment-1') && (
            <AmendmentReader
              amendment={AMENDMENT_I}
              searchQuery={searchQuery}
              onToast={showToast}
            />
          )}

          {/* Amendment II */}
          {(viewMode === 'all' || viewMode === 'amendment-2') && (
            <AmendmentReader
              amendment={AMENDMENT_II}
              searchQuery={searchQuery}
              onToast={showToast}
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
                No articles matched "{searchQuery}". Try searching for "commons", "open source", "manifest", "gravity", or "agency".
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
    </main>
  );
}
