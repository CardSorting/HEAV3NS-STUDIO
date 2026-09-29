'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';

export function About09UtahAgain() {
  return (
    <section id="utah-09" className="scene scene--place-utah-again">
      {/* Huge Typographic Anchor */}
      <div className="utah-again__hero" aria-hidden="true">
        <span className="hero-char">H</span>
        <span className="hero-char">E</span>
        <span className="hero-char hero-char--pink">A</span>
        <span className="hero-char">V</span>
        <span className="hero-char">3</span>
        <span className="hero-char">N</span>
        <span className="hero-char">S</span>
      </div>

      <div className="utah-again__body">
        {/* Narrative Monolith */}
        <div className="utah-again__content">
          <MachineLabel accent dot prefix="PLACE // 09">
            THE UNIVERSAL CANOPY // EQUAL HORIZON
          </MachineLabel>
          <h2 className="utah-again__statement">
            ALL BELOW<br />
            THE <em className="text-acid">HEAV3NS.</em>
          </h2>
          <p className="utah-again__cycle-proof">
            THE SAME COSMIC SKY THAT ARCHES OVER THE WASATCH ARCHES OVER EVERY DEVELOPER, CREATIVE,
            AND BUILDER ON THIS EARTH.
            WE ARE ALL BELOW THE HEAV3NS. OPPORTUNITY IS NOT A BLESSING HANDED DOWN BY CLOSED INSTITUTIONS;
            YOU ARE GRANTED WITH THE EXACT SAME HORIZON IF YOU HAVE THE AUDACITY TO CREATE IT AROUND YOU.
          </p>

          {/* Repetition Cycle Readout */}
          <div className="utah-again__cycle-chain">
            <span className="chain-node">01 RAW WILL</span>
            <span className="chain-sep">──→</span>
            <span className="chain-node">02 LOCAL WORKSHOP</span>
            <span className="chain-sep">──→</span>
            <span className="chain-node">03 SOVEREIGN COMPUTE</span>
            <span className="chain-sep">──→</span>
            <span className="chain-node chain-node--active">04 BILLIONS TRANSMITTING</span>
          </div>
        </div>

        {/* Transformed Landscape Panoramic Window */}
        <div className="utah-again__panoramic-window">
          <div className="panoramic-viewport">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/below_the_heavens.jpg"
              alt="Inspiring developer sitting on a Wasatch mountain overlook with glowing terminal under the cosmic Milky Way"
              className="panoramic-photo-img"
            />

            <div className="panoramic-caption">
              <span>CELESTIAL OVERLOOK // SLC GRID BENEATH INFINITE HEAVENS</span>
              <code>40°45&apos;N 111°53&apos;W • EQUAL OPPORTUNITY FORGED THROUGH DIRECT CREATION</code>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="utah-again__footer">
        <ArchivalBadge serial="HEAV3NS-CANOPY-2026" classification="UNIVERSAL HORIZON" variant="barcode" />
        <span className="utah-again__status">[WE ARE ALL BELOW THE HEAV3NS • BUILD IT WHERE YOU STAND]</span>
      </div>
    </section>
  );
}
