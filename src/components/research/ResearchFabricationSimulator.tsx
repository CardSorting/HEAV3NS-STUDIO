'use client';

/** [LAYER: UI] ResearchFabricationSimulator:
 * Interactive tactile simulator demonstrating Intent-Driven Development.
 * Walks through the worked conceptual example from Section 6 of the thesis.
 */

import React, { useState } from 'react';
import { sound } from '../../core/audio';

interface SimulationScenario {
  id: string;
  name: string;
  tag: string;
  summary: string;
  initialRepo: string[];
  prompt1: string;
  heat1Result: {
    status: 'divergence';
    diff: string;
    error: string;
  };
  prompt2: string;
  heat2Result: {
    status: 'converged';
    diff: string;
    verification: string;
  };
  certifiedOutput: {
    edition: string;
    sha256: string;
    invariants: string[];
  };
}

const SCENARIOS: SimulationScenario[] = [
  {
    id: 'card-engine',
    name: 'Card Game Behavioral Contracts & Rules Engine',
    tag: 'WORKED EXAMPLE (SEC. 6)',
    summary:
      'Designing contractual objects resolved by a runtime: entry conditions, allowed player actions, and exit behaviors.',
    initialRepo: [
      'cards/definitions.json (Card schemas: cost, triggers, contracts)',
      'engine/rules_runtime.ts (Deterministic state machine)',
      'tests/invariants.test.ts (Sovereignty and boundary tests)',
    ],
    prompt1:
      '“Generate an interactive stack resolution engine where cards evaluate conditions before state transition. Support voluntary player exit at any resolution boundary.”',
    heat1Result: {
      status: 'divergence',
      diff: '+ function resolveStack(items) {\n+   return items.map(applyContract);\n+ }',
      error:
        'FAILED: Test ambiguity detected: two simultaneous reactive triggers attempted write to player state without precedence ordering.',
    },
    prompt2:
      '“Revise prompt: The mold requires strict FIFO priority ordering with deterministic tie-breaking. Players retain voluntary exit rights prior to trigger resolution.”',
    heat2Result: {
      status: 'converged',
      diff: '+ function resolveStack(items, priorityOrder) {\n+   return items.sort(byPrecedence).reduce(applyContractSafely);\n+ }',
      verification:
        'PASSED: 24/24 behavioral checks passed. Voluntary exit verified. State invariants held.',
    },
    certifiedOutput: {
      edition: 'EDITION-TCG-CORE-v1.0.4',
      sha256: '9f86d081884c7d659a2feaa0c55ad015a3bf4f1b2b0b822cd15d6c15b0f00a08',
      invariants: [
        'Voluntary entry & exit verified on all boundaries',
        'Deterministic priority resolution under concurrent triggers',
        'Frozen acceptance package with reproducible test harness',
      ],
    },
  },
  {
    id: 'desktop-instrument',
    name: 'HEAV3NS-CODE Computational Instrument',
    tag: 'INSTRUMENT STUDY (SEC. 7)',
    summary:
      'Transforming a development environment into an intent-driven instrument preserving artistic practice from its era.',
    initialRepo: [
      'core/agent_bus.ts (Background task queue)',
      'spider/ast_graph.ts (Deterministic symbol dependency index)',
      'ui/reading_dock.tsx (Tactile ergonomics layout)',
    ],
    prompt1:
      '“Wire a non-blocking background queue that permits human pilot interruption while LLM generates multi-file diffs.”',
    heat1Result: {
      status: 'divergence',
      diff: '+ function enqueueTask(task) {\n+   while(running) { process(task); }\n+ }',
      error:
        'FAILED: Main thread lock detected during long inference cycles. Violated human pilot sovereignty invariant.',
    },
    prompt2:
      '“Revise prompt: Dispatch agent inference exclusively through decoupled Web Workers. Yield execution every 16ms to preserve 60fps UI responsive canvas.”',
    heat2Result: {
      status: 'converged',
      diff: '+ function enqueueTask(task) {\n+   worker.postMessage(task);\n+   requestIdleCallback(yieldToMain);\n+ }',
      verification:
        'PASSED: 60fps UI responsiveness verified during continuous 100K token multi-agent refactoring pass.',
    },
    certifiedOutput: {
      edition: 'EDITION-CODE-STUDIO-v2.0.2',
      sha256: '5e884898da28047151d0e56f8dc6292773603d0d6aabbdd62a11ef721d1542d8',
      invariants: [
        'Zero UI thread starvation under continuous agent inference',
        'Pilot interruption signal handled in <12ms',
        'Immutable audit logs retained for all AST transformations',
      ],
    },
  },
];

