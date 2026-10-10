'use client';

/**
 * [LAYER: UI] ChatGPT-Style Top Header Bar for MAJO v2.0.
 * Displays session details, locked GLM-4.7-Flash edge badge,
 * audio feedback toggle, and doctrine inspector trigger.
 */

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { MajoContextMode } from '../../domain/majo/types';
import { CLOUDFLARE_MODEL_INFO } from '../../core/ai/cloudflare';
import { sound } from '../../core/audio';

interface Props {
  sessionTitle: string;
  contextMode: MajoContextMode;
  onToggleSidebar: () => void;
  onOpenInspector: () => void;
  onNewSession: () => void;
  onClearSession: () => void;
}

export function MajoHeader({
  sessionTitle,
  contextMode,
  onToggleSidebar,
  onOpenInspector,
  onNewSession,
  onClearSession,
}: Props) {
  const [audioEnabled, setAudioEnabled] = useState(sound.enabled);

  const handleToggleAudio = () => {
    const newState = sound.toggle();
    setAudioEnabled(newState);
  };

  const modeLabels: Record<MajoContextMode, { label: string; badge: string }> = {
    public: { label: 'PUBLIC', badge: 'Archivist & Activation' },
    executive: { label: 'EXECUTIVE', badge: 'Canon & Architecture' },
    research: { label: 'RESEARCH', badge: 'Charters & Rigor' },
    private: { label: 'SECURITY', badge: 'Edge Sovereignty' },
    custom: { label: 'CUSTOM', badge: 'Modular Codex' },
  };

  const activeMode = modeLabels[contextMode] || modeLabels.public;

  return (
    <header className="majo-header">
      <div className="majo-header-left">
        <button
          className="majo-header-menu-btn"
          onClick={onToggleSidebar}
          aria-label="Toggle navigation drawer"
        >
          <span className="majo-menu-bar" />
          <span className="majo-menu-bar" />
          <span className="majo-menu-bar" />
        </button>

        <Link href="/" className="majo-header-home-link" title="Return to HEAV3NS home">
          HEAV3NS
        </Link>
        <span className="majo-header-divider">/</span>

        <div className="majo-header-brand-badge">
          <Image
            src="/images/majo-avatar.png"
            alt="MAJO"
            width={22}
            height={22}
            className="majo-header-avatar-icon"
          />
          <div className="majo-header-session-title">
            {sessionTitle || 'MAJO v2.0 Consultation'}
          </div>
        </div>
      </div>

      <div className="majo-header-center">
        {/* Dedicated Locked Model Pill */}
        <div className="majo-model-badge" title="Model locked to GLM-4.7-Flash on Cloudflare Workers AI">
          <span className="majo-model-status-dot" />
          <span className="majo-model-badge-name">{CLOUDFLARE_MODEL_INFO.name}</span>
          <span className="majo-model-badge-tag">131K EDGE</span>
        </div>

        {/* Operating Context Badge */}
        <button
          className="majo-context-badge-btn"
          onClick={onOpenInspector}
          title="Click to inspect active modular doctrine documents"
        >
          <span className="majo-context-badge-mode">{activeMode.label}</span>
          <span className="majo-context-badge-sub">{activeMode.badge}</span>
        </button>
      </div>

      <div className="majo-header-right">
        {/* Tactile Audio Switch */}
        <button
          className={`majo-header-btn ${audioEnabled ? 'majo-header-btn--active' : ''}`}
          onClick={handleToggleAudio}
          title={audioEnabled ? 'Mute tactile UI audio' : 'Enable tactile Web Audio clicks'}
        >
          {audioEnabled ? '🔊 SFX' : '🔇 MUTE'}
        </button>

        {/* Inspect Doctrine Trigger */}
        <button
          className="majo-header-btn majo-header-btn--accent"
          onClick={onOpenInspector}
          title="Inspect October 10, 2026 Modular System Prompt"
        >
          📜 Doctrine
        </button>

        {/* Clear Current Messages */}
        <button
          className="majo-header-btn majo-header-btn--subtle"
          onClick={onClearSession}
          title="Clear current conversation messages"
        >
          ↺ Reset
        </button>

        {/* New Session Button */}
        <button
          className="majo-header-btn majo-header-btn--primary"
          onClick={onNewSession}
          title="Start fresh conversation"
        >
          + New
        </button>
      </div>
    </header>
  );
}
