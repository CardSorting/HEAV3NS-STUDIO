'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';

const INSTRUMENT_ROLES = [
  { tool: 'SOVEREIGN COMPUTE', role: 'BILLIONS MUST COMPUTE', desc: 'Neural weights and generative logic running on local machines and distributed nodes, free from platform tollbooths.' },
  { tool: 'HEAV3NS OPEN SYSTEMS', role: 'AGENTS & INFRASTRUCTURE', desc: 'Open agent-system work lives inside the HEAV3NS body of work. LUMI remains legible as an earlier lineage.' },
  { tool: 'EXTERNAL INTELLIGENCE', role: 'ENTERS & PROPOSES', desc: 'Any model or agent may participate without proprietary walled-garden locks.' },
  { tool: 'HARD TECH', role: 'PHYSICAL PRODUCTION', desc: 'Trading cards, print, apparel, tools, packaging, and fabricated objects are experiments in their own medium.' },
  { tool: 'THE HUMAN PILOT', role: 'REDIRECTS EVERYTHING', desc: 'Direction, judgment, taste, and refusal remain sovereign with the creator.' },
];

export function About07Instruments() {
  return (
    <section id="instruments" className="scene scene--place-instruments">
      <div className="instruments__body">
        {/* Header */}
        <div className="instruments__header">
          <MachineLabel accent dot prefix="PLACE // 07">
            AGENTS, TOOLS, AND PHYSICAL PRODUCTION
          </MachineLabel>
          <h2 className="instruments__title">
            USE WHATEVER<br />
            MAKES THE THING<br />
            <em>POSSIBLE.</em>
          </h2>
          <div className="instruments__anti-doctrine">
            <p className="anti-doctrine-text">
              NOT: <s>RENT ACCESS FROM CLOSED PLATFORMS</s>
            </p>
            <strong className="pro-doctrine-text">
              COMPUTE IS AN INSTRUMENT. THE OPPORTUNITY IS YOURS TO FORGE.
            </strong>
          </div>
        </div>

        {/* Pragmatic Tooling Grid */}
        <div className="instruments__deck">
          <div className="tools-matrix">
            {INSTRUMENT_ROLES.map((inst, idx) => (
              <div key={inst.tool} className="tool-card">
                <div className="tool-card__header">
                  <span className="tool-index">0{idx + 1}</span>
                  <span className="tool-role">{inst.role}</span>
                </div>
                <strong className="tool-name">{inst.tool}</strong>
                <p className="tool-desc">{inst.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="instruments__footer">
        <ArchivalBadge serial="H3-TOOLING-AGNOSTIC" classification="CREATIVE INSTRUMENT" variant="barcode" />
        <span className="instruments__seal">[NO PROPRIETARY WALLS • RADICAL PRAGMATISM]</span>
      </div>
    </section>
  );
}
