'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

const MATERIALS = [
  'A WEBPAGE IS MATERIAL.',
  'SOFTWARE IS MATERIAL.',
  'AN IMAGE IS MATERIAL.',
  'A MACHINE IS MATERIAL.',
  'A CARD IS MATERIAL.',
  'A NEIGHBORHOOD IS MATERIAL.',
  'AN INTERFACE IS MATERIAL.',
  'A MODEL IS MATERIAL.',
  'A WORKFLOW IS MATERIAL.',
  'A MISTAKE IS MATERIAL.',
];

const IMPERATIVES = [
  { action: 'DO NOT MERELY CONSUME ENVIRONMENTS.', command: 'ALTER THEM.', tone: 'acid' },
  { action: 'DO NOT MERELY USE TOOLS.', command: 'MISUSE THEM PRODUCTIVELY.', tone: 'pink' },
  { action: 'DO NOT MERELY GENERATE.', command: 'INTERVENE.', tone: 'cyan' },
  { action: 'DO NOT WAIT FOR SOMEBODY TO MAKE THE CORRECT INTERFACE.', command: 'MAKE THE DAMN INTERFACE.', tone: 'acid' },
];

export function ManifestoChapter04Joyzoning() {
  const [clickedMaterial, setClickedMaterial] = React.useState<number | null>(null);

  const handleMaterialClick = (idx: number) => {
    sound.playClick(1200 + idx * 40, 0.02);
    setClickedMaterial(idx);
  };

  return (
    <section id="chapter-04-joyzoning" className="manifesto-section manifesto-section--joyzoning">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 04">
            CULTURAL ETHOS // SPATIAL INTERVENTION
          </MachineLabel>
          <span className="section-number">04</span>
        </div>

        <h2 className="manifesto-heading manifesto-heading--monumental">
          JOY<span className="text-acid">ZONING.</span>
        </h2>

        {/* The Core Provocation */}
        <div className="joy-premise">
          <span className="premise-lead">THE WORLD ARRIVED UNFINISHED.</span>
          <strong className="premise-response text-acid">GOOD.</strong>
        </div>

        {/* The Materiality Catalog */}
        <div className="materials-catalog">
          <span className="catalog-label">TACTILE REALITY OF THE SUBSTRATE:</span>
          <div className="materials-grid">
            {MATERIALS.map((mat, idx) => (
              <button
                key={mat}
                className={`material-item ${clickedMaterial === idx ? 'material-item--active' : ''}`}
                onClick={() => handleMaterialClick(idx)}
              >
                <span className="mat-dot" />
                <span className="mat-text">{mat}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Everything is malleable */}
        <div className="malleability-trio">
          <span className="trio-item">EVERYTHING CAN BE TOUCHED.</span>
          <span className="trio-sep">·</span>
          <span className="trio-item">EVERYTHING CAN BE REARRANGED.</span>
          <span className="trio-sep">·</span>
          <span className="trio-item text-pink">EVERYTHING CAN BECOME STRANGER.</span>
        </div>

        {/* The Primary Commandment */}
        <div className="world-yours-monument">
          <h3 className="world-yours-title">MAKE THE WORLD MORE YOURS.</h3>
        </div>

        {/* Imperatives Deck */}
        <div className="imperatives-deck">
          {IMPERATIVES.map((imp) => (
            <div key={imp.action} className="imperative-card">
              <span className="imp-premise">{imp.action}</span>
              <strong className={`imp-command imp-command--${imp.tone}`}>
                {imp.command}
              </strong>
            </div>
          ))}
        </div>

        {/* Embedded Field Specimen */}
        <div className="manifesto-photo-specimen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/joyzone_street_artifact.svg"
            alt="Joyzone Physical Field Artifact — Vandalize The Grid"
            className="manifesto-img"
          />
          <div className="manifesto-photo-tag">
            <span>FIELD ARTIFACT // SUBSTATION 04 SLC</span>
            <code>MISUSE THEM PRODUCTIVELY • ADHESIVE RESISTANCE: 7 YEARS</code>
          </div>
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="JOYZONE-TACTICAL" classification="VANDALIZE THE GRID" variant="stamp" />
          <span className="section-seal">[NO PERMISSION GRANTED • NONE NEEDED]</span>
        </div>
      </div>
    </section>
  );
}
