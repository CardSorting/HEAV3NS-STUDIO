'use client';

/**
 * [LAYER: UI] Perspective Toggle Bar: Switches between Behind-the-Scenes (Stakeholders & Roadmap)
 * and Field Origin (Utah & Place Mythology).
 */

import React from 'react';
import { sound } from '../../core/audio';

export type AboutPerspectiveMode = 'behind-the-scenes' | 'utah-place';

interface AboutPerspectiveToggleProps {
  mode: AboutPerspectiveMode;
  onSelectMode: (mode: AboutPerspectiveMode) => void;
  onJumpSection?: (sectionId: string) => void;
}

export function AboutPerspectiveToggle({
  mode,
  onSelectMode,
  onJumpSection,
}: AboutPerspectiveToggleProps) {
  return (
    <div className="bts-perspective-bar" role="navigation" aria-label="About Experience Perspectives">
      <div className="bts-perspective-nav" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={mode === 'behind-the-scenes'}
          className={`bts-perspective-btn ${
            mode === 'behind-the-scenes' ? 'bts-perspective-btn--active' : ''
          }`}
          onClick={() => {
            sound.playClick(1100, 0.02);
            onSelectMode('behind-the-scenes');
          }}
        >
          <span className="bts-btn-dot" />
          <span>BEHIND THE SCENES ∕ PRINCIPLES & ROADMAP</span>
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={mode === 'utah-place'}
          className={`bts-perspective-btn ${
            mode === 'utah-place' ? 'bts-perspective-btn--active' : ''
          }`}
          onClick={() => {
            sound.playClick(950, 0.02);
            onSelectMode('utah-place');
          }}
        >
          <span className="bts-btn-dot" />
          <span>FIELD ORIGIN ∕ UTAH MYTHOLOGY (10 SCENES)</span>
        </button>
      </div>

      {mode === 'behind-the-scenes' && onJumpSection && (
        <div className="bts-jump-pills" style={{ marginTop: 0 }}>
          <button
            type="button"
            className="bts-jump-pill"
            onClick={() => {
              sound.playClick(900, 0.02);
              onJumpSection('operating-principles');
            }}
          >
            PRINCIPLES
          </button>
          <button
            type="button"
            className="bts-jump-pill"
            onClick={() => {
              sound.playClick(950, 0.02);
              onJumpSection('institutional-architecture');
            }}
          >
            ARCHITECTURE STACK
          </button>
          <button
            type="button"
            className="bts-jump-pill"
            onClick={() => {
              sound.playClick(1000, 0.02);
              onJumpSection('practice-and-cycle');
            }}
          >
            PRACTICE & CYCLE
          </button>
          <button
            type="button"
            className="bts-jump-pill"
            onClick={() => {
              sound.playClick(1050, 0.02);
              onJumpSection('stakeholder-covenant');
            }}
          >
            GP COVENANT
          </button>
          <button
            type="button"
            className="bts-jump-pill"
            onClick={() => {
              sound.playClick(1100, 0.02);
              onJumpSection('strategic-roadmap');
            }}
          >
            ROADMAP
          </button>
        </div>
      )}

      <div className="bts-telemetry-badge">
        <span className="bts-telemetry-dot" />
        <span>SOVEREIGN LAB // SLC 1,288m</span>
      </div>
    </div>
  );
}
