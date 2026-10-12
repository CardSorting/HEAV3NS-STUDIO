'use client';

/**
 * [LAYER: UI] Institutional Architecture: The Institution as an Agent (9-Layer Stack & Tiered Highway).
 * World-Class Ergonomics: Tier Filters, Data-Flow Connectors, and GP Significance Breakdown.
 */

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  INSTITUTIONAL_ARCHITECTURE_LAYERS,
  INFOGRAPHIC_ASSETS,
  type ArchitectureLayer,
  type InfographicAsset,
} from '../../domain/operating-principles';
import { sound } from '../../core/audio';

type TierFilter = 'all' | 'governance' | 'cognitive' | 'execution' | 'stewardship';

interface AboutInstitutionalArchitectureProps {
  onInspectInfographic: (asset: InfographicAsset) => void;
}

export function AboutInstitutionalArchitecture({
  onInspectInfographic,
}: AboutInstitutionalArchitectureProps) {
  const [selectedLayerId, setSelectedLayerId] = useState<string>('layer-human-oversight');
  const [selectedTier, setSelectedTier] = useState<TierFilter>('all');

  const archAsset = INFOGRAPHIC_ASSETS.find((a) => a.id === 'info-institutional-architecture');

  const filteredLayers = useMemo(() => {
    if (selectedTier === 'all') return INSTITUTIONAL_ARCHITECTURE_LAYERS;
    return INSTITUTIONAL_ARCHITECTURE_LAYERS.filter((l) => l.tier === selectedTier);
  }, [selectedTier]);

  const activeLayer =
    INSTITUTIONAL_ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId) ||
    INSTITUTIONAL_ARCHITECTURE_LAYERS[8];

  const tiers: { id: TierFilter; label: string }[] = [
    { id: 'all', label: 'ALL TIERS (9 LAYERS)' },
    { id: 'governance', label: 'TIER I: GOVERNANCE (L1–L3)' },
    { id: 'cognitive', label: 'TIER II: COGNITION (L4–L5)' },
    { id: 'execution', label: 'TIER III: INSTRUMENTS (L6–L7)' },
    { id: 'stewardship', label: 'TIER IV: STEWARDSHIP (L8–L9)' },
  ];

  return (
    <section
      id="institutional-architecture"
      className="bts-section"
      aria-labelledby="arch-title"
    >
      <div className="bts-section__header">
        <div className="bts-section__eyebrow">
          <span>COGNITIVE & OPERATIONAL STACK // SECTION 02</span>
          <span className="bts-btn-dot" />
          <span>9-LAYER INFRASTRUCTURE</span>
        </div>

        <h2 id="arch-title" className="bts-section__title">
          THE INSTITUTION AS AN AGENT
        </h2>

        <p className="bts-section__desc">
          HEAV3NS models itself as a vertically integrated cognitive agent: from foundational human
          oversight (EGG) up through autonomous residency chairs (MAJO), execution tools, policy
          constraints, and immutable memory.
        </p>

        {archAsset && (
          <div style={{ marginTop: 20 }}>
            <button
              type="button"
              className="bts-cta-btn bts-cta-btn--secondary"
              onClick={() => {
                sound.playClick(1050, 0.02);
                onInspectInfographic(archAsset);
              }}
            >
              <span>🔍 VIEW HIGH-RES ARCHITECTURE SCHEMATIC ↗</span>
            </button>
          </div>
        )}
      </div>

      {/* Tier Filter Buttons */}
      <div className="bts-tier-filter-row" role="tablist" aria-label="Filter architecture layers by tier">
        {tiers.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={selectedTier === t.id}
            className={`bts-tier-btn ${selectedTier === t.id ? 'bts-tier-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(900, 0.02);
              setSelectedTier(t.id);
            }}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="bts-arch-layout">
        {/* Left: Interactive 9-Layer Stack */}
        <div className="bts-arch-stack" role="tablist" aria-label="Institutional Architecture Layers">
          {filteredLayers.map((layer) => {
            const isActive = layer.id === selectedLayerId;
            return (
              <button
                key={layer.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`bts-arch-layer-item ${isActive ? 'bts-arch-layer-item--active' : ''}`}
                onClick={() => {
                  sound.playClick(850 + layer.level * 40, 0.02);
                  setSelectedLayerId(layer.id);
                }}
              >
                <div className="bts-layer-left">
                  <span className="bts-layer-level">L0{layer.level}</span>
                  <span className="bts-layer-concept">{layer.agentConcept}</span>
                </div>

                <div className="bts-layer-right">
                  <span className="bts-layer-inst-title">{layer.institutionalTitle}</span>
                  <span className="bts-layer-indicator" aria-hidden="true">
                    {isActive ? '● INSPECTING' : '○'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Active Layer Detail Inspector */}
        <div className="bts-arch-detail-card" aria-live="polite">
          <div className="bts-arch-detail-card__badge">
            <span>{activeLayer.icon}</span>
            <span>
              LAYER 0{activeLayer.level} // {activeLayer.tierLabel}
            </span>
          </div>

          <h3 className="bts-arch-detail-card__title">{activeLayer.institutionalTitle}</h3>
          <div className="bts-arch-detail-card__subtitle">{activeLayer.role}</div>

          <p className="bts-arch-detail-card__desc">{activeLayer.description}</p>

          {/* Upstream / Downstream Data Flow Highway */}
          <div className="bts-arch-flow-box">
            <div className="bts-flow-pane">
              <span className="bts-flow-pane__label">UPSTREAM INPUTS</span>
              <ul className="bts-flow-pane__items">
                {activeLayer.upstreamInputs.map((item, idx) => (
                  <li key={idx} className="bts-flow-pane__item">
                    ← {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bts-flow-pane">
              <span className="bts-flow-pane__label">DOWNSTREAM OUTPUTS</span>
              <ul className="bts-flow-pane__items">
                {activeLayer.downstreamOutputs.map((item, idx) => (
                  <li key={idx} className="bts-flow-pane__item">
                    → {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stakeholder & GP Value */}
          <div className="bts-gp-significance-box">
            <span className="bts-gp-significance-label">STAKEHOLDER & GP DEFICIT DEFENSE</span>
            <p className="bts-gp-significance-text">{activeLayer.gpSignificance}</p>
          </div>

          <div className="bts-arch-sublist">
            <span className="bts-arch-sublist__label">COMPONENTS & INSTRUMENTS</span>
            <ul className="bts-arch-sublist__items">
              {activeLayer.subElements.map((sub, idx) => (
                <li key={idx} className="bts-arch-sublist__item">
                  {sub}
                </li>
              ))}
            </ul>
          </div>

          <div style={{ marginTop: 16 }}>
            <Link
              href="/research"
              className="bts-cta-btn bts-cta-btn--secondary bts-cta-btn--papers"
              onClick={() => sound.playClick(1050, 0.02)}
              title="Read Working Paper 1.0: Intent-Driven Development"
              style={{ display: 'inline-flex', width: 'auto' }}
            >
              <span>📄 READ FORMAL RESEARCH THESIS (WP-001) →</span>
            </Link>
          </div>

          <div className="bts-arch-detail-footer">
            THIRTY YEARS FURTHER ∕ CULTURE ENDURES ∕ EST. 2026 SALT LAKE CITY
          </div>
        </div>
      </div>
    </section>
  );
}
