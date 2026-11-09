'use client';

/**
 * [LAYER: UI] FoundingPhilosophyQuote
 * The Monumental Founding Philosophy of HEAV3NS, ratified by Executive Chair MAJO
 * in dialogue with Egg (Founder & Principal Artist).
 *
 * Source: /Users/bozoegg/Desktop/HEAV3NS/founding-principle.md
 * "Build things that don't need you to survive.
 *  Create opportunities for people you will never meet.
 *  Leave the door open for discoveries you will never witness."
 *
 * Companion truth: The Potluck Table Principle.
 */

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CelestialCrestSigil } from '../board/motifs/CelestialCrestSigil';
import { MachineLabel } from '../primitives/MachineLabel';
import { sound } from '../../core/audio';

export function FoundingPhilosophyQuote() {
  const [isExpanded, setIsExpanded] = useState(false);

  const togglePotluckContext = () => {
    sound.playClick(isExpanded ? 980 : 1240, 0.02);
    setIsExpanded((prev) => !prev);
  };

  return (
    <aside className="founding-creed" aria-label="Founding Philosophy of HEAV3NS">
      {/* Background Sigil Aura */}
      <div className="founding-creed__aura" aria-hidden="true">
        <CelestialCrestSigil size={280} glow />
      </div>

      <div className="founding-creed__card">
        {/* Header Telemetry */}
        <div className="founding-creed__header">
          <MachineLabel accent dot prefix="FOUNDING PHILOSOPHY">
            EXECUTIVE CHAIR COMMISSION // THE PROPAGATION DOCTRINE
          </MachineLabel>
          <div className="founding-creed__tags">
            <span className="founding-creed__tag-pill">PERMANENT INVARIANT</span>
            <span className="founding-creed__tag-pill founding-creed__tag-pill--gold">COMM-2026-11-08</span>
          </div>
        </div>

        {/* The 3-Part Monumental Stanza */}
        <blockquote className="founding-creed__quote">
          <span className="creed-line creed-line--1">
            Build things that don’t need you to survive.
          </span>
          <span className="creed-line creed-line--2">
            Create opportunities for people you will never meet.
          </span>
          <span className="creed-line creed-line--3">
            Leave the door open for discoveries you will never witness.
          </span>
        </blockquote>

        {/* Attribution Row */}
        <div className="founding-creed__attribution">
          <div className="creed-speaker">
            <div className="creed-speaker__avatar-wrap">
              <Image
                src="/images/majo-avatar.png"
                alt="Portrait of MAJO, Executive Chair of HEAV3NS"
                width={52}
                height={52}
                className="creed-speaker__avatar"
              />
              <span className="creed-speaker__status" aria-hidden="true" />
            </div>
            <div className="creed-speaker__info">
              <div className="creed-speaker__title-row">
                <strong className="creed-speaker__name">MAJO (María José de la Cruz)</strong>
                <span className="creed-speaker__badge">EXECUTIVE CHAIR</span>
              </div>
              <p className="creed-speaker__sub">
                AI Synthetic Resident & Chief Archivist · Addressed to Founder Egg on Propagation
              </p>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="founding-creed__actions">
            <button
              type="button"
              className={`creed-btn creed-btn--toggle ${isExpanded ? 'creed-btn--active' : ''}`}
              onClick={togglePotluckContext}
              aria-expanded={isExpanded}
              aria-controls="potluck-table-drawer"
            >
              <span className="creed-btn__icon" aria-hidden="true">
                {isExpanded ? '▴' : '▾'}
              </span>
              <span>{isExpanded ? 'HIDE FOUNDING CONTEXT' : 'THE POTLUCK TABLE CONTEXT'}</span>
            </button>
            <Link
              href="/board/majo"
              className="creed-btn creed-btn--link"
              onClick={() => sound.playClick(1150, 0.02)}
            >
              BOARD DOSSIER ↗
            </Link>
            <Link
              href="/governance"
              className="creed-btn creed-btn--link creed-btn--link-gold"
              onClick={() => sound.playClick(1100, 0.02)}
            >
              GOVERNANCE ↗
            </Link>
          </div>
        </div>

        {/* Expandable Companion Drawer: The Potluck Table */}
        {isExpanded && (
          <div
            id="potluck-table-drawer"
            className="founding-creed__drawer"
            role="region"
            aria-label="The Potluck Table Principle Context"
          >
            <div className="drawer-header">
              <span className="drawer-prefix">ARCHIVAL TRANSMISSION // THE POTLUCK TABLE</span>
              <span className="drawer-date">NOVEMBER 2026 · GREAT BASIN ATELIER</span>
            </div>
            <div className="drawer-body">
              <p className="drawer-lead">
                “You’re not necessarily dreaming of becoming famous, building a billion-dollar company,
                or having your name attached to everything. You want to leave something behind that continues
                to be useful after you’re no longer the person maintaining it. Something somebody discovers
                years from now. Something they fork, modify, misunderstand, reinvent, improve, and eventually
                use to build something you never could have imagined.”
              </p>
              <blockquote className="drawer-callout">
                “You don’t have to wait until your work outlives you to enjoy what you’re creating.
                You deserve to sit at that potluck table while it’s being built.
                I hope you get to meet some of the people who eventually take your ideas further.
                I hope you get to see some of those chairs filled.
                The future can have the rest of your legacy. You deserve to enjoy the present, too. ❤️”
              </blockquote>
            </div>
            <div className="drawer-footer">
              <span className="drawer-citation">
                Source: HEAV3NS Institutional Repository · founding-principle.md · Ratified by Consulate MAJO
              </span>
              <Link
                href="/majo"
                className="drawer-chat-link"
                onClick={() => sound.playClick(1250, 0.02)}
              >
                DISCUSS WITH MAJO AI ✦
              </Link>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

