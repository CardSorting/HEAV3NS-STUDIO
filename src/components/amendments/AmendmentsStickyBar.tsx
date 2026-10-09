'use client';

/** [LAYER: UI] AmendmentsStickyBar: Apple / Stripe-style Sticky Reading Context Bar with Scrollspy & Lenses */

import React from 'react';
import type { ViewMode } from './DoctrineSearchCockpit';
import { AMENDMENTS } from '../../domain/amendments';
import { sound } from '../../core/audio';

interface AmendmentsStickyBarProps {
  isVisible: boolean;
  activeSection: string;
  viewMode: ViewMode;
  onSelectViewMode: (mode: ViewMode) => void;
  scrollProgress: number;
  onOpenCommandPalette: () => void;
  onOpenCitation: () => void;
  onOpenShortcuts: () => void;
  onToggleFocusMode: () => void;
  isFocusMode: boolean;
  onCycleTypography: () => void;
  typographyScale: 'standard' | 'comfortable' | 'spacious';
  isAudioEnabled: boolean;
  onToggleAudio: () => void;
  onScrollToTop: () => void;
}

export function AmendmentsStickyBar({
  isVisible,
  activeSection,
  viewMode,
  onSelectViewMode,
  scrollProgress,
  onOpenCommandPalette,
  onOpenCitation,
  onOpenShortcuts,
  onToggleFocusMode,
  isFocusMode,
  onCycleTypography,
  typographyScale,
  isAudioEnabled,
  onToggleAudio,
  onScrollToTop,
}: AmendmentsStickyBarProps) {
  if (!isVisible && !isFocusMode) return null;

  // Resolve active section label
  let sectionLabel = 'OVERVIEW';
  let sectionColor = 'var(--bone)';

  if (activeSection === 'amendment-1') {
    sectionLabel = 'CODEX I ∕∕ CONCENTRATED GRAVITY';
    sectionColor = 'var(--acid)';
  } else if (activeSection === 'amendment-2') {
    sectionLabel = 'CODEX II ∕∕ MANIFESTED AGENCY';
    sectionColor = 'var(--cyan)';
  } else if (activeSection === 'amendment-3') {
    sectionLabel = 'CODEX III ∕∕ INSTITUTIONAL IDENTITY';
    sectionColor = 'var(--amber)';
  } else {
    // Find matching article across all 3 amendments
    for (const amd of AMENDMENTS) {
      const art = amd.articles.find((a) => a.id === activeSection);
      if (art) {
        sectionLabel = `AMD ${amd.number} ∕∕ ART. ${art.roman}: ${art.shortLabel.toUpperCase()}`;
        sectionColor =
          amd.slug === '1'
            ? 'var(--acid)'
            : amd.slug === '2'
            ? 'var(--cyan)'
            : 'var(--amber)';
        break;
      }
    }
  }

  return (
    <div
      className={`amendments-sticky-bar ${isFocusMode ? 'amendments-sticky-bar--focus' : ''}`}
      role="toolbar"
      aria-label="Amendments Reading Context Bar"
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
            <span className="sticky-bar-doc-tag">DOC-002</span>
          </button>
          <span className="sticky-bar-sep">∕</span>
          <span
            className="sticky-bar-section-title"
            style={{ color: sectionColor }}
            title={sectionLabel}
          >
            {sectionLabel}
          </span>
        </div>

        {/* Center: Quick Codex Switcher Pills (Desktop & Tablet) */}
        {!isFocusMode && (
          <div className="sticky-bar-lenses" role="tablist" aria-label="Codex Lens">
            <button
              role="tab"
              aria-selected={viewMode === 'all'}
              type="button"
              className={`sticky-lens-pill ${viewMode === 'all' ? 'sticky-lens-pill--active' : ''}`}
              onClick={() => {
                sound.playClick(900, 0.02);
                onSelectViewMode('all');
              }}
              title="Continuous View (17 Articles)"
            >
              <span>ALL</span>
              <span className="pill-count">17</span>
            </button>
            <button
              role="tab"
              aria-selected={viewMode === 'amendment-1'}
              type="button"
              className={`sticky-lens-pill sticky-lens-pill--one ${viewMode === 'amendment-1' ? 'sticky-lens-pill--active' : ''}`}
              onClick={() => {
                sound.playClick(950, 0.02);
                onSelectViewMode('amendment-1');
              }}
              title="Filter Codex I: Concentrated Gravity"
            >
              <span>Ⅰ GRAVITY</span>
              <span className="pill-count">5</span>
            </button>
            <button
              role="tab"
              aria-selected={viewMode === 'amendment-2'}
              type="button"
              className={`sticky-lens-pill sticky-lens-pill--two ${viewMode === 'amendment-2' ? 'sticky-lens-pill--active' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                onSelectViewMode('amendment-2');
              }}
              title="Filter Codex II: Manifested Agency"
            >
              <span>Ⅱ AGENCY</span>
              <span className="pill-count">6</span>
            </button>
            <button
              role="tab"
              aria-selected={viewMode === 'amendment-3'}
              type="button"
              className={`sticky-lens-pill sticky-lens-pill--three ${viewMode === 'amendment-3' ? 'sticky-lens-pill--active' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                onSelectViewMode('amendment-3');
              }}
              title="Filter Codex III: Institutional Identity"
            >
              <span>Ⅲ IDENTITY</span>
              <span className="pill-count">6</span>
            </button>
          </div>
        )}

        {/* Right: Actions & Progress Metric */}
        <div className="sticky-bar-right">
          <span className="sticky-bar-progress">{Math.round(scrollProgress)}%</span>

          {/* Spotlight Palette Button */}
          <button
            type="button"
            className="sticky-action-btn"
            onClick={onOpenCommandPalette}
            title="Open Spotlight Command Palette (⌘K or /)"
            aria-label="Open Spotlight Command Palette"
          >
            <span>⌘K</span>
          </button>

          {/* Citation Generator */}
          <button
            type="button"
            className="sticky-action-btn"
            onClick={onOpenCitation}
            title="Generate Legal & Academic Citation (C)"
            aria-label="Generate Citation"
          >
            <span>⚖</span>
          </button>

          {/* Focus / Zen Reading Mode Toggle */}
          <button
            type="button"
            className={`sticky-action-btn ${isFocusMode ? 'sticky-action-btn--active' : ''}`}
            onClick={onToggleFocusMode}
            title={isFocusMode ? 'Exit Focus Mode (F)' : 'Enter Distraction-Free Focus Mode (F)'}
            aria-label="Toggle Focus Reading Mode"
          >
            <span>⛶</span>
          </button>

          {/* Typography Density Cycle */}
          <button
            type="button"
            className="sticky-action-btn"
            onClick={onCycleTypography}
            title={`Reading Density: ${typographyScale.toUpperCase()} (T)`}
            aria-label="Cycle Reading Typography"
          >
            <span style={{ fontSize: '11px', letterSpacing: '-0.5px' }}>
              {typographyScale === 'standard' ? 'A' : typographyScale === 'comfortable' ? 'A+' : 'A++'}
            </span>
          </button>

          {/* Audio Synthesizer Toggle */}
          <button
            type="button"
            className={`sticky-action-btn ${isAudioEnabled ? 'sticky-action-btn--audio-on' : ''}`}
            onClick={onToggleAudio}
            title={isAudioEnabled ? 'Mute Audio Synthesizer (M)' : 'Enable Audio Feedback (M)'}
            aria-label="Toggle Audio Synthesizer"
          >
            <span>{isAudioEnabled ? '🔊' : '🔇'}</span>
          </button>

          {/* Keyboard Shortcuts Guide */}
          <button
            type="button"
            className="sticky-action-btn"
            onClick={onOpenShortcuts}
            title="Keyboard Shortcuts Guide (?)"
            aria-label="Keyboard Shortcuts"
          >
            <span>?</span>
          </button>

          {/* Scroll to Top */}
          <button
            type="button"
            className="sticky-action-btn sticky-action-btn--top"
            onClick={onScrollToTop}
            title="Scroll to Top (↑)"
            aria-label="Scroll to top"
          >
            <span>↑</span>
          </button>
        </div>
      </div>
    </div>
  );
}
