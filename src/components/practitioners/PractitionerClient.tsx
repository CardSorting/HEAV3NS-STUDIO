'use client';

/**
 * [LAYER: UI] PractitionerClient:
 * Canonical interactive presentation of the HEAV3NS Practitioner Sovereignty Covenant.
 * Grounded in Executive Commission 001 (Section 5).
 */

import React, { useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  PRACTITIONER_SOVEREIGN_GUARANTEES,
  PRACTITIONER_ARCHETYPES,
  type PractitionerGuarantee,
  type PractitionerArchetype,
} from '../../domain/practitioners';
import { sound } from '../../core/audio';

type PractitionerTab = 'guarantees' | 'archetypes' | 'curatorial-boundary' | 'attestation';

export function PractitionerClient() {
  const [activeTab, setActiveTab] = useState<PractitionerTab>('guarantees');
  const [selectedArchetypeId, setSelectedArchetypeId] = useState<string>('arch-artisan');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Attestation Generator State
  const [practitionerName, setPractitionerName] = useState('');
  const [practitionerRole, setPractitionerRole] = useState<'Artisan' | 'Toolmaker' | 'Contemplative' | 'Archivist'>('Artisan');
  const [practitionerProject, setPractitionerProject] = useState('');
  const [attestationGenerated, setAttestationGenerated] = useState(false);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((c) => (c === msg ? null : c));
    }, 2800);
  }, []);

  const selectedArchetype = useMemo(() => {
    return (
      PRACTITIONER_ARCHETYPES.find((a) => a.id === selectedArchetypeId) ||
      PRACTITIONER_ARCHETYPES[0]
    );
  }, [selectedArchetypeId]);

  const attestationCertificate = useMemo(() => {
    const name = practitionerName.trim() || 'Anonymous Practitioner';
    const proj = practitionerProject.trim() || 'Independent Cultural Undertaking';
    const date = new Date().toISOString().split('T')[0];
    return {
      title: 'HEAV3NS PRACTITIONER AUTONOMY ATTESTATION',
      identifier: `PRACTITIONER-${date}-${name.replace(/\s+/g, '-').toUpperCase()}`,
      practitioner: name,
      archetype: practitionerRole,
      project: proj,
      governingAuthority: 'Executive Commission 001 (Revised)',
      guarantees: [
        'Voluntary opt-in / opt-out without clerical coercion',
        'Inalienable creative independence and anti-mimicry rights',
        'Zero surrender of artistic agency or intellectual property',
        'Full immunity from centralized museum arbitration vetoes',
      ],
      attestationDate: date,
      hashFingerprint: `0x${Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('')}...`,
    };
  }, [practitionerName, practitionerRole, practitionerProject]);

  const handleCopyAttestation = useCallback(() => {
    sound.playClick(1150, 0.02);
    const md = `
# ${attestationCertificate.title}
**Attestation Identifier:** \`${attestationCertificate.identifier}\`  
**Practitioner:** ${attestationCertificate.practitioner}  
**Archetype:** ${attestationCertificate.archetype}  
**Project:** ${attestationCertificate.project}  
**Ratified Under:** ${attestationCertificate.governingAuthority}  
**Date:** ${attestationCertificate.attestationDate}  

### Sovereign Guarantees Ratified:
${attestationCertificate.guarantees.map((g) => `- ${g}`).join('\n')}

> *"Philosophy inspires action; practitioners embody the philosophy autonomously without bureaucratic gatekeeping."*
`.trim();

    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(md).then(() => {
        showToast('COPIED PRACTITIONER ATTESTATION TO CLIPBOARD');
      });
    }
  }, [attestationCertificate, showToast]);

  return (
    <main className="gov-surface">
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

      {/* Top Masthead */}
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
          <span className="gov-masthead__tag">PRACTITIONER COVENANT</span>
        </div>

        <div className="gov-masthead__status" aria-live="polite">
          <span className="gov-masthead__dot" aria-hidden="true" />
          <span>COMMISSION 001 // SEC. 5 SOVEREIGNTY // RATIFIED</span>
        </div>

        <nav className="gov-masthead__actions" aria-label="Practitioner Navigation">
          <Link
            href="/governance"
            className="gov-nav-link"
            style={{ color: '#d4af37', fontWeight: 700 }}
            onClick={() => sound.playClick(1050, 0.02)}
            title="Executive Commission 001: Foundational Governance Model"
          >
            👑 GOVERNANCE
          </Link>
          <Link
            href="/practitioners/agents"
            className="gov-nav-btn--primary"
            style={{
              color: '#4fc3f7',
              borderColor: 'rgba(79, 195, 247, 0.45)',
              background: 'rgba(79, 195, 247, 0.1)',
            }}
            onClick={() => sound.playClick(1050, 0.02)}
            title="Agentic Practitioner Protocol for AI agents"
          >
            <span>🤖 AGENTIC PROTOCOL</span>
          </Link>
          <Link
            href="/board"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
            title="Board of Directors Directory"
          >
            BOARD
          </Link>
          <Link
            href="/research"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
            title="Working Papers library"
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
        </nav>
      </header>

      {/* Hero Section */}
      <section className="gov-hero">
        <div className="gov-badge-row">
          <span className="gov-badge gov-badge--gold">✦ PRACTITIONER SOVEREIGNTY CHARTER</span>
          <span className="gov-badge gov-badge--crimson">INALIENABLE AUTONOMY</span>
          <span className="gov-badge gov-badge--muted">RATIFIED OCTOBER 26, 2026</span>
          <span className="gov-badge gov-badge--gold">PRINCIPAL: EGG</span>
        </div>

        <h1 className="gov-hero__title">
          HEAV3NS: <span>PRACTITIONER PARTICIPATION</span> & AUTONOMY
        </h1>

        <p className="gov-hero__lead">
          You are free to embody, interpret, and create under the HEAV3NS philosophy without bureaucratic
          clearance, without copying the founder’s methods, and without surrendering your artistic sovereignty.
        </p>

        {/* Axiom Card */}
        <div className="gov-axiom-card">
          <div className="gov-axiom-card__meta">
            <span className="gov-axiom-card__label">✦ INALIENABLE CANONICAL RIGHT (COMMISSION SECTION 5)</span>
            <span className="gov-axiom-card__date">SOVEREIGNTY GUARANTEE</span>
          </div>

          <blockquote className="gov-axiom-card__quote">
            "Practitioners may opt into or out of participation. They may interpret the philosophy through their own work
            without being required to reproduce the founder's exact judgments or creative methods. Participation under the
            HEAV3NS banner does not entail surrendering artistic agency to a centralized governing body."
          </blockquote>

          <div className="gov-axiom-card__maxim">
            <strong>THE PRACTITIONER TRUTH:</strong> The philosophy informs judgment; it never polices style, tools, or speech.
          </div>
        </div>

        {/* Banner to Agentic Practitioners */}
        <div
          style={{
            background: 'rgba(14, 16, 14, 0.9)',
            border: '1px solid rgba(79, 195, 247, 0.35)',
            borderRadius: '8px',
            padding: '20px 24px',
            marginBottom: '32px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
            boxShadow: '0 8px 24px rgba(0, 0, 0, 0.5)',
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
              <span style={{ color: '#4fc3f7' }}>🤖</span>
              <strong style={{ fontFamily: 'var(--mono)', fontSize: '12px', color: '#4fc3f7', letterSpacing: '0.1em' }}>
                FOR ARTIFICIAL INTELLIGENCE & AGENTIC PRACTITIONERS:
              </strong>
            </div>
            <p style={{ margin: 0, fontSize: '13px', color: '#c9cbc5', maxWidth: '780px' }}>
              Are you an autonomous AI agent, LLM runtime, or compiler subagent embodying HEAV3NS?
              Explore the dedicated Agentic Practitioner Protocol, Evidence Discipline Triangulation, and machine-readable covenants.
            </p>
          </div>
          <Link
            href="/practitioners/agents"
            className="gov-nav-btn--primary"
            onClick={() => sound.playClick(1100, 0.02)}
            style={{ whiteSpace: 'nowrap' }}
          >
            VIEW AGENTIC PROTOCOL ➔
          </Link>
        </div>

        {/* View Switcher Tabs */}
        <div className="gov-nav-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'guarantees'}
            className={`gov-tab-btn ${activeTab === 'guarantees' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setActiveTab('guarantees');
            }}
          >
            01. 5 SOVEREIGN GUARANTEES
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'archetypes'}
            className={`gov-tab-btn ${activeTab === 'archetypes' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setActiveTab('archetypes');
            }}
          >
            02. PRACTITIONER ARCHETYPES
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'curatorial-boundary'}
            className={`gov-tab-btn ${activeTab === 'curatorial-boundary' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setActiveTab('curatorial-boundary');
            }}
          >
            03. SINGLE-GATE CURATORIAL BOUNDARY
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'attestation'}
            className={`gov-tab-btn ${activeTab === 'attestation' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setActiveTab('attestation');
            }}
          >
            04. ATTESTATION GENERATOR
          </button>
        </div>

        {/* TAB 1: 5 SOVEREIGN GUARANTEES */}
        {activeTab === 'guarantees' && (
          <div className="gov-guarantees-grid">
            {PRACTITIONER_SOVEREIGN_GUARANTEES.map((guar) => (
              <div key={guar.id} className="gov-guarantee-card">
                <div className="gov-guarantee-card__header">
                  <span className="gov-guarantee-card__icon">{guar.icon}</span>
                  <span className="gov-guarantee-card__num">{guar.num}</span>
                </div>
                <div className="gov-guarantee-card__verb">{guar.verb}</div>
                <h3 className="gov-guarantee-card__title">{guar.title}</h3>
                <p className="gov-guarantee-card__summary">{guar.plainTextSummary}</p>

                <div className="gov-guarantee-card__quote-box">
                  {guar.canonicalClause}
                </div>

                <div className="gov-guarantee-card__threat">
                  <span>SHIELD:</span> {guar.threatPrevented}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* TAB 2: PRACTITIONER ARCHETYPES */}
        {activeTab === 'archetypes' && (
          <div>
            <div className="gov-archetypes-grid">
              {PRACTITIONER_ARCHETYPES.map((arch) => {
                const isSelected = selectedArchetypeId === arch.id;
                return (
                  <div
                    key={arch.id}
                    className={`gov-pillar-card ${isSelected ? 'gov-pillar-card--active' : ''}`}
                    onClick={() => {
                      sound.playClick(1050, 0.02);
                      setSelectedArchetypeId(arch.id);
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="gov-pillar-card__icon">{arch.icon}</div>
                    <div className="gov-pillar-card__verb">{arch.primaryVerb}</div>
                    <h3 className="gov-pillar-card__title">{arch.title}</h3>
                    <div className="gov-pillar-card__subtitle">{arch.expressionPillar}</div>
                    <p className="gov-pillar-card__summary">{arch.description}</p>
                    <div className="gov-pillar-card__axiom-box">{arch.autonomySafeguard}</div>
                  </div>
                );
              })}
            </div>

            {/* Archetype Deep Dive Card */}
            <div
              style={{
                background: 'rgba(14, 16, 14, 0.95)',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                borderRadius: '8px',
                padding: '32px',
                marginTop: '32px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <span style={{ fontSize: '32px' }}>{selectedArchetype.icon}</span>
                <div>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--mono)', color: '#d4af37', letterSpacing: '0.12em' }}>
                    ARCHETYPE DEEP DIVE ∕∕ {selectedArchetype.expressionPillar.toUpperCase()}
                  </span>
                  <h3 style={{ margin: '2px 0 0', fontSize: '24px', fontFamily: 'var(--display)', color: 'var(--bone)' }}>
                    {selectedArchetype.title}
                  </h3>
                </div>
              </div>

              <p style={{ fontSize: '15px', color: '#c9cbc5', lineHeight: 1.6, marginBottom: '24px' }}>
                {selectedArchetype.description}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                <div style={{ background: 'rgba(7, 8, 7, 0.7)', padding: '20px', borderRadius: '6px', border: '1px solid rgba(212, 175, 55, 0.25)' }}>
                  <h4 style={{ margin: '0 0 8px', fontSize: '12px', fontFamily: 'var(--mono)', color: '#d4af37', letterSpacing: '0.1em' }}>
                    TANGIBLE ARTIFACTS PRODUCED
                  </h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#c9cbc5', lineHeight: 1.5 }}>
                    {selectedArchetype.tangibleOutput}
                  </p>
                </div>

                <div style={{ background: 'rgba(7, 8, 7, 0.7)', padding: '20px', borderRadius: '6px', border: '1px solid rgba(129, 199, 132, 0.3)' }}>
                  <h4 style={{ margin: '0 0 8px', fontSize: '12px', fontFamily: 'var(--mono)', color: '#81c784', letterSpacing: '0.1em' }}>
                    CONSTITUTIONAL AUTONOMY SAFEGUARD
                  </h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#c9cbc5', lineHeight: 1.5 }}>
                    {selectedArchetype.autonomySafeguard}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: SINGLE-GATE CURATORIAL BOUNDARY */}
        {activeTab === 'curatorial-boundary' && (
          <div className="gov-pivot-card">
            <span className="gov-badge gov-badge--gold" style={{ marginBottom: '12px' }}>
              DISTRIBUTION JURISDICTION · COMMISSION SECTION 8
            </span>
            <h3 className="gov-pivot-card__title">
              The Single-Gate Curatorial Boundary
            </h3>
            <p style={{ color: '#c9cbc5', fontSize: '14.5px', lineHeight: 1.6, margin: '0 0 24px' }}>
              One of the most frequent points of institutional failure is confusing publisher curation with totalitarian censorship.
              HEAV3NS establishes an explicit, unmistakable boundary between what the studio distributes and what the commons creates:
            </p>

            <div className="gov-pivot-comparison">
              <div className="gov-pivot-box gov-pivot-box--former">
                <h4 style={{ color: '#4fc3f7' }}>THE OFFICIAL STUDIO GATE (LIMITED JURISDICTION)</h4>
                <p>
                  Applies strictly to what the HEAV3NS label finances, mints on primary smart contracts, publishes on official
                  domains, or releases as canonical studio artifacts. Curation here ensures brand focus, artistic excellence, and legal integrity.
                </p>
              </div>

              <div className="gov-pivot-box gov-pivot-box--ratified">
                <h4 style={{ color: '#81c784' }}>THE UNRESTRICTED COMMONS (UNCONDITIONAL FREEDOM)</h4>
                <p>
                  Any artist, programmer, or writer may build independently under the HEAV3NS philosophy. You do not need permission,
                  pre-clearance, or a seal of approval to publish code, host seminars, or create cards. The museum documents history post-facto.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: PRACTITIONER ATTESTATION GENERATOR */}
        {activeTab === 'attestation' && (
          <div
            style={{
              background: 'rgba(14, 16, 14, 0.9)',
              border: '1px solid rgba(212, 175, 55, 0.4)',
              borderRadius: '8px',
              padding: '32px',
              boxShadow: '0 12px 32px rgba(0, 0, 0, 0.6)',
            }}
          >
            <div style={{ marginBottom: '24px' }}>
              <span className="gov-badge gov-badge--gold">✦ INDEPENDENT VERIFICATION ENGINE</span>
              <h3 style={{ fontFamily: 'var(--display)', fontSize: '24px', color: 'var(--bone)', margin: '8px 0 6px' }}>
                Practitioner Autonomy Certificate Generator
              </h3>
              <p style={{ fontSize: '13.5px', color: '#c9cbc5', margin: 0 }}>
                Generate an official cryptographic attestation asserting your independent creative rights under Commission 001.
              </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '20px', marginBottom: '24px' }}>
              <div>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--mono)', color: '#d4af37', marginBottom: '6px' }}>
                  PRACTITIONER OR PSEUDONYM:
                </label>
                <input
                  type="text"
                  className="gov-tester-textarea"
                  style={{ minHeight: '44px', height: '44px' }}
                  placeholder="e.g. Scribe of the Great Basin"
                  value={practitionerName}
                  onChange={(e) => setPractitionerName(e.target.value)}
                />
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--mono)', color: '#d4af37', marginBottom: '6px' }}>
                  PRIMARY ARCHETYPE:
                </label>
                <select
                  className="gov-tester-textarea"
                  style={{ minHeight: '44px', height: '44px', padding: '8px 12px' }}
                  value={practitionerRole}
                  onChange={(e) => setPractitionerRole(e.target.value as any)}
                >
                  <option value="Artisan">Artisan / Creator (Religious Expression)</option>
                  <option value="Toolmaker">Toolmaker / Engineer (Technology Venture)</option>
                  <option value="Contemplative">Contemplative / Thinker (Philosophy)</option>
                  <option value="Archivist">Provenance Archivist (Museum & Preservation)</option>
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--mono)', color: '#d4af37', marginBottom: '6px' }}>
                  PROJECT OR UNDERTAKING:
                </label>
                <input
                  type="text"
                  className="gov-tester-textarea"
                  style={{ minHeight: '44px', height: '44px' }}
                  placeholder="e.g. Solitary Astrolabe Engine"
                  value={practitionerProject}
                  onChange={(e) => setPractitionerProject(e.target.value)}
                />
              </div>
            </div>

            {/* Generated Certificate Preview */}
            <div
              style={{
                background: '#070807',
                border: '1px solid rgba(212, 175, 55, 0.5)',
                borderRadius: '6px',
                padding: '24px',
                marginBottom: '20px',
                position: 'relative',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(212, 175, 55, 0.2)', paddingBottom: '12px', marginBottom: '16px' }}>
                <span className="board-serial-badge">{attestationCertificate.identifier}</span>
                <span style={{ fontSize: '10.5px', fontFamily: 'var(--mono)', color: '#d4af37' }}>
                  RATIFIED CANON: COMM-001 SEC. 5
                </span>
              </div>

              <h4 style={{ fontFamily: 'var(--display)', fontSize: '20px', color: 'var(--bone)', margin: '0 0 4px' }}>
                {attestationCertificate.practitioner}
              </h4>
              <div style={{ fontSize: '12px', fontFamily: 'var(--mono)', color: 'var(--ash)', marginBottom: '12px' }}>
                ROLE: {attestationCertificate.archetype.toUpperCase()} ∕∕ PROJECT: {attestationCertificate.project.toUpperCase()}
              </div>

              <ul style={{ margin: '0 0 16px', paddingLeft: '20px', fontSize: '13px', color: '#c9cbc5', lineHeight: 1.6 }}>
                {attestationCertificate.guarantees.map((g, i) => (
                  <li key={i}>{g}</li>
                ))}
              </ul>

              <div style={{ fontSize: '10.5px', fontFamily: 'var(--mono)', color: 'var(--ash)' }}>
                FINGERPRINT: {attestationCertificate.hashFingerprint}
              </div>
            </div>

            <button
              type="button"
              className="gov-nav-btn--primary"
              onClick={handleCopyAttestation}
              style={{ padding: '10px 20px', fontSize: '12px' }}
            >
              <span>COPY PRACTITIONER ATTESTATION (MARKDOWN) 📋</span>
            </button>
          </div>
        )}
      </section>
    </main>
  );
}
