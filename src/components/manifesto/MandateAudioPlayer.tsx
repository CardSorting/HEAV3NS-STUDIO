'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { mandateAudio, type MandateAudioState } from '../../core/mandate-audio';
import { sound } from '../../core/audio';
import { MandateVisualizerCanvas, type VisualizerMode } from './MandateVisualizerCanvas';

function formatTime(seconds: number): string {
  if (isNaN(seconds) || seconds < 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

function volToDb(vol: number): string {
  if (vol <= 0.001) return '-∞ dB';
  const db = Math.round(20 * Math.log10(vol));
  return `${db} dB`;
}

export function MandateAudioPlayer() {
  const [state, setState] = useState<MandateAudioState>({
    isPlaying: false,
    currentTime: 0,
    duration: 0,
    volume: 0.35,
    isMuted: false,
    isLoaded: false,
    hasInteracted: false,
    isLooping: true,
    playbackRate: 1.0,
  });

  const [isMinimized, setIsMinimized] = useState<boolean>(false);
  const [isCockpitExpanded, setIsCockpitExpanded] = useState<boolean>(false);
  const [showShortcutsModal, setShowShortcutsModal] = useState<boolean>(false);
  const [visualizerMode, setVisualizerMode] = useState<VisualizerMode>('bars');
  const [showSpeedMenu, setShowSpeedMenu] = useState<boolean>(false);

  // Hover Scrubber state for YouTube/SoundCloud style timestamp preview
  const [hoverTime, setHoverTime] = useState<number | null>(null);
  const [hoverPercent, setHoverPercent] = useState<number>(0);
  const scrubberTrackRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    mandateAudio.init();
    const unsubscribe = mandateAudio.subscribe((s) => {
      setState(s);
    });

    return () => {
      // Ensure audio ends when this component unmounts
      mandateAudio.pause(true);
      unsubscribe();
    };
  }, []);

  // Industry Standard Keyboard Navigation Ergonomics (Space = Play/Pause, M = Mute, etc.)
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
        mandateAudio.toggle();
      } else if (e.code === 'ArrowLeft') {
        e.preventDefault();
        mandateAudio.seek(mandateAudio.getState().currentTime - 5);
      } else if (e.code === 'ArrowRight') {
        e.preventDefault();
        mandateAudio.seek(mandateAudio.getState().currentTime + 5);
      } else if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        mandateAudio.toggleMute();
      } else if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        mandateAudio.toggleLoop();
      } else if (e.key === 'v' || e.key === 'V') {
        e.preventDefault();
        setVisualizerMode((prev) =>
          prev === 'bars' ? 'oscilloscope' : prev === 'oscilloscope' ? 'radar' : 'bars'
        );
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
    mandateAudio.toggle();
  }, []);

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    mandateAudio.seek(val);
  };

  const handleScrubberMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!scrubberTrackRef.current || state.duration <= 0) return;
    const rect = scrubberTrackRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
    const pct = x / rect.width;
    setHoverPercent(pct * 100);
    setHoverTime(pct * state.duration);
  };

  const handleScrubberMouseLeave = () => {
    setHoverTime(null);
  };

  const handleSkip = (delta: number) => {
    sound.playClick(1100, 0.02);
    mandateAudio.seek(state.currentTime + delta);
  };

  const handleRestart = () => {
    sound.playClick(1400, 0.03);
    mandateAudio.restart();
  };

  const handleToggleMute = () => {
    sound.playClick(900, 0.02);
    mandateAudio.toggleMute();
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const vol = parseFloat(e.target.value);
    mandateAudio.setVolume(vol);
  };

  const handleToggleLoop = () => {
    sound.playClick(1050, 0.02);
    mandateAudio.toggleLoop();
  };

  const handleSetRate = (rate: number) => {
    sound.playClick(1200, 0.02);
    mandateAudio.setPlaybackRate(rate);
    setShowSpeedMenu(false);
  };

  const progressPercent = state.duration > 0 ? (state.currentTime / state.duration) * 100 : 0;
  const currentVolume = state.isMuted ? 0 : state.volume;

  return (
    <aside
      className={`master-audio-dock ${
        isMinimized ? 'master-audio-dock--minimized' : ''
      } ${isCockpitExpanded ? 'master-audio-dock--expanded' : ''}`}
      role="region"
      aria-label="HEAV3NS Master Audio Transmission Deck"
    >
      {/* KEYBOARD SHORTCUTS MODAL HUD */}
      {showShortcutsModal && (
        <div className="shortcuts-modal-overlay" onClick={() => setShowShortcutsModal(false)}>
          <div className="shortcuts-modal-card" onClick={(e) => e.stopPropagation()}>
            <div className="shortcuts-modal-header">
              <span className="shortcuts-tag">HEAV3NS AUDIO // SHORTCUTS REGISTER</span>
              <button
                type="button"
                className="shortcuts-close"
                onClick={() => setShowShortcutsModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="shortcuts-grid">
              <div className="shortcut-row">
                <kbd>SPACE</kbd>
                <span>Play / Pause Audio Transmission</span>
              </div>
              <div className="shortcut-row">
                <kbd>←</kbd> / <kbd>→</kbd>
                <span>Seek Back / Forward 5s</span>
              </div>
              <div className="shortcut-row">
                <kbd>M</kbd>
                <span>Mute / Unmute Volume</span>
              </div>
              <div className="shortcut-row">
                <kbd>L</kbd>
                <span>Toggle Continuous Loop</span>
              </div>
              <div className="shortcut-row">
                <kbd>V</kbd>
                <span>Cycle Scope (Bars / Wave / Sonar)</span>
              </div>
              <div className="shortcut-row">
                <kbd>ESC</kbd>
                <span>Close Scope Drawer / HUD</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 1. CINEMATIC EXPANDABLE VISUALIZER COCKPIT DRAWER */}
      {isCockpitExpanded && (
        <div className="dock-cockpit-drawer" role="dialog" aria-label="Expanded Visualizer Cockpit">
          <div className="cockpit-drawer-header">
            <div className="cockpit-title-group">
              <span className="cockpit-dot" />
              <strong className="cockpit-title">SPECTRAL TELEMETRY // MANDATE.MP3</strong>
              <span className="cockpit-spec">256-BIN FFT • OCTAVE SMOOTHING</span>
            </div>

            <div className="cockpit-controls-right">
              {/* Visualizer Mode Switchers */}
              <div className="cockpit-mode-tabs" role="tablist">
                <button
                  type="button"
                  role="tab"
                  aria-selected={visualizerMode === 'bars'}
                  className={`cockpit-tab ${visualizerMode === 'bars' ? 'cockpit-tab--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1150, 0.015);
                    setVisualizerMode('bars');
                  }}
                >
                  SPECTRUM
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={visualizerMode === 'oscilloscope'}
                  className={`cockpit-tab ${visualizerMode === 'oscilloscope' ? 'cockpit-tab--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1150, 0.015);
                    setVisualizerMode('oscilloscope');
                  }}
                >
                  WAVEFORM
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={visualizerMode === 'radar'}
                  className={`cockpit-tab ${visualizerMode === 'radar' ? 'cockpit-tab--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1150, 0.015);
                    setVisualizerMode('radar');
                  }}
                >
                  SONAR
                </button>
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

          {/* High-Definition 120px Canvas Scope */}
          <div className="cockpit-canvas-box">
            <MandateVisualizerCanvas
              mode={visualizerMode}
              height={120}
              showMetrics={true}
              className="cockpit-visualizer"
            />
            {/* Frequency Spectrum Labels (DAW Standard) */}
            <div className="cockpit-freq-scale" aria-hidden="true">
              <span>30Hz</span>
              <span>80Hz</span>
              <span>250Hz</span>
              <span>500Hz</span>
              <span>1kHz</span>
              <span>2.5kHz</span>
              <span>6kHz</span>
              <span>12kHz</span>
              <span>18kHz</span>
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
            title={state.isPlaying ? 'Pause Mandate Audio (Space)' : 'Play Mandate Audio (Space)'}
            aria-label={state.isPlaying ? 'Pause Mandate Soundtrack' : 'Play Mandate Soundtrack'}
          >
            <span className={`status-led ${state.isPlaying ? 'status-led--active' : ''}`} />
            <span className="pill-title">MANDATE // {state.isPlaying ? 'TRANSMITTING' : 'IDLE'}</span>
            <span className="pill-time">{formatTime(state.currentTime)}</span>
          </button>

          <button
            className="dock-pill__expand-btn"
            onClick={() => {
              sound.playClick(1000, 0.02);
              setIsMinimized(false);
            }}
            title="Expand Full Now Playing Bar"
            aria-label="Expand Audio Player Bar"
          >
            ▲ DOCK
          </button>
        </div>
      ) : (
        /* 3. CANONICAL NOW PLAYING BAR (SPOTIFY / APPLE MUSIC INDUSTRY STANDARD) */
        <div className="dock-bar">
          {/* ZONE 1: TRACK IDENTITY (Left) */}
          <div className="dock-zone dock-zone--left">
            <div
              className={`track-disc ${state.isPlaying ? 'track-disc--spin' : ''}`}
              aria-hidden="true"
              onClick={() => {
                sound.playClick(1050, 0.02);
                setIsCockpitExpanded(!isCockpitExpanded);
              }}
              title="Click to toggle Scope"
            >
              <span className="disc-core" />
            </div>

            <div className="track-info">
              <div className="track-title-row">
                <strong className="track-title">THE MANDATE</strong>
                <span className="track-badge">OST</span>
              </div>
              <div className="track-sub-row">
                <span className="track-lore">HEAV3NS CANONICAL SCORE</span>
                <span className="track-spec">320K • 44.1kHz</span>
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
                onClick={handleRestart}
                title="Restart Track (|◀)"
                aria-label="Restart Track"
              >
                |◀
              </button>

              <button
                type="button"
                className="transport-btn transport-btn--sec"
                onClick={() => handleSkip(-10)}
                title="Rewind 10 seconds (←)"
                aria-label="Rewind 10 seconds"
              >
                ↺ 10s
              </button>

              {/* Master Monumental Play / Pause Button */}
              <button
                type="button"
                className={`transport-btn transport-btn--play ${
                  state.isPlaying ? 'transport-btn--playing' : ''
                }`}
                onClick={handleTogglePlay}
                title={state.isPlaying ? 'Pause Audio (Space)' : 'Transmit Mandate Soundtrack (Space)'}
                aria-label={state.isPlaying ? 'Pause Mandate Soundtrack' : 'Play Mandate Soundtrack'}
              >
                <span className="play-icon">{state.isPlaying ? '❚❚' : '▶'}</span>
                <span className="play-label">{state.isPlaying ? 'PAUSE' : 'TRANSMIT'}</span>
              </button>

              <button
                type="button"
                className="transport-btn transport-btn--sec"
                onClick={() => handleSkip(10)}
                title="Forward 10 seconds (→)"
                aria-label="Forward 10 seconds"
              >
                ↻ 10s
              </button>

              <button
                type="button"
                className={`transport-btn transport-btn--sec ${state.isLooping ? 'transport-btn--active' : ''}`}
                onClick={handleToggleLoop}
                title={`Continuous Loop: ${state.isLooping ? 'ACTIVE' : 'OFF'} (L)`}
                aria-label="Toggle Continuous Loop"
              >
                ↻
              </button>
            </div>

            {/* Bottom Timeline Scrubber with YouTube-style hover timestamp */}
            <div className="scrubber-row">
              <span className="time-display time-display--curr">
                {formatTime(state.currentTime)}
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
                  max={state.duration || 100}
                  step="0.5"
                  value={state.currentTime}
                  onChange={handleSeek}
                  className="scrubber-native-input"
                  aria-label="Timeline position"
                />
                <div className="scrubber-fill-bar" style={{ width: `${progressPercent}%` }} />

                {/* Hover Scrubber Tooltip & Target Bar */}
                {hoverTime !== null && (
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
                      {formatTime(hoverTime)}
                    </div>
                  </>
                )}
              </div>

              <span className="time-display time-display--total">
                {formatTime(state.duration)}
              </span>
            </div>
          </div>

          {/* ZONE 3: VISUALIZER STRIP, SCOPE TOGGLE & VOLUME (Right) */}
          <div className="dock-zone dock-zone--right">
            {/* Inline Live Visualizer Canvas Strip */}
            <div
              className="dock-inline-vis"
              onClick={() => {
                sound.playClick(1100, 0.02);
                setIsCockpitExpanded(!isCockpitExpanded);
              }}
              title="Click to toggle Full Visualizer Cockpit (V)"
              role="button"
              tabIndex={0}
              aria-label="Toggle Full Visualizer Scope"
            >
              <MandateVisualizerCanvas mode={visualizerMode} height={34} showMetrics={false} />
            </div>

            {/* Expand Cockpit Button */}
            <button
              type="button"
              className={`utility-btn ${isCockpitExpanded ? 'utility-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setIsCockpitExpanded(!isCockpitExpanded);
              }}
              title="Toggle Expanded Visualizer Scope (V / Esc)"
              aria-label="Toggle Expanded Visualizer Cockpit"
            >
              {isCockpitExpanded ? '▼ SCOPE' : '▲ SCOPE'}
            </button>

            {/* Speed Selector */}
            <div className="speed-wrap">
              <button
                type="button"
                className="utility-btn utility-btn--speed"
                onClick={() => setShowSpeedMenu(!showSpeedMenu)}
                title="Playback Speed"
                aria-label="Change Playback Speed"
              >
                {state.playbackRate}x
              </button>
              {showSpeedMenu && (
                <div className="speed-menu" role="menu">
                  {[0.75, 1.0, 1.25, 1.5].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      role="menuitem"
                      className={`speed-menu-item ${state.playbackRate === rate ? 'speed-menu-item--active' : ''}`}
                      onClick={() => handleSetRate(rate)}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Tactile Volume Control with dB tooltip */}
            <div className="volume-group" title={`Volume: ${Math.round(currentVolume * 100)}% (${volToDb(currentVolume)})`}>
              <button
                type="button"
                className={`vol-mute-btn ${state.isMuted ? 'vol-mute-btn--muted' : ''}`}
                onClick={handleToggleMute}
                title={state.isMuted ? 'Unmute Audio (M)' : 'Mute Audio (M)'}
                aria-label={state.isMuted ? 'Unmute Audio' : 'Mute Audio'}
              >
                {state.isMuted ? '🔇' : currentVolume > 0.5 ? '🔊' : '🔉'}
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
              onClick={() => setShowShortcutsModal(true)}
              title="Keyboard Shortcuts"
              aria-label="Keyboard Shortcuts"
            >
              ⌨
            </button>

            {/* Minimize / Dismiss Button */}
            <button
              type="button"
              className="utility-btn utility-btn--minimize"
              onClick={() => {
                sound.playClick(900, 0.02);
                setIsCockpitExpanded(false);
                setIsMinimized(true);
              }}
              title="Minimize to Pill"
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
