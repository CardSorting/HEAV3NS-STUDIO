'use client';

import React from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

interface About01UtahProps {
  onProceed: () => void;
}

export function About01Utah({ onProceed }: About01UtahProps) {
  const [activeCam, setActiveCam] = React.useState<0 | 1 | 2>(0);

  const SURVEY_CAMERAS = [
    {
      id: 'cam-01',
      title: 'CAM 01 // COMPUTE MONOLITH',
      subtitle: 'BONNEVILLE SILICON PLATFORM • CLUSTER TRANSECT',
      src: '/images/utah_compute_monolith.jpg',
      alt: 'Utah High Desert Compute Monolith rising from crystalline salt flats under cosmic Milky Way',
      coords: '40°45\'00"N 111°53\'00"W • BILLIONS. MUST. COMPUTE.',
    },
    {
      id: 'cam-02',
      title: 'CAM 02 // C-BAND RADAR',
      subtitle: 'SYNTHETIC APERTURE RADAR ELEVATION TRANSECT',
      src: '/images/utah_radar_elevation.svg',
      alt: 'Utah Synthetic Aperture Radar Geodetic Survey',
      coords: 'WASATCH ESCARPMENT TO BONNEVILLE PLAYA • ΔH: 2,152m',
    },
    {
      id: 'cam-03',
      title: 'CAM 03 // GEODETIC CRUST',
      subtitle: 'SALT FLAT SPECIMEN • HIGH-ALTITUDE ALBEDO',
      src: '/images/utah_salt_marker.jpg',
      alt: 'Utah High Desert Salt Flats with Synthetic Telemetry Marker',
      coords: 'WASATCH RAIN SHADOW • NATURAL COOLING & ZERO HUMIDITY',
    },
  ];

  const currentCam = SURVEY_CAMERAS[activeCam];

  return (
    <section id="utah-01" className="scene scene--place-utah">
      {/* Top Survey Row: Geodetic Metadata & Landscape Feed */}
      <div className="utah__top-row">
        <div className="utah__coordinates-card">
          <MachineLabel accent dot prefix="PLACE // 01">
            WHY UTAH // THE SILICON CRUCIBLE
          </MachineLabel>
          <div className="coords-readouts">
            <span className="coord-line">40°45&apos;00&quot;N ∕ 111°53&apos;00&quot;W</span>
            <span className="coord-line">MOUNTAIN WEST // HIGH DESERT</span>
            <span className="coord-line coord-line--muted">ELEVATION: 1,288 METERS</span>
            <span className="coord-line coord-line--muted">EARTH INSTANCE // UTAH // USA</span>
          </div>
          <div className="utah__manifesto-snippet">
            <p>
              Silicon Valley traded its ambition for ad auctions and walled gardens.
              Utah is carved from prehistoric salt flats, granite fault lines, and sub-zero mountain winds.
              The ultimate thermodynamic crucible for high-density compute—and an open celestial horizon where no institution dictates what you are allowed to build.
            </p>
          </div>
        </div>

        {/* Landscape Frame with Multi-Camera Feeds */}
        <div className="utah__landscape-window">
          {/* Camera Selector Tabs */}
          <div className="utah__cam-tabs" role="tablist">
            {SURVEY_CAMERAS.map((cam, idx) => (
              <button
                key={cam.id}
                role="tab"
                aria-selected={activeCam === idx}
                className={`cam-tab-btn ${activeCam === idx ? 'cam-tab-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000 + idx * 100, 0.02);
                  setActiveCam(idx as 0 | 1 | 2);
                }}
              >
                {cam.title}
              </button>
            ))}
          </div>

          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={currentCam.src}
            alt={currentCam.alt}
            className="utah__landscape-img"
          />
          <div className="utah__landscape-tag">
            <span>{currentCam.subtitle}</span>
            <code>{currentCam.coords}</code>
          </div>
        </div>
      </div>

      {/* Massive Typographic Void */}
      <div className="utah__hero" aria-label="UTAH">
        <span className="utah__letter">U</span>
        <span className="utah__letter">T</span>
        <span className="utah__letter utah__letter--accent">A</span>
        <span className="utah__letter">H</span>
      </div>

      {/* Elemental Taxonomy */}
      <div className="utah__elements-bar">
        <span className="element-word">SKY</span>
        <span className="element-sep">·</span>
        <span className="element-word">SALT</span>
        <span className="element-sep">·</span>
        <span className="element-word">GRANITE</span>
        <span className="element-sep">·</span>
        <span className="element-word">SNOW</span>
        <span className="element-sep">·</span>
        <span className="element-word">SILICON</span>
        <span className="element-sep">·</span>
        <span className="element-word">COMPUTE</span>
        <span className="element-sep">·</span>
        <span className="element-word">HEAV3NS</span>
      </div>

      {/* Footer declaration */}
      <div className="utah__footer">
        <div className="utah__thesis">
          <span>ALL MINDS BELOW THE HEAV3NS</span>
          <p>ANCIENT DESERT BESIDE LIMITLESS COMPUTE. OPPORTUNITY BELONGS TO THOSE WHO BUILD IT WHERE THEY STAND.</p>
        </div>

        <button
          className="gate-trigger-action"
          onClick={() => {
            sound.playClick(900, 0.02);
            onProceed();
          }}
          aria-label="Descend to Terrain composition"
        >
          <span>ENTER THE TERRAIN</span>
          <span className="arrow-dash">───────→</span>
        </button>
      </div>

    </section>
  );
}
