'use client';

/** [LAYER: UI] ResearchPaperReader:
 * World-class academic reader with paragraph indexing, interactive pedagogical figures,
 * ontological section taxonomies, and deep reading ergonomics.
 * Modeled after Stripe Press, Distill.pub, and Apple Machine Learning Research.
 */

import React, { useState } from 'react';
import type { ResearchPaper, ResearchSection } from '../../domain/research-papers';
import type { ReaderSettingsState } from './ResearchReaderSettings';
import { ResearchFabricationCycle } from './ResearchFabricationCycle';
import { ResearchBrocwinVideoPlayer } from './ResearchBrocwinVideoPlayer';
import { sound } from '../../core/audio';

interface ResearchPaperReaderProps {
  paper: ResearchPaper;
  sections: ResearchSection[];
  settings: ReaderSettingsState;
  onCopyAnchor: (id: string) => void;
  onQuoteParagraph: (text: string, citationRef: string) => void;
  registerSectionRef: (id: string, el: HTMLElement | null) => void;
  onSelectSimulatorScenario?: (scenarioId: string) => void;
}

export function ResearchPaperReader({
  paper,
  sections,
  settings,
  onCopyAnchor,
  onQuoteParagraph,
  registerSectionRef,
  onSelectSimulatorScenario,
}: ResearchPaperReaderProps) {
  const [activeCheckIndex, setActiveCheckIndex] = useState<number | null>(null);
  const [activeLimitIndex, setActiveLimitIndex] = useState<number | null>(null);
  const [activeVectorIndex, setActiveVectorIndex] = useState<number | null>(null);

  // Acceptance check details (Section 5)
  const acceptanceDetails = [
    {
      title: 'Behavioral checks for promised object interactions and invariants',
      detail:
        'Deterministic simulation passes verifying state transitions, event hooks, and priority evaluation without side-effects.',
    },
    {
      title: 'Regression checks for previously accepted behavior',
      detail:
        'Continuous test suites ensuring new prompt iterations do not erode historical contractual promises or introduce regressions.',
    },
    {
      title: 'Boundary tests for failures, cancellation, restart, persistence, and invalid inputs',
      detail:
        'Exposing the system to abnormal disconnects, aborted agent inference, malformed JSON inputs, and interrupted transactions.',
    },
    {
      title: 'Inspection of visual, experiential, or artistic qualities that automated tests cannot settle',
      detail:
        'Direct human directorial critique evaluating typography balance, interactive feel, aesthetic gravity, and pacing.',
    },
    {
      title: 'A retained record of unresolved limitations and the exact edition accepted as complete',
      detail:
        'Transparent documentation of boundaries so the work is preserved with intellectual honesty rather than false production claims.',
    },
  ];

  // 8 Preservation Vectors (Section 8)
  const preservationVectors = [
    {
      num: '01',
      title: 'Source Git Revision',
      summary: 'Immutable Git commit SHA and signed cryptographic tree metadata.',
      detail:
        'Guarantees that the exact text, configurations, and scripts evaluated by the director remain addressable in perpetuity.',
    },
    {
      num: '02',
      title: 'Pinned Build Environment',
      summary: 'Deterministic container hashes, toolchain locks, and offline package mirrors.',
      detail:
        'Pins Node, Next.js, and compiler runtime flags so future system updates do not alter compilation outputs.',
    },
    {
      num: '03',
      title: 'High-Fidelity Assets',
      summary: 'Bit-exact vector graphics, custom sound stems, and font matrices.',
      detail:
        'Retains all acoustic and visual tokens required to reproduce the tactile atmosphere of the original instrument.',
    },
    {
      num: '04',
      title: 'Acceptance Test Harness',
      summary: 'Executable invariant assertions and property-based verification suites.',
      detail:
        'Provides future custodians with an empirical benchmark to test if recompiled editions still satisfy original contracts.',
    },
    {
      num: '05',
      title: 'Observed Runtime Results',
      summary: 'Deterministic execution traces, telemetry logs, and state screenshots.',
      detail:
        'Documents how the artifact actually behaved during human interaction at the time of directorial acceptance.',
    },
    {
      num: '06',
      title: 'Retained Limitations Log',
      summary: 'Frank inventory of known boundaries, hardware limits, and tradeoffs.',
      detail:
        'Prevents false historical revisionism by openly declaring where the system stops rather than claiming unbounded perfection.',
    },
    {
      num: '07',
      title: 'Directorial Context Record',
      summary: 'Authorial prompts, intentional constraints, and human artistic journals.',
      detail:
        'Preserves the creative soul: why certain forms were requested, what was rejected, and what artistic statement was ratified.',
    },
    {
      num: '08',
      title: 'Predecessor Lineage Audit',
      summary: 'Genealogical graph linking the edition to prior instruments and forks.',
      detail:
        'Traces how the work inherited concepts from previous working papers, experimental media labs, and foundational doctrine.',
    },
  ];

  // Limits details (Section 9)
  const limitMitigations = [
    {
      limit: 'The molding analogy can obscure non-determinism',
      mitigation:
        'Acknowledge probabilistic model behavior by fixing random seeds where supported and establishing strict test assertions as the final die.',
    },
    {
      limit: 'Tests encode selected expectations, not all possible consequences',
      mitigation:
        'Supplement unit testing with continuous property-based testing and manual human adversarial inspection.',
    },
    {
      limit: 'Iteration has costs in inference, human review, time, and failure recovery',
      mitigation:
        'Structure prompts hierarchically; avoid thrashing inference runs without precise root-cause defect analysis.',
    },
    {
      limit: 'Delegating implementation does not remove responsibility for security, attribution, or licensing',
      mitigation:
        'The director maintains ethical and legal custody over every distributed line, regardless of which agent generated it.',
    },
    {
      limit: 'Some works are intentionally open-ended',
      mitigation:
        'Preserve the process itself or the runtime instrument rather than forcing premature termination on dynamic systems.',
    },
    {
      limit: 'Agent-directed fabrication is not categorically superior to direct programming or craft',
      mitigation:
        'Position IDD as one valid artistic practice among many, respecting traditional craft, manual codecraft, and hybrid collaboration.',
    },
  ];

  // Section Ontological Badges & Epistemic Roles
  const SECTION_ONTOLOGIES: Record<string, { badge: string; role: string }> = {
    'section-1-thesis-and-scope': {
      badge: 'ONTOLOGICAL AXIOM // § 01',
      role: 'CORE THESIS & EPISTEMIC SCOPE',
    },
    'section-2-fabrication-cycle': {
      badge: 'COMPUTATIONAL MODEL // § 02',
      role: 'THERMAL CONVERGENCE & PRESSURE MOLDING',
    },
    'section-3-agent-systems-director': {
      badge: 'AGENCY & INSTRUMENTATION // § 03',
      role: 'DIRECTORIAL CUSTODY & CREATIVE AUTHORITY',
    },
    'section-4-contracts-runtimes-participation': {
      badge: 'BEHAVIORAL SPECIFICATION // § 04',
      role: 'PROCEDURAL CONTRACTS & RUNTIME ENFORCEMENT',
    },
    'section-5-acceptance-evidence': {
      badge: 'EMPIRICAL ACCEPTANCE // § 05',
      role: 'VERIFICATION MATRIX & BOUNDARY CONFORMANCE',
    },
    'section-6-worked-conceptual-example': {
      badge: 'FORMAL WORKED PROOF // § 06',
      role: 'CARD RULES ENGINE RESOLUTION & CONVERGENCE',
    },
    'section-7-heav3ns-code-as-instrument': {
      badge: 'ARTISTIC MEDIUM // § 07',
      role: 'HISTORICAL INSTRUMENT & SOVEREIGN FORKING',
    },
    'section-8-provenance-and-preservation': {
      badge: 'ARCHIVAL PRESERVATION // § 08',
      role: '8-VECTOR PROVENANCE PACKAGE ARCHITECTURE',
    },
    'section-9-limits-and-objections': {
      badge: 'EPISTEMIC BOUNDARIES // § 09',
      role: '6 STRUCTURAL VULNERABILITIES & MITIGATIONS',
    },
    'section-10-conclusion': {
      badge: 'RATIFIED CONCLUSION // § 10',
      role: 'SYNTHESIS OF INTENT-DRIVEN FABRICATION',
    },
    // WP-002 BROCWIN Ontologies
    'section-1-an-intervention-around-the-program': {
      badge: 'CURATORIAL INTERVENTION // § 01',
      role: 'EXECUTION ENVIRONMENT AS ARTISTIC MEDIUM',
    },
    'section-2-three-senses-of-preservation': {
      badge: 'PRESERVATION DOCTRINE // § 02',
      role: 'SOURCE CODE VS BEHAVIOR VS CONDITIONS',
    },
    'section-3-what-the-freeze-preserves': {
      badge: 'ARCHIVAL IMMUTABILITY // § 03',
      role: '321 AUDITED INPUTS & 2,229 FROZEN FILES',
    },
    'section-4-computational-archaeology': {
      badge: 'COMPUTATIONAL ARCHAEOLOGY // § 04',
      role: 'PE LOADERS, ORDINAL MAPPINGS & HEAP CORRECTIONS',
    },
    'section-5-agent-autonomy-and-the-human-witness': {
      badge: 'METHODOLOGICAL WITNESS // § 05',
      role: 'AI AGENT DELEGATION & HUMAN CURATORIAL REVIEW',
    },
    'section-6-time-as-a-condition-of-access': {
      badge: 'TEMPORAL DISCIPLINE // § 06',
      role: '440s COLD / 438s WARM STARTUP DURATION',
    },
    'section-7-system-architecture-and-synthetic-runtime': {
      badge: 'SYNTHETIC RUNTIME // § 07',
      role: 'WASM X86 DISPATCH, WEBGL & ISOLATED SQL',
    },
    'section-8-institutional-significance-and-responsibility': {
      badge: 'INSTITUTIONAL DOCTRINE // § 08',
      role: 'UNESCO DIGITAL HERITAGE & ARCHIVAL FIDELITY',
    },
    'section-9-continuation-roadmap-and-handoff': {
      badge: 'CONTINUATION ROADMAP // § 09',
      role: '5 RESEARCH GATES & BLOCKED ACCEPTANCE BOUNDS',
    },
    'section-10-conclusion-and-references': {
      badge: 'RATIFIED CLOSEOUT // § 10',
      role: 'LEGIBLE DEPENDENCIES & ARTIFACT HANDOFF',
    },
  };

  const readerClasses = [
    'research-reader-content',
    `reader-font--${settings.fontFamily}`,
    `reader-tone--${settings.paperTone}`,
    `reader-width--${settings.columnWidth}`,
  ].join(' ');

  return (
    <article
      className={readerClasses}
      style={{ fontSize: `${settings.fontSize}px` }}
      aria-label="Research Paper Full Text"
    >
      {/* Abstract Card: Essential for scholarly pedagogy & Playwright e2e test */}
      <section
        id="abstract"
        ref={(el) => registerSectionRef('abstract', el)}
        className="research-abstract-card"
        aria-labelledby="abstract-heading"
      >
        <div className="abstract-card-topbar">
          <div className="abstract-heading-cluster">
            <span id="abstract-heading" className="research-abstract-badge">
              ABSTRACT // {paper.serial}
            </span>
            <span className="research-pill research-pill--cyan">RATIFIED WORKING PAPER</span>
          </div>
          <span className="research-pill">{paper.classification}</span>
        </div>

        <p className="research-abstract-text">{paper.abstract}</p>

        <div className="abstract-thesis-callout">
          <span className="thesis-callout-label">CENTRAL ONTOLOGICAL CLAIM</span>
          <p className="thesis-callout-text">“{paper.formulaSummary}”</p>
        </div>

        <div className="research-keywords-row">
          <span className="research-keywords-label">INDEX TERMS:</span>
          {paper.keywords.map((kw) => (
            <span key={kw} className="keyword-tag">
              {kw}
            </span>
          ))}
        </div>
      </section>

      {/* Numbered Monograph Sections */}
      {sections.map((section) => {
        const isSection2 = section.id === 'section-2-fabrication-cycle';
        const isSection4 = section.id === 'section-4-contracts-runtimes-participation';
        const isSection5 = section.id === 'section-5-acceptance-evidence';
        const isSection6 = section.id === 'section-6-worked-conceptual-example';
        const isSection7 = section.id === 'section-7-heav3ns-code-as-instrument';
        const isSection8 = section.id === 'section-8-provenance-and-preservation';
        const isSection9 = section.id === 'section-9-limits-and-objections';

        const ontology = SECTION_ONTOLOGIES[section.id] || {
          badge: `SECTION // § ${section.number || '0'}`,
          role: 'TECHNICAL SPECIFICATION',
        };

        return (
          <section
            key={section.id}
            id={section.id}
            ref={(el) => registerSectionRef(section.id, el)}
            className="research-section"
            aria-labelledby={`heading-${section.id}`}
          >
            {/* Ontological Section Taxonomies Header */}
            <div className="research-section-taxonomy">
              <span className="section-ontology-badge">{ontology.badge}</span>
              <span className="section-ontology-role">{ontology.role}</span>
            </div>

            <div className="research-section-header">
              <h2 id={`heading-${section.id}`} className="research-section-title">
                {section.number && <span className="section-num-prefix">{section.number}. </span>}
                {section.title}
              </h2>
              <button
                type="button"
                className="research-section-anchor-btn"
                title={`Copy direct anchor link to Section ${section.number || ''}`}
                onClick={() => {
                  sound.playClick(1200, 0.02);
                  onCopyAnchor(section.id);
                }}
              >
                §{section.number || 'ANCHOR'}
              </button>
            </div>

            {/* Paragraphs with paragraph indexing (§) and hover actions */}
            {section.paragraphs.map((p, idx) => {
              const paraIndex = `${section.number || '0'}.${idx + 1}`;
              return (
                <div key={idx} className="research-p-block">
                  {settings.showParagraphNumbers && (
                    <span
                      className="para-number-tag"
                      title={`Paragraph §${paraIndex} — Click to copy permalink`}
                      onClick={() => {
                        sound.playClick(1100, 0.02);
                        onCopyAnchor(`${section.id}-p${idx + 1}`);
                      }}
                    >
                      §{paraIndex}
                    </span>
                  )}
                  <p className="research-p">{p}</p>
                  <div className="para-action-bar">
                    <button
                      type="button"
                      className="para-btn"
                      title="Copy link to this paragraph"
                      onClick={() => {
                        sound.playClick(1100, 0.02);
                        onCopyAnchor(`${section.id}`);
                      }}
                    >
                      🔗 Link
                    </button>
                    <button
                      type="button"
                      className="para-btn"
                      title="Quote paragraph into clipboard"
                      onClick={() => {
                        sound.playClick(1150, 0.02);
                        onQuoteParagraph(p, `(HEAV3NS ${paper.serial}, §${paraIndex})`);
                      }}
                    >
                      ❝ Quote
                    </button>
                  </div>
                </div>
              );
            })}

            {/* WP-002 Section 1: Audio-Visual Monograph & Narrated Walkthrough Video */}
            {section.id === 'section-1-an-intervention-around-the-program' && (
              <div id="brocwin-video" className="embedded-fabrication-figure" style={{ marginTop: 24, marginBottom: 28 }}>
                <ResearchBrocwinVideoPlayer />
              </div>
            )}

            {/* Section 2: Interactive Stepper (WP-001 IDD) */}
            {isSection2 && (paper.id === 'wp-001' || paper.serial === 'WP-001') && (
              <div className="embedded-fabrication-figure">
                <div className="figure-caption-bar">
                  <span>FIGURE 1 // THE FABRICATION CYCLE STEPPER</span>
                  <span className="research-pill research-pill--accent">INTERACTIVE PEDAGOGY</span>
                </div>
                <ResearchFabricationCycle />
              </div>
            )}

            {/* WP-002 Section 2: Audio-Visual Companion Link to Video */}
            {isSection2 && (paper.id === 'wp-002' || paper.serial === 'WP-002') && (
              <div className="embedded-fabrication-figure" style={{ marginTop: 16, marginBottom: 20 }}>
                <div className="figure-caption-bar">
                  <span>AUDIO-VISUAL COMPANION // POSTER SESSION SCENE 02</span>
                  <a
                    href="#brocwin-video"
                    className="research-pill research-pill--cyan"
                    style={{ textDecoration: 'none', cursor: 'pointer' }}
                    onClick={(e) => {
                      e.preventDefault();
                      const el = document.getElementById('brocwin-video');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                  >
                    ▶ Jump to Video Walkthrough (14:45)
                  </a>
                </div>
              </div>
            )}

            {/* Empirical Data Tables (WP-001 Section 2 or WP-002 Sections 2 & 6) */}
            {section.tableData && (
              <div className="research-table-wrapper" style={{ marginTop: 20, marginBottom: 20 }}>
                <div className="figure-caption-bar">
                  <span>{section.title.toUpperCase()} // EMPIRICAL MATRIX</span>
                  <span className="research-pill research-pill--cyan">RECORDED DATA</span>
                </div>
                <table className="research-table" aria-label={section.title}>
                  <thead>
                    <tr>
                      {section.tableData.headers.map((h, i) => (
                        <th key={i}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {section.tableData.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        <td className="research-table-stage">{row.stage}</td>
                        <td>{row.function}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* WP-002 Section 7: Vector Architecture SVG Diagram */}
            {section.id === 'section-7-system-architecture-and-synthetic-runtime' && (
              <div className="embedded-fabrication-figure" style={{ marginTop: 24 }}>
                <div className="figure-caption-bar">
                  <span>FIGURE 1 // SYNTHETIC RUNTIME & BROWSER BOUNDARIES</span>
                  <span className="research-pill research-pill--cyan">CARDSORTING / BROCWIN</span>
                </div>
                <div style={{ background: '#ffffff', borderRadius: 8, padding: 20, textAlign: 'center', overflowX: 'auto' }}>
                  <img
                    src="/images/research/brocwin-architecture.svg"
                    alt="Execution architecture with browser and native-service boundaries"
                    style={{ maxWidth: '100%', height: 'auto', display: 'inline-block' }}
                  />
                </div>
                <p style={{ margin: '10px 0 0', fontSize: '0.82rem', color: 'var(--silver)', fontStyle: 'italic' }}>
                  Figure 1. Derived from repository implementation and subsystem records at CardSorting/BROCWIN. Native services and isolated SQL (127.0.0.1:15433) reside outside the browser boundary.
                </p>
              </div>
            )}

            {/* Section 4: Figure 2: The Contract-Runtime Boundary */}
            {isSection4 && (
              <div className="research-figure-box" aria-label="Figure 2">
                <div className="figure-header">
                  <span className="figure-label">FIGURE 2</span>
                  <span className="figure-title">
                    The Behavioral Contract & Interpretive Runtime Boundary
                  </span>
                </div>
                <div className="figure-diagram-split">
                  <div className="split-column">
                    <h5>CONTRACT OBJECTS (PROCEDURAL RULES)</h5>
                    <p>• Bundles of state schemas, conditions, and triggers</p>
                    <p>• Explicit voluntary entry criteria and exit rights</p>
                    <p>• Declarative state representations (non-executable alone)</p>
                  </div>
                  <div className="split-divider">⟷</div>
                  <div className="split-column split-column--accent">
                    <h5>INTERPRETIVE RUNTIME (ENFORCEMENT ENGINE)</h5>
                    <p>• Enforces execution precedence and priority ordering</p>
                    <p>• Resolves race conditions and reactive event cascades</p>
                    <p>• Emergent consequences: interactive gameplay & experience</p>
                  </div>
                </div>
                <div className="figure-legend">
                  Figure 2: Contracts provide procedural rules; runtimes interpret and execute them.
                  User gameplay is an emergent consequence, not the definition of the object.
                </div>
              </div>
            )}

            {/* Section 5: Interactive Acceptance Checklist & Evidence Inspector */}
            {isSection5 && section.bulletPoints && (
              <div className="interactive-acceptance-container">
                <div className="figure-caption-bar">
                  <span>ACCEPTANCE EVIDENCE VERIFICATION MATRIX</span>
                  <span className="research-pill research-pill--accent">CLICK CRITERIA TO INSPECT</span>
                </div>

                <div className="acceptance-grid">
                  {section.bulletPoints.map((bp, bIdx) => {
                    const isSelected = activeCheckIndex === bIdx;
                    return (
                      <div
                        key={bIdx}
                        className={`acceptance-test-card ${isSelected ? 'acceptance-test-card--active' : ''}`}
                        onClick={() => {
                          sound.playClick(1050, 0.02);
                          setActiveCheckIndex(isSelected ? null : bIdx);
                        }}
                      >
                        <div className="test-card-top">
                          <span className="test-card-check">✓ CRITERIA #{bIdx + 1}</span>
                          <span className="test-card-status">INSPECTION METHOD</span>
                        </div>
                        <div className="test-card-desc">{bp}</div>
                        {isSelected && (
                          <div className="test-card-expanded">
                            <strong>VERIFICATION HARNESS:</strong> {acceptanceDetails[bIdx]?.detail}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Section 6: Worked Conceptual Example Deep Link Callout */}
            {isSection6 && onSelectSimulatorScenario && (
              <div className="research-lab-callout">
                <div className="lab-callout-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="research-pill research-pill--accent">INTERACTIVE LABORATORY</span>
                    <span className="lab-callout-title">WORKED PROOF // CARD RULES ENGINE</span>
                  </div>
                  <span className="research-pill">SCENARIO 01</span>
                </div>
                <p className="lab-callout-desc">
                  Step through this exact scenario in the interactive simulator: initial prompt,
                  agent diff, mold divergence failure, corrective prompt with FIFO precedence, and certified frozen edition.
                </p>
                <button
                  type="button"
                  className="research-action-btn research-action-btn--primary"
                  onClick={() => {
                    sound.playClick(1100, 0.02);
                    onSelectSimulatorScenario('card-engine');
                  }}
                >
                  <span>⚙ Launch Card Rules Scenario in Lab →</span>
                </button>
              </div>
            )}

            {/* Section 7: HEAV3NS-CODE Instrument Deep Link Callout */}
            {isSection7 && onSelectSimulatorScenario && (
              <div className="research-lab-callout">
                <div className="lab-callout-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span className="research-pill research-pill--cyan">INSTRUMENT STUDY</span>
                    <span className="lab-callout-title">HEAV3NS-CODE CONCURRENCY ENGINE</span>
                  </div>
                  <span className="research-pill">SCENARIO 02</span>
                </div>
                <p className="lab-callout-desc">
                  Explore how HEAV3NS-CODE applies IDD to itself: decoupling agent inference across
                  Web Workers while preserving 60fps human pilot sovereignty and continuous interruption capability.
                </p>
                <button
                  type="button"
                  className="research-action-btn"
                  onClick={() => {
                    sound.playClick(1100, 0.02);
                    onSelectSimulatorScenario('desktop-instrument');
                  }}
                >
                  <span>⚙ Launch Instrument Study in Lab →</span>
                </button>
              </div>
            )}

            {/* Section 8: Interactive 8-Vector Archival Preservation Package */}
            {isSection8 && (
              <div className="research-figure-box" aria-label="Figure 3">
                <div className="figure-header">
                  <span className="figure-label">FIGURE 3</span>
                  <span className="figure-title">
                    The 8-Vector Archival Preservation Package
                  </span>
                </div>
                <div className="figure-caption-bar" style={{ marginTop: 0 }}>
                  <span style={{ font: '400 12px var(--sans)', color: 'var(--silver)' }}>
                    Preserving an executable edition requires retaining full environmental, test, and authorial context.
                  </span>
                  <span className="research-pill research-pill--accent">CLICK VECTOR TO EXPLORE</span>
                </div>

                <div className="figure-package-grid">
                  {preservationVectors.map((v, vIdx) => {
                    const isSelected = activeVectorIndex === vIdx;
                    return (
                      <div
                        key={v.num}
                        className={`pkg-node ${isSelected ? 'pkg-node--active' : ''}`}
                        onClick={() => {
                          sound.playClick(1050, 0.02);
                          setActiveVectorIndex(isSelected ? null : vIdx);
                        }}
                      >
                        <div className="pkg-node-header">
                          <span className="pkg-node-num">{v.num}</span>
                          <span className="pkg-node-name">{v.title}</span>
                        </div>
                        <div className="pkg-node-summary">{v.summary}</div>
                        {isSelected && (
                          <div className="pkg-node-detail">
                            <strong>ARCHIVAL GUARANTEE:</strong> {v.detail}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <div className="figure-legend">
                  Figure 3: Click any of the 8 vectors above to inspect its preservation role. Source code alone
                  is insufficient for long-term historical execution.
                </div>
              </div>
            )}

            {/* Section 9: Epistemic Limits Matrix */}
            {isSection9 && section.bulletPoints && (
              <div className="limits-matrix-container">
                <div className="figure-caption-bar">
                  <span>CRITICAL EPISTEMIC BOUNDARIES & COUNTER-OBJECTIONS MATRIX</span>
                  <span className="research-pill" style={{ color: 'var(--orange)', borderColor: 'var(--orange)' }}>
                    6 BOUNDARIES
                  </span>
                </div>

                <div className="limits-grid">
                  {section.bulletPoints.map((bp, bIdx) => {
                    const isSelected = activeLimitIndex === bIdx;
                    return (
                      <div
                        key={bIdx}
                        className={`limit-card ${isSelected ? 'limit-card--active' : ''}`}
                        onClick={() => {
                          sound.playClick(1050, 0.02);
                          setActiveLimitIndex(isSelected ? null : bIdx);
                        }}
                      >
                        <div className="limit-card-header">
                          <span className="limit-card-num">BOUNDARY 0{bIdx + 1}</span>
                          <span className="limit-card-badge">OBJECTION</span>
                        </div>
                        <div className="limit-card-text">⚠ {bp}</div>
                        {isSelected && (
                          <div className="limit-card-mitigation">
                            <strong>DIRECTORIAL MITIGATION:</strong>{' '}
                            {limitMitigations[bIdx]?.mitigation}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Axiom Card */}
            {section.axiom && (
              <aside className="research-axiom-card" aria-label="Key Axiom">
                <div className="research-axiom-label">DIRECTORIAL AXIOM // {section.shortLabel}</div>
                <blockquote className="research-axiom-quote">
                  “{section.axiom}”
                </blockquote>
              </aside>
            )}

            {/* Section Notes if present */}
            {section.notes && (
              <div className="research-notes-box">
                <strong>NOTE:</strong> {section.notes}
              </div>
            )}
          </section>
        );
      })}

      {/* Formal Status and Attribution */}
      <section
        id="attribution"
        ref={(el) => registerSectionRef('attribution', el)}
        className="research-attribution-card"
        aria-labelledby="heading-attribution"
      >
        <div className="research-attribution-header">
          <h3 id="heading-attribution" className="research-attribution-title">
            Status and Attribution Notice
          </h3>
          <span className="research-pill">ARCHIVAL DISCLAIMER</span>
        </div>
        <p className="research-attribution-text">{paper.statusAndAttribution}</p>
      </section>
    </article>
  );
}
