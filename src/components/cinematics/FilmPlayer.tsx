'use client';

import Image from 'next/image';
import Link from 'next/link';
import { PlayIcon } from './Cinematics';
import { useEffect, useRef, useState } from 'react';
import { CINEMATICS, watchUrl, timestamp, type Cinematic, type WatchProgress } from '../../domain/cinematics';

type Player = { getCurrentTime(): number; getDuration(): number; getPlayerState(): number; seekTo(seconds: number, allowSeekAhead: boolean): void; playVideo(): void; destroy(): void; getIframe(): HTMLIFrameElement };
type PlayerOptions = { videoId: string; host: string; playerVars: Record<string, string | number>; events: { onReady(event: { target: Player }): void; onStateChange(event: { data: number }): void; onError(): void } };
type YouTube = { Player: new (element: HTMLElement, options: PlayerOptions) => Player };
declare global { interface Window { YT?: YouTube; onYouTubeIframeAPIReady?: () => void } }
let apiPromise: Promise<YouTube> | undefined;
function loadYouTube() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (apiPromise) return apiPromise;
  apiPromise = new Promise<YouTube>((resolve, reject) => {
    const script = document.createElement('script');
    const timeout = window.setTimeout(() => { apiPromise = undefined; script.remove(); reject(new Error('Player unavailable')); }, 12000);
    window.onYouTubeIframeAPIReady = () => { clearTimeout(timeout); if (window.YT) resolve(window.YT); };
    script.src = 'https://www.youtube.com/iframe_api';
    script.async = true;
    script.onerror = () => { clearTimeout(timeout); apiPromise = undefined; script.remove(); reject(new Error('Player unavailable')); };
    document.head.appendChild(script);
  });
  return apiPromise;
}

