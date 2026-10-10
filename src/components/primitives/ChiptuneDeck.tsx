'use client';

/**
 * [LAYER: UI] ChiptuneDeck: Permanent Sticky Sound Chip Audio Dock
 * Matches the exact architecture and ergonomics of https://www.heav3ns.com/manifesto (MandateAudioPlayer):
 * - Permanent sticky fixed dock pinned at the bottom of the viewport
 * - 3-Zone layout: Track Identity, Primary Transport & Sequencer Scrubber, 4-Voice Matrix & Controls
 * - 4-Voice Synthesizer Matrix real-time LED telemetry (Lead, Harmony, Bass, Drums)
 * - Timeline Scrubber across all 32 bars with hover bar preview
 * - High-definition Dual-Voice Oscilloscope waveform and 16-step beat grid
 * - Cinematic Expandable Scope Drawer with 5-movement tracklist selector
 * - Full keyboard navigation ergonomics (Space, Arrows, M, L, V, Esc)
 */

import React, { useEffect, useState, useCallback, useRef } from 'react';
import {
  chiptune,
  chipScore,
  CHIPTUNE_TRACKS,
  CHIP_PHASES,
  CHIP_STEPS,
  type ChipState,
} from '../../core/chiptune';
import { sound } from '../../core/audio';

function volToDb(vol: number): string {
  if (vol <= 0.001) return '-∞ dB';
  const db = Math.round(20 * Math.log10(vol));
  return `${db} dB`;
}

function WaveformScope({
  step,
  playing,
  height = 26,
  width = 250,
}: {
  step: number;
  playing: boolean;
  height?: number;
  width?: number;
}) {
  const midY = height / 2;
  const segments = 36;
  const points: string[] = [];

  for (let i = 0; i <= segments; i++) {
    const x = (i / segments) * width;
    const t = (i / segments) * Math.PI * 4;
    const phaseOffset = playing ? step * 0.22 : 0;
    // Two voices finding a shared orbit (Voice 1 Lead + Voice 2 Harmony)
    const v1 = Math.sin(t + phaseOffset) * (playing ? height * 0.25 : height * 0.14);
    const v2 = Math.cos(t * 1.5 - phaseOffset * 0.8) * (playing ? height * 0.16 : height * 0.08);
    const y = midY + v1 + v2;
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const pathData = `M ${points.join(' L ')}`;

  return (
    <div className="soundchip-scope-wrap" style={{ height }} aria-hidden="true">
      <svg className="soundchip-scope" viewBox={`0 0 ${width} ${height}`} style={{ width: '100%', height: '100%' }}>
        <defs>
          <linearGradient id="orbitScopeGradChip" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--line-mid)" stopOpacity="0.3" />
            <stop offset="35%" stopColor="var(--acid)" stopOpacity="0.85" />
            <stop offset="70%" stopColor="var(--bone)" stopOpacity="0.95" />
            <stop offset="100%" stopColor="var(--line-mid)" stopOpacity="0.3" />
          </linearGradient>
        </defs>
        <line x1="0" y1={midY} x2={width} y2={midY} stroke="rgba(255, 255, 255, 0.08)" strokeDasharray="3 4" />
        <path d={pathData} fill="none" stroke="url(#orbitScopeGradChip)" strokeWidth={playing ? '1.8' : '1.2'} />
      </svg>
    </div>
  );
}

