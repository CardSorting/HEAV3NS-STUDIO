'use client';

/**
 * [LAYER: UI] Interactive Strategic Roadmap Cockpit 2.0 (Linear & GitHub Projects Grade).
 * Features: Horizon Cards vs Compact Matrix View, Instant Search, Horizon Progress Telemetry.
 */

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  STRATEGIC_ROADMAP_MILESTONES,
  type RoadmapMilestone,
} from '../../domain/operating-principles';
import { sound } from '../../core/audio';

type CategoryFilter = 'all' | 'platform' | 'agents' | 'hard-tech' | 'culture' | 'governance';
type LayoutMode = 'cards' | 'matrix';

export function AboutRoadmapCockpit() {
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [layoutMode, setLayoutMode] = useState<LayoutMode>('cards');

  const filteredMilestones = useMemo(() => {
    let list = STRATEGIC_ROADMAP_MILESTONES;
    if (selectedCategory !== 'all') {
      list = list.filter((m) => m.category === selectedCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (m) =>
          m.title.toLowerCase().includes(q) ||
          m.summary.toLowerCase().includes(q) ||
          m.deliverables.some((d) => d.toLowerCase().includes(q)) ||
          m.category.toLowerCase().includes(q) ||
          (m.evidenceOrDestinations && m.evidenceOrDestinations.toLowerCase().includes(q))
      );
    }
    return list;
  }, [selectedCategory, searchQuery]);

  const horizon1 = filteredMilestones.filter((m) => m.horizon === 'horizon-1');
  const horizon2 = filteredMilestones.filter((m) => m.horizon === 'horizon-2');
  const horizon3 = filteredMilestones.filter((m) => m.horizon === 'horizon-3');

  const categories: { id: CategoryFilter; label: string }[] = [
    { id: 'all', label: 'ALL INITIATIVES' },
    { id: 'platform', label: 'PLATFORM & CODE' },
    { id: 'agents', label: 'AI AGENTS & MAJO' },
    { id: 'hard-tech', label: 'HARD TECH & TCG' },
    { id: 'culture', label: 'RESIDENCY & ART' },
    { id: 'governance', label: 'GOVERNANCE & HORIZON' },
  ];

  return (
    <section id="strategic-roadmap" className="bts-section" aria-labelledby="roadmap-title">
      <div className="bts-section__header">
        <div className="bts-section__eyebrow">
          <span>STRATEGIC ROADMAP // SECTION 05</span>
          <span className="bts-btn-dot" />
          <span>NOW · NEXT · THIRTY YEARS</span>
        </div>

        <h2 id="roadmap-title" className="bts-section__title">
          OUR INSTITUTIONAL ROADMAP
        </h2>

        <p className="bts-section__desc">
          Steered by long-horizon institutional health rather than short-term venture hysteria.
          Progress is tracked across three distinct horizons: grounding active tools, scaling
          autonomous residencies, and cementing a permanent sovereign institution.
        </p>
      </div>

      {/* Horizon Progress Telemetry Banner */}
      <div className="bts-roadmap-telemetry-banner">
        <div className="bts-telemetry-pill-group">
          <span className="bts-telemetry-pill bts-telemetry-pill--highlight">
            ● HORIZON 1: 5/5 GROUNDED (100%)
          </span>
          <span className="bts-telemetry-pill">
            ◐ HORIZON 2: 3 SCHEDULED (2027–2028)
          </span>
          <span className="bts-telemetry-pill">
            ✦ HORIZON 3: 30-YEAR CONTINUITY (→2056)
          </span>
        </div>

        {/* Layout Toggle */}
        <div className="bts-view-mode-toggle" role="tablist" aria-label="Roadmap Layout Mode">
          <button
            type="button"
            role="tab"
            aria-selected={layoutMode === 'cards'}
            className={`bts-view-mode-btn ${layoutMode === 'cards' ? 'bts-view-mode-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(950, 0.02);
              setLayoutMode('cards');
            }}
          >
            HORIZON CARDS
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={layoutMode === 'matrix'}
            className={`bts-view-mode-btn ${layoutMode === 'matrix' ? 'bts-view-mode-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setLayoutMode('matrix');
            }}
          >
            COMPACT MATRIX
          </button>
        </div>
      </div>

      {/* Filter Controls & Search */}
      <div className="bts-roadmap-controls">
        <div
          className="bts-roadmap-filter-group"
          role="tablist"
          aria-label="Filter roadmap milestones by domain"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={selectedCategory === cat.id}
              className={`bts-filter-btn ${selectedCategory === cat.id ? 'bts-filter-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(950, 0.02);
                setSelectedCategory(cat.id);
              }}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="bts-roadmap-search-wrap">
          <span className="bts-search-icon">🔍</span>
          <input
            type="text"
            className="bts-roadmap-search-input"
            placeholder="Search milestones (e.g. TCG, MAJO, code)..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      {/* VIEW 1: HORIZON CARDS (Default) */}
      {layoutMode === 'cards' && (
        <div className="bts-roadmap-horizons-container">
          {/* Horizon 1 */}
          {horizon1.length > 0 && (
            <div className="bts-horizon-block">
              <div className="bts-horizon-block__header">
                <span className="bts-horizon-badge">HORIZON 1 // ACTIVE GROUNDING (2026)</span>
                <span className="bts-horizon-tagline">
                  Core infrastructure, resident AI, developer clients & physical proof runs
                </span>
              </div>

              <div className="bts-milestones-grid">
                {horizon1.map((ms) => (
                  <article key={ms.id} className="bts-milestone-card">
                    <div className="bts-milestone-card__top">
                      <span className={`bts-status-chip bts-status-chip--${ms.status}`}>
                        {ms.status.toUpperCase()}
                      </span>
                      <span className="bts-milestone-time">{ms.timeframe}</span>
                    </div>

                    <h3 className="bts-milestone-card__title">{ms.title}</h3>
                    <p className="bts-milestone-card__summary">{ms.summary}</p>

                    <ul className="bts-milestone-card__delivs">
                      {ms.deliverables.map((deliv, idx) => (
                        <li key={idx} className="bts-milestone-card__deliv">
                          {deliv}
                        </li>
                      ))}
                    </ul>

                    {ms.evidenceOrDestinations && (
                      <div className="bts-milestone-card__dest">
                        <strong>EVIDENCE / DESTINATION:</strong> {ms.evidenceOrDestinations}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Horizon 2 */}
          {horizon2.length > 0 && (
            <div className="bts-horizon-block">
              <div className="bts-horizon-block__header">
                <span className="bts-horizon-badge">HORIZON 2 // SCALED PROPAGATION (2027–2028)</span>
                <span className="bts-horizon-tagline">
                  Autonomous artist residencies, commercial spinoffs & high-desert installations
                </span>
              </div>

              <div className="bts-milestones-grid">
                {horizon2.map((ms) => (
                  <article key={ms.id} className="bts-milestone-card">
                    <div className="bts-milestone-card__top">
                      <span className={`bts-status-chip bts-status-chip--${ms.status}`}>
                        {ms.status.toUpperCase()}
                      </span>
                      <span className="bts-milestone-time">{ms.timeframe}</span>
                    </div>

                    <h3 className="bts-milestone-card__title">{ms.title}</h3>
                    <p className="bts-milestone-card__summary">{ms.summary}</p>

                    <ul className="bts-milestone-card__delivs">
                      {ms.deliverables.map((deliv, idx) => (
                        <li key={idx} className="bts-milestone-card__deliv">
                          {deliv}
                        </li>
                      ))}
                    </ul>

                    {ms.evidenceOrDestinations && (
                      <div className="bts-milestone-card__dest">
                        <strong>TARGET DESTINATION:</strong> {ms.evidenceOrDestinations}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* Horizon 3 */}
          {horizon3.length > 0 && (
            <div className="bts-horizon-block">
              <div className="bts-horizon-block__header">
                <span className="bts-horizon-badge">HORIZON 3 // THIRTY-YEAR CONTINUITY (2028–2056)</span>
                <span className="bts-horizon-tagline">
                  Post-authorial creative continuity, planetary commons & sovereign endowment
                </span>
              </div>

              <div className="bts-milestones-grid">
                {horizon3.map((ms) => (
                  <article key={ms.id} className="bts-milestone-card">
                    <div className="bts-milestone-card__top">
                      <span className={`bts-status-chip bts-status-chip--${ms.status}`}>
                        {ms.status.toUpperCase()}
                      </span>
                      <span className="bts-milestone-time">{ms.timeframe}</span>
                    </div>

                    <h3 className="bts-milestone-card__title">{ms.title}</h3>
                    <p className="bts-milestone-card__summary">{ms.summary}</p>

                    <ul className="bts-milestone-card__delivs">
                      {ms.deliverables.map((deliv, idx) => (
                        <li key={idx} className="bts-milestone-card__deliv">
                          {deliv}
                        </li>
                      ))}
                    </ul>

                    {ms.evidenceOrDestinations && (
                      <div className="bts-milestone-card__dest">
                        <strong>CULTURAL HORIZON:</strong> {ms.evidenceOrDestinations}
                      </div>
                    )}
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* VIEW 2: COMPACT MATRIX VIEW (High-Density Scanning for Analysts & GPs) */}
      {layoutMode === 'matrix' && (
        <div style={{ overflowX: 'auto', marginBottom: 40 }}>
          <table className="bts-roadmap-matrix">
            <thead>
              <tr>
                <th style={{ width: '12%' }}>HORIZON</th>
                <th style={{ width: '12%' }}>STATUS</th>
                <th style={{ width: '12%' }}>TIMEFRAME</th>
                <th style={{ width: '24%' }}>INITIATIVE TITLE</th>
                <th style={{ width: '25%' }}>PRIMARY DELIVERABLES</th>
                <th style={{ width: '15%' }}>DESTINATION</th>
              </tr>
            </thead>
            <tbody>
              {filteredMilestones.map((ms) => (
                <tr key={ms.id}>
                  <td>
                    <strong style={{ color: 'var(--bts-amber)' }}>
                      {ms.horizon === 'horizon-1' ? 'H1 (Now)' : ms.horizon === 'horizon-2' ? 'H2 (Next)' : 'H3 (30-Yr)'}
                    </strong>
                  </td>
                  <td>
                    <span className={`bts-status-chip bts-status-chip--${ms.status}`}>
                      {ms.status.toUpperCase()}
                    </span>
                  </td>
                  <td>{ms.timeframe}</td>
                  <td>
                    <strong style={{ color: 'var(--bone)' }}>{ms.title}</strong>
                    <div style={{ fontSize: 11, color: 'var(--ash)', marginTop: 4 }}>
                      {ms.summary}
                    </div>
                  </td>
                  <td>
                    <ul style={{ margin: 0, paddingLeft: 16 }}>
                      {ms.deliverables.map((d, i) => (
                        <li key={i}>{d}</li>
                      ))}
                    </ul>
                  </td>
                  <td>{ms.evidenceOrDestinations || 'In-House'}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* Stakeholder Action Callout */}
      <div
        style={{
          marginTop: 60,
          background: 'rgba(16, 18, 15, 0.9)',
          border: '1px solid var(--bts-card-border-gold)',
          borderRadius: 8,
          padding: 32,
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 24,
          flexWrap: 'wrap',
        }}
      >
        <div>
          <h3
            style={{
              font: '800 24px/1.1 var(--display)',
              margin: '0 0 8px',
              textTransform: 'uppercase',
              color: 'var(--bone)',
            }}
          >
            ENGAGE WITH THE EXECUTIVE OFFICE
          </h3>
          <p
            style={{
              font: '400 14px/1.5 var(--sans)',
              margin: 0,
              color: 'var(--silver)',
              maxWidth: '60ch',
            }}
          >
            Whether you are a General Partner, institutional curator, patron, or technical builder,
            our PGP-verified desk and synthetic archivist MAJO are open for sovereign discussions.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
          <Link
            href="/contact"
            className="bts-cta-btn bts-cta-btn--primary"
            onClick={() => sound.playClick(1000, 0.02)}
          >
            DISPATCH INQUIRY →
          </Link>
          <Link
            href="/code"
            className="bts-cta-btn bts-cta-btn--secondary"
            onClick={() => sound.playClick(1050, 0.02)}
          >
            EXPLORE CODE CLIENT →
          </Link>
        </div>
      </div>
    </section>
  );
}
