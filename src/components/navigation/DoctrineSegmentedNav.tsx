'use client';

/** [LAYER: UI] Unified Doctrine Navigation Segmented Control: Mirrors Stripe, Linear, Apple */

import React from 'react';
import Link from 'next/link';
import { sound } from '../../core/audio';
import { mandateAudio } from '../../core/mandate-audio';

export type DoctrineDocType =
  | 'manifesto'
  | 'amendments'
  | 'charter'
  | 'partnerships'
  | 'artist-policy'
  | 'majo'
  | 'research'
  | 'governance'
  | 'practitioners'
  | 'agentic-practitioners';

interface DoctrineSegmentedNavProps {
  activeDoc: DoctrineDocType;
  className?: string;
}

export function DoctrineSegmentedNav({ activeDoc, className = '' }: DoctrineSegmentedNavProps) {
  const isGovernance = activeDoc === 'governance';
  const isPractitioners = activeDoc === 'practitioners';
  const isAgentic = activeDoc === 'agentic-practitioners';
  const isManifesto = activeDoc === 'manifesto';
  const isAmendments = activeDoc === 'amendments';
  const isCharter = activeDoc === 'charter' || activeDoc === 'partnerships' || activeDoc === 'artist-policy';
  const isResearch = activeDoc === 'research';

  return (
    <nav
      className={`doctrine-segmented-nav ${className}`}
      role="tablist"
      aria-label="Institutional Doctrine Codices & Governance Directives"
    >
      <Link
        href="/governance"
        role="tab"
        aria-selected={isGovernance}
        className={`doctrine-segmented-tab ${isGovernance ? 'doctrine-segmented-tab--active' : ''}`}
        style={isGovernance ? { borderColor: 'rgba(212, 175, 55, 0.4)', background: 'rgba(212, 175, 55, 0.12)' } : undefined}
        onClick={() => {
          sound.playClick(1100, 0.02);
          mandateAudio.pause(true);
        }}
        title="Executive Commission 001: Foundational Governance Model & Four-Part Separation of Powers"
      >
        <span className="tab-pill-dot" style={{ background: '#d4af37', boxShadow: '0 0 6px rgba(212, 175, 55, 0.6)' }} />
        <span className="tab-doc-id" style={{ color: '#d4af37' }}>COMM-001</span>
        <span className="tab-doc-title">GOVERNANCE</span>
        <span className="tab-doc-count" style={{ color: '#f3e5ab' }}>RATIFIED</span>
      </Link>

      <Link
        href="/practitioners"
        role="tab"
        aria-selected={isPractitioners}
        className={`doctrine-segmented-tab ${isPractitioners ? 'doctrine-segmented-tab--active' : ''}`}
        style={isPractitioners ? { borderColor: 'rgba(212, 175, 55, 0.4)', background: 'rgba(212, 175, 55, 0.12)' } : undefined}
        onClick={() => {
          sound.playClick(1050, 0.02);
          mandateAudio.pause(true);
        }}
        title="Practitioner Sovereignty & Autonomy Covenant (Section 5)"
      >
        <span className="tab-pill-dot" style={{ background: '#d4af37' }} />
        <span className="tab-doc-id" style={{ color: '#d4af37' }}>SEC-005</span>
        <span className="tab-doc-title">PRACTITIONERS</span>
        <span className="tab-doc-count">COVENANT</span>
      </Link>

      <Link
        href="/practitioners/agents"
        role="tab"
        aria-selected={isAgentic}
        className={`doctrine-segmented-tab ${isAgentic ? 'doctrine-segmented-tab--active' : ''}`}
        style={isAgentic ? { borderColor: 'rgba(79, 195, 247, 0.4)', background: 'rgba(79, 195, 247, 0.12)' } : undefined}
        onClick={() => {
          sound.playClick(1050, 0.02);
          mandateAudio.pause(true);
        }}
        title="Agentic Practitioner Protocol: Autonomous AI Agent Rules & Alignment Matrix"
      >
        <span className="tab-pill-dot" style={{ background: '#4fc3f7', boxShadow: '0 0 6px rgba(79, 195, 247, 0.6)' }} />
        <span className="tab-doc-id" style={{ color: '#4fc3f7' }}>AI-SPEC</span>
        <span className="tab-doc-title" style={{ color: '#4fc3f7' }}>AGENTS</span>
        <span className="tab-doc-count">PROTOCOL</span>
      </Link>

      <Link
        href="/manifesto"
        role="tab"
        aria-selected={isManifesto}
        className={`doctrine-segmented-tab ${isManifesto ? 'doctrine-segmented-tab--active' : ''}`}
        onClick={() => {
          sound.playClick(900, 0.02);
          if (!isManifesto) mandateAudio.pause(true);
        }}
        title="HEAV3NS Manifesto: 11 Codices for Augmented Creative Intelligence"
      >
        <span className="tab-pill-dot" />
        <span className="tab-doc-id">DOC-001</span>
        <span className="tab-doc-title">MANIFESTO</span>
        <span className="tab-doc-count">11 CODICES</span>
      </Link>

      <Link
        href="/amendments"
        role="tab"
        aria-selected={isAmendments}
        className={`doctrine-segmented-tab ${isAmendments ? 'doctrine-segmented-tab--active' : ''}`}
        onClick={() => {
          sound.playClick(1050, 0.02);
          mandateAudio.pause(true);
        }}
        title="Institutional Amendments: Adopted governing principles (I, II & III)"
      >
        <span className="tab-pill-dot" />
        <span className="tab-doc-id">DOC-002</span>
        <span className="tab-doc-title">AMENDMENTS</span>
        <span className="tab-doc-count">I, II & III</span>
      </Link>

      <Link
        href="/charter"
        role="tab"
        aria-selected={isCharter}
        className={`doctrine-segmented-tab ${isCharter ? 'doctrine-segmented-tab--active' : ''}`}
        onClick={() => {
          sound.playClick(1150, 0.02);
          mandateAudio.pause(true);
        }}
        title="Charter of Public Participation: Partnerships & Artist Policy (10 Articles)"
      >
        <span className="tab-pill-dot" />
        <span className="tab-doc-id">DOC-003</span>
        <span className="tab-doc-title">CHARTER</span>
        <span className="tab-doc-count">POLICY</span>
      </Link>

      <Link
        href="/research"
        role="tab"
        aria-selected={isResearch}
        className={`doctrine-segmented-tab ${isResearch ? 'doctrine-segmented-tab--active' : ''}`}
        onClick={() => {
          sound.playClick(1180, 0.02);
          mandateAudio.pause(true);
        }}
        title="HEAV3NS Research: Working Paper 1.0 Intent-Driven Development"
      >
        <span className="tab-pill-dot" />
        <span className="tab-doc-id">WP-001</span>
        <span className="tab-doc-title">RESEARCH</span>
        <span className="tab-doc-count">PAPERS</span>
      </Link>

      <Link
        href="/majo"
        role="tab"
        aria-selected={activeDoc === 'majo'}
        className={`doctrine-segmented-tab ${activeDoc === 'majo' ? 'doctrine-segmented-tab--active' : ''}`}
        style={{ color: 'var(--acid)' }}
        onClick={() => {
          sound.playClick(1200, 0.02);
          mandateAudio.pause(true);
        }}
        title="MAJO v2.0: AI-Powered Synthetic Resident & Chief Archivist"
      >
        <span className="tab-pill-dot" style={{ background: 'var(--acid)', boxShadow: '0 0 6px var(--acid)' }} />
        <span className="tab-doc-id">AGENT</span>
        <span className="tab-doc-title">MAJO AI</span>
        <span className="tab-doc-count">SYNTHETIC</span>
      </Link>

      <Link
        href="/directory"
        role="tab"
        aria-selected={false}
        className="doctrine-segmented-tab"
        onClick={() => {
          sound.playClick(1100, 0.02);
          mandateAudio.pause(true);
        }}
        title="Site Directory: Complete 41-Node Layered Link Index & Sitemap"
      >
        <span className="tab-pill-dot" />
        <span className="tab-doc-id">INDEX</span>
        <span className="tab-doc-title">DIRECTORY</span>
        <span className="tab-doc-count">41 NODES</span>
      </Link>
    </nav>
  );
}
