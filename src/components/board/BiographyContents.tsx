'use client';

import { useEffect, useState } from 'react';

interface BiographyContentsProps {
  sections: Array<{ id: string; title: string }>;
}

/** Enhances real fragment links; reading and navigation also work without JavaScript. */
export function BiographyContents({ sections }: BiographyContentsProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const readingLine = Math.min(200, window.innerHeight * 0.25);
      let current = sections[0]?.id;
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element && element.getBoundingClientRect().top <= readingLine) {
          current = section.id;
        }
      }
      setActiveId(current);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
    };
  }, [sections]);

  useEffect(() => {
    if (!expanded) return;
    const close = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setExpanded(false);
        document.getElementById('bio-contents-toggle')?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (event.target instanceof Element && !event.target.closest('.bio-contents')) {
        setExpanded(false);
      }
    };
    document.addEventListener('keydown', close);
    document.addEventListener('pointerdown', closeOutside);
    return () => {
      document.removeEventListener('keydown', close);
      document.removeEventListener('pointerdown', closeOutside);
    };
  }, [expanded]);

  return (
    <nav className="bio-contents" aria-label="On this page" data-expanded={expanded}>
      <noscript>
        <style>
          {
            '.bio-contents{position:static!important}.bio-contents__links{display:block!important;position:static!important}.bio-contents__toggle{display:none!important}.bio-contents__heading{display:block!important}'
          }
        </style>
      </noscript>
      <h2 className="bio-contents__heading">On this page</h2>
      <button
        id="bio-contents-toggle"
        className="bio-contents__toggle"
        type="button"
        aria-expanded={expanded}
        aria-controls="bio-contents-links"
        onClick={() => setExpanded(!expanded)}
      >
        <span>
          On this page{' '}
          <span className="bio-contents__current">
            {sections.find((section) => section.id === activeId)?.title}
          </span>
        </span>
        <svg viewBox="0 0 20 20" width="20" height="20" fill="none" aria-hidden="true">
          <path d="m5 7.5 5 5 5-5" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <ul id="bio-contents-links" className="bio-contents__links">
        {sections.map((section) => (
          <li key={section.id}>
            <a
              href={`#${section.id}`}
              aria-current={activeId === section.id ? 'location' : undefined}
              onClick={() => setExpanded(false)}
            >
              {section.title}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
