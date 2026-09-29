'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { chiptune, CHIPTUNE_TRACKS, CHIP_PHASES, CHIP_STEPS, type ChipState } from '../../core/chiptune';

function TransportIcon({ playing }: { playing: boolean }) {
  return <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">{playing ? <path d="M6 4h4v16H6zm8 0h4v16h-4z" /> : <path d="m7 3 15 9-15 9z" />}</svg>;
}

export function ChiptuneDeck() {
  const [state, setState] = useState<ChipState>(() => chiptune.getState());
  const [expanded, setExpanded] = useState(false);
  const opener = useRef<HTMLButtonElement>(null);
  const closer = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const unsubscribe = chiptune.subscribe(setState);
    const leave = () => chiptune.pause();
    window.addEventListener('pagehide', leave);
    return () => { unsubscribe(); window.removeEventListener('pagehide', leave); chiptune.pause(); };
  }, []);
  const previousExpanded = useRef(expanded);
  useLayoutEffect(() => {
    if (previousExpanded.current !== expanded) {
      (expanded ? closer : opener).current?.focus();
      previousExpanded.current = expanded;
    }
  }, [expanded]);
  const track = CHIPTUNE_TRACKS[state.trackIndex];
  const phase = CHIP_PHASES[Math.floor(state.step / 64)];
  const playing = state.playing || state.starting;
  function open() { setExpanded(true); }
  function close() { setExpanded(false); }

  return <aside className={`chiptune-deck soundchip ${expanded ? 'chiptune-deck--expanded' : 'chiptune-deck--minimized'} ${state.playing ? 'chiptune-deck--active' : ''}`} aria-label="HEAV3NS soundtrack" onKeyDown={event => { if (event.key === 'Escape' && expanded) { event.preventDefault(); close(); } }}>
    {!expanded ? <div className="soundchip-mini">
      <button className="soundchip-mini__play" onClick={() => chiptune.togglePlay()} aria-label={playing ? 'Pause soundtrack' : 'Play soundtrack'}><TransportIcon playing={playing} /></button>
      <button ref={opener} className="soundchip-mini__open" onClick={open} aria-expanded={false} aria-label="Open soundtrack player"><span>{state.starting ? 'Starting…' : state.playing ? 'Now playing' : 'Lab soundtrack'}</span><strong>{track.title}</strong></button>
      <button onClick={() => chiptune.nextTrack()} aria-label="Next track"><svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="m4 4 12 8-12 8zm13 0h3v16h-3z" /></svg></button>
    </div> : <>
      <header className="soundchip-header"><span>HEAV3NS / SOUND CHIP</span><button ref={closer} onClick={close} aria-label="Minimize soundtrack player">Minimize</button></header>
      <div className="soundchip-body">
        <div className="soundchip-now"><span>{state.starting ? 'Starting…' : state.playing ? 'Now playing' : 'Paused'} · {track.number} / {String(CHIPTUNE_TRACKS.length).padStart(2, '0')}</span><h2>{track.title}</h2><p>{track.lore}</p></div>
        <div className="soundchip-position"><span>{phase}</span><span>Bar {Math.floor(state.step / 16) + 1} / 32 · {Math.round(track.bpm * state.warp)} BPM</span></div>
        <div className="soundchip-progress" aria-hidden="true"><span style={{ transform: `scaleX(${(state.step + 1) / CHIP_STEPS})` }} /></div>
        <div className="soundchip-transport">
          <button onClick={() => chiptune.prevTrack()} aria-label="Previous track or restart">Previous</button>
          <button className="soundchip-play" onClick={() => chiptune.togglePlay()} aria-label={playing ? 'Pause soundtrack' : 'Play soundtrack'}><TransportIcon playing={playing} />{state.starting ? 'Cancel' : state.playing ? 'Pause' : 'Play'}</button>
          <button onClick={() => chiptune.nextTrack()} aria-label="Next track">Next</button>
        </div>
        <div className="soundchip-volume"><button aria-label={state.muted ? 'Unmute soundtrack' : 'Mute soundtrack'} aria-pressed={state.muted} onClick={() => chiptune.toggleMute()}>{state.muted ? 'Unmute' : 'Mute'}</button><label htmlFor="chip-volume" className="soundchip-volume__label">Volume</label><input id="chip-volume" type="range" min="0" max="100" value={Math.round(state.volume * 100)} onChange={event => chiptune.setVolume(Number(event.target.value) / 100)} aria-valuetext={`${Math.round(state.volume * 100)} percent${state.muted ? ', muted' : ''}`} /><span>{state.muted ? 'Muted' : `${Math.round(state.volume * 100)}%`}</span></div>
        <div className="soundchip-queue-heading"><h3>The lab in five movements</h3><button aria-label="Repeat current track" aria-pressed={state.repeatOne} onClick={() => chiptune.toggleRepeat()}>{state.repeatOne ? 'Repeat one' : 'Play all'}</button></div>
        <ol className="soundchip-queue">{CHIPTUNE_TRACKS.map((item, index) => <li key={item.id}><button aria-label={`Play ${item.title}`} aria-current={index === state.trackIndex ? 'true' : undefined} onClick={() => { chiptune.setTrack(index); void chiptune.play(); }}><span>{item.number}</span><strong>{item.title}</strong><span>{item.bpm} BPM</span></button></li>)}</ol>
        <details className="soundchip-warp"><summary>Sound experiments</summary><label htmlFor="chip-warp">Tempo & pitch <span>{state.warp.toFixed(2)}×</span></label><input id="chip-warp" type="range" min="0.6" max="1.6" step="0.05" value={state.warp} onChange={event => chiptune.setWarp(Number(event.target.value))} aria-valuetext={`${state.warp.toFixed(2)} times speed and pitch`} /><button onClick={() => chiptune.setWarp(1)} disabled={state.warp === 1}>Reset to original</button></details>
      </div>
    </>}
    {state.error && <p className="soundchip-error" role="alert">{state.error}</p>}
  </aside>;
}
