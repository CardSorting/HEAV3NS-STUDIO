'use client';

import React from 'react';
import Link from 'next/link';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

export function About10Transmission() {
  return (
    <section id="transmission" className="scene scene--place-transmission">
      <div className="transmission__content">
        <MachineLabel accent dot prefix="PLACE // 10">
          TRANSMISSION // ESCAPE THE FRAME
        </MachineLabel>

        {/* Planetary Radio Emission Telemetry Console Frame */}
        <div className="transmission__map-window">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/planetary_transmission_map.svg"
            alt="Planetary Radio Transmission Geodesic Map Centered on Salt Lake City"
            className="transmission__map-img"
          />
          <div className="transmission__map-tag">
            <span>PLANETARY TRANSMISSION BEACON // GREAT BASIN TO EARTH</span>
            <code>14.074 MHz • BILLIONS MUST COMPUTE • PROPAGATION TO ALL MINDS</code>
          </div>
        </div>

        {/* Final Sequence Cascade */}
        <div className="transmission__sequence">
          <span className="sequence-step">UTAH.</span>
          <span className="sequence-step">SALT LAKE CITY.</span>
          <span className="sequence-step sequence-step--brand">HEAV3NS.</span>
          <span className="sequence-step sequence-step--command">BILLIONS. MUST. COMPUTE.</span>
          <span className="sequence-step sequence-step--accent">ALL BELOW THE HEAV3NS.</span>
        </div>

        <p className="transmission__note">
          OPPORTUNITY IS NOT A CLOSED MONOPOLY GRANTED BY PERMISSION.
          IT IS FORGED BY BUILDERS, DEVELOPERS, AND CREATIVES TAKING RAW COMPUTE INTO THEIR OWN HANDS.
          A SPARK IGNITES IN A WASATCH WORKSHOP. A BUILDER ACCELERATES HALF A WORLD AWAY.
          THE MANDATE PROPAGATES EVERYWHERE: BILLIONS MUST COMPUTE.
        </p>

        {/* Final Place Stamp */}
        <div className="transmission__mark-box">
          <strong className="mark-brand">HEAV<span>3</span>NS</strong>
          <span className="mark-locale">SLC ∕∕ UTAH ∕∕ EARTH ∕∕ FOR BILLIONS WHO COMPUTE</span>
        </div>

        {/* Return to Living World Action */}
        <div className="transmission__action-wrap">
          <Link
            href="/"
            className="transmission-action-btn"
            onClick={() => sound.playClick(1200, 0.03)}
          >
            <span>ENTER THE CREATIVE WORLD</span>
            <span className="btn-arrow">───────→</span>
          </Link>
          <span className="action-subtext">[RETURN TO CONTINUOUS 10-COMPOSITION SURFACE]</span>
        </div>
      </div>

      {/* Footer */}
      <div className="transmission__footer">
        <ArchivalBadge serial="H3-TRANSMISSION-WORLD" classification="PROPAGATION VECTOR" variant="barcode" />
        <div className="transmission__copyright">
          <span>SLC // UTAH // 40°N 111°W</span>
          <span className="dot-sep">·</span>
          <span>EST. AGAIN / 2026</span>
          <span className="dot-sep">·</span>
          <span>NOT BOUND HERE</span>
        </div>
        <ArchivalBadge serial="EARTH-INSTANCE" classification="TRANSMITTING" variant="target" />
      </div>
    </section>
  );
}
