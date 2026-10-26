'use client';

/** [LAYER: UI] HEAV3NS Manifesto Page: A Manifesto for Augmented Creative Intelligence. */

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import './doctrine.css';
import { MANIFESTO_CHAPTERS, type ManifestoChapter } from '../../src/domain/manifesto-sections';
import { sound } from '../../src/core/audio';
import { NoiseOverlay } from '../../src/components/primitives/NoiseOverlay';
import { MandateAudioPlayer } from '../../src/components/manifesto/MandateAudioPlayer';
import { mandateAudio } from '../../src/core/mandate-audio';

import { ManifestoHero } from '../../src/components/manifesto/ManifestoHero';
import { ManifestoChapter01Lab } from '../../src/components/manifesto/ManifestoChapter01Lab';
import { ManifestoChapter02ACI } from '../../src/components/manifesto/ManifestoChapter02ACI';
import { ManifestoChapter03Oracle } from '../../src/components/manifesto/ManifestoChapter03Oracle';
import { ManifestoChapter04Joyzoning } from '../../src/components/manifesto/ManifestoChapter04Joyzoning';
import { ManifestoChapter05Lumi } from '../../src/components/manifesto/ManifestoChapter05Lumi';
import { ManifestoChapter06Models } from '../../src/components/manifesto/ManifestoChapter06Models';
import { ManifestoChapter07Feats } from '../../src/components/manifesto/ManifestoChapter07Feats';
import { ManifestoChapter08Checkbox } from '../../src/components/manifesto/ManifestoChapter08Checkbox';
import { ManifestoChapter09Utah } from '../../src/components/manifesto/ManifestoChapter09Utah';
import { ManifestoChapter10Frontier } from '../../src/components/manifesto/ManifestoChapter10Frontier';
import { ManifestoChapter11Mandate } from '../../src/components/manifesto/ManifestoChapter11Mandate';

