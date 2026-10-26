'use client';

/** [LAYER: UI] A field transmission followed by nine independently authored compositions. */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import './chiptune.css';
import './home.css';
import './purpose.css';
import { nextGateState, sceneFromHash, type GateState } from '../src/core/experience-state';
import { SCENES, getScene, type SceneId } from '../src/domain/scenes';
import { sound } from '../src/core/audio';
import { MotionControl, MotionSystem, useMotionSystem } from '../src/components/motion/MotionSystem';

import { Comp01Return } from '../src/components/compositions/Comp01Return';
import { CompLabPurpose } from '../src/components/compositions/CompLabPurpose';
import { Comp02Joyzoning } from '../src/components/compositions/Comp02Joyzoning';
import { Comp04ACI } from '../src/components/compositions/Comp04ACI';
import { Comp05Control } from '../src/components/compositions/Comp05Control';
import { Comp06Field } from '../src/components/compositions/Comp06Field';
import { Comp07Propagation } from '../src/components/compositions/Comp07Propagation';
import { Comp08Feats } from '../src/components/compositions/Comp08Feats';
import { Comp09Objects } from '../src/components/compositions/Comp09Objects';
import { Comp10Mandate } from '../src/components/compositions/Comp10Mandate';
import { ChiptuneDeck } from '../src/components/primitives/ChiptuneDeck';
import { mandateAudio } from '../src/core/mandate-audio';

export default function Home() {
  return <MotionSystem><HomeExperience /></MotionSystem>;
}

