'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Reticle } from '../primitives/Reticle';
import { sound } from '../../core/audio';
import { mandateAudio, type MandateAudioState } from '../../core/mandate-audio';
import { DoctrineSegmentedNav } from '../navigation/DoctrineSegmentedNav';

export function ManifestoHero() {
  const [audioState, setAudioState] = useState<MandateAudioState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.85,
    isMuted: false,
    isLoaded: false,
    hasInteracted: false,
    isLooping: true,
    playbackRate: 1.0,
  });

  useEffect(() => {
    mandateAudio.init();
    const unsubscribe = mandateAudio.subscribe((s) => {
      setAudioState(s);
    });
    return () => {
      unsubscribe();
    };
  }, []);

  const handleToggleAudio = () => {
    sound.playClick(1400, 0.03);
    mandateAudio.toggle();
  };

  return (
    <section id="manifesto-hero" className="manifesto-hero">
      {/* Background Reticle Grid */}
      <div className="manifesto-hero__grid-bg" aria-hidden="true">
        <Reticle color="acid" size={600} />
      </div>

      <div className="manifesto-hero__inner">
        {/* Document Classification Header */}
        <div className="manifesto-hero__meta">
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <MachineLabel accent dot prefix="DOCUMENT REGISTER">
              HEAV3NS-DOC-001 // THE MANIFESTO
            </MachineLabel>
            <DoctrineSegmentedNav activeDoc="manifesto" />
          </div>
          <div className="manifesto-hero__classification">
            <span>CLASSIFICATION: UNRESTRICTED BROADCAST</span>
            <span>EDITION: 2026.01 // RECOVERED</span>
            <span>ORIGIN: SALT LAKE CITY, UTAH</span>
          </div>
        </div>

        {/* Monumental Wordmark */}
        <div className="manifesto-hero__title-wrap">
          <h1 className="manifesto-hero__brand">
            HEAV<span className="text-acid">3</span>NS
          </h1>
          <span className="manifesto-hero__subtitle">
            EXPERIMENTAL MEDIA LAB
          </span>
        </div>

        {/* Declaration Plaque */}
        <div className="manifesto-hero__plaque">
          <p className="manifesto-hero__thesis">
            BILLIONS. MUST. COMPUTE.
            THE RESPONSIBILITY TO CREATE MUST REACH THE PEOPLE CAPABLE OF CARRYING IT.
            HEAV3NS BEGINS IN SALT LAKE CITY, UTAH. THE WORK MUST REACH BEYOND US.
          </p>

          <div className="manifesto-doctrine-prose">
            <p>This is the founder’s mandate: establish Utah and Salt Lake City as the birthplace of the generative age. Give human intention instruments, collaborators, and a place to become real. Pierce the HEAV3NS through the work we bring into existence.</p>
            <p>We demand belief that takes a risk, action that leaves an artifact, and propagation that gives someone else the power to act. The first responsibility is ours. The next can be yours.</p>
          </div>

          {/* Unified Hero Soundtrack Callout Card */}
          <div className="manifesto-hero__soundtrack-card" role="region" aria-label="Manifesto Soundtrack Transmitter">
            <div className="soundtrack-card__meta">
              <div className="soundtrack-card__status-line">
                <span className={`status-led ${audioState.isPlaying ? 'status-led--active' : ''}`} />
                <span className="soundtrack-card__tag">CANONICAL SOUNDTRACK // MANDATE.MP3</span>
                <span className="soundtrack-card__spec">44.1kHz • 320K STEREO</span>
              </div>
              <p className="soundtrack-card__desc">
                TRANSMITTING A SIGNAL FROM THE HEAV3NS EXPERIMENTAL MEDIA LAB.
              </p>
            </div>

            <div className="soundtrack-card__actions">
              <button
                className={`soundtrack-card__play-btn ${
                  audioState.isPlaying ? 'soundtrack-card__play-btn--active' : ''
                }`}
                onClick={handleToggleAudio}
                aria-label={audioState.isPlaying ? 'Pause Mandate Soundtrack' : 'Play Mandate Soundtrack'}
              >
                <span className="btn-icon">{audioState.isPlaying ? '❚❚' : '▶'}</span>
                <span>{audioState.isPlaying ? 'PAUSE SOUNDTRACK' : 'PLAY SOUNDTRACK'}</span>
                <span className="btn-badge">OST</span>
              </button>

              {/* Animated wave bars indicating audio transmission */}
              <div
                className={`soundtrack-wave-badge ${audioState.isPlaying ? 'soundtrack-wave-badge--active' : ''}`}
                aria-hidden="true"
              >
                <span className="wave-bar wave-bar--1" />
                <span className="wave-bar wave-bar--2" />
                <span className="wave-bar wave-bar--3" />
                <span className="wave-bar wave-bar--4" />
                <span className="wave-bar wave-bar--5" />
              </div>
            </div>
          </div>

          <div className="manifesto-hero__quick-links">
            <Link
              href="/"
              className="hero-nav-chip"
              onClick={() => {
                sound.playClick(950, 0.02);
                mandateAudio.pause(true);
              }}
            >
              ← ENTER THE CREATIVE WORLD
            </Link>
            <Link
              href="/about"
              className="hero-nav-chip hero-nav-chip--accent"
              onClick={() => {
                sound.playClick(1050, 0.02);
                mandateAudio.pause(true);
              }}
            >
              WHY UTAH. WHY HERE. →
            </Link>
            <Link
              href="/self-activate"
              className="hero-nav-chip"
              onClick={() => {
                sound.playClick(1150, 0.02);
                mandateAudio.pause(true);
              }}
            >
              TAKE UP THE WORK →
            </Link>
            <Link
              href="/amendments"
              className="hero-nav-chip"
              style={{ border: '1px solid var(--line-mid)', color: 'var(--acid)' }}
              onClick={() => {
                sound.playClick(1050, 0.02);
                mandateAudio.pause(true);
              }}
            >
              INSTITUTIONAL AMENDMENTS (I & II) →
            </Link>
            <Link
              href="/charter"
              className="hero-nav-chip"
              style={{ border: '1px solid var(--line-mid)', color: '#64d2ff' }}
              onClick={() => {
                sound.playClick(1100, 0.02);
                mandateAudio.pause(true);
              }}
            >
              CHARTER: PARTNERSHIPS & ARTISTS →
            </Link>
          </div>
        </div>

        {/* Bottom Registration Stamps */}
        <div className="manifesto-hero__stamps">
          <ArchivalBadge serial="H3-MANIFESTO-CANON" classification="PRIMARY SIGNAL" variant="target" />
          <span className="manifesto-hero__geo">40°45&apos;24&quot;N 111°53&apos;50&quot;W • HIGH DESERT</span>
          <ArchivalBadge serial="EARTH-INSTANCE" classification="TRANSMITTING" variant="barcode" />
        </div>
      </div>
    </section>
  );
}
