'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Sigil } from '../primitives/Sigil';
import { Reticle } from '../primitives/Reticle';
import { FIELD_ARTIFACTS, type FieldArtifact } from '../../domain/catalog';
import { sound } from '../../core/audio';

function SpecimenGraphic({ artId, index }: { artId: string; index: number }) {
  if (artId === 'art-0711') {
    return (
      <img
        src="/images/heav3ns_relic_sigil.jpg"
        alt="Neoclassical Glitch Torso Specimen"
        className="specimen-field-photo"
      />
    );
  }
  if (index % 3 === 0) {
    return <Reticle size={140} color="acid" animate={false} />;
  }
  if (index % 3 === 1) {
    return <Sigil tone="pink" variant="complex" />;
  }
  return (
    <div className="specimen-geometry-box">
      <div className="box-grid" />
      <span className="box-glyph">✛</span>
    </div>
  );
}

export function Comp06Field() {
  const [selectedArtifact, setSelectedArtifact] = useState<FieldArtifact | null>(null);
  const [activeFilter, setActiveFilter] = useState<string>('ALL');

  const filters = ['ALL', 'POLYMER', 'PRINT', 'FOIL', 'EQUIPMENT', 'OPTICAL', 'CLASSICAL'];

  const filteredArtifacts = activeFilter === 'ALL'
    ? FIELD_ARTIFACTS
    : FIELD_ARTIFACTS.filter((a) => a.tags.includes(activeFilter));

  const handleArtifactClick = (art: FieldArtifact) => {
    sound.playChirp(1050, 0.05);
    setSelectedArtifact(art);
  };

  const closeModal = () => {
    sound.playClick(600, 0.02);
    setSelectedArtifact(null);
  };

  return (
    <section id="field" className="scene scene--field">
      {/* Colossal Header Declaration */}
      <div className="field__header">
        <MachineLabel accent dot prefix="06/10">
          THE FIELD // RECOVERED TRANSMISSIONS
        </MachineLabel>
        <h2 className="field__title">
          BILLIONS<br />
          <em>MUST<br />CREATE.</em>
        </h2>
        <p className="field__lead">
          CULTURE ACCUMULATING FASTER THAN ANYONE CAN CATALOG IT. SOFTWARE, GRAPHICS, STRANGE
          INTERFACES, PRINT SPECIMENS, PHYSICAL CARTRIDGES, AND PLAYFUL ABSURDITY.
        </p>

        {/* Archival Filter Bar */}
        <div className="field__filter-bar">
          <span className="filter-label">TAG FILTER:</span>
          {filters.map((f) => (
            <button
              key={f}
              className={`filter-btn ${activeFilter === f ? 'filter-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1200, 0.02);
                setActiveFilter(f);
              }}
            >
              [{f}]
            </button>
          ))}
        </div>
      </div>

      {/* The Anarchic Asymmetric Specimen Field */}
      <div className="field__specimen-grid">
        {filteredArtifacts.map((art, idx) => (
          <article
            key={art.id}
            className={`field-specimen specimen--variant-${(idx % 4) + 1}`}
            onClick={() => handleArtifactClick(art)}
            tabIndex={0}
            role="button"
            aria-label={`View dossier for ${art.catalogNumber}`}
          >
            {/* Specimen Header Tape */}
            <div className="specimen-tape">
              <span className="tape-code">{art.catalogNumber}</span>
              <span className="tape-origin">{art.origin}</span>
            </div>

            {/* Specimen Artifact Visual */}
            <div className="specimen-graphic">
              <SpecimenGraphic artId={art.id} index={idx} />
            </div>

            {/* Specimen Data Labels */}
            <div className="specimen-details">
              <strong className="specimen-title">{art.title}</strong>
              <span className="specimen-medium">{art.medium}</span>
              <div className="specimen-tags">
                {art.tags.map((tag) => (
                  <span key={tag} className="tag-pill">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Tap to inspect prompt */}
            <div className="specimen-hover-cue">
              <span>[INSPECT DOSSIER ↗]</span>
            </div>
          </article>
        ))}
      </div>

      {/* Detail Modal / Drawer */}
      {selectedArtifact && (
        <div className="dossier-overlay" onClick={closeModal} role="dialog" aria-modal="true">
          <div className="dossier-card" onClick={(e) => e.stopPropagation()}>
            <div className="dossier-header">
              <div className="dossier-meta">
                <span className="dossier-cat">{selectedArtifact.catalogNumber}</span>
                <span className="dossier-class">[{selectedArtifact.classification}]</span>
              </div>
              <button className="dossier-close" onClick={closeModal} aria-label="Close dossier">
                ✕ CLOSE
              </button>
            </div>

            <div className="dossier-body">
              <h3 className="dossier-title">{selectedArtifact.title}</h3>
              <div className="dossier-row">
                <span>MEDIUM:</span>
                <b>{selectedArtifact.medium}</b>
              </div>
              <div className="dossier-row">
                <span>ORIGIN:</span>
                <b>{selectedArtifact.origin}</b>
              </div>
              <div className="dossier-row">
                <span>LINEAGE:</span>
                <b>{selectedArtifact.lineage}</b>
              </div>
              <div className="dossier-row">
                <span>TIMESTAMP:</span>
                <b>{selectedArtifact.timestamp}</b>
              </div>

              <div className="dossier-note">
                <span>FORENSIC FIELD NOTE:</span>
                <p>{selectedArtifact.note}</p>
              </div>

              <div className="dossier-footer">
                <ArchivalBadge serial={selectedArtifact.catalogNumber} classification="VERIFIED RELIC" variant="barcode" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Field Axis Registration */}
      <div className="field__footer">
        <ArchivalBadge serial="FIELD-ACCUMULATION-2026" classification="CONTINUOUS TRANSMISSION" variant="target" />
        <span className="field__count">SPECIMENS CATALOGED: {FIELD_ARTIFACTS.length} / ∞</span>
      </div>
    </section>
  );
}
