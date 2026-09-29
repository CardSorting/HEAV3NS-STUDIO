'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

export function About08ACIFromHere() {
  const [aciMode, setAciMode] = React.useState<'relic' | 'diagram'>('relic');

  return (
    <section id="aci-from-here" className="scene scene--place-aci">
      <div className="aci__body">
        {/* Title */}
        <div className="aci-from-here__header">
          <MachineLabel accent dot prefix="PLACE // 08">
            ACI // INTELLECTUAL PROPOSITION
          </MachineLabel>
          <h2 className="aci-from-here__title">
            NOT ARTIFICIAL<br />
            CREATIVITY.<br />
            <em className="text-acid">AUGMENTED<br />CREATIVE<br />INTELLIGENCE.</em>
          </h2>
          <p className="aci-from-here__command">
            KEEP THE HUMAN IN COMMAND.
          </p>
        </div>

        {/* The Core Synthesis Equation */}
        <div className="aci-from-here__equation-monolith">
          <div className="equation-terms">
            <div className="term-box">
              <span className="term-label">TERM 01</span>
              <strong className="term-title">HUMAN</strong>
              <small>TASTE • DIRECTION • JUDGMENT</small>
            </div>

            <div className="equation-symbol">×</div>

            <div className="term-box">
              <span className="term-label">TERM 02</span>
              <strong className="term-title">AGENT + TOOLS</strong>
              <small>ACTION • CAPABILITY • RECURSION</small>
            </div>

            <div className="equation-symbol">×</div>

            <div className="term-box">
              <span className="term-label">TERM 03</span>
              <strong className="term-title">CONTEXT + ARTIFACTS</strong>
              <small>MEMORY • ENVIRONMENT • OUTPUT</small>
            </div>
          </div>

          <div className="equation-equals">
            <span>═══════════════════════════════════════════════</span>
          </div>

          <div className="equation-result">
            <div className="result-visual-frame">
              <div className="aci-view-tabs" role="tablist">
                <button
                  role="tab"
                  aria-selected={aciMode === 'relic'}
                  className={`aci-tab-btn ${aciMode === 'relic' ? 'aci-tab-btn--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1020, 0.02);
                    setAciMode('relic');
                  }}
                >
                  SPECIMEN: RELIC SIGIL
                </button>
                <button
                  role="tab"
                  aria-selected={aciMode === 'diagram'}
                  className={`aci-tab-btn ${aciMode === 'diagram' ? 'aci-tab-btn--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1140, 0.02);
                    setAciMode('diagram');
                  }}
                >
                  SCHEMATIC: ACI TRIAD
                </button>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={aciMode === 'relic' ? '/images/heav3ns_relic_sigil.jpg' : '/images/aci_symbiosis_diagram.svg'}
                alt={aciMode === 'relic' ? 'Coupled Intelligence Relic Specimen' : 'ACI Architecture Symbiosis Diagram'}
                className="result-relic-img"
              />
              <div className="result-visual-caption">
                <span>{aciMode === 'relic' ? 'ACI SPECIMEN // RECOVERED' : 'ACI COGNITIVE ARCHITECTURE // SCHEMATIC'}</span>
                <code>{aciMode === 'relic' ? 'DIVINE × COMPUTATIONAL' : 'HUMAN × AGENT × TOOLS × CONTEXT × ARTIFACTS'}</code>
              </div>
            </div>
            <div className="result-text">
              <strong>NEW CAPABILITY</strong>
              <p>
                ACI IS THE COUPLED CAPABILITY OF A HUMAN, AN AGENT, TOOLS, CONTEXT, AND ARTIFACTS.
                THE QUESTION IS WHAT BECOMES POSSIBLE FOR THE PERSON WORKING WITH THEM.
              </p>
              <div className="result-sigil-row">
                <span className="result-sigil-dot" />
                <span>COUPLED SYMBIOSIS // HIGH DESERT</span>
              </div>
            </div>
          </div>

          <ArchivalBadge serial="SPEC-ACI-ORIGIN" classification="VERIFIED CAPABILITY" variant="barcode" />
        </div>
      </div>

      {/* Footer */}
      <div className="aci-from-here__footer">
        <ArchivalBadge serial="H3-ACI-SYNAPSE" classification="COUPLED SOVEREIGNTY" variant="target" />
        <span className="aci-from-here__rule">[THE UNIT IS WHAT YOU BECOME TOGETHER]</span>
      </div>
    </section>
  );
}
