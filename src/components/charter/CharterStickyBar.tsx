'use client';

/** [LAYER: UI] CharterStickyBar: Apple/Stripe-style Sticky Reading Context Bar with Scrollspy & Lenses */

import React from 'react';
import type { CharterArticle, CharterCategory } from '../../domain/charter';
import { CHARTER_CATEGORIES } from '../../domain/charter';
import { sound } from '../../core/audio';

interface CharterStickyBarProps {
  isVisible: boolean;
  activeSection: string;
  articles: CharterArticle[];
  selectedCategory: 'all' | CharterCategory;
  onSelectCategory: (category: 'all' | CharterCategory) => void;
  scrollProgress: number;
  onOpenCommandPalette: () => void;
  onOpenCitation: () => void;
  onOpenShortcuts: () => void;
  onToggleZenMode: () => void;
  isZenMode: boolean;
  onScrollToTop: () => void;
}

export function CharterStickyBar({
  isVisible,
  activeSection,
  articles,
  selectedCategory,
  onSelectCategory,
  scrollProgress,
  onOpenCommandPalette,
  onOpenCitation,
  onOpenShortcuts,
  onToggleZenMode,
  isZenMode,
  onScrollToTop,
}: CharterStickyBarProps) {
  if (!isVisible && !isZenMode) return null;

  const currentArticle = articles.find((a) => a.id === activeSection);
  let sectionLabel = 'OVERVIEW';
  if (activeSection === 'preamble') sectionLabel = 'PREAMBLE // CONDITIONS';
  else if (activeSection === 'institutional-covenant') sectionLabel = 'COVENANT';
  else if (activeSection === 'final-declaration') sectionLabel = 'FINAL DECLARATION';
  else if (currentArticle)
    sectionLabel = `ART. ${currentArticle.roman} // ${currentArticle.shortLabel.toUpperCase()}`;

  return (
    <div
      className={`charter-sticky-bar ${isZenMode ? 'charter-sticky-bar--zen' : ''}`}
      role="toolbar"
      aria-label="Reading Context Bar"
    >
      <div className="sticky-bar-inner">
        {/* Left: Document Breadcrumb & Current Section Indicator */}
        <div className="sticky-bar-left">
          <button
            type="button"
            className="sticky-bar-back-top"
            onClick={onScrollToTop}
            title="Scroll to top of document"
          >
            <span className="sticky-bar-dot" />
            <span className="sticky-bar-doc-tag">DOC-003</span>
          </button>
          <span className="sticky-bar-sep">∕</span>
          <span className="sticky-bar-section-title" title={sectionLabel}>
            {sectionLabel}
          </span>
        </div>

        {/* Center: Quick Lens Switcher Pills (Desktop & Tablet) */}
        {!isZenMode && (
          <div className="sticky-bar-lenses" role="tablist" aria-label="Policy Lens">
            {CHARTER_CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  className={`sticky-lens-pill ${isActive ? 'sticky-lens-pill--active' : ''}`}
                  onClick={() => {
                    sound.playClick(950, 0.02);
                    onSelectCategory(cat.id as 'all' | CharterCategory);
                  }}
                  title={cat.description}
                >
                  <span>{cat.id === 'all' ? 'ALL' : cat.id.toUpperCase().replace('-', ' ')}</span>
                  <span className="pill-count">{cat.count}</span>
                </button>
              );
            })}
          </div>
        )}

        {/* Right: Actions & Progress Metric */}
        <div className="sticky-bar-right">
          <div className="sticky-bar-progress" title={`${Math.round(scrollProgress)}% read`}>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${scrollProgress}%` }} />
            </div>
            <span className="progress-text">{Math.round(scrollProgress)}%</span>
          </div>

          {/* Command Palette Trigger */}
          <button
            type="button"
            className="sticky-action-btn sticky-action-btn--search"
            onClick={onOpenCommandPalette}
            title="Open Command Palette (⌘K or /)"
            aria-label="Open Command Palette"
          >
            <span>⌘K</span>
          </button>

          {/* Citation Generator */}
          <button
            type="button"
            className="sticky-action-btn"
            onClick={onOpenCitation}
            title="Generate Legal / Academic Citation"
            aria-label="Generate Citation"
          >
            <span>CITE ⚖️</span>
          </button>

          {/* Zen Focus Mode Toggle */}
          <button
            type="button"
            className={`sticky-action-btn ${isZenMode ? 'sticky-action-btn--active' : ''}`}
            onClick={onToggleZenMode}
            title={isZenMode ? 'Exit Zen Focus Mode (F)' : 'Enter Zen Focus Mode (F)'}
            aria-label="Toggle Zen Focus Mode"
          >
            <span>{isZenMode ? 'EXIT ZEN' : 'ZEN 👁️'}</span>
          </button>

          {/* Keyboard Shortcuts Trigger */}
          <button
            type="button"
            className="sticky-action-btn sticky-action-btn--kbd"
            onClick={onOpenShortcuts}
            title="Keyboard Shortcuts (?)"
            aria-label="Keyboard Shortcuts"
          >
            <span>?</span>
          </button>
        </div>
      </div>
    </div>
  );
}
