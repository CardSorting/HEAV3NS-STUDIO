'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

const MotionContext = createContext({ ready: false, reduced: true, paused: false, hidden: false, toggle: () => {} });

export function MotionSystem({ children }: { children: ReactNode }) {
  const [ready, setReady] = useState(false);
  const [reduced, setReduced] = useState(true);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setReduced(preference.matches);
    const syncVisibility = () => setHidden(document.hidden);
    syncPreference();
    syncVisibility();
    try { setPaused(localStorage.getItem('heav3ns:motion-paused') === 'true'); } catch { /* Storage is optional. */ }
    setReady(true);
    preference.addEventListener('change', syncPreference);
    document.addEventListener('visibilitychange', syncVisibility);
    return () => {
      preference.removeEventListener('change', syncPreference);
      document.removeEventListener('visibilitychange', syncVisibility);
    };
  }, []);

  const toggle = () => {
    setPaused(current => {
      const next = !current;
      try { localStorage.setItem('heav3ns:motion-paused', String(next)); } catch { /* Storage is optional. */ }
      return next;
    });
  };

  return <MotionContext.Provider value={{ ready, reduced, paused, hidden, toggle }}>{children}</MotionContext.Provider>;
}

export const useMotionSystem = () => useContext(MotionContext);

export function MotionControl() {
  const { reduced, paused, toggle } = useMotionSystem();
  return (
    <button type="button" className="h3-motion-control"
      aria-label={reduced ? 'Motion reduced by system preference' : paused ? 'Resume motion' : 'Pause motion'}
      aria-pressed={paused || reduced} disabled={reduced} onClick={toggle}>
      <svg viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        {paused || reduced ? <path d="m5 3 7 5-7 5V3Z" /> : <path d="M5 3v10M11 3v10" />}
      </svg>
      <span>{reduced ? 'MOTION REDUCED' : paused ? 'RESUME MOTION' : 'PAUSE MOTION'}</span>
    </button>
  );
}
