'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';

const SURREAL_TERRAIN_POINTS = [
  'ANCIENT STONE BESIDE NEW SUBDIVISIONS.',
  'SALT FLATS THAT LOOK LIKE ANOTHER PLANET.',
  'SNOW ABOVE DESERT.',
  'PERFECT GRIDS COLLIDING WITH MOUNTAINS.',
  'INDUSTRIAL BUILDINGS BENEATH GEOLOGICAL MONUMENTS.',
  'ENORMOUS EMPTY LANDSCAPES SURROUNDING TINY HUMAN INTERVENTIONS.',
];

export function ManifestoChapter09Utah() {
  return (
    <section id="chapter-09-utah" className="manifesto-section manifesto-section--utah">
      <div className="section-container">
        {/* Machine Header */}
        <div className="section-head">
          <MachineLabel accent dot prefix="CHAPTER // 09">
            GEOLOGICAL SUBSTRATE // UNREASONABLE ENVIRONMENT
          </MachineLabel>
          <span className="section-number">09</span>
        </div>

        <h2 className="manifesto-heading manifesto-heading--monumental">
          U T A <em className="text-acid">H.</em>
        </h2>

        <div className="utah-prose-intro">
          <p className="prose-accent">THIS IS THE PLACE.</p>
          <strong className="prose-lead">AND WE ACCEPT THE RESPONSIBILITY OF MAKING IT SO.</strong>
        </div>

        <div className="manifesto-doctrine-prose">
          <h3>WHY UTAH. WHY SALT LAKE.</h3>
          <p>Because a movement needs an address where its promises can be tested. We choose Salt Lake City as the place to convene, build, release, and return with what we learn. Utah is where we intend to turn a doctrine into a sustained practice.</p>
          <p>The mountains, desert, salt, and city give the work its scale and its tension: immense possibility beside stubborn material limits. A drawing must become a thing. A system must meet a person. The physical world keeps the promise honest.</p>
          <p>We will not treat our location as a waiting room for recognition elsewhere. We intend to make work worth encountering here, create reasons to gather here, and give what begins here the means to travel.</p>
        </div>
        {/* Surreal Landscape Observations */}
        <div className="surreal-observations-list">
          {SURREAL_TERRAIN_POINTS.map((pt) => (
            <div key={pt} className="observation-row">
              <span className="obs-indicator">■</span>
              <span className="obs-text">{pt}</span>
            </div>
          ))}
        </div>

        {/* The Discovery Realization */}
        <div className="noticed-monument">
          <p className="noticed-premise">THE FOUNDER’S MANDATE: ESTABLISH UTAH AND SALT LAKE AS THE BIRTHPLACE OF THE GENERATIVE AGE.</p>
          <h3 className="noticed-punch text-acid">MAKE IT TRUE.</h3>
        </div>

        <div className="manifesto-doctrine-prose">
          <p>That is a founding commitment. Its proof must accumulate in working systems, independent creators, shared knowledge, physical artifacts, and people able to carry more responsibility than before. We claim the obligation to make this place matter to the age being built.</p>
          <p>Begin here. Bring someone into the work. Leave behind something they can use. Let Salt Lake become a point of origin that other people can trace through what they make next.</p>
        </div>
        {/* The Spark Sequence */}
        <div className="landscape-ignition-card">
          <span className="ignition-lead">AND SOMEWHERE INSIDE THAT LANDSCAPE:</span>
          <div className="ignition-cascade">
            <span className="cascade-item">A MACHINE TURNS ON.</span>
            <span className="cascade-item">A HUMAN GIVES IT A WORLD.</span>
            <span className="cascade-item">ANOTHER INTELLIGENCE ENTERS.</span>
            <span className="cascade-item cascade-item--bold text-acid">
              SOMETHING APPEARS THAT DID NOT EXIST YESTERDAY.
            </span>
            <span className="cascade-item cascade-item--bold text-pink">
              THEN SOMEBODY CHANGES IT.
            </span>
          </div>
        </div>

        {/* Embedded Surveyor Perspective Image */}
        <div className="manifesto-photo-specimen">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/slc_cartesian_survey.svg"
            alt="Salt Lake City Cartesian Grid Colliding with Wasatch Mountains"
            className="manifesto-img"
          />
          <div className="manifesto-photo-tag">
            <span>SURVEYOR VIEW // 400 SOUTH LOOKING 089° EAST</span>
            <code>CARTESIAN SYSTEM COLLIDING DIRECTLY INTO PRECAMBRIAN WASATCH SCARP</code>
          </div>
        </div>

        <div className="section-foot">
          <ArchivalBadge serial="UTAH-SURREAL-TRUE" classification="SUBSTRATE GROUND TRUTH" variant="target" />
          <span className="section-seal">[GEOLOGY × SILICON]</span>
        </div>
      </div>
    </section>
  );
}
