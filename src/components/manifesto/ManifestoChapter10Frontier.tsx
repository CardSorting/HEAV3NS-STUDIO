'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Sigil } from '../primitives/Sigil';
import { sound } from '../../core/audio';

const PROPAGATION_GENEALOGY = [
  'ONE ARTIFACT LEAVES UTAH.',
  'SOMEONE TOUCHES IT.',
  'THEY LEARN HOW IT WAS MADE.',
  'THEY MAKE THEIR OWN VERSION.',
  'A SYMBOL ESCAPES.',
  'A PHRASE PROPAGATES.',
  'A TOOL FINDS AN UNEXPECTED USE.',
  'SOMEONE CREATES SOMETHING WE NEVER ANTICIPATED.',
  'THE ORIGINAL DISAPPEARS BENEATH ITS DESCENDANTS.',
];

export function ManifestoChapter10Frontier() {
  const [copiedParticipation, setCopiedParticipation] = React.useState(false);

  const copyDoctrine = () => {
    sound.playClick(1400, 0.03);
    navigator.clipboard.writeText('HEAV3NS DOES NOT REQUIRE FIDELITY. HEAV3NS REQUIRES PARTICIPATION.');
    setCopiedParticipation(true);
    setTimeout(() => setCopiedParticipation(false), 2000);
  };

  return (
    <section id="chapter-10-frontier" className="manifesto-section manifesto-section--frontier">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 10">
            DISPERSAL // THE ESCAPE VECTOR
          </MachineLabel>
          <span className="section-number">10</span>
        </div>

        <h2 className="manifesto-heading">
          THIS IS OUR<br />
          <em className="text-acid">FRONTIER.</em>
        </h2>

        {/* Refusal of Imitation */}
        <div className="refusal-trio">
          <span className="refusal-item">NOT SOMEBODY ELSE&apos;S IMITATION.</span>
          <span className="refusal-item">NOT SILICON VALLEY TRANSPLANTED AGAINST A MOUNTAIN BACKDROP.</span>
          <span className="refusal-item text-pink">NOT ANOTHER STARTUP AESTHETIC WEARING HIKING BOOTS.</span>
        </div>

        {/* The Triad Identification */}
        <div className="frontier-identity-monolith">
          <div className="identity-cities">
            <span>UTAH.</span>
            <span>SLC.</span>
            <strong className="text-acid">HEAV3NS.</strong>
          </div>
          <p className="identity-desc">
            AN EXPERIMENTAL MEDIA LAB FOR ACI, CREATIVE SYSTEMS, STRANGE INSTRUMENTS, PHYSICAL
            ARTIFACTS, SOFTWARE, CULTURE, AND WHATEVER FORM THE WORK TAKES NEXT.
          </p>

          <div className="bound-declaration">
            <span className="bound-premise">BUILT HERE.</span>
            <h3 className="bound-escape text-pink">NOT BOUND HERE.</h3>
          </div>
        </div>

        <div className="manifesto-doctrine-prose">
          <h3>PROPAGATION IS A TRANSFER OF CAPABILITY.</h3>
          <p>Carry the artifact with the instructions, the source where available, the question it answers, and the limits you discovered. Invite someone to use it, change it, or build beside it. Give the work a future that does not depend on your constant presence.</p>
          <p>A repost can carry the signal. A working descendant carries the cause. We ask each participant to create the conditions for another participant to act: teach the method, share the context, convene the room, hand over a meaningful responsibility.</p>
          <h3>UNBOUNDED WORK. UNBOUNDED PERMISSION TO BEGIN.</h3>
          <p>Choose the form the idea requires. Cross disciplines. Organize without waiting to be assigned a place. Bring your own judgment and invite disagreement. Creative permission grows stronger when the person exercising it remains responsible for the consequences.</p>
        </div>
        {/* Propagation Genealogy Flow */}
        <div className="propagation-genealogy-card">
          <span className="genealogy-title">THE GENEALOGY OF ESCAPE:</span>
          <div className="genealogy-list">
            {PROPAGATION_GENEALOGY.map((line, idx) => (
              <div key={line} className="genealogy-row">
                <span className="genealogy-idx">{(idx + 1).toString().padStart(2, '0')}</span>
                <span className="genealogy-text">{line}</span>
              </div>
            ))}
          </div>
          <div className="genealogy-verdict">
            <strong className="text-acid">GOOD.</strong>
          </div>
        </div>

        {/* Participation vs Fidelity Law */}
        <div
          className="participation-doctrine-box"
          onClick={copyDoctrine}
          title="Click to copy doctrine"
          role="button"
          tabIndex={0}
        >
          <div className="doctrine-tag">
            <Sigil tone="pink" variant="small" />
            <span>OPERATING LAW // CLICK TO COPY</span>
            <code>{copiedParticipation ? '✓ COPIED' : 'CLICK TO COPY'}</code>
          </div>
          <p className="doctrine-negation">HEAV3NS DOES NOT REQUIRE FIDELITY.</p>
          <h3 className="doctrine-affirmation text-acid">HEAV3NS REQUIRES PARTICIPATION.</h3>
        </div>

        {/* Transmission Active Metadata Strip */}
        <div className="transmission-status-bar">
          <div className="status-cell">
            <span className="cell-label">LINK:</span>
            <strong className="text-acid">TRANSMISSION ACTIVE</strong>
          </div>
          <div className="status-cell">
            <span className="cell-label">ORIGIN:</span>
            <strong>SLC // 40°N 111°W</strong>
          </div>
          <div className="status-cell">
            <span className="cell-label">DESTINATION:</span>
            <strong className="text-cyan">UNKNOWN</strong>
          </div>
          <div className="status-cell">
            <span className="cell-label">DESCENDANTS:</span>
            <strong className="text-pink">UNBOUNDED</strong>
          </div>
        </div>

        {/* Embedded Planetary Telemetry Map */}
        <div className="manifesto-photo-specimen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/planetary_transmission_map.svg"
            alt="Planetary Transmission Map Centered on Salt Lake City"
            className="manifesto-img"
          />
          <div className="manifesto-photo-tag">
            <span>PLANETARY ESCAPE BEAMS // IONOSPHERIC PROPAGATION</span>
            <code>GREAT BASIN HIGH ELEVATION RF EMITTING TO TOKYO, LONDON, BERLIN, SÃO PAULO</code>
          </div>
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="PROPAGATION-ACTIVE" classification="UNBOUNDED" variant="barcode" />
          <span className="section-seal">[THE ARTIFACT ESCAPES]</span>
        </div>
      </div>
    </section>
  );
}
