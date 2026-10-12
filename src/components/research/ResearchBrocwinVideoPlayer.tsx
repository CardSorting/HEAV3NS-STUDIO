'use client';

/** [LAYER: UI] ResearchBrocwinVideoPlayer:
 * World-class academic video player for the BROCWIN Research Poster Walkthrough.
 * Features 28 chapter navigation markers, WebVTT subtitle captions, playback speed selector,
 * interactive scrubber, timecode display, and fullscreen capabilities.
 * Modeled after Apple Developer Keynotes, Stripe Sessions, and academic conference players.
 */

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { sound } from '../../core/audio';

export interface VideoChapter {
  scene: string;
  title: string;
  start: number;
  time: string;
}

export const BROCWIN_VIDEO_CHAPTERS: VideoChapter[] = [
  { scene: '01', title: 'What does it mean for a Windows application to exist outside Windows?', start: 0, time: '0:00' },
  { scene: '02', title: 'Five distinct objects', start: 32, time: '0:32' },
  { scene: '03', title: 'What existed before the experiment', start: 71, time: '1:10' },
  { scene: '04', title: 'Preserved files and modified mapped code', start: 111, time: '1:51' },
  { scene: '05', title: 'Read the architecture from left to right', start: 153, time: '2:33' },
  { scene: '06', title: 'Rendering and interaction cross the boundary', start: 196, time: '3:15' },
  { scene: '07', title: 'The browser client keeps native services', start: 235, time: '3:55' },
  { scene: '08', title: 'The research strategy evolved', start: 266, time: '4:25' },
  { scene: '09', title: 'The final control pair', start: 311, time: '5:11' },
  { scene: '10', title: 'What the retained image shows', start: 348, time: '5:47' },
  { scene: '11', title: 'Progress and identity have bounded meanings', start: 378, time: '6:17' },
  { scene: '12', title: 'A local allocator optimization', start: 417, time: '6:56' },
  { scene: '13', title: 'Microbenchmark improvement is not application speedup', start: 452, time: '7:32' },
  { scene: '14', title: 'The candidate comparison remained incomplete', start: 486, time: '8:05' },
  { scene: '15', title: 'What this evidence does not establish', start: 520, time: '8:39' },
  { scene: '16', title: 'Why this matters beyond one game', start: 549, time: '9:09' },
  { scene: '17', title: 'The cycle has closed and the questions remain', start: 585, time: '9:44' },
  { scene: '18', title: 'What an independent group would need', start: 617, time: '10:17' },
  { scene: '19', title: 'Q&A: Is this just an emulator?', start: 658, time: '10:57' },
  { scene: '20', title: 'Q&A: Did you rewrite the original game?', start: 676, time: '11:15' },
  { scene: '21', title: 'Q&A: Why does startup take seven minutes?', start: 695, time: '11:35' },
  { scene: '22', title: 'Q&A: Does this prove Windows games can run in browsers?', start: 720, time: '12:00' },
  { scene: '23', title: 'Q&A: What is actually novel about the experiment?', start: 738, time: '12:18' },
  { scene: '24', title: 'Q&A: Can another research group reproduce your result?', start: 759, time: '12:39' },
  { scene: '25', title: 'Q&A: What would make this a reliable compatibility runtime?', start: 777, time: '12:56' },
  { scene: '26', title: 'Q&A: Why publish an incomplete product objective?', start: 799, time: '13:19' },
  { scene: '27', title: 'Sources and research attribution', start: 819, time: '13:38' },
  { scene: '28', title: 'The research can now propagate', start: 854, time: '14:13' },
];

interface ResearchBrocwinVideoPlayerProps {
  className?: string;
  autoPlay?: boolean;
}

