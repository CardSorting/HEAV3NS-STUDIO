'use client';

import { useState } from 'react';
import { SPECIALISTS, type SpecialistRole } from '../../domain/code-data';

export function SpecialistViewer() {
  const [activeSpecialist, setActiveSpecialist] = useState<SpecialistRole>(SPECIALISTS[0]);

  return (
    <div className="store-specialists">
      <div className="store-specialists__header">
        <span className="store-section-tag">PERSONAS & DIRECTIVES</span>
        <h2 className="store-specialists__title">Choose Your AI Specialist</h2>
        <p className="store-specialists__sub">
          Switch specialist roles on the fly using <code>/profile &lt;name&gt;</code> inside the cockpit.
          Each specialist brings tailored context horizons, prompt heuristics, and verification thresholds.
        </p>
      </div>

      {/* Tabs list */}
      <div className="store-specialists__tabs" role="tablist" aria-label="AI Specialists">
        {SPECIALISTS.map((s) => {
          const isSelected = s.id === activeSpecialist.id;
          return (
            <button
              key={s.id}
              role="tab"
              aria-selected={isSelected}
              className={`store-specialist-tab ${isSelected ? 'is-active' : ''}`}
              onClick={() => setActiveSpecialist(s)}
              style={{
                borderColor: isSelected ? s.color : 'transparent',
              }}
            >
              <span className="store-specialist-tab__icon">{s.icon}</span>
              <div className="store-specialist-tab__text">
                <span className="store-specialist-tab__name">/{s.name}</span>
                <span className="store-specialist-tab__title">{s.title}</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Specialist Preview Card */}
      <div className="store-specialist-card">
        <div className="store-specialist-card__meta">
          <div className="store-specialist-card__badge" style={{ borderColor: activeSpecialist.color, color: activeSpecialist.color }}>
            <span className="store-specialist-card__dot" style={{ backgroundColor: activeSpecialist.color }} />
            ACTIVE SPECIALIST: /{activeSpecialist.name.toUpperCase()}
          </div>
          <h3 className="store-specialist-card__headline">{activeSpecialist.title}</h3>
          <p className="store-specialist-card__bestfor">
            <strong>Optimal Domain:</strong> {activeSpecialist.bestFor}
          </p>
          <p className="store-specialist-card__desc">{activeSpecialist.description}</p>
        </div>

        {/* Live Terminal Simulation */}
        <div className="store-specialist-term">
          <div className="store-specialist-term__bar">
            <div className="macos-traffic-lights">
              <span className="traffic-light traffic-light--close" />
              <span className="traffic-light traffic-light--min" />
              <span className="traffic-light traffic-light--max" />
            </div>
            <span className="store-specialist-term__title">terminal — heav3ns --profile {activeSpecialist.name}</span>
          </div>
          <div className="store-specialist-term__body">
            <div className="store-specialist-term__cockpit-line">
              <span className="term-accent">⚡ HEAV3NS</span> │ 👤 [{activeSpecialist.icon} {activeSpecialist.name}] │ 🧠 [Claude 3.5 Sonnet] │ ⏱️ 14ms │ 💰 direct
            </div>
            <div className="store-specialist-term__sep">
              ───────────────────────────────────────────────────────────────────
            </div>
            <div className="store-specialist-term__chat">
              <div className="term-msg term-msg--user">
                <span className="term-role term-role--user">👤 You:</span>
                <span className="term-text">{activeSpecialist.sampleInput}</span>
              </div>
              <div className="term-msg term-msg--agent">
                <span className="term-role term-role--agent">⚡ HEAV3NS:</span>
                <span className="term-text" style={{ borderLeftColor: activeSpecialist.color }}>
                  {activeSpecialist.sampleOutput}
                </span>
              </div>
            </div>
            <div className="store-specialist-term__sep">
              ───────────────────────────────────────────────────────────────────
            </div>
            <div className="store-specialist-term__footer">
              <span className="term-dim">Shortcuts:</span> [Ctrl+M] Switch Model  [Ctrl+P] Setup  [/profile] Change Specialist  [Ctrl+C] Quit
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
