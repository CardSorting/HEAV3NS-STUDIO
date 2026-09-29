'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

const GRID_SECTORS = [
  { coord: '000 S / 000 W', name: 'BASE MERIDIAN', desc: 'The mathematical origin point from which all addresses radiate across the desert floor.' },
  { coord: '400 S / 300 W', name: 'WAREHOUSE CORRIDOR', desc: 'Brick industrial bays, rail spurs, machine shops, and anonymous fabrication labs.' },
  { coord: '800 S / 400 W', name: 'POWER SUBSTATION 04', desc: 'High-voltage transformer banks buzzing in sub-zero winter inversions.' },
  { coord: '2100 S / STATE', name: 'NEON COMMERCIAL STRIP', desc: 'Signs weathered by intense UV light and mountain runoff, cutting through Cartesian blocks.' },
];

export function About03Grid() {
  const [activeSector, setActiveSector] = useState(1);
  const [viewMode, setViewMode] = useState<'surveyor' | 'blueprint'>('surveyor');

  const handleSectorClick = (idx: number) => {
    sound.playClick(980 + idx * 90, 0.02);
    setActiveSector(idx);
  };

  return (
    <section id="grid" className="scene scene--place-grid">
      <div className="grid__body">
        {/* Title */}
        <div className="grid__header">
          <MachineLabel accent dot prefix="PLACE // 03">
            THE GRID // SALT LAKE CITY
          </MachineLabel>
          <h2 className="grid__title">
            A GRID INSIDE<br />
            SOMETHING<br />
            <em>MUCH LARGER.</em>
          </h2>
          <div className="grid__tensions-list">
            <span className="tension-tag">ORDER × WILDERNESS</span>
            <span className="tension-tag">SYSTEM × LANDSCAPE</span>
            <span className="tension-tag">BUILT × GEOLOGICAL</span>
            <span className="tension-tag">CONTROL × SCALE</span>
          </div>
        </div>

        {/* Cartesian Street Plan Visualizer */}
        <div className="grid__map-apparatus">
          <div className="map-frame">
            {/* Mode Switcher Tabs */}
            <div className="grid__view-toggle" role="tablist">
              <button
                role="tab"
                aria-selected={viewMode === 'surveyor'}
                className={`view-toggle-btn ${viewMode === 'surveyor' ? 'view-toggle-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1020, 0.02);
                  setViewMode('surveyor');
                }}
              >
                SURVEYOR PERSPECTIVE [3D]
              </button>
              <button
                role="tab"
                aria-selected={viewMode === 'blueprint'}
                className={`view-toggle-btn ${viewMode === 'blueprint' ? 'view-toggle-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1150, 0.02);
                  setViewMode('blueprint');
                }}
              >
                CARTESIAN PLAT BLUEPRINT [2D]
              </button>
            </div>

            {/* Conditional View Rendering */}
            {viewMode === 'surveyor' ? (
              <div className="map-surveyor-container">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/slc_cartesian_survey.svg"
                  alt="Salt Lake City Cartesian Grid Surveyor Perspective — Looking East to Mount Olympus"
                  className="map-surveyor-img"
                />
                <div className="map-blueprint-tag">
                  <span>STATION: 400 SOUTH LOOKING 089° EAST</span>
                  <code>132-FOOT BROADWAY • PRECAMBRIAN WASATCH WALL 6,840m</code>
                </div>
              </div>
            ) : (
              <div className="map-blueprint-container">
                <svg className="map-blueprint-svg" viewBox="0 0 540 220" aria-hidden="true">
                  <defs>
                    <pattern id="gridPattern" width="30" height="30" patternUnits="userSpaceOnUse">
                      <path d="M 30 0 L 0 0 0 30" fill="none" stroke="rgba(244, 243, 236, 0.08)" strokeWidth="0.75" />
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#gridPattern)" />

                  {/* Major Cartesian Avenues */}
                  <line x1="0" y1="40" x2="540" y2="40" stroke="rgba(244, 243, 236, 0.2)" strokeWidth="1.5" />
                  <line x1="0" y1="100" x2="540" y2="100" stroke="rgba(244, 243, 236, 0.2)" strokeWidth="1.5" />
                  <line x1="0" y1="160" x2="540" y2="160" stroke="rgba(244, 243, 236, 0.2)" strokeWidth="1.5" />

                  <line x1="90" y1="0" x2="90" y2="220" stroke="rgba(244, 243, 236, 0.2)" strokeWidth="1.5" />
                  <line x1="210" y1="0" x2="210" y2="220" stroke="rgba(244, 243, 236, 0.2)" strokeWidth="1.5" />
                  <line x1="330" y1="0" x2="330" y2="220" stroke="rgba(244, 243, 236, 0.2)" strokeWidth="1.5" />
                  <line x1="450" y1="0" x2="450" y2="220" stroke="rgba(244, 243, 236, 0.2)" strokeWidth="1.5" />

                  {/* Diagonal Rail Spur & Wasatch Mountain Contour */}
                  <path d="M 0 190 L 180 130 L 320 110 L 540 60" fill="none" stroke="var(--acid)" strokeWidth="1.5" strokeDasharray="6 4" />
                  <path d="M 420 0 Q 460 70 510 140 T 540 220" fill="none" stroke="var(--pink)" strokeWidth="1" strokeDasharray="3 3" />

                  {/* Street Annotations */}
                  <text x="10" y="34" fill="var(--ash)" fontSize="8" fontFamily="var(--mono)">NORTH TEMPLE</text>
                  <text x="10" y="94" fill="var(--ash)" fontSize="8" fontFamily="var(--mono)">100 SOUTH (SOUTH TEMPLE)</text>
                  <text x="10" y="154" fill="var(--acid)" fontSize="8" fontFamily="var(--mono)">400 SOUTH (WAREHOUSE DISTRICT)</text>

                  <text x="94" y="14" fill="var(--ash)" fontSize="8" fontFamily="var(--mono)">300 W</text>
                  <text x="214" y="14" fill="var(--ash)" fontSize="8" fontFamily="var(--mono)">MAIN ST</text>
                  <text x="334" y="14" fill="var(--ash)" fontSize="8" fontFamily="var(--mono)">STATE ST</text>
                  <text x="454" y="14" fill="var(--pink)" fontSize="8" fontFamily="var(--mono)">WASATCH FOOTHILLS →</text>

                  {/* Active Marker Target */}
                  <circle cx="90" cy="160" r="14" fill="none" stroke="var(--acid)" strokeWidth="1.5" />
                  <circle cx="90" cy="160" r="4" fill="var(--acid)" />
                </svg>
                <div className="map-blueprint-tag">
                  <span>SALT LAKE CITY CARTESIAN LAYOUT</span>
                  <code>10-ACRE BLOCKS • 132-FOOT BROADWAY LANES</code>
                </div>
              </div>
            )}

            {/* Grid Blocks */}
            <div className="cartesian-blocks">
              {GRID_SECTORS.map((sec, idx) => (
                <button
                  key={sec.name}
                  className={`grid-block ${activeSector === idx ? 'grid-block--active' : ''}`}
                  onClick={() => handleSectorClick(idx)}
                >
                  <span className="block-coord">{sec.coord}</span>
                  <strong className="block-name">{sec.name}</strong>
                </button>
              ))}
            </div>

            {/* Detailed Sector Readout */}
            <div className="sector-dossier">
              <div className="sector-dossier__header">
                <span className="sector-num">[SECTOR 0{activeSector + 1}]</span>
                <span className="sector-coord">{GRID_SECTORS[activeSector].coord}</span>
              </div>
              <strong className="sector-title">{GRID_SECTORS[activeSector].name}</strong>
              <p className="sector-desc">{GRID_SECTORS[activeSector].desc}</p>
              <ArchivalBadge serial="SLC-CARTESIAN-GRID" classification="URBAN APPARATUS" variant="barcode" />
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="grid__footer">
        <ArchivalBadge serial="H3-SLC-GRID" classification="MAPPED SUBSTRATE" variant="target" />
        <span className="grid__footnote">
          [THE STREETS ARE WIDE ENOUGH TO TURN A TEAM OF OXEN AROUND WITHOUT BACKING UP]
        </span>
      </div>
    </section>
  );
}