export function ResearchFabricationSimulator() {
  const [activeScenarioId, setActiveScenarioId] = useState<string>('card-engine');
  const [currentStep, setCurrentStep] = useState<number>(1); // 1 to 5

  const scenario = SCENARIOS.find((s) => s.id === activeScenarioId) || SCENARIOS[0];

  const handleNext = () => {
    sound.playClick(1150, 0.02);
    setCurrentStep((prev) => Math.min(5, prev + 1));
  };

  const handlePrev = () => {
    sound.playClick(1000, 0.02);
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleReset = () => {
    sound.playClick(900, 0.02);
    setCurrentStep(1);
  };

  return (
    <section className="fabrication-simulator-surface" aria-label="Interactive IDD Simulator">
      <div className="simulator-header">
        <div>
          <span className="research-pill research-pill--accent">INTERACTIVE LABORATORY</span>
          <h3 className="simulator-title">The Fabrication Cycle Simulator</h3>
          <p className="simulator-subtitle">
            Walk through how a director specifies intent, applies computational heat, exposes divergence
            against the mold, and certifies the finished output.
          </p>
        </div>

        {/* Scenario Switcher */}
        <div className="simulator-scenario-tabs" role="tablist">
          {SCENARIOS.map((sc) => {
            const isActive = sc.id === activeScenarioId;
            return (
              <button
                key={sc.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`scenario-tab-btn ${isActive ? 'scenario-tab-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1050, 0.02);
                  setActiveScenarioId(sc.id);
                  setCurrentStep(1);
                }}
              >
                <span>{sc.name}</span>
                <span className="btn-badge">{sc.tag}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Progress Stepper Bar */}
      <div className="simulator-steps-track">
        {[
          { step: 1, label: 'Repository Material' },
          { step: 2, label: 'Prompt 1 + Heat 1' },
          { step: 3, label: 'Mold Divergence' },
          { step: 4, label: 'Revised Prompt + Heat 2' },
          { step: 5, label: 'Certified Output' },
        ].map((s) => {
          const isDone = currentStep > s.step;
          const isCurrent = currentStep === s.step;
          return (
            <button
              key={s.step}
              type="button"
              className={`simulator-step-node ${isCurrent ? 'step-node--current' : ''} ${isDone ? 'step-node--done' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setCurrentStep(s.step);
              }}
            >
              <span className="step-num">{s.step}</span>
              <span className="step-label">{s.label}</span>
            </button>
          );
        })}
      </div>

      {/* Main Simulation Viewport */}
      <div className="simulator-viewport">
        {currentStep === 1 && (
          <div className="simulator-slide">
            <div className="slide-badge">STAGE 01 // REPOSITORY (THE MUTABLE MATERIAL)</div>
            <h4>Raw Substrate & Initial Assets</h4>
            <p>
              The repository begins with initial definitions, code, and behavioral test specifications. It
              is pliable material awaiting thermal transformation:
            </p>
            <div className="simulator-code-box">
              {scenario.initialRepo.map((item, idx) => (
                <div key={idx} className="code-line">
                  <span className="code-prefix">FILE:</span> {item}
                </div>
              ))}
            </div>
            <p className="slide-explanation">
              <strong>DIRECTOR AXIOM:</strong> The repository is not automatically an “app.” It is an
              instrument or contractual environment shaped by directorial intent.
            </p>
          </div>
        )}

        {currentStep === 2 && (
          <div className="simulator-slide">
            <div className="slide-badge">STAGE 02 // PROMPT + HEAT PASS 01</div>
            <h4>Applying Computational Inference to the Substrate</h4>
            <p>The director issues the initial intent prompt. Agents apply computational inference (Heat) to generate code:</p>
            <div className="simulator-prompt-box">
              <span className="prompt-label">DIRECTOR PROMPT:</span>
              <p>{scenario.prompt1}</p>
            </div>
            <div className="simulator-diff-preview">
              <span className="diff-label">AGENT GENERATED DIFF:</span>
              <pre>
                <code>{scenario.heat1Result.diff}</code>
              </pre>
            </div>
          </div>
        )}

        {currentStep === 3 && (
          <div className="simulator-slide">
            <div className="slide-badge" style={{ color: 'var(--orange)', borderColor: 'var(--orange)' }}>
              STAGE 03 // THE MOLD: DIVERGENCE DETECTED
            </div>
            <h4>Automated Verification Exposes Shape Defect</h4>
            <p>
              Intent is not proof. The generated code compiles, but behavioral checks reveal that the
              material does not yet fit the expected shape:
            </p>
            <div className="simulator-divergence-box">
              <span className="divergence-label">⚠ MOLD BOUNDARY FAILURE:</span>
              <p>{scenario.heat1Result.error}</p>
            </div>
            <p className="slide-explanation">
              <strong>DIRECTOR ACTION:</strong> The director does not panic or manually hand-code every line.
              Instead, they refine the prompt to specify priority order and precedence rules.
            </p>
          </div>
        )}

        {currentStep === 4 && (
          <div className="simulator-slide">
            <div className="slide-badge">STAGE 04 // REPEATED PROMPT + HEAT PASS 02</div>
            <h4>Successive Convergence Pass</h4>
            <p>The director revises constraints. Agents apply another pass of computational heat:</p>
            <div className="simulator-prompt-box">
              <span className="prompt-label">CORRECTIVE PROMPT:</span>
              <p>{scenario.prompt2}</p>
            </div>
            <div className="simulator-verification-box">
              <span className="verification-label">✓ INVARIANT VERIFICATION:</span>
              <p>{scenario.heat2Result.verification}</p>
            </div>
          </div>
        )}

        {currentStep === 5 && (
          <div className="simulator-slide">
            <div className="slide-badge" style={{ color: 'var(--acid)', borderColor: 'var(--acid)' }}>
              STAGE 05 // CERTIFIED OUTPUT & PRESERVED PROVENANCE
            </div>
            <h4>The Material Fits the Mold</h4>
            <p>The director declares the edition complete. The artifact is frozen with provenance records:</p>
            <div className="simulator-certified-card">
              <div className="certified-header">
                <span className="certified-edition">{scenario.certifiedOutput.edition}</span>
                <span className="certified-badge">FROZEN ARCHIVE</span>
              </div>
              <div className="certified-sha">
                SHA-256: <code>{scenario.certifiedOutput.sha256}</code>
              </div>
              <ul className="certified-invariants">
                {scenario.certifiedOutput.invariants.map((inv, idx) => (
                  <li key={idx}>✓ {inv}</li>
                ))}
              </ul>
            </div>
            <p className="slide-explanation">
              “The artist directs the form. The agents transform the material. The contracts constrain the
              behavior. The institution preserves the resulting work.”
            </p>
          </div>
        )}
      </div>

      {/* Simulator Controls Footer */}
      <div className="simulator-footer-controls">
        <button
          type="button"
          className="research-action-btn"
          disabled={currentStep === 1}
          onClick={handlePrev}
        >
          ← Previous Stage
        </button>

        <div className="simulator-stage-counter">
          STAGE {currentStep} OF 5
        </div>

        {currentStep < 5 ? (
          <button
            type="button"
            className="research-action-btn research-action-btn--primary"
            onClick={handleNext}
          >
            Advance Thermal Pass →
          </button>
        ) : (
          <button
            type="button"
            className="research-action-btn"
            onClick={handleReset}
          >
            ↺ Restart Cycle
          </button>
        )}
      </div>
    </section>
  );
}
