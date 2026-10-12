'use client';

/**
 * [LAYER: UI] HEAV3NS About Experience:
 * 1. Behind the Scenes: Operating Principles, Institutional Architecture & 30-Year Strategic Roadmap
 *    for Stakeholders, Investors, General Partners (GPs), and Institutional Builders.
 * 2. Field Origin & Place Mythology: Utah High Desert & Great Basin Terrain (UTAH → SLC → UTAH).
 */

import { useEffect, useRef, useState, useCallback } from 'react';
import Link from 'next/link';
import { PLACE_SCENES, getPlaceScene, type PlaceSceneId } from '../../src/domain/place-scenes';
import { sound } from '../../src/core/audio';
import { mandateAudio } from '../../src/core/mandate-audio';

// World-Class Sticky Cockpit & Behind the Scenes Client
import { AboutMasthead } from '../../src/components/about/AboutMasthead';
import {
  AboutStickyNavCockpit,
  type AboutPerspectiveMode,
} from '../../src/components/about/AboutStickyNavCockpit';
import { AboutBehindTheScenesClient } from '../../src/components/about/AboutBehindTheScenesClient';
import '../../src/components/about/about-stakeholder.css';

// Field Origin & Place Mythology Components
import { About01Utah } from '../../src/components/about/About01Utah';
import { About02Terrain } from '../../src/components/about/About02Terrain';
import { About03Grid } from '../../src/components/about/About03Grid';
import { About04MakeSomething } from '../../src/components/about/About04MakeSomething';
import { About05Joyzoning } from '../../src/components/about/About05Joyzoning';
import { About06Lab } from '../../src/components/about/About06Lab';
import { About07Instruments } from '../../src/components/about/About07Instruments';
import { About08ACIFromHere } from '../../src/components/about/About08ACIFromHere';
import { About09UtahAgain } from '../../src/components/about/About09UtahAgain';
import { About10Transmission } from '../../src/components/about/About10Transmission';
import { AboutStoryNav } from '../../src/components/about/AboutStoryNav';

export default function AboutPage() {
  const [perspectiveMode, setPerspectiveMode] = useState<AboutPerspectiveMode>('behind-the-scenes');
  const [activeScene, setActiveScene] = useState<PlaceSceneId>('utah-01');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const placeRefs = useRef<Partial<Record<PlaceSceneId, HTMLElement>>>({});

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  }, []);

  // Check URL hash on initial load to auto-select perspective
  useEffect(() => {
    mandateAudio.pause(true);

    if (typeof window !== 'undefined') {
      const hash = window.location.hash.replace('#', '');
      const placeIds = [
        'utah-01',
        'terrain',
        'grid',
        'makesomething',
        'joyzoning',
        'lab',
        'instruments',
        'aci',
        'utahagain',
        'transmission',
      ];
      if (placeIds.includes(hash)) {
        setPerspectiveMode('utah-place');
        setActiveScene(hash as PlaceSceneId);
      } else if (
        hash === 'behind-the-scenes' ||
        hash === 'operating-principles' ||
        hash === 'institutional-architecture' ||
        hash === 'strategic-roadmap'
      ) {
        setPerspectiveMode('behind-the-scenes');
      }
    }
  }, []);

  // IntersectionObserver for place scenes when in utah-place mode
  useEffect(() => {
    if (perspectiveMode !== 'utah-place') return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveScene(visible.target.id as PlaceSceneId);
        }
      },
      { threshold: [0.25, 0.5, 0.75] }
    );

    PLACE_SCENES.forEach((scene) => {
      const el = document.getElementById(scene.id);
      if (el) {
        placeRefs.current[scene.id] = el;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, [perspectiveMode]);

  const goToPlaceScene = useCallback((id: PlaceSceneId) => {
    sound.playClick(1000, 0.02);
    placeRefs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  }, []);

  const handleJumpSection = useCallback((sectionId: string) => {
    sound.playClick(1000, 0.02);
    const target = document.getElementById(sectionId);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${sectionId}`);
    }
  }, []);

  const currentScene = getPlaceScene(activeScene);

  return (
    <main className="heav3ns-experience heav3ns-about-surface">
      <a className="skip-link" href="#operating-principles">
        Skip to Operating Principles
      </a>

      {/* World-Class Header Masthead: Grouped flyouts, clear hierarchy, zero clutter */}
      <AboutMasthead
        perspectiveMode={perspectiveMode}
        sceneTitle={currentScene.shortLabel}
      />

      {/* World-Class Floating Sticky Sub-Nav Cockpit */}
      <AboutStickyNavCockpit
        mode={perspectiveMode}
        onSelectMode={(newMode) => {
          setPerspectiveMode(newMode);
          if (newMode === 'behind-the-scenes') {
            window.history.replaceState(null, '', '#behind-the-scenes');
            showToast('SWITCHED TO BEHIND THE SCENES BLUEPRINT');
          } else {
            window.history.replaceState(null, '', '#utah-01');
            showToast('SWITCHED TO UTAH FIELD MYTHOLOGY');
          }
        }}
        onJumpSection={handleJumpSection}
        onShowToast={showToast}
      />

      {/* Perspective View 1: Behind the Scenes (Stakeholders, Investors, GPs & Roadmap) */}
      {perspectiveMode === 'behind-the-scenes' && (
        <AboutBehindTheScenesClient onJumpSection={handleJumpSection} />
      )}

      {/* Perspective View 2: Continuous 10-Composition Place Surface (Utah → SLC → Utah) */}
      {perspectiveMode === 'utah-place' && (
        <>
          <AboutStoryNav activeSceneId={activeScene} onNavigate={goToPlaceScene} />
          <About01Utah onProceed={() => goToPlaceScene('terrain')} />
          <About02Terrain />
          <About03Grid />
          <About04MakeSomething />
          <About05Joyzoning />
          <About06Lab />
          <About07Instruments />
          <About08ACIFromHere />
          <About09UtahAgain />
          <About10Transmission />
        </>
      )}

      {/* Floating Action Confirmation Toast */}
      {toastMessage && (
        <aside className="bts-toast" role="status" aria-live="polite">
          <span className="bts-toast__icon">✓</span>
          <span className="bts-toast__text">{toastMessage}</span>
        </aside>
      )}
    </main>
  );
}