function HomeExperience() {
  const motion = useMotionSystem();
  const [activeScene, setActiveScene] = useState<SceneId>('return');
  const [gateState, setGateState] = useState<GateState>('DORMANT');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(false);
  const refs = useRef<Partial<Record<SceneId, HTMLElement>>>({});

  useEffect(() => {
    // Ensure mandate audio is paused when on Home page
    mandateAudio.pause(true);

    const initial = sceneFromHash(window.location.hash);
    if (initial) setActiveScene(initial);

    const visibleScenes = new Set<HTMLElement>();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          const scene = entry.target as HTMLElement;
          scene.dataset.inView = String(entry.isIntersecting);
          if (entry.isIntersecting) visibleScenes.add(scene);
          else visibleScenes.delete(scene);
        });
        const visible = Array.from(visibleScenes).map(scene => ({ scene, bounds: scene.getBoundingClientRect() }));
        const readingLine = window.innerHeight * .4;
        const current = visible.find(({ bounds }) => bounds.top <= readingLine && bounds.bottom > readingLine)
          ?? visible.sort((a, b) => Math.abs(a.bounds.top) - Math.abs(b.bounds.top))[0];
        if (current) setActiveScene(current.scene.id as SceneId);
      },
      { threshold: [0, 0.1, 0.25, 0.5, 0.75, 1] }
    );

    SCENES.forEach((scene) => {
      const el = document.getElementById(scene.id);
      if (el) {
        refs.current[scene.id] = el;
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const goTo = (id: SceneId) => {
    sound.playClick(1000, 0.02);
    refs.current[id]?.scrollIntoView({ behavior: motion.reduced || motion.paused ? 'instant' : 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  const toggleSound = () => {
    const newState = sound.toggle();
    setSoundEnabled(newState);
  };

  const handleGateThreshold = () => {
    setGateState((current) => nextGateState(current));
    goTo('joyzoning');
  };

  const currentSceneMeta = getScene(activeScene);

  return (
    <main
      data-motion={motion.reduced ? 'reduced' : motion.paused || motion.hidden ? 'paused' : 'running'}
      data-at-origin={activeScene === 'return'}
      className={`heav3ns-experience home-experience ${
        gateState === 'SIGNAL ACQUIRED'
          ? 'is-acquired'
          : gateState === 'OPERATOR IMMERSED'
          ? 'is-immersed'
          : ''
      }`}
    >
      <a className="skip-link" href="#field">
        Skip to the field
      </a>

      <header className="masthead home-masthead" role="banner">
        <button
          className="wordmark"
          onClick={() => goTo('return')}
          aria-label="Return to HEAV3NS title"
        >
          HEAV<span>3</span>NS
        </button>

        <div className="home-masthead__identity">
          <span className="home-carrier-dot" aria-hidden="true" />
          EXPERIMENTAL MEDIA LAB
        </div>

        <nav className="masthead__actions" aria-label="Main navigation">
          <Link href="/code" className="masthead__nav-link" aria-label="HEAV3NS-CODE Studio">CODE STUDIO</Link>
          <Link
            href="/majo"
            className="masthead__nav-link masthead__nav-link--accent"
            onClick={() => sound.playClick(1200, 0.02)}
            title="MAJO v2.0 AI-Powered Synthetic Resident & Chief Archivist"
          >
            ✦ MAJO AI
          </Link>
          <Link
            href="/research"
            className="masthead__nav-link masthead__nav-link--accent"
            onClick={() => sound.playClick(1050, 0.02)}
            title="HEAV3NS Working Papers: Intent-Driven Development (WP-001)"
          >
            RESEARCH
          </Link>
          <Link
            href="/governance"
            className="masthead__nav-link"
            style={{ color: '#d4af37', fontWeight: 700 }}
            onClick={() => sound.playClick(1050, 0.02)}
            title="Executive Commission 001: Foundational Governance Model"
          >
            👑 GOVERNANCE
          </Link>
          <details
            className="home-nav-more"
            onBlur={(event) => {
              if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
                event.currentTarget.open = false;
              }
            }}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.currentTarget.open = false;
                event.currentTarget.querySelector('summary')?.focus();
              }
            }}
          >
            <summary className="masthead__nav-link" aria-label="More destinations">MORE <span aria-hidden="true">⌄</span></summary>
            <nav className="home-nav-more__menu" aria-label="More destinations">
              <Link href="/governance" style={{ color: '#d4af37', fontWeight: 700 }}>👑 GOVERNANCE</Link>
              <Link href="/practitioners" style={{ color: '#f3e5ab' }}>✦ PRACTITIONERS</Link>
              <Link href="/practitioners/agents" style={{ color: '#4fc3f7' }}>🤖 AGENTS (AI)</Link>
              <Link href="/board" style={{ color: '#d4af37' }}>BOARD OF DIRECTORS</Link>
              <Link href="/cinematics">CINEMATICS</Link>
              <Link href="/nova" onClick={() => sound.playClick(1180, 0.02)}>NOVA STUDIO</Link>
              <Link href="/manifesto" onClick={() => sound.playClick(1050, 0.02)}>MANIFESTO</Link>
              <Link href="/amendments" onClick={() => sound.playClick(1060, 0.02)}>AMENDMENTS</Link>
              <Link href="/charter" onClick={() => sound.playClick(1070, 0.02)}>CHARTER</Link>
              <Link href="/self-activate" onClick={() => sound.playClick(1120, 0.02)}>SELF-ACTIVATE</Link>
              <Link href="/about" onClick={() => sound.playClick(1000, 0.02)}>ORIGIN ∕∕ UTAH</Link>
              <Link href="/contact" onClick={() => sound.playClick(1080, 0.02)}>CONTACT</Link>
              <a
                href="#site-footer"
                onClick={(event) => {
                  event.preventDefault();
                  sound.playClick(1150, 0.02);
                  document.getElementById('site-footer')?.scrollIntoView({ behavior: 'smooth' });
                  const input = document.querySelector('.site-footer__search-input') as HTMLInputElement;
                  setTimeout(() => input?.focus(), 450);
                }}
              >
                DIRECTORY & SITEMAP ↓
              </a>
            </nav>
          </details>
        </nav>
        <div className="home-masthead__controls">
          <MotionControl />
          <button
            className={`sound-toggle-btn ${soundEnabled ? 'sound-toggle-btn--active' : ''}`}
            onClick={toggleSound}
            aria-label="Toggle synthesized audio feedback"
            aria-pressed={soundEnabled}
          >
            AUDIO: {soundEnabled ? 'ON' : 'OFF'}
          </button>
        </div>
      </header>

      {/* A quiet chapter rail tracks the reader's position. */}
      <nav className="scene-index" aria-label="HEAV3NS composition chapters">
        {SCENES.map((scene, index) => (
          <button
            key={scene.id}
            className={`scene-index__item ${activeScene === scene.id ? 'is-active' : ''}`}
            onClick={() => goTo(scene.id)}
            aria-label={`Jump to scene ${index + 1}: ${scene.label}`}
            aria-current={activeScene === scene.id ? 'location' : undefined}
          >
            <span className="scene-index__num">{String(index + 1).padStart(2, '0')}</span>
            <b className="scene-index__label">{scene.shortLabel}</b>
          </button>
        ))}
        <button
          className="scene-index__item"
          onClick={() => {
            sound.playClick(1150, 0.02);
            document.getElementById('site-footer')?.scrollIntoView({ behavior: 'smooth' });
            const input = document.querySelector('.site-footer__search-input') as HTMLInputElement;
            setTimeout(() => input?.focus(), 450);
          }}
          aria-label="Jump to complete site directory and sitemap"
        >
          <span className="scene-index__num">11</span>
          <b className="scene-index__label">DIRECTORY</b>
        </button>
      </nav>

      {/* A compact mobile chapter selector and desktop position readout. */}
      <div className="home-position">
        <span className="home-position__number" aria-hidden="true">{String(SCENES.findIndex(scene => scene.id === activeScene) + 1).padStart(2, '0')} / {String(SCENES.length).padStart(2, '0')}</span>
        <select aria-label="Jump to a composition" value={activeScene} onChange={event => {
          if (event.target.value === 'site-footer') {
            sound.playClick(1150, 0.02);
            document.getElementById('site-footer')?.scrollIntoView({ behavior: 'smooth' });
            const input = document.querySelector('.site-footer__search-input') as HTMLInputElement;
            setTimeout(() => input?.focus(), 450);
          } else {
            goTo(event.target.value as SceneId);
          }
        }}>
          {SCENES.map(scene => <option value={scene.id} key={scene.id}>{scene.label}</option>)}
          <option value="site-footer">11 · Complete Site Directory & Sitemap</option>
        </select>
        <span className="home-position__signal" aria-hidden="true">{currentSceneMeta.signal}</span>
      </div>
 
      {/* CONTINUOUS COMPOSITION SURFACE */}
      <Comp01Return onProceed={() => goTo('joyzoning')} onExplorePurpose={() => goTo('purpose')} />
      <CompLabPurpose />
      <Comp02Joyzoning />
      <Comp04ACI />
      <Comp05Control />
      <Comp06Field />
      <Comp07Propagation />
      <Comp08Feats />
      <Comp09Objects />
      <Comp10Mandate gateState={gateState} onEnterThreshold={handleGateThreshold} />

      {/* Permanent Sticky Sound Chip Audio Dock (mirrors https://www.heav3ns.com/manifesto MandateAudioPlayer) */}
      <ChiptuneDeck />
    </main>
  );
}
