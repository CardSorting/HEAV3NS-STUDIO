'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { HorizonSequence } from '../motion/HorizonSequence';
import { chiptune, CHIPTUNE_TRACKS, type ChipState } from '../../core/chiptune';
import { sound } from '../../core/audio';

interface Comp01ReturnProps {
  onProceed: () => void;
  onExplorePurpose?: () => void;
}

export function Comp01Return({ onProceed, onExplorePurpose }: Comp01ReturnProps) {
  const [chipState, setChipState] = useState<ChipState>(() => chiptune.getState());

  useEffect(() => {
    return chiptune.subscribe(setChipState);
  }, []);

  const currentTrack = CHIPTUNE_TRACKS[chipState.trackIndex];
  const isPlaying = chipState.playing || chipState.starting;

  const scrollToSection = (id: string) => {
    sound.playClick(1200, 0.02);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      window.history.replaceState(null, '', `#${id}`);
    }
  };

  return (
    <section id="return" className="scene home-return" aria-label="The Return">
      <HorizonSequence />
      <div className="home-return__footer">
        <div className="home-return__thesis">
          <p className="home-return__lab-tag">EXPERIMENTAL MEDIA LAB // UTAH ORIGIN</p>
          <h2 className="home-return__headline">
            Frontier experimental media lab for{' '}
            <span className="hero-hl hero-hl--cyan">Autonomous Systems</span>,{' '}
            <span className="hero-hl hero-hl--acid">Coupled Intelligence (ACI)</span>, and{' '}
            <span className="hero-hl hero-hl--foil">Physical Hard Tech</span>.
          </h2>
          <span className="home-return__sub">
            We build software, systems, media, and physical artifacts for the agent age.
            We make things, release them, and study what survives contact with the world.
          </span>

          {/* Interactive Capability Keys with Micro-Animations (inspired by mom.agency) */}
          <ul className="home-hero__keys" aria-label="Core Lab Disciplines">
            <li className="home-hero__key-item">
              <button
                type="button"
                className="hero-key-btn hero-key-btn--terminal"
                onClick={() => scrollToSection('purpose-open-systems')}
                title="Inspect Autonomous Systems and HEAV3NS-CODE"
              >
                <span className="hero-key-icon hero-key-icon--terminal" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="4 17 10 11 4 5" />
                    <line x1="12" y1="19" x2="20" y2="19" />
                  </svg>
                  <span className="terminal-cursor" />
                </span>
                <span className="hero-key-label">Autonomous Systems</span>
              </button>
            </li>

            <li className="home-hero__key-item">
              <button
                type="button"
                className="hero-key-btn hero-key-btn--orbital"
                onClick={() => scrollToSection('purpose-aci')}
                title="Inspect Augmented Creative Intelligence (ACI)"
              >
                <span className="hero-key-icon hero-key-icon--orbital" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="3" fill="currentColor" />
                    <circle cx="12" cy="12" r="8" strokeDasharray="3 3" />
                  </svg>
                </span>
                <span className="hero-key-label">Coupled Intelligence (ACI)</span>
              </button>
            </li>

            <li className="home-hero__key-item">
              <button
                type="button"
                className="hero-key-btn hero-key-btn--prism"
                onClick={() => scrollToSection('purpose-hard-tech')}
                title="Inspect Hard Tech & Trading Card Game (TCG) Program"
              >
                <span className="hero-key-icon hero-key-icon--prism" aria-hidden="true">
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="5" y="3" width="14" height="18" rx="2" />
                    <path d="m8 7 8 10M16 7l-8 10" opacity="0.6" />
                  </svg>
                </span>
                <span className="hero-key-label">Physical Hard Tech (TCG)</span>
              </button>
            </li>

            <li className="home-hero__key-item">
              <button
                type="button"
                className="hero-key-btn hero-key-btn--wave"
                onClick={() => scrollToSection('purpose-media')}
                title="Inspect Speculative Media & Cinematics"
              >
                <span className="hero-key-icon hero-key-icon--wave" aria-hidden="true">
                  <span className="wave-bar wb1" />
                  <span className="wave-bar wb2" />
                  <span className="wave-bar wb3" />
                  <span className="wave-bar wb4" />
                </span>
                <span className="hero-key-label">Speculative Media</span>
              </button>
            </li>
          </ul>

          <div className="home-return__soundtrack-dock">
            <button
              type="button"
              className={`home-soundtrack-trigger ${isPlaying ? 'home-soundtrack-trigger--active' : ''}`}
              onClick={() => {
                sound.playClick(1300, 0.02);
                chiptune.togglePlay();
              }}
              title={isPlaying ? 'Pause Lab Soundtrack (Space)' : 'Transmit Lab Soundtrack (Space)'}
              aria-label={isPlaying ? 'Pause Lab Soundtrack' : 'Transmit Lab Soundtrack'}
            >
              <span className={`status-led ${isPlaying ? 'status-led--active' : ''}`} />
              <span className="trigger-tag">4-VOICE SOUND CHIP</span>
              <span className="trigger-divider">//</span>
              <strong className="trigger-title">{currentTrack.number}. {currentTrack.title}</strong>
              <span className="trigger-icon">{isPlaying ? '❚❚ PAUSE' : '▶ TRANSMIT'}</span>
            </button>
          </div>
        </div>

        <div className="home-return__actions">
          <button
            type="button"
            className="home-purpose-cta"
            onClick={() => {
              sound.playChirp(840, 0.06);
              if (onExplorePurpose) {
                onExplorePurpose();
              } else {
                scrollToSection('purpose');
              }
            }}
          >
            LAB PURPOSE & THESIS ↓
          </button>
          <button
            type="button"
            className="home-enter"
            onClick={() => {
              sound.playChirp(720, 0.08);
              onProceed();
            }}
          >
            EXPLORE THE LAB
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true">
              <path d="M14 4v20m-7-7 7 7 7-7" />
            </svg>
          </button>
          <Link className="home-broadcast-link" href="/broadcast">
            OPEN BROADCAST <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="m3 13 10-10M3 3h10v10" /></svg>
          </Link>
          <a
            className="home-broadcast-link"
            href="#site-footer"
            onClick={(e) => {
              e.preventDefault();
              sound.playClick(1100, 0.02);
              document.getElementById('site-footer')?.scrollIntoView({ behavior: 'smooth' });
              setTimeout(() => (document.querySelector('.site-footer__search-input') as HTMLInputElement)?.focus(), 450);
            }}
          >
            DIRECTORY & SITEMAP <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M8 3v10M3 8l5 5 5-5" /></svg>
          </a>
        </div>
      </div>

        <aside className="home-code-panel" aria-labelledby="home-code-panel-title">
          <div className="home-code-panel__art" aria-hidden="true">
            <Image
              src="/images/code/heav3ns-code-home-banner.webp"
              alt=""
              fill
              loading="eager"
              sizes="(max-width: 760px) 100vw, 100vw"
              className="home-code-panel__image"
            />
          </div>
          <div className="home-code-panel__copy">
            <p className="home-code-panel__eyebrow">BUILT HERE · AVAILABLE NOW FOR macOS</p>
            <h3 id="home-code-panel-title">Meet HEAV3NS-CODE</h3>
            <p>
              A native coding cockpit where an AI agent works in your project, shows its steps,
              and leaves you in control of what happens next.
            </p>
            <ul className="home-code-panel__signals" aria-label="HEAV3NS-CODE principles">
              <li>Local-first</li>
              <li>Reviewable actions</li>
              <li>Open source</li>
            </ul>
          </div>
          <div className="home-code-panel__actions">
            <Link className="home-code-panel__primary" href="/code">
              Explore HEAV3NS-CODE <span aria-hidden="true">↗</span>
            </Link>
            <Link className="home-code-panel__secondary" href="/download/dmg">
              Download for macOS
            </Link>
          </div>
        </aside>

      <div className="home-return__next" aria-hidden="true">
        <span>THE WORLD IS EDITABLE</span>
        <span>SCROLL TO BEGIN // LAB PURPOSE BELOW</span>
      </div>
    </section>
  );
}
