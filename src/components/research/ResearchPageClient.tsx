'use client';

/** [LAYER: UI] HEAV3NS Research Page Client:
 * World-class editorial homepage, archival publication hub, interactive fabrication simulator,
 * and deep-reading monograph reader mirroring Linear, Stripe Press, and Apple ML Research.
 * Features unified site navigation via AboutMasthead, persistent research cockpit bar,
 * and pedagogical clarity across all views.
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Link from 'next/link';
import './research.css';
import '../about/about-stakeholder.css';
import {
  INTENT_DRIVEN_DEVELOPMENT_PAPER,
  BROCWIN_ENVIRONMENT_PAPER,
  getResearchPaperById,
  getAllResearchPapers,
  searchResearchPaper,
  type ResearchPaper,
} from '../../domain/research-papers';
import { ResearchEditorialHome } from './ResearchEditorialHome';
import { ResearchFabricationSimulator } from './ResearchFabricationSimulator';
import { ResearchLibraryView } from './ResearchLibraryView';
import { ResearchOutlineRail } from './ResearchOutlineRail';
import { ResearchPaperReader } from './ResearchPaperReader';
import { ResearchStickyBar } from './ResearchStickyBar';
import { ResearchCommandPalette } from './ResearchCommandPalette';
import { ResearchCitationModal } from './ResearchCitationModal';
import { ResearchShortcutsModal } from './ResearchShortcutsModal';
import { ResearchReaderSettings, type ReaderSettingsState } from './ResearchReaderSettings';
import { ResearchMobileDock } from './ResearchMobileDock';
import { AboutMasthead } from '../about/AboutMasthead';
import { DoctrineToast, type DoctrineToastMessage } from '../amendments/DoctrineToast';
import { NoiseOverlay } from '../primitives/NoiseOverlay';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

type ActiveViewMode = 'editorial' | 'reader' | 'simulator' | 'library';

export function ResearchPageClient() {
  const [selectedPaperId, setSelectedPaperId] = useState<string>('wp-001');

  const paper = useMemo(() => {
    return getResearchPaperById(selectedPaperId) || INTENT_DRIVEN_DEVELOPMENT_PAPER;
  }, [selectedPaperId]);

  // View Mode: 'editorial' (Editorial Homepage) | 'reader' | 'simulator' | 'library'
  const [activeView, setActiveView] = useState<ActiveViewMode>('editorial');

  // Reading ergonomics settings
  const [readerSettings, setReaderSettings] = useState<ReaderSettingsState>({
    fontSize: 16,
    fontFamily: 'sans',
    paperTone: 'void',
    columnWidth: 'standard',
    showParagraphNumbers: true,
  });
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);

  // Reader state
  const [searchFilter, setSearchFilter] = useState('');
  const [activeSection, setActiveSection] = useState('abstract');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isStickyVisible, setIsStickyVisible] = useState(false);
  const [isZenMode, setIsZenMode] = useState(false);

  // Modals state
  const [isPaletteOpen, setIsPaletteOpen] = useState(false);
  const [isCitationOpen, setIsCitationOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [toast, setToast] = useState<DoctrineToastMessage | null>(null);

  const sectionRefs = useRef<Record<string, HTMLElement>>({});

  // Show Toast Message
  const showToast = useCallback((message: string, icon = '✓') => {
    setToast({
      id: Date.now().toString(),
      icon,
      message,
    });
  }, []);

  // Load saved reading ergonomics from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('heav3ns_reader_settings');
      if (saved) {
        setReaderSettings((prev) => ({ ...prev, ...JSON.parse(saved) }));
      }
    } catch {
      // LocalStorage unavailable
    }
  }, []);

  // Persist reading ergonomics to localStorage
  const handleUpdateSettings = useCallback((newSettings: Partial<ReaderSettingsState>) => {
    setReaderSettings((prev) => {
      const updated = { ...prev, ...newSettings };
      try {
        localStorage.setItem('heav3ns_reader_settings', JSON.stringify(updated));
      } catch {
        // Fallback
      }
      return updated;
    });
  }, []);

  const registerSectionRef = useCallback((id: string, el: HTMLElement | null) => {
    if (el) {
      sectionRefs.current[id] = el;
    } else {
      delete sectionRefs.current[id];
    }
  }, []);

  // Filter sections by search filter
  const displayedSections = useMemo(() => {
    return searchResearchPaper(searchFilter, paper);
  }, [searchFilter, paper]);

  // Active section title for Sticky Bar
  const activeSectionTitle = useMemo(() => {
    if (activeSection === 'abstract') return 'Abstract';
    if (activeSection === 'attribution') return 'Status & Attribution';
    const s = paper.sections.find((sec) => sec.id === activeSection);
    return s ? `${s.number ? s.number + '. ' : ''}${s.title}` : paper.title;
  }, [activeSection, paper]);

  // Track reading scroll progress & active section
  useEffect(() => {
    const handleScroll = () => {
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      if (totalH > 0) {
        const p = Math.min(100, Math.max(0, (window.scrollY / totalH) * 100));
        setScrollProgress(p);
      }
      setIsStickyVisible(window.scrollY > 380);

      if (activeView === 'reader') {
        const entries = Object.entries(sectionRefs.current);
        const scrollYMid = window.scrollY + window.innerHeight * 0.35;

        for (let i = entries.length - 1; i >= 0; i--) {
          const [id, el] = entries[i];
          if (el && el.offsetTop <= scrollYMid) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [activeView]);

  // Deep-linking hash check on mount
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (hash) {
      if (hash === 'wp-002' || hash === 'brocwin') {
        setSelectedPaperId('wp-002');
        setActiveView('reader');
      } else if (hash === 'wp-001' || hash === 'idd') {
        setSelectedPaperId('wp-001');
        setActiveView('reader');
      } else if (hash === 'reader') {
        setActiveView('reader');
      } else if (hash === 'simulator') {
        setActiveView('simulator');
      } else if (hash === 'library') {
        setActiveView('library');
      } else if (hash === 'editorial') {
        setActiveView('editorial');
      } else {
        setActiveView('reader');
        setTimeout(() => {
          const target = document.getElementById(hash);
          if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            setActiveSection(hash);
          }
        }, 300);
      }
    }
  }, []);

  const scrollToSection = useCallback((id: string) => {
    sound.playClick(1050, 0.02);
    setActiveView('reader');
    setTimeout(() => {
      const el = sectionRefs.current[id] || document.getElementById(id);
      if (el) {
        const offsetTop = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        setActiveSection(id);
        window.history.replaceState(null, '', `#${id}`);
      }
    }, 50);
  }, []);

  const handleCopyAnchor = useCallback(
    (id: string) => {
      const url = `${window.location.origin}/research#${id}`;
      navigator.clipboard.writeText(url);
      showToast(`Anchor permalink copied: #${id}`, '🔗');
    },
    [showToast]
  );

  const handleQuoteParagraph = useCallback(
    (text: string, citationRef: string) => {
      const quote = `“${text}”\n— ${citationRef}\nhttps://heav3ns.com/research`;
      navigator.clipboard.writeText(quote);
      showToast(`Quoted paragraph to clipboard`, '❝');
    },
    [showToast]
  );

  const handleDownloadDocx = useCallback(() => {
    sound.playClick(1200, 0.03);
    const link = document.createElement('a');
    link.href = paper.downloadUrl;
    link.download =
      paper.id === 'wp-002'
        ? '01-environment-as-executable-artifact.pdf'
        : 'HEAV3NS_Intent_Driven_Development_Thesis.docx';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`Downloading ${paper.serial} (${paper.id === 'wp-002' ? 'PDF' : 'DOCX'})`, '📥');
  }, [paper.downloadUrl, paper.id, paper.serial, showToast]);

  const handlePrintPdf = useCallback(() => {
    sound.playClick(1100, 0.02);
    showToast('Opening academic print & PDF dialog...', '🖨');
    setTimeout(() => {
      window.print();
    }, 150);
  }, [showToast]);

  const handleScrollToTop = useCallback(() => {
    sound.playClick(1000, 0.02);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard navigation & global shortcuts (1-4, J/K, F/Z, T, C, D, P, ?, Cmd+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        setIsPaletteOpen((prev) => !prev);
      } else if (e.key === '/' && !isInput) {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        setIsPaletteOpen(true);
      } else if (e.key === '?' && !isInput) {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        setIsShortcutsOpen((prev) => !prev);
      } else if (
        (e.key.toLowerCase() === 'f' || e.key.toLowerCase() === 'z') &&
        !isInput &&
        !e.metaKey &&
        !e.ctrlKey
      ) {
        e.preventDefault();
        sound.playClick(1100, 0.02);
        setIsZenMode((prev) => {
          const next = !prev;
          showToast(next ? 'Entered Zen Focus Mode' : 'Exited Zen Focus Mode', '👁');
          return next;
        });
      } else if (e.key.toLowerCase() === 't' && !isInput && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setIsSettingsOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'c' && !isInput && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setIsCitationOpen(true);
      } else if (e.key.toLowerCase() === 'd' && !isInput && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        handleDownloadDocx();
      } else if (e.key.toLowerCase() === 'p' && !isInput && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        handlePrintPdf();
      } else if (e.key === '1' && !isInput) {
        setActiveView('editorial');
        sound.playClick(900, 0.02);
      } else if (e.key === '2' && !isInput) {
        setActiveView('reader');
        sound.playClick(950, 0.02);
      } else if (e.key === '3' && !isInput) {
        setActiveView('simulator');
        sound.playClick(1000, 0.02);
      } else if (e.key === '4' && !isInput) {
        setActiveView('library');
        sound.playClick(1050, 0.02);
      } else if ((e.key === 'j' || e.key === 'ArrowDown') && !isInput && activeView === 'reader') {
        const allSecIds = ['abstract', ...paper.sections.map((s) => s.id), 'attribution'];
        const currIdx = allSecIds.indexOf(activeSection);
        if (currIdx >= 0 && currIdx < allSecIds.length - 1) {
          e.preventDefault();
          scrollToSection(allSecIds[currIdx + 1]);
        }
      } else if ((e.key === 'k' || e.key === 'ArrowUp') && !isInput && activeView === 'reader') {
        const allSecIds = ['abstract', ...paper.sections.map((s) => s.id), 'attribution'];
        const currIdx = allSecIds.indexOf(activeSection);
        if (currIdx > 0) {
          e.preventDefault();
          scrollToSection(allSecIds[currIdx - 1]);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    activeSection,
    activeView,
    paper.sections,
    handleDownloadDocx,
    handlePrintPdf,
    scrollToSection,
    showToast,
  ]);

  return (
    <main className="heav3ns-experience heav3ns-research-surface">
      <NoiseOverlay />

      {/* Reading Progress Line */}
      {activeView === 'reader' && (
        <div
          className="research-progress-line"
          style={{ width: `${scrollProgress}%` }}
          role="progressbar"
          aria-valuenow={Math.round(scrollProgress)}
          aria-valuemin={0}
          aria-valuemax={100}
        />
      )}

      {/* Sticky Reader Bar on Scroll */}
      <ResearchStickyBar
        paper={paper}
        activeSectionTitle={activeSectionTitle}
        visible={isStickyVisible && activeView === 'reader'}
        scrollProgress={scrollProgress}
        onOpenCitation={() => setIsCitationOpen(true)}
        onOpenPalette={() => setIsPaletteOpen(true)}
        onToggleSettings={() => setIsSettingsOpen((p) => !p)}
        onToggleZenMode={() => setIsZenMode((p) => !p)}
        isZenMode={isZenMode}
        onPrintPdf={handlePrintPdf}
        onScrollToTop={handleScrollToTop}
        onDownloadDocx={handleDownloadDocx}
      />

      {/* 1. World-Class Unified Top Header Navigation */}
      <AboutMasthead perspectiveMode="behind-the-scenes" sceneTitle="RESEARCH" />

      {/* 2. World-Class Scholarly Research Cockpit Bar */}
      <section className="research-cockpit-bar" aria-label="Research Surface Cockpit">
        <div className="cockpit-bar-inner">
          {/* Left Cluster: Document Identification & Quick Paper Switcher */}
          <div className="cockpit-left-cluster">
            <span className="cockpit-serial-pill">{paper.serial}</span>
            <span className="cockpit-sep">∕</span>
            <div className="cockpit-paper-quickselect" role="group" aria-label="Paper Selection">
              <button
                type="button"
                className={`cockpit-paper-tab ${paper.id === 'wp-001' ? 'cockpit-paper-tab--active' : ''}`}
                onClick={() => {
                  setSelectedPaperId('wp-001');
                  sound.playClick(900, 0.02);
                }}
                title="Select WP-001: Intent-Driven Development"
              >
                WP-001
              </button>
              <button
                type="button"
                className={`cockpit-paper-tab ${paper.id === 'wp-002' ? 'cockpit-paper-tab--active' : ''}`}
                onClick={() => {
                  setSelectedPaperId('wp-002');
                  sound.playClick(950, 0.02);
                }}
                title="Select WP-002: BROCWIN"
              >
                WP-002: BROCWIN
              </button>
            </div>
            <span className="cockpit-dot-indicator" title="Peer Archival Dispatch" />
          </div>

          {/* Center Cluster: 4-Way Mode Segmented Switcher */}
          <div className="cockpit-view-segmented" role="tablist" aria-label="Research Surface Views">
            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'editorial'}
              className={`cockpit-tab-btn ${activeView === 'editorial' ? 'cockpit-tab-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(900, 0.02);
                setActiveView('editorial');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>✦ Research Editorial</span>
              <span className="cockpit-btn-kbd">1</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'reader'}
              className={`cockpit-tab-btn ${activeView === 'reader' ? 'cockpit-tab-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(950, 0.02);
                setActiveView('reader');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>📄 Monograph Reader</span>
              <span className="cockpit-btn-kbd">2</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'simulator'}
              className={`cockpit-tab-btn ${activeView === 'simulator' ? 'cockpit-tab-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setActiveView('simulator');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>⚙ Fabrication Lab</span>
              <span className="cockpit-btn-kbd">3</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeView === 'library'}
              className={`cockpit-tab-btn ${activeView === 'library' ? 'cockpit-tab-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                setActiveView('library');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              <span>📚 Working Papers Archive</span>
              <span className="cockpit-btn-kbd">4</span>
            </button>
          </div>

          {/* Right Cluster: Direct Ergonomics & Scholarly Actions */}
          <div className="cockpit-right-cluster">
            <button
              type="button"
              className="cockpit-action-btn"
              onClick={() => {
                sound.playClick(1000, 0.02);
                setIsSettingsOpen((p) => !p);
              }}
              title="Reader Typography Settings (T)"
            >
              <span>Aa</span>
              <span className="btn-kbd">T</span>
            </button>

            <button
              type="button"
              className="cockpit-action-btn"
              onClick={() => {
                sound.playClick(1050, 0.02);
                setIsCitationOpen(true);
              }}
              title="Generate Academic Citation (C)"
            >
              <span>📋 Cite</span>
              <span className="btn-kbd">C</span>
            </button>

            <button
              type="button"
              className="cockpit-action-btn"
              onClick={handlePrintPdf}
              title="Print or Export Academic PDF (P)"
            >
              <span>🖨 PDF</span>
              <span className="btn-kbd">P</span>
            </button>

            <button
              type="button"
              className="cockpit-action-btn cockpit-action-btn--download"
              onClick={handleDownloadDocx}
              title={`Download ${paper.serial} (${paper.id === 'wp-002' ? 'PDF' : 'DOCX'}) (D)`}
            >
              <span>{paper.id === 'wp-002' ? '📥 PDF' : '📥 DOCX'}</span>
              <span className="btn-badge">{paper.fileSize}</span>
            </button>

            <button
              type="button"
              className={`cockpit-action-btn ${isZenMode ? 'cockpit-action-btn--zen-active' : ''}`}
              onClick={() => {
                sound.playClick(1100, 0.02);
                setIsZenMode((p) => !p);
              }}
              title="Toggle Zen Mode (F / Z)"
            >
              <span>👁</span>
              <span className="btn-kbd">F</span>
            </button>

            <button
              type="button"
              className="cockpit-action-btn cockpit-action-btn--search"
              onClick={() => {
                sound.playClick(1000, 0.02);
                setIsPaletteOpen(true);
              }}
              title="Search Sections and Commands (⌘K or /)"
            >
              <span>🔍</span>
              <span className="btn-kbd">⌘K</span>
            </button>
          </div>
        </div>
      </section>

      {/* Reader Settings Popover */}
      <ResearchReaderSettings
        settings={readerSettings}
        onChangeSettings={handleUpdateSettings}
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
      />

      {/* ======================================================== */}
      {/* VIEW 1: RESEARCH EDITORIAL HOMEPAGE (DEFAULT PORTAL)     */}
      {/* ======================================================== */}
      {activeView === 'editorial' && (
        <ResearchEditorialHome
          paper={INTENT_DRIVEN_DEVELOPMENT_PAPER}
          onSelectPaper={(id) => {
            setSelectedPaperId(id);
            setActiveView('reader');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onReadMonograph={(paperId) => {
            if (paperId) setSelectedPaperId(paperId);
            setActiveView('reader');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenSimulator={(scenarioId) => {
            setActiveView('simulator');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenLibrary={() => {
            setActiveView('library');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenCitation={(p) => {
            if (p) setSelectedPaperId(p.id);
            setIsCitationOpen(true);
          }}
          onDownloadDocx={handleDownloadDocx}
          onPrintPdf={handlePrintPdf}
          onOpenPalette={() => setIsPaletteOpen(true)}
        />
      )}

      {/* ======================================================== */}
      {/* VIEW 2: MONOGRAPH READER (FULL PAPER & EMBEDDED FIGURES) */}
      {/* ======================================================== */}
      {activeView === 'reader' && (
        <>
          {/* Monograph Academic Hero Header */}
          <header className="research-hero">
            <div className="research-hero__breadcrumbs">
              <Link href="/">HEAV3NS</Link>
              <span>/</span>
              <button
                type="button"
                className="breadcrumb-btn"
                onClick={() => setActiveView('editorial')}
              >
                RESEARCH EDITORIAL
              </button>
              <span>/</span>
              <span>WORKING PAPERS</span>
              <span>/</span>
              <span style={{ color: 'var(--acid)' }}>{paper.serial}</span>
            </div>

            <div className="research-hero__meta-bar">
              <div className="research-hero__identifiers">
                <span className="research-pill research-pill--accent">{paper.serial}</span>
                <span className="research-pill">{paper.version}</span>
                <span className="research-pill">{paper.date}</span>
                <span className="research-pill research-pill--cyan">RATIFIED POSITION PAPER</span>
                <span className="research-pill">~{paper.readingTimeMinutes} MIN READ</span>
                <span className="research-pill">{paper.wordCount.toLocaleString()} WORDS</span>
              </div>

              <ArchivalBadge
                serial={`WP-2026-${paper.serial}`}
                classification={paper.classification}
                variant="barcode"
              />
            </div>

            {/* Main Academic Title: Contains Intent-Driven Development for e2e tests */}
            <h1 className="research-hero__title">{paper.title}</h1>
            <div className="research-hero__subtitle">{paper.subtitle}</div>

            {/* Institutional Custodianship & Author Byline */}
            <div className="research-hero__byline">
              <div className="byline-item">
                <span className="byline-label">CUSTODIAL AUTHORS:</span>
                <span className="byline-val">{paper.authors.join(' • ')}</span>
              </div>
              <div className="byline-item">
                <span className="byline-label">INSTITUTION:</span>
                <span className="byline-val">{paper.institution} // SYSTEMS ARCHITECTURE</span>
              </div>
            </div>

            {/* Scope & Central Thesis Callout */}
            <div className="research-hero__scopenote">
              <strong>SCOPE & THESIS:</strong> {paper.scopeNote}
            </div>

            {/* Central Formula Callout Banner */}
            <div className="research-formula-banner">
              <div className="formula-header">
                <span className="research-formula-label">
                  {paper.id === 'wp-002'
                    ? 'CENTRAL EXECUTION PIPELINE // SYNTHETIC WASM BOUNDARY'
                    : 'CENTRAL FABRICATION FORMULA // THE PRESSURE MOLDING CYCLE'}
                </span>
                <span className="research-pill research-pill--accent">
                  {paper.id === 'wp-002' ? 'BROCWIN THEOREM' : 'IDD THEOREM'}
                </span>
              </div>
              <div className="research-formula-pipeline">
                {paper.id === 'wp-002' ? (
                  <>
                    <div className="pipeline-chip">Original PE Client</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--cyan">Wasm Interpreter</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--heat">Win32 API Runtime</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--cyan">WebGL Canvas</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--heat">Byte Relay (vln/1)</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--acid">Native SQL Backend</div>
                  </>
                ) : (
                  <>
                    <div className="pipeline-chip">Repository</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--cyan">Prompt</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--heat">Heat</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--cyan">Prompt</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--heat">Heat</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--mold">Mold</div>
                    <span className="pipeline-arrow">→</span>
                    <div className="pipeline-chip pipeline-chip--acid">Output</div>
                  </>
                )}
              </div>
              <p className="research-formula-summary">“{paper.formulaSummary}”</p>
            </div>
          </header>

          {/* Main 2-Column Reader Surface */}
          <div className={`research-main-container monograph-deep-reader ${isZenMode ? 'research-reader--zen' : ''}`}>
            {!isZenMode && (
              <ResearchOutlineRail
                paper={paper}
                sections={displayedSections}
                activeSection={activeSection}
                searchFilter={searchFilter}
                onSearchChange={setSearchFilter}
                onScrollTo={scrollToSection}
              />
            )}

            <ResearchPaperReader
              paper={paper}
              sections={displayedSections}
              settings={readerSettings}
              onCopyAnchor={handleCopyAnchor}
              onQuoteParagraph={handleQuoteParagraph}
              registerSectionRef={registerSectionRef}
              onSelectSimulatorScenario={(scenarioId) => {
                setActiveView('simulator');
                setTimeout(() => {
                  window.scrollTo({ top: 180, behavior: 'smooth' });
                }, 50);
              }}
            />
          </div>
        </>
      )}

      {/* ======================================================== */}
      {/* VIEW 3: INTERACTIVE FABRICATION LAB & SIMULATOR          */}
      {/* ======================================================== */}
      {activeView === 'simulator' && <ResearchFabricationSimulator />}

      {/* ======================================================== */}
      {/* VIEW 4: WORKING PAPERS LIBRARY & SERIES CATALOG          */}
      {/* ======================================================== */}
      {activeView === 'library' && (
        <ResearchLibraryView
          onSelectPaper={(id) => {
            setSelectedPaperId(id);
            setActiveView('reader');
            scrollToSection('abstract');
          }}
          onOpenCitation={(p) => {
            if (p) setSelectedPaperId(p.id);
            setIsCitationOpen(true);
          }}
          onDownloadDocx={handleDownloadDocx}
        />
      )}

      {/* Modals & Overlays */}
      <ResearchCitationModal
        paper={paper}
        isOpen={isCitationOpen}
        onClose={() => setIsCitationOpen(false)}
        onCopied={(fmt) => showToast(`Copied ${fmt} citation to clipboard`, '📋')}
      />

      <ResearchShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <ResearchCommandPalette
        isOpen={isPaletteOpen}
        onClose={() => setIsPaletteOpen(false)}
        paper={paper}
        onScrollTo={scrollToSection}
        onOpenCitation={() => setIsCitationOpen(true)}
        onToggleZenMode={() => setIsZenMode((p) => !p)}
        isZenMode={isZenMode}
        onToggleSettings={() => setIsSettingsOpen((p) => !p)}
        onPrintPdf={handlePrintPdf}
        onSelectView={setActiveView}
        onDownloadDocx={handleDownloadDocx}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onSelectPaper={(id) => {
          setSelectedPaperId(id);
          setActiveView('reader');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <ResearchMobileDock
        onOpenPalette={() => setIsPaletteOpen(true)}
        onOpenCitation={() => setIsCitationOpen(true)}
        onToggleSettings={() => setIsSettingsOpen((p) => !p)}
        onToggleZenMode={() => setIsZenMode((p) => !p)}
        isZenMode={isZenMode}
        onDownloadDocx={handleDownloadDocx}
        onScrollToTop={handleScrollToTop}
      />

      {/* Toast notifications */}
      {toast && <DoctrineToast toast={toast} onDismiss={() => setToast(null)} />}
    </main>
  );
}
