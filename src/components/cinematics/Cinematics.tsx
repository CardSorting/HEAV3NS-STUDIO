'use client';

/* THESIS: Two supplied films presented as one familiar streaming series.
 * OWN-WORLD: Existing ink, bone, acid, Barlow Condensed and Manrope; real film artwork.
 * STORY: Discover the series, watch the intro, continue into the founder’s story.
 * FIRST VIEWPORT: Full-bleed orbital artwork; left-aligned title and play action; episode list below.
 * FORM: User-pinned Netflix-style series detail, code-led extension of HEAV3NS.
 * FINISH: Accessible playback, persistent progress, responsive review and documented scope.
 */
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { CINEMATICS, readWatchHistory, timestamp, watchUrl, type WatchHistory } from '../../domain/cinematics';
import { mandateAudio } from '../../core/mandate-audio';

export function PlayIcon() {
  return <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M7 4.5v15L20 12Z" /></svg>;
}

export function Cinematics() {
  const [history, setHistory] = useState<WatchHistory>({});
  const router = useRouter();
  useEffect(() => {
    mandateAudio.pause(true);
    const sync = () => {
      setHistory(readWatchHistory());
      const film = CINEMATICS.find(item => `#${item.slug}` === window.location.hash);
      if (film) router.replace(watchUrl(film));
    };
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('pageshow', sync);
    return () => { window.removeEventListener('hashchange', sync); window.removeEventListener('pageshow', sync); };
  }, [router]);

  const resumable = [...CINEMATICS].filter(film => history[film.slug] && !history[film.slug]!.complete && history[film.slug]!.seconds > 5)
    .sort((a, b) => history[b.slug]!.updated - history[a.slug]!.updated)[0];
  const featured = resumable || (history.intro?.complete && !history['founders-story']?.complete ? CINEMATICS[1] : CINEMATICS[0]);

  return <div className="cinema">
    <a className="skip-link" href="#episodes">Skip to episodes</a>
    <header className="cinema-nav">
      <Link href="/" className="wordmark" aria-label="HEAV3NS home">HEAV<span>3</span>NS</Link>
      <nav aria-label="Main navigation">
        <Link href="/">The lab</Link>
        <Link href="/cinematics" aria-current="page">Cinematics</Link>
        <Link href="/about">Our story</Link>
      </nav>
      <Link className="cinema-nav__manifesto" href="/manifesto">Read the manifesto <span aria-hidden="true">↗</span></Link>
    </header>

    <main id="cinema-main">
      <section className="cinema-hero" aria-labelledby="cinema-title">
        <Image className="cinema-hero__art" src={CINEMATICS[0].image} alt="" fill priority sizes="100vw" />
        <div className="cinema-hero__shade" />
        <div className="cinema-hero__content">
          <h1 id="cinema-title">HEAV3NS<br /><span>CINEMATICS</span></h1>
          <div className="cinema-meta"><span>2 episodes</span><span>Intro + founder’s story</span></div>
          <p className="cinema-hero__line">Every world has a beginning.<br />This is ours.</p>
          <p className="cinema-hero__description">Enter the world of HEAV3NS through two films.<br className="cinema-desktop-break" /> Start with the intro. Stay for the story behind it.</p>
          <div className="cinema-actions">
            <Link className="cinema-button cinema-button--primary" href={watchUrl(featured)}><PlayIcon />{resumable ? 'Continue watching' : featured === CINEMATICS[1] ? 'Play episode 2' : 'Play the intro'}</Link>
            <a className="cinema-button cinema-button--secondary" href="#episodes">Explore episodes <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 4v16m-6-6 6 6 6-6" /></svg></a>
          </div>
          {resumable && <p className="cinema-resume">{resumable.label} · Resume at {timestamp(history[resumable.slug]!.seconds)}</p>}
        </div>
        <span className="cinema-hero__caption" aria-hidden="true">GALX EMERGES / HEAV3NS</span>
      </section>

      <section className="cinema-episodes" id="episodes" aria-labelledby="episodes-title">
        <div className="cinema-section-head"><div><h2 id="episodes-title">Episodes</h2><p>Start at the beginning. Watch in order, or choose a film.</p></div><span className="cinema-episode-count">2 films</span></div>
        <ol className="cinema-episode-list">
          {CINEMATICS.map((film, index) => {
            const progress = history[film.slug];
            const resume = progress && !progress.complete && progress.seconds > 5;
            return <li key={film.slug}>
              <Link className="cinema-episode" href={watchUrl(film)} aria-label={`${resume ? 'Resume' : 'Play'} episode ${index + 1}: ${film.title}, ${film.label}`}>
                <span className="cinema-episode__number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span>
                <span className="cinema-episode__image"><Image src={film.image} alt="" fill sizes="(max-width: 600px) calc(100vw - 48px), 280px" /><span className="cinema-episode__play"><PlayIcon /></span>{progress && <span className="cinema-progress" role="progressbar" aria-label={`${film.title} watched`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(progress.complete ? 100 : progress.seconds / progress.duration * 100)}><span style={{ width: `${progress.complete ? 100 : progress.seconds / progress.duration * 100}%` }} /></span>}</span>
                <span className="cinema-episode__copy"><span className="cinema-episode__label">Episode {index + 1} <span aria-hidden="true">/</span> {film.label}</span><strong>{film.title}</strong><span className="cinema-episode__description">{film.description}</span><span className="cinema-episode__state">{progress?.complete ? 'Watched · Watch again' : resume ? `Resume at ${timestamp(progress.seconds)}` : index === 0 ? 'Start here' : 'Watch episode'}</span></span>
                <span className="cinema-episode__arrow" aria-hidden="true"><PlayIcon /></span>
              </Link>
            </li>;
          })}
        </ol>
        <p className="cinema-storage-note">Your place is saved in this browser when storage is available.</p>
      </section>

      <section className="cinema-afterword" aria-labelledby="afterword-title"><div><h2 id="afterword-title">The story keeps going.</h2><p>HEAV3NS is an experimental media lab.<br />Explore the work, the place, and the ideas behind the films.</p></div><Link className="cinema-text-link" href="/about">Explore our story <span aria-hidden="true">↗</span></Link></section>
    </main>
    <footer className="cinema-footer"><Link href="/" className="wordmark">HEAV<span>3</span>NS</Link><p>WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.</p><a href="#cinema-main">Back to top ↑</a></footer>
  </div>;
}
