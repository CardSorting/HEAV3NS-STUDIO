'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PLACE_SCENES, type PlaceSceneId, getPlaceScene } from '../../domain/place-scenes';
import { sound } from '../../core/audio';

interface AboutStoryNavProps {
  activeSceneId: PlaceSceneId;
  onNavigate: (id: PlaceSceneId) => void;
}

export function AboutStoryNav({ activeSceneId, onNavigate }: AboutStoryNavProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const navRef = useRef<HTMLDivElement>(null);

  const activeIndex = PLACE_SCENES.findIndex((s) => s.id === activeSceneId);
  const currentScene = getPlaceScene(activeSceneId);
  const totalScenes = PLACE_SCENES.length;

  // Track overall scroll progress through the document
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight > 0) {
        const progress = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
        setScrollProgress(progress);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu on click outside
  useEffect(() => {
    if (!menuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [menuOpen]);

  const handlePrev = useCallback(() => {
    if (activeIndex > 0) {
      const prevScene = PLACE_SCENES[activeIndex - 1];
      sound.playClick(900, 0.02);
      onNavigate(prevScene.id);
    }
  }, [activeIndex, onNavigate]);

  const handleNext = useCallback(() => {
    if (activeIndex < totalScenes - 1) {
      const nextScene = PLACE_SCENES[activeIndex + 1];
      sound.playClick(1100, 0.02);
      onNavigate(nextScene.id);
    }
  }, [activeIndex, totalScenes, onNavigate]);

  // Global Keyboard Navigation (J/K, Arrows, 1-9, 0)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'J') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'K') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === 'Escape') {
        setMenuOpen(false);
      } else if (e.key >= '1' && e.key <= '9') {
        const targetIdx = parseInt(e.key, 10) - 1;
        if (targetIdx < totalScenes) {
          e.preventDefault();
          sound.playClick(1000 + targetIdx * 50, 0.02);
          onNavigate(PLACE_SCENES[targetIdx].id);
        }
      } else if (e.key === '0') {
        if (totalScenes >= 10) {
          e.preventDefault();
          sound.playClick(1500, 0.02);
          onNavigate(PLACE_SCENES[9].id);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleNext, handlePrev, totalScenes, onNavigate]);

  const handleSelectScene = (id: PlaceSceneId) => {
    sound.playClick(1050, 0.02);
    onNavigate(id);
    setMenuOpen(false);
  };

  return (
    <nav
      ref={navRef}
      className="about-story-nav"
      aria-label="HEAV3NS Place Mythology Chapter Navigation"
    >
      {/* Subtle Progress Bar Edge */}
      <div
        className="about-story-nav__progress"
        style={{ width: `${scrollProgress}%` }}
        aria-hidden="true"
      />

      {/* Chapter Selection Popover (Directly above pill, NO full-page overlay) */}
      {menuOpen && (
        <div
          className="about-toc-popover"
          role="dialog"
          aria-label="Select Chapter"
        >
          <div className="about-toc-popover__header">
            <span className="status-dot status-dot--amber" />
            <span>CHAPTERS</span>
            <button
              className="about-toc-popover__close"
              onClick={() => setMenuOpen(false)}
              aria-label="Close chapter list"
            >
              ✕
            </button>
          </div>
          <div className="about-toc-popover__list" role="list">
            {PLACE_SCENES.map((scene, idx) => {
              const isSelected = activeSceneId === scene.id;
              return (
                <button
                  key={scene.id}
                  className={`about-toc-popover__item ${isSelected ? 'is-active' : ''}`}
                  onClick={() => handleSelectScene(scene.id)}
                  role="listitem"
                  aria-current={isSelected ? 'true' : undefined}
                >
                  <span className="popover-item__num">{scene.index}</span>
                  <span className="popover-item__label">{scene.label}</span>
                  <span className="popover-item__key">[{idx === 9 ? '0' : idx + 1}]</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Stepper Controls & Active Chapter Pill */}
      <div className="about-story-nav__inner">
        {/* Previous Scene Button */}
        <button
          className="about-story-nav__btn about-story-nav__btn--step"
          onClick={handlePrev}
          disabled={activeIndex === 0}
          aria-label="Previous Chapter (K or ArrowUp)"
          title="Previous Chapter [K or ↑]"
        >
          <span className="step-arrow" aria-hidden="true">↑</span>
          <span className="step-text">PREV</span>
        </button>

        {/* Chapter Selector Trigger (Opens compact popover) */}
        <button
          className={`about-story-nav__chapter-trigger ${menuOpen ? 'is-open' : ''}`}
          onClick={() => {
            sound.playClick(950, 0.02);
            setMenuOpen(!menuOpen);
          }}
          aria-expanded={menuOpen}
          aria-haspopup="dialog"
          aria-label={`Current Chapter: ${currentScene.index} of ${totalScenes}: ${currentScene.label}. Click to view chapters.`}
        >
          <span className="chapter-pill-num">
            [{currentScene.index}/{String(totalScenes).padStart(2, '0')}]
          </span>
          <span className="chapter-pill-title">{currentScene.label.toUpperCase()}</span>
          <span className="chapter-pill-indicator" aria-hidden="true">
            {menuOpen ? '▲' : '▾'}
          </span>
        </button>

        {/* Next Scene Button */}
        <button
          className="about-story-nav__btn about-story-nav__btn--step"
          onClick={handleNext}
          disabled={activeIndex === totalScenes - 1}
          aria-label="Next Chapter (J or ArrowDown)"
          title="Next Chapter [J or ↓]"
        >
          <span className="step-text">NEXT</span>
          <span className="step-arrow" aria-hidden="true">↓</span>
        </button>
      </div>
    </nav>
  );
}
