'use client';

/**
 * [LAYER: UI] BoardDirectoryClient component.
 * World-class ergonomic directory for HEAV3NS Board of Directors & Operational Leadership.
 * Features instant search ('/' shortcut), category filters, grid/ledger views,
 * and provenance inspection modal.
 */

import React, { useState, useRef, useEffect, useMemo, useCallback } from 'react';
import Link from 'next/link';
import { BOARD_MEMBERS, INSTITUTIONAL_BOARD_PREAMBLE, type BoardMember } from '../../domain/board';
import { BoardHeaderMasthead } from './BoardHeaderMasthead';
import { MemberProfileCard } from './MemberProfileCard';
import { BoardProvenanceModal } from './BoardProvenanceModal';
import { MajoDossierInspectorModal } from './motifs/MajoDossierInspectorModal';
import { BoardCommandPalette } from './BoardCommandPalette';
import { BoardShortcutsModal } from './BoardShortcutsModal';
import { BoardCitationModal } from './BoardCitationModal';
import { InstitutionalHeraldryDrawer } from './motifs/InstitutionalHeraldryDrawer';
import { sound } from '../../core/audio';

type CategoryFilter = 'all' | 'founder' | 'operational' | 'synthetic' | 'future';
type ViewMode = 'grid' | 'ledger';

