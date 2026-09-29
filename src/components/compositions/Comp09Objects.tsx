'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Reticle } from '../primitives/Reticle';
import { HEAV3NS_OBJECTS, type Heav3nsObject } from '../../domain/catalog';
import { sound } from '../../core/audio';

export function Comp09Objects() {
  const [activeObjIdx, setActiveObjIdx] = useState(0);

  const handleSelectObject = (idx: number) => {
    sound.playClick(1100 + idx * 100, 0.03);
    setActiveObjIdx(idx);
  };

  const activeObject: Heav3nsObject = HEAV3NS_OBJECTS[activeObjIdx];

  return (
    <section id="objects" className="scene scene--objects">
      {/* Editorial Title */}
      <div className="objects__header">
        <MachineLabel accent dot prefix="09/10">
          HEAV3NS OBJECTS // EARTH INSTANCES
        </MachineLabel>
        <h2 className="objects__title">
          HEAV3NS<br />
          <em>ESCAPES</em><br />
          THE SCREEN.
        </h2>
        <p className="objects__lead">
          HARD TECH IS PHYSICAL PRODUCTION: TRADING CARDS, PRINT, TOOLS, PROTOTYPES, AND OTHER
          OBJECTS. SOME BECOME PRODUCTS; PHYSICAL MAKING IS AN EXPERIMENTAL MEDIUM.
        </p>
      </div>

      {/* Catalog Selector Strip */}
      <div className="objects__selector-strip">
        {HEAV3NS_OBJECTS.map((obj, idx) => (
          <button
            key={obj.id}
            className={`obj-tab ${activeObjIdx === idx ? 'obj-tab--active' : ''}`}
            aria-pressed={activeObjIdx === idx}
            onClick={() => handleSelectObject(idx)}
          >
            <span className="obj-tab-code">{obj.catalogCode}</span>
            <strong className="obj-tab-name">{obj.name}</strong>
            <span className="obj-tab-batch">{obj.batch}</span>
          </button>
        ))}
      </div>

      {/* Main Physical Artifact Display Frame */}
      <div className="objects__display-case" data-indexed={activeObject.id}>
        {/* Left: Manufacturing Specimen Card */}
        <div className="specimen-view">
          <div className="specimen-view__header">
            <span className="specimen-view__reg">REGISTRATION TARGET: ⊕</span>
            <span className="specimen-view__badge">{activeObject.status}</span>
          </div>

          {/* Physical Specimen Mock / Material Box */}
          <div key={activeObject.id} className={`specimen-mock specimen-mock--${activeObject.id}`}>
            {activeObject.id === 'obj-0007' ? (
              <div className="specimen-photo-wrap">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/heav3ns_object_physical.jpg"
                  alt="HEAV3NS Object 0007 Physical Specimen"
                  className="specimen-photo-img"
                />
                <div className="specimen-photo-overlay">
                  <span>SPECIMEN CAPTURE // CAMERA 04</span>
                  <code>35.6895°N, 139.6917°E</code>
                </div>
              </div>
            ) : (
              <>
                <div className="mock-shimmer" />
                <div className="mock-inner">
                  <Reticle color="acid" size={200} animate={false} />
                  <div className="mock-serial-overlay">
                    <span>{activeObject.catalogCode}</span>
                    <code>{activeObject.dimensions}</code>
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="specimen-directive-banner">
            <span className="directive-tag">DIRECTIVE:</span>
            <strong>{activeObject.directive}</strong>
          </div>
        </div>

        {/* Right: Technical Blueprint & Manufacturing Dossier */}
        <div className="specimen-dossier">
          <div className="dossier-top">
            <span className="dossier-instance">{activeObject.instanceType}</span>
            <h3 className="dossier-name">{activeObject.name}</h3>
          </div>

          <div className="dossier-specs-table">
            <div className="spec-item">
              <span className="spec-label">MATERIAL SUBSTRATE</span>
              <span className="spec-val">{activeObject.material}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">PHYSICAL DIMENSIONS</span>
              <span className="spec-val">{activeObject.dimensions}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">MANUFACTURING BATCH</span>
              <span className="spec-val">{activeObject.batch}</span>
            </div>
            <div className="spec-item">
              <span className="spec-label">OFFICIAL COLORWAY</span>
              <span className="spec-val">{activeObject.colorway}</span>
            </div>
          </div>

          <div className="dossier-narrative">
            <span className="narrative-label">ARCHIVAL NARRATIVE:</span>
            <p>{activeObject.description}</p>
          </div>

          <div className="dossier-badges">
            <ArchivalBadge serial={activeObject.batch} classification="EARTH INSTANCE" variant="barcode" />
            <ArchivalBadge serial={activeObject.catalogCode} classification="DO NOT PRESERVE" variant="stamp" />
          </div>
        </div>
      </div>

      {/* Footer seal */}
      <div className="objects__footer">
        <ArchivalBadge serial="H3-PHYSICAL-RECOVERY" classification="MANUFACTURED EVIDENCE" variant="target" />
        <span className="objects__motto">
          [DIGITAL THINGS LOOK PHYSICAL • PHYSICAL THINGS LOOK COMPUTATIONAL]
        </span>
      </div>
    </section>
  );
}