export function ResearchBrocwinVideoPlayer({ className = '', autoPlay = false }: ResearchBrocwinVideoPlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(885); // 14:45
  const [playbackRate, setPlaybackRate] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(1);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showCaptions, setShowCaptions] = useState(true);
  const [isChapterDrawerOpen, setIsChapterDrawerOpen] = useState(false);
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);

  // Format seconds to mm:ss
  const formatTime = (secs: number) => {
    if (isNaN(secs) || secs < 0) return '0:00';
    const m = Math.floor(secs / 60);
    const s = Math.floor(secs % 60);
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Track playback time
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    const curr = videoRef.current.currentTime;
    setCurrentTime(curr);

    // Update active chapter
    for (let i = BROCWIN_VIDEO_CHAPTERS.length - 1; i >= 0; i--) {
      if (curr >= BROCWIN_VIDEO_CHAPTERS[i].start) {
        setCurrentChapterIndex(i);
        break;
      }
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      if (videoRef.current.duration && !isNaN(videoRef.current.duration)) {
        setDuration(videoRef.current.duration);
      }
    }
  };

  const togglePlay = () => {
    if (!videoRef.current) return;
    sound.playClick(1050, 0.02);
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlaying(true);
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  const seekTo = (seconds: number) => {
    if (!videoRef.current) return;
    sound.playClick(1150, 0.02);
    videoRef.current.currentTime = seconds;
    setCurrentTime(seconds);
    if (!isPlaying) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const handleScrubberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    seekTo(val);
  };

  const handleSpeedChange = (rate: number) => {
    if (!videoRef.current) return;
    sound.playClick(1000, 0.02);
    videoRef.current.playbackRate = rate;
    setPlaybackRate(rate);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    sound.playClick(1000, 0.02);
    const next = !isMuted;
    videoRef.current.muted = next;
    setIsMuted(next);
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    sound.playClick(1100, 0.02);
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  const toggleCaptions = () => {
    if (!videoRef.current) return;
    sound.playClick(1000, 0.02);
    const tracks = videoRef.current.textTracks;
    if (tracks && tracks.length > 0) {
      const track = tracks[0];
      const next = track.mode !== 'showing';
      track.mode = next ? 'showing' : 'hidden';
      setShowCaptions(next);
    } else {
      setShowCaptions((p) => !p);
    }
  };

  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;
  const activeChapter = BROCWIN_VIDEO_CHAPTERS[currentChapterIndex] || BROCWIN_VIDEO_CHAPTERS[0];

  return (
    <div
      ref={containerRef}
      className={`brocwin-video-player-container ${isFullscreen ? 'brocwin-video-player--fullscreen' : ''} ${className}`}
      aria-label="BROCWIN Narrated Research Poster Session Video Player"
    >
      {/* Top Header Strip */}
      <div className="video-player-topbar">
        <div className="video-topbar-left">
          <span className="video-badge-pill">FIGURE 1 // AUDIO-VISUAL MONOGRAPH</span>
          <span className="video-title-pill">WP-002 POSTER SESSION</span>
          <span className="video-duration-pill">14:45 • 1080p</span>
        </div>
        <div className="video-topbar-right">
          <span className="video-presenter-tag">PRESENTER: DR. GPT // COMMISSION: MAJO</span>
          <a
            href="/media/research/brocwin-poster-session.mp4"
            download="brocwin-poster-session.mp4"
            className="video-download-btn"
            title="Download MP4 Master Video (25 MB)"
            onClick={() => sound.playClick(1150, 0.02)}
          >
            <span>📥 MP4</span>
            <span className="btn-badge">25 MB</span>
          </a>
        </div>
      </div>

      {/* Main Video Viewport */}
      <div className="video-viewport-wrapper" onClick={togglePlay}>
        <video
          ref={videoRef}
          className="brocwin-html5-video"
          src="/media/research/brocwin-poster-session.mp4"
          poster="/media/research/brocwin-video-poster.png"
          preload="metadata"
          playsInline
          onTimeUpdate={handleTimeUpdate}
          onLoadedMetadata={handleLoadedMetadata}
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
          onEnded={() => setIsPlaying(false)}
        >
          <track
            src="/media/research/brocwin-captions.vtt"
            kind="subtitles"
            srcLang="en"
            label="English Subtitles"
            default={showCaptions}
          />
          Your browser does not support the video tag.
        </video>

        {/* Big Center Play Overlay Button */}
        {!isPlaying && (
          <div className="video-center-play-overlay">
            <button
              type="button"
              className="center-play-disc"
              onClick={(e) => {
                e.stopPropagation();
                togglePlay();
              }}
              aria-label="Play Poster Session Video"
            >
              <span className="center-play-icon">▶</span>
            </button>
            <div className="center-play-label">
              <strong>WATCH NARRATED POSTER SESSION (14:45)</strong>
              <span>Synthesized Walkthrough, Measured Telemetry & Evidence Q&A</span>
            </div>
          </div>
        )}

        {/* Current Chapter Overlay Badge (Top Left of Video) */}
        <div className="video-chapter-overlay-chip" onClick={(e) => e.stopPropagation()}>
          <span className="chapter-chip-num">CH.{activeChapter.scene}</span>
          <span className="chapter-chip-title">{activeChapter.title}</span>
        </div>
      </div>

      {/* Modern Control Bar */}
      <div className="video-control-bar" onClick={(e) => e.stopPropagation()}>
        {/* Scrubber Progress Slider */}
        <div className="video-scrubber-row">
          <input
            type="range"
            min={0}
            max={duration || 885}
            step={0.5}
            value={currentTime}
            onChange={handleScrubberChange}
            className="video-scrubber-range"
            aria-label="Seek video playback time"
          />
          <div className="video-scrubber-fill" style={{ width: `${progressPercent}%` }} />
        </div>

        {/* Bottom Actions Cluster */}
        <div className="video-controls-bottom">
          <div className="controls-left">
            <button
              type="button"
              className="ctrl-btn ctrl-btn--play"
              onClick={togglePlay}
              aria-label={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? '⏸' : '▶'}
            </button>

            <button
              type="button"
              className="ctrl-btn ctrl-btn--mute"
              onClick={toggleMute}
              aria-label={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? '🔇' : '🔊'}
            </button>

            <div className="video-time-display">
              <span className="time-current">{formatTime(currentTime)}</span>
              <span className="time-sep">/</span>
              <span className="time-total">{formatTime(duration)}</span>
            </div>

            {/* Quick Chapter Selector Trigger */}
            <button
              type="button"
              className={`ctrl-btn ctrl-btn--chapters ${isChapterDrawerOpen ? 'ctrl-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setIsChapterDrawerOpen((p) => !p);
              }}
              title="Browse 28 Chapters"
            >
              <span>📑 Chapters ({BROCWIN_VIDEO_CHAPTERS.length})</span>
            </button>
          </div>

          <div className="controls-right">
            {/* Playback speed buttons */}
            <div className="speed-pills" role="group" aria-label="Playback speed">
              {[1, 1.25, 1.5].map((rate) => (
                <button
                  key={rate}
                  type="button"
                  className={`speed-pill ${playbackRate === rate ? 'speed-pill--active' : ''}`}
                  onClick={() => handleSpeedChange(rate)}
                >
                  {rate}x
                </button>
              ))}
            </div>

            {/* Subtitles CC Button */}
            <button
              type="button"
              className={`ctrl-btn ctrl-btn--cc ${showCaptions ? 'ctrl-btn--active' : ''}`}
              onClick={toggleCaptions}
              title="Toggle Captions / Subtitles"
            >
              <span>CC</span>
            </button>

            {/* Fullscreen Button */}
            <button
              type="button"
              className="ctrl-btn ctrl-btn--fs"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Exit Fullscreen' : 'Enter Fullscreen'}
            >
              {isFullscreen ? '⤓' : '⤢'}
            </button>
          </div>
        </div>
      </div>

      {/* Expandable 28-Chapter Interactive Drawer */}
      {isChapterDrawerOpen && (
        <div className="video-chapters-drawer">
          <div className="chapters-drawer-header">
            <div className="drawer-title-cluster">
              <span className="drawer-badge">TIMELINE DIRECTORY</span>
              <span className="drawer-title">28 Chapter Markers & Evidence Q&A</span>
            </div>
            <button
              type="button"
              className="drawer-close-btn"
              onClick={() => setIsChapterDrawerOpen(false)}
            >
              ✕
            </button>
          </div>

          <div className="chapters-grid">
            {BROCWIN_VIDEO_CHAPTERS.map((ch, idx) => {
              const isActive = currentChapterIndex === idx;
              return (
                <button
                  key={ch.scene}
                  type="button"
                  className={`chapter-node ${isActive ? 'chapter-node--active' : ''}`}
                  onClick={() => {
                    seekTo(ch.start);
                    setIsChapterDrawerOpen(false);
                  }}
                >
                  <div className="chapter-node-top">
                    <span className="chapter-num">{ch.scene}</span>
                    <span className="chapter-time">{ch.time}</span>
                  </div>
                  <div className="chapter-name">{ch.title}</div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
