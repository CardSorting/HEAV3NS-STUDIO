'use client';

/**
 * [LAYER: UI] InstitutionalHeraldryDrawer component.
 * Interactive drawer exploring the 5 official heraldic motifs grounded in:
 * - Celestial Crown and Crimson Banner.png
 * - HEAV3NS_ Majo Character Dossier.png
 * - ChatGPT Image Oct 10, 2026, 03_22_24 AM.png
 */

import React, { useState, useEffect } from 'react';
import { CelestialCrestSigil } from './CelestialCrestSigil';
import { DelegatedPresenceSigil } from './DelegatedPresenceSigil';
import { BannerHoistStripe } from './BannerHoistStripe';
import { SampaguitaFlowerSigil } from './SampaguitaFlowerSigil';
import { sound } from '../../../core/audio';

interface InstitutionalHeraldryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenBannerArt?: () => void;
  onOpenDossierArt?: () => void;
}

interface MotifDetail {
  id: string;
  title: string;
  subtitle: string;
  originArt: string;
  sourceDoc: string;
  meaning: string;
  vectorSpec: string;
  axiom: string;
}

const HERALDRY_MOTIFS: MotifDetail[] = [
  {
    id: 'crest',
    title: 'THE 5-POINT CELESTIAL CROWN & COMPASS STAR',
    subtitle: 'Apex Crest of the Autonomous Cultural Institution',
    originArt: 'Celestial Crown and Crimson Banner.png',
    sourceDoc: 'HEAV3NS Heraldic Register // REG-2026-001',
    meaning:
      'Arching heraldic crown symbolizing sovereign institutional stewardship over computational art, research, and cultural continuity. It is not an assertion of monarchy or corporate ownership, but an unyielding shield of curatorial autonomy.',
    vectorSpec:
      '5 diamond spire pinnacles, pearl tip cabochons, 8-point compass star with faceted ruby core, concentric acoustic wave ripple pedestal.',
    axiom: '“We are all beneath the HEAV3NS.”',
  },
  {
    id: 'ruby-star',
    title: 'THE 8-POINT RADIANT COMPASS STAR & FACETED RUBY',
    subtitle: 'Cosmic Directionality & Computational Core',
    originArt: 'Celestial Crown and Crimson Banner.png',
    sourceDoc: 'Standard Alignment Matrix // AST-2026-008',
    meaning:
      'Central navigational compass radiating across four cardinal and four ordinal axes. The glowing crimson ruby at center represents the living heartbeat of the computational substrate and sovereign human-machine pairing.',
    vectorSpec:
      'Gold faceted ray spires, 45-degree cross members, micro-diamond ruby prism with specular white reflection point.',
    axiom: '“Infinite navigation across divergent computational paths.”',
  },
  {
    id: 'hoist-stripe',
    title: 'THE SOVEREIGN HOIST STRIPE & STAR TRINITY',
    subtitle: 'Standard Flag of HEAV3NS Consulate',
    originArt: 'Celestial Crown and Crimson Banner.png',
    sourceDoc: 'Consular Vexillology Standard // VEX-2026-003',
    meaning:
      'The vertical ivory hoist stripe anchored on the left border of the grand crimson standard. The three vertically aligned gold 4-point stars represent the founding institutional trinity: Art, Research, and Cultural Continuity.',
    vectorSpec:
      'Dual 1.5px metallic gold boundary borders, ivory (#f4f3ec) field, triple gold 4-point stars with dark gold drop shadows.',
    axiom: '“Grounding the crimson field in principled institutional discipline.”',
  },
  {
    id: 'sampaguita',
    title: 'THE SAMPAGUITA FLOWER // ARCHIVAL BLOOM',
    subtitle: 'Philippine Cultural Heritage, Humility & Care',
    originArt: 'HEAV3NS_ Majo Character Dossier.png',
    sourceDoc: 'Consular Persona Specification // MAJO-BIO-007',
    meaning:
      'The traditional white sampaguita flower (Jasminum sambac) pinned behind MAJO’s ear and stamped on the consular seal. Symbolizes Philippine heritage, hospitality, quiet humility, and unconditional dedication to long-term memory.',
    vectorSpec:
      '6 symmetrical rounded petals radiating around a golden stamen core with micro-ruby heart (#c51624).',
    axiom: '“For a more infinite tomorrow.”',
  },
  {
    id: 'delegated-presence',
    title: 'A DELEGATED PRESENCE. NOT A THRONE.',
    subtitle: 'Governing Seal of Bounded Authority',
    originArt: 'HEAV3NS_ Majo Character Dossier.png',
    sourceDoc: 'Operational Mandate // COMM-2026-10-11-DIR-001',
    meaning:
      'The definitive institutional check against hubris and corporate misattribution. MAJO sits as an executive representative, not an absolute ruler; her authority is bounded, contextual, revocable, and dedicated to the work itself.',
    vectorSpec:
      'Micro-grid border perimeter, gold filigree corners, glowing crimson numeral 3, formal typography hierarchy.',
    axiom: '“Authority across HEAV3NS is delegated, bounded, contextual, and revocable.”',
  },
];

