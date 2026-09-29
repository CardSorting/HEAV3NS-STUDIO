'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Sigil } from '../primitives/Sigil';
import { sound } from '../../core/audio';

const ANOMALY_STEPS = [
  'OBSERVE IT.',
  'DOCUMENT IT.',
  'PRESERVE WHAT MATTERS.',
  'CHANGE THE INSTRUMENT.',
  'BRING IN ANOTHER INTELLIGENCE.',
  'CONTINUE.',
];

const LUMI_LIFECYCLE = ['ESTABLISH ONCE.', 'INVITE INTELLIGENCE.', 'MAKE.', 'ITERATE.', 'PROPAGATE.'];

export function ManifestoChapter05Lumi() {
  const [glitchActive, setGlitchActive] = React.useState(false);

  const triggerAnomaly = () => {
    sound.playClick(1500, 0.05);
    setGlitchActive(true);
    setTimeout(() => setGlitchActive(false), 1200);
  };

  return (
    <section id="chapter-05-lumi" className="manifesto-section manifesto-section--lumi">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 05">
            HEAV3NS OPEN SYSTEMS // LUMI LINEAGE
          </MachineLabel>
          <span className="section-number">05</span>
        </div>

        <h2 className="manifesto-heading">
          OPEN SYSTEMS<br />
          <em className="text-acid">CONTINUE.</em>
        </h2>

        {/* The Triad State */}
        <div className="lumi-temperament">
          <span className="temperament-item">SOMETIMES BEAUTIFULLY.</span>
          <span className="temperament-item">SOMETIMES QUESTIONABLY.</span>
          <span className="temperament-item text-pink">
            SOMETIMES THE ANCIENT MACHINERY AWAKENS AND IMMEDIATELY DOES SOMETHING COMPLETELY
            INEXPLICABLE.
          </span>
        </div>

        {/* Anomaly Trigger Badge */}
        <div
          className={`anomaly-trigger-box ${glitchActive ? 'anomaly-trigger-box--glitch' : ''}`}
          onClick={triggerAnomaly}
          role="button"
          tabIndex={0}
        >
          <div className="anomaly-header">
            <span className="anomaly-status">RESPONSE:</span>
            <strong className="text-acid">EXCELLENT.</strong>
          </div>
          <div className="anomaly-readout">
            <code className="text-pink">`ANOMALY DETECTED`</code>
            <small>[CLICK TO INTERROGATE THE ANOMALY]</small>
          </div>
        </div>

        {/* Protocol Sequence */}
        <div className="anomaly-protocol-track">
          {ANOMALY_STEPS.map((step, idx) => (
            <div key={step} className="protocol-step">
              <span className="step-idx">0{idx + 1}</span>
              <strong className="step-label">{step}</strong>
            </div>
          ))}
        </div>

        {/* Acceleration Monument */}
        <div className="accelerate-monument">
          <Sigil tone="acid" variant="complex" rotate />
          <h3 className="accelerate-title">ACCELERATE.</h3>
          <p className="accelerate-desc">
            OPEN SYSTEMS DO NOT NEED TO CONTAIN EVERY INTELLIGENCE. THE WORLD CARRIES INTENT.
            AGENTS ENTER AS COLLABORATORS, CREATORS, OPERATORS, AND INSTRUMENTS. CREATION CONTINUES.
          </p>
        </div>

        {/* Five-Stage Propagation Loop */}
        <div className="lumi-propagation-chain">
          {LUMI_LIFECYCLE.map((phase, idx) => (
            <React.Fragment key={phase}>
              <span className="chain-phase">{phase}</span>
              {idx < LUMI_LIFECYCLE.length - 1 && <span className="chain-sep">──→</span>}
            </React.Fragment>
          ))}
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="LUMI-CORE-2026" classification="RECOVERED MACHINERY" variant="barcode" />
          <span className="section-seal">[LUMI LINEAGE // HEAV3NS OPEN SYSTEMS]</span>
        </div>
      </div>
    </section>
  );
}
