'use client';

/** [LAYER: UI] CharterMobileDock: High-performance mobile bottom quick-access dock */

import React, { useState } from 'react';
import type { CharterArticle } from '../../domain/charter';
import { sound } from '../../core/audio';

interface CharterMobileDockProps {
  articles: CharterArticle[];
  activeSection: string;
  scrollProgress: number;
  onScrollTo: (id: string) => void;
}

export function CharterMobileDock({
  articles,
  activeSection,
  scrollProgress,
  onScrollTo,
}: CharterMobileDockProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (id: string) => {
    sound.playClick(900, 0.02);
    setIsOpen(false);
    onScrollTo(id);
  };

  const activeArticle = articles.find((a) => a.id === activeSection);

  return (
    <div className="charter-mobile-dock" role="region" aria-label="Mobile Charter Navigation">
      <div className="dock-bar">
        <button
          type="button"
          className="dock-trigger"
          onClick={() => {
            sound.playClick(1000, 0.02);
            setIsOpen(!isOpen);
          }}
          aria-expanded={isOpen}
          aria-label="Toggle Charter table of contents"
        >
          <span className="dock-status-led" />
          <span className="dock-title">
            {activeArticle ? `ART ${activeArticle.roman} // ${activeArticle.shortLabel}` : 'DOC-003 // CHARTER'}
          </span>
          <span className="dock-chevron">{isOpen ? '▼' : '▲'}</span>
        </button>

        <div className="dock-progress-pill">
          <span>{Math.round(scrollProgress)}%</span>
        </div>
      </div>

      {isOpen && (
        <div className="dock-drawer" role="menu">
          <div className="drawer-header">
            <span>CHARTER CONTENTS // 10 ARTICLES</span>
            <button
              type="button"
              className="drawer-close"
              onClick={() => setIsOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="drawer-list">
            <button
              type="button"
              className={`drawer-item ${activeSection === 'preamble' ? 'drawer-item--active' : ''}`}
              onClick={() => handleSelect('preamble')}
            >
              <span className="drawer-item-roman">PR</span>
              <span className="drawer-item-title">Preamble & Conditions</span>
            </button>

            {articles.map((art) => (
              <button
                key={art.id}
                type="button"
                className={`drawer-item ${activeSection === art.id ? 'drawer-item--active' : ''}`}
                onClick={() => handleSelect(art.id)}
              >
                <span className="drawer-item-roman">{art.roman}</span>
                <span className="drawer-item-title">{art.title}</span>
              </button>
            ))}

            <button
              type="button"
              className={`drawer-item ${
                activeSection === 'institutional-covenant' ? 'drawer-item--active' : ''
              }`}
              onClick={() => handleSelect('institutional-covenant')}
            >
              <span className="drawer-item-roman">COV</span>
              <span className="drawer-item-title">The Institutional Covenant</span>
            </button>

            <button
              type="button"
              className={`drawer-item ${
                activeSection === 'final-declaration' ? 'drawer-item--active' : ''
              }`}
              onClick={() => handleSelect('final-declaration')}
            >
              <span className="drawer-item-roman">END</span>
              <span className="drawer-item-title">Final Declaration</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
