'use client';

/** [LAYER: UI] Mobile Fast Article Jump Dock & Drawer */

import React, { useState } from 'react';
import { AMENDMENT_I, AMENDMENT_II, AMENDMENT_III } from '../../domain/amendments';
import { sound } from '../../core/audio';

interface AmendmentsMobileDockProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

export function AmendmentsMobileDock({ activeSection, onNavigate }: AmendmentsMobileDockProps) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => {
    sound.playClick(900, 0.02);
    setIsOpen(!isOpen);
  };

  const handleSelect = (id: string) => {
    sound.playClick(1000, 0.02);
    setIsOpen(false);
    onNavigate(id);
  };

  return (
    <>
      {/* Floating Bottom Bar for Mobile */}
      <div className="amendments-mobile-dock" aria-label="Mobile quick article jump">
        <button
          type="button"
          className="mobile-dock-btn"
          onClick={toggle}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
        >
          <span className="dock-icon">📑</span>
          <span className="dock-label">JUMP TO ARTICLE (17)</span>
          <span className="dock-chevron">{isOpen ? '▼' : '▲'}</span>
        </button>
      </div>

      {/* Slide-up Drawer Modal */}
      {isOpen && (
        <div
          className="mobile-dock-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Article Directory"
          onClick={toggle}
        >
          <div
            className="mobile-dock-drawer"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-header">
              <span className="drawer-title">INSTITUTIONAL DOCTRINE OUTLINE</span>
              <button
                type="button"
                className="drawer-close"
                onClick={toggle}
                aria-label="Close outline"
              >
                ✕
              </button>
            </div>

            <div className="drawer-content">
              {/* Amendment I */}
              <div className="drawer-section">
                <button
                  type="button"
                  className="drawer-sec-title"
                  onClick={() => handleSelect('amendment-1')}
                >
                  <span className="sec-tag">AMD 01</span>
                  <span>THE REBELLION AGAINST CONCENTRATED GRAVITY</span>
                </button>
                <div className="drawer-items-grid">
                  {AMENDMENT_I.articles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      className={`drawer-art-btn ${activeSection === art.id ? 'drawer-art-btn--active' : ''}`}
                      onClick={() => handleSelect(art.id)}
                    >
                      <span className="art-btn-num">{art.roman}</span>
                      <span className="art-btn-title">{art.shortLabel}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amendment II */}
              <div className="drawer-section drawer-section--two">
                <button
                  type="button"
                  className="drawer-sec-title"
                  onClick={() => handleSelect('amendment-2')}
                >
                  <span className="sec-tag">AMD 02</span>
                  <span>THE DOCTRINE OF MANIFESTED AGENCY</span>
                </button>
                <div className="drawer-items-grid">
                  {AMENDMENT_II.articles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      className={`drawer-art-btn drawer-art-btn--two ${activeSection === art.id ? 'drawer-art-btn--active' : ''}`}
                      onClick={() => handleSelect(art.id)}
                    >
                      <span className="art-btn-num">{art.roman}</span>
                      <span className="art-btn-title">{art.shortLabel}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Amendment III */}
              <div className="drawer-section drawer-section--three">
                <button
                  type="button"
                  className="drawer-sec-title"
                  onClick={() => handleSelect('amendment-3')}
                >
                  <span className="sec-tag">AMD 03</span>
                  <span>THE INTEGRITY OF INSTITUTIONAL IDENTITY</span>
                </button>
                <div className="drawer-items-grid">
                  {AMENDMENT_III.articles.map((art) => (
                    <button
                      key={art.id}
                      type="button"
                      className={`drawer-art-btn drawer-art-btn--three ${activeSection === art.id ? 'drawer-art-btn--active' : ''}`}
                      onClick={() => handleSelect(art.id)}
                    >
                      <span className="art-btn-num">{art.roman}</span>
                      <span className="art-btn-title">{art.shortLabel}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
