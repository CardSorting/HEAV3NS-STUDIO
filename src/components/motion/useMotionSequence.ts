'use client';

import { useEffect, useRef, useState, type RefObject } from 'react';
import { HORIZON_PHASES, HORIZON_SCORE, MOTION } from '../../domain/motion';
import { useMotionSystem } from './MotionSystem';

/** Native timelines share one clock; no per-frame React updates or scroll listeners. */
export function useMotionSequence(root: RefObject<HTMLElement | null>) {
  const { ready, reduced, paused, hidden } = useMotionSystem();
  const [generation, setGeneration] = useState(0);
  const [inView, setInView] = useState(true);
  const [prepared, setPrepared] = useState(false);
  const [fontReady, setFontReady] = useState(false);
  const animations = useRef<Animation[]>([]);
  const pausedPreference = useRef(paused);
  pausedPreference.current = paused;

  useEffect(() => {
    let cancelled = false;
    const fallback = window.setTimeout(() => { if (!cancelled) setFontReady(true); }, 1200);
    void document.fonts.load('900 100px "HEAV3NS Display"').catch(() => {}).then(() => {
      if (!cancelled) setFontReady(true);
      window.clearTimeout(fallback);
    });
    return () => { cancelled = true; window.clearTimeout(fallback); };
  }, []);

  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [root]);

  useEffect(() => {
    const element = root.current;
    if (!ready || !fontReady || !element) return;
    setPrepared(false);
    if (reduced || !element.animate) return;

    const tracks: Animation[] = [];
    for (const track of HORIZON_SCORE) {
      element.querySelectorAll(track.selector).forEach((target, index) => {
        const animation = target.animate(track.frames, {
          delay: track.start + index * (track.stagger ?? 0), duration: track.duration,
          easing: track.easing ?? MOTION.ease, fill: 'both',
        });
        animation.pause();
        animation.currentTime = pausedPreference.current ? MOTION.duration : 0;
        tracks.push(animation);
      });
    }

    element.querySelectorAll('.h3-phase').forEach((target, index) => {
      const { start, end } = HORIZON_PHASES[index];
      const frames: Keyframe[] = [
        { opacity: start === 0 ? 1 : 0, offset: 0 },
        ...(start > 0 ? [{ opacity: 0, offset: start / MOTION.duration }, { opacity: 1, offset: start / MOTION.duration }] : []),
        { opacity: 1, offset: end / MOTION.duration },
        ...(end < MOTION.duration ? [{ opacity: 0, offset: end / MOTION.duration }, { opacity: 0, offset: 1 }] : []),
      ];
      const animation = target.animate(frames, { duration: MOTION.duration, fill: 'both' });
      animation.pause();
      animation.currentTime = pausedPreference.current ? MOTION.duration : 0;
      tracks.push(animation);
    });

    animations.current = tracks;
    setPrepared(true);
    return () => {
      tracks.forEach(animation => animation.cancel());
      animations.current = [];
    };
  }, [ready, reduced, generation, fontReady, root]);

  useEffect(() => {
    if (!prepared) return;
    const shouldPause = paused || hidden || !inView;
    animations.current.forEach(animation => {
      if (shouldPause) animation.pause();
      else if (Number(animation.currentTime) < Number(animation.effect?.getComputedTiming().endTime)) animation.play();
    });
  }, [prepared, paused, hidden, inView, generation]);

  return { prepared, still: reduced, stopped: paused || hidden || !inView, replay: () => setGeneration(current => current + 1) };
}
