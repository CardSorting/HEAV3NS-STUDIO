'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { Sticker } from '../primitives/Sticker';
import { ArchivalBadge } from '../primitives/ArchivalBadge';

export function About05Joyzoning() {
  return (
    <section id="joyzoning-place" className="scene scene--place-joyzoning">
      <div className="place-joy__main-wrap">
        <div className="place-joy__header">
          <MachineLabel accent dot prefix="PLACE // 05">
            JOYZONING // SPATIAL RUPTURE
          </MachineLabel>
          <h2 className="place-joy__title">
            THE WORLD ARRIVED<br />
            UNFINISHED.<br />
            <em className="text-acid">GOOD.</em>
          </h2>

          <div className="place-joy__imperatives">
            <span>TOUCH IT.</span>
            <span>CHANGE IT.</span>
            <span>MAKE IT STRANGER.</span>
            <span>MAKE IT YOURS.</span>
          </div>

          <p className="place-joy__subtext">
            UTAH SUPPLIED THE PHYSICAL WORLD. SLC SUPPLIED THE IMMEDIATE ENVIRONMENT.
            JOYZONING IS THE IMPULSE TO MODIFY IT — REMAKING THE ENVIRONMENT ON HUMAN TERMS.
          </p>

          <div className="place-joy__sticker-highlight">
            <Sticker tone="acid" rotation={-2}>
              VANDALIZE THE GRID
            </Sticker>
          </div>
        </div>

        {/* Real Field Specimen Plate */}
        <div className="place-joy__specimen-plate">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/joyzone_street_artifact.svg"
            alt="Joyzone Physical Field Artifact — Modified Substation Infrastructure"
            className="place-joy__specimen-img"
          />
          <div className="place-joy__specimen-caption">
            <span>FIELD SPECIMEN // SLC POWER SUBSTATION 04</span>
            <code>800 S / 400 W • HIGH-UV DESERT ADHESIVE RESISTANCE</code>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="place-joy__footer">
        <ArchivalBadge serial="H3-GRID-JOYZONE" classification="CULTURAL ETHOS" variant="barcode" />
        <span className="place-joy__counter">
          ETHOS: INTENTIONAL MODIFICATION // SALT LAKE CITY
        </span>
      </div>
    </section>
  );
}
