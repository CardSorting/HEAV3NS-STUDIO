'use client';

/**
 * [LAYER: UI] High-Resolution Infographic Showcase Gallery for Stakeholders & Investors.
 */

import React from 'react';
import Image from 'next/image';
import { INFOGRAPHIC_ASSETS, type InfographicAsset } from '../../domain/operating-principles';
import { sound } from '../../core/audio';

interface AboutInfographicsGalleryProps {
  onInspect: (asset: InfographicAsset) => void;
}

export function AboutInfographicsGallery({ onInspect }: AboutInfographicsGalleryProps) {
  return (
    <section className="bts-section" style={{ paddingTop: 20 }} aria-labelledby="gallery-title">
      <div className="bts-section__header" style={{ marginBottom: 24 }}>
        <div className="bts-section__eyebrow">
          <span>CANONICAL INFOGRAPHICS // COGNITIVE REPOSITORY</span>
          <span className="bts-btn-dot" />
          <span>FOUR SCHEMATICS</span>
        </div>

        <h2 id="gallery-title" className="bts-section__title">
          INSTITUTIONAL SCHEMATICS & BLUEPRINTS
        </h2>

        <p className="bts-section__desc">
          Click any blueprint below to inspect the full-resolution archival diagram with complete
          axioms, layers, and operational cycles.
        </p>
      </div>

      <div className="bts-infographics-grid">
        {INFOGRAPHIC_ASSETS.map((asset) => (
          <div
            key={asset.id}
            className="bts-info-card"
            onClick={() => {
              sound.playClick(1050, 0.02);
              onInspect(asset);
            }}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                sound.playClick(1050, 0.02);
                onInspect(asset);
              }
            }}
            aria-label={`Inspect ${asset.title}`}
          >
            <div className="bts-info-card__thumb-wrap">
              <Image
                src={asset.src}
                alt={asset.title}
                width={600}
                height={900}
                className="bts-info-card__img"
              />
              <div className="bts-info-card__overlay">
                <span className="bts-info-card__inspect-pill">
                  INSPECT HIGH-RES ↗
                </span>
              </div>
            </div>

            <div className="bts-info-card__body">
              <h3 className="bts-info-card__title">{asset.title}</h3>
              <p className="bts-info-card__desc">{asset.subtitle}</p>
              <div className="bts-info-card__footer">
                <span>SALT LAKE CITY · 2026</span>
                <span>ARCHIVAL SPEC</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
