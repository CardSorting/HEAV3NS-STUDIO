'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { chiptune, chipScore, CHIPTUNE_TRACKS, CHIP_PHASES, CHIP_STEPS, type ChipState } from '../../core/chiptune';

function TransportIcon({ playing }: { playing: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      {playing ? <path d="M6 4h4v16H6zm8 0h4v16h-4z" /> : <path d="m7 3 15 9-15 9z" />}
    </svg>
  );
}

function NextIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m4 4 12 8-12 8zm13 0h3v16h-3z" />
    </svg>
  );
}

function WaveformScope({ step, playing }: { step: number; playing: boolean }) {
  const width = 250;
  const height = 26;
  const midY = height / 2;
  const segments = 36;
  const points: string[] = [];

  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * width;
    const t = (i / segments) * Math.PI * 4;
    const phaseOffset = playing ? step * 0.22 : 0;
    // Two voices finding a shared orbit (Voice 1 Lead + Voice 2 Harmony)
    const v1 = Math.sin(t + phaseOffset) * (playing ? 6.5 : 3.5);
    const v2 = Math.cos(t * 1.5 - phaseOffset * 0.8) * (playing ? 4 : 2);
    const y = midY + v1 + v2;
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const pathData = `M ${points.join(' L ')}`;

  return (
    <div className="soundchip-scope-wrap" aria-hidden="true">
      <svg className="soundchip-scope" viewBox={`0 0 ${width} ${height}`}>
        <defs>
          <linearGradient id="orbitScopeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--line-mid)" stopOpacity="0.3" />
            <stop offset="35%" stopColor="var(--acid)" stopOpacity="0.85" />
            <stop offset="70%" stopColor="var(--bone)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--line-mid)" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <line x1="0" y1={midY} x2={width} y2={midY} stroke="rgba(255, 255, 255, 0.08)" strokeDasharray="3 4" />
        <path d={pathData} fill="none" stroke="url(#orbitScopeGrad)" strokeWidth={playing ? "1.6" : "1.2"} />
      </svg>
    </div>
  );
}

