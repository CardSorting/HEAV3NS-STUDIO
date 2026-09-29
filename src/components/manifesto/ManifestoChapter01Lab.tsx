'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

const ELEMENTAL_SUBSTRATES = [
  'SALT',
  'STONE',
  'SNOW',
  'DESERT',
  'MOUNTAINS',
  'WAREHOUSES',
  'SUBURBS',
  'WORKSHOPS',
  'SCREENS',
  'LASERS',
  'PLOTTERS',
  'CARDS',
  'CODE',
  'AGENTS',
  'ALIEN INTELLIGENCE',
];

export function ManifestoChapter01Lab() {
  const [copied, setCopied] = React.useState(false);

  const copyAxiom = async () => {
    sound.playClick(1300, 0.03);
    try { await navigator.clipboard.writeText('WE TAKE RESPONSIBILITY FOR WHAT BECOMES POSSIBLE.'); setCopied(true); }
    catch { setCopied(false); }
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="chapter-01-lab" className="manifesto-section manifesto-section--lab">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 01">
            ORIGIN // 40°N 111°W // EXPERIMENTAL MEDIA LAB
          </MachineLabel>
          <span className="section-number">01</span>
        </div>

        {/* Major Proclamation */}
        <h2 className="manifesto-heading manifesto-heading--monumental">
          UTAH HAS AN<br />
          EXPERIMENTAL<br />
          MEDIA LAB<br />
          <em className="text-acid">NOW.</em>
        </h2>

        <div className="manifesto-doctrine-prose">
          <h3>WHY THIS LAB.</h3>
          <p>Because possibility needs somewhere to become accountable. A room where an idea can become code, an image, an instrument, a physical object, a gathering—and where each can change the others. HEAV3NS exists to keep that passage open.</p>
          <p>A lab accepts the whole cycle: imagine, build, release, observe, repair, and build again. We take responsibility for what happens after the impressive first demonstration. The work must survive another person’s hands.</p>
          <h3>WHY NOW.</h3>
          <p>The tools in our hands can already extend the reach of a person willing to direct them. Waiting for the final model, the perfect institution, or a universally accepted category leaves that capacity idle. We choose to learn through work while the terms of this age are still being written.</p>
          <p>Every system we build teaches someone how to act. Every default assigns power. Every artifact can widen or narrow another person’s possibilities. The people doing the work now will help establish what participation means. We intend to be among them.</p>
        </div>
        <div className="manifesto-litany">
          <p className="litany-line litany-line--bold">MAKE CAPABILITY AVAILABLE.</p>
          <p className="litany-line litany-line--bold">GIVE RESPONSIBILITY A NAME.</p>
          <p className="litany-line litany-line--bold">PUT THE WORK INTO THE WORLD.</p>
        </div>

        {/* Climax Callout Box */}
        <div
          className="manifesto-callout-box"
        >
          <div className="callout-tag">
            <span>THE FIRST RESPONSIBILITY</span>
            <button type="button" onClick={copyAxiom}>{copied ? 'COPIED' : 'COPY AXIOM'}</button>
          </div>
          <strong className="callout-text">
            WE TAKE RESPONSIBILITY FOR WHAT BECOMES POSSIBLE.
          </strong>
        </div>

        {/* Geographic Coordinates Monolith */}
        <div className="manifesto-geo-card">
          <div className="geo-header">
            <code>40°N // 111°W</code>
            <strong className="geo-location">SALT LAKE CITY. UTAH. EARTH.</strong>
          </div>

          {/* Elemental Grid */}
          <div className="elemental-matrix">
            <span className="matrix-label">MATERIAL CONVERGENCE:</span>
            <div className="matrix-tags">
              {ELEMENTAL_SUBSTRATES.map((item) => (
                <span key={item} className="elemental-tag">
                  {item}
                </span>
              ))}
            </div>
          </div>

          {/* Human Tension Declaration */}
          <div className="manifesto-human-dialectic">
            <p>HUMANS WITH TERRIBLE IDEAS.</p>
            <p>HUMANS WITH GREAT IDEAS.</p>
            <strong className="text-pink">SOMETIMES THE SAME HUMAN.</strong>
          </div>

          <div className="manifesto-punchline">
            <span className="punch-word">GOOD.</span>
            <h3 className="punch-declaration">THIS IS THE LAB.</h3>
          </div>
        </div>

        {/* Embedded Photographic Survey Specimen */}
        <div className="manifesto-photo-specimen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/utah_salt_marker.jpg"
            alt="Salt Flats with Synthetic Marker — Salt Lake City Ground Zero"
            className="manifesto-img"
          />
          <div className="manifesto-photo-tag">
            <span>FIELD PROVENANCE // 40°45&apos;N 111°53&apos;W</span>
            <code>GEOLOGY PRECEDES ENTERPRISE • NO PERMISSION SOUGHT</code>
          </div>
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="LAB-SALT-LAKE" classification="GROUND ZERO" variant="target" />
          <span className="section-seal">[HEAV3NS LAB 01]</span>
        </div>
      </div>
    </section>
  );
}
