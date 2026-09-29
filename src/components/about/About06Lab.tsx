'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';

const LAB_EVIDENCE_ITEMS = [
  { label: 'HEAV3NS OPEN SYSTEMS', type: 'AGENT SYSTEMS • LUMI LINEAGE' },
  { label: 'JOYZONING', type: 'CULTURAL ETHOS' },
  { label: 'ACI', type: 'COUPLED METHOD' },
  { label: 'SOFTWARE', type: 'EXECUTABLE SURFACES' },
  { label: 'MEDIA', type: 'IMAGES • WRITING • VIDEO • PUBLISHING' },
  { label: 'OBJECTS', type: 'EARTH INSTANCES' },
  { label: 'HARD TECH', type: 'PHYSICAL PRODUCTION' },
  { label: 'TRADING CARDS', type: 'REAL TCG PROGRAM' },
  { label: 'EXPERIMENTS', type: 'TACTILE RESEARCH' },
  { label: 'FAILED THINGS', type: 'COMMITTED RELICS' },
  { label: 'WORKING THINGS', type: 'LIVE SUBSTRATES' },
  { label: 'THINGS THAT WORK FOR UNKNOWN REASONS', type: 'SPONTANEOUS MUTATIONS' },
];

export function About06Lab() {
  return (
    <section id="lab" className="scene scene--place-lab">
      <div className="lab__body">
        {/* Title */}
        <div className="lab__header">
          <MachineLabel accent dot prefix="PLACE // 06">
            EXPERIMENTAL MEDIA LAB // SALT LAKE CITY
          </MachineLabel>
          <h2 className="lab__title">
            ONE TINY<br />
            COORDINATE.<br />
            <em className="text-acid">ONE ENORMOUS<br />MYTHOLOGY.</em>
          </h2>
          <p className="lab__declaration">
            HEAV3NS IS AN EXPERIMENTAL MEDIA LAB IN SALT LAKE CITY. WE BUILD SOFTWARE, OPEN SYSTEMS,
            MEDIA, PRODUCTS, AND PHYSICAL ARTIFACTS. WE RELEASE THE WORK, STUDY WHAT SURVIVES, AND
            KEEP THE HISTORY THAT MAKES CONTINUATION POSSIBLE.
          </p>
        </div>

        {/* Pinpoint Map Coordinate Module with Archival CAD Drawing */}
        <div className="lab__coordinate-monolith">
          <div className="lab__cad-window">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/workshop_schematic_bench.svg"
              alt="HEAV3NS SLC Workshop Cleanroom Bench Schematic Drawing"
              className="lab__cad-img"
            />
            <div className="lab__cad-tag">
              <span>CAD SPECIMEN // H3-SLC-DWG-0007-REV-D</span>
              <code>ORIGIN: 40°45&apos;24&quot;N 111°53&apos;50&quot;W • 14% RH DRY DESERT</code>
            </div>
          </div>

          <div className="coordinate-dossier">
            <div className="coordinate-origin-card">
              <span className="pinpoint-dot" />
              <span className="pinpoint-label">ORIGIN POINT: 40°45&apos;24&quot;N 111°53&apos;50&quot;W</span>
            </div>

            <div className="dossier-id-block">
              <span className="lab-id">HEAV3NS // LABORATORY INSTANCE</span>
              <strong className="lab-city">SALT LAKE CITY, UTAH</strong>
            </div>

            {/* Evidence Inventory */}
            <div className="lab-inventory">
              <span className="inventory-title">ACCUMULATED LAB INVENTORY:</span>
              <div className="inventory-chips">
                {LAB_EVIDENCE_ITEMS.map((item) => (
                  <div key={item.label} className="inventory-chip">
                    <span className="chip-name">{item.label}</span>
                    <span className="chip-type">[{item.type}]</span>
                  </div>
                ))}
              </div>
            </div>

            <ArchivalBadge serial="H3-SLC-POINT-01" classification="GROUND TRUTH" variant="barcode" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="lab__footer">
        <ArchivalBadge serial="ORIGIN // RECOVERED" classification="NO INSTITUTIONAL COSPLAY" variant="target" />
        <span className="lab__status-note">[OUTPUT EXCEEDS THE SCALE OF ORIGIN]</span>
      </div>
    </section>
  );
}
