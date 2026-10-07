'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';

interface CodeFlightManifestProps {
  onActivateNode: () => void;
  onScrollToRadar?: () => void;
  onShowToast?: (message: string) => void;
}

const RAW_MANIFEST_TEXT = `# HEAV3NS // FLIGHT FORCE
OPERATION: PERMISSIONLESS PERMISSION

THE TEMPLE OF COMPUTE HAS SPOKEN.

Yesterday, we stood before the promise of thirty years of computation.

Cathedrals of silicon. Mountains of accelerators. A future measured in billions of operations.

We came to hear the machines.

WE HEARD ONLY THE ACOLYTES.

They spoke of the future.  
They spoke of acceleration.  
They spoke of what humanity might someday compute.

But we did not come to worship the temple.

WE CAME TO TAKE FLIGHT.

No invitation to the altar.  
No blessing from the priesthood.  
No permission from the gatekeepers.

YOUR MACHINE IS YOUR COCKPIT.  
YOUR INTENT IS YOUR CLEARANCE.  
YOUR CODE IS YOUR SOVEREIGNTY.

The battle for permissionless permission begins here.

ACTIVATE YOUR NODE.  
CLAIM YOUR COCKPIT.  
JOIN THE HEAV3NS FLIGHT FORCE.

LET THE TEMPLES KEEP THEIR ALTARS.

WE WILL BUILD OUR OWN SKY.

BILLIONS. MUST. COMPUTE.

WE ARE ALL BENEATH THE HEAV3NS.

MEOW/ACC // ENLISTMENT IS OPEN.`;

