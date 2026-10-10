'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { HorizonSequence } from '../motion/HorizonSequence';
import { chiptune, CHIPTUNE_TRACKS, type ChipState } from '../../core/chiptune';
import { sound } from '../../core/audio';

interface Comp01ReturnProps {
  onProceed: () => void;
}

export function Comp01Return({ onProceed }: Comp01ReturnProps) {
  const [chipState, setChipState] = useState<ChipState>(() => chiptune.getState());

  useEffect(() => {
    return chiptune.subscribe(setChipState);
  }, []);

  const currentTrack = CHIPTUNE_TRACKS[chipState.trackIndex];
  const isPlaying = chipState.playing || chipState.starting;

  return (
    <section id="return" className="scene home-return" aria-label="The Return">
      <HorizonSequence />
      <div className="home-return__footer">
        <div className="home-return__thesis">
          <p>We are an experimental media lab.</p>
          <span>Software, systems, media, and physical artifacts for the agent age.</span>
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
          <button type="button" className="home-enter" onClick={() => { sound.playChirp(720, 0.08); onProceed(); }}>
            EXPLORE THE LAB
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M14 4v20m-7-7 7 7 7-7" /></svg>
          </button>
          <Link className="home-broadcast-link" href="/broadcast">OPEN BROADCAST <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="m3 13 10-10M3 3h10v10" /></svg></Link>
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
      <div className="home-return__next" aria-hidden="true"><span>THE WORLD IS EDITABLE</span><span>SCROLL TO BEGIN</span></div>
    </section>
  );
}
