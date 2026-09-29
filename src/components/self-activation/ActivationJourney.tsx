'use client';

import { useEffect, useRef, useState } from 'react';

const chapters = [
  { id: 'activation-start', label: 'The signal' },
  { id: 'activation-practice', label: 'The pact' },
  { id: 'activation-community', label: 'The movement' },
  { id: 'activation-note', label: 'Your vow' },
];

/** Native anchors remain useful before hydration; observation only adds orientation. */
export function ActivationJourney() {
  const [active, setActive] = useState(chapters[0].id);
  const progress = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const sections = chapters.map(chapter => document.getElementById(chapter.id));
    const page = document.querySelector<HTMLElement>('.self-activation-page');
    let frame = 0;
    function update() {
      frame = 0;
      const readingLine = Math.min(window.innerHeight * 0.3, 200);
      let current = chapters[0].id;
      for (const section of sections) {
        if (section && section.getBoundingClientRect().top <= readingLine) current = section.id;
      }
      setActive(current);
      const distance = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = distance > 0 ? Math.max(0, Math.min(1, window.scrollY / distance)) : 0;
      if (progress.current) progress.current.style.transform = `scaleX(${fraction})`;
    }
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    const resize = new ResizeObserver(schedule);
    if (page) resize.observe(page);
    update();
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
    };
  }, []);

  useEffect(() => {
    const artifact = document.querySelector<HTMLElement>('.activation-hero__image-wrap');
    if (!artifact) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    let animation: Animation | undefined;
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return;
      observer.disconnect();
      if (!preference.matches && !document.hidden) {
        animation = artifact.animate([
          { transform: 'scale(.97)', opacity: 0.75, clipPath: 'inset(3% 3% 3% 3%)' },
          { transform: 'scale(1)', opacity: 1, clipPath: 'inset(0% 0% 0% 0%)' },
        ], { duration: 650, easing: 'cubic-bezier(0.16, 1, 0.3, 1)' });
      }
    }, { threshold: 0.25 });
    observer.observe(artifact);
    const stop = () => { if (preference.matches || document.hidden) animation?.cancel(); };
    preference.addEventListener('change', stop);
    document.addEventListener('visibilitychange', stop);
    return () => {
      observer.disconnect();
      animation?.cancel();
      preference.removeEventListener('change', stop);
      document.removeEventListener('visibilitychange', stop);
    };
  }, []);

  return <nav className="activation-journey" aria-label="On this page">
    <div className="activation-journey__links">
      {chapters.map(chapter => <a key={chapter.id} href={`#${chapter.id}`} aria-current={active === chapter.id ? 'location' : undefined}>{chapter.label}</a>)}
    </div>
    <span className="activation-journey__track" aria-hidden="true"><span ref={progress} /></span>
  </nav>;
}
