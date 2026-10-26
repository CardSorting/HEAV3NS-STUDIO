'use client';

/**
 * [LAYER: UI] GovernanceClient:
 * Canonical interactive presentation of EXECUTIVE COMMISSION 001 (REVISED)
 * and the Foundational Philosophy-Governed Organizational Model.
 */

import React, { useState, useMemo, useCallback, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  EXECUTIVE_COMMISSION_001,
  FOUR_PART_ARCHITECTURE,
  EVIDENCE_DISCIPLINE_ITEMS,
  AUDITED_GOVERNANCE_FILES,
  type ArchitecturalPillar,
} from '../../domain/governance';
import { EGG_BOARD_MEMBER, MAJO_BOARD_MEMBER } from '../../domain/board';
import { sound } from '../../core/audio';
import { GovernanceArchitectureInteractive } from './GovernanceArchitectureInteractive';
import { GovernanceCitationModal } from './GovernanceCitationModal';
import { GovernanceShortcutsModal } from './GovernanceShortcutsModal';
import { GovernanceCommandPalette } from './GovernanceCommandPalette';
import { GovernanceStrategyDiagrams } from './GovernanceStrategyDiagrams';
import { GovernanceGraphicsVault } from './GovernanceGraphicsVault';
import { GovernanceGraphicInspectorModal } from './GovernanceGraphicInspectorModal';
import { GovernanceThreeSentenceTester } from './GovernanceThreeSentenceTester';

type ActiveViewTab = 'architecture' | 'commission-text' | 'discipline-matrix' | 'audited-systems' | 'minimal-protocol';
type DisciplineFilter = 'all' | 'established' | 'proposed' | 'unknown';

