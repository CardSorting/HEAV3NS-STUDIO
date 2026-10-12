'use client';

/**
 * [LAYER: UI] Fullscreen High-Resolution Lightbox 2.0 for Operating Principles Infographics.
 * Features: Multi-Schematic Carousel, Thumbnail Filmstrip, Deep-Scan Zoom, and Archival Downloads.
 */

import React, { useEffect, useCallback, useState } from 'react';
import Image from 'next/image';
import {
  INFOGRAPHIC_ASSETS,
  type InfographicAsset,
} from '../../domain/operating-principles';
import { sound } from '../../core/audio';

interface AboutInfographicLightboxProps {
  asset: InfographicAsset | null;
  onClose: () => void;
  onSelectAsset?: (asset: InfographicAsset) => void;
}

export function AboutInfographicLightbox({
  asset,
  onClose,
  onSelectAsset,
}: AboutInfographicLightboxProps) {
  const [zoomLevel, setZoomLevel] = useState<1 | 1.4 | 1.8>(1);

  const currentIndex = asset
    ? INFOGRAPHIC_ASSETS.findIndex((a) => a.id === asset.id)
    : -1;

  const handlePrev = useCallback(() => {
    if (currentIndex > 0) {
      sound.playClick(900, 0.02);
      onSelectAsset?.(INFOGRAPHIC_ASSETS[currentIndex - 1]);
    } else {
      sound.playClick(900, 0.02);
      onSelectAsset?.(INFOGRAPHIC_ASSETS[INFOGRAPHIC_ASSETS.length - 1]);
    }
  }, [currentIndex, onSelectAsset]);

  const handleNext = useCallback(() => {
    if (currentIndex < INFOGRAPHIC_ASSETS.length - 1) {
      sound.playClick(1100, 0.02);
      onSelectAsset?.(INFOGRAPHIC_ASSETS[currentIndex + 1]);
    } else {
      sound.playClick(1100, 0.02);
      onSelectAsset?.(INFOGRAPHIC_ASSETS[0]);
    }
  }, [currentIndex, onSelectAsset]);

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sound.playClick(900, 0.02);
        onClose();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === 'ArrowRight') {
        handleNext();
      }
    },
    [onClose, handlePrev, handleNext]
  );

  useEffect(() => {
    if (!asset) return;
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [asset, handleKeyDown]);

  // Reset zoom on asset change
  useEffect(() => {
    setZoomLevel(1);
  }, [asset?.id]);

  if (!asset) return null;

  return (
    <div
      className="bts-lightbox-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sound.playClick(900, 0.02);
          onClose();
        }
      }}
    >
      <div className="bts-lightbox-modal">
        {/* Left: High-Resolution Graphic Viewer with Carousel Arrows */}
        <div className="bts-lightbox__image-pane">
          {/* Carousel Arrows */}
          <button
            type="button"
            className="bts-lightbox__nav-arrow bts-lightbox__nav-arrow--prev"
            onClick={handlePrev}
            aria-label="Previous schematic (Left Arrow)"
            title="Previous schematic (←)"
          >
            ‹
          </button>

          <button
            type="button"
            className="bts-lightbox__nav-arrow bts-lightbox__nav-arrow--next"
            onClick={handleNext}
            aria-label="Next schematic (Right Arrow)"
            title="Next schematic (→)"
          >
            ›
          </button>

          <div
            style={{
              transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
              transform: `scale(${zoomLevel})`,
              transformOrigin: 'center center',
              maxWidth: '100%',
              display: 'flex',
              justifyContent: 'center',
            }}
          >
            <Image
              src={asset.src}
              alt={asset.title}
              width={1200}
              height={1800}
              className="bts-lightbox__image"
              priority
            />
          </div>
        </div>

        {/* Right: Architectural Metadata & Controls */}
        <div className="bts-lightbox__info-pane">
          <div className="bts-lightbox__header-row">
            <span className="bts-badge bts-badge--gold">
              SCHEMATIC 0{currentIndex + 1} OF 0{INFOGRAPHIC_ASSETS.length}
            </span>

            <button
              type="button"
              className="bts-lightbox__close-btn"
              style={{ marginBottom: 0 }}
              onClick={() => {
                sound.playClick(900, 0.02);
                onClose();
              }}
              aria-label="Close high-resolution inspection modal"
            >
              ESC ∕ CLOSE ✕
            </button>
          </div>

          <h2 id="lightbox-title" className="bts-lightbox__title">
            {asset.title}
          </h2>

          <p className="bts-lightbox__subtitle">{asset.subtitle}</p>

          {/* Zoom and Download Controls */}
          <div className="bts-lightbox__controls-row">
            <button
              type="button"
              className={`bts-lightbox-tool-btn ${zoomLevel === 1 ? 'bts-tier-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(950, 0.02);
                setZoomLevel(1);
              }}
            >
              FIT (100%)
            </button>
            <button
              type="button"
              className={`bts-lightbox-tool-btn ${zoomLevel === 1.4 ? 'bts-tier-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1050, 0.02);
                setZoomLevel(1.4);
              }}
            >
              ZOOM (140%)
            </button>
            <button
              type="button"
              className={`bts-lightbox-tool-btn ${zoomLevel === 1.8 ? 'bts-tier-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1150, 0.02);
                setZoomLevel(1.8);
              }}
            >
              DEEP SCAN (180%)
            </button>

            <a
              href={asset.src}
              download={`${asset.id}.png`}
              className="bts-lightbox-tool-btn"
              onClick={() => sound.playClick(1200, 0.02)}
            >
              📥 DOWNLOAD PNG
            </a>
          </div>

          {/* Highlights Box */}
          <div className="bts-lightbox__highlights-box" style={{ marginTop: 16 }}>
            <span className="bts-lightbox__highlights-label">GOVERNING AXIOMS & SCHEMATIC SPECS</span>
            <ul className="bts-lightbox__highlights-list">
              {asset.highlights.map((item, idx) => (
                <li key={idx} className="bts-lightbox__highlight-item">
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Thumbnail Filmstrip */}
          <div>
            <span
              style={{
                display: 'block',
                font: '700 9px/1 var(--mono)',
                color: 'var(--ash)',
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                marginBottom: 8,
              }}
            >
              ALL SCHEMATICS (CLICK OR USE ARROW KEYS)
            </span>
            <div className="bts-lightbox__filmstrip">
              {INFOGRAPHIC_ASSETS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className={`bts-filmstrip-thumb ${item.id === asset.id ? 'bts-filmstrip-thumb--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1000 + idx * 50, 0.02);
                    onSelectAsset?.(item);
                  }}
                  title={item.title}
                >
                  <Image src={item.src} alt={item.title} width={60} height={80} />
                </button>
              ))}
            </div>
          </div>

          <div className="bts-lightbox__caption" style={{ marginTop: 16 }}>
            <span>{asset.caption}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