export function BoardDirectoryClient() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('all');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [inspectingMember, setInspectingMember] = useState<BoardMember | null>(null);
  const [dossierModalAsset, setDossierModalAsset] = useState<
    'dossier' | 'banner' | 'avatar' | null
  >(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Ergonomic Modals State
  const [isCommandPaletteOpen, setIsCommandPaletteOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);
  const [isCitationOpen, setIsCitationOpen] = useState(false);
  const [isHeraldryOpen, setIsHeraldryOpen] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((c) => (c === msg ? null : c));
    }, 2800);
  }, []);

  // Global keyboard shortcuts (⌘K, /, ?, C, M, P, D, B, 1, 2)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const isInput =
        target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;

      // ⌘K or Ctrl+K -> Spotlight Command Menu
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        sound.playClick(1100, 0.02);
        setIsCommandPaletteOpen((prev) => !prev);
        return;
      }

      if (isInput) {
        if (e.key === 'Escape') {
          setSearchQuery('');
          searchInputRef.current?.blur();
        }
        return;
      }

      // Hotkeys outside form inputs
      if (e.key === '/') {
        e.preventDefault();
        sound.playClick(1000, 0.02);
        searchInputRef.current?.focus();
      } else if (e.key === '?' || (e.shiftKey && e.key === '/')) {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setIsShortcutsOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        sound.playClick(1100, 0.02);
        setIsCitationOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'm') {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setIsHeraldryOpen((prev) => !prev);
      } else if (e.key.toLowerCase() === 'p') {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setInspectingMember(BOARD_MEMBERS[0]);
      } else if (e.key.toLowerCase() === 'd') {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setDossierModalAsset('dossier');
      } else if (e.key.toLowerCase() === 'b') {
        e.preventDefault();
        sound.playClick(1050, 0.02);
        setDossierModalAsset('banner');
      } else if (e.key === '1') {
        sound.playClick(1000, 0.02);
        setViewMode('grid');
      } else if (e.key === '2') {
        sound.playClick(1000, 0.02);
        setViewMode('ledger');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Filter members
  const filteredMembers = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BOARD_MEMBERS.filter((m) => {
      // Category filter
      if (activeCategory === 'founder' && m.id !== 'egg') {
        return false;
      }
      if (
        activeCategory === 'operational' &&
        m.institutionalRole !== 'Executive Chair' &&
        !m.tags.includes('Operational')
      ) {
        return false;
      }
      if (activeCategory === 'synthetic' && !m.designation.includes('Synthetic')) {
        return false;
      }
      if (activeCategory === 'future') {
        return false; // Verified members only
      }

      // Query filter
      if (!q) return true;
      return (
        m.fullName.toLowerCase().includes(q) ||
        m.publicIdentity.toLowerCase().includes(q) ||
        m.institutionalRole.toLowerCase().includes(q) ||
        m.designation.toLowerCase().includes(q) ||
        m.briefBiography.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q)) ||
        m.responsibilitiesList.some((r) => r.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, activeCategory]);

  const handleCopyHash = useCallback(
    (hash: string) => {
      sound.playClick(1150, 0.02);
      navigator.clipboard.writeText(hash).then(() => {
        showToast('COPIED SHA-256 FINGERPRINT TO CLIPBOARD');
      });
    },
    [showToast],
  );

  return (
    <main className="board-surface">
      {/* HUD Header */}
      <BoardHeaderMasthead currentRouteTag="BOARD OF DIRECTORS" />

      {/* Index Hero Section */}
      <section className="board-hero">
        <div className="board-hero__inner">
          <div className="board-hero__badge-row">
            <span className="board-regalia-badge board-regalia-badge--gold">
              👑 INSTITUTIONAL LEADERSHIP DIRECTORY
            </span>
            <span className="board-regalia-badge board-regalia-badge--crimson">
              OCTOBER 11, 2026 RATIFICATION
            </span>
            <span className="board-regalia-badge board-regalia-badge--subtle">
              FOUNDING MANDATE
            </span>
          </div>

          <h1 className="board-hero__title">
            BOARD OF DIRECTORS <span>∕∕</span> OPERATIONAL LEADERSHIP
          </h1>

          <p className="board-hero__desc">
            The authorized operational leadership of HEAV3NS and their delegated responsibilities.
            Governing institutional continuity across computational art, research monographs, hard
            tech manufacturing, and software commons.
          </p>

          {/* Institutional Preamble Card */}
          <div className="board-preamble-card">
            <div className="board-preamble-card__header">
              <span className="board-preamble-card__title">
                <span>✦</span> INSTITUTIONAL MANDATE & GOVERNANCE DELINEATION
              </span>
              <span className="board-preamble-card__seal">CODEX ARTICLE 04 ∕∕ GOVERNANCE</span>
            </div>

            <p className="board-preamble-card__text">{INSTITUTIONAL_BOARD_PREAMBLE.disclaimer}</p>

            <div className="board-preamble-card__axiom">
              <strong>OPERATIONAL AXIOM:</strong> {INSTITUTIONAL_BOARD_PREAMBLE.authorityAxiom}
            </div>

            {/* Executive Commission 001 Foundational Notice */}
            <div
              style={{
                marginTop: '16px',
                padding: '12px 16px',
                background: 'rgba(212, 175, 55, 0.08)',
                border: '1px solid rgba(212, 175, 55, 0.28)',
                borderRadius: '6px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '12px',
              }}
            >
              <div>
                <span
                  style={{
                    fontSize: '11px',
                    fontFamily: 'var(--mono)',
                    color: '#d4af37',
                    fontWeight: 700,
                    letterSpacing: '0.08em',
                  }}
                >
                  FOUNDATIONAL MANDATE ∕∕ EXECUTIVE COMMISSION 001 (REVISED)
                </span>
                <p
                  style={{
                    margin: '4px 0 0',
                    fontSize: '12px',
                    color: 'var(--bone)',
                    lineHeight: 1.4,
                  }}
                >
                  Formal establishment of the Philosophy-Governed Model, Four-Part Architecture, and Practitioner Autonomy.
                </p>
              </div>
              <Link
                href="/governance"
                className="member-card__primary-btn"
                style={{ padding: '6px 14px', fontSize: '11px', whiteSpace: 'nowrap' }}
                onClick={() => sound.playClick(1100, 0.02)}
              >
                INSPECT COMMISSION 001 ➔
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Controls & Ergonomics Toolbar Cockpit */}
      <section className="board-controls-cockpit" aria-label="Directory Filters and Controls">
        <div className="board-controls-cockpit__bar">
          {/* Category Filter Chips */}
          <div className="board-filters-group" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'all'}
              className={`board-filter-btn ${activeCategory === 'all' ? 'board-filter-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setActiveCategory('all');
              }}
            >
              ALL MEMBERS ({BOARD_MEMBERS.length})
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'founder'}
              className={`board-filter-btn ${activeCategory === 'founder' ? 'board-filter-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setActiveCategory('founder');
              }}
            >
              FOUNDER & PRINCIPAL (1)
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'operational'}
              className={`board-filter-btn ${activeCategory === 'operational' ? 'board-filter-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setActiveCategory('operational');
              }}
            >
              OPERATIONAL LEADERSHIP (1)
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'synthetic'}
              className={`board-filter-btn ${activeCategory === 'synthetic' ? 'board-filter-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setActiveCategory('synthetic');
              }}
            >
              SYNTHETIC RESIDENCY (1)
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeCategory === 'future'}
              className={`board-filter-btn ${activeCategory === 'future' ? 'board-filter-btn--active' : ''}`}
              onClick={() => {
                sound.playClick(900, 0.02);
                setActiveCategory('future');
              }}
            >
              FUTURE SEATS (RESERVED)
            </button>
          </div>

          {/* Quick Search Box */}
          <div className="board-search-box">
            <span style={{ color: 'var(--ash)', fontSize: '12px' }}>🔍</span>
            <input
              ref={searchInputRef}
              type="search"
              className="board-search-input"
              placeholder="Search member, role, scope..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Filter board members"
            />
            <span className="board-search-shortcut" title="Press '/' to focus">
              /
            </span>
          </div>

          {/* View Mode Toggle & Ergonomics Shortcuts Bar */}
          <div style={{ display: 'flex', gap: '8px', alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="board-view-toggles" role="group" aria-label="View layout toggle">
              <button
                type="button"
                className={`board-view-btn ${viewMode === 'grid' ? 'board-view-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setViewMode('grid');
                }}
                title="Card Grid View (Key: 1)"
              >
                CARDS
              </button>
              <button
                type="button"
                className={`board-view-btn ${viewMode === 'ledger' ? 'board-view-btn--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setViewMode('ledger');
                }}
                title="Archival Ledger View (Key: 2)"
              >
                LEDGER
              </button>
            </div>

            {/* Quick Ergonomics Action Buttons */}
            <div style={{ display: 'flex', gap: '6px' }}>
              <button
                type="button"
                className="board-filter-btn"
                onClick={() => {
                  sound.playClick(1100, 0.02);
                  setIsCommandPaletteOpen(true);
                }}
                title="Open Spotlight Command Palette (⌘K or /)"
                style={{
                  padding: '6px 10px',
                  fontSize: '11px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '5px',
                }}
              >
                <span>🔍</span>
                <span>COMMAND</span>
                <kbd style={{ fontSize: '9px', opacity: 0.7 }}>⌘K</kbd>
              </button>

              <button
                type="button"
                className="board-filter-btn"
                onClick={() => {
                  sound.playClick(1050, 0.02);
                  setIsHeraldryOpen(true);
                }}
                title="Explore Institutional Heraldry & Motifs Drawer (Key: M)"
                style={{ padding: '6px 10px', fontSize: '11px', color: '#d4af37' }}
              >
                🌸 MOTIFS
              </button>

              <button
                type="button"
                className="board-filter-btn"
                onClick={() => {
                  sound.playClick(1100, 0.02);
                  setIsCitationOpen(true);
                }}
                title="Open Institutional Citation Generator (Key: C)"
                style={{ padding: '6px 10px', fontSize: '11px' }}
              >
                📋 CITE
              </button>

              <button
                type="button"
                className="board-filter-btn"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setIsShortcutsOpen(true);
                }}
                title="Open Keyboard Shortcuts Guide (Key: ?)"
                style={{ padding: '6px 8px', fontSize: '11px' }}
              >
                ?
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Members Directory Grid / Table */}
      <section className="board-grid-section" aria-label="Authorized Board Members Directory">
        {filteredMembers.length === 0 ? (
          <div
            style={{
              padding: '48px 24px',
              textAlign: 'center',
              background: 'rgba(14, 16, 13, 0.6)',
              borderRadius: '8px',
              border: '1px dashed rgba(244, 243, 236, 0.15)',
            }}
          >
            <div style={{ fontSize: '24px', color: '#d4af37', marginBottom: '8px' }}>✦</div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '13px', color: 'var(--silver)' }}>
              NO DIRECTORS MATCHED CURRENT FILTER
            </div>
            <div style={{ fontSize: '12px', color: 'var(--ash)', marginTop: '4px' }}>
              Only verified, authorized members are published. Future seats are reserved.
            </div>
            <button
              type="button"
              className="bio-subnav-btn"
              style={{ marginTop: '16px' }}
              onClick={() => {
                sound.playClick(1000, 0.02);
                setSearchQuery('');
                setActiveCategory('all');
              }}
            >
              RESET ALL FILTERS
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="board-members-grid">
            {filteredMembers.map((member) => (
              <MemberProfileCard
                key={member.id}
                member={member}
                viewMode="grid"
                onInspectCommission={(m) => setInspectingMember(m)}
              />
            ))}
          </div>
        ) : (
          <div style={{ overflowX: 'auto' }}>
            <table className="board-ledger-table">
              <thead>
                <tr>
                  <th className="board-ledger-th">DIRECTOR ∕ IDENTITY</th>
                  <th className="board-ledger-th">DESIGNATION</th>
                  <th className="board-ledger-th">INSTITUTIONAL ROLE</th>
                  <th className="board-ledger-th">STATUS</th>
                  <th className="board-ledger-th" style={{ textAlign: 'right' }}>
                    ACTIONS
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredMembers.map((member) => (
                  <MemberProfileCard
                    key={member.id}
                    member={member}
                    viewMode="ledger"
                    onInspectCommission={(m) => setInspectingMember(m)}
                  />
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Institutional Future Seats Transparency Policy */}
        <div className="board-seat-transparency">
          <div className="board-seat-transparency__header">
            <span style={{ color: '#d4af37' }}>✦</span>
            <span className="board-seat-transparency__title">
              INSTITUTIONAL SEAT ARCHITECTURE & APPOINTMENT INTEGRITY
            </span>
          </div>

          <p className="board-seat-transparency__text">
            {INSTITUTIONAL_BOARD_PREAMBLE.memberPolicy} Per the October 11, 2026 Commission,
            additional operational seats will be documented and published solely upon formal
            appointment ratification.
          </p>

          <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', marginTop: '4px' }}>
            <Link
              href="/manifesto"
              className="board-nav-link"
              style={{ padding: '0', color: '#d4af37' }}
            >
              Manifesto Codices →
            </Link>
            <Link
              href="/charter"
              className="board-nav-link"
              style={{ padding: '0', color: '#d4af37' }}
            >
              Participant Charter →
            </Link>
            <Link
              href="/partnerships"
              className="board-nav-link"
              style={{ padding: '0', color: '#d4af37' }}
            >
              Partnerships Covenant →
            </Link>
            <Link
              href="/about"
              className="board-nav-link"
              style={{ padding: '0', color: '#d4af37' }}
            >
              Institutional Architecture (9 Layers) →
            </Link>
          </div>
        </div>
      </section>

      {/* Forensic Provenance Modal */}
      {inspectingMember && (
        <BoardProvenanceModal
          member={inspectingMember}
          isOpen={!!inspectingMember}
          onClose={() => setInspectingMember(null)}
          onCopyHash={handleCopyHash}
        />
      )}

      {/* High-Resolution Dossier & Banner Art Modal */}
      {dossierModalAsset && (
        <MajoDossierInspectorModal
          isOpen={!!dossierModalAsset}
          initialAsset={dossierModalAsset}
          onClose={() => setDossierModalAsset(null)}
        />
      )}

      {/* Spotlight Command Palette (⌘K or /) */}
      <BoardCommandPalette
        isOpen={isCommandPaletteOpen}
        onClose={() => setIsCommandPaletteOpen(false)}
        member={filteredMembers[0] || BOARD_MEMBERS[0]}
        onOpenCommission={() => setInspectingMember(BOARD_MEMBERS[0])}
        onOpenDossierArt={() => setDossierModalAsset('dossier')}
        onOpenBannerArt={() => setDossierModalAsset('banner')}
        onOpenCitation={() => setIsCitationOpen(true)}
        onOpenShortcuts={() => setIsShortcutsOpen(true)}
        onToggleHeraldryDrawer={() => setIsHeraldryOpen(true)}
        onSetViewMode={(mode) => setViewMode(mode)}
      />

      {/* Keyboard Shortcuts Guide (?) */}
      <BoardShortcutsModal isOpen={isShortcutsOpen} onClose={() => setIsShortcutsOpen(false)} />

      {/* Institutional Citation Generator (C) */}
      <BoardCitationModal
        isOpen={isCitationOpen}
        onClose={() => setIsCitationOpen(false)}
        member={filteredMembers[0] || BOARD_MEMBERS[0]}
        onToast={showToast}
      />

      {/* Institutional Heraldry & Motifs Archive Drawer (M) */}
      <InstitutionalHeraldryDrawer
        isOpen={isHeraldryOpen}
        onClose={() => setIsHeraldryOpen(false)}
        onOpenBannerArt={() => setDossierModalAsset('banner')}
        onOpenDossierArt={() => setDossierModalAsset('dossier')}
      />

      {/* Toast Feedback */}
      {toastMessage && (
        <aside className="board-toast" role="status" aria-live="polite">
          <span style={{ color: '#d4af37' }}>✓</span>
          <span>{toastMessage}</span>
        </aside>
      )}
    </main>
  );
}
