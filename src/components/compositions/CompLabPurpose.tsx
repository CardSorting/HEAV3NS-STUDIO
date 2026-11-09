'use client';

/**
 * [LAYER: UI] CompLabPurpose: Monumental Lab Purpose & Operating Thesis
 * Inspired by frontier studio architecture (mom.agency) tailored to HEAV3NS's
 * sovereign identity as an experimental media lab.
 *
 * Includes:
 * 1. Monumental Thesis Statement & Purpose Manifesto
 * 2. Active Substrates & Network Nodes Marquee
 * 3. Verified Field Transmissions & Observer Quotes
 * 4. Four Core Operating Disciplines (ACI, Open Systems, Hard Tech, Cinematics)
 * 5. Laboratory Collective Roster (Human Builders & Synthetic Residents)
 * 6. Evidence & Survival Matrix (What has survived contact with the world)
 * 7. Self-Activation & Lab Dispatch Terminal
 */

import React, { useState } from 'react';
import Link from 'next/link';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Reticle } from '../primitives/Reticle';
import { Sigil } from '../primitives/Sigil';
import { sound } from '../../core/audio';
import { LabNewsResearch } from './LabNewsResearch';
import { FoundingPhilosophyQuote } from './FoundingPhilosophyQuote';

// Verified Field Dispatches from observers, research fellows, and partner nodes
interface FieldQuote {
  id: string;
  source: string;
  location: string;
  quote: string;
  role: string;
  date: string;
}

const FIELD_QUOTES: readonly FieldQuote[] = [
  {
    id: 'quote-01',
    source: 'Autonomous Systems Observer',
    location: 'Tokyo Dispatch Node // 35°41′N 139°41′E',
    quote: 'Conceptually relentless, zero slop. HEAV3NS treats software and physical matter as the same continuous medium.',
    role: 'Infrastructure & Agent Lineage',
    date: '2026.04',
  },
  {
    id: 'quote-02',
    source: 'Augmented Creative Intelligence (ACI)',
    location: 'Working Paper WP-001 // Intent-Driven Development',
    quote: 'The unit is not the agent. The unit is what human and agent can become together. Billions must compute.',
    role: 'Formal Methods Research',
    date: '2026.08',
  },
  {
    id: 'quote-03',
    source: 'Forensic Research Fellow',
    location: 'Great Basin Substrate // 40°45′N 111°53′W',
    quote: 'Not a prompt wrapper, not a SaaS pitch. An actual laboratory making artifacts that survive contact with reality.',
    role: 'Substrate Hardening',
    date: '2026.09',
  },
  {
    id: 'quote-04',
    source: 'Joyzone Transmission 008',
    location: 'Amsterdam Residency // 52°22′N 04°53′E',
    quote: 'Unauthorized beautification. Touch it, alter it, remix it. The webpage and the physical world are editable material.',
    role: 'Field Experiment',
    date: '2026.10',
  },
];

// Active substrates & ecosystem nodes for infinite marquee
const SUBSTRATE_NODES = [
  { label: 'UTAH HIGH DESERT', detail: 'ORIGIN // 40°45′N 111°53′W', tag: 'BASE' },
  { label: 'MAJO v2.0 RESIDENCY', detail: 'AUTONOMOUS ARCHIVIST', tag: 'AI' },
  { label: 'NEXT.JS 16 & REACT 19', detail: 'RUNTIME ENGINE', tag: 'CORE' },
  { label: 'CLOUDFLARE EDGE', detail: 'DISTRIBUTED SUBSTRATE', tag: 'NET' },
  { label: 'BROCCOLIDB / OPEN LINEAGE', detail: 'TRANSACTION JOURNAL', tag: 'PROTO' },
  { label: 'HEAV3NS-CODE', detail: 'NATIVE MACOS SILICON', tag: 'IDE' },
  { label: 'PHYSICAL TCG CARD MATRIX', detail: 'TACTILE EXPERIMENT', tag: 'HARD' },
  { label: 'ACI SPECIFICATION (WP-001)', detail: 'FORMAL WORKING PAPER', tag: 'DOC' },
  { label: 'GREAT BASIN RELIC VAULT', detail: 'CONTINUOUS 432.00 MHz', tag: 'TRANSMIT' },
];

// Resident team roster (human & synthetic)
interface LabResident {
  id: string;
  name: string;
  role: string;
  kind: 'HUMAN' | 'SYNTHETIC' | 'RESEARCH';
  coordinates: string;
  bio: string;
  badges: string[];
  link?: string;
  linkText?: string;
}

