'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

const TERRAIN_MATERIALS = [
  { name: 'SALT', rhyme: 'CORRUPTED PIXELS', desc: 'Blinded white hexagonal evaporation crystals resembling 8-bit dither fields.' },
  { name: 'STONE', rhyme: 'MONOLITHIC SUBSTRATE', desc: 'Navajo sandstone and ancient granite compressed across 300 million years.' },
  { name: 'SNOW', rhyme: 'DIFFUSE PHOTON BLOOM', desc: 'Avalanche chutes reflecting sub-zero light against obsidian basalt.' },
  { name: 'DUST', rhyme: 'ANALOG NOISE', desc: 'Airborne silica settling into mechanical switches and optical lenses.' },
  { name: 'SUN', rhyme: 'UV BLEACHING', desc: 'Blown-out midday solar exposure degrading dye into bleached chalk.' },
  { name: 'CONCRETE', rhyme: 'BRUTAL INFRASTRUCTURE', desc: 'Aqueducts, highway bypasses, and spillways cutting through the canyon mouth.' },
  { name: 'GLASS', rhyme: 'OPTICAL PRISMS', desc: 'Data center curtain walls reflecting Wasatch ridgelines into infinity.' },
  { name: 'SILICON', rhyme: 'SEMICONDUCTOR DRIFT', desc: 'Purified quartz extracted from high-desert deposits powering logic gates.' },
  { name: 'STEEL', rhyme: 'RIGID TIE BARS', desc: 'High-voltage transmission towers striding over desolate desert flats.' },
];

export function About02Terrain() {
  const [activeMaterial, setActiveMaterial] = useState(0);

  const handleSelect = (idx: number) => {
    sound.playClick(1100 + idx * 80, 0.02);
    setActiveMaterial(idx);
  };

  const mat = TERRAIN_MATERIALS[activeMaterial];

  return (
    <section id="terrain" className="scene scene--place-terrain">
      <div className="terrain__body">
        {/* Header */}
        <div className="terrain__header">
          <MachineLabel accent dot prefix="PLACE // 02">
            THE TERRAIN // EXTREME MATERIALS
          </MachineLabel>
          <h2 className="terrain__title">
            THE ENVIRONMENT<br />
            ALREADY LOOKS<br />
            <em className="text-acid">IMPOSSIBLE.</em>
          </h2>
          <p className="terrain__thesis">
            HEAV3NS DID NOT INTRODUCE SURREALISM INTO UTAH. IT FOUND SURREALISM ALREADY HERE.
            ANCIENT GEOLOGY RHYMING SILENTLY WITH COMPUTATIONAL ARCHITECTURE.
          </p>
        </div>

        {/* Material Matrix & Computational Rhyme Engine */}
        <div className="terrain__deck">
          {/* Material Buttons */}
          <div className="material-selector" role="tablist">
            {TERRAIN_MATERIALS.map((item, idx) => (
              <button
                key={item.name}
                role="tab"
                aria-selected={activeMaterial === idx}
                className={`mat-btn ${activeMaterial === idx ? 'mat-btn--active' : ''}`}
                onClick={() => handleSelect(idx)}
              >
                <span className="mat-idx">0{idx + 1}</span>
                <strong className="mat-name">{item.name}</strong>
                <small className="mat-rhyme">≈ {item.rhyme}</small>
              </button>
            ))}
          </div>

          {/* Selected Material Monolith with Radar Imagery */}
          <div className="material-monolith">
            <div className="monolith-top">
              <span className="monolith-code">ELEMENT_0{activeMaterial + 1} // {mat.name}</span>
              <span className="monolith-parallel">COMPUTATIONAL ANALOG: <b>{mat.rhyme}</b></span>
            </div>

            <div className="monolith-display">
              {/* Radar Scan Imagery Frame */}
              <div className="terrain__radar-frame">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/utah_radar_elevation.svg"
                  alt="Utah Synthetic Aperture Radar Geodetic Elevation Survey"
                  className="terrain__radar-img"
                />
                <div className="terrain__radar-overlay-tag">
                  <span className="radar-tag-mode">SAR INTERFEROMETRY // C-BAND 5.4 GHz</span>
                  <span className="radar-tag-loc">BONNEVILLE PLAYA ⇄ WASATCH FAULT SCARP</span>
                </div>
              </div>

              <p className="monolith-desc">{mat.desc}</p>
            </div>

            <div className="monolith-bottom">
              <ArchivalBadge serial={`MAT-${mat.name}`} classification="GEOLOGICAL SPECIMEN" variant="barcode" />
              <span className="monolith-rule">[CANYONS AS TRACES • MOUNTAINS AS WAVEFORMS]</span>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="terrain__footer">
        <ArchivalBadge serial="H3-GEO-SPECIMEN-09" classification="NON-TOURISM ARCHIVE" variant="target" />
        <span className="terrain__counter">ELEMENTS CATALOGED: 09 / 09</span>
      </div>
    </section>
  );
}
