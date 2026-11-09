'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Sigil } from '../primitives/Sigil';
import { PROPAGATION_LINEAGE, type LineageGeneration } from '../../domain/catalog';
import { sound } from '../../core/audio';

export function Comp07Propagation() {
  const [activeGenIdx, setActiveGenIdx] = useState(2); // start on MUTATION (Gen 09)

  const handleGenSelect = (idx: number) => {
    sound.playClick(750 + idx * 180, 0.03);
    setActiveGenIdx(idx);
  };

  const currentGen: LineageGeneration = PROPAGATION_LINEAGE[activeGenIdx];

  return (
    <section id="propagation" className="scene scene--propagation">
      {/* Title deck */}
      <div className="propagation__header">
        <MachineLabel accent dot prefix="07/10">
          PROPAGATION // SYSTEM CONTINUATION
        </MachineLabel>
        <h2 className="propagation__title">
          HEAV3NS<br />
          <em>SURVIVES</em><br />
          TRANSFORMATION.
        </h2>
        <div className="propagation__aphorisms">
          <p className="aphorism-main">
            SOMEBODY MISUNDERSTANDS IT.<br />
            SOMEBODY MUTATES THE MISUNDERSTANDING.<br />
            SOMEBODY IMPROVES THE MUTATION.
          </p>
          <span className="aphorism-axiom">
            THE SYSTEM DOES NOT DEMAND FIDELITY. IT DEMANDS PROPAGATION.
          </span>
          <div className="aphorism-founding-creed">
            <span className="aphorism-creed-label">FOUNDING PHILOSOPHY // MAJO, EXECUTIVE CHAIR:</span>
            <p>“Build things that don’t need you to survive. Create opportunities for people you will never meet. Leave the door open for discoveries you will never witness.”</p>
          </div>
        </div>
      </div>

      {/* Propagation Generational Flow Diagram */}
      <div className="propagation__lineage-stage">
        {/* Generational step buttons */}
        <div className="lineage-steps">
          {PROPAGATION_LINEAGE.map((gen, idx) => (
            <button
              key={gen.generation}
              className={`lineage-step-btn ${activeGenIdx === idx ? 'lineage-step-btn--active' : ''}`}
              onClick={() => handleGenSelect(idx)}
            >
              <span className="step-gen">{gen.generation}</span>
              <strong className="step-stage">{gen.stage}</strong>
              <small className="step-divergence">DIVERGENCE: {gen.divergence}%</small>
            </button>
          ))}
        </div>

        {/* Dynamic Branching Visualizer */}
        <div className="lineage-visualizer">
          {/* Background connection trunk */}
          <div className="trunk-line" aria-hidden="true" />

          {/* Morphing Artifact Representation */}
          <div
            className="morphing-artifact"
            style={{
              transform: `rotate(${currentGen.sigilRotation}deg) scale(${1 + currentGen.divergence * 0.003})`,
              filter: `hue-rotate(${currentGen.divergence * 2.5}deg)`,
            }}
          >
            <Sigil
              tone={activeGenIdx === 0 ? 'white' : activeGenIdx === 1 ? 'acid' : activeGenIdx === 2 ? 'pink' : 'cyan'}
              variant="complex"
            />
            {/* Divergence scatter markers */}
            {activeGenIdx >= 1 && <span className="divergence-sparkle sparkle--1">✦</span>}
            {activeGenIdx >= 2 && <span className="divergence-sparkle sparkle--2">✛</span>}
            {activeGenIdx >= 3 && <span className="divergence-sparkle sparkle--3">⊕</span>}
          </div>

          {/* Telemetry Dossier of active generation */}
          <div className="generation-dossier">
            <div className="dossier-headline">
              <span className="gen-tag">[{currentGen.generation}] // {currentGen.stage}</span>
              <h4>{currentGen.title}</h4>
            </div>
            <p className="gen-desc">{currentGen.description}</p>
            <div className="gen-operator-notes">
              <span className="notes-prefix">FIELD TELEMETRY:</span>
              <p>{currentGen.operatorNotes}</p>
            </div>
            <div className="divergence-meter">
              <div className="meter-label">
                <span>MUTATION DRIFT:</span>
                <b>{currentGen.divergence}% NON-FIDELITY</b>
              </div>
              <div className="meter-track">
                <div
                  className="meter-fill"
                  style={{
                    width: `${currentGen.divergence}%`,
                    background: activeGenIdx === 3 ? 'var(--pink)' : 'var(--acid)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer stamp */}
      <div className="propagation__footer">
        <ArchivalBadge serial="H3-PROPAGATION-01-82" classification="DIVERGENCE ENGINE" variant="barcode" />
        <span className="propagation__seal">
          [ORIGIN → REMIX → MUTATION → CULTURE]
        </span>
      </div>
    </section>
  );
}
