'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

const FEATS_CATALOG = [
  { code: 'DEMAND 01', mandate: 'BUILD AN ARTIFACT SOMEONE ELSE CAN ENCOUNTER.', status: 'MAKE' },
  { code: 'DEMAND 02', mandate: 'SHOW HOW IT WORKS. KEEP THE FAILURES VISIBLE.', status: 'EXPLAIN' },
  { code: 'DEMAND 03', mandate: 'PUT IT IN ANOTHER PERSON’S HANDS.', status: 'RELEASE' },
  { code: 'DEMAND 04', mandate: 'LET THEIR USE CHANGE YOUR UNDERSTANDING.', status: 'LEARN' },
  { code: 'DEMAND 05', mandate: 'GIVE THEM ENOUGH CONTEXT TO CONTINUE WITHOUT YOU.', status: 'PROPAGATE' },
];

export function ManifestoChapter07Feats() {
  const [activeFeat, setActiveFeat] = React.useState(0);

  const handleFeat = (idx: number) => {
    sound.playClick(1150 + idx * 75, 0.02);
    setActiveFeat(idx);
  };

  return (
    <section id="chapter-07-feats" className="manifesto-section manifesto-section--feats">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 07">
            EVIDENCE PRODUCTION // EPISTEMIC ENGINE
          </MachineLabel>
          <span className="section-number">07</span>
        </div>

        <h2 className="manifesto-heading">
          WE DEMAND<br />
          <em className="text-acid">BELIEF.</em>
        </h2>

        <div className="feats-premise">
          <p>BELIEF MUST BECOME A COMMITMENT.</p>
          <strong className="text-bone">PUT SOMETHING REAL BEHIND IT.</strong>
        </div>

        <div className="manifesto-doctrine-prose">
          <p>We demand the belief that makes a person begin before success is guaranteed. Then we demand the discipline to expose that belief to reality. Let the artifact be used. Let the claim be challenged. Let the evidence alter the next attempt.</p>
          <p>These are the demands we place on our next work. A declaration becomes credible when someone can inspect the thing it produced. The lab owes that proof as much as anyone it invites.</p>
        </div>
        {/* Feats Progression Display */}
        <div className="feats-timeline">
          {FEATS_CATALOG.map((feat, idx) => (
            <div
              key={feat.code}
              className={`feat-card ${activeFeat === idx ? 'feat-card--active' : ''}`}
              onClick={() => handleFeat(idx)}
              onKeyDown={event => { if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); handleFeat(idx); } }}
              role="button"
              tabIndex={0}
            >
              <div className="feat-header">
                <span className="feat-code">{feat.code}</span>
                <span className="feat-status">[{feat.status}]</span>
              </div>
              <p className="feat-mandate">{feat.mandate}</p>
            </div>
          ))}
        </div>

        {/* Monument: Feats Create Belief */}
        <div className="feats-monument">
          <h3 className="feats-title">FEATS CREATE BELIEF.</h3>
          <span className="feats-therefore">THEREFORE:</span>
          <h4 className="feats-command text-acid">CREATE FEATS.</h4>

          <div className="feats-repetition">
            <span>AGAIN.</span>
            <span>AGAIN.</span>
            <span>AGAIN.</span>
          </div>
        </div>

        {/* The Final Horizon of Evidence */}
        <div className="feats-horizon-card">
          <p className="horizon-line">UNTIL EXPLANATION BECOMES UNNECESSARY.</p>
          <p className="horizon-line">UNTIL THE ARTIFACT ANSWERS THE QUESTION.</p>
          <div className="horizon-epiphany">
            <span className="epiphany-intro">UNTIL SOMEBODY ENCOUNTERS HEAV3NS AND SAYS:</span>
            <strong className="epiphany-quote">&ldquo;OH. THAT&apos;S WHAT THIS IS.&rdquo;</strong>
          </div>
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="FEATS-OPERATING-STANDARD" classification="WORK TO BE DONE" variant="barcode" />
          <span className="section-seal">[THE ARTIFACT ANSWERS THE QUESTION]</span>
        </div>
      </div>
    </section>
  );
}
