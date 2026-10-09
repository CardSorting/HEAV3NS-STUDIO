'use client';

/** [LAYER: UI] CharterOutlineRail: Sticky sidebar rail for rapid section jumping & category lenses */

import React from 'react';
import type { CharterArticle, CharterCategory } from '../../domain/charter';
import { sound } from '../../core/audio';

interface CharterOutlineRailProps {
  articles: CharterArticle[];
  activeSection: string;
  activeCategory: string;
  onSelectCategory: (category: 'all' | CharterCategory) => void;
  onScrollTo: (id: string) => void;
}

export function CharterOutlineRail({
  articles,
  activeSection,
  activeCategory,
  onSelectCategory,
  onScrollTo,
}: CharterOutlineRailProps) {
  return (
    <aside className="charter-outline-rail" aria-label="Charter Outline Navigation">
      <div className="rail-head">
        <div className="rail-doc-badge">
          <span className="rail-doc-id">DOC-003</span>
          <span className="rail-doc-title">CHARTER</span>
        </div>
        <span className="rail-subtitle">PARTNERSHIPS & ARTISTS</span>
      </div>

      {/* Quick Category Filter Pills in Rail */}
      <div className="rail-filters" role="group" aria-label="Filter by Policy Lens">
        <span className="rail-filter-heading">FOCUS LENS:</span>
        <div className="rail-filter-buttons">
          <button
            type="button"
            className={`rail-filter-btn ${activeCategory === 'all' ? 'rail-filter-btn--active' : ''}`}
            onClick={() => onSelectCategory('all')}
          >
            ALL (10)
          </button>
          <button
            type="button"
            className={`rail-filter-btn ${activeCategory === 'partnerships' ? 'rail-filter-btn--active' : ''}`}
            onClick={() => onSelectCategory('partnerships')}
          >
            PARTNERSHIPS (3)
          </button>
          <button
            type="button"
            className={`rail-filter-btn ${activeCategory === 'artist-policy' ? 'rail-filter-btn--active' : ''}`}
            onClick={() => onSelectCategory('artist-policy')}
          >
            ARTISTS (5)
          </button>
          <button
            type="button"
            className={`rail-filter-btn ${activeCategory === 'conduct' ? 'rail-filter-btn--active' : ''}`}
            onClick={() => onSelectCategory('conduct')}
          >
            CONDUCT (5)
          </button>
        </div>
      </div>

      {/* Outline Tree */}
      <nav className="rail-nav" aria-label="Table of Contents">
        <div className="rail-group">
          <span className="rail-group-label">PRELIMINARY</span>
          <button
            type="button"
            className={`rail-item ${activeSection === 'preamble' ? 'rail-item--active' : ''}`}
            onClick={() => onScrollTo('preamble')}
          >
            <span className="rail-item-roman">PR</span>
            <span className="rail-item-text">Preamble & Mandate</span>
          </button>
        </div>

        <div className="rail-group">
          <span className="rail-group-label">ARTICLES ({articles.length})</span>
          {articles.map((art) => (
            <button
              key={art.id}
              type="button"
              className={`rail-item ${activeSection === art.id ? 'rail-item--active' : ''}`}
              onClick={() => onScrollTo(art.id)}
              title={`Article ${art.roman} — ${art.title}`}
            >
              <span className="rail-item-roman">{art.roman}</span>
              <span className="rail-item-text">{art.shortLabel}</span>
            </button>
          ))}
        </div>

        <div className="rail-group">
          <span className="rail-group-label">CONVERGENCE</span>
          <button
            type="button"
            className={`rail-item ${
              activeSection === 'institutional-covenant' ? 'rail-item--active' : ''
            }`}
            onClick={() => onScrollTo('institutional-covenant')}
          >
            <span className="rail-item-roman">COV</span>
            <span className="rail-item-text">The Covenant</span>
          </button>
          <button
            type="button"
            className={`rail-item ${
              activeSection === 'final-declaration' ? 'rail-item--active' : ''
            }`}
            onClick={() => onScrollTo('final-declaration')}
          >
            <span className="rail-item-roman">END</span>
            <span className="rail-item-text">Final Declaration</span>
          </button>
        </div>
      </nav>
    </aside>
  );
}
