'use client';

/**
 * [LAYER: UI] The Heav3ns Practice (Factory -> Client -> Culture) and The 6-Stage Operating Cycle.
 */

import React from 'react';
import {
  THE_PRACTICE_PHASES,
  THE_OPERATING_CYCLE_MOVES,
  INFOGRAPHIC_ASSETS,
  type InfographicAsset,
} from '../../domain/operating-principles';
import { sound } from '../../core/audio';

interface AboutPracticeCycleProps {
  onInspectInfographic: (asset: InfographicAsset) => void;
}

export function AboutPracticeCycle({ onInspectInfographic }: AboutPracticeCycleProps) {
  const practiceAsset = INFOGRAPHIC_ASSETS.find((a) => a.id === 'info-practice');
  const cycleAsset = INFOGRAPHIC_ASSETS.find((a) => a.id === 'info-operating-cycle');

  return (
    <section id="practice-and-cycle" className="bts-section" aria-labelledby="practice-title">
      <div className="bts-section__header">
        <div className="bts-section__eyebrow">
          <span>THE HEAV3NS PRACTICE // SECTION 03</span>
          <span className="bts-btn-dot" />
          <span>PRODUCTION ➔ PUBLICATION ➔ CIRCULATION</span>
        </div>

        <h2 id="practice-title" className="bts-section__title">
          THE THREE CHAMBERS & THE OPERATING CYCLE
        </h2>

        <p className="bts-section__desc">
          The publication event is the inviolable boundary between internal experimentation and
          public circulation. Once released, the work enters a perpetual 6-move operating loop.
        </p>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 20 }}>
          {practiceAsset && (
            <button
              type="button"
              className="bts-cta-btn bts-cta-btn--secondary"
              onClick={() => {
                sound.playClick(1050, 0.02);
                onInspectInfographic(practiceAsset);
              }}
            >
              <span>🔍 VIEW THE PRACTICE INFOGRAPHIC ↗</span>
            </button>
          )}
          {cycleAsset && (
            <button
              type="button"
              className="bts-cta-btn bts-cta-btn--secondary"
              onClick={() => {
                sound.playClick(1050, 0.02);
                onInspectInfographic(cycleAsset);
              }}
            >
              <span>🔍 VIEW THE OPERATING CYCLE INFOGRAPHIC ↗</span>
            </button>
          )}
        </div>
      </div>

      {/* Part 1: The Three Chambers (Factory -> Client -> Culture) */}
      <h3
        style={{
          font: '700 18px/1 var(--mono)',
          color: 'var(--bts-amber)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          marginBottom: 20,
        }}
      >
        I. THE THREE CHAMBERS // THE PROPAGATION BOUNDARY
      </h3>

      <div className="bts-practice-grid">
        {THE_PRACTICE_PHASES.map((phase) => (
          <div
            key={phase.id}
            className={`bts-practice-card ${phase.id === 'phase-02-client' ? 'bts-practice-card--client' : ''}`}
          >
            <div className="bts-practice-card__num">{phase.num}</div>
            <h4 className="bts-practice-card__name">{phase.name}</h4>
            <div className="bts-practice-card__action">{phase.action}</div>

            <blockquote className="bts-practice-card__axiom">
              &ldquo;{phase.axiom}&rdquo;
            </blockquote>

            <p className="bts-practice-card__desc">{phase.description}</p>

            <div className="bts-practice-deliverables">
              <span className="bts-practice-deliverables__label">PRIMARY DELIVERABLES</span>
              <ul className="bts-practice-deliverables__list">
                {phase.deliverables.map((item, idx) => (
                  <li key={idx} className="bts-practice-deliverables__item">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>

      {/* Part 2: The Six Moves (Operating Cycle) */}
      <h3
        style={{
          font: '700 18px/1 var(--mono)',
          color: 'var(--bts-amber)',
          letterSpacing: '0.06em',
          textTransform: 'uppercase',
          marginBottom: 20,
        }}
      >
        II. THE SIX MOVES // FROM CREATION TO CULTURAL LIFE
      </h3>

      <div className="bts-cycle-moves-grid">
        {THE_OPERATING_CYCLE_MOVES.map((move) => (
          <div key={move.step} className="bts-move-card">
            <div className="bts-move-card__step">{move.step}</div>
            <h4 className="bts-move-card__name">{move.name}</h4>
            <div className="bts-move-card__action">{move.action}</div>

            <div className="bts-move-card__verbs">
              {move.verbs.map((verb, idx) => (
                <span key={idx} className="bts-move-verb">
                  {verb}
                </span>
              ))}
            </div>

            <p className="bts-move-card__obj">{move.objective}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
