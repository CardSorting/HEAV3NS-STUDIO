'use client';

/** [LAYER: UI] ResearchEditorialHome:
 * World-class editorial homepage for HEAV3NS Research & Working Papers Series.
 * Modeled after OpenAI Research, Apple Machine Learning Research, Stripe Press, and DeepMind.
 * Features an authoritative lead monograph cover story, core research pillars,
 * interactive instrument preview, publications catalog, and research methodology doctrine.
 */

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  type ResearchPaper,
  BROCWIN_ENVIRONMENT_PAPER,
  RESEARCH_PAPERS_REGISTRY,
  FORTHCOMING_RESEARCH_PAPERS,
  type ForthcomingPaper,
} from '../../domain/research-papers';
import { ResearchFabricationCycle } from './ResearchFabricationCycle';
import { ResearchBrocwinVideoPlayer } from './ResearchBrocwinVideoPlayer';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

interface ResearchEditorialHomeProps {
  paper: ResearchPaper;
  onReadMonograph: (paperId?: string) => void;
  onOpenSimulator: (scenarioId?: string) => void;
  onOpenLibrary: () => void;
  onOpenCitation: (paper?: ResearchPaper) => void;
  onDownloadDocx: () => void;
  onPrintPdf: () => void;
  onOpenPalette: () => void;
  onSelectPaper?: (paperId: string) => void;
}

type PillarCategory = 'all' | 'fabrication' | 'systems' | 'hardtech' | 'governance';

