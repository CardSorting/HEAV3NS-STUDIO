'use client';

/* THESIS: A dedicated cinema with episodes at hand and the film in focus.
 * OWN-WORLD: HEAV3NS ink, bone, acid; existing artwork and typography.
 * STORY: Choose, watch, resume, continue; each episode is a real destination.
 * FIRST VIEWPORT: Left episode rail, dominant central 16:9 player, title and controls below.
 * FORM: User-specified inline cinema. On mobile, playback precedes the episode rail.
 * FINISH: Responsive, accessible navigation and resilient playback, reviewed and documented.
 */
import Image from 'next/image';
import Link from 'next/link';
import { useCallback, useEffect, useRef, useState } from 'react';
import { CINEMATICS, readWatchHistory, timestamp, watchUrl, WATCH_KEY, type Cinematic, type WatchHistory, type WatchProgress } from '../../domain/cinematics';
import { mandateAudio } from '../../core/mandate-audio';
import { FilmPlayer } from './FilmPlayer';

export function WatchCinema({ film }: { film: Cinematic }) {
  const [history, setHistory] = useState<WatchHistory>({});
  const historyRef = useRef<WatchHistory>({});
  const [start, setStart] = useState<number | null>(null);
  const [theater, setTheater] = useState(false);
  const index = CINEMATICS.findIndex(item => item.slug === film.slug);
  const previous = CINEMATICS[index - 1];
  const next = CINEMATICS[index + 1];
  useEffect(() => {
    mandateAudio.pause(true);
    historyRef.current = readWatchHistory();
    setHistory(historyRef.current);
    const progress = historyRef.current[film.slug];
    setStart(progress && !progress.complete ? Math.floor(progress.seconds) : 0);
    try { setTheater(localStorage.getItem('heav3ns.cinematics.theater') === 'true'); } catch {}
  }, [film]);
  const saveProgress = useCallback((watched: Cinematic, progress: WatchProgress) => {
    const updated = { ...historyRef.current, [watched.slug]: progress };
    historyRef.current = updated;
    setHistory(updated);
    try { localStorage.setItem(WATCH_KEY, JSON.stringify(updated)); } catch { /* Playback works without storage. */ }
  }, []);
  function toggleTheater() {
    setTheater(!theater);
    try { localStorage.setItem('heav3ns.cinematics.theater', String(!theater)); } catch {}
  }
  return <div className={`cinema watch${theater ? ' watch--theater' : ''}`}>
    <a className="skip-link" href="#watch-player">Skip to player</a>
    <header className="cinema-nav watch-nav">
      <Link href="/" className="wordmark" aria-label="HEAV3NS home">HEAV<span>3</span>NS</Link>
      <Link href="/cinematics" className="watch-back">← <span>All cinematics</span></Link>
      <span className="watch-nav__series">HEAV3NS Cinematics</span>
    </header>
    <main className="watch-layout">
      <aside className="watch-rail" aria-labelledby="watch-episodes">
        <div className="watch-rail__heading"><h2 id="watch-episodes" tabIndex={-1}>Episodes</h2><span>{CINEMATICS.length} films</span></div>
        <p className="watch-rail__intro">Every world has a beginning.<br />Watch ours unfold.</p>
        <ol className="watch-list">
          {CINEMATICS.map((episode, i) => {
            const progress = history[episode.slug];
            const current = episode.slug === film.slug;
            return <li key={episode.slug}><Link className="watch-episode" href={watchUrl(episode)} aria-current={current ? 'page' : undefined}>
              <span className="watch-episode__art"><Image src={episode.image} alt="" fill sizes="(max-width: 900px) 110px, 260px" />
                <span className="watch-episode__number">EP {String(i + 1).padStart(2, '0')}</span>
                {progress && <span className="cinema-progress"><span style={{ width: `${progress.complete ? 100 : progress.seconds / progress.duration * 100}%` }} /></span>}
              </span>
              <span className="watch-episode__copy"><strong>{episode.title}</strong><span>{episode.label}</span><span className="watch-episode__state">{current ? 'Selected episode' : progress?.complete ? 'Watched · Watch again' : progress && progress.seconds > 5 ? `Resume at ${timestamp(progress.seconds)}` : `Watch episode ${i + 1}`}</span></span>
            </Link></li>;
          })}
        </ol>
        <p className="watch-storage">Your place is saved in this browser when storage is available.</p>
        <Link className="cinema-text-link" href="/cinematics">View series overview <span aria-hidden="true">↗</span></Link>
      </aside>
      <section className="watch-stage" aria-labelledby="watch-title">
        <div className="watch-toolbar"><span>Episode {index + 1} <span className="watch-muted">of {CINEMATICS.length}</span></span><div><a href="#watch-episodes" className="watch-mobile-episodes">Episodes ↓</a><button className="watch-theater" aria-pressed={theater} onClick={toggleTheater}><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="1" /></svg>{theater ? 'Standard view' : 'Theater mode'}</button></div></div>
        <div id="watch-player" tabIndex={-1}>
          {start === null ? <div className="watch-placeholder" role="status">Preparing your film…</div> : <FilmPlayer film={film} start={start} onProgress={saveProgress} />}
        </div>
        <nav className="watch-pagination" aria-label="Episode navigation">
          {previous ? <Link href={watchUrl(previous)}><span>← Previous episode</span><strong>{previous.title}</strong></Link> : <span className="watch-pagination__beginning">You’re at the beginning.</span>}
          {next ? <Link href={watchUrl(next)}><span>Next episode →</span><strong>{next.title}</strong></Link> : <Link href="/cinematics"><span>Back to all cinematics →</span><strong>Explore the series</strong></Link>}
        </nav>
      </section>
    </main>
  </div>;
}