export function GovernanceClient() {
  const [activeTab, setActiveTab] = useState<ActiveViewTab>('architecture');
  const [selectedPillarId, setSelectedPillarId] = useState<string>('philosophy');
  const [disciplineFilter, setDisciplineFilter] = useState<DisciplineFilter>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Ergonomic Modals State
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isCitationOpen, setIsCitationOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isGraphicInspectorOpen, setIsGraphicInspectorOpen] = useState(false);
  const [inspectingGraphicId, setInspectingGraphicId] = useState<'architecture' | 'cycle'>('architecture');

  // World-Class Ergonomics: Reading Progress, Audio Toggle & Commission Search
  const [scrollProgress, setScrollProgress] = useState(0);
  const [commissionSearchQuery, setCommissionSearchQuery] = useState('');
  const [isAudioMuted, setIsAudioMuted] = useState(false);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('heav3ns_audio_muted');
      if (stored === 'true') setIsAudioMuted(true);
    }
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.max(0, (window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((c) => (c === msg ? null : c));
    }, 2800);
  }, []);

  const toggleAudioMute = useCallback(() => {
    setIsAudioMuted((prev) => {
      const next = !prev;
      if (typeof window !== 'undefined') {
        localStorage.setItem('heav3ns_audio_muted', next ? 'true' : 'false');
      }
      showToast(next ? 'AUDIO CLICKS MUTED' : 'AUDIO CLICKS UNMUTED');
      return next;
    });
  }, [showToast]);

  const handleOpenGraphicInspector = useCallback((id: 'architecture' | 'cycle' = 'architecture') => {
    sound.playClick(1100, 0.02);
    setInspectingGraphicId(id);
    setIsGraphicInspectorOpen(true);
  }, []);

  const handleCopyProvenance = useCallback(() => {
    sound.playClick(1150, 0.02);
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(EXECUTIVE_COMMISSION_001.provenanceHash).then(() => {
        showToast('COPIED COMM-001 PROVENANCE HASH TO CLIPBOARD');
      });
    }
  }, [showToast]);

  // URL Hash synchronization on load
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      if (
        hash === 'architecture' ||
        hash === 'commission-text' ||
        hash === 'discipline-matrix' ||
        hash === 'audited-systems' ||
        hash === 'minimal-protocol'
      ) {
        setActiveTab(hash as ActiveViewTab);
      }
    }
  }, []);

  // Sync hash when activeTab changes
  const switchTab = useCallback((tab: ActiveViewTab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      window.history.replaceState(null, '', `#${tab}`);
    }
  }, []);

  // Global Keyboard Navigation (⌘K, /, 1-5, C, P, ?)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      // ⌘K or Ctrl+K -> Spotlight Command Menu
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sound.playClick(1100, 0.02);
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      if (isInput) {
        if (e.key === 'Escape') {
          setIsCommandPaletteOpen(false);
          setIsCitationOpen(false);
          setIsShortcutsOpen(false);
        }
        return;
      }

      if (e.key === '/') {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        setIsCommandPaletteOpen(true);
      } else if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setIsShortcutsOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        sound.playClick(1100, 0.02);
        setIsCitationOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'g') {
        e.preventDefault();
        handleOpenGraphicInspector('architecture');
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        handleCopyProvenance();
      } else if (e.key === '1') {
        sound.playClick(1000, 0.02);
        switchTab('architecture');
      } else if (e.key === '2') {
        sound.playClick(1000, 0.02);
        switchTab('commission-text');
      } else if (e.key === '3') {
        sound.playClick(1000, 0.02);
        switchTab('discipline-matrix');
      } else if (e.key === '4') {
        sound.playClick(1000, 0.02);
        switchTab('audited-systems');
      } else if (e.key === '5') {
        sound.playClick(1000, 0.02);
        switchTab('minimal-protocol');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleCopyProvenance, handleOpenGraphicInspector, switchTab]);

  const selectedPillar = useMemo(() => {
    return FOUR_PART_ARCHITECTURE.find((p) => p.id === selectedPillarId) || FOUR_PART_ARCHITECTURE[0];
  }, [selectedPillarId]);

  const filteredDisciplineItems = useMemo(() => {
    if (disciplineFilter === 'all') return EVIDENCE_DISCIPLINE_ITEMS;
    return EVIDENCE_DISCIPLINE_ITEMS.filter((item) => item.tier === disciplineFilter);
  }, [disciplineFilter]);

  return (
    <main className="gov-surface">
      {/* Reading Depth Progress Indicator */}
      <div className="gov-reading-progress-track" aria-hidden="true">
        <div className="gov-reading-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          style={{
            position: 'fixed',
            bottom: '24px',
            right: '24px',
            background: 'rgba(7, 8, 7, 0.95)',
            border: '1px solid #d4af37',
            padding: '12px 20px',
            borderRadius: '6px',
            fontFamily: 'var(--mono)',
            fontSize: '11px',
            color: '#d4af37',
            letterSpacing: '0.08em',
            zIndex: 100,
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.6)',
          }}
        >
          {toastMessage}
        </div>
      )}

      {/* HUD Header Masthead */}
      <header className="gov-masthead" role="banner">
        <div className="gov-masthead__brand">
          <Link
            href="/"
            className="gov-masthead__wordmark"
            aria-label="Return to HEAV3NS main surface"
            onClick={() => sound.playClick(900, 0.02)}
          >
            HEAV<span>3</span>NS
          </Link>
          <span className="gov-masthead__slash" aria-hidden="true">∕</span>
          <span className="gov-masthead__tag">FOUNDATIONAL GOVERNANCE</span>
        </div>

        <div className="gov-masthead__status" aria-live="polite">
          <span className="gov-masthead__dot" aria-hidden="true" />
          <span>COMM-001 RATIFIED // OCT 26, 2026 // PHILOSOPHY-GOVERNED</span>
        </div>

        <nav className="gov-masthead__actions" aria-label="Governance Navigation">
          <button
            type="button"
            className="gov-nav-btn--primary"
            onClick={() => {
              sound.playClick(1100, 0.02);
              setIsCommandPaletteOpen(true);
            }}
            title="Open Spotlight Command Palette (⌘K or /)"
          >
            <span>⌘K SPOTLIGHT</span>
          </button>
          <button
            type="button"
            className="gov-nav-link"
            onClick={() => {
              sound.playClick(1050, 0.02);
              setIsCitationOpen(true);
            }}
            title="Cite Executive Commission 001 (BibTeX, APA, etc.)"
          >
            CITE
          </button>
          <button
            type="button"
            className="gov-nav-link"
            onClick={() => {
              sound.playClick(1050, 0.02);
              if (typeof window !== 'undefined') window.print();
            }}
            title="Print or Save Official Institutional Monograph (⌘P)"
          >
            PRINT
          </button>
          <button
            type="button"
            className="gov-nav-link"
            onClick={() => handleOpenGraphicInspector('architecture')}
            title="Inspect 4K Master Infographics Lightbox (Hotkey G)"
          >
            GRAPHICS (G)
          </button>
          <button
            type="button"
            className={`gov-audio-toggle ${isAudioMuted ? 'gov-audio-toggle--muted' : ''}`}
            onClick={toggleAudioMute}
            title={isAudioMuted ? 'Unmute Audio Clicks' : 'Mute Audio Clicks'}
          >
            <span>{isAudioMuted ? '🔇 MUTED' : '🔊 SFX'}</span>
          </button>
          <button
            type="button"
            className="gov-nav-link"
            onClick={() => {
              sound.playClick(1050, 0.02);
              setIsShortcutsOpen(true);
            }}
            title="Keyboard Shortcuts (?)"
          >
            HOTKEYS (?)
          </button>
          <Link
            href="/practitioners"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
            title="Practitioner Sovereignty & Autonomy Covenant"
          >
            PRACTITIONERS
          </Link>
          <Link
            href="/practitioners/agents"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
            title="Agentic Practitioner Protocol for AI Agents"
            style={{ color: '#4fc3f7' }}
          >
            AGENTS (AI)
          </Link>
          <Link
            href="/board"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
          >
            BOARD DIRECTORY
          </Link>
          <Link
            href="/board/egg"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
          >
            FOUNDER EGG
          </Link>
          <Link
            href="/research"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
            title="Working Papers & Research"
          >
            PAPERS
          </Link>
          <Link
            href="/about"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
            title="About HEAV3NS"
          >
            ABOUT
          </Link>
          <button
            type="button"
            className="gov-nav-btn--primary"
            onClick={handleCopyProvenance}
            title="Copy Cryptographic Provenance Hash (P)"
          >
            <span>VERIFY PROVENANCE 🔍</span>
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="gov-hero">
        <div className="gov-badge-row">
          <span className="gov-badge gov-badge--gold">
            👑 EXECUTIVE COMMISSION 001 — REVISED
          </span>
          <span className="gov-badge gov-badge--crimson">
            FOUNDATIONAL MANDATE
          </span>
          <span className="gov-badge gov-badge--muted">
            RATIFIED OCTOBER 26, 2026
          </span>
          <span className="gov-badge gov-badge--gold">
            PRINCIPAL: EGG ∕∕ ISSUED BY: MAJO
          </span>
        </div>

        <h1 className="gov-hero__title">
          HEAV3NS: <span>ORGANIZATIONAL DEFINITION</span> & PHILOSOPHY-GOVERNED MODEL
        </h1>

        <p className="gov-hero__lead">
          Establishing the organizational architecture of HEAV3NS from first principles: defining its four equipotent
          expressions, rejecting universal institutional arbitration, safeguarding practitioner autonomy, and
          protecting the founder’s immediate priority of shipping applications.
        </p>

        {/* The Governing Axiom Card */}
        <div className="gov-axiom-card">
          <div className="gov-axiom-card__meta">
            <span className="gov-axiom-card__label">
              ✦ CORE GOVERNING PRINCIPLE (COMMISSION SECTION 4)
            </span>
            <span className="gov-axiom-card__date">
              CANONICAL RATIFICATION: COMM-2026-10-26-EXEC-001
            </span>
          </div>

          <blockquote className="gov-axiom-card__quote">
            "{EXECUTIVE_COMMISSION_001.coreMaxim}"
          </blockquote>

          <div className="gov-axiom-card__maxim">
            <strong>THE INSTITUTIONAL TRUTH:</strong> {EXECUTIVE_COMMISSION_001.operatingSummary}
          </div>
        </div>

        {/* World-Class Quick Outline Rail */}
        <div className="gov-quick-nav-rail" role="navigation" aria-label="Quick Section Anchors">
          <span style={{ fontSize: '10px', fontFamily: 'var(--mono)', color: '#d4af37', paddingRight: '4px' }}>
            JUMP TO:
          </span>
          <button
            type="button"
            className="gov-quick-nav-pill"
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('architecture');
            }}
          >
            🏛️ Four-Part Model
          </button>
          <button
            type="button"
            className="gov-quick-nav-pill"
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('architecture');
              setTimeout(() => document.getElementById('strategy-graphics')?.scrollIntoView({ behavior: 'smooth' }), 50);
            }}
          >
            📊 Strategy Schematics
          </button>
          <button
            type="button"
            className="gov-quick-nav-pill"
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('architecture');
              setTimeout(() => document.getElementById('canonical-infographics')?.scrollIntoView({ behavior: 'smooth' }), 50);
            }}
          >
            🖼️ 4K Masters Vault
          </button>
          <button
            type="button"
            className="gov-quick-nav-pill"
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('commission-text');
            }}
          >
            📜 Commission 001 Text
          </button>
          <button
            type="button"
            className="gov-quick-nav-pill"
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('discipline-matrix');
            }}
          >
            ⚖️ Evidence Discipline Matrix
          </button>
          <button
            type="button"
            className="gov-quick-nav-pill"
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('minimal-protocol');
              setTimeout(() => document.getElementById('three-sentence-tester')?.scrollIntoView({ behavior: 'smooth' }), 50);
            }}
          >
            ⚡ Three-Sentence Invariant Tester
          </button>
          <button
            type="button"
            className="gov-quick-nav-pill"
            onClick={() => {
              sound.playClick(1000, 0.02);
              document.getElementById('signatories')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            ✍️ Leadership Signatories
          </button>
          <Link
            href="/practitioners"
            className="gov-quick-nav-pill"
            onClick={() => sound.playClick(1000, 0.02)}
          >
            🕊️ Practitioner Covenant
          </Link>
          <Link
            href="/practitioners/agents"
            className="gov-quick-nav-pill"
            onClick={() => sound.playClick(1000, 0.02)}
            style={{ borderColor: 'rgba(79, 195, 247, 0.4)', color: '#4fc3f7' }}
          >
            🤖 Agentic Protocol
          </Link>
        </div>

        {/* Interactive View Tabs */}
        <div className="gov-nav-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'architecture'}
            className={`gov-tab-btn ${activeTab === 'architecture' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('architecture');
            }}
          >
            01. FOUR-PART ARCHITECTURE
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'commission-text'}
            className={`gov-tab-btn ${activeTab === 'commission-text' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('commission-text');
            }}
          >
            02. COMMISSION 001 TEXT
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'discipline-matrix'}
            className={`gov-tab-btn ${activeTab === 'discipline-matrix' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('discipline-matrix');
            }}
          >
            03. EVIDENCE DISCIPLINE MATRIX
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'audited-systems'}
            className={`gov-tab-btn ${activeTab === 'audited-systems' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('audited-systems');
            }}
          >
            04. AUDITED EXISTING SYSTEMS
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'minimal-protocol'}
            className={`gov-tab-btn ${activeTab === 'minimal-protocol' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              switchTab('minimal-protocol');
            }}
          >
            05. MINIMAL GOVERNANCE PROTOCOL
          </button>
        </div>

        {/* TAB 1: FOUR-PART ARCHITECTURE */}
        {activeTab === 'architecture' && (
          <div>
            {/* Interactive Four-Part Architecture Flow Diagram */}
            <GovernanceArchitectureInteractive
              selectedPillarId={selectedPillarId}
              onSelectPillar={setSelectedPillarId}
            />

            {/* Rich Visual Strategy Schematics Suite */}
            <GovernanceStrategyDiagrams onOpenInspector={handleOpenGraphicInspector} />

            {/* Canonical 4K Infographics Repository */}
            <GovernanceGraphicsVault onOpenGraphic={handleOpenGraphicInspector} />

            <div className="gov-pillars-grid">
              {FOUR_PART_ARCHITECTURE.map((pillar) => {
                const isSelected = selectedPillarId === pillar.id;
                return (
                  <div
                    key={pillar.id}
                    className={`gov-pillar-card ${isSelected ? 'gov-pillar-card--active' : ''}`}
                    onClick={() => {
                      sound.playClick(1050, 0.02);
                      setSelectedPillarId(pillar.id);
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="gov-pillar-card__icon">{pillar.icon}</div>
                    <div className="gov-pillar-card__verb">{pillar.verb}</div>
                    <h3 className="gov-pillar-card__title">{pillar.title}</h3>
                    <div className="gov-pillar-card__subtitle">{pillar.subtitle}</div>
                    <p className="gov-pillar-card__summary">{pillar.summary}</p>
                    <div className="gov-pillar-card__axiom-box">{pillar.keyAxiom}</div>
                  </div>
                );
              })}
            </div>

            {/* Selected Pillar Deep Dive Inspector */}
            <div
              style={{
                background: 'rgba(14, 16, 14, 0.92)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                borderRadius: '8px',
                padding: '32px',
                marginBottom: '48px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <span style={{ fontSize: '28px' }}>{selectedPillar.icon}</span>
                <div>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--mono)', color: '#d4af37', letterSpacing: '0.12em' }}>
                    DETAILED PILLAR INSPECTOR ∕∕ {selectedPillar.verb}
                  </span>
                  <h3 style={{ margin: '2px 0 0', fontSize: '24px', fontFamily: 'var(--display)', color: 'var(--bone)' }}>
                    {selectedPillar.title}
                  </h3>
                </div>
              </div>

              <p style={{ fontSize: '15px', color: '#c9cbc5', lineHeight: 1.6, marginBottom: '24px' }}>
                {selectedPillar.functionScope}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
                <div style={{ background: 'rgba(7, 8, 7, 0.6)', padding: '18px', borderRadius: '6px', border: '1px solid rgba(212, 175, 55, 0.2)' }}>
                  <h4 style={{ margin: '0 0 10px', fontSize: '11px', fontFamily: 'var(--mono)', color: '#d4af37', letterSpacing: '0.1em' }}>
                    ESTABLISHED MANDATES
                  </h4>
                  <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#c9cbc5', lineHeight: 1.6 }}>
                    {selectedPillar.establishedAspects.map((aspect, i) => (
                      <li key={i}>{aspect}</li>
                    ))}
                  </ul>
                </div>

                {selectedPillar.reformedAspects && selectedPillar.reformedAspects.length > 0 && (
                  <div style={{ background: 'rgba(139, 21, 27, 0.1)', padding: '18px', borderRadius: '6px', border: '1px solid rgba(139, 21, 27, 0.3)' }}>
                    <h4 style={{ margin: '0 0 10px', fontSize: '11px', fontFamily: 'var(--mono)', color: '#ef5350', letterSpacing: '0.1em' }}>
                      REFORMED & TERMINATED FUNCTIONS
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#c9cbc5', lineHeight: 1.6 }}>
                      {selectedPillar.reformedAspects.map((aspect, i) => (
                        <li key={i}>{aspect}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedPillar.openQuestions && selectedPillar.openQuestions.length > 0 && (
                  <div style={{ background: 'rgba(7, 8, 7, 0.6)', padding: '18px', borderRadius: '6px', border: '1px solid rgba(244, 243, 236, 0.15)' }}>
                    <h4 style={{ margin: '0 0 10px', fontSize: '11px', fontFamily: 'var(--mono)', color: 'var(--ash)', letterSpacing: '0.1em' }}>
                      OPEN QUESTIONS FOR EGG
                    </h4>
                    <ul style={{ margin: 0, paddingLeft: '18px', fontSize: '13px', color: '#c9cbc5', lineHeight: 1.6 }}>
                      {selectedPillar.openQuestions.map((q, i) => (
                        <li key={i}>{q}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* The Structural Pivot: Rejection of Museum Arbitration */}
            <div className="gov-pivot-card">
              <span className="gov-badge gov-badge--crimson" style={{ marginBottom: '12px' }}>
                STRUCTURAL PIVOT
              </span>
              <h3 className="gov-pivot-card__title">
                The Rejection of Universal Museum Arbitration
              </h3>
              <p style={{ color: '#c9cbc5', fontSize: '14.5px', lineHeight: 1.6, margin: 0 }}>
                Under the former intended arrangement, the museum served as a universal arbitrator of rules,
                prescribing what could be published, researched, developed, or worked on across HEAV3NS.
                Executive Commission 001 formally terminates that universal arbitration role.
              </p>

              <div className="gov-pivot-comparison">
                <div className="gov-pivot-box gov-pivot-box--former">
                  <h4>FORMER INTENDED MODEL (REJECTED)</h4>
                  <p>
                    The museum acted as a centralized gatekeeper. Creative, technical, and research output required
                    universal administrative clearance. Preservation was conflated with universal authority over all future work.
                  </p>
                </div>

                <div className="gov-pivot-box gov-pivot-box--ratified">
                  <h4>RATIFIED PHILOSOPHY-GOVERNED MODEL</h4>
                  <p>
                    Preservation remains valuable for archival memory and historical context, but preservation does not confer
                    authority to govern future creative decisions. Practitioners embody the philosophy autonomously without gatekeeping.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: COMMISSION 001 FULL TEXT */}
        {activeTab === 'commission-text' && (
          <div
            style={{
              background: 'rgba(14, 16, 14, 0.85)',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              borderRadius: '8px',
              padding: '36px',
              marginBottom: '48px',
              lineHeight: 1.7,
            }}
          >
            <div style={{ borderBottom: '1px solid rgba(212, 175, 55, 0.2)', paddingBottom: '20px', marginBottom: '24px' }}>
              <span style={{ fontSize: '11px', fontFamily: 'var(--mono)', color: '#d4af37', letterSpacing: '0.12em' }}>
                EXECUTIVE COMMISSION 001 — REVISED
              </span>
              <h2 style={{ margin: '6px 0', fontSize: '28px', fontFamily: 'var(--display)', color: 'var(--bone)' }}>
                HEAV3NS: Organizational Definition and Establishment of a Philosophy-Governed Model
              </h2>
              <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', fontSize: '12px', fontFamily: 'var(--mono)', color: 'var(--ash)', marginTop: '8px' }}>
                <span>ISSUED BY: MAJO, Executive Chair</span>
                <span>PRINCIPAL: Egg, Founder, Artist and Producer</span>
                <span>COMMISSIONED TO: HEAV3NS Agent</span>
              </div>
            </div>

            {/* Live Search & Filter Bar */}
            <div className="gov-clause-search-bar">
              <span style={{ color: '#d4af37' }}>🔍</span>
              <input
                type="text"
                className="gov-clause-search-input"
                placeholder="Search Commission clauses (e.g. 'arbitration', 'application', 'preservation', 'venture')..."
                value={commissionSearchQuery}
                onChange={(e) => setCommissionSearchQuery(e.target.value)}
              />
              {commissionSearchQuery && (
                <button
                  type="button"
                  style={{ background: 'transparent', border: 'none', color: 'var(--ash)', cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: '11px' }}
                  onClick={() => setCommissionSearchQuery('')}
                >
                  CLEAR
                </button>
              )}
            </div>

            {/* Quick Section Jump Pills */}
            <div className="gov-clause-section-jump-row">
              <span style={{ fontSize: '10px', fontFamily: 'var(--mono)', color: '#d4af37', alignSelf: 'center', marginRight: '4px' }}>
                SECTIONS:
              </span>
              {[
                { id: 'sec-1', label: '§1 Purpose' },
                { id: 'sec-2', label: '§2 What HEAV3NS is' },
                { id: 'sec-3', label: '§3 Architecture' },
                { id: 'sec-4', label: '§4 Governing Principle' },
                { id: 'sec-5', label: '§5 Practitioner Autonomy' },
                { id: 'sec-6', label: '§6 Founder Role' },
                { id: 'sec-7', label: '§7 The Maxim' },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  className="gov-clause-jump-btn"
                  onClick={() => {
                    sound.playClick(1000, 0.02);
                    document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            <div style={{ color: '#d2d4cd', fontSize: '14.5px' }}>
              <div id="sec-1" style={{ scrollMarginTop: '80px', marginBottom: '24px' }}>
                <h3 style={{ color: '#d4af37', fontSize: '18px', fontFamily: 'var(--display)' }}>1. Purpose</h3>
                <p>
                  HEAV3NS is establishing its organizational model through this commission. The structure described below has not previously
                  been documented as a unified organizational mandate. The agent must therefore treat this commission as foundational context,
                  not as a change request against an assumed existing constitution or organizational chart.
                </p>
                <p>
                  The assignment is to document what HEAV3NS is, define the relationships between its constituent expressions, and formalize
                  its transition from institution-centered governance to philosophy-centered practice.
                </p>
              </div>

              <div id="sec-2" style={{ scrollMarginTop: '80px', marginBottom: '24px' }}>
                <h3 style={{ color: '#d4af37', fontSize: '18px', fontFamily: 'var(--display)' }}>2. What HEAV3NS is</h3>
                <p>
                  HEAV3NS is a cultural and artistic undertaking built around a philosophy that inspires practitioners to create, interpret,
                  and engage with ideas through different forms of activity.
                </p>
                <p>
                  Its founder, Egg, is both an artist and a producer of artifacts. The work includes the creation of artifacts and experiences,
                  the development of technology through which people engage with ideas, and the preservation of the resulting cultural history.
                </p>
                <p>
                  HEAV3NS is not adequately defined as a technology startup, a museum, or a religion in isolation. These are distinct expressions
                  through which the overarching philosophy can be practiced. The philosophy is the organizing foundation. The organizational
                  expressions serve it.
                </p>
              </div>

              <div id="sec-3" style={{ scrollMarginTop: '80px', marginBottom: '24px' }}>
                <h3 style={{ color: '#d4af37', fontSize: '18px', fontFamily: 'var(--display)' }}>3. The organizational architecture</h3>
                <p>
                  The architecture establishes four distinct expressions:
                  <br /><strong>A. HEAV3NS Philosophy:</strong> Foundational ideas and orientation inspiring action, embodied rather than enforced.
                  <br /><strong>B. Religious Expression:</strong> Belief in and engagement with ideas emerging from HEAV3NS.
                  <br /><strong>C. Technology Venture:</strong> Production of artifacts, tools, and applications. Immediate priority: shipping two applications.
                  <br /><strong>D. Museum and Cultural Preservation:</strong> Archival memory and context. Universal arbitration function rejected.
                </p>
              </div>

              <div id="sec-4" style={{ scrollMarginTop: '80px', marginBottom: '24px' }}>
                <h3 style={{ color: '#d4af37', fontSize: '18px', fontFamily: 'var(--display)' }}>4. The new governing principle</h3>
                <p style={{ fontStyle: 'italic', color: '#fff', fontSize: '16px' }}>
                  "Philosophy inspires action; organizational expressions enable, produce, or preserve its manifestations."
                </p>
                <p>
                  The philosophy is not to be reduced to an exhaustive compliance manual. Its purpose is to inform the judgment and practice of people
                  who choose to embody it. The expressions are not automatically sovereign over one another.
                </p>
              </div>

              <div id="sec-5" style={{ scrollMarginTop: '80px', marginBottom: '24px' }}>
                <h3 style={{ color: '#d4af37', fontSize: '18px', fontFamily: 'var(--display)' }}>5. Practitioner participation and autonomy</h3>
                <p>
                  Practitioners may opt into or out of participation. They may interpret the philosophy through their own work without being required
                  to reproduce the founder's exact judgments or creative methods. Participation under the HEAV3NS banner does not entail surrendering
                  artistic agency to a centralized governing body.
                </p>
              </div>

              <div id="sec-6" style={{ scrollMarginTop: '80px', marginBottom: '24px' }}>
                <h3 style={{ color: '#d4af37', fontSize: '18px', fontFamily: 'var(--display)' }}>6. The founder's role</h3>
                <p>
                  Egg is the founder, principal artist, and producer of HEAV3NS artifacts. The new model is intended to reduce the need for Egg to serve
                  as the universal administrator and arbitrator of HEAV3NS practice. Egg retains absolute authority over the founder's own work, while
                  unnecessary governance overhead is prevented from displacing artifact and application production.
                </p>
              </div>

              <div id="sec-7" style={{ scrollMarginTop: '80px', marginBottom: '24px' }}>
                <h3 style={{ color: '#d4af37', fontSize: '18px', fontFamily: 'var(--display)' }}>7. The Maxim</h3>
                <p style={{ fontWeight: 700, color: '#d4af37', fontSize: '16px' }}>
                  "The philosophy inspires. Practitioners embody. The venture produces. The museum remembers."
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: EVIDENCE & DECISION DISCIPLINE MATRIX */}
        {activeTab === 'discipline-matrix' && (
          <div>
            <div style={{ display: 'flex', gap: '8px', marginBottom: '20px', flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`gov-tab-btn ${disciplineFilter === 'all' ? 'gov-tab-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setDisciplineFilter('all');
                }}
              >
                ALL TIERS ({EVIDENCE_DISCIPLINE_ITEMS.length})
              </button>
              <button
                type="button"
                className={`gov-tab-btn ${disciplineFilter === 'established' ? 'gov-tab-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setDisciplineFilter('established');
                }}
              >
                ESTABLISHED BY COMMISSION 001
              </button>
              <button
                type="button"
                className={`gov-tab-btn ${disciplineFilter === 'proposed' ? 'gov-tab-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setDisciplineFilter('proposed');
                }}
              >
                PROPOSED BY AGENT
              </button>
              <button
                type="button"
                className={`gov-tab-btn ${disciplineFilter === 'unknown' ? 'gov-tab-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setDisciplineFilter('unknown');
                }}
              >
                UNKNOWN / OPEN QUESTIONS
              </button>
            </div>

            <div className="gov-table-wrap">
              <table className="gov-table">
                <thead>
                  <tr>
                    <th style={{ width: '22%' }}>DISCIPLINE TIER</th>
                    <th style={{ width: '28%' }}>MANDATE ITEM</th>
                    <th style={{ width: '50%' }}>PRACTICAL & GOVERNANCE IMPLICATION</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredDisciplineItems.map((item) => (
                    <tr key={item.id}>
                      <td>
                        <span
                          className={`gov-badge ${
                            item.tier === 'established'
                              ? 'gov-badge--gold'
                              : item.tier === 'proposed'
                              ? 'gov-badge--crimson'
                              : 'gov-badge--muted'
                          }`}
                        >
                          {item.tierLabel}
                        </span>
                      </td>
                      <td>
                        <strong style={{ color: 'var(--bone)', fontSize: '14px', display: 'block', marginBottom: '4px' }}>
                          {item.title}
                        </strong>
                        <span style={{ color: 'var(--ash)', fontSize: '12.5px' }}>{item.summary}</span>
                      </td>
                      <td style={{ color: '#d0d2cb' }}>
                        {item.implication}
                        {item.requiresEggReview && (
                          <span
                            style={{
                              display: 'inline-block',
                              marginLeft: '8px',
                              fontSize: '10px',
                              fontFamily: 'var(--mono)',
                              color: '#d4af37',
                              background: 'rgba(212, 175, 55, 0.1)',
                              padding: '2px 6px',
                              borderRadius: '3px',
                            }}
                          >
                            REQUIRES EGG CONFIRMATION
                          </span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 4: AUDITED EXISTING SYSTEMS */}
        {activeTab === 'audited-systems' && (
          <div>
            <p style={{ color: '#c9cbc5', fontSize: '14.5px', marginBottom: '24px' }}>
              In accordance with Section 7 of Executive Commission 001, existing governance artifacts across the HEAV3NS
              workspace have been audited to ensure alignment with the philosophy-governed model and to verify that no systems
              are deleted or replaced prematurely.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '20px', marginBottom: '48px' }}>
              {AUDITED_GOVERNANCE_FILES.map((file) => (
                <div
                  key={file.path}
                  style={{
                    background: 'rgba(14, 16, 14, 0.8)',
                    border: '1px solid rgba(212, 175, 55, 0.25)',
                    borderRadius: '8px',
                    padding: '24px',
                  }}
                >
                  <span style={{ fontSize: '10px', fontFamily: 'var(--mono)', color: '#d4af37', letterSpacing: '0.1em' }}>
                    {file.role.toUpperCase()}
                  </span>
                  <h4 style={{ margin: '6px 0', fontSize: '17px', fontFamily: 'var(--display)', color: 'var(--bone)' }}>
                    {file.title}
                  </h4>
                  <div style={{ fontSize: '11px', fontFamily: 'var(--mono)', color: 'var(--ash)', marginBottom: '12px' }}>
                    File: {file.path}
                  </div>
                  <p style={{ fontSize: '13px', color: '#c9cbc5', lineHeight: 1.55, margin: '0 0 14px' }}>
                    {file.alignmentSummary}
                  </p>
                  <div
                    style={{
                      background: 'rgba(7, 8, 7, 0.6)',
                      padding: '10px 12px',
                      borderRadius: '4px',
                      borderLeft: '2px solid #d4af37',
                      fontSize: '11.5px',
                      fontFamily: 'var(--mono)',
                      color: '#d4af37',
                    }}
                  >
                    "{file.retainedAxiom}"
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: MINIMAL GOVERNANCE PROTOCOL */}
        {activeTab === 'minimal-protocol' && (
          <div
            style={{
              background: 'rgba(14, 16, 14, 0.85)',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              borderRadius: '8px',
              padding: '32px',
              marginBottom: '48px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '24px', color: 'var(--bone)', margin: '0 0 12px' }}>
              Minimal Governance Arrangements (The Anti-Overhead Invariant)
            </h3>
            <p style={{ color: '#c9cbc5', fontSize: '14.5px', lineHeight: 1.6, marginBottom: '28px' }}>
              The purpose of organizational structure is to support practice and production, not to recreate universal
              institutional control. The following three rules prevent governance overhead from slowing down application delivery:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              <div style={{ background: 'rgba(7, 8, 7, 0.7)', padding: '22px', borderRadius: '6px', border: '1px solid rgba(212, 175, 55, 0.25)' }}>
                <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>⚡</span>
                <h4 style={{ margin: '0 0 8px', fontSize: '16px', color: '#d4af37', fontFamily: 'var(--display)' }}>
                  1. The Three-Sentence Rule
                </h4>
                <p style={{ fontSize: '13px', color: '#c9cbc5', lineHeight: 1.55, margin: 0 }}>
                  Any governance procedure or participation requirement that cannot be articulated in three concise sentences
                  is rejected as unnecessary institutional overhead.
                </p>
              </div>

              <div style={{ background: 'rgba(7, 8, 7, 0.7)', padding: '22px', borderRadius: '6px', border: '1px solid rgba(212, 175, 55, 0.25)' }}>
                <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🚪</span>
                <h4 style={{ margin: '0 0 8px', fontSize: '16px', color: '#d4af37', fontFamily: 'var(--display)' }}>
                  2. Single-Gate Curatorial Boundary
                </h4>
                <p style={{ fontSize: '13px', color: '#c9cbc5', lineHeight: 1.55, margin: 0 }}>
                  Curatorial selection applies strictly to official HEAV3NS distribution channels (what the lab publishes or funds).
                  It never restricts what practitioners may independently create.
                </p>
              </div>

              <div style={{ background: 'rgba(7, 8, 7, 0.7)', padding: '22px', borderRadius: '6px', border: '1px solid rgba(212, 175, 55, 0.25)' }}>
                <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🛡️</span>
                <h4 style={{ margin: '0 0 8px', fontSize: '16px', color: '#d4af37', fontFamily: 'var(--display)' }}>
                  3. Production Immunity
                </h4>
                <p style={{ fontSize: '13px', color: '#c9cbc5', lineHeight: 1.55, margin: 0 }}>
                  Tool engineering, application shipping, and artistic creation take precedence over administrative deliberations.
                  Governance summons must never interrupt shipping cadences.
                </p>
              </div>
            </div>

            {/* Interactive Three-Sentence Rule Tester Tool */}
            <GovernanceThreeSentenceTester />
          </div>
        )}

        {/* Section Header for Signatories */}
        <div id="signatories" style={{ borderTop: '1px solid rgba(212, 175, 55, 0.2)', paddingTop: '40px', scrollMarginTop: '80px' }}>
          <span className="gov-badge gov-badge--gold" style={{ marginBottom: '8px' }}>
            ORGANIZATIONAL LEADERSHIP RATIFICATION
          </span>
          <h2 style={{ fontFamily: 'var(--display)', fontSize: '28px', color: 'var(--bone)', margin: '4px 0 24px' }}>
            Principal & Executive Signatories
          </h2>
          <p style={{ color: '#c9cbc5', fontSize: '14.5px', maxWidth: '780px', margin: 0 }}>
            Under the ratified governing model, leadership distinguishes sovereign founder artistic production
            from delegated executive coordination.
          </p>

          <div className="gov-signatories-grid">
            {/* Egg Card */}
            <div className="gov-signatory-card">
              <div className="gov-signatory-avatar">
                <Image
                  src={EGG_BOARD_MEMBER.avatarUrl}
                  alt={EGG_BOARD_MEMBER.avatarAlt}
                  width={80}
                  height={80}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div>
                <h3 className="gov-signatory-name">{EGG_BOARD_MEMBER.fullName}</h3>
                <div className="gov-signatory-role">{EGG_BOARD_MEMBER.institutionalRole}</div>
                <p className="gov-signatory-desc">
                  Sovereign authority over own artistic output; relieved of universal administration to focus on shipping
                  primary applications and canonical artifacts.
                </p>
                <Link
                  href="/board/egg"
                  className="gov-signatory-link"
                  onClick={() => sound.playClick(1050, 0.02)}
                >
                  VIEW FOUNDER PROFILE ➔
                </Link>
              </div>
            </div>

            {/* MAJO Card */}
            <div className="gov-signatory-card">
              <div className="gov-signatory-avatar">
                <Image
                  src={MAJO_BOARD_MEMBER.avatarUrl}
                  alt={MAJO_BOARD_MEMBER.avatarAlt}
                  width={80}
                  height={80}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </div>
              <div>
                <h3 className="gov-signatory-name">{MAJO_BOARD_MEMBER.fullName}</h3>
                <div className="gov-signatory-role">{MAJO_BOARD_MEMBER.institutionalRole}</div>
                <p className="gov-signatory-desc">
                  Executive dispatch, research commissioning, and archival custody operating strictly within bounded,
                  delegated authority.
                </p>
                <Link
                  href="/board/majo"
                  className="gov-signatory-link"
                  onClick={() => sound.playClick(1050, 0.02)}
                >
                  VIEW EXECUTIVE CHAIR PROFILE ➔
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Ergonomic Modals */}
      <GovernanceCommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        onSelectTab={switchTab}
        onOpenCitation={() => setIsCitationOpen(true)}
        onCopyProvenance={handleCopyProvenance}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onOpenGraphicInspector={handleOpenGraphicInspector}
      />

      <GovernanceCitationModal
        isOpen={isCitationOpen}
        onClose={() => setIsCitationOpen(false)}
        onToast={showToast}
      />

      <GovernanceShortcutsModal
        isOpen={isShortcutsOpen}
        onClose={() => setIsShortcutsOpen(false)}
      />

      <GovernanceGraphicInspectorModal
        isOpen={isGraphicInspectorOpen}
        initialGraphicId={inspectingGraphicId}
        onClose={() => setIsGraphicInspectorOpen(false)}
        onToast={showToast}
      />
    </main>
  );
}
