'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CodeGallery } from './CodeGallery';
import { SpecialistViewer } from './SpecialistViewer';
import { CodeInstallModal } from './CodeInstallModal';
import {
  APP_SPECS,
  FLIGHT_BENCHMARKS,
  VERSION_HISTORY,
} from '../../domain/code-data';

export function CodeAppStore() {
  const [modalOpen, setModalOpen] = useState(false);
  const [quickCopied, setQuickCopied] = useState(false);

  const quickCommand = 'npx tsx src/index.ts --setup';

  const handleQuickCopy = () => {
    navigator.clipboard.writeText(quickCommand);
    setQuickCopied(true);
    setTimeout(() => setQuickCopied(false), 2200);
  };

  return (
    <div className="heav3ns-experience code-appstore">
      <a className="skip-link" href="#store-main">
        Skip to App Store content
      </a>

      {/* Global Masthead */}
      <header className="masthead code-masthead" role="banner">
        <div className="masthead__brand-group">
          <Link href="/" className="wordmark" aria-label="HEAV3NS Experimental Media Lab home">
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash">∕</span>
          <span className="masthead__route-tag">HEAV3NS-CODE</span>
        </div>

        <div className="masthead__status">
          <span className="status-dot status-dot--acid" />
          <span className="status-label">MAC APP STORE NATIVE PREVIEW // v0.1.0</span>
        </div>

        <nav className="masthead__actions" aria-label="Main navigation">
          <Link href="/cinematics" className="masthead__nav-link">CINEMATICS</Link>
          <Link href="/manifesto" className="masthead__nav-link">MANIFESTO</Link>
          <Link href="/self-activate" className="masthead__nav-link">SELF-ACTIVATE</Link>
          <Link href="/about" className="masthead__nav-link">
            <span className="home-origin-full">ORIGIN ∕∕ </span>UTAH
          </Link>
        </nav>
      </header>

      {/* Main App Store Surface */}
      <main id="store-main" className="store-body">
        {/* Breadcrumb Header */}
        <div className="store-breadcrumbs">
          <Link href="/">HEAV3NS LAB</Link>
          <span>›</span>
          <span>DEVELOPER TOOLS</span>
          <span>›</span>
          <span className="store-breadcrumbs__active">HEAV3NS-CODE</span>
        </div>

        {/* Hero App Card */}
        <section className="store-hero-card" aria-labelledby="app-title">
          <div className="store-hero-card__main">
            <div className="store-app-icon-wrap">
              <Image
                src="/images/code/app-icon.png"
                alt="HEAV3NS-CODE Sovereign of Heavens and Code app icon"
                width={140}
                height={140}
                priority
                className="store-app-icon"
              />
              <span className="store-app-icon-sheen" aria-hidden="true" />
            </div>

            <div className="store-hero-card__details">
              <div className="store-hero-card__tags">
                <span className="store-pill store-pill--acid">LOCAL-FIRST</span>
                <span className="store-pill">NATIVE APPKIT</span>
                <span className="store-pill">CLI COCKPIT</span>
              </div>
              <h1 id="app-title" className="store-app-title">
                HEAV3NS-CODE
              </h1>
              <p className="store-app-tagline">
                Your cockpit for the tight coding loop. Local-first AI agent for macOS.
              </p>
              <div className="store-app-author">
                <span>By</span> <strong>CardSorting / HEAV3NS Media Lab</strong> • <span>Open Source (Apache 2.0)</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="store-hero-card__actions">
            <button
              type="button"
              className="store-btn-primary"
              onClick={() => setModalOpen(true)}
              id="get-app-button"
            >
              <span>GET</span>
              <small>FREE DOWNLOAD</small>
            </button>

            <button
              type="button"
              className="store-btn-secondary"
              onClick={handleQuickCopy}
              aria-label="Copy terminal quickstart command"
            >
              <code>{quickCopied ? '✓ COPIED TO CLIPBOARD' : `$ ${quickCommand}`}</code>
            </button>
          </div>
        </section>

        {/* Metrics Bar Ribbon */}
        <section className="store-metrics-ribbon" aria-label="App ratings and specs">
          <div className="store-metric-item">
            <span className="metric-header">78 CHECKS</span>
            <div className="metric-stars" aria-label="5 out of 5 stars">
              ★★★★★
            </div>
            <span className="metric-footer">Flight Harness 100%</span>
          </div>

          <div className="store-metric-divider" />

          <div className="store-metric-item">
            <span className="metric-header">RANKING</span>
            <span className="metric-large">#1</span>
            <span className="metric-footer">Local Coding Agent</span>
          </div>

          <div className="store-metric-divider" />

          <div className="store-metric-item">
            <span className="metric-header">PLATFORM</span>
            <span className="metric-large">macOS</span>
            <span className="metric-footer">14.0+ Sonoma or later</span>
          </div>

          <div className="store-metric-divider" />

          <div className="store-metric-item">
            <span className="metric-header">PRIVACY</span>
            <span className="metric-large">0 KB</span>
            <span className="metric-footer">Telemetry Collected</span>
          </div>

          <div className="store-metric-divider" />

          <div className="store-metric-item">
            <span className="metric-header">SPECIALISTS</span>
            <span className="metric-large">6 ROLES</span>
            <span className="metric-footer">Coder, SRE, Researcher...</span>
          </div>
        </section>

        {/* Interactive Screenshot Showcase */}
        <CodeGallery />

        {/* What's New / Release Notes Section */}
        <section className="store-whats-new" aria-labelledby="whats-new-title">
          <div className="store-whats-new__header">
            <div>
              <span className="store-section-tag">VERSION HISTORY</span>
              <h2 id="whats-new-title" className="store-whats-new__title">
                What’s New in {VERSION_HISTORY[0].version}
              </h2>
            </div>
            <div className="store-whats-new__meta">
              <span className="store-badge store-badge--acid">{VERSION_HISTORY[0].tag}</span>
              <span className="store-whats-new__date">{VERSION_HISTORY[0].date}</span>
            </div>
          </div>

          <div className="store-whats-new__content">
            <p className="store-whats-new__headline">{VERSION_HISTORY[0].headline}</p>
            <ul className="store-whats-new__list">
              {VERSION_HISTORY[0].changes.map((change, i) => (
                <li key={i}>{change}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* AI Specialist Persona Simulator */}
        <SpecialistViewer />

        {/* Core Pillars / Mission Profile */}
        <section className="store-pillars" aria-labelledby="pillars-title">
          <div className="store-pillars__header">
            <span className="store-section-tag">DESIGN THESIS & ARCHITECTURE</span>
            <h2 id="pillars-title" className="store-pillars__title">
              Precision at Speed. Pilot in Command.
            </h2>
            <p className="store-pillars__sub">
              Every agent has a flight profile. Cargo planes carry the operation; fighter jets are built for tight turns.
              HEAV3NS takes the fighter-jet mission: one focused coding task close to the code—inspect context, make a scoped change, verify it, then hand control back to the developer.
            </p>
          </div>

          <div className="store-pillars__grid">
            <div className="store-pillar-card">
              <div className="store-pillar-card__icon">🎯</div>
              <h3 className="store-pillar-card__title">The Fighter-Jet Profile</h3>
              <p className="store-pillar-card__text">
                Designed for high velocity inside the inner loop. Takes tightly scoped directives, performs bounded context scans, applies changes, and runs verifications before returning control.
              </p>
            </div>

            <div className="store-pillar-card">
              <div className="store-pillar-card__icon">🕹️</div>
              <h3 className="store-pillar-card__title">Operate Mode</h3>
              <p className="store-pillar-card__text">
                Communicate intent, observe the agent in real time, inspect evidence, and approve or deny operations directly. You don’t need to fight an editor: conversation leads the workspace.
              </p>
            </div>

            <div className="store-pillar-card">
              <div className="store-pillar-card__icon">⏪</div>
              <h3 className="store-pillar-card__title">Reviewable Recovery</h3>
              <p className="store-pillar-card__text">
                Automatic before/after Git checkpoints for every instruction. If an AI edit produces regressions or hallucinates, a single click restores your working state with complete safety.
              </p>
            </div>

            <div className="store-pillar-card">
              <div className="store-pillar-card__icon">🕷️</div>
              <h3 className="store-pillar-card__title">Spider AST Checks</h3>
              <p className="store-pillar-card__text">
                Instant syntax parsing, import resolution, and advisory cycle detection without the weight and latency of heavy language server daemons. Sub-85ms workspace perception.
              </p>
            </div>
          </div>
        </section>

        {/* Specifications & Privacy Nutrition Label Grid */}
        <div className="store-specs-privacy-grid">
          {/* Specifications Table */}
          <section className="store-specs" aria-labelledby="specs-title">
            <span className="store-section-tag">SYSTEM REQUIREMENTS</span>
            <h2 id="specs-title" className="store-specs__title">Information</h2>
            <dl className="store-specs-list">
              {APP_SPECS.map((spec, i) => (
                <div key={i} className="store-spec-row">
                  <dt className="store-spec-label">{spec.label}</dt>
                  <dd className="store-spec-value">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>

          {/* Privacy Nutrition Card */}
          <section className="store-privacy-card" aria-labelledby="privacy-title">
            <div className="store-privacy-header">
              <span className="store-privacy-shield">🛡️</span>
              <div>
                <span className="store-section-tag">ZERO TELEMETRY</span>
                <h2 id="privacy-title" className="store-privacy-title">App Privacy</h2>
              </div>
            </div>

            <div className="store-nutrition-box">
              <div className="nutrition-badge">DATA NOT COLLECTED</div>
              <p className="nutrition-desc">
                The developer does not collect any personal data, source code, prompt contents, or usage analytics from this application.
              </p>
              <div className="nutrition-breakdown">
                <div className="nutrition-item">
                  <span className="nutrition-check">✓</span>
                  <div>
                    <strong>Local State Only</strong>
                    <p>Conversations, checkpoints, and files remain strictly on your local disk.</p>
                  </div>
                </div>
                <div className="nutrition-item">
                  <span className="nutrition-check">✓</span>
                  <div>
                    <strong>Direct Provider Calls</strong>
                    <p>Model requests travel directly between your machine and your provider with zero intermediate proxies.</p>
                  </div>
                </div>
                <div className="nutrition-item">
                  <span className="nutrition-check">✓</span>
                  <div>
                    <strong>Encrypted Keychain Storage</strong>
                    <p>API keys and credentials are saved inside Apple’s native macOS Keychain.</p>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Flight Benchmark Evidence Banner */}
        <section className="store-benchmarks" aria-labelledby="benchmarks-title">
          <div className="store-benchmarks__header">
            <span className="store-section-tag">VERIFIED MEASUREMENTS</span>
            <h2 id="benchmarks-title" className="store-benchmarks__title">
              Agent Flight Test Evidence
            </h2>
            <p className="store-benchmarks__sub">
              Measured using the 78-test quality verification suite on a deterministic local provider harness.
            </p>
          </div>

          <div className="store-benchmarks__cards">
            {FLIGHT_BENCHMARKS.map((b, i) => (
              <div key={i} className="store-bench-card">
                <span className="bench-metric">{b.metric}</span>
                <span className="bench-label">{b.label}</span>
                <p className="bench-detail">{b.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Final Download Call to Action */}
        <section className="store-footer-cta">
          <div className="store-footer-cta__icon">⚡</div>
          <h2 className="store-footer-cta__title">Start Flying with HEAV3NS-CODE</h2>
          <p className="store-footer-cta__sub">
            Free and open-source under Apache 2.0. Run in your terminal or compile the native macOS AppKit client.
          </p>
          <div className="store-footer-cta__actions">
            <button
              type="button"
              className="store-btn-primary store-btn-primary--lg"
              onClick={() => setModalOpen(true)}
            >
              <span>GET HEAV3NS-CODE</span>
              <small>FREE & OPEN SOURCE</small>
            </button>
            <Link href="/" className="store-btn-ghost">
              RETURN TO THE LAB →
            </Link>
          </div>
          <p className="store-mandate-quote">
            “WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.”
          </p>
        </section>
      </main>

      {/* Interactive Install Modal */}
      <CodeInstallModal isOpen={modalOpen} onClose={() => setModalOpen(false)} />
    </div>
  );
}
