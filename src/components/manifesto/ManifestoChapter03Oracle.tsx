'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

const WORKSHOP_CYCLE = [
  { trigger: 'YOU POINT.', reaction: 'IT MOVES.' },
  { trigger: 'YOU DISAGREE.', reaction: 'IT CHANGES.' },
  { trigger: 'YOU GRAB ANOTHER MACHINE.', reaction: 'THAT MACHINE ENTERS.' },
  { trigger: 'YOU KEEP THE GOOD PART.', reaction: 'DESTROY THE BAD PART.' },
  { trigger: 'CHANGE THE WORLD UNDERNEATH BOTH.', reaction: 'TRY AGAIN.' },
];

export function ManifestoChapter03Oracle() {
  const [activeStep, setActiveStep] = React.useState<number | null>(null);

  const handleStepClick = (idx: number) => {
    sound.playClick(1100 + idx * 80, 0.02);
    setActiveStep(idx);
  };

  return (
    <section id="chapter-03-oracle" className="manifesto-section manifesto-section--oracle">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 03">
            CONTROL SOVEREIGNTY // AN INSTRUMENT, NOT AN ORACLE
          </MachineLabel>
          <span className="section-number">03</span>
        </div>

        <h2 className="manifesto-heading">
          WE ARE NOT BUILDING<br />
          A BETTER<br />
          <em className="text-pink">ORACLE.</em>
        </h2>

        <p className="manifesto-prose">
          The instrument enters the workshop. You establish the purpose, delegate the work, and remain answerable for what leaves the room.
        </p>

        {/* Workshop Interaction Circuit */}
        <div className="workshop-cycle-grid">
          {WORKSHOP_CYCLE.map((item, idx) => (
            <div
              key={item.trigger}
              className={`cycle-card ${activeStep === idx ? 'cycle-card--active' : ''}`}
              onClick={() => handleStepClick(idx)}
              role="button"
              tabIndex={0}
            >
              <span className="cycle-idx">PHASE 0{idx + 1}</span>
              <strong className="cycle-trigger">{item.trigger}</strong>
              <span className="cycle-arrow">────→</span>
              <span className="cycle-reaction">{item.reaction}</span>
            </div>
          ))}
        </div>

        {/* The Human Command Monument */}
        <div className="command-monument">
          <span className="command-lead">THE CARDINAL LAW:</span>
          <h3 className="command-title">THE HUMAN REMAINS IN COMMAND.</h3>
          <div className="command-negations">
            <span className="negation-item">DELEGATE EXECUTION.</span>
            <span className="negation-item">RETAIN JUDGMENT.</span>
            <span className="negation-item">OWN THE CONSEQUENCES.</span>
          </div>

          <div className="instrument-imperative">
            <strong className="text-acid">AN INSTRUMENT.</strong>
            <span className="text-bone">USE IT.</span>
          </div>
        </div>

        {/* Physical Evidence Photo */}
        <div className="manifesto-photo-specimen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/heav3ns_object_physical.jpg"
            alt="Physical Workshop Prototype — Object 0007"
            className="manifesto-img"
          />
          <div className="manifesto-photo-tag">
            <span>EVIDENCE OF WORKBENCH PRODUCTION</span>
            <code>SLC 300 WEST • VACUUM SEALED FOIL &amp; POLYCARBONATE STYLUS</code>
          </div>
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="HUMAN-COMMAND-01" classification="SOVEREIGN AGENT" variant="target" />
          <span className="section-seal">[THE CREATOR REMAINS FIRST]</span>
        </div>
      </div>
    </section>
  );
}
