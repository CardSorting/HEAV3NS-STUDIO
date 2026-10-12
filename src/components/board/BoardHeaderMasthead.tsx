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
        <span>1 RATIFIED MEMBER // SLC, UTAH // 432.00 MHz</span>
      </div>

      {/* Actions */}
      <nav className="board-masthead__actions" aria-label="Board Navigation Links">
        <Link
          href="/about"
          className="board-nav-link"
          onClick={() => sound.playClick(1000, 0.02)}
        >
          ABOUT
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