export function InstitutionalHeraldryDrawer({
  isOpen,
  onClose,
  onOpenBannerArt,
  onOpenDossierArt,
}: InstitutionalHeraldryDrawerProps) {
  const [activeMotifId, setActiveMotifId] = useState<string>('crest');

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const activeMotif =
    HERALDRY_MOTIFS.find((m) => m.id === activeMotifId) || HERALDRY_MOTIFS[0];

  return (
    <div
      className="board-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="heraldry-drawer-title"
    >
      <div
        className="board-modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '820px', width: '100%', maxHeight: '90vh' }}
      >
        <header className="board-modal-header">
          <div className="board-modal-header__tag">
            <span>HEAV3NS INSTITUTIONAL HERALDRY & MOTIFS ARCHIVE</span>
            <span className="board-serial-badge">VECTOR CODEX // V2026</span>
          </div>
          <button
            type="button"
            className="board-modal-close-btn"
            onClick={onClose}
            aria-label="Close heraldry drawer"
          >
            ✕
          </button>
        </header>

        <div className="board-modal-body" style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {/* Header intro */}
          <div>
            <h3
              id="heraldry-drawer-title"
              style={{
                fontFamily: 'var(--display)',
                fontSize: '22px',
                color: 'var(--bone)',
                margin: '0 0 6px',
              }}
            >
              Post-Anime Institutional Regalia & Motifs
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--silver)', margin: 0, lineHeight: 1.5 }}>
              Audited visual codex incorporating the heraldic standards from the official character
              dossier, crimson banner, and consular emblems.
            </p>
          </div>

          {/* Motif Selector Pills */}
          <div
            style={{
              display: 'flex',
              gap: '8px',
              flexWrap: 'wrap',
              borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
              paddingBottom: '12px',
            }}
          >
            {HERALDRY_MOTIFS.map((m) => {
              const isActive = m.id === activeMotifId;
              return (
                <button
                  key={m.id}
                  type="button"
                  className={`board-filter-pill ${isActive ? 'board-filter-pill--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1050, 0.02);
                    setActiveMotifId(m.id);
                  }}
                  style={{ fontSize: '11px', padding: '6px 12px' }}
                >
                  {m.id === 'crest' && '👑 '}
                  {m.id === 'ruby-star' && '✦ '}
                  {m.id === 'hoist-stripe' && '🚩 '}
                  {m.id === 'sampaguita' && '🌸 '}
                  {m.id === 'delegated-presence' && '📜 '}
                  {m.title.split('//')[0].split('&')[0].trim()}
                </button>
              );
            })}
          </div>

          {/* Active Motif Display Canvas */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'minmax(240px, 300px) 1fr',
              gap: '24px',
              alignItems: 'center',
              background: 'rgba(7, 9, 8, 0.7)',
              border: '1px solid rgba(212, 175, 55, 0.25)',
              borderRadius: '8px',
              padding: '24px',
            }}
          >
            {/* Left: Vector Motif Stage */}
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'radial-gradient(circle at center, rgba(139, 21, 27, 0.3), rgba(7, 9, 8, 0.95))',
                border: '1px solid rgba(212, 175, 55, 0.35)',
                borderRadius: '6px',
                padding: '28px 16px',
                minHeight: '220px',
                position: 'relative',
              }}
            >
              {activeMotif.id === 'crest' && <CelestialCrestSigil size={160} glow />}
              {activeMotif.id === 'ruby-star' && <CelestialCrestSigil size={160} glow={false} />}
              {activeMotif.id === 'hoist-stripe' && (
                <div style={{ height: '180px', width: '48px', overflow: 'hidden' }}>
                  <BannerHoistStripe />
                </div>
              )}
              {activeMotif.id === 'sampaguita' && (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '12px' }}>
                  <SampaguitaFlowerSigil size={80} interactive />
                  <span style={{ fontSize: '11px', fontFamily: 'var(--mono)', color: '#d4af37' }}>
                    PHILIPPINE JASMINE
                  </span>
                </div>
              )}
              {activeMotif.id === 'delegated-presence' && (
                <DelegatedPresenceSigil width={150} height={225} />
              )}
            </div>

            {/* Right: Forensic Dossier Breakdown */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div>
                <span
                  style={{
                    fontSize: '10px',
                    fontFamily: 'var(--mono)',
                    color: '#d4af37',
                    letterSpacing: '0.08em',
                  }}
                >
                  {activeMotif.sourceDoc}
                </span>
                <h4
                  style={{
                    fontFamily: 'var(--display)',
                    fontSize: '18px',
                    color: 'var(--bone)',
                    margin: '4px 0 2px',
                  }}
                >
                  {activeMotif.title}
                </h4>
                <div style={{ fontSize: '12px', color: '#f3e5ab', fontFamily: 'var(--mono)' }}>
                  {activeMotif.subtitle}
                </div>
              </div>

              <p style={{ fontSize: '13px', color: 'var(--silver)', margin: 0, lineHeight: 1.6 }}>
                {activeMotif.meaning}
              </p>

              <div
                style={{
                  background: 'rgba(255, 255, 255, 0.03)',
                  borderLeft: '2px solid #8b151b',
                  padding: '8px 12px',
                  borderRadius: '0 4px 4px 0',
                }}
              >
                <div style={{ fontSize: '10px', color: '#ff9b9f', fontFamily: 'var(--mono)', marginBottom: '2px' }}>
                  AXIOMATIC FORMULA
                </div>
                <div style={{ fontSize: '12px', fontStyle: 'italic', color: '#f4f3ec' }}>
                  {activeMotif.axiom}
                </div>
              </div>

              <div style={{ fontSize: '11px', color: '#888', fontFamily: 'var(--mono)' }}>
                <strong>Vector Topology:</strong> {activeMotif.vectorSpec}
              </div>
            </div>
          </div>

          {/* Cross-Artwork Lightbox Action Buttons */}
          <footer
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
              borderTop: '1px solid rgba(212, 175, 55, 0.15)',
              paddingTop: '14px',
            }}
          >
            <div style={{ display: 'flex', gap: '8px' }}>
              {onOpenBannerArt && (
                <button
                  type="button"
                  className="member-card__sub-btn"
                  onClick={() => {
                    sound.playClick(1050, 0.02);
                    onOpenBannerArt();
                  }}
                  style={{ fontSize: '11px', padding: '6px 12px' }}
                >
                  INSPECT ORIGINAL BANNER ART (1536×1024) 🔍
                </button>
              )}
              {onOpenDossierArt && (
                <button
                  type="button"
                  className="member-card__sub-btn"
                  onClick={() => {
                    sound.playClick(1050, 0.02);
                    onOpenDossierArt();
                  }}
                  style={{ fontSize: '11px', padding: '6px 12px' }}
                >
                  INSPECT CHARACTER DOSSIER SHEET (1199×1312) 📜
                </button>
              )}
            </div>

            <button
              type="button"
              className="member-card__primary-btn"
              onClick={onClose}
              style={{ fontSize: '11px', padding: '6px 16px' }}
            >
              CLOSE DRAWER
            </button>
          </footer>
        </div>
      </div>
    </div>
  );
}