export function ResearchEditorialHome({
  paper,
  onReadMonograph,
  onOpenSimulator,
  onOpenLibrary,
  onOpenCitation,
  onDownloadDocx,
  onPrintPdf,
  onOpenPalette,
  onSelectPaper,
}: ResearchEditorialHomeProps) {
  const [selectedFilter, setSelectedFilter] = useState<PillarCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [brocwinMediaTab, setBrocwinMediaTab] = useState<'diagram' | 'video'>('diagram');

  // Filter papers for publications section
  const matchesSearch = (text: string) => {
    if (!searchQuery.trim()) return true;
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  };

  const filteredForthcoming = useMemo(() => {
    return FORTHCOMING_RESEARCH_PAPERS.filter((fp) => {
      if (selectedFilter === 'fabrication') return false;
      if (selectedFilter === 'systems' && !fp.tag.includes('SYSTEMS')) return false;
      if (selectedFilter === 'hardtech' && !fp.tag.includes('HARD TECH')) return false;
      if (selectedFilter === 'governance' && !fp.tag.includes('GOVERNANCE')) return false;

      return (
        matchesSearch(fp.title) ||
        matchesSearch(fp.subtitle) ||
        matchesSearch(fp.abstractPreview) ||
        matchesSearch(fp.serial) ||
        matchesSearch(fp.tag)
      );
    });
  }, [searchQuery, selectedFilter]);

  const showFeaturedPaper1 = useMemo(() => {
    if (selectedFilter !== 'all' && selectedFilter !== 'fabrication') return false;
    return (
      matchesSearch(paper.title) ||
      matchesSearch(paper.subtitle) ||
      matchesSearch(paper.abstract) ||
      matchesSearch(paper.serial) ||
      paper.keywords.some((k) => matchesSearch(k))
    );
  }, [paper, searchQuery, selectedFilter]);

  const showBrocwinPaper = useMemo(() => {
    if (selectedFilter !== 'all' && selectedFilter !== 'systems') return false;
    const bp = BROCWIN_ENVIRONMENT_PAPER;
    return (
      matchesSearch(bp.title) ||
      matchesSearch(bp.subtitle) ||
      matchesSearch(bp.abstract) ||
      matchesSearch(bp.serial) ||
      bp.keywords.some((k) => matchesSearch(k))
    );
  }, [searchQuery, selectedFilter]);

  return (
    <div className="research-editorial-home" aria-label="Research Editorial Homepage">
      {/* 1. EDITORIAL MASTHEAD & MANDATE */}
      <section className="editorial-masthead-hero">
        <div className="editorial-meta-kicker">
          <span className="editorial-kicker-tag">HEAV3NS RESEARCH LAB</span>
          <span className="editorial-kicker-sep">∕∕</span>
          <span className="editorial-kicker-dispatch">WORKING PAPERS SERIES</span>
          <span className="editorial-kicker-sep">∕∕</span>
          <span className="editorial-kicker-volume">SLC, UTAH • 432.00 MHz</span>
        </div>

        <h2 className="editorial-headline">
          Advanced Systems, Computational Fabrication & Archival Doctrine
        </h2>

        <p className="editorial-lead-statement">
          HEAV3NS publishes formal position papers, executable contracts, and computational
          instruments that transition creative engineering from corporate software churn to
          intent-driven fabrication, bounded multi-agent execution, and 30-year archival preservation.
        </p>

        {/* Institutional Metrics Strip */}
        <div className="editorial-stats-strip">
          <div className="editorial-stat-item">
            <span className="stat-number">5</span>
            <span className="stat-label">WORKING PAPERS IN SERIES</span>
          </div>
          <div className="stat-divider" aria-hidden="true" />
          <div className="editorial-stat-item">
            <span className="stat-number">2.0</span>
            <span className="stat-label">RATIFIED RESEARCH MONOGRAPHS</span>
          </div>
          <div className="stat-divider" aria-hidden="true" />
          <div className="editorial-stat-item">
            <span className="stat-number">8-V</span>
            <span className="stat-label">ARCHIVAL PRESERVATION VECTORS</span>
          </div>
          <div className="stat-divider" aria-hidden="true" />
          <div className="editorial-stat-item">
            <span className="stat-number">100%</span>
            <span className="stat-label">INDEPENDENT REPRODUCIBILITY</span>
          </div>
        </div>
      </section>

      {/* 2. COVER MONOGRAPH FEATURE: WORKING PAPER 1.0 */}
      <section className="editorial-lead-feature" aria-labelledby="lead-monograph-title">
        <div className="editorial-cover-badge-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="research-pill research-pill--accent">{paper.serial} // LEAD COVER MONOGRAPH</span>
            <span className="research-pill">{paper.version}</span>
            <span className="research-pill">{paper.date}</span>
            <span className="research-pill research-pill--cyan">RATIFIED POSITION PAPER</span>
          </div>
          <ArchivalBadge
            serial="WP-2026-IDD"
            classification="COMPUTATIONAL FABRICATION"
            variant="barcode"
          />
        </div>

        {/* Formal academic H1 required by Playwright e2e test suite */}
        <h1 id="lead-monograph-title" className="editorial-lead-title">
          {paper.title}
        </h1>
        <div className="editorial-lead-subtitle">{paper.subtitle}</div>

        <div className="editorial-byline-bar">
          <div className="editorial-byline-item">
            <span className="byline-tag">CUSTODIAL AUTHORS:</span>
            <span className="byline-name">{paper.authors.join(' • ')}</span>
          </div>
          <div className="editorial-byline-item">
            <span className="byline-tag">INSTITUTION:</span>
            <span className="byline-name">{paper.institution} // SYSTEMS ARCHITECTURE</span>
          </div>
          <div className="editorial-byline-item">
            <span className="byline-tag">METRICS:</span>
            <span className="byline-name">~{paper.readingTimeMinutes} MIN READ • {paper.wordCount} WORDS • 10 SECTIONS</span>
          </div>
        </div>

        {/* Abstract Card: Essential for test pass & pedagogical clarity */}
        <div className="research-abstract-card" id="editorial-abstract">
          <div className="abstract-card-topbar">
            <div className="abstract-heading-cluster">
              <span className="research-abstract-badge">EXECUTIVE ABSTRACT // {paper.serial}</span>
              <span className="research-pill research-pill--cyan">CANONICAL RATIFICATION</span>
            </div>
            <span className="research-pill">{paper.classification}</span>
          </div>

          <p className="research-abstract-text">{paper.abstract}</p>

          <div className="abstract-thesis-callout">
            <span className="thesis-callout-label">CENTRAL FABRICATION THEOREM</span>
            <p className="thesis-callout-text">
              “The proposed cycle—Repository → Prompt → Heat → Prompt → Heat → Mold → Output—draws an
              analogy to pressure molding rather than conventional application product management.”
            </p>
          </div>

          <div className="research-keywords-row">
            <span className="research-keywords-label">INDEX TERMS:</span>
            {paper.keywords.map((kw) => (
              <span key={kw} className="keyword-tag">
                {kw}
              </span>
            ))}
          </div>
        </div>

        {/* Action Command Cluster for Lead Paper */}
        <div className="editorial-lead-actions">
          <button
            type="button"
            id="read-lead-monograph-btn"
            className="research-action-btn research-action-btn--primary"
            onClick={() => {
              sound.playClick(1050, 0.02);
              onReadMonograph();
            }}
          >
            <span>📄 Read Full Monograph (WP-001) →</span>
            <span className="btn-badge">10 SECTIONS</span>
          </button>

          <button
            type="button"
            className="research-action-btn"
            onClick={() => {
              sound.playClick(1100, 0.02);
              onOpenSimulator('card-engine');
            }}
          >
            <span>⚙ Launch Fabrication Lab</span>
            <span className="btn-badge">LAB DEMO</span>
          </button>

          <button
            type="button"
            className="research-action-btn"
            onClick={() => {
              sound.playClick(1200, 0.02);
              onDownloadDocx();
            }}
          >
            <span>📥 Download DOCX</span>
            <span className="btn-badge">{paper.fileSize}</span>
          </button>

          <button
            type="button"
            className="research-action-btn"
            onClick={() => {
              sound.playClick(1050, 0.02);
              onOpenCitation();
            }}
          >
            <span>📋 Cite Paper</span>
            <span className="btn-badge">BIBTEX / APA</span>
          </button>

          <button
            type="button"
            className="research-action-btn"
            onClick={() => {
              sound.playClick(1100, 0.02);
              onPrintPdf();
            }}
          >
            <span>🖨 Print / PDF</span>
            <span className="btn-badge">PRINT</span>
          </button>
        </div>
      </section>

      {/* 2B. NEW RATIFIED RESEARCH MONOGRAPH RELEASE // WP-002: BROCWIN */}
      <section className="editorial-brocwin-feature" aria-labelledby="brocwin-monograph-title">
        <div className="editorial-cover-badge-row">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <span className="research-pill research-pill--cyan">WP-002 // NEW RATIFIED MONOGRAPH</span>
            <span className="research-pill">{BROCWIN_ENVIRONMENT_PAPER.version}</span>
            <span className="research-pill">{BROCWIN_ENVIRONMENT_PAPER.date}</span>
            <span className="research-pill research-pill--accent">KNOWLEDGE CLOSEOUT 1.4.1</span>
          </div>
          <ArchivalBadge
            serial="WP-2026-BROCWIN"
            classification="COMPUTATIONAL ARCHAEOLOGY"
            variant="barcode"
          />
        </div>

        <h2 id="brocwin-monograph-title" className="editorial-lead-title" style={{ fontSize: 'clamp(1.8rem, 3.2vw, 2.75rem)' }}>
          {BROCWIN_ENVIRONMENT_PAPER.title}
        </h2>
        <div className="editorial-lead-subtitle">
          {BROCWIN_ENVIRONMENT_PAPER.subtitle}
        </div>

        <div className="editorial-byline-strip">
          <div className="byline-cluster">
            <span className="byline-label">CUSTODIAL AUTHORS:</span>
            <span className="byline-value">{BROCWIN_ENVIRONMENT_PAPER.authors.join(' • ')}</span>
          </div>
          <div className="byline-cluster">
            <span className="byline-label">COMMISSION:</span>
            <span className="byline-value">MAJO, Executive Chair, HEAV3NS // Prepared by Dr. GPT</span>
          </div>
        </div>

        {/* 2-Column Split: Empirical Telemetry & Executive Architecture */}
        <div className="brocwin-feature-grid">
          <div className="brocwin-feature-left">
            <div className="brocwin-curatorial-card" id="brocwin-abstract" style={{ marginBottom: 20 }}>
              <div className="abstract-card-header">
                <span className="abstract-card-label">EXECUTIVE CURATORIAL ABSTRACT</span>
                <span className="research-pill research-pill--cyan">EVIDENTIARY RECORD</span>
              </div>
              <p className="abstract-card-text">
                {BROCWIN_ENVIRONMENT_PAPER.abstract}
              </p>
              <div className="abstract-formula-callout">
                <span className="formula-tag">EXECUTION FORMULA // SYNTHETIC WASM BOUNDARY</span>
                <p className="formula-text">“{BROCWIN_ENVIRONMENT_PAPER.formulaSummary}”</p>
              </div>
            </div>

            {/* Empirical Telemetry Matrix */}
            <div className="brocwin-telemetry-grid">
              <div className="brocwin-telemetry-item">
                <span className="telemetry-value">440.70<span className="telemetry-unit">s</span></span>
                <span className="telemetry-label">COLD LOGIN STARTUP</span>
              </div>
              <div className="brocwin-telemetry-item">
                <span className="telemetry-value">438.80<span className="telemetry-unit">s</span></span>
                <span className="telemetry-label">WARM REUSED BOOT</span>
              </div>
              <div className="brocwin-telemetry-item">
                <span className="telemetry-value">1,073</span>
                <span className="telemetry-label">FRAME ADVANCES (31s)</span>
              </div>
              <div className="brocwin-telemetry-item">
                <span className="telemetry-value">321 / 321</span>
                <span className="telemetry-label">INPUT SHA-256 MATCH</span>
              </div>
              <div className="brocwin-telemetry-item">
                <span className="telemetry-value">2,229</span>
                <span className="telemetry-label">FROZEN FILE SCOPE</span>
              </div>
              <div className="brocwin-telemetry-item telemetry-item--blocked">
                <span className="telemetry-value" style={{ color: 'var(--heat)' }}>BLOCKED</span>
                <span className="telemetry-label">HONEST CLIENT CLOSEOUT</span>
              </div>
            </div>

            {/* Action Command Cluster */}
            <div className="editorial-lead-actions" style={{ marginTop: 20 }}>
              <button
                type="button"
                id="read-brocwin-monograph-btn"
                className="research-action-btn research-action-btn--primary"
                onClick={() => {
                  sound.playClick(1050, 0.02);
                  if (onSelectPaper) onSelectPaper('wp-002');
                  onReadMonograph('wp-002');
                }}
              >
                <span>📄 Read Full Monograph (WP-002) →</span>
                <span className="btn-badge">10 SECTIONS</span>
              </button>

              <button
                type="button"
                className="research-action-btn"
                style={{ borderColor: 'rgba(0, 240, 255, 0.4)', color: 'var(--cyan)' }}
                onClick={() => {
                  sound.playClick(1050, 0.02);
                  setBrocwinMediaTab('video');
                }}
              >
                <span>🎬 Watch Video (14:45)</span>
                <span className="btn-badge">POSTER</span>
              </button>

              <a
                href="/downloads/01-environment-as-executable-artifact.pdf"
                download="01-environment-as-executable-artifact.pdf"
                className="research-action-btn"
                onClick={() => sound.playClick(1100, 0.02)}
              >
                <span>📥 Curatorial Paper PDF</span>
                <span className="btn-badge">134 KB</span>
              </a>

              <a
                href="/downloads/03-technical-white-paper.pdf"
                download="03-technical-white-paper.pdf"
                className="research-action-btn"
                onClick={() => sound.playClick(1100, 0.02)}
              >
                <span>📥 Technical White Paper PDF</span>
                <span className="btn-badge">245 KB</span>
              </a>

              <a
                href="https://github.com/CardSorting/BROCWIN"
                target="_blank"
                rel="noopener noreferrer"
                className="research-action-btn"
                onClick={() => sound.playClick(1000, 0.02)}
              >
                <span>↗ GitHub: CardSorting/BROCWIN</span>
                <span className="btn-badge">REPO</span>
              </a>
            </div>
          </div>

          {/* Right Column: Execution Architecture Diagram / Video Walkthrough */}
          <div className="brocwin-feature-right">
            <div className="brocwin-diagram-card">
              <div className="figure-caption-bar">
                <div className="brocwin-media-tabs" role="tablist" aria-label="BROCWIN Media View">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={brocwinMediaTab === 'diagram'}
                    className={`brocwin-media-toggle-btn ${brocwinMediaTab === 'diagram' ? 'brocwin-media-toggle-btn--active' : ''}`}
                    onClick={() => {
                      sound.playClick(1000, 0.02);
                      setBrocwinMediaTab('diagram');
                    }}
                  >
                    <span>🖼 Architecture Diagram</span>
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={brocwinMediaTab === 'video'}
                    className={`brocwin-media-toggle-btn ${brocwinMediaTab === 'video' ? 'brocwin-media-toggle-btn--active' : ''}`}
                    onClick={() => {
                      sound.playClick(1050, 0.02);
                      setBrocwinMediaTab('video');
                    }}
                  >
                    <span>🎬 Video Walkthrough (14:45)</span>
                  </button>
                </div>
                <span className="research-pill research-pill--cyan">CARDSORTING / BROCWIN</span>
              </div>

              {brocwinMediaTab === 'video' ? (
                <div style={{ padding: 12 }}>
                  <ResearchBrocwinVideoPlayer />
                </div>
              ) : (
                <>
                  <div className="diagram-image-wrapper">
                    <img
                      src="/images/research/brocwin-architecture.svg"
                      alt="Execution architecture with browser and native-service boundaries"
                      className="brocwin-diagram-img"
                    />
                  </div>
                  <div className="diagram-caption-footer">
                    <p>
                      <strong>Execution Architecture:</strong> Native services and isolated SQL (127.0.0.1:15433)
                      remain outside the browser boundary. Original resources enter through a virtual filesystem;
                      network bytes leave through a local Python byte relay.
                    </p>
                    <div className="diagram-footer-actions">
                      <a
                        href="/downloads/evidence-index.pdf"
                        download="evidence-index.pdf"
                        className="diagram-link"
                      >
                        Shared Evidence Index (E01–E17) PDF ↗
                      </a>
                      <a
                        href="/downloads/02-handoff-and-roadmap.pdf"
                        download="02-handoff-and-roadmap.pdf"
                        className="diagram-link"
                      >
                        Technical Handoff & Continuation Roadmap PDF ↗
                      </a>
                      <a
                        href="/images/research/brocwin-poster.svg"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="diagram-link"
                      >
                        Exhibition Poster Session (SVG) ↗
                      </a>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUR CORE RESEARCH TRACKS & PILLARS */}
      <section className="editorial-pillars-section" aria-label="Core Research Pillars">
        <div className="editorial-section-header">
          <div>
            <span className="section-kicker">CURATED RESEARCH TRACKS</span>
            <h3 className="section-heading">Core Ontological Disciplines</h3>
          </div>
          <span className="research-pill research-pill--accent">4 ACTIVE DISCIPLINES</span>
        </div>

        <div className="editorial-pillars-grid">
          {/* Pillar 1 */}
          <div
            className="pillar-card pillar-card--featured"
            onClick={() => {
              sound.playClick(1050, 0.02);
              if (onSelectPaper) onSelectPaper('wp-001');
              onReadMonograph('wp-001');
            }}
          >
            <div className="pillar-card-top">
              <span className="pillar-serial">TRACK 01 // WP-001</span>
              <span className="pillar-badge pillar-badge--active">RATIFIED</span>
            </div>
            <h4 className="pillar-title">Computational Fabrication</h4>
            <p className="pillar-desc">
              Formalizing the shift from manual code instruction writing to boundary-setting: repository
              plasticity, directed computational heat, behavioral contract molds, and acceptance evidence.
            </p>
            <div className="pillar-footer">
              <span className="pillar-action-link">Open Ratified Monograph →</span>
              <span className="pillar-tag">THEORY & FOUNDATIONS</span>
            </div>
          </div>

          {/* Pillar 2 */}
          <div
            className="pillar-card pillar-card--featured"
            onClick={() => {
              sound.playClick(1050, 0.02);
              if (onSelectPaper) onSelectPaper('wp-002');
              onReadMonograph('wp-002');
            }}
          >
            <div className="pillar-card-top">
              <span className="pillar-serial">TRACK 02 // WP-002</span>
              <span className="pillar-badge pillar-badge--active" style={{ color: 'var(--cyan)', borderColor: 'var(--cyan)' }}>
                RATIFIED
              </span>
            </div>
            <h4 className="pillar-title">Synthetic Runtimes & Archaeology</h4>
            <p className="pillar-desc">
              BROCWIN: Browser-hosted execution of legacy Windows binaries in WebAssembly, reconstructed
              Win32 contracts, 440s boot observations, and the environment as an executable curatorial artifact.
            </p>
            <div className="pillar-footer">
              <span className="pillar-action-link" style={{ color: 'var(--cyan)' }}>
                Open Ratified Monograph (WP-002) →
              </span>
              <span className="pillar-tag">WASM & ARCHAEOLOGY</span>
            </div>
          </div>

          {/* Pillar 3 */}
          <div
            className="pillar-card"
            onClick={() => {
              sound.playClick(1050, 0.02);
              onOpenLibrary();
            }}
          >
            <div className="pillar-card-top">
              <span className="pillar-serial">TRACK 03 // WP-003</span>
              <span className="pillar-badge">DRAFTING</span>
            </div>
            <h4 className="pillar-title">Autonomous Physical Media</h4>
            <p className="pillar-desc">
              Translating virtual contractual states into physical trading card press manufacturing:
              precision lithography, holographic foiling matrices, and cryptographic NFC hardware serialization.
            </p>
            <div className="pillar-footer">
              <span className="pillar-action-link">Explore Dispatch WP-003 →</span>
              <span className="pillar-tag">HARD TECH & PRODUCTION</span>
            </div>
          </div>

          {/* Pillar 4 */}
          <div
            className="pillar-card"
            onClick={() => {
              sound.playClick(1050, 0.02);
              onOpenLibrary();
            }}
          >
            <div className="pillar-card-top">
              <span className="pillar-serial">TRACK 04 // WP-004</span>
              <span className="pillar-badge">PEER REVIEW</span>
            </div>
            <h4 className="pillar-title">Cognitive Governance & ACI</h4>
            <p className="pillar-desc">
              Anti-spiral self-healing architectures, multi-agent telemetry, sovereign checkpointing,
              and peer symmetry to defend against concentrated commercial foundation model lock-in.
            </p>
            <div className="pillar-footer">
              <span className="pillar-action-link">Explore Dispatch WP-004 →</span>
              <span className="pillar-tag">COGNITIVE SOVEREIGNTY</span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE INSTRUMENT SHOWCASE: THE THERMAL CYCLE STEPPER */}
      <section className="editorial-instrument-showcase" aria-label="Interactive Stepper Instrument">
        <div className="editorial-section-header">
          <div>
            <span className="section-kicker">INTERACTIVE PEDAGOGICAL INSTRUMENT</span>
            <h3 className="section-heading">The Pressure Molding State Diagram</h3>
          </div>
          <button
            type="button"
            className="research-action-btn"
            onClick={() => {
              sound.playClick(1100, 0.02);
              onOpenSimulator('card-engine');
            }}
          >
            <span>⚙ Launch Scenario Lab →</span>
          </button>
        </div>

        <ResearchFabricationCycle />
      </section>

      {/* 5. PUBLICATIONS REGISTER & SERIES CATALOG */}
      <section className="editorial-publications-catalog" aria-label="Working Papers Register">
        <div className="editorial-section-header">
          <div>
            <span className="section-kicker">SERIES REGISTER // PEER ARCHIVE</span>
            <h3 className="section-heading">Working Papers & Dispatches</h3>
          </div>
          <button
            type="button"
            className="research-action-btn"
            onClick={() => {
              sound.playClick(1050, 0.02);
              onOpenLibrary();
            }}
          >
            <span>📚 Browse Complete Library →</span>
          </button>
        </div>

        {/* Filter Pills & Live Search */}
        <div className="editorial-catalog-cockpit">
          <div className="catalog-search-wrap">
            <span className="catalog-search-icon" aria-hidden="true">🔍</span>
            <input
              type="search"
              className="catalog-search-input"
              placeholder="Search dispatches by title, serial, abstract, or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Search research papers"
            />
            {searchQuery && (
              <button
                type="button"
                className="catalog-clear-btn"
                onClick={() => setSearchQuery('')}
              >
                ✕
              </button>
            )}
          </div>

          <div className="catalog-filter-pills" role="tablist">
            {(
              [
                ['all', 'All Dispatches'],
                ['fabrication', 'Fabrication (IDD)'],
                ['systems', 'Systems Architecture'],
                ['hardtech', 'Hard Tech'],
                ['governance', 'Cognitive Governance'],
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={selectedFilter === key}
                className={`catalog-pill-btn ${selectedFilter === key ? 'catalog-pill-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setSelectedFilter(key);
                }}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Publications Grid */}
        <div className="editorial-papers-grid">
          {/* Ratified Monograph WP-001 Card */}
          {showFeaturedPaper1 && (
            <div className="editorial-paper-card editorial-paper-card--ratified">
              <div className="paper-card-ribbon">
                <span className="paper-serial-chip">{paper.serial}</span>
                <span className="paper-status-chip paper-status-chip--ratified">
                  RATIFIED POSITION PAPER
                </span>
              </div>
              <h4 className="paper-card-title">{paper.title}</h4>
              <div className="paper-card-subtitle">{paper.subtitle}</div>
              <p className="paper-card-abstract">{paper.abstract.slice(0, 220)}...</p>
              <div className="paper-card-footer">
                <button
                  type="button"
                  className="paper-card-link-btn"
                  onClick={() => {
                    sound.playClick(1050, 0.02);
                    if (onSelectPaper) onSelectPaper('wp-001');
                    onReadMonograph('wp-001');
                  }}
                >
                  Read Ratified Monograph →
                </button>
                <span className="paper-card-words">3,420 WORDS • ~18 MIN</span>
              </div>
            </div>
          )}

          {/* Ratified Monograph WP-002 BROCWIN Card */}
          {showBrocwinPaper && (
            <div className="editorial-paper-card editorial-paper-card--ratified" style={{ borderLeft: '3px solid var(--cyan)' }}>
              <div className="paper-card-ribbon">
                <span className="paper-serial-chip" style={{ color: 'var(--cyan)' }}>
                  {BROCWIN_ENVIRONMENT_PAPER.serial}
                </span>
                <span className="paper-status-chip paper-status-chip--ratified" style={{ color: 'var(--cyan)', borderColor: 'rgba(0, 240, 255, 0.35)' }}>
                  RATIFIED MONOGRAPH // 1.0.1
                </span>
              </div>
              <h4 className="paper-card-title">{BROCWIN_ENVIRONMENT_PAPER.title}</h4>
              <div className="paper-card-subtitle">{BROCWIN_ENVIRONMENT_PAPER.subtitle}</div>
              <p className="paper-card-abstract">{BROCWIN_ENVIRONMENT_PAPER.abstract.slice(0, 220)}...</p>
              <div className="paper-card-footer">
                <button
                  type="button"
                  className="paper-card-link-btn"
                  style={{ color: 'var(--cyan)' }}
                  onClick={() => {
                    sound.playClick(1050, 0.02);
                    if (onSelectPaper) onSelectPaper('wp-002');
                    onReadMonograph('wp-002');
                  }}
                >
                  Read Ratified Monograph →
                </button>
                <span className="paper-card-words">4,820 WORDS • ~14 MIN</span>
              </div>
            </div>
          )}

          {/* Forthcoming Dispatches */}
          {filteredForthcoming.map((fp) => (
            <div key={fp.serial} className="editorial-paper-card">
              <div className="paper-card-ribbon">
                <span className="paper-serial-chip">{fp.serial}</span>
                <span className="paper-status-chip">{fp.status}</span>
              </div>
              <h4 className="paper-card-title">{fp.title}</h4>
              <div className="paper-card-subtitle">{fp.subtitle}</div>
              <p className="paper-card-abstract">{fp.abstractPreview}</p>
              <div className="paper-card-footer">
                <button
                  type="button"
                  className="paper-card-link-btn"
                  onClick={() => {
                    sound.playClick(1050, 0.02);
                    onOpenLibrary();
                  }}
                >
                  View Dispatch Abstract →
                </button>
                <span className="paper-card-tag">{fp.tag}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 6. DIRECTORIAL RESEARCH METHODOLOGY & INVARIANTS DOCTRINE */}
      <section className="editorial-doctrine-section" aria-label="Research Methodology Doctrine">
        <div className="editorial-section-header">
          <div>
            <span className="section-kicker">SCIENTIFIC DISCIPLINE</span>
            <h3 className="section-heading">The 5 Directorial Acceptance Invariants</h3>
          </div>
          <span className="research-pill">METHODOLOGY</span>
        </div>

        <div className="doctrine-invariants-grid">
          <div className="invariant-box">
            <span className="invariant-num">INVARIANT 01</span>
            <h5>Behavioral Contracts over Guesswork</h5>
            <p>
              Objects are defined as declarative bundles of entry conditions, state schemas, and verified exit rights,
              rather than relying on unpredictable stochastic agent emergence.
            </p>
          </div>

          <div className="invariant-box">
            <span className="invariant-num">INVARIANT 02</span>
            <h5>Empirical Verification over Plausible Diffs</h5>
            <p>
              A persuasive prompt or syntactically valid code diff does not establish conformance. The artifact
              must pass deterministic test suites and regression harnesses before acceptance.
            </p>
          </div>

          <div className="invariant-box">
            <span className="invariant-num">INVARIANT 03</span>
            <h5>Human Directorial Custody</h5>
            <p>
              Delegating code implementation to inference models does not remove authorial responsibility.
              The director retains ethical, legal, and artistic accountability for every accepted line.
            </p>
          </div>

          <div className="invariant-box">
            <span className="invariant-num">INVARIANT 04</span>
            <h5>8-Vector Archival Provenance</h5>
            <p>
              Preserving an executable edition requires locking source Git commits, pinned toolchains, asset bitstreams,
              and test harnesses rather than assuming eternal cloud hosting.
            </p>
          </div>

          <div className="invariant-box">
            <span className="invariant-num">INVARIANT 05</span>
            <h5>Intellectual Honesty on Boundaries</h5>
            <p>
              Known failure modes, probabilistic non-determinism, and performance ceilings are explicitly retained
              in the provenance log rather than covered up with production hype.
            </p>
          </div>
        </div>
      </section>

      {/* 7. SCHOLARLY INQUIRY & PEER DISPATCH */}
      <section className="editorial-peer-coordination" aria-label="Peer Inquiry Coordination">
        <div className="peer-coordination-inner">
          <div className="peer-coordination-text">
            <h4>Peer Review, Verification & Academic Coordination</h4>
            <p>
              HEAV3NS welcomes independent scholarly study, adversarial replication, and fork validation
              from researchers in programming language theory, autonomous systems, and digital preservation.
              Access canonical schema definitions or consult MAJO AI Synthetic Resident.
            </p>
          </div>
          <div className="peer-coordination-actions">
            <Link
              href="/contact"
              className="research-action-btn research-action-btn--primary"
              onClick={() => sound.playClick(1050, 0.02)}
            >
              <span>SUBMIT RESEARCH DISPATCH</span>
              <span className="btn-badge">PEER INQUIRY</span>
            </Link>
            <Link
              href="/majo"
              className="research-action-btn"
              onClick={() => sound.playClick(1100, 0.02)}
            >
              <span>CONSULT MAJO AI RESIDENT</span>
              <span className="btn-badge">GLM-4.7 CODEX</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
