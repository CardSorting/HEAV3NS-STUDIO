'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

const WORKBENCH_EVIDENCE = [
  {
    code: 'MANDATE-01',
    category: 'SOVEREIGN HARDWARE',
    title: 'THE WASATCH NEURAL CRUCIBLE',
    tooling: 'LIQUID-COOLED SILICON × CNC CHASSIS',
    detail: 'An unchained workstation engineered facing the Wasatch mountain front. Zero corporate telemetry, zero remote lockouts. Built to prove that raw sovereign compute belongs to the individual developer.',
  },
  {
    code: 'EVID-02',
    category: 'PHYSICAL PROTOTYPE',
    title: 'THE VACUUM-FORMED KEYBOARD CASING',
    tooling: 'CNC MILL × THERMAL PRESS',
    detail: 'Machined from a single block of scrap aluminum found in a scrap yard on 300 West. An unreasonable artifact nobody requested.',
  },
  {
    code: 'EVID-03',
    category: 'EXECUTABLE SOFTWARE',
    title: 'THE 4-VOICE RECOVERED SYNTHESIZER',
    tooling: 'RAW WEB AUDIO API × JAVASCRIPT LOGIC',
    detail: 'Zero external audio dependencies. Synthesizes nostalgia and mythological signal directly from mathematical frequencies.',
  },
  {
    code: 'EVID-04',
    category: 'LASER FABRICATION',
    title: 'ACRYLIC RETICLE MEASUREMENT PLATE',
    tooling: '80W CO2 LASER × FROSTED LUCITE',
    detail: 'Coordinates of the Wasatch fault line etched into 6mm optical acrylic at 1000 DPI.',
  },
];

const PHOTO_SPECIMENS = [
  {
    src: '/images/billions_must_compute.jpg',
    tag: 'THE HERO WORKSHOP // WASATCH MOUNTAIN CRUCIBLE',
    code: 'SLC WORKSHOP • BILLIONS MUST COMPUTE • MANDATE 01',
  },
  {
    src: '/images/heav3ns_object_physical.jpg',
    tag: 'WORKBENCH RECOVERY // BATCH SPECIMEN 0007',
    code: 'SLC 300 WEST • VACUUM FOIL & ACRYLIC STYLUS',
  },
  {
    src: '/images/workshop_schematic_bench.svg',
    tag: 'MACHINE SHOP DRAWING // H3-SLC-DWG-0007',
    code: '3-AXIS MILL × NITROGEN DRY BOX • ±0.005mm',
  },
];

export function About04MakeSomething() {
  const [activeItem, setActiveItem] = useState(0);
  const [activePhoto, setActivePhoto] = useState(0);

  const handleSelect = (idx: number) => {
    sound.playClick(1050 + idx * 75, 0.02);
    setActiveItem(idx);
  };

  const item = WORKBENCH_EVIDENCE[activeItem];
  const currentPhoto = PHOTO_SPECIMENS[activePhoto];

  return (
    <section id="make-something" className="scene scene--place-make">
      <div className="make__body">
        {/* Declarative Monument */}
        <div className="make__header">
          <MachineLabel accent dot prefix="PLACE // 04">
            SALT LAKE CITY // THE HERO TECH CRUCIBLE
          </MachineLabel>
          <h2 className="make__title">
            BILLIONS.<br />
            MUST.<br />
            COMPUTE.
          </h2>
          <span className="make__permission">NO PERMISSION REQUIRED. NO PERMIT ASKED.</span>
          <p className="make__subtext">
            UTAH EMERGES AS THE UPCOMING TECH CRUCIBLE THAT REJECTS THE MONOPOLY SCRIPT.
            A SANCTUARY WHERE CREATIVES AND DEVELOPERS DISAPPEAR INTO HIGH-DESERT WORKSHOPS
            AND EMERGE WITH RADICAL UNRESTRICTED INTELLIGENCE.
            COMPUTE IS NOT A PRIVILEGE FOR CORPORATE GATEKEEPERS. BILLIONS MUST COMPUTE.
          </p>
        </div>

        {/* Workbench Specimen Showcase */}
        <div className="make__workbench">
          <div className="workbench-shelf">
            {WORKBENCH_EVIDENCE.map((ev, idx) => (
              <button
                key={ev.code}
                className={`workbench-item ${activeItem === idx ? 'workbench-item--active' : ''}`}
                onClick={() => handleSelect(idx)}
              >
                <div className="item-meta">
                  <span className="item-code">{ev.code}</span>
                  <span className="item-cat">{ev.category}</span>
                </div>
                <strong className="item-title">{ev.title}</strong>
                <small className="item-tooling">{ev.tooling}</small>
              </button>
            ))}
          </div>

          {/* Selected Evidence Detail Box */}
          <div className="workbench-dossier">
            <div className="dossier-top-strip">
              <span className="strip-code">{item.code} // RECOVERED SPECIMEN</span>
              <span className="strip-status">STATUS: UNREASONABLE</span>
            </div>

            <h3 className="dossier-heading">{item.title}</h3>
            <div className="dossier-spec-row">
              <span>MANUFACTURING APPARATUS:</span>
              <b>{item.tooling}</b>
            </div>
            <div className="dossier-spec-row">
              <span>CLASSIFICATION:</span>
              <b>{item.category}</b>
            </div>

            <div className="dossier-field-note">
              <span className="note-label">WORKBENCH FIELD NOTE:</span>
              <p>{item.detail}</p>
            </div>

            {/* Multi-Specimen Recovery Apparatus */}
            <div className="dossier-photo-frame">
              <div className="photo-specimen-tabs" role="tablist">
                <button
                  role="tab"
                  aria-selected={activePhoto === 0}
                  className={`photo-tab-btn ${activePhoto === 0 ? 'photo-tab-btn--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1040, 0.02);
                    setActivePhoto(0);
                  }}
                >
                  HERO: BILLIONS COMPUTE
                </button>
                <button
                  role="tab"
                  aria-selected={activePhoto === 1}
                  className={`photo-tab-btn ${activePhoto === 1 ? 'photo-tab-btn--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1120, 0.02);
                    setActivePhoto(1);
                  }}
                >
                  OBJECT: SPECIMEN 0007
                </button>
                <button
                  role="tab"
                  aria-selected={activePhoto === 2}
                  className={`photo-tab-btn ${activePhoto === 2 ? 'photo-tab-btn--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1200, 0.02);
                    setActivePhoto(2);
                  }}
                >
                  CAD: BENCH SCHEMATIC
                </button>
              </div>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={currentPhoto.src}
                alt="Physical Workbench Artifact Prototype Recovery"
                className="dossier-photo-img"
              />
              <div className="dossier-photo-tag">
                <span>{currentPhoto.tag}</span>
                <code>{currentPhoto.code}</code>
              </div>
            </div>

            <div className="dossier-actions">
              <ArchivalBadge serial={item.code} classification="UNAUTHORIZED OBJECT" variant="barcode" />
              <ArchivalBadge serial="SLC-WORKSHOP" classification="HAND-FABRICATED" variant="stamp" />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="make__footer">
        <ArchivalBadge serial="H3-MANDATE-01" classification="BILLIONS MUST COMPUTE" variant="target" />
        <span className="make__motto">[WE ARE ALL BELOW THE HEAV3NS // CREATE OPPORTUNITY AROUND YOU]</span>
      </div>
    </section>
  );
}
