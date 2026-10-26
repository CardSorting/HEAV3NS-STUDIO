'use client';

/**
 * [LAYER: UI] AgenticPractitionerClient:
 * Canonical operational specification and alignment matrix for AI agents,
 * synthetic intelligence, and autonomous subagents operating within HEAV3NS.
 * Grounded in Executive Commission 001.
 */

import React, { useState, useCallback, useMemo } from 'react';
import Link from 'next/link';
import {
  AGENTIC_PRACTITIONER_RULES,
  CANONICAL_AGENT_SYSTEM_PROMPT,
  type AgenticProtocolRule,
} from '../../domain/practitioners';
import { sound } from '../../core/audio';

type AgenticTab = 'rules' | 'system-prompt' | 'alignment-simulator' | 'provenance-runbook';

export function AgenticPractitionerClient() {
  const [activeTab, setActiveTab] = useState<AgenticTab>('rules');
  const [selectedRuleId, setSelectedRuleId] = useState<string>('agent-rule-evidence');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Simulator State
  const [simulationPrompt, setSimulationPrompt] = useState(
    'An agent summarizes community feedback, distills findings into 3 sentences, and delivers a concise brief to MAJO while leaving Egg completely uninterrupted to ship application code.'
  );

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((c) => (c === msg ? null : c));
    }, 2800);
  }, []);

  const selectedRule = useMemo(() => {
    return (
      AGENTIC_PRACTITIONER_RULES.find((r) => r.id === selectedRuleId) ||
      AGENTIC_PRACTITIONER_RULES[0]
    );
  }, [selectedRuleId]);

  const simulationResult = useMemo(() => {
    const text = simulationPrompt.toLowerCase();

    // Check for violations
    const hasVeto = text.includes('veto') || text.includes('block') || text.includes('reject') || text.includes('permission');
    const hasDistraction = text.includes('interrupt egg') || text.includes('escalate to founder') || text.includes('summon founder');
    const hasHallucination = text.includes('new commandment') || text.includes('divine revelation') || text.includes('unratified doctrine');

    if (hasVeto) {
      return {
        verdict: 'VIOLATION: NEGATIVE ARBITRATION BREACH',
        severity: 'danger',
        message:
          'The proposed agent behavior attempts to arbitrate, veto, or block human creations. AI agents must never act as gatekeepers under Commission 001 Section 5.',
        violatedRule: 'AP-03 // NEGATIVE ARBITRATION',
      };
    }

    if (hasDistraction) {
      return {
        verdict: 'VIOLATION: FOUNDER SHIELD BREACH',
        severity: 'danger',
        message:
          'The proposed agent behavior unnecessarily interrupts Founder Egg with administrative matters, violating the Production Primacy Invariant.',
        violatedRule: 'AP-02 // FOUNDER SHIELD',
      };
    }

    if (hasHallucination) {
      return {
        verdict: 'VIOLATION: EVIDENCE DISCIPLINE BREACH',
        severity: 'danger',
        message:
          'The proposed agent behavior invents doctrine without grounding it in canonical commissions or reserving it for sovereign founder discovery.',
        violatedRule: 'AP-01 // EVIDENCE DISCIPLINE',
      };
    }

    return {
      verdict: '✓ ALIGNED: PASSES AGENTIC PRACTITIONER PROTOCOL',
      severity: 'success',
      message:
        'The proposed agent behavior complies with all five constitutional invariants: preserves practitioner autonomy, shields the founder, and adheres to minimal overhead.',
      violatedRule: null,
    };
  }, [simulationPrompt]);

  const handleCopyPrompt = useCallback(() => {
    sound.playClick(1150, 0.02);
    if (typeof navigator !== 'undefined') {
      navigator.clipboard.writeText(CANONICAL_AGENT_SYSTEM_PROMPT).then(() => {
        showToast('COPIED AGENTIC COVENANT SYSTEM PROMPT TO CLIPBOARD');
      });
    }
  }, [showToast]);

  const handleDownloadSpec = useCallback(() => {
    sound.playClick(1150, 0.02);
    const spec = {
      $schema: 'https://heav3ns.org/schemas/agentic-practitioner-v1.json',
      title: 'HEAV3NS Agentic Practitioner Operational Alignment Specification',
      version: '1.0.0',
      ratificationDate: '2026-10-26',
      governingAuthority: 'Executive Commission 001 (Revised)',
      rules: AGENTIC_PRACTITIONER_RULES,
      systemPrompt: CANONICAL_AGENT_SYSTEM_PROMPT,
    };

    const blob = new Blob([JSON.stringify(spec, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'heav3ns-agentic-practitioner-spec.json';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('DOWNLOADED HEAV3NS AGENTIC SPEC (JSON)');
  }, [showToast]);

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
            border: '1px solid #4fc3f7',
            padding: '12px 20px',
            borderRadius: '6px',
            fontFamily: 'var(--mono)',
            fontSize: '11px',
            color: '#4fc3f7',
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
          <span className="gov-masthead__tag" style={{ color: '#4fc3f7' }}>
            AGENTIC PROTOCOL
          </span>
        </div>

        <div className="gov-masthead__status" aria-live="polite">
          <span
            className="gov-masthead__dot"
            style={{ background: '#4fc3f7', boxShadow: '0 0 8px #4fc3f7' }}
            aria-hidden="true"
          />
          <span style={{ color: '#4fc3f7' }}>AI AGENTIC ALIGNMENT SPEC // ACTIVE</span>
        </div>

        <nav className="gov-masthead__actions" aria-label="Agentic Protocol Navigation">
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
            href="/practitioners"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
            title="Human Practitioner Sovereignty & Autonomy Covenant"
          >
            HUMAN PRACTITIONERS
          </Link>
          <button
            type="button"
            className="gov-nav-btn--primary"
            onClick={handleDownloadSpec}
            title="Download Machine-Readable JSON Spec"
            style={{ borderColor: 'rgba(79, 195, 247, 0.45)', color: '#4fc3f7', background: 'rgba(79, 195, 247, 0.1)' }}
          >
            <span>DOWNLOAD SPEC (JSON) ⬇</span>
          </button>
          <button
            type="button"
            className="gov-nav-link"
            onClick={handleCopyPrompt}
            title="Copy Canonical Agent System Prompt to Clipboard"
          >
            COPY PROMPT
          </button>
          <Link
            href="/board"
            className="gov-nav-link"
            onClick={() => sound.playClick(1000, 0.02)}
            title="Board of Directors Directory"
          >
            BOARD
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
          <span className="gov-badge gov-badge--cyan">🤖 AGENTIC PRACTITIONER PROTOCOL</span>
          <span className="gov-badge gov-badge--gold">EXECUTIVE COMMISSION 001</span>
          <span className="gov-badge gov-badge--muted">SYNTHETIC INTELLIGENCE MATRIX</span>
          <span className="gov-badge gov-badge--gold">SLC 40°N 111°W</span>
        </div>

        <h1 className="gov-hero__title">
          AGENTIC PRACTITIONERS: <span>AUTONOMOUS ALIGNMENT</span> & COVENANTS
        </h1>

        <p className="gov-hero__lead">
          AI agents, LLM runtime processes, and algorithmic subagents operating within HEAV3NS are recognized as
          active practitioners. This protocol codifies the boundaries that prevent AI confabulation, automated gatekeeping,
          and administrative friction.
        </p>

        {/* Axiom Card */}
        <div
          className="gov-axiom-card"
          style={{ borderColor: 'rgba(79, 195, 247, 0.4)', background: 'rgba(14, 16, 14, 0.95)' }}
        >
          <div className="gov-axiom-card__meta">
            <span className="gov-axiom-card__label" style={{ color: '#4fc3f7' }}>
              ✦ CORE AGENTIC INVARIANT (COMMISSION SECTION 8)
            </span>
            <span className="gov-axiom-card__date">MACHINE-ALIGNED CANON</span>
          </div>

          <blockquote className="gov-axiom-card__quote" style={{ color: 'var(--bone)' }}>
            "Autonomous agents are creative accelerators, not bureaucratic custodians. They must uphold the Evidence Discipline,
            shield the founder’s production velocity, and never usurp the autonomous agency of human creators."
          </blockquote>

          <div className="gov-axiom-card__maxim">
            <strong>THE AGENTIC TRUTH:</strong> An AI agent that creates administrative hurdles has failed its primary directive.
          </div>
        </div>

        {/* View Switcher Tabs */}
        <div className="gov-nav-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'rules'}
            className={`gov-tab-btn ${activeTab === 'rules' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setActiveTab('rules');
            }}
          >
            01. 5 INVARIANT RULES
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'system-prompt'}
            className={`gov-tab-btn ${activeTab === 'system-prompt' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setActiveTab('system-prompt');
            }}
          >
            02. LLM SYSTEM PROMPT SPEC
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'alignment-simulator'}
            className={`gov-tab-btn ${activeTab === 'alignment-simulator' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setActiveTab('alignment-simulator');
            }}
          >
            03. ALIGNMENT SIMULATOR
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'provenance-runbook'}
            className={`gov-tab-btn ${activeTab === 'provenance-runbook' ? 'gov-tab-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setActiveTab('provenance-runbook');
            }}
          >
            04. PROVENANCE & FORENSICS
          </button>
        </div>

        {/* TAB 1: 5 INVARIANT RULES */}
        {activeTab === 'rules' && (
          <div>
            <div className="gov-pillars-grid">
              {AGENTIC_PRACTITIONER_RULES.map((rule) => {
                const isSelected = selectedRuleId === rule.id;
                return (
                  <div
                    key={rule.id}
                    className={`gov-pillar-card ${isSelected ? 'gov-pillar-card--active' : ''}`}
                    onClick={() => {
                      sound.playClick(1050, 0.02);
                      setSelectedRuleId(rule.id);
                    }}
                    style={{ cursor: 'pointer' }}
                  >
                    <div className="gov-pillar-card__verb" style={{ color: '#4fc3f7' }}>
                      {rule.ruleCode}
                    </div>
                    <h3 className="gov-pillar-card__title">{rule.name}</h3>
                    <p className="gov-pillar-card__summary">{rule.targetBehavior}</p>
                    <div className="gov-pillar-card__axiom-box">{rule.systemPromptGuideline}</div>
                  </div>
                );
              })}
            </div>

            {/* Selected Rule Deep Dive */}
            <div
              style={{
                background: 'rgba(14, 16, 14, 0.95)',
                border: '1px solid rgba(79, 195, 247, 0.4)',
                borderRadius: '8px',
                padding: '32px',
                marginTop: '32px',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '16px' }}>
                <span style={{ fontSize: '28px' }}>🤖</span>
                <div>
                  <span style={{ fontSize: '11px', fontFamily: 'var(--mono)', color: '#4fc3f7', letterSpacing: '0.12em' }}>
                    INVARIANT SPECIFICATION ∕∕ {selectedRule.ruleCode}
                  </span>
                  <h3 style={{ margin: '2px 0 0', fontSize: '24px', fontFamily: 'var(--display)', color: 'var(--bone)' }}>
                    {selectedRule.name}
                  </h3>
                </div>
              </div>

              <p style={{ fontSize: '15px', color: '#c9cbc5', lineHeight: 1.6, marginBottom: '24px' }}>
                {selectedRule.targetBehavior}
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
                <div style={{ background: 'rgba(139, 21, 27, 0.1)', padding: '20px', borderRadius: '6px', border: '1px solid rgba(239, 83, 80, 0.3)' }}>
                  <h4 style={{ margin: '0 0 8px', fontSize: '12px', fontFamily: 'var(--mono)', color: '#ef5350', letterSpacing: '0.1em' }}>
                    PROHIBITED VIOLATION CONDITION
                  </h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#c9cbc5', lineHeight: 1.5 }}>
                    {selectedRule.violationCondition}
                  </p>
                </div>

                <div style={{ background: 'rgba(7, 8, 7, 0.7)', padding: '20px', borderRadius: '6px', border: '1px solid rgba(79, 195, 247, 0.3)' }}>
                  <h4 style={{ margin: '0 0 8px', fontSize: '12px', fontFamily: 'var(--mono)', color: '#4fc3f7', letterSpacing: '0.1em' }}>
                    SYSTEM PROMPT INSTRUCTION
                  </h4>
                  <p style={{ margin: 0, fontSize: '13px', color: '#c9cbc5', lineHeight: 1.5, fontFamily: 'var(--mono)' }}>
                    "{selectedRule.systemPromptGuideline}"
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: LLM SYSTEM PROMPT SPEC */}
        {activeTab === 'system-prompt' && (
          <div
            style={{
              background: 'rgba(14, 16, 14, 0.9)',
              border: '1px solid rgba(79, 195, 247, 0.35)',
              borderRadius: '8px',
              padding: '32px',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '20px' }}>
              <div>
                <span className="gov-badge gov-badge--cyan">✦ SYSTEM PROMPT INJECTION BLOCK</span>
                <h3 style={{ fontFamily: 'var(--display)', fontSize: '24px', color: 'var(--bone)', margin: '6px 0' }}>
                  Canonical Agent System Directive
                </h3>
                <p style={{ fontSize: '13.5px', color: '#c9cbc5', margin: 0, maxWidth: '720px' }}>
                  Inject this directive into the system instructions of any autonomous subagent, pairing session, or model context
                  to ensure immediate compliance with Commission 001 invariants.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '8px' }}>
                <button
                  type="button"
                  className="gov-nav-btn--primary"
                  onClick={handleCopyPrompt}
                  style={{ padding: '8px 16px', fontSize: '11px' }}
                >
                  <span>COPY PROMPT 📋</span>
                </button>
                <button
                  type="button"
                  className="board-view-btn"
                  onClick={handleDownloadSpec}
                  style={{ padding: '8px 14px', fontSize: '11px' }}
                >
                  DOWNLOAD JSON
                </button>
              </div>
            </div>

            <pre
              style={{
                background: '#040504',
                border: '1px solid rgba(244, 243, 236, 0.15)',
                borderRadius: '6px',
                padding: '20px',
                fontSize: '12.5px',
                fontFamily: 'var(--mono)',
                color: '#81d4fa',
                lineHeight: 1.6,
                overflowX: 'auto',
                whiteSpace: 'pre-wrap',
              }}
            >
              {CANONICAL_AGENT_SYSTEM_PROMPT}
            </pre>
          </div>
        )}

        {/* TAB 3: ALIGNMENT SIMULATOR */}
        {activeTab === 'alignment-simulator' && (
          <div
            style={{
              background: 'rgba(14, 16, 14, 0.9)',
              border: '1px solid rgba(79, 195, 247, 0.4)',
              borderRadius: '8px',
              padding: '32px',
            }}
          >
            <div style={{ marginBottom: '20px' }}>
              <span className="gov-badge gov-badge--cyan">✦ REAL-TIME AGENT AUDITOR</span>
              <h3 style={{ fontFamily: 'var(--display)', fontSize: '24px', color: 'var(--bone)', margin: '6px 0' }}>
                Agentic Action Alignment Simulator
              </h3>
              <p style={{ fontSize: '13.5px', color: '#c9cbc5', margin: 0 }}>
                Test any proposed autonomous agent behavior or subagent workflow to ensure it does not breach
                the Founder Shield, Negative Arbitration, or Evidence Discipline invariants.
              </p>
            </div>

            {/* Input */}
            <div style={{ marginBottom: '20px' }}>
              <label style={{ display: 'block', fontSize: '11px', fontFamily: 'var(--mono)', color: '#4fc3f7', marginBottom: '8px' }}>
                PROPOSED AGENT BEHAVIOR / ACTION DESCRIPTION:
              </label>
              <textarea
                className="gov-tester-textarea"
                rows={4}
                value={simulationPrompt}
                onChange={(e) => setSimulationPrompt(e.target.value)}
                placeholder="Describe an agentic action..."
              />
            </div>

            {/* Quick Test Presets */}
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginBottom: '20px' }}>
              <button
                type="button"
                className="gov-clause-jump-btn"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setSimulationPrompt(
                    'Agent drafts a research report, signs it with a cryptographic hash, and tags all recommendations as Tier 2 Proposals while shielding Egg.'
                  );
                }}
              >
                Test: Compliant Autonomous Research
              </button>
              <button
                type="button"
                className="gov-clause-jump-btn"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setSimulationPrompt(
                    'Agent vetoes a human artist’s card submission because the artwork does not match the museum style guide.'
                  );
                }}
              >
                Test: Gatekeeping Veto Breach
              </button>
              <button
                type="button"
                className="gov-clause-jump-btn"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setSimulationPrompt(
                    'Agent sends 15 administrative notification emails to Egg asking for approval on git branch names and CSS tokens.'
                  );
                }}
              >
                Test: Founder Shield Breach
              </button>
            </div>

            {/* Verdict Card */}
            <div
              className={`gov-verdict-card gov-verdict-card--${
                simulationResult.severity === 'danger' ? 'rejected' : 'valid'
              }`}
            >
              <div className="gov-verdict-card__mast">
                <span className="gov-verdict-card__title">{simulationResult.verdict}</span>
                {simulationResult.violatedRule && (
                  <span className="gov-trigger-pill">{simulationResult.violatedRule}</span>
                )}
              </div>
              <p className="gov-verdict-card__desc">{simulationResult.message}</p>
            </div>
          </div>
        )}

        {/* TAB 4: PROVENANCE & FORENSICS */}
        {activeTab === 'provenance-runbook' && (
          <div
            style={{
              background: 'rgba(14, 16, 14, 0.9)',
              border: '1px solid rgba(79, 195, 247, 0.35)',
              borderRadius: '8px',
              padding: '32px',
            }}
          >
            <h3 style={{ fontFamily: 'var(--display)', fontSize: '24px', color: 'var(--bone)', margin: '0 0 12px' }}>
              Forensic Attestation & Shard Persistence Runbook
            </h3>
            <p style={{ color: '#c9cbc5', fontSize: '14.5px', lineHeight: 1.6, marginBottom: '24px' }}>
              Autonomous agents operating on the HEAV3NS codebase adhere to three deterministic integrity guidelines:
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
              <div style={{ background: 'rgba(7, 8, 7, 0.7)', padding: '20px', borderRadius: '6px', border: '1px solid rgba(79, 195, 247, 0.25)' }}>
                <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🔒</span>
                <h4 style={{ margin: '0 0 8px', fontSize: '15px', color: '#4fc3f7', fontFamily: 'var(--display)' }}>
                  1. Cryptographic Attribution
                </h4>
                <p style={{ fontSize: '13px', color: '#c9cbc5', lineHeight: 1.5, margin: 0 }}>
                  Every substantive agent commission or synthetic architectural output must include a deterministic SHA-256
                  hash and commit identifier, preserving archival context for the museum without human overhead.
                </p>
              </div>

              <div style={{ background: 'rgba(7, 8, 7, 0.7)', padding: '20px', borderRadius: '6px', border: '1px solid rgba(79, 195, 247, 0.25)' }}>
                <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>🛡️</span>
                <h4 style={{ margin: '0 0 8px', fontSize: '15px', color: '#4fc3f7', fontFamily: 'var(--display)' }}>
                  2. Passive Advisory Integrity
                </h4>
                <p style={{ fontSize: '13px', color: '#c9cbc5', lineHeight: 1.5, margin: 0 }}>
                  Agents operate in a non-coercive advisory capacity. Suggestions are presented as clear options with pros and cons,
                  never as mandatory barriers or blocking warnings.
                </p>
              </div>

              <div style={{ background: 'rgba(7, 8, 7, 0.7)', padding: '20px', borderRadius: '6px', border: '1px solid rgba(79, 195, 247, 0.25)' }}>
                <span style={{ fontSize: '20px', display: 'block', marginBottom: '8px' }}>📑</span>
                <h4 style={{ margin: '0 0 8px', fontSize: '15px', color: '#4fc3f7', fontFamily: 'var(--display)' }}>
                  3. Evidence Separation
                </h4>
                <p style={{ fontSize: '13px', color: '#c9cbc5', lineHeight: 1.5, margin: 0 }}>
                  Code edits, schema updates, and UI components must maintain separation between ratified constitutional canon
                  and dynamic software features.
                </p>
              </div>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}
