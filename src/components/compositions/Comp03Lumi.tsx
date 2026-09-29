'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { Reticle } from '../primitives/Reticle';
import { Sigil } from '../primitives/Sigil';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';
import { INITIAL_LUMI_SETTINGS, type LumiSettings } from '../../core/experience-state';

export function Comp03Lumi() {
  const [settings, setSettings] = useState<LumiSettings>(INITIAL_LUMI_SETTINGS);

  const handleSliderChange = (key: keyof Omit<LumiSettings, 'mode'>, value: number) => {
    sound.playClick(800 + value * 8, 0.015);
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  const handleModeToggle = (mode: LumiSettings['mode']) => {
    sound.playChirp(920, 0.06);
    setSettings((prev) => ({ ...prev, mode }));
  };

  return (
    <section id="lumi" className="scene scene--lumi">
      {/* Title deck */}
      <div className="lumi__header">
        <MachineLabel accent dot prefix="03/10">
          HEAV3NS OPEN SYSTEMS // LUMI LINEAGE
        </MachineLabel>
        <h2 className="lumi__title">
          YOU PILOT.<br />
          <span className="text-acid">IT MOVES.</span>
        </h2>
        <p className="lumi__lineage-note">
          NOT A BOT. AN INSTRUMENT. A CREATIVE APPARATUS THROUGH WHICH HUMAN INTENTION BECOMES
          EXECUTABLE PHYSICAL AND COMPUTATIONAL REALITY.
        </p>
      </div>

      {/* The Machine & Control Console */}
      <div className="lumi__console">
        {/* Intention vector pipeline */}
        <div className="lumi__pipeline">
          <div className="pipeline-node pipeline-node--active">
            <span className="node-step">01</span>
            <span className="node-name">INTENT</span>
            <span className="node-sub">HUMAN WILL</span>
          </div>
          <div className="pipeline-arrow">───────→</div>
          <div className="pipeline-node pipeline-node--active">
            <span className="node-step">02</span>
            <span className="node-name">INSTRUMENT</span>
          <span className="node-sub">AGENT SYSTEM</span>
          </div>
          <div className="pipeline-arrow">───────→</div>
          <div className="pipeline-node pipeline-node--active">
            <span className="node-step">03</span>
            <span className="node-name">ARTIFACT</span>
            <span className="node-sub">MATTER / CODE</span>
          </div>
        </div>

        {/* Tactile Hardware Deck */}
        <div className="lumi__hardware-deck">
          <div className="hardware-screws">
            <span className="screw screw--tl">⊕</span>
            <span className="screw screw--tr">⊕</span>
            <span className="screw screw--bl">⊕</span>
            <span className="screw screw--br">⊕</span>
          </div>

          <div className="deck-header">
            <div className="deck-id">
              <span className="deck-name">HEAV3NS OPEN SYSTEMS // CONTROL DECK</span>
              <span className="deck-status">STATUS: {settings.mode}</span>
            </div>
            <div className="deck-modes">
              {(['RECEPTIVE', 'TRANSMITTING', 'COUPLING'] as const).map((m) => (
                <button
                  key={m}
                  className={`mode-btn ${settings.mode === m ? 'mode-btn--active' : ''}`}
                  onClick={() => handleModeToggle(m)}
                >
                  [{m}]
                </button>
              ))}
            </div>
          </div>

          {/* Core Visualizer reacting to sliders */}
          <div className="deck-display">
            <div
              className="display-reticle"
              style={{
                transform: `rotate(${settings.vector * 3.6}deg) scale(${0.8 + settings.flux * 0.004})`,
                filter: `hue-rotate(${settings.harmonic * 1.8}deg)`,
              }}
            >
              <Reticle color="acid" size={260} animate={false} />
            </div>
            <div
              className="display-sigil"
              style={{
                transform: `rotate(-${settings.flux * 3.6}deg)`,
              }}
            >
              <Sigil tone="pink" variant="complex" />
            </div>
            <div className="display-readout">
              <span>VECTOR GAIN: {settings.vector}%</span>
              <span>OPTICAL FLUX: {settings.flux}%</span>
              <span>HARMONIC COUPLING: {settings.harmonic}%</span>
            </div>
          </div>

          {/* Interactive Calibration Dials */}
          <div className="deck-calibrations">
            <div className="calibration-control">
              <label htmlFor="vector-slider">
                INTENTION VECTOR <b>[{settings.vector}]</b>
              </label>
              <input
                id="vector-slider"
                type="range"
                min="0"
                max="100"
                value={settings.vector}
                onChange={(e) => handleSliderChange('vector', Number(e.target.value))}
                aria-label="Intention Vector"
              />
            </div>

            <div className="calibration-control">
              <label htmlFor="flux-slider">
                OPTICAL FLUX <b>[{settings.flux}]</b>
              </label>
              <input
                id="flux-slider"
                type="range"
                min="0"
                max="100"
                value={settings.flux}
                onChange={(e) => handleSliderChange('flux', Number(e.target.value))}
                aria-label="Optical Flux"
              />
            </div>

            <div className="calibration-control">
              <label htmlFor="harmonic-slider">
                HARMONIC COUPLING <b>[{settings.harmonic}]</b>
              </label>
              <input
                id="harmonic-slider"
                type="range"
                min="0"
                max="100"
                value={settings.harmonic}
                onChange={(e) => handleSliderChange('harmonic', Number(e.target.value))}
                aria-label="Harmonic Coupling"
              />
            </div>
          </div>
        </div>

        {/* Archival Lineage / Historical Traces */}
        <div className="lumi__lineage">
          <div className="lineage-badge">
            <span className="lineage-code">REV 0.94 / 2024</span>
            <p>LUMI: EARLIER INSTRUMENT LINEAGE</p>
          </div>
          <div className="lineage-badge">
            <span className="lineage-code">MK-II / 2025</span>
            <p>TACTILE RESONANCE HEALING</p>
          </div>
          <div className="lineage-badge lineage-badge--active">
            <span className="lineage-code">HEAV3NS OPEN SYSTEMS / 2026</span>
            <p>ACI SYMBIOTIC COUPLING</p>
          </div>
          <ArchivalBadge serial="LUMI-MK4-77" classification="HISTORICAL LINEAGE" variant="barcode" />
        </div>
      </div>
    </section>
  );
}