const LAB_RESIDENTS: readonly LabResident[] = [
  {
    id: 'res-majo',
    name: 'MAJO v2.0',
    role: 'Synthetic Resident & Chief Archivist',
    kind: 'SYNTHETIC',
    coordinates: 'CORE KERNEL // RESIDENCY',
    bio: 'Autonomous synthetic resident of HEAV3NS. Maintains continuity across experiments, preserves institutional memory, interrogates research invariants, and communicates directly with external operators. Not a chatbot; an active resident.',
    badges: ['SYNTHETIC INTELLIGENCE', 'CHIEF ARCHIVIST', 'AUTONOMOUS'],
    link: '/majo',
    linkText: 'INTERROGATE MAJO AI →',
  },
  {
    id: 'res-op01',
    name: 'OPERATOR 01',
    role: 'Founder & Lead Systems Architect',
    kind: 'HUMAN',
    coordinates: 'SALT LAKE CITY // UTAH ORIGIN',
    bio: '12+ years building distributed infrastructure, high-throughput computational pipelines, and agent orchestration across high-desert laboratories. Focused on durable systems that outlive hype cycles.',
    badges: ['HUMAN OPERATOR', 'SYSTEMS ARCHITECT', 'GREAT BASIN'],
    link: '/about',
    linkText: 'READ ORIGIN RECORD →',
  },
  {
    id: 'res-fellows',
    name: 'RESEARCH FELLOWS',
    role: 'Augmented Intelligence & Formal Methods',
    kind: 'RESEARCH',
    coordinates: 'KYOTO × ZÜRICH × UTAH',
    bio: 'Authors of Working Paper WP-001 (Intent-Driven Development). Investigating deterministic forensic healing, anti-spiral advisory protocols, and coupled human-machine cognition beneath the HEAV3NS.',
    badges: ['RESEARCH GUILD', 'FORMAL METHODS', 'WP-001'],
    link: '/research',
    linkText: 'READ WORKING PAPERS →',
  },
  {
    id: 'res-hardtech',
    name: 'HARD TECH GUILD',
    role: 'Physical Fabrication & TCG Artisans',
    kind: 'HUMAN',
    coordinates: 'DISTRICT 4 // JOYZONE RUN',
    bio: 'Industrial designers, card sorting specialists, and print artisans translating computational lore into tangible holographic cards, frosted Lucite specimens, and tactile packaging.',
    badges: ['PHYSICAL FABRICATION', 'TCG PROGRAM', 'HARD TECH'],
    link: '/#objects',
    linkText: 'EXAMINE OBJECTS →',
  },
  {
    id: 'res-swarms',
    name: 'COGNITIVE AGENT SWARMS',
    role: 'Continuous Substrate Operatives',
    kind: 'SYNTHETIC',
    coordinates: 'GLOBAL AGENT BUS // 2412 MHz',
    bio: 'Autonomous cognitive background workers performing automated repository health audits, telemetry sensing, and self-activating experimental branches beneath the HEAV3NS mandate.',
    badges: ['SYNTHETIC SWARM', 'CONTINUOUS EXEC', 'SUBSTRATE'],
    link: '/charter',
    linkText: 'READ CHARTER →',
  },
];

