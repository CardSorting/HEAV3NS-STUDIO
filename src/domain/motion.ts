/** The broadcast score. Milliseconds, not scroll position, are its unit of time. */
export const MOTION = {
  cut: 120,
  index: 320,
  register: 640,
  weight: 960,
  acquire: 1440,
  duration: 7200,
  ease: 'cubic-bezier(0.16, 1, 0.3, 1)',
  weightEase: 'cubic-bezier(0.22, 0.8, 0.18, 1)',
} as const;

export const HORIZON_PHASES = [
  { label: 'LISTENING', start: 0, end: 640 },
  { label: 'SIGNAL ACQUIRED', start: 640, end: 2000 },
  { label: 'REGISTERING FIELD', start: 2000, end: 4200 },
  { label: 'HEAV3NS ONLINE', start: 4200, end: MOTION.duration },
] as const;

export type MotionTrack = {
  selector: string;
  frames: Keyframe[];
  start: number;
  duration: number;
  easing?: string;
  stagger?: number;
};

/** One authored event: carrier → physical type → aperture → survey → hold. */
export const HORIZON_SCORE: readonly MotionTrack[] = [
  { selector: '.h3-unmarked i', start: 520, duration: MOTION.weight, stagger: 90,
    frames: [{ transform: 'scaleY(0)' }, { transform: 'scaleY(1)' }] },
  { selector: '.h3-carrier__line', start: 120, duration: MOTION.register,
    frames: [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }] },
  { selector: '.h3-ident__glyph', start: 520, duration: MOTION.weight, stagger: 32,
    easing: MOTION.weightEase,
    frames: [{ transform: 'translateY(108%) scaleY(1.16)' }, { transform: 'translateY(0) scaleY(1)' }] },
  { selector: '.h3-shutter--top', start: 1550, duration: MOTION.acquire,
    frames: [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }] },
  { selector: '.h3-shutter--bottom', start: 1550, duration: MOTION.acquire,
    frames: [{ transform: 'scaleY(1)' }, { transform: 'scaleY(0)' }] },
  { selector: '.h3-landscape__image', start: 1550, duration: 3200,
    frames: [{ transform: 'scale(1.075) translateX(-0.6%)' }, { transform: 'scale(1) translateX(0)' }] },
  { selector: '.h3-survey', start: 2150, duration: 1800, easing: 'linear',
    frames: [{ transform: 'translateX(-2%)', opacity: 0 }, { opacity: 1, offset: 0.08 },
      { opacity: 1, offset: 0.88 }, { transform: 'translateX(102%)', opacity: 0 }] },
  { selector: '.h3-registration', start: 2800, duration: MOTION.register, stagger: 80,
    frames: [{ opacity: 0, transform: 'scale(1.5)' }, { opacity: 1, transform: 'scale(1)' }] },
  { selector: '.h3-landscape__note', start: 3450, duration: MOTION.index,
    frames: [{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'translateY(0)' }] },
  { selector: '.h3-progress__fill', start: 0, duration: MOTION.duration, easing: 'linear',
    frames: [{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }] },
];
