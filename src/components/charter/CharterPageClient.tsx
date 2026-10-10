'use client';

/** [LAYER: UI] HEAV3NS Charter Page Client: World-Class Architecture, Navigation & Reading Ergonomics */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Link from 'next/link';
import './charter.css';
import '../amendments/amendments.css';
import {
  CHARTER_DATA,
  CHARTER_ARTICLES,
  CHARTER_CATEGORIES,
  searchCharter,
  getArticlesByCategory,
  type CharterArticle,
  type CharterCategory,
} from '../../domain/charter';
import { CharterReader } from './CharterReader';
import { CharterOutlineRail } from './CharterOutlineRail';
import { CharterSearchCockpit } from './CharterSearchCockpit';
import { CharterMobileDock } from './CharterMobileDock';
import { CharterStickyBar } from './CharterStickyBar';
import { CharterCommandPalette } from './CharterCommandPalette';
import { CharterCitationModal } from './CharterCitationModal';
import { CharterShortcutsModal } from './CharterShortcutsModal';
import { DoctrineToast, type DoctrineToastMessage } from '../amendments/DoctrineToast';
import { DoctrineSegmentedNav, type DoctrineDocType } from '../navigation/DoctrineSegmentedNav';
import { NoiseOverlay } from '../primitives/NoiseOverlay';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

interface CharterPageClientProps {
  initialCategory?: 'all' | CharterCategory;
  navActiveDoc?: DoctrineDocType;
  customTitle?: string;
  customSubtitle?: string;
  personaBriefing?: {
    badge: string;
    headline: string;
    text: string;
    keyAxiom: string;
    focusArticleId: string;
  };
}

