'use client';

/**
 * [LAYER: UI] GovernanceStrategyDiagrams:
 * Rich visual graphics and interactive architectural schematics for HEAV3NS
 * Foundational Governance Strategy (Executive Commission 001).
 *
 * Visualizations:
 * 1. Severed Arbitration vs Equipotent Practitioner Autonomy
 * 2. Founder Production Primacy & Executive Shield Pipeline
 * 3. 6-Phase Closed-Loop Operating Cycle Astrolabe
 * 4. 3-Tier Evidence Discipline Framework
 */

import React, { useState, useCallback } from 'react';
import { sound } from '../../core/audio';

export type StrategyDiagramTab = 'severed-arbitration' | 'founder-shield' | 'operating-cycle' | 'evidence-pyramid';

interface GovernanceStrategyDiagramsProps {
  onOpenInspector?: (graphicId: 'architecture' | 'cycle') => void;
}

export function GovernanceStrategyDiagrams({ onOpenInspector }: GovernanceStrategyDiagramsProps) {
  const [activeDiagram, setActiveDiagram] = useState<StrategyDiagramTab>('severed-arbitration');
  const [selectedCyclePhase, setSelectedCyclePhase] = useState<number>(0);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);

  const switchDiagram = useCallback((tab: StrategyDiagramTab) => {
    sound.playClick(1050, 0.02);
    setActiveDiagram(tab);
    setSelectedNodeId(null);
  }, []);

  const cyclePhases = [
    {
      id: 0,
      phase: '01. PHILOSOPHY INSPIRES',
      title: 'Axiomatic Horizon',
      sub: 'The generative source',
      angle: '0° (Apex)',
      description:
        'Philosophy articulates the conceptual horizon, worldview, and artistic vision. It never legislates operational minutiae or administrative restrictions.',
      badge: 'PRIMAL INSPIRATION',
      color: '#d4af37',
    },
    {
      id: 1,
      phase: '02. PRACTITIONERS EMBODY',
      title: 'Autonomous Enactment',
      sub: 'Religion & living practice',
      angle: '60° (Northeast)',
      description:
        'Practitioners translate philosophy into living rituals, community gathering, and devotional craft without requiring permission from institutional gatekeepers.',
      badge: 'EQUIPOTENT VECTOR',
      color: '#bfa15f',
    },
    {
      id: 2,
      phase: '03. VENTURE PRODUCES',
      title: 'Hard Tech & Software',
      sub: 'Commercial fabrication',
      angle: '120° (Southeast)',
      description:
        'Engineering labs and product studios ship primary digital applications and physical NFC card artifacts, transforming metaphysical doctrine into tangible tools.',
      badge: 'FOUNDER PRIMACY',
      color: '#4fc3f7',
    },
    {
      id: 3,
      phase: '04. CLIENT VALIDATES',
      title: 'Sovereign Adoption',
      sub: 'Decentralized verification',
      angle: '180° (Base)',
      description:
        'Audience members, card collectors, and application users adopt the artifacts. Real-world utility and beauty establish sovereign verification.',
      badge: 'EXTERNAL REALITY',
      color: '#81c784',
    },
    {
      id: 4,
      phase: '05. CULTURE CIRCULATES',
      title: 'Living Provenance',
      sub: 'Ecological dissemination',
      angle: '240° (Southwest)',
      description:
        'The artifacts enter cultural circulation, secondary trading, tournament play, and theological contemplation, accumulating organic history.',
      badge: 'ECOSYSTEM EXPANSION',
      color: '#ba68c8',
    },
    {
      id: 5,
      phase: '06. MUSEUM REMEMBERS',
      title: 'Archival Provenance',
      sub: 'Permanent historic memory',
      angle: '300° (Northwest)',
      description:
        'The museum catalogs lineage, context, and historical records post-facto. It holds zero gatekeeping power over future releases or current research.',
      badge: 'RETROSPECTIVE CUSTODY',
      color: '#d4af37',
    },
  ];

  return (
    <div className="gov-strategy-diagrams" id="strategy-graphics">
      {/* Diagram Navigation Header */}
      <div className="gov-diagrams-header">
        <div>
          <div className="gov-diagrams-subhead">
            <span className="gov-badge gov-badge--gold" style={{ marginRight: '8px' }}>
              ✦ STRATEGY GRAPHICS SUITE
            </span>
            <span style={{ fontSize: '11px', fontFamily: 'var(--mono)', color: 'var(--ash)' }}>
              EXECUTIVE COMMISSION 001 CANONICAL SCHEMATICS
            </span>
          </div>
          <h2 className="gov-diagrams-title">
            Visual Blueprint of the <span>Philosophy-Governed</span> Model
          </h2>
        </div>

        {/* 4K Lightbox Trigger */}
        {onOpenInspector && (
          <div className="gov-diagrams-header-actions">
            <button
              type="button"
              className="gov-inspect-master-btn"
              onClick={() => {
                sound.playClick(1150, 0.02);
                onOpenInspector('architecture');
              }}
              title="Open Fullscreen 4K Master Infographics Lightbox (Hotkey G)"
            >
              <span>🔍 4K MASTER INFOGRAPHIC SHEET</span>
            </button>
          </div>
        )}
      </div>

      {/* Diagram Switcher Tabs */}
      <div className="gov-diagram-tabs" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeDiagram === 'severed-arbitration'}
          className={`gov-diagram-tab-btn ${activeDiagram === 'severed-arbitration' ? 'gov-diagram-tab-btn--active' : ''}`}
          onClick={() => switchDiagram('severed-arbitration')}
        >
          <span className="gov-diagram-tab-num">01</span>
          <span>SEVERED ARBITRATION VS AUTONOMY</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeDiagram === 'founder-shield'}
          className={`gov-diagram-tab-btn ${activeDiagram === 'founder-shield' ? 'gov-diagram-tab-btn--active' : ''}`}
          onClick={() => switchDiagram('founder-shield')}
        >
          <span className="gov-diagram-tab-num">02</span>
          <span>FOUNDER PRODUCTION PRIMACY & SHIELD</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeDiagram === 'operating-cycle'}
          className={`gov-diagram-tab-btn ${activeDiagram === 'operating-cycle' ? 'gov-diagram-tab-btn--active' : ''}`}
          onClick={() => switchDiagram('operating-cycle')}
        >
          <span className="gov-diagram-tab-num">03</span>
          <span>6-PHASE CELESTIAL ASTROLABE CYCLE</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={activeDiagram === 'evidence-pyramid'}
          className={`gov-diagram-tab-btn ${activeDiagram === 'evidence-pyramid' ? 'gov-diagram-tab-btn--active' : ''}`}
          onClick={() => switchDiagram('evidence-pyramid')}
        >
          <span className="gov-diagram-tab-num">04</span>
          <span>3-TIER EVIDENCE DISCIPLINE PYRAMID</span>
        </button>
      </div>

      {/* DIAGRAM 1: SEVERED ARBITRATION VS AUTONOMY */}
      {activeDiagram === 'severed-arbitration' && (
        <div className="gov-diagram-panel">
          <div className="gov-diagram-panel-lead">
            <span className="gov-badge gov-badge--crimson" style={{ marginBottom: '6px' }}>
              CRITICAL STRUCTURAL REFORM · COMMISSION SECTION 5
            </span>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '22px', margin: '4px 0 8px', color: 'var(--bone)' }}>
              Termination of Universal Museum Arbitration
            </h3>
            <p style={{ color: '#c9cbc5', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
              The former intended model subjected all research, creative output, and venture production to a centralized
              administrative bottleneck in the museum. Commission 001 formally severs this bottleneck: the museum preserves
              history post-facto; practitioners retain sovereign, equipotent autonomy.
            </p>
          </div>

          <div className="gov-split-diagram">
            {/* Left: Former Deprecated Model */}
            <div className="gov-diagram-card gov-diagram-card--deprecated">
              <div className="gov-diagram-card__header">
                <span className="gov-status-pill gov-status-pill--danger">
                  ✕ FORMER INTENDED MODEL (REJECTED & TERMINATED)
                </span>
                <span className="gov-diagram-card__tag">BOTTLENECK VETO</span>
              </div>

              <div className="gov-model-schematic">
                <div className="gov-schematic-node gov-schematic-node--muted">
                  <span className="gov-schematic-icon">🏛️</span>
                  <div>
                    <strong>Centralized Museum as Supreme Gatekeeper</strong>
                    <div style={{ fontSize: '11px', color: '#ff8a80' }}>Claimed universal arbitration over all branches</div>
                  </div>
                </div>

                <div className="gov-schematic-connector gov-schematic-connector--blocked">
                  <span className="gov-connector-label gov-connector-label--danger">
                    ⛔ UNIVERSAL VETO & PRE-CLEARANCE GATE
                  </span>
                </div>

                <div className="gov-schematic-children">
                  <div className="gov-schematic-child gov-schematic-child--blocked">
                    <span>Ventures</span>
                    <small>Blocked / Delayed</small>
                  </div>
                  <div className="gov-schematic-child gov-schematic-child--blocked">
                    <span>Art & Code</span>
                    <small>Subordinated</small>
                  </div>
                  <div className="gov-schematic-child gov-schematic-child--blocked">
                    <span>Practitioners</span>
                    <small>Deprived of Autonomy</small>
                  </div>
                </div>
              </div>

              <div className="gov-diagram-card__footer">
                <div className="gov-danger-callout">
                  <strong>THE STRUCTURAL FLAW:</strong> Conflated post-facto historical custody with universal executive
                  authority. Threatened to paralyze founder production and turn living spiritual creation into static bureaucracy.
                </div>
              </div>
            </div>

            {/* Right: Ratified Philosophy-Governed Model */}
            <div className="gov-diagram-card gov-diagram-card--ratified">
              <div className="gov-diagram-card__header">
                <span className="gov-status-pill gov-status-pill--success">
                  ✓ RATIFIED PHILOSOPHY-GOVERNED MODEL (COMM-001)
                </span>
                <span className="gov-diagram-card__tag">EQUIPOTENT AUTONOMY</span>
              </div>

              <div className="gov-model-schematic">
                {/* Apex */}
                <div className="gov-schematic-node gov-schematic-node--apex">
                  <span className="gov-schematic-icon">✦</span>
                  <div>
                    <strong style={{ color: '#d4af37' }}>HEAV3NS Philosophy (Apex)</strong>
                    <div style={{ fontSize: '11.5px', color: 'var(--bone)' }}>Inspires Action · Metaphysical Ground</div>
                  </div>
                </div>

                <div className="gov-schematic-connector gov-schematic-connector--radiant">
                  <span className="gov-connector-label gov-connector-label--gold">
                    RADIAL INSPIRATION (ZERO GATES)
                  </span>
                </div>

                {/* 3 Equipotent Triads */}
                <div className="gov-schematic-triad">
                  <div className="gov-triad-box gov-triad-box--religion">
                    <span style={{ fontSize: '18px' }}>🕊️</span>
                    <strong>RELIGION</strong>
                    <div className="gov-triad-verb">EMBODIES</div>
                    <small>Living ritual & faith</small>
                  </div>

                  <div className="gov-triad-box gov-triad-box--venture">
                    <span style={{ fontSize: '18px' }}>⚡</span>
                    <strong>VENTURE</strong>
                    <div className="gov-triad-verb">PRODUCES</div>
                    <small>2 Apps & Hard Tech Cards</small>
                  </div>

                  <div className="gov-triad-box gov-triad-box--museum">
                    <span style={{ fontSize: '18px' }}>🏛️</span>
                    <strong>MUSEUM</strong>
                    <div className="gov-triad-verb">REMEMBERS</div>
                    <small>Post-facto provenance</small>
                  </div>
                </div>

                {/* The Severed Universal Arbitration Line */}
                <div className="gov-severed-barrier-schematic">
                  <div className="gov-barrier-line" />
                  <div className="gov-barrier-badge">
                    ⚡ UNIVERSAL ARBITRATION BARRIER: PERMANENTLY SEVERED ⚡
                  </div>
                  <div className="gov-barrier-sub">
                    The Museum preserves what is created, but holds NO veto over what practitioners create.
                  </div>
                </div>
              </div>

              <div className="gov-diagram-card__footer">
                <div className="gov-success-callout">
                  <strong>THE CONSTITUTIONAL GUARANTEE:</strong> Equipotence ensures no single branch rules another.
                  Practitioners are free to build, pray, produce, and express without bureaucratic gatekeeping.
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DIAGRAM 2: FOUNDER PRODUCTION PRIMACY & SHIELD */}
      {activeDiagram === 'founder-shield' && (
        <div className="gov-diagram-panel">
          <div className="gov-diagram-panel-lead">
            <span className="gov-badge gov-badge--gold" style={{ marginBottom: '6px' }}>
              PRODUCTION PRIMACY · COMMISSION SECTION 7
            </span>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '22px', margin: '4px 0 8px', color: 'var(--bone)' }}>
              Founder Production Primacy & The Executive Shield
            </h3>
            <p style={{ color: '#c9cbc5', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
              Egg’s immediate priority is shipping two primary applications and physical Hard Tech card artifacts.
              Executive organs exist to actively deflect administrative, bureaucratic, and legal friction away from the founder.
            </p>
          </div>

          <div className="gov-pipeline-visual">
            {/* The Shield Ring */}
            <div className="gov-shield-envelope">
              <div className="gov-shield-border">
                <div className="gov-shield-header">
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ color: '#d4af37' }}>🛡️</span>
                    <strong style={{ fontSize: '12px', fontFamily: 'var(--mono)', letterSpacing: '0.1em' }}>
                      THE EXECUTIVE OPERATIONS SHIELD (MAJO & EXECUTIVE CHAIR)
                    </strong>
                  </div>
                  <span className="gov-badge gov-badge--muted">INTERCEPTS ADMINISTRATIVE OVERHEAD</span>
                </div>

                {/* Protected Core */}
                <div className="gov-protected-core">
                  <div className="gov-atelier-node">
                    <div className="gov-atelier-badge">SOVEREIGN CORE</div>
                    <span style={{ fontSize: '32px' }}>🎨</span>
                    <h4 style={{ margin: '8px 0 4px', fontSize: '18px', fontFamily: 'var(--display)', color: 'var(--bone)' }}>
                      Egg — Atelier & Production Core
                    </h4>
                    <p style={{ fontSize: '12.5px', color: '#c9cbc5', margin: '0 0 12px', maxWidth: '440px' }}>
                      Founder, Principal Artist, and Producer. Retains sovereign creative authority over all artistic output.
                      Zero administrative summons permitted to interrupt shipping flow.
                    </p>
                    <div className="gov-atelier-priorities">
                      <span className="gov-priority-chip">📱 Application 01 (Primary)</span>
                      <span className="gov-priority-chip">📱 Application 02 (Primary)</span>
                      <span className="gov-priority-chip">🃏 Hard Tech Physical Cards (NFC)</span>
                    </div>
                  </div>
                </div>

                {/* Shield Absorptions */}
                <div className="gov-shield-deflections">
                  <div className="gov-deflection-item">
                    <span>🛡️ Intercepted:</span> Legal & Corporate Structuring
                  </div>
                  <div className="gov-deflection-item">
                    <span>🛡️ Intercepted:</span> Research & Governance Mandates
                  </div>
                  <div className="gov-deflection-item">
                    <span>🛡️ Intercepted:</span> Archival Filing & Institutional Protocol
                  </div>
                </div>
              </div>
            </div>

            {/* Downstream Shipping Vectors */}
            <div className="gov-shipping-vectors">
              <div className="gov-shipping-connector">
                <span>▼ UNINTERRUPTED SHIPMENT VECTOR</span>
              </div>

              <div className="gov-shipping-grid">
                <div className="gov-shipping-card">
                  <span className="gov-shipping-icon">📱</span>
                  <h4>Two Primary Applications</h4>
                  <p>Digital interactive tooling and software services embodying HEAV3NS philosophy.</p>
                  <span className="gov-status-pill gov-status-pill--success">ACTIVE SHIP CADENCE</span>
                </div>

                <div className="gov-shipping-card">
                  <span className="gov-shipping-icon">🃏</span>
                  <h4>Hard Tech Physical Cards</h4>
                  <p>Physical card artifacts featuring embedded cryptographic chips, cold foil, and master artwork.</p>
                  <span className="gov-status-pill gov-status-pill--success">FACTORY FABRICATION</span>
                </div>

                <div className="gov-shipping-card">
                  <span className="gov-shipping-icon">🌐</span>
                  <h4>Cultural Dissemination</h4>
                  <p>Direct release into community, collectors, and international markets without prior committee vote.</p>
                  <span className="gov-status-pill gov-status-pill--success">UNRESTRICTED RELEASE</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DIAGRAM 3: 6-PHASE CELESTIAL ASTROLABE CYCLE */}
      {activeDiagram === 'operating-cycle' && (
        <div className="gov-diagram-panel">
          <div className="gov-diagram-panel-lead">
            <span className="gov-badge gov-badge--gold" style={{ marginBottom: '6px' }}>
              ORBITAL TELEMETRY · GREAT BASIN 40°N 111°W
            </span>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '22px', margin: '4px 0 8px', color: 'var(--bone)' }}>
              Philosophy-Governed Operating Cycle
            </h3>
            <p style={{ color: '#c9cbc5', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
              The organizational lifecycle is a continuous, self-reinforcing orbit. Philosophy inspires action,
              practitioners embody and produce, the market adopts, culture circulates, and the museum catalogs
              provenance to feed the next cycle of philosophical inspiration.
            </p>
          </div>

          <div className="gov-astrolabe-interactive">
            {/* Phase Selector Wheel / Pills */}
            <div className="gov-astrolabe-pills">
              {cyclePhases.map((phase) => {
                const isSelected = selectedCyclePhase === phase.id;
                return (
                  <button
                    key={phase.id}
                    type="button"
                    className={`gov-cycle-phase-btn ${isSelected ? 'gov-cycle-phase-btn--active' : ''}`}
                    onClick={() => {
                      sound.playClick(1050, 0.02);
                      setSelectedCyclePhase(phase.id);
                    }}
                  >
                    <span className="gov-phase-num">{phase.id + 1}</span>
                    <span className="gov-phase-title">{phase.phase}</span>
                  </button>
                );
              })}
            </div>

            {/* Active Phase Display Card */}
            {(() => {
              const active = cyclePhases[selectedCyclePhase];
              return (
                <div className="gov-astrolabe-display">
                  <div className="gov-astrolabe-telemetry">
                    <span className="gov-telemetry-badge" style={{ borderColor: active.color, color: active.color }}>
                      ✦ {active.badge}
                    </span>
                    <span className="gov-telemetry-coords">
                      AZIMUTH: {active.angle} · SLC 40°45&apos;N 111°53&apos;W
                    </span>
                  </div>

                  <h3 className="gov-astrolabe-phase-title" style={{ color: active.color }}>
                    {active.phase}: {active.title}
                  </h3>
                  <div className="gov-astrolabe-phase-sub">{active.sub}</div>

                  <p className="gov-astrolabe-phase-desc">{active.description}</p>

                  <div className="gov-astrolabe-cycle-loop">
                    <span className="gov-loop-pill">
                      PREV: {cyclePhases[(selectedCyclePhase + 5) % 6].phase}
                    </span>
                    <span className="gov-loop-arrow">➔</span>
                    <span className="gov-loop-pill gov-loop-pill--current">
                      CURRENT: {active.phase}
                    </span>
                    <span className="gov-loop-arrow">➔</span>
                    <span className="gov-loop-pill">
                      NEXT: {cyclePhases[(selectedCyclePhase + 1) % 6].phase}
                    </span>
                  </div>
                </div>
              );
            })()}

            {/* Visual Orbital Ring Graphic (SVG) */}
            <div className="gov-orbital-svg-wrap">
              <svg
                viewBox="0 0 600 240"
                className="gov-orbital-svg"
                aria-label="6-phase celestial orbital cycle schematic"
              >
                <defs>
                  <linearGradient id="orbitalGlow" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
                    <stop offset="50%" stopColor="#4fc3f7" stopOpacity="0.8" />
                    <stop offset="100%" stopColor="#d4af37" stopOpacity="0.8" />
                  </linearGradient>
                </defs>

                {/* Horizon Guideline */}
                <line x1="20" y1="120" x2="580" y2="120" stroke="rgba(212, 175, 55, 0.2)" strokeDasharray="4 4" />

                {/* Orbital connecting arc */}
                <path
                  d="M 50 120 Q 300 20 550 120 Q 300 220 50 120"
                  fill="none"
                  stroke="url(#orbitalGlow)"
                  strokeWidth="1.5"
                  opacity="0.6"
                />

                {/* 6 Orbital Nodes */}
                {cyclePhases.map((phase, idx) => {
                  const x = 50 + idx * 100;
                  const isUpper = idx % 2 === 0;
                  const y = isUpper ? 70 : 170;
                  const isCurrent = selectedCyclePhase === phase.id;

                  return (
                    <g
                      key={phase.id}
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        sound.playClick(1100, 0.02);
                        setSelectedCyclePhase(phase.id);
                      }}
                    >
                      {/* Node Circle */}
                      <circle
                        cx={x}
                        cy={y}
                        r={isCurrent ? 14 : 9}
                        fill={isCurrent ? '#d4af37' : '#070807'}
                        stroke={isCurrent ? '#fff' : phase.color}
                        strokeWidth={isCurrent ? 2.5 : 1.5}
                      />
                      {/* Node Pulse on current */}
                      {isCurrent && (
                        <circle
                          cx={x}
                          cy={y}
                          r={22}
                          fill="none"
                          stroke="#d4af37"
                          strokeWidth="1"
                          opacity="0.5"
                          className="gov-pulse-circle"
                        />
                      )}
                      {/* Node Text */}
                      <text
                        x={x}
                        y={isUpper ? y - 18 : y + 26}
                        textAnchor="middle"
                        fill={isCurrent ? '#fff' : '#c9cbc5'}
                        fontSize="10"
                        fontFamily="var(--mono)"
                        fontWeight={isCurrent ? '700' : '400'}
                      >
                        0{phase.id + 1}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </div>
      )}

      {/* DIAGRAM 4: 3-TIER EVIDENCE DISCIPLINE PYRAMID */}
      {activeDiagram === 'evidence-pyramid' && (
        <div className="gov-diagram-panel">
          <div className="gov-diagram-panel-lead">
            <span className="gov-badge gov-badge--gold" style={{ marginBottom: '6px' }}>
              INTELLECTUAL RIGOR · COMMISSION SECTION 3
            </span>
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '22px', margin: '4px 0 8px', color: 'var(--bone)' }}>
              3-Tier Evidence Discipline Framework
            </h3>
            <p style={{ color: '#c9cbc5', fontSize: '14px', lineHeight: 1.6, margin: 0 }}>
              Antigravity and downstream agents must distinguish what is established by founder mandate from what is
              proposed, and from what is currently unknown. This discipline prevents confabulated doctrine or unratified hierarchies.
            </p>
          </div>

          <div className="gov-pyramid-container">
            {/* Tier 1: Canonical Mandates */}
            <div
              className={`gov-pyramid-tier gov-pyramid-tier--1 ${selectedNodeId === 'tier1' ? 'gov-pyramid-tier--active' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                setSelectedNodeId((prev) => (prev === 'tier1' ? null : 'tier1'));
              }}
            >
              <div className="gov-pyramid-tier__mast">
                <span className="gov-badge gov-badge--gold">TIER 1 · HIGHEST WEIGHT</span>
                <span className="gov-tier-code">CANONICAL MANDATE</span>
              </div>
              <h4 className="gov-tier-title">Established by Executive Commission 001</h4>
              <p className="gov-tier-desc">
                Constitutional facts ratified by MAJO & Egg. Includes the four-part architecture, rejection of museum
                arbitration, equipotence, and founder focus on shipping two applications. Immutable without explicit commission.
              </p>
            </div>

            {/* Tier 2: Operational Proposals */}
            <div
              className={`gov-pyramid-tier gov-pyramid-tier--2 ${selectedNodeId === 'tier2' ? 'gov-pyramid-tier--active' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                setSelectedNodeId((prev) => (prev === 'tier2' ? null : 'tier2'));
              }}
            >
              <div className="gov-pyramid-tier__mast">
                <span className="gov-badge gov-badge--cyan">TIER 2 · ADVISORY OPERATIONALIZATION</span>
                <span className="gov-tier-code">TECHNICAL PROPOSAL</span>
              </div>
              <h4 className="gov-tier-title">Proposed by Agent / Technical Recommendations</h4>
              <p className="gov-tier-desc">
                Engineering models, software schemas, ergonomics patterns, command palettes, and minimal protocol runbooks.
                Freely editable, modular, and subject to founder feedback.
              </p>
            </div>

            {/* Tier 3: Open Discoveries */}
            <div
              className={`gov-pyramid-tier gov-pyramid-tier--3 ${selectedNodeId === 'tier3' ? 'gov-pyramid-tier--active' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                setSelectedNodeId((prev) => (prev === 'tier3' ? null : 'tier3'));
              }}
            >
              <div className="gov-pyramid-tier__mast">
                <span className="gov-badge gov-badge--muted">TIER 3 · RESERVED QUESTIONS</span>
                <span className="gov-tier-code">SOVEREIGN DISCOVERY</span>
              </div>
              <h4 className="gov-tier-title">Unknown / Open Questions for Egg</h4>
              <p className="gov-tier-desc">
                Theological canon, specific ritual ceremonies, card game mechanical rules, and statutory boundaries.
                Never fabricated or assumed by AI agents. Reserved strictly for organic creation.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
