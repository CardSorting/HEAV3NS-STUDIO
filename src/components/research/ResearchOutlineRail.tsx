'use client';

/** [LAYER: UI] ResearchOutlineRail:
 * World-class sidebar Table of Contents with section progress dots,
 * reading time remaining estimation, and live scroll-spy tracking.
 */

import React, { useMemo } from 'react';
import type { ResearchSection, ResearchPaper } from '../../domain/research-papers';
import { sound } from '../../core/audio';

interface ResearchOutlineRailProps {
  paper: ResearchPaper;
  sections: ResearchSection[];
  activeSection: string;
  searchFilter: string;
  onSearchChange: (q: string) => void;
  onScrollTo: (id: string) => void;
}

export function ResearchOutlineRail({
  paper,
  sections,
  activeSection,
  searchFilter,
  onSearchChange,
  onScrollTo,
}: ResearchOutlineRailProps) {
  // Calculate remaining reading time based on active section index
  const activeIndex = useMemo(() => {
    if (activeSection === 'abstract') return 0;
    const idx = sections.findIndex((s) => s.id === activeSection);
    return idx >= 0 ? idx + 1 : 0;
  }, [activeSection, sections]);

  const estimatedMinutesRemaining = useMemo(() => {
    const totalSteps = sections.length + 1;
    const remainingFraction = Math.max(0, (totalSteps - activeIndex) / totalSteps);
    return Math.max(1, Math.round(paper.readingTimeMinutes * remainingFraction));
  }, [activeIndex, sections.length, paper.readingTimeMinutes]);

  const allItems = useMemo(() => {
    return [
      { id: 'abstract', number: '§', label: 'Abstract' },
      ...sections.map((s) => ({
        id: s.id,
        number: s.number ? `${s.number}.` : '§',
        label: s.shortLabel,
      })),
      { id: 'attribution', number: '※', label: 'Attribution Notice' },
    ];
  }, [sections]);

  const handleNextSection = () => {
    sound.playClick(1050, 0.02);
    const curr = allItems.findIndex((item) => item.id === activeSection);
    if (curr >= 0 && curr < allItems.length - 1) {
      onScrollTo(allItems[curr + 1].id);
    }
  };

  const handlePrevSection = () => {
    sound.playClick(1050, 0.02);
    const curr = allItems.findIndex((item) => item.id === activeSection);
    if (curr > 0) {
      onScrollTo(allItems[curr - 1].id);
    }
  };

  return (
    <aside className="research-outline-rail" aria-label="Paper Outline and Reading Progress">
      {/* Rail Head Stats */}
      <div className="rail-head-card">
        <div className="rail-badge-box">
          <span className="rail-serial-pill">{paper.serial} // REGISTER</span>
          <span className="rail-meta-stat">{estimatedMinutesRemaining} MIN REMAINING</span>
        </div>

        {/* Quick Prev / Next Jump Buttons */}
        <div className="rail-quick-jumps">
          <button
            type="button"
            className="rail-jump-btn"
            onClick={handlePrevSection}
            title="Previous Section (K)"
          >
            ↑ Prev
          </button>
          <button
            type="button"
            className="rail-jump-btn"
            onClick={handleNextSection}
            title="Next Section (J)"
          >
            Next ↓
          </button>
        </div>
      </div>

      {/* Filter Section Input with Clear Button */}
      <div className="rail-search-container">
        <input
          type="search"
          className="rail-search-input"
          placeholder="Filter sections... (/)"
          value={searchFilter}
          onChange={(e) => onSearchChange(e.target.value)}
          aria-label="Filter sections"
        />
        {searchFilter && (
          <button
            type="button"
            className="rail-search-clear-btn"
            onClick={() => onSearchChange('')}
            aria-label="Clear filter"
          >
            ✕
          </button>
        )}
      </div>

      {/* Navigation Tree with Progress Track */}
      <nav className="rail-nav-tree" aria-label="Table of Contents">
        {allItems.map((item, idx) => {
          const isActive = activeSection === item.id;
          const isPassed = activeIndex > idx;

          return (
            <button
              key={item.id}
              type="button"
              className={`rail-nav-item ${isActive ? 'rail-nav-item--active' : ''} ${isPassed ? 'rail-nav-item--passed' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                onScrollTo(item.id);
              }}
            >
              <span className="rail-item-left">
                <span
                  className={`rail-item-dot ${isActive ? 'rail-item-dot--active' : ''} ${isPassed ? 'rail-item-dot--passed' : ''}`}
                  aria-hidden="true"
                />
                <span className="rail-nav-num">{item.number}</span>
                <span className="rail-nav-label">{item.label}</span>
              </span>
              {isActive && <span className="rail-active-indicator" aria-hidden="true">◀</span>}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
