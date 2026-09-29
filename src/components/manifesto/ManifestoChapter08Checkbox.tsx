'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

const CHECKBOX_QUESTIONS = [
  { q: 'TOO EARLY?', a: 'BUILD.' },
  { q: 'UNCLEAR CATEGORY?', a: 'BUILD.' },
  { q: 'CULTURE?', a: 'BUILD.' },
  { q: 'SOFTWARE?', a: 'BUILD.' },
  { q: 'RESEARCH?', a: 'BUILD.' },
  { q: 'FASHION?', a: 'BUILD.' },
  { q: 'PHYSICAL OBJECTS?', a: 'BUILD.' },
  { q: 'NOBODY KNOWS WHAT TO CALL IT?', a: 'EXCELLENT.', highlight: true },
];

export function ManifestoChapter08Checkbox() {
  const [clickedItem, setClickedItem] = React.useState<number | null>(null);

  const handleClick = (idx: number) => {
    sound.playClick(1250, 0.02);
    setClickedItem(idx);
  };

  return (
    <section id="chapter-08-checkbox" className="manifesto-section manifesto-section--checkbox">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 08">
            CATEGORICAL INDEPENDENCE // DIRECT ACTION
          </MachineLabel>
          <span className="section-number">08</span>
        </div>

        <h2 className="manifesto-heading">
          WE DO NOT REQUIRE<br />
          A <em className="text-acid">CHECKBOX.</em>
        </h2>

        {/* Rapid Build Grid */}
        <div className="checkbox-chant-grid">
          {CHECKBOX_QUESTIONS.map((item, idx) => (
            <div
              key={item.q}
              className={`chant-card ${item.highlight ? 'chant-card--highlight' : ''} ${
                clickedItem === idx ? 'chant-card--active' : ''
              }`}
              onClick={() => handleClick(idx)}
              role="button"
              tabIndex={0}
            >
              <span className="chant-q">{item.q}</span>
              <strong className="chant-a">{item.a}</strong>
            </div>
          ))}
        </div>

        {/* Temporal Axiom */}
        <div className="temporal-axiom-monument">
          <span className="temporal-line">THE CATEGORY CAN ARRIVE LATER.</span>
          <strong className="temporal-line temporal-line--urgent text-pink">
            THE ARTIFACT CANNOT.
          </strong>
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="ZERO-CHECKBOXES" classification="NON-CONSENSUS" variant="target" />
          <span className="section-seal">[THE ARTIFACT PRECEDES THE LABEL]</span>
        </div>
      </div>
    </section>
  );
}