export function ChiptuneDeck() {
  const [state, setState] = useState<ChipState>(() => chiptune.getState());
  const [expanded, setExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const unsubscribe = chiptune.subscribe(setState);
    const leave = () => chiptune.pause();
    window.addEventListener('pagehide', leave);
    return () => {
      unsubscribe();
      window.removeEventListener('pagehide', leave);
      chiptune.pause();
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    };
  }, []);

  const previousExpanded = useRef(expanded);
  useLayoutEffect(() => {
    if (previousExpanded.current !== expanded) {
      (expanded ? closer : opener).current?.focus();
      previousExpanded.current = expanded;
    }
  }, [expanded]);

  const track = CHIPTUNE_TRACKS[state.trackIndex];
  const phase = CHIP_PHASES[Math.floor(state.step / 64)] || 'Arrival';
  const playing = state.playing || state.starting;
  const score = chipScore(state.trackIndex, state.step);
  const activeStep = state.step % 16;

  function open() {
    setIsHovered(false);
    setExpanded(true);
  }

  function close() {
    setExpanded(false);
  }

  const handleMouseEnter = () => {
    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    hoverTimeoutRef.current = setTimeout(() => {
      setIsHovered(false);
    }, 180);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Escape') {
      if (expanded) {
        event.preventDefault();
        close();
      } else if (isHovered) {
        event.preventDefault();
        setIsHovered(false);
      }
    } else if (event.key === ' ' && !expanded) {
      const targetTag = (event.target as HTMLElement).tagName.toLowerCase();
      if (targetTag !== 'input' && targetTag !== 'button') {
        event.preventDefault();
        void chiptune.togglePlay();
      }
    }
  };

  return (
    <aside
      className={`chiptune-deck soundchip ${
        expanded ? 'chiptune-deck--expanded' : 'chiptune-deck--minimized'
      } ${state.playing ? 'chiptune-deck--active' : ''}`}
      aria-label="HEAV3NS soundtrack"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onFocus={() => setIsHovered(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsHovered(false);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      {!expanded ? (
        <>
          <div className="soundchip-mini">
            <button
              type="button"
              className="soundchip-mini__play"
              onClick={() => chiptune.togglePlay()}
              aria-label={playing ? 'Pause soundtrack' : 'Play soundtrack'}
            >
              <TransportIcon playing={playing} />
            </button>

            <button
              ref={opener}
              type="button"
              className="soundchip-mini__open"
              onClick={open}
              aria-expanded={false}
              aria-label="Open soundtrack player"
            >
              <div className="soundchip-mini__meta">
                <span className="soundchip-mini__category">
                  <span
                    className={`soundchip-mini__led ${playing ? 'is-active' : ''}`}
                    aria-hidden="true"
                  />
                  <span>
                    {state.starting ? 'Starting…' : state.playing ? 'Now playing' : 'Lab soundtrack'}
                  </span>
                </span>
                <strong className="soundchip-mini__title">{track.title}</strong>
              </div>

              <div
                className={`soundchip-mini__eq ${playing ? 'is-playing' : ''}`}
                aria-hidden="true"
              >
                <span className="soundchip-mini__eq-bar" />
                <span className="soundchip-mini__eq-bar" />
                <span className="soundchip-mini__eq-bar" />
                <span className="soundchip-mini__eq-bar" />
              </div>
            </button>

            <button
              type="button"
              className="soundchip-mini__next"
              onClick={() => chiptune.nextTrack()}
              aria-label="Next track"
            >
              <NextIcon />
            </button>
          </div>

          {/* Compressed Minimalist Hover HUD: Oscilloscope & 4-Voice Virtualization (No Words) */}
          <div
            className={`soundchip-hovercard ${isHovered ? 'is-visible' : ''}`}
            role="tooltip"
            aria-label="Soundtrack preview"
            aria-hidden={!isHovered}
          >
            <div className="soundchip-hovercard__header">
              <span className="soundchip-hovercard__phase">{phase.toUpperCase()}</span>
              <span className="soundchip-hovercard__spec">{Math.round(track.bpm * state.warp)} BPM</span>
              <span className="soundchip-hovercard__bar-count">
                BAR {Math.floor(state.step / 16) + 1}/32
              </span>
            </div>

            {/* Coupled Dual-Voice Oscilloscope Waveform */}
            <WaveformScope step={state.step} playing={playing} />

            {/* 4-Voice Synthesizer Matrix & 16-Step Beat Grid */}
            <div className="soundchip-virtualizer" aria-hidden="true">
              <div className="soundchip-voices">
                <span className={`soundchip-voice ${score.lead !== null ? 'is-active' : ''}`} title="Lead Voice">
                  <span className="soundchip-voice__tag">L</span>
                  <span className="soundchip-voice__pip" />
                </span>
                <span className={`soundchip-voice ${score.harmony !== null ? 'is-active' : ''}`} title="Harmony Counterpoint">
                  <span className="soundchip-voice__tag">H</span>
                  <span className="soundchip-voice__pip" />
                </span>
                <span className={`soundchip-voice ${score.bass !== null ? 'is-active' : ''}`} title="Bass Drive">
                  <span className="soundchip-voice__tag">B</span>
                  <span className="soundchip-voice__pip" />
                </span>
                <span className={`soundchip-voice ${score.kick || score.snare || score.hat ? 'is-active' : ''}`} title="Percussion Pulse">
                  <span className="soundchip-voice__tag">D</span>
                  <span className="soundchip-voice__pip" />
                </span>
              </div>

              <div className="soundchip-step-grid">
                {Array.from({ length: 16 }).map((_, idx) => (
                  <span
                    key={idx}
                    className={`soundchip-step-dot ${idx === activeStep && playing ? 'is-current' : ''} ${
                      idx % 4 === 0 ? 'is-beat' : ''
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="soundchip-hovercard__progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${(state.step + 1) / CHIP_STEPS})` }} />
            </div>
          </div>
        </>
      ) : (
        <>
          <header className="soundchip-header">
            <span>HEAV3NS / SOUND CHIP</span>
            <button ref={closer} onClick={close} aria-label="Minimize soundtrack player">
              Minimize
            </button>
          </header>
          <div className="soundchip-body">
            <div className="soundchip-now">
              <span>
                {state.starting ? 'Starting…' : state.playing ? 'Now playing' : 'Paused'} ·{' '}
                {track.number} / {String(CHIPTUNE_TRACKS.length).padStart(2, '0')}
              </span>
              <h2>{track.title}</h2>
              <p>{track.lore}</p>
            </div>
            <div className="soundchip-position">
              <span>{phase}</span>
              <span>
                Bar {Math.floor(state.step / 16) + 1} / 32 · {Math.round(track.bpm * state.warp)} BPM
              </span>
            </div>
            <div className="soundchip-progress" aria-hidden="true">
              <span style={{ transform: `scaleX(${(state.step + 1) / CHIP_STEPS})` }} />
            </div>
            <div className="soundchip-transport">
              <button onClick={() => chiptune.prevTrack()} aria-label="Previous track or restart">
                Previous
              </button>
              <button
                className="soundchip-play"
                onClick={() => chiptune.togglePlay()}
                aria-label={playing ? 'Pause soundtrack' : 'Play soundtrack'}
              >
                <TransportIcon playing={playing} />
                {state.starting ? 'Cancel' : state.playing ? 'Pause' : 'Play'}
              </button>
              <button onClick={() => chiptune.nextTrack()} aria-label="Next track">
                Next
              </button>
            </div>
            <div className="soundchip-volume">
              <button
                aria-label={state.muted ? 'Unmute soundtrack' : 'Mute soundtrack'}
                aria-pressed={state.muted}
                onClick={() => chiptune.toggleMute()}
              >
                {state.muted ? 'Unmute' : 'Mute'}
              </button>
              <label htmlFor="chip-volume" className="soundchip-volume__label">
                Volume
              </label>
              <input
                id="chip-volume"
                type="range"
                min="0"
                max="100"
                value={Math.round(state.volume * 100)}
                onChange={(event) => chiptune.setVolume(Number(event.target.value) / 100)}
                aria-valuetext={`${Math.round(state.volume * 100)} percent${
                  state.muted ? ', muted' : ''
                }`}
              />
              <span>{state.muted ? 'Muted' : `${Math.round(state.volume * 100)}%`}</span>
            </div>
            <div className="soundchip-queue-heading">
              <h3>The lab in five movements</h3>
              <button
                aria-label="Repeat current track"
                aria-pressed={state.repeatOne}
                onClick={() => chiptune.toggleRepeat()}
              >
                {state.repeatOne ? 'Repeat one' : 'Play all'}
              </button>
            </div>
            <ol className="soundchip-queue">
              {CHIPTUNE_TRACKS.map((item, index) => (
                <li key={item.id}>
                  <button
                    aria-label={`Play ${item.title}`}
                    aria-current={index === state.trackIndex ? 'true' : undefined}
                    onClick={() => {
                      chiptune.setTrack(index);
                      void chiptune.play();
                    }}
                  >
                    <span>{item.number}</span>
                    <strong>{item.title}</strong>
                    <span>{item.bpm} BPM</span>
                  </button>
                </li>
              ))}
            </ol>
            <details className="soundchip-warp">
              <summary>Sound experiments</summary>
              <label htmlFor="chip-warp">
                Tempo & pitch <span>{state.warp.toFixed(2)}×</span>
              </label>
              <input
                id="chip-warp"
                type="range"
                min="0.6"
                max="1.6"
                step="0.05"
                value={state.warp}
                onChange={(event) => chiptune.setWarp(Number(event.target.value))}
                aria-valuetext={`${state.warp.toFixed(2)} times speed and pitch`}
              />
              <button onClick={() => chiptune.setWarp(1)} disabled={state.warp === 1}>
                Reset to original
              </button>
            </details>
          </div>
        </>
      )}
      {state.error && (
        <p className="soundchip-error" role="alert">
          {state.error}
        </p>
      )}
    </aside>
  );
}
