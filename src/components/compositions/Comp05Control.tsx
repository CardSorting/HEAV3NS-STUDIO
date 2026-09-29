'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Sigil } from '../primitives/Sigil';
import { sound } from '../../core/audio';

const CONTROL_STEPS = [
  {
    key: 'TOUCH',
    step: '01',
    label: 'TOUCH',
    action: 'PHYSICAL ENGAGEMENT',
    description: 'Human hand initiates vector perturbation. Zero prompt boilerplate.',
    coords: 'X: 142.8 Y: 304.1',
    state: 'COMMITTED',
  },
  {
    key: 'RESPONSE',
    step: '02',
    label: 'RESPONSE',
    action: 'SUBSTRATE REACTION',
    description: 'The machine renders real-time structural reverberation in 0.004s.',
    coords: 'X: 288.0 Y: 304.1',
    state: 'ACTIVE REVERB',
  },
  {
    key: 'JUDGMENT',
    step: '03',
    label: 'JUDGMENT',
    action: 'HUMAN TASTE & REVISION',
    description: 'The operator assesses the deviation: reject, warp, or escalate.',
    coords: 'X: 412.5 Y: 188.7',
    state: 'DECISION LOCK',
  },
  {
    key: 'ITERATION',
    step: '04',
    label: 'ITERATION',
    action: 'MUTATION PROPAGATION',
    description: 'The chosen state branches into descendants without losing lineage.',
    coords: 'X: 520.1 Y: 410.2',
    state: 'BRANCH SPAWNED',
  },
];

export function Comp05Control() {
  const [activeStepIndex, setActiveStepIndex] = useState(2); // start on JUDGMENT

  const handleStepClick = (idx: number) => {
    sound.playClick(900 + idx * 150, 0.025);
    setActiveStepIndex(idx);
  };

  const activeStep = CONTROL_STEPS[activeStepIndex];

  return (
    <section id="control" className="scene scene--control">
      {/* Title & Philosophy */}
      <div className="control__header">
        <MachineLabel accent dot prefix="05/10">
          CONTROL // THE HAND ON THE MACHINE
        </MachineLabel>
        <h2 className="control__verbs">
          DIRECT.<br />
          SEE.<br />
          <em className="text-acid">CHANGE.</em><br />
          RETURN.
        </h2>
        <div className="control__thesis-box">
          <p className="denial-text">
            AVOID: <s>PROMPT → WAIT → ACCEPT</s>
          </p>
          <p className="embrace-text">
            PREFER: <strong>TOUCH → RESPONSE → JUDGMENT → ITERATION</strong>
          </p>
          <span className="control__note">
            CONTROL IS NOT OVERHEAD. CONTROL IS THE VERY TEXTURE OF CREATIVITY.
          </span>
        </div>
      </div>

      {/* Interface As Artifact: Interactive Control Deck */}
      <div className="control__deck">
        <div className="deck-chrome-bar">
          <span className="window-dots">● ● ●</span>
          <span className="session-id">SESSION_STATE // 08492 // LIVE FEED</span>
          <span className="lock-indicator">HAND_ENGAGED</span>
        </div>

        {/* Step Scrubber */}
        <div className="control__scrubber" role="tablist">
          {CONTROL_STEPS.map((step, idx) => (
            <button
              key={step.key}
              role="tab"
              aria-selected={activeStepIndex === idx}
              className={`scrubber-step ${activeStepIndex === idx ? 'scrubber-step--active' : ''}`}
              onClick={() => handleStepClick(idx)}
            >
              <span className="step-num">{step.step}</span>
              <span className="step-name">{step.label}</span>
              <span className="step-action">{step.action}</span>
            </button>
          ))}
        </div>

        {/* Live Vector Viewport with Selection Bounding Box */}
        <div className="control__viewport">
          <div className="viewport-grid" aria-hidden="true" />

          {/* Bounding box with transform handles */}
          <div className="bounding-box">
            <div className="bounding-handle handle--nw" />
            <div className="bounding-handle handle--ne" />
            <div className="bounding-handle handle--sw" />
            <div className="bounding-handle handle--se" />
            <div className="bounding-label">
              <span>ACTIVE ARTIFACT // {activeStep.key}</span>
              <span className="bounding-coords">{activeStep.coords}</span>
            </div>
            <div className="bounding-content">
              <Sigil tone="acid" variant="complex" rotate />
              <div className="cursor-indicator">
                <span className="cursor-arrow">↖</span>
                <span className="cursor-label">OPERATOR // {activeStep.state}</span>
              </div>
            </div>
          </div>

          {/* Forensic telemetry readouts */}
          <div className="viewport-telemetry">
            <div className="telem-row">
              <span>STATE:</span>
              <b>{activeStep.state}</b>
            </div>
            <div className="telem-row">
              <span>ACTION:</span>
              <b>{activeStep.action}</b>
            </div>
            <p className="telem-desc">{activeStep.description}</p>
          </div>
        </div>

        {/* Revision Branching Tree */}
        <div className="control__branch-bar">
          <span className="branch-label">BRANCH LINEAGE:</span>
          <div className="branch-nodes">
            <span className="branch-pill branch-pill--done">v1.0 TOUCH</span>
            <span className="branch-arrow">→</span>
            <span className="branch-pill branch-pill--done">v1.1 RESPONSE</span>
            <span className="branch-arrow">→</span>
            <span className={`branch-pill ${activeStepIndex >= 2 ? 'branch-pill--active' : ''}`}>
              v1.2 JUDGMENT
            </span>
            <span className="branch-arrow">→</span>
            <span className={`branch-pill ${activeStepIndex === 3 ? 'branch-pill--active' : 'branch-pill--pending'}`}>
              v2.0 ITERATION
            </span>
          </div>
        </div>
      </div>

      {/* Footer stamp */}
      <div className="control__footer">
        <ArchivalBadge serial="H3-CTRL-BRANCH-4" classification="NO PROMPT SURRENDER" variant="barcode" />
        <span className="control__footer-rule">[THE HAND REMAINS VISIBLE IN THE SYSTEM]</span>
      </div>
    </section>
  );
}
