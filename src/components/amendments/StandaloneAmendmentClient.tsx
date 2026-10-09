'use client';

/** [LAYER: UI] Standalone view for a single HEAV3NS Amendment. */

import React from 'react';
import Link from 'next/link';
import './amendments.css';
import { Amendment, AMENDMENTS } from '../../domain/amendments';
import { AmendmentReader } from './AmendmentReader';
import { NoiseOverlay } from '../primitives/NoiseOverlay';
import { sound } from '../../core/audio';

interface StandaloneAmendmentClientProps {
  amendment: Amendment;
}

export function StandaloneAmendmentClient({ amendment }: StandaloneAmendmentClientProps) {
  const accentColor =
    amendment.slug === '1'
      ? 'var(--acid)'
      : amendment.slug === '2'
      ? 'var(--cyan)'
      : 'var(--amber)';

  return (
    <main className="heav3ns-experience heav3ns-amendments-surface">
      <a className="skip-link" href={`#${amendment.id}`}>
        Skip to Amendment text
      </a>

      <NoiseOverlay />

      <header className="masthead" role="banner">
        <div className="masthead__brand-group">
          <Link
            href="/"
            className="wordmark"
            aria-label="Return to HEAV3NS main surface"
            onClick={() => sound.playClick(900, 0.02)}
          >
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash">∕</span>
          <Link
            href="/amendments"
            style={{ textDecoration: 'none', color: 'inherit' }}
            className="masthead__route-tag"
          >
            AMENDMENTS
          </Link>
          <span className="masthead__slash">∕</span>
          <span className="masthead__route-tag" style={{ color: accentColor }}>
            AMENDMENT {amendment.roman}
          </span>
        </div>

        <div className="masthead__status" aria-live="polite">
          <span className="status-dot status-dot--active" />
          <span className="status-label">
            {amendment.serial} ∕∕ {amendment.date}
          </span>
        </div>

        <div className="masthead__actions">
          <Link
            href="/amendments"
            className="masthead__nav-link"
            onClick={() => sound.playClick(950, 0.02)}
          >
            ← ALL AMENDMENTS
          </Link>
          <Link
            href="/manifesto"
            className="masthead__nav-link masthead__nav-link--accent"
            onClick={() => sound.playClick(1050, 0.02)}
          >
            MANIFESTO →
          </Link>
          <Link
            href="/"
            className="masthead__nav-link"
            onClick={() => sound.playClick(900, 0.02)}
          >
            THE WORLD →
          </Link>
        </div>
      </header>

      <div className="amendments-content" style={{ paddingTop: '100px' }}>
        <div className="amendments-hero__breadcrumbs">
          <Link href="/">HEAV3NS</Link>
          <span>∕</span>
          <Link href="/manifesto">MANIFESTO</Link>
          <span>∕</span>
          <Link href="/amendments">AMENDMENTS</Link>
          <span>∕</span>
          <span style={{ color: accentColor }}>{amendment.shortTitle}</span>
        </div>

        <AmendmentReader amendment={amendment} standalone />

        {/* Quick Transition between Amendments */}
        <div style={{ marginTop: '48px', padding: '24px', background: 'rgba(18, 20, 17, 0.7)', border: '1px solid var(--line-mid)', borderRadius: '4px' }}>
          <span style={{ font: '700 10px var(--mono)', color: 'var(--ash)', textTransform: 'uppercase', letterSpacing: '0.1em', display: 'block', marginBottom: '16px' }}>
            ACCOMPANYING INSTITUTIONAL CODICES
          </span>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '16px' }}>
            {AMENDMENTS.filter((a) => a.slug !== amendment.slug).map((other) => {
              const otherAccent =
                other.slug === '1'
                  ? 'var(--acid)'
                  : other.slug === '2'
                  ? 'var(--cyan)'
                  : 'var(--amber)';
              return (
                <div key={other.id} style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', padding: '16px', background: 'rgba(255, 255, 255, 0.02)', border: '1px solid var(--line-dim)', borderRadius: '4px' }}>
                  <div style={{ marginBottom: '12px' }}>
                    <span style={{ font: '700 10px var(--mono)', color: otherAccent }}>
                      CODEX {other.roman} ∕∕ {other.number}
                    </span>
                    <div style={{ font: '750 16px var(--display)', color: 'var(--bone)', textTransform: 'uppercase', marginTop: '4px' }}>
                      {other.title}
                    </div>
                  </div>
                  <Link
                    href={`/amendments/${other.slug}`}
                    className="amendment-copy-btn"
                    style={{ textDecoration: 'none', alignSelf: 'flex-start' }}
                    onClick={() => sound.playClick(1000, 0.02)}
                  >
                    READ {other.shortTitle.toUpperCase()} →
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