export function ChiptuneDeck() {
  const [state, setState] = useState<ChipState>(() => chiptune.getState());
  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [isCockpitExpanded, setIsCockpitExpanded] = useState<boolean>(false);
  const [showWarpMenu, setShowWarpMenu] = useState<boolean>(false);

  const [showShortcutsModal, setShowShortcutsModal] = useState<boolean>(false);

  // Scrubber Hover state
  const [hoverStep, setHoverStep] = useState<number | null>(null);
  const [hoverPercent, setHoverPercent] = useState<number>(0);
  const scrubberTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const unsubscribe = chiptune.subscribe(setState);
    const leave = () => chiptune.pause();
    window.addEventListener('pagehide', leave);
    return () => {
      unsubscribe();
      window.removeEventListener('pagehide', leave);
      chiptune.pause();
    };
  }, []);

  const track = CHIPTUNE_TRACKS[state.trackIndex];
  const phase = CHIP_PHASES[Math.floor(state.step / 64)] || 'Arrival';
  const playing = state.playing || state.starting;
  const score = chipScore(state.trackIndex, state.step);
  const activeStep = state.step % 16;
  const currentBar = Math.floor(state.step / 16) + 1;
  const progressPercent = ((state.step + 1) / CHIP_STEPS) * 100;
  const currentVolume = state.muted ? 0 : state.volume;

  // Keyboard ergonomics (Space, ArrowLeft, ArrowRight, M, L, V, Esc, ?)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const activeEl = document.activeElement;
      const isInput =
        activeEl?.tagName === 'INPUT' ||
        activeEl?.tagName === 'TEXTAREA' ||
        (activeEl as HTMLElement)?.isContentEditable;

      if (isInput) return;

      if (e.code === 'Space') {
        e.preventDefault();
        sound.playClick(1200, 0.02);
        chiptune.togglePlay();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        chiptune.prevTrack();
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        chiptune.nextTrack();
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        sound.playClick(900, 0.02);
        chiptune.toggleMute();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        sound.playClick(1100, 0.02);
        chiptune.toggleRepeat();
      } else if (e.key === 'v' || e.key === 'V') {
        e.preventDefault();
        sound.playClick(1150, 0.02);
        setIsCockpitExpanded((prev) => !prev);
      } else if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        setShowShortcutsModal((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (isCockpitExpanded) setIsCockpitExpanded(false);
        if (showShortcutsModal) setShowShortcutsModal(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCockpitExpanded, showShortcutsModal]);

  const handleTogglePlay = useCallback(() => {
    sound.playClick(1300, 0.02);
    chiptune.togglePlay();
  }, []);

  const handleScrubberMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrubberTrackRef.current) return;
    const rect = scrubberTrackRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const pct = x / rect.width;
    setHoverPercent(pct * 100);
    setHoverStep(Math.floor(pct * CHIP_STEPS));
  };

  const handleScrubberMouseLeave = () => {
    setHoverStep(null);
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value, 10);
    chiptune.seekStep(val);
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    chiptune.setVolume(vol);
  };

  return (
    <aside
      id="soundchip"
      className={`master-audio-dock soundchip-master-dock ${
        isMinimized ? 'master-audio-dock--minimized' : ''
      } ${isCockpitExpanded ? 'master-audio-dock--expanded' : ''}`}
      role="region"
      aria-label="HEAV3NS Sound Chip Cartridge Synthesizer"
    >
      {/* 0. KEYBOARD SHORTCUTS MODAL HUD */}
      {showShortcutsModal && (
        <div
          className="shortcuts-modal-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Sound Chip Synthesizer Keyboard Shortcuts"
          onClick={() => setShowShortcutsModal(false)}
        >
          <div className="shortcuts-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="shortcuts-modal-header">
              <span className="shortcuts-tag">HEAV3NS SOUND CHIP // KEYBOARD CONTROLS</span>
              <button
                type="button"
                className="shortcuts-close"
                onClick={() => setShowShortcutsModal(false)}
                aria-label="Close shortcuts"
              >
                ✕
              </button>
            </div>

            <div className="shortcuts-grid">
              <div className="shortcut-row">
                <kbd>SPACE</kbd>
                <span>Transmit / Pause Sound Chip</span>
              </div>
              <div className="shortcut-row">
                <kbd>← / →</kbd>
                <span>Previous / Next Movement</span>
              </div>
              <div className="shortcut-row">
                <kbd>M</kbd>
                <span>Mute / Unmute Hardware Synthesizer</span>
              </div>
              <div className="shortcut-row">
                <kbd>L</kbd>
                <span>Toggle Repeat (Repeat 1 / Play All 5)</span>
              </div>
              <div className="shortcut-row">
                <kbd>V</kbd>
                <span>Toggle Full Oscilloscope Cockpit</span>
              </div>
              <div className="shortcut-row">
                <kbd>?</kbd>
                <span>Open This Keyboard Shortcuts HUD</span>
              </div>
              <div className="shortcut-row">
                <kbd>ESC</kbd>
                <span>Close Cockpit Drawer / Modal</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {/* 1. CINEMATIC EXPANDABLE SYNTHESIS COCKPIT DRAWER */}
      {isCockpitExpanded && (
        <div className="dock-cockpit-drawer" role="dialog" aria-label="Expanded Sound Chip Scope">
          <div className="cockpit-drawer-header">
            <div className="cockpit-title-group">
              <span className="cockpit-dot" />
              <strong className="cockpit-title">
                SOUND CHIP // {track.number}. {track.title}
              </strong>
              <span className="cockpit-spec">
                4-VOICE QUAD CARTRIDGE • {Math.round(track.bpm * state.warp)} BPM • 128 STEPS
              </span>
            </div>

            <div className="cockpit-controls-right">
              {/* 5-Movement Track Selector Tabs */}
              <div className="cockpit-mode-tabs" role="tablist">
                {CHIPTUNE_TRACKS.map((t, idx) => (
                  <button
                    key={t.id}
                    type="button"
                    role="tab"
                    aria-selected={idx === state.trackIndex}
                    className={`cockpit-tab ${idx === state.trackIndex ? 'cockpit-tab--active' : ''}`}
                    onClick={() => {
                      sound.playClick(1100, 0.02);
                      chiptune.setTrack(idx);
                      if (!playing) void chiptune.play();
                    }}
                    title={`Movement ${t.number}: ${t.title}`}
                  >
                    {t.number} {t.title.split(' ')[0]}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className="cockpit-close-btn"
                onClick={() => {
                  sound.playClick(900, 0.02);
                  setIsCockpitExpanded(false);
                }}
                title="Collapse Visualizer Cockpit (Esc)"
                aria-label="Collapse Visualizer Cockpit"
              >
                ✕ COLLAPSE
              </button>
            </div>
          </div>

          {/* High-Definition 120px Waveform Scope & 16-Step Beat Grid */}
          <div className="cockpit-canvas-box" style={{ padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
            <WaveformScope step={state.step} playing={playing} height={64} width={700} />

            {/* 16-Step Sequencer Beat Grid & 4-Voice Status */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ font: '700 10px var(--mono)', color: 'var(--silver)', letterSpacing: '0.08em' }}>
                  STEP SEQUENCER [{activeStep + 1}/16]
                </span>
                <div className="soundchip-step-grid" style={{ display: 'flex', gap: '6px' }}>
                  {Array.from({ length: 16 }).map((_, idx) => (
                    <span
                      key={idx}
                      className={`soundchip-step-dot ${idx === activeStep && playing ? 'is-current' : ''} ${
                        idx % 4 === 0 ? 'is-beat' : ''
                      }`}
                      style={{
                        width: '8px',
                        height: '8px',
                        borderRadius: '2px',
                        background: idx === activeStep && playing ? 'var(--acid)' : idx % 4 === 0 ? 'rgba(255,255,255,0.25)' : 'rgba(255,255,255,0.08)',
                        boxShadow: idx === activeStep && playing ? '0 0 8px var(--acid)' : 'none',
                        transition: 'all 0.06s ease',
                      }}
                    />
                  ))}
                </div>
              </div>

              {/* Poetic Track Lore */}
              <div style={{ font: '450 11px var(--sans)', color: 'var(--silver-light)', fontStyle: 'italic', maxWidth: '420px', textAlign: 'right' }}>
                "{track.lore}"
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. MINIMIZED FLOATING PILL */}
      {isMinimized ? (
        <div className="dock-pill">
          <button
            className="dock-pill__play-btn"
            onClick={handleTogglePlay}
            title={playing ? 'Pause Soundtrack (Space)' : 'Play Soundtrack (Space)'}
            aria-label={playing ? 'Pause Lab Soundtrack' : 'Play Lab Soundtrack'}
          >
            <span className={`status-led ${playing ? 'status-led--active' : ''}`} />
            <span className="pill-title">
              CHIP // {track.number}. {track.title} // {playing ? 'TRANSMITTING' : 'IDLE'}
            </span>
            <span className="pill-time">BAR {currentBar}/32</span>
          </button>

          <button
            className="dock-pill__expand-btn"
            onClick={() => {
              sound.playClick(1000, 0.02);
              setIsMinimized(false);
            }}
            title="Expand Full Sound Chip Dock Bar"
            aria-label="Expand Sound Chip Dock"
          >
            ▲ DOCK
          </button>
        </div>
      ) : (
        /* 3. CANONICAL PERMANENT STICKY DOCK BAR (SPOTIFY / APPLE MUSIC STANDARD) */
        <div className="dock-bar">
          {/* ZONE 1: TRACK IDENTITY (Left) */}
          <div className="dock-zone dock-zone--left">
            <div
              className={`track-disc ${playing ? 'track-disc--spin' : ''}`}
              aria-hidden="true"
              onClick={() => {
                sound.playClick(1050, 0.02);
                setIsCockpitExpanded(!isCockpitExpanded);
              }}
              title="Click to toggle Scope Drawer (V)"
            >
              <span className="disc-core" />
            </div>

            <div className="track-info" onClick={() => setIsCockpitExpanded(!isCockpitExpanded)} style={{ cursor: 'pointer' }}>
              <div className="track-title-row">
                <strong className="track-title">
                  {track.number}. {track.title}
                </strong>
                <span className="track-badge">
                  {Math.round(track.bpm * state.warp)} BPM
                </span>
              </div>
              <div className="track-sub-row">
                <span className="track-lore">{phase.toUpperCase()} · BAR {currentBar}/32</span>
                <span className="track-spec">4-VOICE SYNTH</span>
              </div>
            </div>
          </div>

          {/* ZONE 2: PRIMARY TRANSPORT & TIMELINE SCRUBBER (Center) */}
          <div className="dock-zone dock-zone--center">
            {/* Top Transport Buttons */}
            <div className="transport-row">
              <button
                type="button"
                className="transport-btn transport-btn--sec"
                onClick={() => {
                  sound.playClick(900, 0.02);
                  chiptune.prevTrack();
                }}
                title="Previous Track (|◀ / ←)"
                aria-label="Previous Track"
              >
                |◀
              </button>

              <button
                type="button"
                className="transport-btn transport-btn--sec"
                onClick={() => {
                  sound.playClick(900, 0.02);
                  chiptune.seekStep(state.step - 16);
                }}
                title="Rewind 1 Bar (16 steps)"
                aria-label="Rewind 1 Bar"
              >
                ↺ 16
              </button>

              {/* Master Monumental Play / Pause Button */}
              <button
                type="button"
                className={`transport-btn transport-btn--play ${
                  playing ? 'transport-btn--playing' : ''
                }`}
                onClick={handleTogglePlay}
                title={playing ? 'Pause Audio (Space)' : 'Transmit Sound Chip Soundtrack (Space)'}
                aria-label={playing ? 'Pause Lab Soundtrack' : 'Play Lab Soundtrack'}
              >
                <span className="play-icon">{playing ? '❚❚' : '▶'}</span>
                <span className="play-label">{playing ? 'PAUSE' : 'TRANSMIT'}</span>
              </button>

              <button
                type="button"
                className="transport-btn transport-btn--sec"
                onClick={() => {
                  sound.playClick(900, 0.02);
                  chiptune.seekStep(state.step + 16);
                }}
                title="Forward 1 Bar (16 steps)"
                aria-label="Forward 1 Bar"
              >
                ↻ 16
              </button>

              <button
                type="button"
                className="transport-btn transport-btn--sec"
                onClick={() => {
                  sound.playClick(900, 0.02);
                  chiptune.nextTrack();
                }}
                title="Next Track (▶| / →)"
                aria-label="Next Track"
              >
                ▶|
              </button>

              <button
                type="button"
                className={`transport-btn transport-btn--sec ${state.repeatOne ? 'transport-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  chiptune.toggleRepeat();
                }}
                title={`Repeat: ${state.repeatOne ? 'REPEAT CURRENT' : 'PLAY ALL 5'} (L)`}
                aria-label="Toggle Repeat Mode"
              >
                ↻ {state.repeatOne ? '1' : 'ALL'}
              </button>
            </div>

            {/* Bottom Timeline Scrubber with Bar Hover Tooltip */}
            <div className="scrubber-row">
              <span className="time-display time-display--curr">
                BAR {currentBar}
              </span>

              <div
                className="scrubber-bar-track"
                ref={scrubberTrackRef}
                onMouseMove={handleScrubberMouseMove}
                onMouseLeave={handleScrubberMouseLeave}
              >
                <input
                  type="range"
                  min="0"
                  max={CHIP_STEPS - 1}
                  step="1"
                  value={state.step}
                  onChange={handleSeek}
                  className="scrubber-native-input"
                  aria-label="Step Sequencer timeline position"
                />
                <div className="scrubber-fill-bar" style={{ width: `${progressPercent}%` }} />

                {/* Hover Scrubber Line & Tooltip */}
                {hoverStep !== null && (
                  <>
                    <div
                      className="scrubber-hover-line"
                      style={{ left: `${hoverPercent}%` }}
                      aria-hidden="true"
                    />
                    <div
                      className="scrubber-hover-tooltip"
                      style={{ left: `${hoverPercent}%` }}
                      aria-hidden="true"
                    >
                      BAR {Math.floor(hoverStep / 16) + 1} / 32
                    </div>
                  </>
                )}
              </div>

              <span className="time-display time-display--total">
                32 BARS
              </span>
            </div>
          </div>

          {/* ZONE 3: 4-VOICE SYNTH MATRIX, SCOPE TOGGLE & VOLUME (Right) */}
          <div className="dock-zone dock-zone--right">
            {/* 4-Voice Synthesizer Matrix LEDs (Lead, Harmony, Bass, Drums) */}
            <div
              className="soundchip-voices"
              style={{ display: 'flex', alignItems: 'center', gap: '5px', padding: '0 4px' }}
              title="4-Voice Hardware Synthesis Matrix (L: Lead, H: Harmony, B: Bass, D: Drums)"
            >
              <span
                className={`soundchip-voice ${score.lead !== null ? 'is-active' : ''}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                  background: 'rgba(255,255,255,0.06)',
                  padding: '2px 5px',
                  borderRadius: '3px',
                  fontSize: '9px',
                  fontFamily: 'var(--mono)',
                  color: score.lead !== null ? 'var(--acid)' : 'var(--ash)',
                  border: score.lead !== null ? '1px solid var(--acid)' : '1px solid transparent',
                }}
              >
                <span>L</span>
                <span
                  style={{
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: score.lead !== null ? 'var(--acid)' : 'var(--ash)',
                    boxShadow: score.lead !== null ? '0 0 6px var(--acid)' : 'none',
                  }}
                />
              </span>

              <span
                className={`soundchip-voice ${score.harmony !== null ? 'is-active' : ''}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                  background: 'rgba(255,255,255,0.06)',
                  padding: '2px 5px',
                  borderRadius: '3px',
                  fontSize: '9px',
                  fontFamily: 'var(--mono)',
                  color: score.harmony !== null ? 'var(--acid)' : 'var(--ash)',
                  border: score.harmony !== null ? '1px solid var(--acid)' : '1px solid transparent',
                }}
              >
                <span>H</span>
                <span
                  style={{
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: score.harmony !== null ? 'var(--acid)' : 'var(--ash)',
                    boxShadow: score.harmony !== null ? '0 0 6px var(--acid)' : 'none',
                  }}
                />
              </span>

              <span
                className={`soundchip-voice ${score.bass !== null ? 'is-active' : ''}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                  background: 'rgba(255,255,255,0.06)',
                  padding: '2px 5px',
                  borderRadius: '3px',
                  fontSize: '9px',
                  fontFamily: 'var(--mono)',
                  color: score.bass !== null ? 'var(--acid)' : 'var(--ash)',
                  border: score.bass !== null ? '1px solid var(--acid)' : '1px solid transparent',
                }}
              >
                <span>B</span>
                <span
                  style={{
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: score.bass !== null ? 'var(--acid)' : 'var(--ash)',
                    boxShadow: score.bass !== null ? '0 0 6px var(--acid)' : 'none',
                  }}
                />
              </span>

              <span
                className={`soundchip-voice ${score.kick || score.snare || score.hat ? 'is-active' : ''}`}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '3px',
                  background: 'rgba(255,255,255,0.06)',
                  padding: '2px 5px',
                  borderRadius: '3px',
                  fontSize: '9px',
                  fontFamily: 'var(--mono)',
                  color: score.kick || score.snare || score.hat ? 'var(--acid)' : 'var(--ash)',
                  border: score.kick || score.snare || score.hat ? '1px solid var(--acid)' : '1px solid transparent',
                }}
              >
                <span>D</span>
                <span
                  style={{
                    width: '4px',
                    height: '4px',
                    borderRadius: '50%',
                    background: score.kick || score.snare || score.hat ? 'var(--acid)' : 'var(--ash)',
                    boxShadow: score.kick || score.snare || score.hat ? '0 0 6px var(--acid)' : 'none',
                  }}
                />
              </span>
            </div>

            {/* Inline Mini Scope Visualizer Strip */}
            <div
              className="dock-inline-vis"
              onClick={() => {
                sound.playClick(1100, 0.02);
                setIsCockpitExpanded(!isCockpitExpanded);
              }}
              title="Click to toggle Full Scope Drawer (V)"
              role="button"
              tabIndex={0}
              aria-label="Toggle Full Scope Drawer"
              style={{ width: '80px', height: '30px', overflow: 'hidden' }}
            >
              <WaveformScope step={state.step} playing={playing} height={30} width={80} />
            </div>

            {/* Scope Cockpit Toggle Button */}
            <button
              type="button"
              className={`utility-btn ${isCockpitExpanded ? 'utility-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setIsCockpitExpanded(!isCockpitExpanded);
              }}
              title="Toggle Full Synthesis Scope Cockpit (V / Esc)"
              aria-label="Toggle Scope Cockpit"
            >
              {isCockpitExpanded ? '▼ SCOPE' : '▲ SCOPE'}
            </button>

            {/* Tempo Warp Speed Selector */}
            <div className="speed-wrap" style={{ position: 'relative' }}>
              <button
                type="button"
                className="utility-btn utility-btn--speed"
                onClick={() => setShowWarpMenu(!showWarpMenu)}
                title="Synthesizer Pitch & Tempo Warp"
                aria-label="Change Synthesizer Warp"
              >
                {state.warp.toFixed(2)}×
              </button>
              {showWarpMenu && (
                <div className="speed-menu" role="menu" style={{ position: 'absolute', bottom: 'calc(100% + 6px)', right: 0 }}>
                  {[0.8, 1.0, 1.2, 1.4].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      role="menuitem"
                      className={`speed-menu-item ${state.warp === rate ? 'speed-menu-item--active' : ''}`}
                      onClick={() => {
                        sound.playClick(1050, 0.02);
                        chiptune.setWarp(rate);
                        setShowWarpMenu(false);
                      }}
                    >
                      {rate.toFixed(1)}×
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Volume Control */}
            <div className="volume-group" title={`Volume: ${Math.round(currentVolume * 100)}% (${volToDb(currentVolume)})`}>
              <button
                type="button"
                className={`vol-mute-btn ${state.muted ? 'vol-mute-btn--muted' : ''}`}
                onClick={() => {
                  sound.playClick(900, 0.02);
                  chiptune.toggleMute();
                }}
                title={state.muted ? 'Unmute (M)' : 'Mute (M)'}
                aria-label={state.muted ? 'Unmute Soundtrack' : 'Mute Soundtrack'}
              >
                {state.muted ? '🔇' : currentVolume > 0.5 ? '🔊' : '🔉'}
              </button>
              <input
                type="range"
                min="0"
                max="1"
                step="0.02"
                value={currentVolume}
                onChange={handleVolumeChange}
                className="vol-slider"
                aria-label="Volume level"
              />
              <span className="vol-text">
                {Math.round(currentVolume * 100)}%
              </span>
            </div>

            {/* Keyboard Shortcuts Trigger Button */}
            <button
              type="button"
              className="utility-btn utility-btn--keys"
              onClick={() => {
                sound.playClick(1000, 0.02);
                setShowShortcutsModal(true);
              }}
              title="Keyboard Shortcuts (?)"
              aria-label="Keyboard Shortcuts"
            >
              ⌨
            </button>

            {/* Minimize / Dismiss to Pill Button */}
            <button
              type="button"
              className="utility-btn utility-btn--minimize"
              onClick={() => {
                sound.playClick(900, 0.02);
                setIsCockpitExpanded(false);
                setIsMinimized(true);
              }}
              title="Minimize to Floating Pill"
              aria-label="Minimize Audio Dock"
            >
              —
            </button>
          </div>
        </div>
      )}
    </aside>
  );
}
