'use client';

/**
 * [LAYER: UI] The Five Operating Principles: World-Class Interactive Stepper & Grid Ergonomics.
 */

import React, { useState, useMemo } from 'react';
import {
  FIVE_OPERATING_PRINCIPLES,
  INFOGRAPHIC_ASSETS,
  type InfographicAsset,
} from '../../domain/operating-principles';
import { sound } from '../../core/audio';

interface AboutOperatingPrinciplesProps {
  onInspectInfographic: (asset: InfographicAsset) => void;
}

export function AboutOperatingPrinciples({ onInspectInfographic }: AboutOperatingPrinciplesProps) {
  const [viewMode, setViewMode] = useState<'stepper' | 'grid'>('grid');
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const fivePrinciplesAsset = INFOGRAPHIC_ASSETS.find((a) => a.id === 'info-five-principles');

  const filteredPrinciples = useMemo(() => {
    if (!searchQuery.trim()) return FIVE_OPERATING_PRINCIPLES;
    const q = searchQuery.toLowerCase();
    return FIVE_OPERATING_PRINCIPLES.filter(
      (p) =>
        p.title.toLowerCase().includes(q) ||
        p.quote.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.tagline.toLowerCase().includes(q) ||
        p.cycle.some((c) => c.toLowerCase().includes(q))
    );
  }, [searchQuery]);

  const currentPrinciple = FIVE_OPERATING_PRINCIPLES[activeStepIndex];

  return (
    <section id="operating-principles" className="bts-section" aria-labelledby="principles-title">
      <div className="bts-section__header">
        <div className="bts-section__eyebrow">
          <span>OPERATIONAL DOCTRINE // SECTION 01</span>
          <span className="bts-btn-dot" />
          <span>CANONICAL AXIOMS</span>
        </div>

        <h2 id="principles-title" className="bts-section__title">
          THE FIVE OPERATING PRINCIPLES
        </h2>

        <p className="bts-section__desc">
          Five governing axioms establish how HEAV3NS protects creative agency, separates research
          from distribution, mitigates venture waste, and ensures institutional durability over a
          thirty-year horizon.
        </p>

        {fivePrinciplesAsset && (
          <div style={{ marginTop: 20 }}>
            <button
              type="button"
              className="bts-cta-btn bts-cta-btn--secondary"
              onClick={() => {
                sound.playClick(1050, 0.02);
                onInspectInfographic(fivePrinciplesAsset);
              }}
            >
              <span>🔍 VIEW HIGH-RES FIVE PRINCIPLES SCHEMATIC ↗</span>
            </button>
          </div>
        )}
      </div>

      {/* View Mode Bar & Real-Time Filter */}
      <div className="bts-view-mode-bar">
        <div className="bts-view-mode-toggle" role="tablist" aria-label="Operating Principles View Mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'stepper'}
            className={`bts-view-mode-btn ${viewMode === 'stepper' ? 'bts-view-mode-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(950, 0.02);
              setViewMode('stepper');
            }}
          >
            INTERACTIVE STEPPER TOUR
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'grid'}
            className={`bts-view-mode-btn ${viewMode === 'grid' ? 'bts-view-mode-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setViewMode('grid');
            }}
          >
            ALL PRINCIPLES GRID (5)
          </button>
        </div>

        <div className="bts-roadmap-search-wrap" style={{ minWidth: 240 }}>
          <span className="bts-search-icon">🔍</span>
          <input
            type="text"
            className="bts-roadmap-search-input"
            placeholder="Search principles (e.g. tools, publication)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* VIEW 1: STEPPER TOUR (Linear / Apple Interactive Style) */}
      {viewMode === 'stepper' && !searchQuery && (
        <div className="bts-principles-stepper-container">
          {/* Stepper Tabs Bar */}
          <div className="bts-stepper-nav" role="tablist">
            {FIVE_OPERATING_PRINCIPLES.map((principle, idx) => {
              const isActive = idx === activeStepIndex;
              return (
                <button
                  key={principle.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`bts-stepper-tab ${isActive ? 'bts-stepper-tab--active' : ''}`}
                  onClick={() => {
                    sound.playClick(900 + idx * 50, 0.02);
                    setActiveStepIndex(idx);
                  }}
                >
                  <span className="bts-stepper-tab__num">{principle.num}</span>
                  <span className="bts-stepper-tab__title">{principle.outcome}</span>
                </button>
              );
            })}
          </div>

          {/* Stepper Detailed Display */}
          <div className="bts-stepper-content">
            <div>
              <span className="bts-badge bts-badge--gold" style={{ marginBottom: 12 }}>
                PRINCIPLE {currentPrinciple.num} // {currentPrinciple.tagline}
              </span>

              <h3 className="bts-principle-card__title" style={{ fontSize: 24, marginTop: 8 }}>
                {currentPrinciple.title}
              </h3>

              <div
                style={{
                  font: '700 13px/1.3 var(--mono)',
                  color: 'var(--bts-amber)',
                  marginBottom: 16,
                  letterSpacing: '0.04em',
                }}
              >
                {currentPrinciple.subtitle}
              </div>

              <blockquote className="bts-principle-card__quote" style={{ fontSize: 16 }}>
                &ldquo;{currentPrinciple.quote}&rdquo;
              </blockquote>

              <p className="bts-principle-card__desc" style={{ fontSize: 14 }}>
                {currentPrinciple.description}
              </p>
            </div>

            <div>
              {/* Cycle Flow */}
              <div className="bts-cycle-flow">
                <span className="bts-cycle-flow__label">OPERATIONAL RHYTHM</span>
                <div className="bts-cycle-flow__steps">
                  {currentPrinciple.cycle.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <span className="bts-cycle-step-badge">{step}</span>
                      {idx < currentPrinciple.cycle.length - 1 && (
                        <span className="bts-cycle-arrow" aria-hidden="true">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="bts-gp-significance-box">
                <span className="bts-gp-significance-label">STAKEHOLDER & GP VALUE</span>
                <p className="bts-gp-significance-text">{currentPrinciple.stakeholderNote}</p>
              </div>

              <div style={{ marginTop: 16 }}>
                <button
                  type="button"
                  className="bts-cta-btn bts-cta-btn--secondary"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => {
                    if (fivePrinciplesAsset) onInspectInfographic(fivePrinciplesAsset);
                  }}
                >
                  INSPECT IN SCHEMATIC ↗
                </button>
              </div>
            </div>
          </div>

          {/* Stepper Footer Arrows */}
          <div className="bts-stepper-arrows">
            <button
              type="button"
              className="bts-cta-btn bts-cta-btn--secondary"
              disabled={activeStepIndex === 0}
              onClick={() => {
                if (activeStepIndex > 0) {
                  sound.playClick(900, 0.02);
                  setActiveStepIndex(activeStepIndex - 1);
                }
              }}
              style={{ opacity: activeStepIndex === 0 ? 0.4 : 1 }}
            >
              ← PREVIOUS PRINCIPLE
            </button>

            <span style={{ font: '700 11px/1 var(--mono)', color: 'var(--silver)' }}>
              STEP {activeStepIndex + 1} OF {FIVE_OPERATING_PRINCIPLES.length}
            </span>

            <button
              type="button"
              className="bts-cta-btn bts-cta-btn--secondary"
              disabled={activeStepIndex === FIVE_OPERATING_PRINCIPLES.length - 1}
              onClick={() => {
                if (activeStepIndex < FIVE_OPERATING_PRINCIPLES.length - 1) {
                  sound.playClick(1100, 0.02);
                  setActiveStepIndex(activeStepIndex + 1);
                }
              }}
              style={{
                opacity: activeStepIndex === FIVE_OPERATING_PRINCIPLES.length - 1 ? 0.4 : 1,
              }}
            >
              NEXT PRINCIPLE →
            </button>
          </div>
        </div>
      )}

      {/* VIEW 2: ALL PRINCIPLES GRID (Or Search Results) */}
      {(viewMode === 'grid' || searchQuery) && (
        <div className="bts-principles-grid">
          {filteredPrinciples.map((principle) => (
            <article key={principle.id} className="bts-principle-card">
              <div className="bts-principle-card__top">
                <span className="bts-principle-card__num">{principle.num}</span>
                <span className="bts-principle-card__tagline">{principle.tagline}</span>
              </div>

              <h3 className="bts-principle-card__title">{principle.title}</h3>

              <blockquote className="bts-principle-card__quote">
                &ldquo;{principle.quote}&rdquo;
              </blockquote>

              <p className="bts-principle-card__desc">{principle.description}</p>

              {/* Cycle Flow */}
              <div className="bts-cycle-flow">
                <span className="bts-cycle-flow__label">OPERATIONAL RHYTHM</span>
                <div className="bts-cycle-flow__steps">
                  {principle.cycle.map((step, idx) => (
                    <React.Fragment key={idx}>
                      <span className="bts-cycle-step-badge">{step}</span>
                      {idx < principle.cycle.length - 1 && (
                        <span className="bts-cycle-arrow" aria-hidden="true">
                          →
                        </span>
                      )}
                    </React.Fragment>
                  ))}
                </div>
              </div>

              <div className="bts-principle-card__stakeholder-note">
                <strong>STAKEHOLDER IMPLICATION:</strong> {principle.stakeholderNote}
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