export function CompLabPurpose() {
  const [activeQuoteIdx, setActiveQuoteIdx] = useState(0);
  const [residentFilter, setResidentFilter] = useState<'ALL' | 'HUMAN' | 'SYNTHETIC' | 'RESEARCH'>('ALL');
  const [selectedPillar, setSelectedPillar] = useState<string | null>(null);

  const activeQuote = FIELD_QUOTES[activeQuoteIdx];

  const handleSelectQuote = (idx: number) => {
    sound.playClick(1000 + idx * 80, 0.02);
    setActiveQuoteIdx(idx);
  };

  const handleSelectFilter = (filter: 'ALL' | 'HUMAN' | 'SYNTHETIC' | 'RESEARCH') => {
    sound.playClick(1150, 0.02);
    setResidentFilter(filter);
  };

  const filteredResidents = LAB_RESIDENTS.filter(
    (res) => residentFilter === 'ALL' || res.kind === residentFilter
  );

  return (
    <section id="purpose" className="scene scene--purpose" aria-label="Lab Purpose and Operating Thesis">
      {/* 1. Header & Machine Identity */}
      <div className="purpose__header">
        <div className="purpose__meta-bar">
          <MachineLabel accent dot prefix="02/10">
            LAB PURPOSE // EXPERIMENTAL MEDIA LAB
          </MachineLabel>
          <span className="purpose__coords">
            <span className="coord-dot" aria-hidden="true" />
            UTAH HIGH DESERT // 40°45′N 111°53′W // 720.00 MHz
          </span>
        </div>

        <h2 className="purpose__monument-title">
          WHAT IS <br />
          <em className="text-highlight">HEAV3NS.</em>
        </h2>

        <div className="purpose__manifesto-box">
          <p className="purpose__manifesto-lead">
            HEAV3NS is an experimental media lab founded in Utah’s high desert basin. We make things,
            release them, and study what survives contact with the world. We build software, systems,
            media, and physical artifacts for the agent age — where code propagates, machines collaborate,
            and human creative intent remains sovereign.
          </p>
          <p className="purpose__manifesto-sub">
            We reject manufactured moats, closed gardens, and lazy AI wrappers. We publish the machinery
            because the machinery is part of the work. Software can be media. Code can propagate.
            Physical cards can propagate. Failure is a valid outcome. Build the artifact. Release it.
            See what survives. Let it propagate.
          </p>
        </div>

        {/* Executive Chair Founding Philosophy Creed */}
        <FoundingPhilosophyQuote />
      </div>

      <LabNewsResearch />

      {/* 2. Active Substrates & Network Nodes Marquee (inspired by MOM partner band) */}
      <div className="purpose__marquee-band" aria-label="Active substrates and ecosystem nodes">
        <div className="purpose__marquee-header">
          <span className="marquee-tag">SUBSTRATE RUNTIMES</span>
          <span className="marquee-divider">//</span>
          <span className="marquee-caption">ACTIVE TECHNICAL & PHYSICAL NODES</span>
        </div>
        <div className="purpose__marquee-track" aria-hidden="true">
          <div className="marquee-group">
            {SUBSTRATE_NODES.concat(SUBSTRATE_NODES).map((node, i) => (
              <div key={i} className="marquee-item">
                <span className="node-tag">{node.tag}</span>
                <strong className="node-label">{node.label}</strong>
                <span className="node-detail">{node.detail}</span>
                <span className="node-sep">✦</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Verified Field Transmissions & Observer Quotes (inspired by MOM quotes) */}
      <div className="purpose__quotes-section">
        <div className="quotes-nav" role="tablist" aria-label="Field transmission logs">
          {FIELD_QUOTES.map((q, idx) => (
            <button
              key={q.id}
              role="tab"
              aria-selected={activeQuoteIdx === idx}
              className={`quotes-nav-tab ${activeQuoteIdx === idx ? 'quotes-nav-tab--active' : ''}`}
              onClick={() => handleSelectQuote(idx)}
            >
              <span className="tab-idx">DISPATCH 0{idx + 1}</span>
              <strong className="tab-source">{q.source.split(' ')[0]}</strong>
            </button>
          ))}
        </div>

        <div className="quotes-display" key={activeQuote.id}>
          <div className="quotes-display__header">
            <span className="quotes-status-dot" aria-hidden="true" />
            <span className="quotes-location">{activeQuote.location}</span>
            <span className="quotes-date">{activeQuote.date}</span>
          </div>
          <blockquote className="quotes-text">
            “{activeQuote.quote}”
          </blockquote>
          <div className="quotes-author">
            <strong className="author-name">— {activeQuote.source}</strong>
            <span className="author-role">{activeQuote.role}</span>
          </div>
        </div>
      </div>

      {/* 4. Four Core Operating Disciplines (The 4 MOM-inspired Bento Pillars) */}
      <div className="purpose__disciplines-stage">
        <div className="disciplines-header">
          <MachineLabel accent prefix="CORE PRACTICE">
            FOUR OPERATING DISCIPLINES // THE EXPERIMENTAL METHOD
          </MachineLabel>
          <h3 className="disciplines-title">
            HOW WE APPROACH THE OBJECTIVE.
          </h3>
          <p className="disciplines-sub">
            Every artifact published by HEAV3NS originates from one or more of these four coupled branches.
          </p>
        </div>

        <div className="disciplines-grid">
          {/* Pillar 01: ACI */}
          <div
            id="purpose-aci"
            className={`discipline-card discipline-card--aci ${selectedPillar === 'aci' ? 'is-selected' : ''}`}
            onClick={() => {
              sound.playClick(1200, 0.02);
              setSelectedPillar(selectedPillar === 'aci' ? null : 'aci');
            }}
          >
            <div className="card-top">
              <span className="card-num">01 / ACI</span>
              <span className="card-status-pill">COUPLED SYNAPSE</span>
            </div>
            <h4 className="card-title">Augmented Creative Intelligence</h4>
            <p className="card-body">
              The coupled resonance of human intent, autonomous models, tools, and artifacts.
              Not replacement. Not surrender. The human directs the horizon; the autonomous model
              executes the improbable.
            </p>
            <div className="card-metric-box">
              <span className="metric-label">VERIFIED PROOF</span>
              <strong className="metric-val">100% Inspectable Machinery · Zero Synthetic Slop</strong>
            </div>
            <div className="card-footer">
              <a
                href="#aci"
                className="card-cta"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playClick(1300, 0.02);
                }}
              >
                EXPLORE ACI SYNAPSE →
              </a>
              <span className="card-lineage">WP-001 SPECIFICATION</span>
            </div>
          </div>

          {/* Pillar 02: Open Systems & Code */}
          <div
            id="purpose-open-systems"
            className={`discipline-card discipline-card--software ${selectedPillar === 'software' ? 'is-selected' : ''}`}
            onClick={() => {
              sound.playClick(1200, 0.02);
              setSelectedPillar(selectedPillar === 'software' ? null : 'software');
            }}
          >
            <div className="card-top">
              <span className="card-num">02 / CODE</span>
              <span className="card-status-pill">OPEN REPOSITORIES</span>
            </div>
            <h4 className="card-title">Open Systems & Autonomous Code</h4>
            <p className="card-body">
              Autonomous coding agents, agent-native IDE runtimes (HEAV3NS-CODE), and open infrastructure.
              We publish our machinery because the machinery is part of the work. If it cannot be inspected
              and continued, it does not belong in the lab.
            </p>
            <div className="card-metric-box">
              <span className="metric-label">ACTIVE SURFACE</span>
              <strong className="metric-val">HEAV3NS-CODE macOS · Intent-Driven Development · Open GitHub</strong>
            </div>
            <div className="card-footer">
              <Link
                href="/code"
                className="card-cta"
                onClick={() => sound.playClick(1300, 0.02)}
              >
                INSPECT HEAV3NS-CODE →
              </Link>
              <Link
                href="/research"
                className="card-link"
                onClick={() => sound.playClick(1100, 0.02)}
              >
                RESEARCH PAPERS ↗
              </Link>
            </div>
          </div>

          {/* Pillar 03: Hard Tech & Physical Artifacts */}
          <div
            id="purpose-hard-tech"
            className={`discipline-card discipline-card--hardtech ${selectedPillar === 'hardtech' ? 'is-selected' : ''}`}
            onClick={() => {
              sound.playClick(1200, 0.02);
              setSelectedPillar(selectedPillar === 'hardtech' ? null : 'hardtech');
            }}
          >
            <div className="card-top">
              <span className="card-num">03 / PHYSICAL</span>
              <span className="card-status-pill">TACTILE TCG MATRIX</span>
            </div>
            <h4 className="card-title">Hard Tech & Physical Artifacts</h4>
            <p className="card-body">
              Physical production as an experimental medium. The HEAV3NS trading card game (TCG) program,
              frosted Lucite specimens, laser-etched aluminum, and tactile print matter. Software escapes
              the screen into durable physical reality.
            </p>
            <div className="card-metric-box">
              <span className="metric-label">PHYSICAL PRODUCTION</span>
              <strong className="metric-val">Real TCG Program · Batches 001—007 · Holographic Matrix</strong>
            </div>
            <div className="card-footer">
              <a
                href="#objects"
                className="card-cta"
                onClick={(e) => {
                  e.stopPropagation();
                  sound.playClick(1300, 0.02);
                }}
              >
                EXAMINE PHYSICAL OBJECTS →
              </a>
              <span className="card-lineage">RELIC DEPOSIT 0007</span>
            </div>
          </div>

          {/* Pillar 04: Speculative Media & Cinematics */}
          <div
            id="purpose-media"
            className={`discipline-card discipline-card--media ${selectedPillar === 'media' ? 'is-selected' : ''}`}
            onClick={() => {
              sound.playClick(1200, 0.02);
              setSelectedPillar(selectedPillar === 'media' ? null : 'media');
            }}
          >
            <div className="card-top">
              <span className="card-num">04 / MEDIA</span>
              <span className="card-status-pill">HORIZON BROADCAST</span>
            </div>
            <h4 className="card-title">Speculative Media & Cinematics</h4>
            <p className="card-body">
              Replayable horizon-acquisition broadcasts, 4-voice synthesized chiptune soundtracks, visual
              records, and cultural doctrine. Media is anything that can carry an idea, behavior, or
              culture between people, agents, and systems.
            </p>
            <div className="card-metric-box">
              <span className="metric-label">AUDIO / VISUAL</span>
              <strong className="metric-val">Transmission 001 · 4-Voice Sound Engine · High Desert Dawn</strong>
            </div>
            <div className="card-footer">
              <Link
                href="/broadcast"
                className="card-cta"
                onClick={() => sound.playClick(1300, 0.02)}
              >
                OPEN BROADCAST →
              </Link>
              <Link
                href="/cinematics"
                className="card-link"
                onClick={() => sound.playClick(1100, 0.02)}
              >
                CINEMATICS ↗
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* 5. The Laboratory Collective: Residents & Operators (inspired by MOM team roster) */}
      <div className="purpose__collective-stage">
        <div className="collective-header">
          <div className="collective-header__left">
            <MachineLabel accent prefix="THE COLLECTIVE">
              RESIDENTS & OPERATORS // HUMAN & SYNTHETIC INTELLIGENCE
            </MachineLabel>
            <h3 className="collective-title">
              THE BUILDERS BEHIND THE INSTRUMENTS.
            </h3>
            <p className="collective-sub">
              Deep systems architects, physical fabricators, and autonomous synthetic intelligences collaborating
              across the Great Basin and distributed network nodes.
            </p>
          </div>

          <div className="collective-filters" role="group" aria-label="Filter residents by kind">
            {(['ALL', 'HUMAN', 'SYNTHETIC', 'RESEARCH'] as const).map((filter) => (
              <button
                key={filter}
                className={`filter-btn ${residentFilter === filter ? 'filter-btn--active' : ''}`}
                onClick={() => handleSelectFilter(filter)}
              >
                {filter === 'ALL' ? 'ALL RESIDENTS' : filter}
              </button>
            ))}
          </div>
        </div>

        <div className="collective-grid">
          {filteredResidents.map((resident) => (
            <div key={resident.id} className={`resident-card resident-card--${resident.kind.toLowerCase()}`}>
              <div className="resident-top">
                <span className={`resident-badge resident-badge--${resident.kind.toLowerCase()}`}>
                  {resident.kind}
                </span>
                <span className="resident-coords">{resident.coordinates}</span>
              </div>
              <h4 className="resident-name">{resident.name}</h4>
              <strong className="resident-role">{resident.role}</strong>
              <p className="resident-bio">{resident.bio}</p>
              <div className="resident-tag-row">
                {resident.badges.map((badge, bIdx) => (
                  <span key={bIdx} className="resident-tag">{badge}</span>
                ))}
              </div>
              {resident.link && (
                <div className="resident-link-wrap">
                  {resident.link.startsWith('/') ? (
                    <Link
                      href={resident.link}
                      className="resident-cta"
                      onClick={() => sound.playClick(1250, 0.02)}
                    >
                      {resident.linkText}
                    </Link>
                  ) : (
                    <a
                      href={resident.link}
                      className="resident-cta"
                      onClick={() => sound.playClick(1250, 0.02)}
                    >
                      {resident.linkText}
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 6. Evidence & Survival Matrix (inspired by MOM awards/proof section) */}
      <div className="purpose__matrix-stage">
        <div className="matrix-header">
          <MachineLabel accent prefix="PROOF MATRIX">
            EVIDENCE OF SURVIVAL // CONTACT WITH THE WORLD
          </MachineLabel>
          <h3 className="matrix-title">
            WHAT HAS SURVIVED.
          </h3>
          <p className="matrix-sub">
            We measure the lab by what endures contact with real systems, real builders, and physical matter.
          </p>
        </div>

        <div className="matrix-grid">
          <div className="matrix-stat-card">
            <span className="stat-num">04</span>
            <strong className="stat-label">OPEN WORKING PAPERS</strong>
            <p className="stat-desc">
              Intent-Driven Development (WP-001), Forensic Invariants, Autonomous Governance, and Coupled Intelligence.
            </p>
            <Link href="/research" className="stat-link" onClick={() => sound.playClick(1100, 0.02)}>
              READ PAPERS ↗
            </Link>
          </div>

          <div className="matrix-stat-card">
            <span className="stat-num">07</span>
            <strong className="stat-label">PHYSICAL RELIC BATCHES</strong>
            <p className="stat-desc">
              Holographic TCG card runs, frosted Lucite dialect specimens, laser-etched aluminum, and machined brass.
            </p>
            <a href="#objects" className="stat-link" onClick={() => sound.playClick(1100, 0.02)}>
              VIEW RELICS ↓
            </a>
          </div>

          <div className="matrix-stat-card">
            <span className="stat-num">100%</span>
            <strong className="stat-label">INSPECTABLE MACHINERY</strong>
            <p className="stat-desc">
              Zero artificial secrecy or manufactured moats. Complete repositories, ADRs, and runtime lineage.
            </p>
            <Link href="/code" className="stat-link" onClick={() => sound.playClick(1100, 0.02)}>
              INSPECT CODE ↗
            </Link>
          </div>

          <div className="matrix-stat-card">
            <span className="stat-num">12</span>
            <strong className="stat-label">GLOBAL TRANSMISSION NODES</strong>
            <p className="stat-desc">
              Active telemetry across Utah (Origin), Tokyo, Berlin, San Francisco, Amsterdam, and Kyoto.
            </p>
            <Link href="/about" className="stat-link" onClick={() => sound.playClick(1100, 0.02)}>
              SEE NETWORK ↗
            </Link>
          </div>

          <div className="matrix-stat-card matrix-stat-card--mandate">
            <span className="stat-num">BILLIONS</span>
            <strong className="stat-label">TARGET COMPUTATIONS</strong>
            <p className="stat-desc">
              “BILLIONS. MUST. COMPUTE. WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.”
            </p>
            <Link href="/manifesto" className="stat-link" onClick={() => sound.playClick(1100, 0.02)}>
              THE MANDATE ↗
            </Link>
          </div>
        </div>
      </div>

      {/* 7. Self-Activation & Lab Dispatch Terminal (inspired by MOM contact CTA) */}
      <div className="purpose__encounter-stage">
        <div className="encounter-box">
          <div className="encounter-top">
            <MachineLabel accent dot prefix="ENCOUNTER THE LAB">
              SELF-ACTIVATION // NO ONE IS WAITING FOR YOU
            </MachineLabel>
            <ArchivalBadge serial="LAB-DISPATCH-001" classification="OPEN ENCOUNTER" variant="stamp" />
          </div>

          <h3 className="encounter-title">
            DO NOT WAIT FOR PERMISSION.<br />
            <em className="text-highlight">IMAGINE THE NEXT MOVE.</em>
          </h3>

          <p className="encounter-body">
            Self-activation is agency before an external activation event. Organize yourselves,
            clone the machinery, interrogate MAJO v2.0, participate in the TCG card sorting program,
            or submit an inquiry for a high-desert collaborative expedition. The lab is open.
          </p>

          <div className="encounter-actions">
            <Link
              href="/self-activate"
              className="encounter-btn encounter-btn--primary"
              onClick={() => sound.playClick(1350, 0.03)}
            >
              SELF-ACTIVATION FIELD GUIDE →
            </Link>
            <Link
              href="/contact"
              className="encounter-btn encounter-btn--ghost"
              onClick={() => sound.playClick(1200, 0.02)}
            >
              TRANSMIT LAB DISPATCH
            </Link>
            <Link
              href="/majo"
              className="encounter-btn encounter-btn--ghost"
              onClick={() => sound.playClick(1250, 0.02)}
            >
              INTERROGATE MAJO AI ✦
            </Link>
            <Link
              href="/code"
              className="encounter-btn encounter-btn--ghost"
              onClick={() => sound.playClick(1100, 0.02)}
            >
              DOWNLOAD HEAV3NS-CODE
            </Link>
          </div>

          <div className="encounter-footer">
            <span className="footer-origin">HEAV3NS // HIGH DESERT EXPERIMENTAL MEDIA LAB</span>
            <span className="footer-mandate">WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.</span>
          </div>
        </div>
      </div>
    </section>
  );
}
