'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

const TOOLING_ROSTER = [
  { item: 'GEMINI', kind: 'FRONTIER MODEL' },
  { item: 'GPT', kind: 'FRONTIER MODEL' },
  { item: 'HEAV3NS OPEN SYSTEMS', kind: 'LUMI LINEAGE' },
  { item: 'WHATEVER ARRIVES TOMORROW', kind: 'FUTURE REASONING' },
  { item: 'A LASER', kind: 'CO2 CUTTER 80W' },
  { item: 'A SCREEN PRINTER', kind: 'RISOGRAPH / MESH' },
  { item: 'A MARKER', kind: 'BLEEDING ACRYLIC' },
  { item: 'CARDBOARD', kind: 'SCRAP SUBSTRATE' },
  { item: 'CODE HELD TOGETHER BY better-sqlite3', kind: 'ENGINEERING AD HOC' },
  { item: 'UNREASONABLE CONVICTION', kind: 'HUMAN DIRECTIVE' },
];

export function ManifestoChapter06Models() {
  const [selectedTool, setSelectedTool] = React.useState<number | null>(null);

  const handleTool = (idx: number) => {
    sound.playClick(1050 + idx * 50, 0.02);
    setSelectedTool(idx);
  };

  return (
    <section id="chapter-06-models" className="manifesto-section manifesto-section--models">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 06">
            PRAGMATIC INSTRUMENTATION // RADICAL MODEL AGNOSTICISM
          </MachineLabel>
          <span className="section-number">06</span>
        </div>

        <h2 className="manifesto-heading">
          NO SINGLE MODEL<br />
          <em className="text-acid">OWNS HEAV3NS.</em>
        </h2>

        {/* Tooling Agnostic Matrix */}
        <div className="tooling-matrix">
          {TOOLING_ROSTER.map((tool, idx) => (
            <button
              key={tool.item}
              className={`tooling-chip ${selectedTool === idx ? 'tooling-chip--active' : ''}`}
              onClick={() => handleTool(idx)}
            >
              <span className="tooling-prefix">USE</span>
              <strong className="tooling-item">{tool.item}</strong>
              <small className="tooling-kind">[{tool.kind}]</small>
            </button>
          ))}
        </div>

        {/* The Sacred Pivot */}
        <div className="sacred-pivot-block">
          <p className="pivot-negation">THE INTELLIGENCE IS NOT SACRED.</p>
          <h3 className="pivot-affirmation text-acid">THE CREATIVE CAPABILITY IS.</h3>
        </div>

        {/* The Two Questions */}
        <div className="dual-questions-monolith">
          <div className="question-false">
            <span className="question-tag">THE QUESTION IS NOT:</span>
            <strong className="question-text">HOW INTELLIGENT IS THE MACHINE?</strong>
          </div>

          <div className="question-divider">
            <span>════════════════════════════════════════</span>
          </div>

          <div className="question-true">
            <span className="question-tag text-acid">THE QUESTION IS:</span>
            <h4 className="question-headline">
              WHAT CAN YOU DO NOW THAT YOU COULD NOT DO BEFORE?
            </h4>
          </div>
        </div>

        <div className="frontier-conclusion">
          <span className="conclusion-tag">THAT IS THE FRONTIER.</span>
          <span className="conclusion-tag conclusion-tag--accent">THAT IS ACI.</span>
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="MODEL-AGNOSTIC-SPEC" classification="OPEN SUBSTRATE" variant="target" />
          <span className="section-seal">[ZERO RELIGION ABOUT SOFTWARE]</span>
        </div>
      </div>
    </section>
  );
}
