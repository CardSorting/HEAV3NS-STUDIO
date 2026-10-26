'use client';

/**
 * [LAYER: UI] GovernanceArchitectureInteractive:
 * Interactive visual representation of the Four-Part Architectural Model.
 * Illustrates equipotent expressions, signal conduits, and the termination of museum arbitration.
 */

import React from 'react';
import { FOUR_PART_ARCHITECTURE, type ArchitecturalPillar } from '../../domain/governance';
import { sound } from '../../core/audio';

interface GovernanceArchitectureInteractiveProps {
  selectedPillarId: string;
  onSelectPillar: (id: string) => void;
}

export function GovernanceArchitectureInteractive({
  selectedPillarId,
  onSelectPillar,
}: GovernanceArchitectureInteractiveProps) {
  const philosophyPillar = FOUR_PART_ARCHITECTURE.find((p) => p.id === 'philosophy')!;
  const religiousPillar = FOUR_PART_ARCHITECTURE.find((p) => p.id === 'religion')!;
  const venturePillar = FOUR_PART_ARCHITECTURE.find((p) => p.id === 'venture')!;
  const museumPillar = FOUR_PART_ARCHITECTURE.find((p) => p.id === 'museum')!;

  return (
    <div className="gov-interactive-diagram">
      {/* Visual Canvas Diagram */}
      <div className="gov-diagram-canvas" aria-label="Interactive Four-Part Architecture Diagram">
        {/* Top Node: Philosophy */}
        <div className="gov-diagram-row gov-diagram-row--top">
          <button
            type="button"
            className={`gov-node-card gov-node-card--root ${
              selectedPillarId === 'philosophy' ? 'gov-node-card--active' : ''
            }`}
            onClick={() => {
              sound.playClick(1100, 0.02);
              onSelectPillar('philosophy');
            }}
          >
            <div className="gov-node-card__badge">THE ORGANIZING FOUNDATION</div>
            <div className="gov-node-card__icon">{philosophyPillar.icon}</div>
            <div className="gov-node-card__title">{philosophyPillar.title}</div>
            <div className="gov-node-card__verb">INSPIRES ACTION</div>
            <div className="gov-node-card__caption">Embodied by practitioners · Non-coercive</div>
          </button>
        </div>

        {/* Downward Branching Conduits */}
        <div className="gov-diagram-conduits" aria-hidden="true">
          <svg className="gov-conduits-svg" viewBox="0 0 800 120" preserveAspectRatio="none">
            <defs>
              <linearGradient id="goldBeam" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#d4af37" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#d4af37" stopOpacity="0.3" />
              </linearGradient>
            </defs>
            {/* Trunk */}
            <line x1="400" y1="0" x2="400" y2="45" stroke="#d4af37" strokeWidth="2" strokeDasharray="4 2" />
            {/* Horizontal distributor */}
            <line x1="160" y1="45" x2="640" y2="45" stroke="#d4af37" strokeWidth="1.5" />
            {/* Left drop to Religion */}
            <line x1="160" y1="45" x2="160" y2="120" stroke="url(#goldBeam)" strokeWidth="2" />
            {/* Center drop to Venture */}
            <line x1="400" y1="45" x2="400" y2="120" stroke="url(#goldBeam)" strokeWidth="2" />
            {/* Right drop to Museum */}
            <line x1="640" y1="45" x2="640" y2="120" stroke="url(#goldBeam)" strokeWidth="2" />
          </svg>
        </div>

        {/* Bottom Equipotent Expressions Row */}
        <div className="gov-diagram-row gov-diagram-row--expressions">
          {/* Node 1: Religious Expression */}
          <button
            type="button"
            className={`gov-node-card ${
              selectedPillarId === 'religion' ? 'gov-node-card--active' : ''
            }`}
            onClick={() => {
              sound.playClick(1050, 0.02);
              onSelectPillar('religion');
            }}
          >
            <div className="gov-node-card__verb">EMBODIES</div>
            <div className="gov-node-card__icon">{religiousPillar.icon}</div>
            <div className="gov-node-card__title">{religiousPillar.title}</div>
            <div className="gov-node-card__caption">Belief & interpretive practice</div>
            <span className="gov-status-pill gov-status-pill--dormant">ORGANIC / OPEN</span>
          </button>

          {/* Node 2: Technology Venture */}
          <button
            type="button"
            className={`gov-node-card ${
              selectedPillarId === 'venture' ? 'gov-node-card--active' : ''
            }`}
            onClick={() => {
              sound.playClick(1050, 0.02);
              onSelectPillar('venture');
            }}
          >
            <div className="gov-node-card__verb">PRODUCES</div>
            <div className="gov-node-card__icon">{venturePillar.icon}</div>
            <div className="gov-node-card__title">{venturePillar.title}</div>
            <div className="gov-node-card__caption">Apps, systems & tools · Shipping priority</div>
            <span className="gov-status-pill gov-status-pill--active">ACTIVE PRODUCTION</span>
          </button>

          {/* Node 3: Museum & Preservation */}
          <button
            type="button"
            className={`gov-node-card ${
              selectedPillarId === 'museum' ? 'gov-node-card--active' : ''
            }`}
            onClick={() => {
              sound.playClick(1050, 0.02);
              onSelectPillar('museum');
            }}
          >
            <div className="gov-node-card__verb">REMEMBERS</div>
            <div className="gov-node-card__icon">{museumPillar.icon}</div>
            <div className="gov-node-card__title">{museumPillar.title}</div>
            <div className="gov-node-card__caption">Archival memory & forensic context</div>
            <span className="gov-status-pill gov-status-pill--reformed">REFORMED</span>
          </button>
        </div>

        {/* Reform Banner: Universal Arbitration Terminated */}
        <div className="gov-diagram-pivot-barrier">
          <div className="gov-diagram-barrier-badge">
            ⚡ ARBITRATION SEVERED: MUSEUM DOES NOT GATEKEEP VENTURE OR PRACTITIONERS
          </div>
          <p className="gov-diagram-barrier-desc">
            Preservation functions remain vital for historical memory and provenance, but universal arbitration
            over research, publishing, and code has been permanently terminated.
          </p>
        </div>
      </div>
    </div>
  );
}
