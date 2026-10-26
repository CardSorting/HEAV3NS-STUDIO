'use client';

/**
 * [LAYER: UI] GovernanceThreeSentenceTester:
 * Interactive Operational Tool validating the Three-Sentence Rule & Anti-Overhead Invariants
 * ratified by Executive Commission 001 Section 8.
 *
 * Invariants tested:
 * 1. Sentence Count Invariant: <= 3 sentences (Anti-Overhead)
 * 2. Negative Arbitration Invariant: Zero gatekeeping or centralized pre-clearance
 * 3. Practitioner Autonomy Invariant: Preserves equipotence and independent shipping
 */

import React, { useState, useMemo, useCallback } from 'react';
import { sound } from '../../core/audio';

const GATEKEEPER_TRIGGERS = [
  'must approve',
  'require approval',
  'requires approval',
  'subject to approval',
  'must clear',
  'clearance required',
  'prior permission',
  'must obtain permission',
  'board veto',
  'museum veto',
  'veto power',
  'central clearance',
  'committee review',
  'gatekeeper',
  'mandated pre-clearance',
  'prohibited without authorization',
];

interface ExamplePreset {
  id: string;
  name: string;
  status: 'valid' | 'caution' | 'rejected';
  text: string;
  source: string;
}

const PRESETS: ExamplePreset[] = [
  {
    id: 'preset-negative-arbitration',
    name: 'Ratified: Negative Arbitration Invariant',
    status: 'valid',
    text: 'The museum holds archival custody and logs provenance post-facto. It possesses strictly zero pre-publication veto authority over new ventures or creative output. Practitioners embody the philosophy autonomously without administrative pre-clearance.',
    source: 'Commission 001 Section 5 (Ratified Canon)',
  },
  {
    id: 'preset-founder-shield',
    name: 'Ratified: Founder Shipping Primacy',
    status: 'valid',
    text: 'The founder’s primary mandate is uninterrupted production of two primary applications and physical card artifacts. Executive operations actively shield the studio from administrative overhead and corporate summons. Production cadence takes unconditional precedence over governance committee requests.',
    source: 'Commission 001 Section 7 (Ratified Canon)',
  },
  {
    id: 'preset-toxic-gatekeeper',
    name: 'Deprecated: Universal Museum Veto',
    status: 'rejected',
    text: 'All new software tools, art prints, and public research must clear curatorial review before any release. The museum retains universal gatekeeper authority to reject unauthorized projects. Every participant must obtain permission from the committee prior to code publication.',
    source: 'Former Intended Model (Terminated & Revoked)',
  },
  {
    id: 'preset-wordy-overhead',
    name: 'Violates: Excessive Sentence Count',
    status: 'caution',
    text: 'First, the team must draft a memo outlining project philosophy. Second, this memo should be circulated across all channels for thirty days. Third, notes will be compiled into an interim registry document. Fourth, stakeholders will convene for an exploratory symposium. Fifth, findings must be archived in triplicate.',
    source: 'Hypothetical Bureaucratic Creep Example',
  },
];

