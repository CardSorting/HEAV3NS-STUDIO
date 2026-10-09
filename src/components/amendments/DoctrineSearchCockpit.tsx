'use client';

/** [LAYER: UI] Doctrine Search & Cockpit Filter: Mirrors Algolia DocSearch, Apple HIG, Linear */

import React, { useRef, useEffect } from 'react';
import { sound } from '../../core/audio';

export type ViewMode = 'all' | 'amendment-1' | 'amendment-2' | 'amendment-3';

interface DoctrineSearchCockpitProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  matchCount?: number;
  totalArticles: number;
  onOpenCommandPalette?: () => void;
}

const PRESET_TOPICS = [
  { label: 'All Articles', query: '' },
  { label: 'The Commons', query: 'commons' },
  { label: 'Open Source', query: 'open source' },
  { label: 'Instruments', query: 'instrument' },
  { label: 'Manifested Agency', query: 'manifest' },
  { label: 'Initiative', query: 'initiative' },
  { label: 'Cultural Gravity', query: 'gravity' },
  { label: 'Institutional Identity', query: 'identity' },
  { label: 'Authentic Provenance', query: 'provenance' },
  { label: 'Living Artifact', query: 'artifact' },
  { label: 'Permissible Inheritance', query: 'inheritance' },
];

export function DoctrineSearchCockpit({
  searchQuery,
  onSearchChange,
  viewMode,
  onViewModeChange,
  matchCount,
  totalArticles,
  onOpenCommandPalette,
}: DoctrineSearchCockpitProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  // Global keyboard shortcut: Press '/' or 'Cmd+K' to focus search or open Spotlight
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        if (e.key === 'Escape') {
          inputRef.current?.blur();
          onSearchChange('');
        }
        return;
      }

      if (e.key === '/' || ((e.metaKey || e.ctrlKey) && e.key === 'k')) {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        if (onOpenCommandPalette) {
          onOpenCommandPalette();
        } else {
          inputRef.current?.focus();
        }
      } else if (e.key === '1') {
        onViewModeChange('amendment-1');
        sound.playClick(900, 0.02);
      } else if (e.key === '2') {
        onViewModeChange('amendment-2');
        sound.playClick(1050, 0.02);
      } else if (e.key === '3') {
        onViewModeChange('amendment-3');
        sound.playClick(1100, 0.02);
      } else if (e.key === '0') {
        onViewModeChange('all');
        sound.playClick(950, 0.02);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearchChange, onViewModeChange]);

  return (
    <div className="doctrine-search-cockpit" role="search" aria-label="Doctrine filter cockpit">
      {/* Top Search Input & Mode Switcher */}
      <div className="cockpit-top-row">
        <div className="cockpit-input-wrap">
          <span className="cockpit-search-icon">🔍</span>
          <input
            ref={inputRef}
            type="text"
            className="cockpit-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search doctrine articles or axioms (e.g. 'open source', 'manifest', 'identity')..."
            aria-label="Filter doctrine articles"
          />
          {searchQuery ? (
            <button
              type="button"
              className="cockpit-clear-btn"
              onClick={() => {
                onSearchChange('');
                inputRef.current?.focus();
              }}
              title="Clear search [Esc]"
            >
              ✕
            </button>
          ) : onOpenCommandPalette ? (
            <button
              type="button"
              className="cockpit-shortcut-badge"
              title="Open Spotlight Command Palette (⌘K or /)"
              onClick={onOpenCommandPalette}
            >
              /
            </button>
          ) : (
            <span className="cockpit-shortcut-badge" title="Press '/' to search">
              /
            </span>
          )}
        </div>

        {/* View Mode Segmented Control */}
        <div className="cockpit-mode-switcher" role="tablist" aria-label="Reading mode">
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'all'}
            className={`cockpit-mode-btn ${viewMode === 'all' ? 'cockpit-mode-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(900, 0.02);
              onViewModeChange('all');
            }}
          >
            <span>CONTINUOUS</span>
            <kbd className="mode-kbd">0</kbd>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'amendment-1'}
            className={`cockpit-mode-btn ${viewMode === 'amendment-1' ? 'cockpit-mode-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              onViewModeChange('amendment-1');
            }}
          >
            <span>Ⅰ GRAVITY</span>
            <kbd className="mode-kbd">1</kbd>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'amendment-2'}
            className={`cockpit-mode-btn ${viewMode === 'amendment-2' ? 'cockpit-mode-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1050, 0.02);
              onViewModeChange('amendment-2');
            }}
          >
            <span>Ⅱ AGENCY</span>
            <kbd className="mode-kbd">2</kbd>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={viewMode === 'amendment-3'}
            className={`cockpit-mode-btn ${viewMode === 'amendment-3' ? 'cockpit-mode-btn--active' : ''}`}
            onClick={() => {
              sound.playClick(1100, 0.02);
              onViewModeChange('amendment-3');
            }}
          >
            <span>Ⅲ IDENTITY</span>
            <kbd className="mode-kbd">3</kbd>
          </button>
        </div>
      </div>

      {/* Preset Topic Filter Pills */}
      <div className="cockpit-pills-row" aria-label="Preset topic filters">
        <span className="cockpit-filter-label">TOPICS:</span>
        <div className="cockpit-pills-list">
          {PRESET_TOPICS.map((topic) => {
            const isActive = searchQuery.toLowerCase() === topic.query.toLowerCase();
            return (
              <button
                key={topic.label}
                type="button"
                className={`cockpit-pill ${isActive ? 'cockpit-pill--active' : ''}`}
                onClick={() => {
                  sound.playClick(950, 0.02);
                  onSearchChange(topic.query);
                }}
              >
                {topic.label}
              </button>
            );
          })}
        </div>

        {searchQuery && typeof matchCount === 'number' && (
          <div className="cockpit-match-metric">
            {matchCount === 0 ? (
              <span className="match-empty">NO MATCHES FOUND</span>
            ) : (
              <span className="match-found">
                {matchCount} OF {totalArticles} ARTICLES MATCH
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
