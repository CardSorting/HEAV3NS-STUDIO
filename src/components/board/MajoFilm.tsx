'use client';

import { useRef, useState } from 'react';
import { mandateAudio } from '../../core/mandate-audio';
import { majoWorld } from '../../domain/majo-world';

export function MajoFilm() {
  const video = useRef<HTMLVideoElement>(null);
  const pendingSeek = useRef<number | null>(null);
  const [error, setError] = useState('');
  const [playing, setPlaying] = useState(false);

  function play(time?: number, reveal = false) {
    const player = video.current;
    if (!player) return;
    setError('');
    if (time !== undefined) {
      if (player.readyState >= 1) player.currentTime = time;
      else {
        pendingSeek.current = time;
        player.load();
      }
    }
    if (reveal) {
      player.focus({ preventScroll: true });
      player.scrollIntoView({ block: 'center', behavior: 'instant' });
    }
    void player.play().catch(() => {
      setPlaying(false);
      setError('Playback could not start. Use the player controls or download the film.');
    });
  }

  return (
    <section className="majo-film" aria-labelledby="majo-film-title">
      <div className="majo-film__heading">
        <div>
          <h2 id="majo-film-title">{majoWorld.title}</h2>
          <p>Illustrated short film · 0:54 · Original score</p>
        </div>
        <button
          type="button"
          className="majo-film__start"
          onClick={() => play(undefined, true)}
          data-playing={playing}
          aria-hidden={playing}
          disabled={playing}
        >
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor" aria-hidden="true">
            <path d="m4 2 9 6-9 6V2Z" />
          </svg>
          Play film
        </button>
      </div>
      <video
        ref={video}
        className="majo-film__player"
        controls
        playsInline
        preload="none"
        poster={majoWorld.poster}
        width={1920}
        height={1080}
        aria-label="Same Sky, an illustrated introduction to MAJO"
        onPlay={() => {
          setPlaying(true);
          setError('');
          mandateAudio.pause(true);
        }}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onLoadedMetadata={() => {
          if (pendingSeek.current !== null && video.current) {
            video.current.currentTime = pendingSeek.current;
            pendingSeek.current = null;
          }
        }}
        onError={() => setError('The film could not load. Try again or download the MP4 below.')}
      >
        <source src={majoWorld.filmSrc} type="video/mp4" />
        <track kind="captions" src={majoWorld.captionsSrc} srcLang="en" label="English captions" />
        Your browser does not support this player. <a href={majoWorld.filmSrc}>Download the film</a>
        .
      </video>
      {error && (
        <div className="majo-film__error" role="alert">
          <p>{error}</p>
          <button
            type="button"
            className="bio-text-button"
            onClick={() => {
              setError('');
              pendingSeek.current = null;
              video.current?.load();
            }}
          >
            Reload film
          </button>
        </div>
      )}
      <div className="majo-film__below">
        <p>{majoWorld.description}</p>
        <a href={majoWorld.filmSrc} download="MAJO-Same-Sky.mp4">
          Download film
        </a>
      </div>
      <div className="majo-film__chapters" role="group" aria-label="Play a film chapter">
        {majoWorld.scenes.map((scene) => (
          <button key={scene.id} type="button" onClick={() => play(scene.start)}>
            <span className="majo-film__time">0:{String(scene.start).padStart(2, '0')}</span>
            {scene.title}
          </button>
        ))}
      </div>
      <noscript>
        <style>{'.majo-film__chapters, .majo-film__start { display: none; }'}</style>
      </noscript>
      <details className="bio-details majo-film__transcript">
        <summary>Read the descriptive transcript</summary>
        <div className="bio-details__body">
          <p>Soft instrumental music plays throughout. There is no spoken dialogue.</p>
          <p>
            <strong>Opening:</strong> “Same Sky — MAJO.” Dawn spills across the Salt Basin.
          </p>
          {majoWorld.scenes.map((scene) => (
            <div key={scene.id}>
              <h3>{scene.title}</h3>
              <p>{scene.alt}</p>
              <p>On screen: “{scene.filmLines.join(' ')}”</p>
            </div>
          ))}
          <p>
            <strong>Closing:</strong> “Same sky. Different paths. More tomorrow.” The lamplight
            fades and the music settles.
          </p>
          <a href={majoWorld.transcriptSrc} download="MAJO-Same-Sky-transcript.txt">
            Download transcript
          </a>
        </div>
      </details>
    </section>
  );
}
