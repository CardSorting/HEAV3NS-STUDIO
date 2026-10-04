'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { CODE_SCREENSHOTS, type CodeScreenshot } from '../../domain/code-data';

export function CodeGallery() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const active = CODE_SCREENSHOTS[activeIndex];

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % CODE_SCREENSHOTS.length);
  }, []);

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + CODE_SCREENSHOTS.length) % CODE_SCREENSHOTS.length);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxOpen) {
        if (e.key === 'Escape') setLightboxOpen(false);
        if (e.key === 'ArrowRight') handleNext();
        if (e.key === 'ArrowLeft') handlePrev();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxOpen, handleNext, handlePrev]);

  return (
    <div className="store-gallery">
      <div className="store-gallery__header">
        <div className="store-gallery__heading-group">
          <span className="store-section-tag">PREVIEW & TELEMETRY</span>
          <h2 className="store-gallery__title">The Native Workspace Cockpit</h2>
        </div>
        <div className="store-gallery__nav-buttons">
          <button
            type="button"
            className="store-gallery__nav-btn"
            onClick={handlePrev}
            aria-label="Previous screenshot"
          >
            ←
          </button>
          <span className="store-gallery__counter">
            {activeIndex + 1} <span>/</span> {CODE_SCREENSHOTS.length}
          </span>
          <button
            type="button"
            className="store-gallery__nav-btn"
            onClick={handleNext}
            aria-label="Next screenshot"
          >
            →
          </button>
        </div>
      </div>

      {/* Main Focus Window */}
      <div className="store-gallery__stage">
        <div className="macos-window-frame" onClick={() => setLightboxOpen(true)}>
          <div className="macos-window-titlebar">
            <div className="macos-traffic-lights">
              <span className="traffic-light traffic-light--close" />
              <span className="traffic-light traffic-light--min" />
              <span className="traffic-light traffic-light--max" />
            </div>
            <div className="macos-titlebar-title">
              HEAV3NS-CODE — {active.title}
            </div>
            <div className="macos-titlebar-action">
              <span className="store-zoom-pill">CLICK TO ENLARGE ⤢</span>
            </div>
          </div>

          <div className="macos-window-content">
            <Image
              src={active.src}
              alt={active.title}
              width={1440}
              height={900}
              priority
              className="store-gallery__hero-img"
            />
          </div>
        </div>

        {/* Caption Card */}
        <div className="store-gallery__caption-card">
          <div className="store-gallery__caption-meta">
            <span className="store-badge store-badge--acid">{active.badge}</span>
            <span className="store-gallery__highlight">{active.highlight}</span>
          </div>
          <p className="store-gallery__caption-text">{active.caption}</p>
        </div>
      </div>

      {/* Thumbnails Row */}
      <div className="store-gallery__thumbnails" role="tablist" aria-label="Screenshots">
        {CODE_SCREENSHOTS.map((item, idx) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={idx === activeIndex}
            className={`store-thumbnail-btn ${idx === activeIndex ? 'is-active' : ''}`}
            onClick={() => setActiveIndex(idx)}
          >
            <div className="store-thumbnail-img-wrap">
              <Image
                src={item.src}
                alt={item.title}
                width={240}
                height={150}
                className="store-thumbnail-img"
              />
            </div>
            <span className="store-thumbnail-label">{item.title}</span>
          </button>
        ))}
      </div>

      {/* Fullscreen Lightbox Modal */}
      {lightboxOpen && (
        <div className="store-lightbox" onClick={() => setLightboxOpen(false)}>
          <div className="store-lightbox__dialog" onClick={(e) => e.stopPropagation()}>
            <div className="store-lightbox__header">
              <span className="store-lightbox__title">
                {active.badge} ∕∕ {active.title}
              </span>
              <button
                type="button"
                className="store-lightbox__close"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close enlarged preview"
              >
                ✕ CLOSE
              </button>
            </div>
            <div className="store-lightbox__body">
              <Image
                src={active.src}
                alt={active.title}
                width={1920}
                height={1200}
                className="store-lightbox__img"
              />
            </div>
            <div className="store-lightbox__footer">
              <p>{active.caption}</p>
              <div className="store-lightbox__keys">
                <span>[ESC] Close</span>
                <span>[←] Previous</span>
                <span>[→] Next</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
