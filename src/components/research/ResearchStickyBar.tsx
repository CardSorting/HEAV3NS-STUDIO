'use client';

/** [LAYER: UI] ResearchStickyBar:
 * World-class sticky reading HUD appearing on scroll with active section tracking,
 * typography settings toggle, citation generator, and PDF print trigger.
 */

import React from 'react';
import type { ResearchPaper } from '../../domain/research-papers';
import { sound } from '../../core/audio';

interface ResearchStickyBarProps {
  paper: ResearchPaper;
  activeSectionTitle?: string;
  visible: boolean;
  scrollProgress: number;
  onOpenCitation: () => void;
  onOpenPalette: () => void;
  onToggleSettings: () => void;
  onToggleZenMode: () => void;
  isZenMode: boolean;
  onPrintPdf: () => void;
  onScrollToTop: () => void;
  onDownloadDocx: () => void;
}

export function ResearchStickyBar({
  paper,
  activeSectionTitle = 'Intent-Driven Development',
  visible,
  scrollProgress,
  onOpenCitation,
  onOpenPalette,
  onToggleSettings,
  onToggleZenMode,
  isZenMode,
  onPrintPdf,
  onScrollToTop,
  onDownloadDocx,
}: ResearchStickyBarProps) {
  return (
    <aside
      className={`research-sticky-bar ${visible ? 'research-sticky-bar--visible' : ''}`}
      aria-label="Reading Controls"
    >
      <div className="sticky-left-cluster">
        <span className="sticky-paper-tag">{paper.serial}</span>
        <span className="sticky-slash">/</span>
        <span className="sticky-paper-title" title={activeSectionTitle}>
          {activeSectionTitle}
        </span>
      </div>

      <div className="sticky-right-cluster">
        <span className="sticky-progress-text" aria-label="Reading progress">
          {Math.round(scrollProgress)}%
        </span>

        {/* Reader Typography Settings */}
        <button
          type="button"
          className="research-action-btn"
          style={{ padding: '4px 10px', fontSize: 10 }}
          title="Reader Typography Settings (T)"
          onClick={() => {
            sound.playClick(1000, 0.02);
            onToggleSettings();
          }}
        >
          <span>Aa</span>
          <span className="btn-badge">STYLE</span>
        </button>

        {/* Command Menu */}
        <button
          type="button"
          className="research-action-btn"
          style={{ padding: '4px 10px', fontSize: 10 }}
          title="Command Menu (⌘K or /)"
          onClick={() => {
            sound.playClick(1000, 0.02);
            onOpenPalette();
          }}
        >
          <span>MENU</span>
          <span className="btn-badge">⌘K</span>
        </button>

        {/* Cite */}
        <button
          type="button"
          className="research-action-btn"
          style={{ padding: '4px 10px', fontSize: 10 }}
          title="Generate Academic Citation (C)"
          onClick={() => {
            sound.playClick(1100, 0.02);
            onOpenCitation();
          }}
        >
          <span>CITE</span>
        </button>

        {/* Print / Save PDF */}
        <button
          type="button"
          className="research-action-btn"
          style={{ padding: '4px 10px', fontSize: 10 }}
          title="Print / Save as Academic PDF (P)"
          onClick={() => {
            sound.playClick(1150, 0.02);
            onPrintPdf();
          }}
        >
          <span>PDF</span>
        </button>

        {/* Zen Focus Toggle */}
        <button
          type="button"
          className="research-action-btn"
          style={{ padding: '4px 10px', fontSize: 10 }}
          title="Toggle Zen Mode (F / Z)"
          onClick={() => {
            sound.playClick(1150, 0.02);
            onToggleZenMode();
          }}
        >
          <span>{isZenMode ? 'EXIT ZEN' : 'ZEN'}</span>
        </button>

        {/* Download DOCX */}
        <button
          type="button"
          className="research-action-btn research-action-btn--primary"
          style={{ padding: '4px 10px', fontSize: 10 }}
          title="Download Paper DOCX (D)"
          onClick={() => {
            sound.playClick(1200, 0.02);
            onDownloadDocx();
          }}
        >
          <span>DOCX</span>
          <span className="btn-badge">41K</span>
        </button>

        {/* Back to top */}
        <button
          type="button"
          className="research-action-btn"
          style={{ padding: '4px 8px', fontSize: 10 }}
          title="Back to Top"
          onClick={onScrollToTop}
          aria-label="Back to Top"
        >
          ▲
        </button>
      </div>
    </aside>
  );
}
