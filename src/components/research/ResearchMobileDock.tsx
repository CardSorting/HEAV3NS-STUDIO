'use client';

/** [LAYER: UI] ResearchMobileDock:
 * Tactile bottom docking controls for mobile readers.
 * Fast one-thumb access to views, typography, citation, and downloads.
 */

import React from 'react';
import { sound } from '../../core/audio';

interface ResearchMobileDockProps {
  onOpenPalette: () => void;
  onOpenCitation: () => void;
  onToggleSettings: () => void;
  onToggleZenMode: () => void;
  isZenMode: boolean;
  onDownloadDocx: () => void;
  onScrollToTop: () => void;
}

export function ResearchMobileDock({
  onOpenPalette,
  onOpenCitation,
  onToggleSettings,
  onToggleZenMode,
  isZenMode,
  onDownloadDocx,
  onScrollToTop,
}: ResearchMobileDockProps) {
  return (
    <nav className="research-mobile-dock" aria-label="Mobile Reading Dock">
      <button
        type="button"
        className="mobile-dock-btn"
        onClick={() => {
          sound.playClick(1000, 0.02);
          onOpenPalette();
        }}
        title="Open Index & Command Menu"
      >
        <span>📑</span>
        <span>MENU</span>
      </button>

      <button
        type="button"
        className="mobile-dock-btn"
        onClick={() => {
          sound.playClick(1050, 0.02);
          onToggleSettings();
        }}
        title="Reader Typography & Paper Tone"
      >
        <span>Aa</span>
        <span>STYLE</span>
      </button>

      <button
        type="button"
        className="mobile-dock-btn"
        onClick={() => {
          sound.playClick(1050, 0.02);
          onOpenCitation();
        }}
        title="Generate Academic Citation"
      >
        <span>📋</span>
        <span>CITE</span>
      </button>

      <button
        type="button"
        className={`mobile-dock-btn ${isZenMode ? 'mobile-dock-btn--active' : ''}`}
        onClick={() => {
          sound.playClick(1100, 0.02);
          onToggleZenMode();
        }}
        title="Toggle Zen Focus Mode"
      >
        <span>👁</span>
        <span>ZEN</span>
      </button>

      <button
        type="button"
        className="mobile-dock-btn"
        style={{ color: 'var(--acid)' }}
        onClick={() => {
          sound.playClick(1200, 0.02);
          onDownloadDocx();
        }}
        title="Download Working Paper"
      >
        <span>📥</span>
        <span>GET</span>
      </button>

      <button
        type="button"
        className="mobile-dock-btn"
        onClick={() => {
          sound.playClick(1150, 0.02);
          onScrollToTop();
        }}
        title="Scroll to Top"
      >
        <span>▲</span>
        <span>TOP</span>
      </button>
    </nav>
  );
}