export function FilmPlayer({ film, start, onProgress }: { film: Cinematic; start: number; onProgress(film: Cinematic, progress: WatchProgress): void; }) {
  const mount = useRef<HTMLDivElement>(null);
  const playerRef = useRef<Player | null>(null);
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
  const [activated, setActivated] = useState(false);
  const [ended, setEnded] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [playFrom, setPlayFrom] = useState(start);
  const lastPosition = useRef(start);
  const replayButton = useRef<HTMLButtonElement>(null);
  const completion = useRef<HTMLDivElement>(null);
  const [shareStatus, setShareStatus] = useState('');
  const [showShare, setShowShare] = useState(false);
  const index = CINEMATICS.findIndex(item => item.slug === film.slug);
  const next = CINEMATICS[index + 1];

  useEffect(() => {
    if (!activated) return;
    let cancelled = false;
    let player: Player | undefined;
    let interval: ReturnType<typeof setInterval> | undefined;
    let completed = false;
    let hasPlayed = false;
    setStatus('loading');
    setEnded(false);
    const timeout = setTimeout(() => { if (!cancelled) setStatus('error'); }, 15000);
    function persist() {
      if (!player || !hasPlayed) return;
      const duration = player.getDuration?.();
      const seconds = player.getCurrentTime?.();
      if (Number.isFinite(duration) && duration > 0 && Number.isFinite(seconds)) {
        lastPosition.current = completed ? 0 : Math.min(seconds, duration);
        onProgress(film, { seconds: completed ? duration : Math.min(seconds, duration), duration, complete: completed, updated: Date.now() });
      }
    }
    loadYouTube().then(YT => {
      if (cancelled || !mount.current) return;
      const target = document.createElement('div');
      mount.current.replaceChildren(target);
      player = new YT.Player(target, {
        videoId: film.videoId,
        host: 'https://www.youtube-nocookie.com',
        playerVars: { autoplay: 1, playsinline: 1, rel: 0, start: playFrom, origin: window.location.origin },
        events: {
          onReady: ({ target: readyPlayer }) => {
            if (cancelled) return;
            clearTimeout(timeout);
            readyPlayer.getIframe().title = `${film.title} — ${film.label}`;
            setStatus('ready');
            interval = setInterval(persist, 5000);
          },
          onStateChange: ({ data }) => {
            if (cancelled) return;
            if (data === 1) { clearTimeout(timeout); setStatus('ready'); hasPlayed = true; completed = false; setEnded(false); }
            if (data === 0) { completed = true; setEnded(true); }
            if (data === 0 || data === 2) persist();
          },
          onError: () => { if (!cancelled) { clearTimeout(timeout); setStatus('error'); } },
        },
      });
      playerRef.current = player;
    }).catch(() => { if (!cancelled) { clearTimeout(timeout); setStatus('error'); } });
    window.addEventListener('pagehide', persist);
    const onVisibility = () => { if (document.hidden) persist(); };
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelled = true;
      clearTimeout(timeout);
      clearInterval(interval);
      window.removeEventListener('pagehide', persist);
      document.removeEventListener('visibilitychange', onVisibility);
      persist();
      player?.destroy();
      playerRef.current = null;
    };
  }, [film, playFrom, onProgress, attempt, activated]);

  useEffect(() => {
    if (ended && document.activeElement === playerRef.current?.getIframe()) completion.current?.focus();
  }, [ended]);

  function restart() {
    if (!activated) { setPlayFrom(0); setActivated(true); return; }
    playerRef.current?.seekTo(0, true);
    playerRef.current?.playVideo();
    lastPosition.current = 0;
    setEnded(false);
    replayButton.current?.focus();
  }

  async function share() {
    const url = `${window.location.origin}${watchUrl(film)}`;
    try { await navigator.clipboard.writeText(url); setShareStatus('Episode link copied'); }
    catch { setShowShare(true); setShareStatus('Select and copy the episode link below'); }
  }

  return <section className="cinema-player" aria-label={`${film.title} video player`}>
    <div className="cinema-player__screen">
      {!activated && <button className="watch-play" onClick={() => setActivated(true)} aria-label={start > 5 ? `Resume ${film.title} at ${timestamp(start)}` : `Play ${film.title}`}><Image src={film.image} alt="" fill priority sizes="(max-width: 900px) 100vw, 75vw" /><span className="watch-play__action"><PlayIcon />{start > 5 ? `Resume at ${timestamp(start)}` : 'Play film'}</span></button>}
      <div ref={mount} className="cinema-player__mount" hidden={!activated || status === 'error'} />
      {activated && status === 'loading' && <div className="cinema-player__message" role="status"><span className="cinema-loading" />Loading your film…</div>}
      {status === 'error' && <div className="cinema-player__message" role="alert"><h3>This film couldn’t load here.</h3><p>You can retry or watch it directly on YouTube.</p><div className="cinema-actions"><button className="cinema-button cinema-button--primary" onClick={() => { setPlayFrom(lastPosition.current); setAttempt(value => value + 1); }}>Try again</button><a className="cinema-button cinema-button--secondary" href={`https://www.youtube.com/watch?v=${film.videoId}`} target="_blank" rel="noreferrer">Watch on YouTube ↗</a></div></div>}
      {ended && status !== 'error' && <div className="watch-end" ref={completion} tabIndex={-1} aria-label="Episode complete">
        <h2>{next ? 'Up next' : 'You’re all caught up.'}</h2>
        {next ? <Link className="watch-end__next" href={watchUrl(next)}><span className="watch-end__art"><Image src={next.image} alt="" fill sizes="160px" /></span><span><strong>{next.title}</strong><span>{next.label}</span><span className="watch-end__play"><PlayIcon /> Play next episode</span></span></Link> : <Link className="cinema-button cinema-button--primary" href="/cinematics">Explore the series</Link>}
        <button onClick={restart}>Watch again</button>
      </div>}
    </div>
    <div className="watch-heading"><h1 id="watch-title">{film.title}</h1><p>{film.label}</p></div>
    <div className="cinema-player__details">
      <p>{film.description}</p>
      <div className="cinema-player__tools"><button ref={replayButton} onClick={restart} disabled={activated && status !== 'ready'}>Start over</button><button onClick={share}>Copy episode link</button><a href={`https://www.youtube.com/watch?v=${film.videoId}`} target="_blank" rel="noreferrer">YouTube ↗</a></div>
      <details className="watch-shortcuts"><summary>Playback shortcuts</summary><p>Click the video first to use YouTube’s keyboard controls.</p><dl><div><dt><kbd>K</kbd></dt><dd>Play / pause</dd></div><div><dt><kbd>J</kbd> / <kbd>L</kbd></dt><dd>Back / forward 10 seconds</dd></div><div><dt><kbd>M</kbd></dt><dd>Mute</dd></div><div><dt><kbd>F</kbd></dt><dd>Full screen</dd></div><div><dt><kbd>C</kbd></dt><dd>Captions, when available</dd></div></dl></details>
      <span className="cinema-share-status" role="status">{shareStatus}</span>
      {showShare && <input className="cinema-share-input" aria-label="Episode link" readOnly value={`${window.location.origin}${watchUrl(film)}`} onFocus={event => event.target.select()} />}
      {ended && <p className="watch-complete" role="status">{next ? 'Episode complete. Continue with the next episode below.' : 'You’re all caught up. Explore the series or watch again.'}</p>}
    </div>
  </section>;
}