export function CharterPageClient({
  initialCategory = 'all',
  navActiveDoc = 'charter',
  customTitle,
  customSubtitle,
  personaBriefing,
}: CharterPageClientProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CharterCategory>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeSection, setActiveSection] = useState<string>('preamble');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [isStickyVisible, setIsStickyVisible] = useState<boolean>(false);
  const [isZenMode, setIsZenMode] = useState<boolean>(false);
  const [isPaletteOpen, setIsPaletteOpen] = useState<boolean>(false);
  const [isCitationOpen, setIsCitationOpen] = useState<boolean>(false);
  const [citationArticle, setCitationArticle] = useState<CharterArticle | null>(null);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<DoctrineToastMessage | null>(null);

  const sectionRefs = useRef<Record<string, HTMLElement>>({});

  const showToast = useCallback((message: string, icon = '✓') => {
    setToast({
      id: Date.now().toString(),
      icon,
      message,
    });
  }, []);

  // Filter articles based on category and search query
  const displayedArticles = useMemo(() => {
    let result = getArticlesByCategory(selectedCategory);
    if (searchQuery.trim()) {
      const searchMatches = searchCharter(searchQuery);
      result = result.filter((a) => searchMatches.some((m) => m.id === a.id));
    }
    return result;
  }, [selectedCategory, searchQuery]);

  // Track Reading Scroll Progress & Sticky Bar threshold
  useEffect(() => {
    const handleScroll = () => {
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      if (totalH > 0) {
        const p = Math.min(100, Math.max(0, (window.scrollY / totalH) * 100));
        setScrollProgress(p);
      }
      setIsStickyVisible(window.scrollY > 380);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // IntersectionObserver for active section tracking
  useEffect(() => {
    const sectionIds = [
      'preamble',
      ...CHARTER_ARTICLES.map((a) => a.id),
      'institutional-covenant',
      'final-declaration',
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
      { threshold: [0.08, 0.35, 0.7], rootMargin: '0px 0px -40px 0px' }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        sectionRefs.current[id] = el;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [selectedCategory, searchQuery]);

  // Deep-linking hash check on mount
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

  const scrollTo = useCallback((id: string) => {
    sound.playClick(1000, 0.02);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
      setActiveSection(id);
    }
  }, []);

  const scrollToTop = useCallback(() => {
    sound.playClick(900, 0.02);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard navigation & global shortcuts (J/K, 1-4, F, C, ?, Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in form inputs
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        if (e.key === 'Escape') {
          (e.target as HTMLElement).blur();
          if (isPaletteOpen) {
            setIsPaletteOpen(false);
          }
        }
        return;
      }

      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsPaletteOpen(true);
      } else if (e.key === '/') {
        e.preventDefault();
        setIsPaletteOpen(true);
      } else if (e.key === '?') {
        e.preventDefault();
        setIsShortcutsOpen((prev) => !prev);
      } else if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        setIsZenMode((prev) => !prev);
        sound.playClick(1150, 0.02);
        showToast(isZenMode ? 'Exited Focus Mode' : 'Entered Zen Focus Mode', '👁️');
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault();
        const activeArt = CHARTER_ARTICLES.find((a) => a.id === activeSection);
        setCitationArticle(activeArt || null);
        setIsCitationOpen(true);
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        const url = `${window.location.origin}/charter#${activeSection}`;
        navigator.clipboard.writeText(url);
        showToast(`Copied permalink for #${activeSection}`, '🔗');
      } else if (e.key === '1') {
        setSelectedCategory('all');
        sound.playClick(900, 0.02);
      } else if (e.key === '2') {
        setSelectedCategory('partnerships');
        sound.playClick(950, 0.02);
      } else if (e.key === '3') {
        setSelectedCategory('artist-policy');
        sound.playClick(1000, 0.02);
      } else if (e.key === '4') {
        setSelectedCategory('conduct');
        sound.playClick(1050, 0.02);
      } else if (e.key === 'j' || e.key === 'J') {
        // Next article
        e.preventDefault();
        const currentIdx = CHARTER_ARTICLES.findIndex((a) => a.id === activeSection);
        if (currentIdx >= 0 && currentIdx < CHARTER_ARTICLES.length - 1) {
          scrollTo(CHARTER_ARTICLES[currentIdx + 1].id);
        } else if (activeSection === 'preamble' && CHARTER_ARTICLES.length > 0) {
          scrollTo(CHARTER_ARTICLES[0].id);
        }
      } else if (e.key === 'k' || e.key === 'K') {
        // Previous article
        e.preventDefault();
        const currentIdx = CHARTER_ARTICLES.findIndex((a) => a.id === activeSection);
        if (currentIdx > 0) {
          scrollTo(CHARTER_ARTICLES[currentIdx - 1].id);
        } else if (currentIdx === 0) {
          scrollTo('preamble');
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, isZenMode, scrollTo, showToast]);

  const copyFullCharter = async () => {
    sound.playClick(1100, 0.02);
    let full = `${CHARTER_DATA.title}\n`;
    full += `${CHARTER_DATA.subtitle}\n`;
    full += `${CHARTER_DATA.leadThesis}\n\n`;

    full += `Preamble\n${CHARTER_DATA.preamble.paragraphs.join('\n\n')}\n`;
    full += `${CHARTER_DATA.preamble.axiom}\n\n---\n\n`;

    CHARTER_ARTICLES.forEach((art) => {
      full += `Article ${art.roman} — ${art.title}\n`;
      full += `${art.paragraphs.join('\n\n')}\n`;
      if (art.listItems) {
        full += art.listItems.map((li, idx) => `${idx + 1}. ${li}`).join('\n') + '\n';
      }
      if (art.paragraphsAfter) {
        full += art.paragraphsAfter.join('\n\n') + '\n';
      }
      if (art.keyAxiom) {
        full += `\nAxiom: ${art.keyAxiom}\n`;
      }
      if (art.closingNote) {
        full += `${art.closingNote}\n`;
      }
      full += '\n';
    });

    full += `---\n\n${CHARTER_DATA.covenant.title}\n\n`;
    full += `${CHARTER_DATA.covenant.paragraphs.join('\n\n')}\n\n`;
    full += `${CHARTER_DATA.covenant.keyAxioms.join('\n')}\n\n`;
    full += `${CHARTER_DATA.covenant.closingThesis}\n\n`;
    full += `Final Declaration\n\n`;
    full += `${CHARTER_DATA.covenant.finalDeclaration.join('\n')}\n\n`;
    full += `${CHARTER_DATA.covenant.signoff}\n`;

    try {
      await navigator.clipboard.writeText(full.trim());
      showToast('Copied full text of the Charter to clipboard', '✓');
    } catch {
      showToast('Failed to copy charter text', '✕');
    }
  };

  const handleOpenCitationForArticle = (article?: CharterArticle) => {
    setCitationArticle(article || null);
    setIsCitationOpen(true);
  };

  return (
    <main
      className={`heav3ns-experience heav3ns-charter-surface ${
        isZenMode ? 'heav3ns-charter-surface--zen' : ''
      }`}
    >
      <a className="skip-link" href="#charter-content">
        Skip to Charter text
      </a>

      {/* Global Reading Progress Line */}
      <div
        className="charter-progress-line"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      <NoiseOverlay />

      {/* World-Class Masthead with Segmented Control */}
      {!isZenMode && (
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
            <span className="masthead__route-tag">CHARTER</span>
          </div>

          {/* Central Segmented Doctrine Control */}
          <div className="masthead__status" style={{ padding: 0 }}>
            <DoctrineSegmentedNav activeDoc={navActiveDoc} />
          </div>

          <div className="masthead__actions">
            <button
              type="button"
              className="masthead-spotlight-btn"
              onClick={() => setIsPaletteOpen(true)}
              title="Open Spotlight Command Palette (⌘K)"
              aria-label="Open Command Palette"
            >
              <span className="spotlight-icon">🔍</span>
              <span className="spotlight-label">SEARCH</span>
              <kbd className="spotlight-kbd">⌘K</kbd>
            </button>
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
              MANIFESTO →
            </Link>
            <Link
              href="/amendments"
              className="masthead__nav-link"
              onClick={() => sound.playClick(950, 0.02)}
            >
              AMENDMENTS →
            </Link>
            <Link
              href="/contact"
              className="masthead__nav-link masthead__nav-link--accent"
              onClick={() => sound.playClick(1050, 0.02)}
            >
              CONTACT →
            </Link>
          </div>
        </header>
      )}

      {/* Floating Zen Mode Exit Pill */}
      {isZenMode && (
        <aside className="zen-floating-pill" role="status" aria-label="Zen mode active">
          <span className="zen-dot" />
          <span className="zen-text">ZEN FOCUS MODE ACTIVE</span>
          <button
            type="button"
            className="zen-exit-btn"
            onClick={() => setIsZenMode(false)}
          >
            EXIT (Esc / F)
          </button>
        </aside>
      )}

      {/* Hero Section */}
      <section className="charter-hero" id="overview">
        <div className="charter-hero__breadcrumbs">
          <Link href="/">HEAV3NS</Link>
          <span>∕</span>
          <Link href="/manifesto">DOCTRINE</Link>
          <span>∕</span>
          <span style={{ color: 'var(--acid)' }}>
            {selectedCategory === 'partnerships'
              ? 'PARTNERSHIPS POLICY'
              : selectedCategory === 'artist-policy'
              ? 'ARTIST POLICY'
              : 'CHARTER FOR PARTICIPANTS'}
          </span>
        </div>

        <div className="charter-hero__meta-bar">
          <ArchivalBadge
            serial="H3-DOC-003"
            classification={
              selectedCategory === 'partnerships'
                ? 'COMMERCIAL PARTNERS'
                : selectedCategory === 'artist-policy'
                ? 'ARTIST SOVEREIGNTY'
                : 'BINDING CHARTER'
            }
            variant="barcode"
            accent
          />
          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <span className="telemetry-pill">RATIFIED OCT 2026</span>
            <span className="telemetry-pill">10 ARTICLES CODIFIED</span>
            <span className="telemetry-pill">~4 MIN READ</span>
            <button
              type="button"
              className="telemetry-pill telemetry-pill--interactive"
              onClick={() => setIsShortcutsOpen(true)}
              title="View keyboard navigation shortcuts (?)"
            >
              KEYS: ?
            </button>
          </div>
        </div>

        <h1 className="charter-title">
          {customTitle ? (
            customTitle
          ) : (
            <>
              CHARTER OF PUBLIC <span>PARTICIPATION</span>
            </>
          )}
          <span className="charter-title-sub">
            {customSubtitle ||
              'AND CURATORIAL CONDUCT // PARTNERSHIPS & ARTIST POLICY'}
          </span>
        </h1>

        <p className="charter-hero__lead">
          {CHARTER_DATA.summary}
        </p>

        {/* Persona Briefing Banner (when navigating /partnerships or /artist-policy) */}
        {personaBriefing && (
          <aside className="persona-briefing-card" role="region" aria-label="Policy Briefing">
            <div className="persona-briefing-head">
              <span className="persona-briefing-badge">{personaBriefing.badge}</span>
              <span className="persona-briefing-status">VERIFIED COVENANT</span>
            </div>
            <h3 className="persona-briefing-title">{personaBriefing.headline}</h3>
            <p className="persona-briefing-text">{personaBriefing.text}</p>
            <blockquote className="persona-briefing-axiom">
              "{personaBriefing.keyAxiom}"
            </blockquote>
            <div className="persona-briefing-actions">
              <button
                type="button"
                className="persona-action-btn persona-action-btn--primary"
                onClick={() => scrollTo(personaBriefing.focusArticleId)}
              >
                Jump to Core Article →
              </button>
              <button
                type="button"
                className="persona-action-btn"
                onClick={() => setSelectedCategory('all')}
              >
                View Complete 10-Article Charter
              </button>
            </div>
          </aside>
        )}

        {/* Lead Thesis Plaque */}
        <div className="charter-hero__thesis-plaque">
          <div className="thesis-plaque-text">
            "{CHARTER_DATA.leadThesis}"
          </div>
          <div className="thesis-plaque-actions">
            <button
              type="button"
              className="charter-hero-action-btn"
              onClick={copyFullCharter}
              title="Copy complete charter text to clipboard (⇧C)"
            >
              <span>COPY CHARTER ⧉</span>
            </button>
            <button
              type="button"
              className="charter-hero-action-btn"
              onClick={() => handleOpenCitationForArticle()}
              title="Generate formal citation (C)"
            >
              <span>CITE ⚖️</span>
            </button>
            <button
              type="button"
              className="charter-hero-action-btn"
              onClick={() => setIsZenMode(!isZenMode)}
              title="Toggle distraction-free Zen focus mode (F)"
            >
              <span>{isZenMode ? 'EXIT FOCUS' : 'FOCUS MODE 👁️'}</span>
            </button>
          </div>
        </div>

        {/* Directory Deck Cards (Visible in all view when no search active) */}
        {!searchQuery && !personaBriefing && (
          <div className="charter-deck" role="region" aria-label="Charter Policy Directory">
            {/* Card 1: Partnerships & Sponsors */}
            <a
              href="#article-7-sponsors-patrons-and-commercial-partners"
              className="charter-card charter-card--partnerships"
              onClick={(e) => {
                e.preventDefault();
                setSelectedCategory('partnerships');
                scrollTo('article-7-sponsors-patrons-and-commercial-partners');
              }}
            >
              <div>
                <div className="charter-card__head">
                  <span className="charter-card__badge" style={{ color: '#64d2ff' }}>
                    POLICY LENS ∕∕ ARTICLE VII, VI, X
                  </span>
                  <span className="charter-card__icon">VII</span>
                </div>
                <h2 className="charter-card__title">
                  Partnerships & Commercial Policy
                </h2>
                <div className="charter-card__meta-strip">
                  <span>3 ARTICLES</span>
                  <span>·</span>
                  <span>COMMERCIAL INDEPENDENCE</span>
                </div>
                <p className="charter-card__desc">
                  Financial support does not confer curatorial authority. Sponsors, patrons, and commercial partners respect institutional and artistic independence.
                </p>
                <div className="charter-card__quote">
                  "Financial support does not confer curatorial authority."
                </div>
              </div>
              <div className="charter-card__action" style={{ color: '#64d2ff' }}>
                <span>FOCUS ON PARTNERSHIPS</span>
                <span>───────→</span>
              </div>
            </a>

            {/* Card 2: Artist Policy & Sovereignty */}
            <a
              href="#article-1-freedom-of-artistic-expression"
              className="charter-card charter-card--artist-policy"
              onClick={(e) => {
                e.preventDefault();
                setSelectedCategory('artist-policy');
                scrollTo('article-1-freedom-of-artistic-expression');
              }}
            >
              <div>
                <div className="charter-card__head">
                  <span className="charter-card__badge" style={{ color: 'var(--acid)' }}>
                    POLICY LENS ∕∕ ARTICLES I, II, IV, VI, IX
                  </span>
                  <span className="charter-card__icon">I</span>
                </div>
                <h2 className="charter-card__title">
                  Artist Policy & Curatorial Sovereignty
                </h2>
                <div className="charter-card__meta-strip">
                  <span>5 ARTICLES</span>
                  <span>·</span>
                  <span>EXPRESSION & PROVENANCE</span>
                </div>
                <p className="charter-card__desc">
                  Participants create freely without ideological conformity. Curatorial sovereignty determines exhibition without claiming authority over external creation.
                </p>
                <div className="charter-card__quote">
                  "The institution has the right to determine what it presents without claiming authority over what others may create."
                </div>
              </div>
              <div className="charter-card__action">
                <span>FOCUS ON ARTIST POLICY</span>
                <span>───────→</span>
              </div>
            </a>

            {/* Card 3: Conduct, Safety & Covenant */}
            <a
              href="#article-3-respect-for-participants"
              className="charter-card"
              onClick={(e) => {
                e.preventDefault();
                setSelectedCategory('conduct');
                scrollTo('article-3-respect-for-participants');
              }}
            >
              <div>
                <div className="charter-card__head">
                  <span className="charter-card__badge">
                    POLICY LENS ∕∕ ARTICLES III, V, VIII, IX, X
                  </span>
                  <span className="charter-card__icon">III</span>
                </div>
                <h2 className="charter-card__title">
                  Conduct, Safety & Institutional Covenant
                </h2>
                <div className="charter-card__meta-strip">
                  <span>5 ARTICLES</span>
                  <span>·</span>
                  <span>RESPECT & ACCESS</span>
                </div>
                <p className="charter-card__desc">
                  Open to interpretation, but not to disorder. Protection against harassment, disruption, and interference while preserving public debate.
                </p>
                <div className="charter-card__quote">
                  "You are free to disagree. You are not free to destroy the conditions under which others participate."
                </div>
              </div>
              <div className="charter-card__action">
                <span>FOCUS ON CONDUCT</span>
                <span>───────→</span>
              </div>
            </a>
          </div>
        )}

        {/* Real-time Search Cockpit */}
        <CharterSearchCockpit
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          matchCount={displayedArticles.length}
          totalArticles={CHARTER_ARTICLES.length}
        />

        {/* Category Lens Filter Bar */}
        <div className="charter-lens-bar" role="tablist" aria-label="Charter Focus Categories">
          {CHARTER_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                type="button"
                className={`charter-lens-btn ${isActive ? 'charter-lens-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(900, 0.02);
                  setSelectedCategory(cat.id as 'all' | CharterCategory);
                }}
              >
                <span className="lens-dot" />
                <span>{cat.label}</span>
                <span className="lens-count">{cat.count}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Content Layout with Sidebar Rail */}
      <div className="charter-body-layout" id="charter-content">
        {/* Sticky Desktop Outline Rail */}
        {!isZenMode && (
          <CharterOutlineRail
            articles={displayedArticles}
            activeSection={activeSection}
            activeCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onScrollTo={scrollTo}
          />
        )}

        {/* Main Document Content */}
        <main className={`charter-main-content ${isZenMode ? 'charter-main-content--zen' : ''}`}>
          {/* Preamble Card */}
          <section id="preamble" className="charter-preamble-card">
            <div className="charter-preamble-card__top">
              <MachineLabel accent dot prefix="CODEX REGISTER">
                PREAMBLE // FOUNDING CONDITIONS
              </MachineLabel>
              <span className="telemetry-pill">HEAV3NS-DOC-003</span>
            </div>

            <h2 className="charter-preamble-card__title">PREAMBLE</h2>

            <div className="charter-preamble-card__prose">
              {CHARTER_DATA.preamble.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}

              <div className="charter-preamble-axiom">
                "{CHARTER_DATA.preamble.axiom}"
              </div>
            </div>
          </section>

          {/* Render Articles via CharterReader */}
          <CharterReader
            articles={displayedArticles}
            searchQuery={searchQuery}
            onToast={showToast}
            onOpenCitation={handleOpenCitationForArticle}
            onScrollTo={scrollTo}
          />

          {/* The Institutional Covenant Monument Plaque */}
          <section id="institutional-covenant" className="charter-covenant-monument">
            <span className="covenant-head-label">
              HEAV3NS DOCTRINE // INSTITUTIONAL COVENANT
            </span>

            <h2 className="covenant-title">{CHARTER_DATA.covenant.title}</h2>

            <div className="covenant-prose">
              {CHARTER_DATA.covenant.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            <div className="covenant-axioms-box">
              {CHARTER_DATA.covenant.keyAxioms.map((ax, idx) => (
                <div key={idx} className="covenant-axiom-line">
                  "{ax}"
                </div>
              ))}
            </div>

            <p style={{ font: '450 16px/1.8 var(--sans)', color: 'var(--silver-light)' }}>
              {CHARTER_DATA.covenant.closingThesis}
            </p>

            {/* Final Declaration */}
            <div id="final-declaration" className="final-declaration-wrap">
              <span className="covenant-head-label" style={{ marginBottom: '14px' }}>
                FINAL DECLARATION
              </span>

              {CHARTER_DATA.covenant.finalDeclaration.map((line, idx) => (
                <div key={idx} className="declaration-line">
                  {line}
                </div>
              ))}

              <div className="final-signoff">
                {CHARTER_DATA.covenant.signoff}
              </div>
            </div>
          </section>

          {/* Reciprocal Gateways */}
          <section className="charter-gateways">
            <div className="gateways-heading">
              INTERCONNECTED INSTITUTIONAL CODICES
            </div>

            <div className="charter-gateways-grid">
              <Link
                href="/manifesto"
                className="charter-gateway-card"
                onClick={() => sound.playClick(1000, 0.02)}
              >
                <div>
                  <span className="gateway-tag">DOC-001 // PRIMARY CANON</span>
                  <h3 className="gateway-card-title">THE HEAV3NS MANIFESTO</h3>
                  <p className="gateway-card-desc">
                    11 Codices for Augmented Creative Intelligence and the Utah Founder’s Mandate.
                  </p>
                </div>
                <span className="gateway-card-cta">
                  EXPLORE MANIFESTO →
                </span>
              </Link>

              <Link
                href="/amendments"
                className="charter-gateway-card"
                onClick={() => sound.playClick(1000, 0.02)}
              >
                <div>
                  <span className="gateway-tag">DOC-002 // RATIFIED AMENDMENTS</span>
                  <h3 className="gateway-card-title">INSTITUTIONAL AMENDMENTS</h3>
                  <p className="gateway-card-desc">
                    Amendment I (Distributed Gravity) & Amendment II (Manifested Agency).
                  </p>
                </div>
                <span className="gateway-card-cta">
                  READ AMENDMENTS →
                </span>
              </Link>

              <Link
                href="/contact"
                className="charter-gateway-card"
                onClick={() => sound.playClick(1000, 0.02)}
              >
                <div>
                  <span className="gateway-tag">SIGNAL MESH // DIRECT INBOUND</span>
                  <h3 className="gateway-card-title">PARTNERSHIPS & CONTACT</h3>
                  <p className="gateway-card-desc">
                    Propose an institutional partnership, exhibition inquiry, or research dispatch.
                  </p>
                </div>
                <span className="gateway-card-cta">
                  TRANSMIT SIGNAL →
                </span>
              </Link>
            </div>
          </section>
        </main>
      </div>

      {/* Apple / Stripe-style Sticky Reading Context Bar */}
      <CharterStickyBar
        isVisible={isStickyVisible}
        activeSection={activeSection}
        articles={CHARTER_ARTICLES}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
        scrollProgress={scrollProgress}
        onOpenCommandPalette={() => setIsPaletteOpen(true)}
        onOpenCitation={() => handleOpenCitationForArticle()}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onToggleZenMode={() => setIsZenMode(!isZenMode)}
        isZenMode={isZenMode}
        onScrollToTop={scrollToTop}
      />

      {/* Mobile Floating Quick Dock */}
      <CharterMobileDock
        articles={displayedArticles}
        activeSection={activeSection}
        scrollProgress={scrollProgress}
        onScrollTo={scrollTo}
      />

      {/* Spotlight Command Palette Modal (⌘K / /) */}
      <CharterCommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        onSelectCategory={setSelectedCategory}
        onScrollTo={scrollTo}
        onOpenCitation={handleOpenCitationForArticle}
        onCopyFullCharter={copyFullCharter}
        onToggleZenMode={() => setIsZenMode(!isZenMode)}
        isZenMode={isZenMode}
      />

      {/* Citation Generator Modal */}
      <CharterCitationModal
        isOpen={isCitationOpen}
        onClose={() => setIsCitationOpen(false)}
        selectedArticle={citationArticle}
        onToast={showToast}
      />

      {/* Keyboard Shortcuts Cheatsheet Modal (?) */}
      <CharterShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      {/* Tactile Notification Toast */}
      <DoctrineToast toast={toast} onDismiss={() => setToast(null)} />
    </main>
  );
}
