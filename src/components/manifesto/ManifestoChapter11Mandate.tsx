'use client';

import React from 'react';
import Link from 'next/link';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';
import { mandateAudio } from '../../core/mandate-audio';

const CORE_VERBS = [
  { word: 'MAKE.', tone: 'acid' },
  { word: 'DELEGATE.', tone: 'bone' },
  { word: 'PROPAGATE.', tone: 'cyan' },
  { word: 'ACCELERATE.', tone: 'pink' },
];

const LIVING_STATES = [
  'JOYZONING LIVES.',
  'OPEN SYSTEMS CONTINUE.',
  'ACI BEGINS.',
  'HEAV3NS PROPAGATES.',
];

export function ManifestoChapter11Mandate() {
  const [shareStatus, setShareStatus] = React.useState('');
  const [shareText, setShareText] = React.useState('');
  const propagate = async () => {
    const text = `BILLIONS. MUST. COMPUTE.
Take responsibility for what becomes possible. Name a work. Delegate with purpose. Release an artifact. Give another person the means to continue.
HEAV3NS — Salt Lake City, Utah.
${window.location.origin}/manifesto
${window.location.origin}/self-activate`;
    try { await navigator.clipboard.writeText(text); setShareStatus('Mandate copied. Send it with a specific invitation to build.'); setShareText(''); }
    catch { setShareText(text); setShareStatus('Select and copy the mandate below.'); }
  };

  return (
    <section id="chapter-11-mandate" className="manifesto-section manifesto-section--mandate">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 11">
            FINAL MANDATE // SYSTEM COMMIT
          </MachineLabel>
          <span className="section-number">11</span>
        </div>

        {/* The 4 Sovereign Verbs */}
        <div className="sovereign-verbs-grid">
          {CORE_VERBS.map((v) => (
            <div key={v.word} className="verb-block">
              <strong className={`verb-text text-${v.tone}`}>{v.word}</strong>
            </div>
          ))}
        </div>

        {/* Triple Injunctions */}
        <div className="injunctions-strip">
          <span className="injunction-item">KEEP THE HAND ON THE MACHINE.</span>
          <span className="injunction-sep">∕∕</span>
          <span className="injunction-item">KEEP THE WORLD EDITABLE.</span>
          <span className="injunction-sep">∕∕</span>
          <span className="injunction-item text-acid">KEEP MAKING EVIDENCE.</span>
        </div>

        {/* Living States Chorus */}
        <div className="living-states-chorus">
          {LIVING_STATES.map((state) => (
            <div key={state} className="state-badge">
              <span className="state-dot" />
              <strong className="state-title">{state}</strong>
            </div>
          ))}
        </div>

        {/* The Double Climax */}
        <div className="billions-monument">
          <h2 className="billions-line text-acid">BILLIONS.<br />MUST.<br />COMPUTE.</h2>

          <div className="billions-locale">
            <code>UTAH // SLC // EARTH</code>
          </div>

          <h3 className="welcome-headline">TAKE UP THE RESPONSIBILITY.</h3>
        </div>

        <div className="manifesto-doctrine-prose manifesto-doctrine-prose--mandate">
          <p className="manifesto-doctrine-declaration">This is not a call for more inference. It is a call for the delegation of responsibility.</p>
          <p>Billions of people must be able to turn intention into consequential work. To command instruments. To organize collaborators. To undertake what once exceeded their reach. The lab’s cause is to help that capacity become a lived practice.</p>
          <p>We demand belief: stake a first act on what you think should exist. We demand action: make that act inspectable. We demand propagation: give someone else the knowledge, tools, and responsibility to take it further.</p>
          <p>The founder’s mandate is to pierce the HEAV3NS: break through the ceiling of what we have permitted ourselves to attempt. Establish this place through the work that begins here. Give the movement weight through what its participants make possible.</p>
          <p className="manifesto-doctrine-declaration">Salt Lake City. Utah. This is the place.<br />The next act makes the declaration real.</p>
        </div>
        <ol className="manifesto-action-order">
          <li><strong>Name the work.</strong><span>Choose one thing that should exist. State who it serves and what a first version must do.</span></li>
          <li><strong>Delegate with purpose.</strong><span>Give a collaborator or agent a real task, enough context to act, and a result you can review. Keep ownership of the outcome.</span></li>
          <li><strong>Make the encounter happen.</strong><span>Release the first artifact. Put it before someone who can use it. Record what changes.</span></li>
          <li><strong>Carry the cause.</strong><span>Invite another person to build. Share the method. Give them room to continue beyond your original intention.</span></li>
        </ol>
        <div className="manifesto-doctrine-actions">
          <Link className="hero-nav-chip hero-nav-chip--accent" href="/self-activate#activation-note">NAME MY FIRST ACT →</Link>
          <button type="button" className="hero-nav-chip" onClick={propagate}>COPY THE MANDATE</button>
          <p role="status">{shareStatus}</p>
          {shareText && <textarea aria-label="Mandate to share" readOnly value={shareText} rows={6} onFocus={event => event.target.select()} />}
        </div>
        <p className="manifesto-doctrine-signoff">WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.</p>

        {/* Reciprocal Gateway Actions */}
        <div className="manifesto-nav-gateways">
          <Link
            href="/"
            className="manifesto-gateway-card"
            onClick={() => {
              sound.playClick(1000, 0.02);
              mandateAudio.pause(true);
            }}
          >
            <span className="gateway-step">SURFACE 01</span>
            <strong className="gateway-title">ENTER THE CREATIVE WORLD</strong>
            <p className="gateway-desc">
              Encounter the lab’s agents, ACI, software, media, and physical artifacts.
            </p>
            <span className="gateway-arrow">───────→</span>
          </Link>

          <Link
            href="/about"
            className="manifesto-gateway-card manifesto-gateway-card--about"
            onClick={() => {
              sound.playClick(1100, 0.02);
              mandateAudio.pause(true);
            }}
          >
            <span className="gateway-step">SURFACE 02</span>
            <strong className="gateway-title">RETURN TO THE ORIGIN</strong>
            <p className="gateway-desc">
              The environmental and geological origin journey: UTAH → SLC → UTAH.
            </p>
            <span className="gateway-arrow">───────→</span>
          </Link>
          <Link
            href="/amendments"
            className="manifesto-gateway-card manifesto-gateway-card--amendments"
            onClick={() => {
              sound.playClick(1150, 0.02);
              mandateAudio.pause(true);
            }}
          >
            <span className="gateway-step">SUPPLEMENTARY RECORD</span>
            <strong className="gateway-title">INSTITUTIONAL AMENDMENTS</strong>
            <p className="gateway-desc">
              Adopted into institutional doctrine October 9, 2026: Amendment I (Distributed Gravity) & Amendment II (Manifested Agency).
            </p>
            <span className="gateway-arrow">READ AMENDMENTS →</span>
          </Link>
          <Link
            href="/charter"
            className="manifesto-gateway-card"
            style={{ borderLeft: '2px solid #64d2ff' }}
            onClick={() => {
              sound.playClick(1180, 0.02);
              mandateAudio.pause(true);
            }}
          >
            <span className="gateway-step" style={{ color: '#64d2ff' }}>BINDING CHARTER // DOC-003</span>
            <strong className="gateway-title">PARTNERSHIPS & ARTIST POLICY</strong>
            <p className="gateway-desc">
              Charter of Public Participation and Curatorial Conduct: Freedom of expression, curatorial sovereignty, and commercial independence.
            </p>
            <span className="gateway-arrow" style={{ color: '#64d2ff' }}>READ CHARTER →</span>
          </Link>
        </div>

        {/* Signoff Footing */}
        <div className="section-foot">
          <ArchivalBadge serial="BILLIONS-MUST-COMPUTE" classification="END TRANSMISSION" variant="target" />
          <div className="manifesto-brand-signoff">
            <strong>HEAV<span>3</span>NS</strong>
            <small>SALT LAKE CITY • UTAH • EARTH • 2026</small>
          </div>
          <ArchivalBadge serial="OPEN-BROADCAST" classification="PERMANENT RECORD" variant="barcode" />
        </div>
      </div>
    </section>
  );
}
