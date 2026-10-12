'use client';

/**
 * [LAYER: UI] High-Impact Executive Hero for Stakeholders, Investors, GPs & Institutional Builders.
 */

import React from 'react';
import Link from 'next/link';
import { sound } from '../../core/audio';

interface AboutExecutiveHeroProps {
  onJump: (id: string) => void;
}

export function AboutExecutiveHero({ onJump }: AboutExecutiveHeroProps) {
  return (
    <section className="bts-hero" aria-labelledby="bts-hero-title">
      <div className="bts-hero__grid">
        {/* Left: Strategic Mission & Center of Gravity */}
        <div>
          <div className="bts-badge-row">
            <span className="bts-badge bts-badge--gold">
              INSTITUTIONAL BRIEFING // EST. 2026
            </span>
            <span className="bts-badge bts-badge--crimson">
              STAKEHOLDERS · INVESTORS · GPs
            </span>
            <span className="bts-badge bts-badge--acid">
              30-YEAR OPERATING HORIZON
            </span>
          </div>

          <h1 id="bts-hero-title" className="bts-hero__title">
            BEHIND THE SCENES <span>∕</span> HEAV3NS
          </h1>

          <div className="bts-hero__subtitle">
            AN AUTONOMOUS ART INSTITUTION & EXPERIMENTAL MEDIA LAB
          </div>

          <p className="bts-hero__thesis">
            HEAV3NS operates across software, systems, autonomous agents, media, products, and
            physical production. Founded in <strong>Salt Lake City, Utah</strong>, the institution
            is engineered as an <strong>agentic stack</strong>: conceiving, evaluating,
            fabricating, curating, publishing, and archiving cultural artifacts that survive contact
            with the world.
          </p>

          <div className="bts-hero__cta-row">
            <button
              type="button"
              className="bts-cta-btn bts-cta-btn--primary"
              onClick={() => {
                sound.playClick(1100, 0.02);
                onJump('operating-principles');
              }}
            >
              OPERATING PRINCIPLES ↓
            </button>
            <button
              type="button"
              className="bts-cta-btn bts-cta-btn--secondary"
              onClick={() => {
                sound.playClick(1000, 0.02);
                onJump('institutional-architecture');
              }}
            >
              INSTITUTIONAL STACK ↓
            </button>
            <button
              type="button"
              className="bts-cta-btn bts-cta-btn--secondary"
              onClick={() => {
                sound.playClick(1050, 0.02);
                onJump('strategic-roadmap');
              }}
            >
              OUR ROADMAP ↓
            </button>
            <Link
              href="/research"
              className="bts-cta-btn bts-cta-btn--secondary bts-cta-btn--papers"
              onClick={() => sound.playClick(1150, 0.02)}
              title="Read Working Paper 1.0: Intent-Driven Development"
            >
              <span>📄 WORKING PAPER 1.0 →</span>
            </Link>
            <Link
              href="/contact"
              className="bts-cta-btn bts-cta-btn--secondary"
              onClick={() => sound.playClick(1000, 0.02)}
            >
              GP & INVESTOR DESK →
            </Link>
          </div>
        </div>

        {/* Right: Real-Time Operational Telemetry Card */}
        <div className="bts-hero__telemetry-box" aria-label="Institutional Telemetry Overview">
          <div className="bts-telemetry-header">
            <span>OPERATIONAL TELEMETRY</span>
            <span className="bts-badge bts-badge--acid">SOVEREIGN CORE</span>
          </div>

          <div className="bts-telemetry-stats">
            <div className="bts-stat-item">
              <span className="bts-stat-label">HEADQUARTERS</span>
              <span className="bts-stat-val">SALT LAKE CITY, UT</span>
            </div>
            <div className="bts-stat-item">
              <span className="bts-stat-label">GEODETIC ELEV</span>
              <span className="bts-stat-val">1,288 METERS</span>
            </div>
            <div className="bts-stat-item">
              <span className="bts-stat-label">HORIZON SPAN</span>
              <span className="bts-stat-val bts-stat-val--highlight">30 YEARS (→2056)</span>
            </div>
            <div className="bts-stat-item">
              <span className="bts-stat-label">RESIDENT CHAIR</span>
              <span className="bts-stat-val">MAJO v2.0 (AI)</span>
            </div>
            <div className="bts-stat-item">
              <span className="bts-stat-label">PILOT / CUSTODIAN</span>
              <span className="bts-stat-val">EGG (HUMAN)</span>
            </div>
            <div className="bts-stat-item">
              <span className="bts-stat-label">CAPITAL MODEL</span>
              <span className="bts-stat-val bts-stat-val--highlight">SELECTIVE COMM.</span>
            </div>
            <div className="bts-stat-item">
              <span className="bts-stat-label">RESEARCH THESIS</span>
              <span className="bts-stat-val bts-stat-val--highlight">
                <Link href="/research" style={{ color: 'var(--bts-amber)', textDecoration: 'none' }}>
                  WP-001 (ACTIVE) ↗
                </Link>
              </span>
            </div>
          </div>

          <blockquote className="bts-telemetry-quote">
            &ldquo;Financial support does not confer curatorial authority. We create freely and
            publish deliberately.&rdquo;
          </blockquote>
        </div>
      </div>
    </section>
  );
}
