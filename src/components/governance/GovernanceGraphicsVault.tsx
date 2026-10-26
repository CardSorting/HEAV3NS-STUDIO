'use client';

/**
 * [LAYER: UI] GovernanceGraphicsVault:
 * High-definition interactive visual gallery and showcase for the canonical
 * master infographics of Executive Commission 001.
 *
 * Provides instant 4K lightbox inspection, dimension specifications,
 * and high-density technical cards for the two master sheets:
 * 1. Four-Part Philosophy-Governed Architecture (Master Infographic)
 * 2. Philosophy-Governed Operating Cycle (Celestial Astrolabe)
 */

import React from 'react';
import Image from 'next/image';
import { GOVERNANCE_GRAPHICS, type GovernanceGraphicItem } from './GovernanceGraphicInspectorModal';
import { sound } from '../../core/audio';

interface GovernanceGraphicsVaultProps {
  onOpenGraphic: (graphicId: 'architecture' | 'cycle') => void;
}

export function GovernanceGraphicsVault({ onOpenGraphic }: GovernanceGraphicsVaultProps) {
  return (
    <div className="gov-vault-section" id="canonical-infographics">
      <div className="gov-vault-header">
        <div className="gov-vault-header__left">
          <div className="gov-badge-row" style={{ marginBottom: '8px' }}>
            <span className="gov-badge gov-badge--gold">✦ CANONICAL INFOGRAPHIC REPOSITORY</span>
            <span className="gov-badge gov-badge--muted">HIGH-DENSITY 4K MASTERS</span>
            <span className="gov-badge gov-badge--gold">SLC 40°N 111°W</span>
          </div>
          <h2 className="gov-vault-title">
            Institutional Master Infographics & Architectural Sheets
          </h2>
          <p className="gov-vault-lead">
            Click any canonical plate to launch the full-resolution 4K Lightbox Inspector with
            forensic telemetry, dimensional specifications, and keyboard navigation (`←` / `→`).
          </p>
        </div>

        <div className="gov-vault-header__right">
          <button
            type="button"
            className="gov-vault-launch-all-btn"
            onClick={() => {
              sound.playClick(1150, 0.02);
              onOpenGraphic('architecture');
            }}
            title="Launch Fullscreen 4K Lightbox Inspector (Hotkey G)"
          >
            <span>LAUNCH 4K LIGHTBOX (HOTKEY G) 🔍</span>
          </button>
        </div>
      </div>

      <div className="gov-vault-grid">
        {GOVERNANCE_GRAPHICS.map((graphic: GovernanceGraphicItem, index: number) => {
          return (
            <div
              key={graphic.id}
              className="gov-vault-card"
              onClick={() => {
                sound.playClick(1100, 0.02);
                onOpenGraphic(graphic.id);
              }}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  sound.playClick(1100, 0.02);
                  onOpenGraphic(graphic.id);
                }
              }}
              aria-label={`Inspect ${graphic.title} in 4K Lightbox`}
            >
              {/* Image Preview Surface */}
              <div className="gov-vault-card__preview">
                <Image
                  src={graphic.src}
                  alt={graphic.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="gov-vault-card__image"
                  priority={index === 0}
                />
                <div className="gov-vault-card__overlay">
                  <span className="gov-vault-inspect-pill">
                    🔍 CLICK TO INSPECT IN 4K LIGHTBOX
                  </span>
                </div>
                <div className="gov-vault-card__badge-corner">
                  PLATE 0{index + 1}
                </div>
              </div>

              {/* Meta & Details */}
              <div className="gov-vault-card__body">
                <div className="gov-vault-card__top">
                  <span className="gov-vault-tag">{graphic.provenanceTag}</span>
                  <span className="gov-vault-dims">{graphic.dimensions}</span>
                </div>

                <h3 className="gov-vault-card__title">{graphic.title}</h3>
                <div className="gov-vault-card__subtitle">{graphic.subtitle}</div>

                <p className="gov-vault-card__desc">{graphic.description}</p>

                <div className="gov-vault-card__footer">
                  <span className="gov-vault-action-label">
                    OPEN CANONICAL PLATE ➔
                  </span>
                  <span className="gov-vault-key-hint">HOTKEY G</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
