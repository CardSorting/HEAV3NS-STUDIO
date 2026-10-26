'use client';

/**
 * [LAYER: UI] Board of Directors Header Masthead HUD.
 * Post-anime institutional regalia with gold accents, live status telemetry,
 * and seamless audio micro-interactions.
 */

import React from 'react';
import Link from 'next/link';
import { sound } from '../../core/audio';

interface BoardHeaderMastheadProps {
  currentRouteTag?: string;
  subrouteTag?: string;
}

export function BoardHeaderMasthead({
  currentRouteTag = 'BOARD OF DIRECTORS',
  subrouteTag,
}: BoardHeaderMastheadProps) {
  return (
    <header className="board-masthead" role="banner">
      {/* Brand & Route Tag */}
      <div className="board-masthead__brand">
        <Link
          href="/"
          className="board-masthead__wordmark"
          aria-label="Return to HEAV3NS main surface"
          onClick={() => sound.playClick(900, 0.02)}
        >
          HEAV<span>3</span>NS
        </Link>
        <span className="board-masthead__slash" aria-hidden="true">∕</span>
        <Link
          href="/board"
          className="board-masthead__route-tag"
          onClick={() => sound.playClick(1000, 0.02)}
        >
          {currentRouteTag}
        </Link>
        {subrouteTag && (
          <>
            <span className="board-masthead__slash" aria-hidden="true">∕</span>
            <span className="board-masthead__route-tag" style={{ color: 'var(--bone)' }}>
              {subrouteTag}
            </span>
          </>
        )}
      </div>

      {/* Status Telemetry */}
      <div className="board-masthead__status" aria-live="polite">
        <span className="board-masthead__dot" aria-hidden="true" />
        <span>2 VERIFIED MEMBERS // SLC, UTAH // 432.00 MHz</span>
      </div>

      {/* Actions */}
      <nav className="board-masthead__actions" aria-label="Board Navigation Links">
        <Link
          href="/governance"
          className="board-nav-link"
          style={{
            color: '#d4af37',
            fontWeight: 700,
            background: 'rgba(212, 175, 55, 0.1)',
            border: '1px solid rgba(212, 175, 55, 0.35)',
            boxShadow: '0 0 10px rgba(212, 175, 55, 0.1)',
          }}
          onClick={() => sound.playClick(1050, 0.02)}
          title="Executive Commission 001: Foundational Organizational Model"
        >
          👑 GOVERNANCE
        </Link>
        <Link
          href="/practitioners"
          className="board-nav-link"
          onClick={() => sound.playClick(1000, 0.02)}
          title="Section 5: Practitioner Sovereignty & Autonomy Covenant"
        >
          PRACTITIONERS
        </Link>
        <Link
          href="/practitioners/agents"
          className="board-nav-link"
          style={{ color: '#4fc3f7' }}
          onClick={() => sound.playClick(1000, 0.02)}
          title="Autonomous AI Agent Covenants & 5 Invariant Rules"
        >
          AGENTS (AI)
        </Link>
        <Link
          href="/manifesto"
          className="board-nav-link"
          onClick={() => sound.playClick(1000, 0.02)}
        >
          MANIFESTO
        </Link>
        <Link
          href="/research"
          className="board-nav-link"
          onClick={() => sound.playClick(1000, 0.02)}
        >
          PAPERS
        </Link>
        <Link
          href="/about"
          className="board-nav-link"
          onClick={() => sound.playClick(1000, 0.02)}
        >
          ABOUT
        </Link>
        <Link
          href="/majo"
          className="board-nav-btn--primary"
          onClick={() => sound.playClick(1150, 0.02)}
          title="Open interactive AI DevRel Cockpit"
        >
          <span>✦ CHAT WITH MAJO</span>
        </Link>
      </nav>
    </header>
  );
}
