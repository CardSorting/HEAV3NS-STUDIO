'use client';

/** [LAYER: UI] Interactive Fabrication Cycle Stepper:
 * Repository → Prompt → Heat → Prompt → Heat → Mold → Output
 */

import React, { useState } from 'react';
import { FABRICATION_STAGES } from '../../domain/research-papers';
import { sound } from '../../core/audio';

export function ResearchFabricationCycle() {
  const [activeStageKey, setActiveStageKey] = useState<string>('repository');

  const activeStage =
    FABRICATION_STAGES.find((s) => s.key === activeStageKey) || FABRICATION_STAGES[0];

  const handleSelectStage = (key: string) => {
    sound.playClick(1100, 0.02);
    setActiveStageKey(key);
  };

  return (
    <section className="fabrication-cycle-section" aria-label="Interactive Fabrication Cycle">
      <div className="fabrication-cycle-card">
        <div className="fabrication-cycle-header">
          <h3 className="fabrication-cycle-title">
            <span>⚙</span>
            <span>The Fabrication Cycle: Interactive Stepper</span>
          </h3>
          <span className="research-pill research-pill--accent">
            METAPHOR: PRESSURE MOLDING & COMPUTATIONAL HEAT
          </span>
        </div>

        {/* Stepper Nodes */}
        <div className="fabrication-stepper" role="tablist" aria-label="Fabrication Steps">
          {FABRICATION_STAGES.map((stage) => {
            const isActive = stage.key === activeStageKey;
            return (
              <button
                key={stage.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`stepper-node ${isActive ? 'stepper-node--active' : ''}`}
                onClick={() => handleSelectStage(stage.key)}
              >
                <div className="stepper-node-step">
                  <span>STEP {stage.step}</span>
                  <span aria-hidden="true">{stage.icon}</span>
                </div>
                <div className="stepper-node-name">{stage.name}</div>
                <div className="stepper-node-subtitle">{stage.subtitle}</div>
              </button>
            );
          })}
        </div>

        {/* Active Stage Inspector Detail */}
        <div className="stepper-detail-box" aria-live="polite">
          <div className="stepper-detail-icon" aria-hidden="true">
            {activeStage.icon}
          </div>
          <div className="stepper-detail-info">
            <h4>
              STEP {activeStage.step}: {activeStage.name} — {activeStage.subtitle}
            </h4>
            <p className="stepper-detail-desc">{activeStage.description}</p>
            <p className="stepper-detail-metaphor">
              <strong>PHYSICAL METAPHOR:</strong> {activeStage.metaphor}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
