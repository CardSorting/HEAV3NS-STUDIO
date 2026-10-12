'use client';

/**
 * [LAYER: UI] Hero presentation for empty MAJO chat sessions.
 * Benchmark conversational onboarding with:
 * - Interactive category filter tabs (Canon, Self-Activation, HEAV3NS-CODE, Charters, Velocity)
 * - Rich consultation pathway cards with axioms, icons, badges, and instant prompts
 * - Real-time keyword filter for pathway discovery
 */

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { MAJO_STARTER_PROMPTS, StarterCategory, StarterPrompt } from '../../domain/majo/documents';
import { CLOUDFLARE_MODEL_INFO } from '../../core/ai/cloudflare';
import { sound } from '../../core/audio';

interface Props {
  onSelectPrompt: (promptText: string) => void;
}

const CATEGORIES: { id: StarterCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'All Pathways', icon: '✦' },
  { id: 'canon', label: 'Canon & History', icon: '📜' },
  { id: 'activation', label: 'Self-Activation', icon: '⚡' },
  { id: 'devrel', label: 'HEAV3NS-CODE', icon: '💻' },
  { id: 'charters', label: 'Charters & Governance', icon: '🛡️' },
  { id: 'velocity', label: 'Executive Velocity', icon: '🚀' },
  { id: 'research', label: 'Research & Papers', icon: '🔬' },
];

export function MajoEmptyHero({ onSelectPrompt }: Props) {
  const [selectedCategory, setSelectedCategory] = useState<StarterCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPrompts = MAJO_STARTER_PROMPTS.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const query = searchQuery.trim().toLowerCase();
    if (!query) return matchesCategory;
    const matchesQuery =
      item.label.toLowerCase().includes(query) ||
      item.prompt.toLowerCase().includes(query) ||
      (item.axiom && item.axiom.toLowerCase().includes(query)) ||
      item.badge.toLowerCase().includes(query);
    return matchesCategory && matchesQuery;
  });

  const handlePromptClick = (prompt: string) => {
    sound.playClick(1300);
    onSelectPrompt(prompt);
  };

  return (
    <div className="majo-empty-hero">
      {/* Avatar & Persona Presentation */}
      <div className="majo-hero-avatar-card">
        <div className="majo-hero-avatar-frame">
          <Image
            src="/images/majo-avatar.png"
            alt="MAJO — Tita María José de la Cruz"
            width={112}
            height={112}
            className="majo-hero-avatar-img"
            priority
          />
          <div className="majo-hero-avatar-glow" />
          <span className="majo-hero-avatar-status-pip" title="Active on Cloudflare Edge" />
        </div>

        <div className="majo-hero-meta">
          <div className="majo-hero-kicker">
            <span className="majo-hero-badge">SYNTHETIC RESIDENT</span>
            <span className="majo-hero-date">CHIEF ARCHIVIST & ACTIVATIONIST</span>
            <Link
              href="/board/majo"
              className="majo-hero-badge"
              style={{
                background: 'rgba(212, 175, 55, 0.15)',
                color: '#f3e5ab',
                border: '1px solid rgba(212, 175, 55, 0.4)',
                textDecoration: 'none',
              }}
              title="Inspect Official Board of Directors Biography & Dossier"
            >
              👑 BOARD DOSSIER ↗
            </Link>
          </div>
          <h1 className="majo-hero-title">Tita María José de la Cruz</h1>
          <p className="majo-hero-roles">
            Leading Executive Chair • Chief Sovereign Archivist • Community Activationist • DevRel Lead • Powered by {CLOUDFLARE_MODEL_INFO.name}
          </p>
        </div>
      </div>

      {/* Official Opening Greeting */}
      <div className="majo-hero-greeting-box">
        <div className="majo-greeting-quote-mark">“</div>
        <p className="majo-greeting-text">
          Ay naku! Welcome to HEAV3NS, anak! I’m Majo, your resident auntie, Leading Executive Chair, Chief Archivist, and Developer Relations Lead. Whether you want to explore the history of our world and its charters, debug systems in HEAV3NS-CODE, or enter the Sacred Pact of Self-Activation—you have a place at this table. What are we bringing into the world today?
        </p>
      </div>

      {/* Pathways Explorer Section */}
      <div className="majo-starters-section">
        <div className="majo-starters-header">
          <div>
            <span className="majo-starters-title">GROUNDED CONSULTATION PATHWAYS</span>
            <span className="majo-starters-sub">Select a pathway or filter by institutional office</span>
          </div>
          <div className="majo-starters-search-wrap">
            <span className="majo-search-icon">🔍</span>
            <input
              type="text"
              className="majo-starters-search-input"
              placeholder="Filter topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button
                className="majo-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Clear filter"
              >
                ✕
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs */}
        <div className="majo-category-tabs" role="tablist">
          {CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={isActive}
                className={`majo-category-tab ${isActive ? 'majo-category-tab--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000);
                  setSelectedCategory(cat.id);
                }}
              >
                <span className="majo-tab-icon">{cat.icon}</span>
                <span className="majo-tab-label">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* Pathways Grid */}
        <div className="majo-starters-grid">
          {filteredPrompts.length === 0 ? (
            <div className="majo-starters-empty">
              No consultation pathways match &quot;{searchQuery}&quot;. Try typing your question directly in the chat below.
            </div>
          ) : (
            filteredPrompts.map((starter: StarterPrompt) => (
              <button
                key={starter.id}
                className="majo-starter-card"
                onClick={() => handlePromptClick(starter.prompt)}
              >
                <div className="majo-starter-top">
                  <span className="majo-starter-badge">
                    {starter.icon && <span className="majo-starter-badge-icon">{starter.icon} </span>}
                    {starter.badge}
                  </span>
                  <span className="majo-starter-arrow">→</span>
                </div>
                {starter.axiom && (
                  <div className="majo-starter-axiom">{starter.axiom}</div>
                )}
                <h3 className="majo-starter-label">{starter.label}</h3>
                <p className="majo-starter-snippet">{starter.prompt}</p>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