export default function ManifestoPage() {
  const [activeChapter, setActiveChapter] = useState<string>('manifesto-hero');
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [showChapterMenu, setShowChapterMenu] = useState<boolean>(false);
  const refs = useRef<Partial<Record<string, HTMLElement>>>({});

  // Track Intersection for active chapter highlighting and cinematic reveal-on-scroll
  useEffect(() => {
    const allIds = ['manifesto-hero', ...MANIFESTO_CHAPTERS.map((c) => c.id)];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });

        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) {
          setActiveChapter(visible.target.id);
        }
      },
      { threshold: [0.08, 0.35, 0.7], rootMargin: '0px 0px -50px 0px' }
    );

    allIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        refs.current[id] = el;
        observer.observe(el);
      }
    });

    // Also observe all internal specimen cards, schematics, and callouts for micro-staggered reveals
    const childElements = document.querySelectorAll(
      '.manifesto-callout-box, .manifesto-photo-specimen, .manifesto-schematic-frame, .manifesto-human-dialectic, .billions-monument, .sovereign-verbs-grid, .manifesto-principles-list, .manifesto-nav-gateways, .manifesto-punchline'
    );
    const childObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-revealed');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    childElements.forEach((el) => childObserver.observe(el));

    // Reveal hero immediately on mount
    const heroEl = document.getElementById('manifesto-hero');
    if (heroEl) heroEl.classList.add('is-revealed');

    return () => {
      observer.disconnect();
      childObserver.disconnect();
    };
  }, []);

  // Track Reading Scroll Progress Percentage (0-100)
  useEffect(() => {
    const handleScroll = () => {
      const totalH = document.documentElement.scrollHeight - window.innerHeight;
      if (totalH > 0) {
        const p = Math.min(100, Math.max(0, (window.scrollY / totalH) * 100));
        setScrollProgress(p);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Ensure mandate audio pauses when navigating away from the manifesto
  useEffect(() => {
    return () => {
      mandateAudio.pause(true);
    };
  }, []);

  const goTo = (id: string) => {
    sound.playClick(1000, 0.02);
    setShowChapterMenu(false);
    refs.current[id]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  };

  const currentMeta = MANIFESTO_CHAPTERS.find((c) => c.id === activeChapter);

  return (
    <main className="heav3ns-experience heav3ns-manifesto-surface">
      <a className="skip-link" href="#chapter-01-lab">
        Skip to Manifesto text
      </a>

      {/* Persistent Analog Texture & Registration Corners */}
      <NoiseOverlay />

      {/* HUD: Masthead Header with Reading Progress Bar */}
      <header className="masthead" role="banner">
        <div className="masthead__brand-group">
          <Link
            href="/"
            className="wordmark"
            aria-label="Return to HEAV3NS main surface"
            onClick={() => {
              sound.playClick(900, 0.02);
              mandateAudio.pause(true);
            }}
          >
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash">∕</span>
          <span className="masthead__route-tag">MANIFESTO</span>
        </div>

        {/* Interactive Chapter Quick Jump Menu in Status Pill */}
        <div className="masthead__status-container">
          <button
            type="button"
            className="masthead__status-btn"
            onClick={() => {
              sound.playClick(900, 0.02);
              setShowChapterMenu(!showChapterMenu);
            }}
            title="Click to jump to any chapter"
            aria-label="Choose manifesto chapter"
            aria-expanded={showChapterMenu}
            aria-haspopup="true"
          >
            <span className="status-dot status-dot--active" />
            <span className="status-label">
              {currentMeta
                ? `${currentMeta.index} // ${currentMeta.title}`
                : 'HEAV3NS-DOC-001 // UNRESTRICTED BROADCAST'}
            </span>
            <span className="status-chevron">{showChapterMenu ? '▲' : '▾'}</span>
          </button>

          {showChapterMenu && (
            <div className="masthead__chapter-dropdown" role="menu">
              <div className="chapter-dropdown-header">
                <span>DOCUMENT CHAPTERS // 11 CODICES</span>
                <button
                  type="button"
                  className="dropdown-close"
                  onClick={() => setShowChapterMenu(false)}
                >
                  ✕
                </button>
              </div>
              <div className="chapter-dropdown-list">
                <button
                  type="button"
                  className={`chapter-dropdown-item ${activeChapter === 'manifesto-hero' ? 'chapter-dropdown-item--active' : ''}`}
                  onClick={() => goTo('manifesto-hero')}
                >
                  <span className="ch-num">00</span>
                  <span className="ch-title">HERO // UNRESTRICTED BROADCAST</span>
                </button>
                {MANIFESTO_CHAPTERS.map((chap) => (
                  <button
                    key={chap.id}
                    type="button"
                    className={`chapter-dropdown-item ${activeChapter === chap.id ? 'chapter-dropdown-item--active' : ''}`}
                    onClick={() => goTo(chap.id)}
                  >
                    <span className="ch-num">{chap.index}</span>
                    <span className="ch-title">{chap.title}</span>
                  </button>
                ))}
              </div>
              <div className="chapter-dropdown-footer">
                <Link
                  href="/governance"
                  className="dropdown-amendments-link"
                  style={{ color: '#d4af37', background: 'rgba(212, 175, 55, 0.08)' }}
                  onClick={() => {
                    sound.playClick(1050, 0.02);
                    mandateAudio.pause(true);
                    setShowChapterMenu(false);
                  }}
                >
                  <span className="ch-num" style={{ color: '#d4af37' }}>GOV</span>
                  <span className="ch-title">FOUNDATIONAL GOVERNANCE (COMM-001) →</span>
                </Link>
                <Link
                  href="/amendments"
                  className="dropdown-amendments-link"
                  onClick={() => {
                    sound.playClick(1000, 0.02);
                    mandateAudio.pause(true);
                    setShowChapterMenu(false);
                  }}
                >
                  <span className="ch-num">AMD</span>
                  <span className="ch-title">INSTITUTIONAL AMENDMENTS I & II →</span>
                </Link>
                <Link
                  href="/charter"
                  className="dropdown-amendments-link"
                  style={{ borderTop: 'none', background: 'rgba(100, 210, 255, 0.06)', color: '#64d2ff' }}
                  onClick={() => {
                    sound.playClick(1000, 0.02);
                    mandateAudio.pause(true);
                    setShowChapterMenu(false);
                  }}
                >
                  <span className="ch-num">CHT</span>
                  <span className="ch-title">CHARTER: PARTNERSHIPS & ARTISTS →</span>
                </Link>
              </div>
            </div>
          )}
        </div>

        <div className="masthead__actions">
          <span className="masthead__reading-metric">{Math.round(scrollProgress)}% READ</span>
          <Link
            href="/governance"
            className="masthead__nav-link masthead__nav-link--accent masthead__nav-link--gov"
            style={{ color: '#d4af37', fontWeight: 700 }}
            onClick={() => {
              sound.playClick(1050, 0.02);
              mandateAudio.pause(true);
            }}
            title="Executive Commission 001: Foundational Governance Model"
          >
            👑 GOVERNANCE →
          </Link>
          <Link
            href="/majo"
            className="masthead__nav-link masthead__nav-link--accent"
            onClick={() => {
              sound.playClick(1200, 0.02);
              mandateAudio.pause(true);
            }}
            title="MAJO v2.0 AI-Powered Synthetic Resident & Chief Archivist"
          >
            ✦ MAJO AI
          </Link>
          <Link
            href="/amendments"
            className="masthead__nav-link"
            onClick={() => {
              sound.playClick(950, 0.02);
              mandateAudio.pause(true);
            }}
          >
            AMENDMENTS →
          </Link>
          <Link
            href="/charter"
            className="masthead__nav-link"
            onClick={() => {
              sound.playClick(950, 0.02);
              mandateAudio.pause(true);
            }}
          >
            CHARTER →
          </Link>
          <Link
            href="/directory"
            className="masthead__nav-link"
            onClick={() => {
              sound.playClick(950, 0.02);
              mandateAudio.pause(true);
            }}
          >
            DIRECTORY →
          </Link>
          <Link
            href="/about"
            className="masthead__nav-link"
            onClick={() => {
              sound.playClick(900, 0.02);
              mandateAudio.pause(true);
            }}
          >
            ORIGIN ∕∕ UTAH →
          </Link>
          <Link
            href="/self-activate"
            className="masthead__nav-link masthead__nav-link--accent"
            onClick={() => {
              sound.playClick(1050, 0.02);
              mandateAudio.pause(true);
            }}
          >
            SELF-ACTIVATE →
          </Link>
          <Link
            href="/"
            className="masthead__nav-link"
            onClick={() => {
              sound.playClick(950, 0.02);
              mandateAudio.pause(true);
            }}
          >
            THE WORLD →
          </Link>
          <div className="masthead__edition">
            EST. AGAIN <span>∕</span> 2026
          </div>
        </div>

        {/* Global Reading Progress Line */}
        <div
          className="masthead__progress-line"
          style={{ width: `${scrollProgress}%` }}
          aria-hidden="true"
        />
      </header>

      {/* Side Track: Chapter Quick Jump Index (Desktop & Widescreen) */}
      <aside className="manifesto-chapter-index" aria-label="Manifesto Chapters">
        <div className="index-title-bar">
          <span className="index-tag">MANIFESTO</span>
          <code className="index-code">DOC-001</code>
        </div>
        <nav className="index-list">
          {MANIFESTO_CHAPTERS.map((chap) => (
            <button
              key={chap.id}
              className={`index-item ${activeChapter === chap.id ? 'index-item--active' : ''}`}
              onClick={() => goTo(chap.id)}
              aria-label={`Jump to Chapter ${chap.index}: ${chap.title}`}
              aria-current={activeChapter === chap.id ? 'location' : undefined}
            >
              <span className="item-num">{chap.index}</span>
              <span className="item-label">{chap.shortTitle}</span>
            </button>
          ))}
          <Link
            href="/amendments"
            className="index-item"
            style={{ textDecoration: 'none', borderTop: '1px solid var(--line-subtle)', marginTop: '8px', paddingTop: '8px' }}
            aria-label="View Institutional Amendments I and II"
            onClick={() => {
              sound.playClick(1000, 0.02);
              mandateAudio.pause(true);
            }}
          >
            <span className="item-num">AMD</span>
            <span className="item-label" style={{ color: 'var(--acid)' }}>AMENDMENTS</span>
          </Link>
          <Link
            href="/charter"
            className="index-item"
            style={{ textDecoration: 'none', borderTop: '1px solid var(--line-subtle)', marginTop: '4px', paddingTop: '4px' }}
            aria-label="View Charter for Participants: Partnerships and Artist Policy"
            onClick={() => {
              sound.playClick(1000, 0.02);
              mandateAudio.pause(true);
            }}
          >
            <span className="item-num">CHT</span>
            <span className="item-label" style={{ color: '#64d2ff' }}>CHARTER</span>
          </Link>
        </nav>
      </aside>

      {/* Main Sequential Reading Document */}
      <div className="manifesto-document">
        <ManifestoHero />
        <ManifestoChapter01Lab />
        <ManifestoChapter02ACI />
        <ManifestoChapter03Oracle />
        <ManifestoChapter04Joyzoning />
        <ManifestoChapter05Lumi />
        <ManifestoChapter06Models />
        <ManifestoChapter07Feats />
        <ManifestoChapter08Checkbox />
        <ManifestoChapter09Utah />
        <ManifestoChapter10Frontier />
        <ManifestoChapter11Mandate />
      </div>

      {/* Persistent HEAV3NS Master Audio Transmission Dock (Single Canonical Player) */}
      <MandateAudioPlayer />
    </main>
  );
}
