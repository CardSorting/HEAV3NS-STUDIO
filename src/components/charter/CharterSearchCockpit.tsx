'use client';

/** [LAYER: UI] CharterSearchCockpit: Real-time search, filter topics, and keyboard navigation */

import React, { useRef, useEffect } from 'react';
import { sound } from '../../core/audio';
import type { CharterCategory } from '../../domain/charter';

interface CharterSearchCockpitProps {
  searchQuery: string;
  onSearchChange: (query: string) => void;
  selectedCategory: 'all' | CharterCategory;
  onCategoryChange: (category: 'all' | CharterCategory) => void;
  matchCount?: number;
  totalArticles: number;
}

const PRESET_TOPICS = [
  { label: 'All Articles', query: '', category: 'all' as const },
  { label: 'Sponsors & Patrons', query: 'sponsor', category: 'partnerships' as const },
  { label: 'Artistic Expression', query: 'expression', category: 'artist-policy' as const },
  { label: 'Curatorial Sovereignty', query: 'curatorial', category: 'artist-policy' as const },
  { label: 'Provenance', query: 'provenance', category: 'artist-policy' as const },
  { label: 'Commercial Independence', query: 'commercial', category: 'partnerships' as const },
  { label: 'Venue Safety', query: 'safety', category: 'conduct' as const },
  { label: 'Access & Removal', query: 'removal', category: 'conduct' as const },
];

export function CharterSearchCockpit({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  matchCount,
  totalArticles,
}: CharterSearchCockpitProps) {
  const inputRef = useRef<HTMLInputElement>(null);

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
        inputRef.current?.focus();
        sound.playClick(1000, 0.02);
      } else if (e.key === '1') {
        onCategoryChange('all');
        sound.playClick(900, 0.02);
      } else if (e.key === '2') {
        onCategoryChange('partnerships');
        sound.playClick(950, 0.02);
      } else if (e.key === '3') {
        onCategoryChange('artist-policy');
        sound.playClick(1000, 0.02);
      } else if (e.key === '4') {
        onCategoryChange('conduct');
        sound.playClick(1050, 0.02);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onSearchChange, onCategoryChange]);

  return (
    <div className="doctrine-search-cockpit" role="search" aria-label="Charter Search and Lens Filter">
      <div className="cockpit-top-row">
        <div className="cockpit-input-wrap">
          <span className="cockpit-search-icon">🔍</span>
          <input
            ref={inputRef}
            type="text"
            className="cockpit-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search charter articles or axioms (e.g. 'sponsor', 'provenance', 'sovereignty')..."
            aria-label="Filter charter articles"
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
          ) : (
            <span className="cockpit-shortcut-badge" title="Press '/' to search">
              /
            </span>
          )}
        </div>

        {/* Real-time Match Metric */}
        <div className="cockpit-match-metric">
          {searchQuery ? (
            <span>
              <strong>{matchCount ?? 0}</strong> MATCH{matchCount === 1 ? '' : 'ES'}
            </span>
          ) : (
            <span>{totalArticles} ARTICLES RATIFIED</span>
          )}
        </div>
      </div>

      {/* Preset Filter Topics */}
      <div className="cockpit-chips-row">
        <span className="cockpit-chips-label">QUICK TOPICS:</span>
        <div className="cockpit-chips-scroll">
          {PRESET_TOPICS.map((topic) => {
            const isActive =
              (topic.query && searchQuery.toLowerCase() === topic.query.toLowerCase()) ||
              (!topic.query && !searchQuery && selectedCategory === topic.category);

            return (
              <button
                key={topic.label}
                type="button"
                className={`cockpit-topic-chip ${isActive ? 'cockpit-topic-chip--active' : ''}`}
                onClick={() => {
                  sound.playClick(900, 0.02);
                  onSearchChange(topic.query);
                  if (topic.category) onCategoryChange(topic.category);
                }}
              >
                {topic.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
