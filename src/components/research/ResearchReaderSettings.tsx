'use client';

/** [LAYER: UI] ResearchReaderSettings:
 * Reading ergonomics control panel mirroring Apple Books, Kindle, Substack, and Stripe Press.
 * Controls font size, typography style, column width, and paper tone.
 */

import React from 'react';
import { sound } from '../../core/audio';

export type ReaderFontFamily = 'sans' | 'serif' | 'mono';
export type ReaderPaperTone = 'void' | 'graphite' | 'parchment';
export type ReaderColumnWidth = 'standard' | 'wide' | 'compact';

export interface ReaderSettingsState {
  fontSize: number; // 14, 16, 18, 20
  fontFamily: ReaderFontFamily;
  paperTone: ReaderPaperTone;
  columnWidth: ReaderColumnWidth;
  showParagraphNumbers: boolean;
}

interface ResearchReaderSettingsProps {
  settings: ReaderSettingsState;
  onChangeSettings: (newSettings: Partial<ReaderSettingsState>) => void;
  isOpen: boolean;
  onClose: () => void;
}

export function ResearchReaderSettings({
  settings,
  onChangeSettings,
  isOpen,
  onClose,
}: ResearchReaderSettingsProps) {
  if (!isOpen) return null;

  return (
    <div
      className="reader-settings-popover"
      role="dialog"
      aria-label="Reader Ergonomics Settings"
    >
      <div className="reader-settings-header">
        <span className="reader-settings-title">Reading Ergonomics</span>
        <button
          type="button"
          className="reader-settings-close-btn"
          onClick={() => {
            sound.playClick(900, 0.02);
            onClose();
          }}
          aria-label="Close reader settings"
        >
          ✕
        </button>
      </div>

      <div className="reader-settings-body">
        {/* Font Size Adjuster */}
        <div className="reader-settings-row">
          <label className="settings-row-label">Text Scale</label>
          <div className="settings-button-group">
            <button
              type="button"
              className="settings-opt-btn"
              disabled={settings.fontSize <= 14}
              onClick={() => {
                sound.playClick(1000, 0.02);
                onChangeSettings({ fontSize: Math.max(14, settings.fontSize - 2) });
              }}
              title="Decrease text size"
            >
              A-
            </button>
            <span className="settings-val-indicator">{settings.fontSize}px</span>
            <button
              type="button"
              className="settings-opt-btn"
              disabled={settings.fontSize >= 22}
              onClick={() => {
                sound.playClick(1000, 0.02);
                onChangeSettings({ fontSize: Math.min(22, settings.fontSize + 2) });
              }}
              title="Increase text size"
            >
              A+
            </button>
          </div>
        </div>

        {/* Font Family Selector */}
        <div className="reader-settings-row">
          <label className="settings-row-label">Typography</label>
          <div className="settings-button-group">
            <button
              type="button"
              className={`settings-opt-btn ${settings.fontFamily === 'sans' ? 'settings-opt-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                onChangeSettings({ fontFamily: 'sans' });
              }}
            >
              Sans
            </button>
            <button
              type="button"
              className={`settings-opt-btn ${settings.fontFamily === 'serif' ? 'settings-opt-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                onChangeSettings({ fontFamily: 'serif' });
              }}
            >
              Serif
            </button>
            <button
              type="button"
              className={`settings-opt-btn ${settings.fontFamily === 'mono' ? 'settings-opt-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                onChangeSettings({ fontFamily: 'mono' });
              }}
            >
              Mono
            </button>
          </div>
        </div>

        {/* Column Reading Width */}
        <div className="reader-settings-row">
          <label className="settings-row-label">Column Width</label>
          <div className="settings-button-group">
            <button
              type="button"
              className={`settings-opt-btn ${settings.columnWidth === 'compact' ? 'settings-opt-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1100, 0.02);
                onChangeSettings({ columnWidth: 'compact' });
              }}
            >
              680px
            </button>
            <button
              type="button"
              className={`settings-opt-btn ${settings.columnWidth === 'standard' ? 'settings-opt-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1100, 0.02);
                onChangeSettings({ columnWidth: 'standard' });
              }}
            >
              780px
            </button>
            <button
              type="button"
              className={`settings-opt-btn ${settings.columnWidth === 'wide' ? 'settings-opt-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1100, 0.02);
                onChangeSettings({ columnWidth: 'wide' });
              }}
            >
              940px
            </button>
          </div>
        </div>

        {/* Paper Contrast / Theme Tone */}
        <div className="reader-settings-row">
          <label className="settings-row-label">Paper Contrast</label>
          <div className="settings-button-group">
            <button
              type="button"
              className={`settings-opt-btn ${settings.paperTone === 'void' ? 'settings-opt-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1150, 0.02);
                onChangeSettings({ paperTone: 'void' });
              }}
            >
              Void Ink
            </button>
            <button
              type="button"
              className={`settings-opt-btn ${settings.paperTone === 'graphite' ? 'settings-opt-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1150, 0.02);
                onChangeSettings({ paperTone: 'graphite' });
              }}
            >
              Graphite
            </button>
            <button
              type="button"
              className={`settings-opt-btn ${settings.paperTone === 'parchment' ? 'settings-opt-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1150, 0.02);
                onChangeSettings({ paperTone: 'parchment' });
              }}
            >
              Parchment
            </button>
          </div>
        </div>

        {/* Paragraph Numbers (§) Toggle */}
        <div className="reader-settings-row">
          <label className="settings-row-label">Paragraph Index (§)</label>
          <button
            type="button"
            className={`settings-opt-btn ${settings.showParagraphNumbers ? 'settings-opt-btn--active' : ''}`}
            style={{ width: '100%', justifyContent: 'center' }}
            onClick={() => {
              sound.playClick(1100, 0.02);
              onChangeSettings({ showParagraphNumbers: !settings.showParagraphNumbers });
            }}
          >
            {settings.showParagraphNumbers ? 'Visible (§1.1, §2.1)' : 'Hidden'}
          </button>
        </div>
      </div>
    </div>
  );
}