export function GovernanceThreeSentenceTester() {
  const [inputText, setInputText] = useState(PRESETS[0].text);
  const [activePresetId, setActivePresetId] = useState<string>('preset-negative-arbitration');

  const analysis = useMemo(() => {
    const trimmed = inputText.trim();
    if (!trimmed) {
      return {
        sentenceCount: 0,
        wordCount: 0,
        detectedTriggers: [],
        status: 'empty' as const,
        verdictTitle: 'Awaiting Input',
        verdictMessage: 'Paste a proposed governance rule or select a preset to analyze compliance.',
      };
    }

    // Split sentences by ., !, ? followed by space or end
    const rawSentences = trimmed.split(/(?<=[.!?])\s+/).filter((s) => s.trim().length > 0);
    const sentenceCount = rawSentences.length;
    const wordCount = trimmed.split(/\s+/).filter(Boolean).length;

    const lower = trimmed.toLowerCase();
    const detectedTriggers = GATEKEEPER_TRIGGERS.filter((trigger) => lower.includes(trigger));

    if (detectedTriggers.length > 0) {
      return {
        sentenceCount,
        wordCount,
        detectedTriggers,
        status: 'rejected' as const,
        verdictTitle: '✕ REJECTED: CENTRALIZED GATEKEEPING DETECTED',
        verdictMessage: `Contains ${detectedTriggers.length} prohibited gatekeeper trigger(s): "${detectedTriggers.join('", "')}". Violates Commission 001 Section 5.`,
      };
    }

    if (sentenceCount > 3) {
      return {
        sentenceCount,
        wordCount,
        detectedTriggers: [],
        status: 'caution' as const,
        verdictTitle: '⚠️ CAUTION: EXCEEDS THREE-SENTENCE LIMIT',
        verdictMessage: `Count is ${sentenceCount} sentences (limit: 3). Procedure is too encumbered with administrative friction. Reduce complexity.`,
      };
    }

    return {
      sentenceCount,
      wordCount,
      detectedTriggers: [],
      status: 'valid' as const,
      verdictTitle: '✓ CERTIFIED: PASSES MINIMAL GOVERNANCE PROTOCOL',
      verdictMessage: `Concise (${sentenceCount} of 3 sentences, ${wordCount} words) and completely free of gatekeeping vetoes. Protects velocity.`,
    };
  }, [inputText]);

  const handleApplyPreset = useCallback((preset: ExamplePreset) => {
    sound.playClick(1050, 0.02);
    setActivePresetId(preset.id);
    setInputText(preset.text);
  }, []);

  return (
    <div className="gov-three-sentence-tester" id="three-sentence-tester">
      <div className="gov-tester-header">
        <div>
          <div className="gov-badge-row" style={{ marginBottom: '6px' }}>
            <span className="gov-badge gov-badge--gold">✦ OPERATIONAL INVARIANT EVALUATOR</span>
            <span className="gov-badge gov-badge--muted">COMMISSION SECTION 8</span>
          </div>
          <h3 className="gov-tester-title">The Three-Sentence Rule Tester</h3>
          <p className="gov-tester-lead">
            Test any proposed procedure or requirement against Commission 001 invariants: maximum 3 sentences,
            zero centralized veto gates, and zero bureaucratic drag.
          </p>
        </div>
      </div>

      {/* Preset Buttons */}
      <div className="gov-tester-presets">
        <span className="gov-tester-presets-label">LOAD PRESETS:</span>
        {PRESETS.map((p) => {
          const isActive = activePresetId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              className={`gov-tester-preset-btn ${isActive ? 'gov-tester-preset-btn--active' : ''}`}
              onClick={() => handleApplyPreset(p)}
            >
              <span>{p.status === 'valid' ? '✓' : p.status === 'rejected' ? '✕' : '⚠️'}</span>
              <span>{p.name}</span>
            </button>
          );
        })}
      </div>

      {/* Text Input Area */}
      <div className="gov-tester-input-wrap">
        <textarea
          className="gov-tester-textarea"
          value={inputText}
          onChange={(e) => {
            setInputText(e.target.value);
            setActivePresetId('');
          }}
          placeholder="Paste or type a proposed governance clause or participation requirement..."
          rows={4}
          aria-label="Proposed governance rule text for evaluation"
        />

        {/* Telemetry metrics bar */}
        <div className="gov-tester-telemetry">
          <div className="gov-tester-telemetry-left">
            <span className="gov-telemetry-item">
              SENTENCES: <strong>{analysis.sentenceCount}</strong> / 3 MAX
            </span>
            <span className="gov-telemetry-item">
              WORDS: <strong>{analysis.wordCount}</strong>
            </span>
            <span className="gov-telemetry-item">
              GATEKEEPER TRIGGERS: <strong>{analysis.detectedTriggers.length}</strong>
            </span>
          </div>
          <button
            type="button"
            className="gov-tester-clear-btn"
            onClick={() => {
              sound.playClick(950, 0.02);
              setInputText('');
              setActivePresetId('');
            }}
          >
            CLEAR
          </button>
        </div>
      </div>

      {/* Result Verdict Card */}
      <div className={`gov-verdict-card gov-verdict-card--${analysis.status}`}>
        <div className="gov-verdict-card__mast">
          <span className="gov-verdict-card__title">{analysis.verdictTitle}</span>
          <span className="gov-verdict-card__badge">COMM-001 INVARIANT CHECK</span>
        </div>
        <p className="gov-verdict-card__desc">{analysis.verdictMessage}</p>

        {analysis.detectedTriggers.length > 0 && (
          <div className="gov-verdict-triggers">
            <span>TOXIC PHRASES FLAGGED:</span>
            {analysis.detectedTriggers.map((t, i) => (
              <span key={i} className="gov-trigger-pill">
                "{t}"
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
