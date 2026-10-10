'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { Reticle } from '../primitives/Reticle';
import { Sigil } from '../primitives/Sigil';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';
import type { GateState } from '../../core/experience-state';

interface Comp10MandateProps {
  gateState: GateState;
  onEnterThreshold: () => void;
}

export function Comp10Mandate({ gateState, onEnterThreshold }: Comp10MandateProps) {
  const [breachTriggered, setBreachTriggered] = useState(false);

  const handleEnter = () => {
    sound.playThresholdBreach();
    setBreachTriggered(true);
    setTimeout(() => {
      onEnterThreshold();
      setBreachTriggered(false);
    }, 450);
  };

  return (
    <section id="mandate" className={`scene scene--mandate ${breachTriggered ? 'scene--breaching' : ''}`}>
      {/* Background Reticle Aura */}
      <div className="mandate__background-reticle">
        <Reticle color="acid" size={540} />
      </div>

      <div className="mandate__container">
        {/* Step Marker */}
        <MachineLabel accent dot prefix="10/10">
          THE MANDATE // THE GATE
        </MachineLabel>

        {/* Monumental Declarative Commands */}
        <div className="mandate__imperatives">
          <span className="imperative-word">CREATE.</span>
          <span className="imperative-word imperative-word--accent">ITERATE.</span>
          <span className="imperative-word">PROPAGATE.</span>
        </div>

        {/* Central Core Principle */}
        <p className="mandate__central-rule">
          KEEP THE HAND ON THE MACHINE.
        </p>

        {/* Brand Mythological Convergence */}
        <div className="mandate__convergence">
          <div className="mandate__brand-mark">
            <span className="brand-char">H</span>
            <span className="brand-char">E</span>
            <span className="brand-char">A</span>
            <span className="brand-char brand-char--accent">V</span>
            <span className="brand-char brand-char--numeral">3</span>
            <span className="brand-char">N</span>
            <span className="brand-char">S</span>
          </div>

          <div className="mandate__trilogy">
            <div className="trilogy-item">
              <Sigil tone="acid" variant="small" />
              <span>JOYZONING LIVES.</span>
            </div>
            <div className="trilogy-item">
              <Sigil tone="pink" variant="small" />
              <span>OPEN SYSTEMS CONTINUE.</span>
            </div>
            <div className="trilogy-item">
              <Sigil tone="cyan" variant="small" />
              <span>ACI BEGINS.</span>
            </div>
          </div>
        </div>

        {/* The Final Threshold Interaction */}
        <div className="mandate__gate-action">
          <button
            className={`threshold-btn ${gateState === 'OPERATOR IMMERSED' ? 'threshold-btn--immersed' : ''}`}
            onClick={handleEnter}
            aria-label="Cross the threshold into HEAV3NS"
          >
            <span className="btn-prefix">THRESHOLD:</span>
            <span className="btn-main">
              {gateState === 'OPERATOR IMMERSED' ? 'RETURN TO FIELD' : 'ENTER'}
            </span>
            <span className="btn-arrow">───────→</span>
          </button>
          <span className="threshold-subtext">
            [CROSSING THE THRESHOLD // IMMERSION IN LIVING ARTIFACT]
          </span>
          <div style={{ marginTop: '20px' }}>
            <a
              href="#site-footer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                font: '700 11px var(--mono)',
                color: 'var(--acid)',
                background: 'rgba(203, 255, 24, 0.08)',
                border: '1px solid rgba(203, 255, 24, 0.4)',
                padding: '10px 20px',
                borderRadius: '2px',
                textDecoration: 'none',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                cursor: 'pointer',
              }}
              onClick={(e) => {
                e.preventDefault();
                sound.playClick(1200, 0.02);
                document.getElementById('site-footer')?.scrollIntoView({ behavior: 'smooth' });
                setTimeout(() => (document.querySelector('.site-footer__search-input') as HTMLInputElement)?.focus(), 450);
              }}
            >
              <span>EXPLORE COMPLETE 37-NODE DIRECTORY & SITEMAP</span>
              <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
      </div>

      {/* Footer Registration Bar */}
      <div className="mandate__footer">
        <ArchivalBadge serial="H3-GATE-FINAL" classification="SOVEREIGN SUBSTRATE" variant="barcode" />
        <div className="mandate__copyright">
          <span>EST. AGAIN / 2026</span>
          <span className="dot-sep">·</span>
          <span>HEAV3NS CREATIVE WORLD</span>
          <span className="dot-sep">·</span>
          <span>ALL ARTIFACTS MUTABLE</span>
        </div>
        <ArchivalBadge serial="REV-2026.09" classification="TERMINAL REACHED" variant="target" />
      </div>
    </section>
  );
}