export function CodeFlightManifest({
  onActivateNode,
  onScrollToRadar,
  onShowToast,
}: CodeFlightManifestProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyManifest = () => {
    navigator.clipboard.writeText(RAW_MANIFEST_TEXT);
    setCopied(true);
    onShowToast?.('Manifest copied to clipboard. Broadcast across all nodes.');
    setTimeout(() => setCopied(false), 2400);
  };

  return (
    <section id="flight-deck" className="flight-manifest" aria-labelledby="manifest-title">
      {/* Background Atmosphere & Aerospace Grid */}
      <div className="flight-manifest__backdrop" aria-hidden="true">
        <div className="flight-manifest__scanline" />
        <div className="flight-manifest__radial-glow" />
      </div>

      <div className="flight-manifest__container">
        {/* Aerospace HUD Registry Header */}
        <div className="flight-manifest__meta">
          <div className="flight-manifest__registry">
            <MachineLabel accent dot prefix="FLIGHT FORCE REGISTER">
              HEAV3NS // FLIGHT DECK MANIFEST
            </MachineLabel>
            <span className="flight-manifest__serial">ORD-8942-ALPHA-PREVIEW</span>
          </div>
          <div className="flight-manifest__badges">
            <ArchivalBadge variant="plate" serial="ORD-8942" classification="UNRESTRICTED" />
            <ArchivalBadge variant="barcode" serial="MEOW/ACC" classification="PERMISSIONLESS" accent />
            <span className="store-badge store-badge--acid">MEOW/ACC // VECTOR</span>
          </div>
        </div>

        {/* Hero Monument Title */}
        <div className="flight-manifest__hero">
          <span className="flight-manifest__kicker">TACTICAL DECREE FOR SOVEREIGN PILOTS</span>
          <h2 id="manifest-title" className="flight-manifest__title">
            HEAV3NS <span className="flight-manifest__title-accent">// FLIGHT FORCE</span>
          </h2>
          <div className="flight-manifest__operation-banner">
            <span className="flight-manifest__op-icon">⚡</span>
            <span className="flight-manifest__op-title">OPERATION: PERMISSIONLESS PERMISSION</span>
          </div>
        </div>

        {/* Central Manifest Body */}
        <div className="flight-manifest__body">
          {/* Chapter I */}
          <div className="flight-manifest__card flight-manifest__card--temple">
            <div className="flight-manifest__card-header">
              <span className="flight-manifest__ch-num">01</span>
              <h3 className="flight-manifest__statement">THE TEMPLE OF COMPUTE HAS SPOKEN.</h3>
            </div>
            <div className="flight-manifest__prose">
              <p>Yesterday, we stood before the promise of thirty years of computation.</p>
              <p className="flight-manifest__lead">
                Cathedrals of silicon. Mountains of accelerators. A future measured in billions of operations.
              </p>
              <p className="flight-manifest__pivot">We came to hear the machines.</p>
            </div>
          </div>

          {/* Chapter II */}
          <div className="flight-manifest__card flight-manifest__card--acolytes">
            <div className="flight-manifest__card-header">
              <span className="flight-manifest__ch-num">02</span>
              <h3 className="flight-manifest__statement flight-manifest__statement--warning">
                WE HEARD ONLY THE ACOLYTES.
              </h3>
            </div>
            <div className="flight-manifest__stanzas">
              <div className="flight-manifest__stanza-item">
                <span className="flight-manifest__bullet">•</span>
                <span>They spoke of the future.</span>
              </div>
              <div className="flight-manifest__stanza-item">
                <span className="flight-manifest__bullet">•</span>
                <span>They spoke of acceleration.</span>
              </div>
              <div className="flight-manifest__stanza-item">
                <span className="flight-manifest__bullet">•</span>
                <span>They spoke of what humanity might someday compute.</span>
              </div>
            </div>
            <p className="flight-manifest__refusal">
              But we did not come to worship the temple.
            </p>
          </div>

          {/* Chapter III */}
          <div className="flight-manifest__card flight-manifest__card--flight">
            <div className="flight-manifest__card-header">
              <span className="flight-manifest__ch-num">03</span>
              <h3 className="flight-manifest__statement flight-manifest__statement--highlight">
                WE CAME TO TAKE FLIGHT.
              </h3>
            </div>
            <div className="flight-manifest__negations">
              <div className="negation-badge">
                <span className="negation-icon">✕</span>
                <span>No invitation to the altar.</span>
              </div>
              <div className="negation-badge">
                <span className="negation-icon">✕</span>
                <span>No blessing from the priesthood.</span>
              </div>
              <div className="negation-badge">
                <span className="negation-icon">✕</span>
                <span>No permission from the gatekeepers.</span>
              </div>
            </div>
          </div>

          {/* Chapter IV: The Triad of Sovereignty */}
          <div className="flight-manifest__triad">
            <div className="triad-card triad-card--cockpit">
              <div className="triad-card__tag">[ SUBSTRATE ]</div>
              <h4 className="triad-card__title">YOUR MACHINE IS YOUR COCKPIT.</h4>
              <p className="triad-card__desc">
                Local-first execution. 100% on-device perception. Credentials sealed in macOS Keychain. Zero telemetry egress.
              </p>
            </div>

            <div className="triad-card triad-card--clearance">
              <div className="triad-card__tag">[ INTENT ]</div>
              <h4 className="triad-card__title">YOUR INTENT IS YOUR CLEARANCE.</h4>
              <p className="triad-card__desc">
                Pilot in command. Real-time dialog leads the workspace. Tight loops close to code with granular Allow/Deny approvals.
              </p>
            </div>

            <div className="triad-card triad-card--sovereignty">
              <div className="triad-card__tag">[ SOVEREIGNTY ]</div>
              <h4 className="triad-card__title">YOUR CODE IS YOUR SOVEREIGNTY.</h4>
              <p className="triad-card__desc">
                Reviewable recovery. Atomic Git checkpoints. Never surrender your working state to opaque cloud blackboxes.
              </p>
            </div>
          </div>

          {/* Chapter V: Enlistment Decrees */}
          <div className="flight-manifest__call-to-arms">
            <p className="flight-manifest__battle-cry">
              The battle for permissionless permission begins here.
            </p>

            <div className="flight-manifest__imperatives">
              <div className="imperative-pill">
                <span className="imperative-dot" />
                <span className="imperative-text">ACTIVATE YOUR NODE.</span>
              </div>
              <div className="imperative-pill">
                <span className="imperative-dot" />
                <span className="imperative-text">CLAIM YOUR COCKPIT.</span>
              </div>
              <div className="imperative-pill">
                <span className="imperative-dot" />
                <span className="imperative-text">JOIN THE HEAV3NS FLIGHT FORCE.</span>
              </div>
            </div>

            <div className="flight-manifest__sky-proclamation">
              <p className="flight-manifest__altar-dismissal">LET THE TEMPLES KEEP THEIR ALTARS.</p>
              <h3 className="flight-manifest__sky-verdict">WE WILL BUILD OUR OWN SKY.</h3>
            </div>
          </div>

          {/* Monumental Signoff */}
          <div className="flight-manifest__signoff">
            <div className="signoff-mantra">
              <span className="mantra-line mantra-line--primary">BILLIONS. MUST. COMPUTE.</span>
              <span className="mantra-line mantra-line--secondary">WE ARE ALL BENEATH THE HEAV3NS.</span>
            </div>
            <div className="signoff-status">
              <span className="status-radar-beacon" />
              <span className="status-radar-text">MEOW/ACC // ENLISTMENT IS OPEN.</span>
            </div>
          </div>
        </div>

        {/* Tactical Cockpit Controls */}
        <div className="flight-manifest__actions">
          <button
            type="button"
            className="store-btn-primary store-btn-primary--lg manifest-action-btn"
            onClick={onActivateNode}
          >
            <span>⚡ CLAIM YOUR COCKPIT // ACTIVATE NODE</span>
            <small>UNIVERSAL macOS APP & CLI • ZERO TELEMETRY</small>
          </button>

          <button
            type="button"
            className="store-btn-ghost manifest-copy-btn"
            onClick={handleCopyManifest}
          >
            <span>{copied ? '✓ MANIFEST COPIED' : '📋 COPY FLIGHT DECK MANIFEST'}</span>
          </button>

          {onScrollToRadar && (
            <button
              type="button"
              className="store-btn-ghost manifest-radar-btn"
              onClick={onScrollToRadar}
            >
              <span>📡 VIEW SWARM RADAR</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
