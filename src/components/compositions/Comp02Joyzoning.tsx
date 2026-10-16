'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { Sticker } from '../primitives/Sticker';
import { Sigil } from '../primitives/Sigil';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';
import { INITIAL_STICKERS, type JoyzoneSticker } from '../../core/experience-state';

const STAMP_PHRASES = [
  'UNAUTHORIZED\nBEAUTIFICATION',
  'EDIT\nTHE WORLD',
  'TOUCH IT\nCHANGE IT',
  'MAKE IT\nWEIRD',
  'PERMISSION\nGRANTED',
  'REMIX OF\nREMIX 009',
  'NO FIDELITY\nDEMANDED',
];

const STAMP_TONES: Array<'acid' | 'pink' | 'cyan' | 'foil' | 'bone'> = [
  'acid',
  'pink',
  'cyan',
  'foil',
  'bone',
];

export function Comp02Joyzoning() {
  const [stickers, setStickers] = useState<JoyzoneSticker[]>(INITIAL_STICKERS as JoyzoneSticker[]);
  const [stampCount, setStampCount] = useState(0);

  const handleCanvasClick = (e: React.MouseEvent<HTMLDivElement>) => {
    // If user clicks on an interactive child button, ignore
    if ((e.target as HTMLElement).closest('button, .sticker')) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.round(((e.clientX - rect.left) / rect.width) * 100);
    const y = Math.round(((e.clientY - rect.top) / rect.height) * 100);

    const newSticker: JoyzoneSticker = {
      id: `stamp-${Date.now()}`,
      text: STAMP_PHRASES[stampCount % STAMP_PHRASES.length],
      tone: STAMP_TONES[stampCount % STAMP_TONES.length],
      x: Math.max(10, Math.min(88, x)),
      y: Math.max(15, Math.min(85, y)),
      rotation: Math.floor(Math.random() * 32) - 16,
    };

    sound.playClick(1500, 0.04);
    setStickers((prev) => [...prev, newSticker]);
    setStampCount((c) => c + 1);
  };

  const clearStamps = () => {
    sound.playChirp(400, 0.05);
    setStickers(INITIAL_STICKERS as JoyzoneSticker[]);
  };

  return (
    <section
      id="joyzoning"
      className="scene scene--joyzoning"
      onClick={handleCanvasClick}
      title="Click anywhere to stamp the world"
    >
      {/* Gigantic background typographic texture */}
      <div className="joyzoning__backdrop-title" aria-hidden="true">
        JOYZONING
      </div>

      {/* Narrative header */}
      <div className="joyzoning__header">
        <MachineLabel accent prefix="03/10">
          JOYZONING // THE WORLD IS EDITABLE
        </MachineLabel>
        <h2 className="joyzoning__manifesto">
          MAKE THE<br />
          WORLD MORE<br />
          <em className="text-highlight">YOURS.</em>
        </h2>
        <p className="joyzoning__subtext">
          THE WEBPAGE IS EDITABLE MATERIAL. CLICK ANYWHERE TO STAMP. TOUCH THINGS, REMIX THINGS,
          BEAUTIFY THINGS. YOU HAVE PERMISSION TO ALTER THE ENVIRONMENT.
        </p>
        <div className="joyzoning__controls">
          <span className="mono-status">
            STAMPS PLACED: <b>{stampCount}</b>
          </span>
          {stampCount > 0 && (
            <button className="joyzoning__reset-btn" onClick={clearStamps}>
              [RESET CANVAS]
            </button>
          )}
        </div>
      </div>

      {/* Visual artifacts / Controlled collisions */}
      <div className="joyzoning__collisions">
        <div className="specimen-card specimen-card--scanned">
          <div className="specimen-card__header">
            <span className="specimen-tag">SCAN 0048 // UNREGISTERED</span>
            <span className="specimen-coord">X: 84.1 Y: 29.4</span>
          </div>
          <div className="specimen-card__body">
            <Sigil tone="pink" variant="complex" />
            <div className="specimen-scribble">✦ UNAUTHORIZED BEAUTIFICATION</div>
          </div>
          <div className="specimen-card__footer">
            <ArchivalBadge serial="H3-SCAN-01" classification="THERMAL PROOF" variant="target" />
          </div>
        </div>

        <div className="specimen-card specimen-card--foil">
          <div className="foil-glare-layer" />
          <div className="foil-content">
            <span className="foil-label">COLOR OBJECT / 004</span>
            <div className="foil-palette">
              <span className="color-swatch swatch--acid" />
              <span className="color-swatch swatch--pink" />
              <span className="color-swatch swatch--cyan" />
              <span className="color-swatch swatch--bone" />
            </div>
            <p>DO NOT WAIT FOR SPECIFICATION. MUTATE THE PROTOCOL.</p>
          </div>
        </div>
      </div>

      {/* Dynamic stamped sticker layer */}
      <div className="joyzoning__sticker-layer">
        {stickers.map((stk) => (
          <div
            key={stk.id}
            className="joyzoning__sticker-anchor"
            style={{ left: `${stk.x}%`, top: `${stk.y}%` }}
          >
            <Sticker tone={stk.tone} rotation={stk.rotation}>
              {stk.text.split('\n').map((line, i) => (
                <React.Fragment key={i}>
                  {line}
                  <br />
                </React.Fragment>
              ))}
            </Sticker>
          </div>
        ))}
      </div>

      {/* Bottom corner registration */}
      <div className="joyzoning__footer">
        <ArchivalBadge serial="H3-SUBSTRATE-EDITABLE" classification="JOY ZONE PASS" variant="barcode" />
        <span className="joyzoning__instruction">
          [TOUCH TO STAMP // REMIX THE SUBSTRATE]
        </span>
      </div>
    </section>
  );
}
