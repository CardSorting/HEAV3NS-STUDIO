'use client';

/** [LAYER: UI] Sticky Table of Contents & Outline Rail: Mirrors Linear Method, Stripe Docs */

import React from 'react';
import { AMENDMENT_I, AMENDMENT_II, AMENDMENT_III } from '../../domain/amendments';
import { sound } from '../../core/audio';

interface AmendmentsOutlineRailProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function AmendmentsOutlineRail({ activeSection, onNavigate }: AmendmentsOutlineRailProps) {
  const handleClick = (id: string) => {
    sound.playClick(950, 0.02);
    onNavigate(id);
  };

  return (
    <aside className="amendments-outline-rail" aria-label="Doctrine Outline & Table of Contents">
      <div className="outline-rail-header">
        <span className="outline-rail-tag">OUTLINE</span>
        <code className="outline-rail-code">DOC-002</code>
      </div>

      <div className="outline-rail-scroll">
        {/* Amendment I Group */}
        <div className="outline-group">
          <button
            type="button"
            className={`outline-group__title ${activeSection === 'amendment-1' ? 'outline-group__title--active' : ''}`}
            onClick={() => handleClick('amendment-1')}
          >
            <span className="outline-num">01</span>
            <span className="outline-label">AMENDMENT I</span>
          </button>
          <ul className="outline-sublist">
            {AMENDMENT_I.articles.map((art) => (
              <li key={art.id}>
                <button
                  type="button"
                  className={`outline-item ${activeSection === art.id ? 'outline-item--active' : ''}`}
                  onClick={() => handleClick(art.id)}
                  aria-current={activeSection === art.id ? 'location' : undefined}
                >
                  <span className="art-roman">{art.roman}</span>
                  <span className="art-label">{art.shortLabel}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Amendment II Group */}
        <div className="outline-group outline-group--two">
          <button
            type="button"
            className={`outline-group__title ${activeSection === 'amendment-2' ? 'outline-group__title--active' : ''}`}
            onClick={() => handleClick('amendment-2')}
          >
            <span className="outline-num">02</span>
            <span className="outline-label">AMENDMENT II</span>
          </button>
          <ul className="outline-sublist">
            {AMENDMENT_II.articles.map((art) => (
              <li key={art.id}>
                <button
                  type="button"
                  className={`outline-item outline-item--two ${activeSection === art.id ? 'outline-item--active' : ''}`}
                  onClick={() => handleClick(art.id)}
                  aria-current={activeSection === art.id ? 'location' : undefined}
                >
                  <span className="art-roman">{art.roman}</span>
                  <span className="art-label">{art.shortLabel}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Amendment III Group */}
        <div className="outline-group outline-group--three">
          <button
            type="button"
            className={`outline-group__title ${activeSection === 'amendment-3' ? 'outline-group__title--active' : ''}`}
            onClick={() => handleClick('amendment-3')}
          >
            <span className="outline-num">03</span>
            <span className="outline-label">AMENDMENT III</span>
          </button>
          <ul className="outline-sublist">
            {AMENDMENT_III.articles.map((art) => (
              <li key={art.id}>
                <button
                  type="button"
                  className={`outline-item outline-item--three ${activeSection === art.id ? 'outline-item--active' : ''}`}
                  onClick={() => handleClick(art.id)}
                  aria-current={activeSection === art.id ? 'location' : undefined}
                >
                  <span className="art-roman">{art.roman}</span>
                  <span className="art-label">{art.shortLabel}</span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </aside>
  );
}
