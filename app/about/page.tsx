'use client';

/** [LAYER: UI] HEAV3NS About experience: Place mythology (UTAH → SLC → UTAH). */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { PLACE_SCENES, getPlaceScene, type PlaceSceneId } from '../../src/domain/place-scenes';
import { sound } from '../../src/core/audio';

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
import { mandateAudio } from '../../src/core/mandate-audio';

export default function AboutPage() {
  const [activeScene, setActiveScene] = useState<PlaceSceneId>('utah-01');
  const refs = useRef<Partial<Record<PlaceSceneId, HTMLElement>>>({});

  useEffect(() => {
    // Ensure mandate audio is paused when on About page
    mandateAudio.pause(true);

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
        refs.current[scene.id] = el;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const goTo = (id: PlaceSceneId) => {
    sound.playClick(1000, 0.02);
    refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  const currentScene = getPlaceScene(activeScene);

  return (
    <main className="heav3ns-experience heav3ns-about-surface">
      <a className="skip-link" href="#grid">
        Skip to the grid
      </a>

      {/* HUD: Masthead Header with Dynamic Scene Telemetry */}
      <header className="masthead masthead--with-cinematics" role="banner">
        <div className="masthead__brand-group">
          <Link href="/" className="wordmark" aria-label="Return to HEAV3NS main surface">
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash">∕</span>
          <span className="masthead__route-tag">EXPERIMENTAL MEDIA LAB</span>
        </div>

        <div className="masthead__status" aria-live="polite">
          <span className="status-dot status-dot--amber" />
          <span className="status-label">
            {currentScene.shortLabel.toUpperCase()} // {currentScene.coordinates} // ELEV: {currentScene.elevation}
          </span>
        </div>

        <div className="masthead__actions">
          <Link
            href="/majo"
            className="masthead__nav-link masthead__nav-link--accent"
            title="MAJO v2.0 AI-Powered Synthetic Resident & Chief Archivist"
          >
            ✦ MAJO AI
          </Link>
          <Link href="/cinematics" className="masthead__nav-link">CINEMATICS</Link>
          <Link
            href="/manifesto"
            className="masthead__nav-link masthead__nav-link--accent"
            onClick={() => sound.playClick(1050, 0.02)}
          >
            MANIFESTO →
          </Link>
          <Link href="/self-activate" className="masthead__nav-link">
            SELF-ACTIVATE →
          </Link>
          <Link href="/contact" className="masthead__nav-link" onClick={() => sound.playClick(1000, 0.02)}>
            CONTACT
          </Link>
          <Link href="/directory" className="masthead__nav-link" onClick={() => sound.playClick(1000, 0.02)}>
            DIRECTORY
          </Link>
          <Link href="/" className="masthead__nav-link" onClick={() => sound.playClick(900, 0.02)}>
            ← THE WORLD
          </Link>
          <div className="masthead__edition">
            EST. AGAIN <span>∕</span> 2026
          </div>
        </div>
      </header>

      {/* Story Navigation */}
      <AboutStoryNav activeSceneId={activeScene} onNavigate={goTo} />

      {/* CONTINUOUS 10-COMPOSITION PLACE SURFACE: UTAH → SLC → UTAH */}
      <About01Utah onProceed={() => goTo('terrain')} />
      <About02Terrain />
      <About03Grid />
      <About04MakeSomething />
      <About05Joyzoning />
      <About06Lab />
      <About07Instruments />
      <About08ACIFromHere />
      <About09UtahAgain />
      <About10Transmission />
    </main>
  );
}
