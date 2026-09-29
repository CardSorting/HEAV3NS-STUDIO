'use client';

import React, { useState } from 'react';
import { MachineLabel } from '../primitives/MachineLabel';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { Sigil } from '../primitives/Sigil';
import { FEATS, type FeatRelic } from '../../domain/catalog';
import { sound } from '../../core/audio';

export function Comp08Feats() {
  const [activeFeatId, setActiveFeatId] = useState<string>('feat-001');

  const handleFeatSelect = (id: string) => {
    sound.playClick(950, 0.025);
    setActiveFeatId(id);
  };

  const activeFeat: FeatRelic = FEATS.find((f) => f.id === activeFeatId) ?? FEATS[0];

  return (
    <section id="feats" className="scene scene--feats">
      {/* Title & Ceremonial Mandate */}
      <div className="feats__header">
        <MachineLabel accent dot prefix="08/10">
          FEATS // BELIEF ACCUMULATES
        </MachineLabel>
        <h2 className="feats__title">
          DO SOMETHING<br />
          <em>IMPROBABLE.</em><br />
          <span className="feats__again-mark">DO IT AGAIN.</span>
        </h2>
        <p className="feats__lead">
          MYTHOLOGY IS NOT INVENTED BY A MARKETING DEPARTMENT. IT ACCUMULATES THROUGH ACTION.
          EACH FEAT IS A PHYSICAL RELIC OF AN IMPROBABLE CREATIVE EXPEDITION.
        </p>
      </div>

      {/* Relic Vault / Feats Showcase */}
      <div className="feats__vault">
        {/* Ceremonial Feat Tabs */}
        <div className="feats__tabs" role="tablist">
          {FEATS.map((feat) => (
            <button
              key={feat.id}
              role="tab"
              aria-selected={activeFeatId === feat.id}
              className={`feat-tab ${activeFeatId === feat.id ? 'feat-tab--active' : ''}`}
              onClick={() => handleFeatSelect(feat.id)}
            >
              <span className="feat-tab-num">{feat.featNumber}</span>
              <strong className="feat-tab-title">{feat.title}</strong>
              <small className="feat-tab-date">{feat.timestamp.split('//')[0]}</small>
            </button>
          ))}
        </div>

        {/* Selected Feat Relic Monolith */}
        <div className="feats__monolith">
          <div className="monolith-header">
            <div className="monolith-cert">
              <span className="cert-status">CEREMONIAL RELIC DEPOSIT</span>
              <span className="cert-hash">{activeFeat.hash}</span>
            </div>
            <ArchivalBadge serial={activeFeat.featNumber} classification="VERIFIED FEAT" variant="stamp" />
          </div>

          <div className="monolith-body">
            <div className="monolith-graphic">
              <Sigil tone="acid" variant="complex" rotate />
              <span className="monolith-coords">LOC: DEEP SUBSTRATE</span>
            </div>

            <div className="monolith-info">
              <h3 className="monolith-title">{activeFeat.title}</h3>
              <div className="monolith-operator">
                <span>OPERATOR:</span>
                <b>{activeFeat.operator}</b>
              </div>
              <div className="monolith-timestamp">
                <span>TIMESTAMP:</span>
                <b>{activeFeat.timestamp}</b>
              </div>

              <div className="monolith-fieldnote">
                <span className="fieldnote-label">AUTHENTICATED FIELD NOTE:</span>
                <p>{activeFeat.fieldNote}</p>
              </div>

              <div className="monolith-proof">
                <span>VERIFIABLE EVIDENCE:</span>
                <code>{activeFeat.proof}</code>
              </div>

              {/* Verified Metrics Grid */}
              <div className="monolith-metrics">
                <div className="metric-box">
                  <span>PARTICIPANTS</span>
                  <strong>{activeFeat.metrics.collaborators}</strong>
                </div>
                <div className="metric-box">
                  <span>COMMITTED CYCLES</span>
                  <strong>{activeFeat.metrics.iterations}</strong>
                </div>
                <div className="metric-box">
                  <span>VELOCITY</span>
                  <strong>{activeFeat.metrics.velocity}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer seal */}
      <div className="feats__footer">
        <ArchivalBadge serial="BUILD // 2026" classification="ACTION PRECEDES MYTHOLOGY" variant="barcode" />
        <span className="feats__slogan">
          [THE RECORD SURVIVES • CONTINUOUS AUDIT]
        </span>
      </div>
    </section>
  );
}
