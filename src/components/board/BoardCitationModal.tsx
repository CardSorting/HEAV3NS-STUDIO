'use client';

/**
 * [LAYER: UI] BoardCitationModal: Academic & Legal Citation Generator for Board of Directors
 * Provides standardized institutional citations in APA, Chicago, Bluebook, BibTeX, and Markdown.
 */

import React, { useState, useMemo, useEffect } from 'react';
import { type BoardMember, BOARD_MEMBERS, MAJO_BOARD_MEMBER } from '../../domain/board';
import { sound } from '../../core/audio';

interface BoardCitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  member?: BoardMember;
  onToast?: (msg: string) => void;
}

type CitationFormat = 'apa' | 'chicago' | 'bluebook' | 'bibtex' | 'markdown';

export function BoardCitationModal({
  isOpen,
  onClose,
  member = MAJO_BOARD_MEMBER,
  onToast,
}: BoardCitationModalProps) {
  const [activeMemberSlug, setActiveMemberSlug] = useState(member.slug);
  const [format, setFormat] = useState<CitationFormat>('apa');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setActiveMemberSlug(member.slug);
  }, [member.slug]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const currentMember =
    BOARD_MEMBERS.find((m) => m.slug === activeMemberSlug) || member;

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://heav3ns.com';
  const profileUrl = `${origin}/board/${currentMember.slug}`;
  const commissionCode =
    currentMember.commission?.commissionId || 'COMM-2026-10-11-DIR-001';

  const citationText = useMemo(() => {
    switch (format) {
      case 'apa':
        return `HEAV3NS Cultural Media Lab. (2026). Board of Directors: ${currentMember.fullName} (${currentMember.publicIdentity}), ${currentMember.institutionalRole}. Commission ${commissionCode}. Retrieved from ${profileUrl}`;
      case 'chicago':
        return `HEAV3NS Autonomous Cultural Institution. "Board of Directors: ${currentMember.fullName} (${currentMember.publicIdentity})." Operational Leadership Directory, October 2026. ${profileUrl}.`;
      case 'bluebook':
        return `HEAV3NS Cultural Media Lab, Board of Directors: Operational Leadership Record, Commission ${commissionCode} (ratified Oct. 2026), available at ${profileUrl}.`;
      case 'bibtex':
        return `@misc{heav3ns_board_${currentMember.slug}_2026,\n  title = {Board of Directors: ${currentMember.fullName} (${currentMember.publicIdentity}), ${currentMember.institutionalRole}},\n  author = {{HEAV3NS Autonomous Cultural Institution}},\n  year = {2026},\n  month = {October},\n  note = {Institutional Commission ${commissionCode}},\n  url = {${profileUrl}}\n}`;
      case 'markdown':
        return `> "${currentMember.officialBiographyFull[0]}"\n> — [HEAV3NS Board of Directors: ${currentMember.fullName} (${currentMember.publicIdentity})](${profileUrl}) [Commission \`${commissionCode}\`]`;
      default:
        return profileUrl;
    }
  }, [format, currentMember, profileUrl, commissionCode]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      setCopied(true);
      sound.playClick(1400, 0.02);
      onToast?.('Citation copied to clipboard');
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Fallback
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="board-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="board-citation-title"
    >
      <div
        className="board-modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{ maxWidth: '640px' }}
      >
        <header className="board-modal-header">
          <div className="board-modal-header__tag">
            <span>INSTITUTIONAL CITATION GENERATOR</span>
            <span className="board-serial-badge">CITE // HIG STANDARD</span>
          </div>
          <button
            type="button"
            className="board-modal-close-btn"
            onClick={onClose}
            aria-label="Close citation modal"
          >
            ✕
          </button>
        </header>

        <div className="board-modal-body">
          <div style={{ marginBottom: '16px' }}>
            <h3
              id="board-citation-title"
              style={{
                fontFamily: 'var(--display)',
                fontSize: '20px',
                color: 'var(--bone)',
                margin: '0 0 6px',
              }}
            >
              Cite Institutional Leadership Record
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--silver)', margin: '0 0 12px', lineHeight: 1.5 }}>
              Standardized bibliographic records for {currentMember.fullName} ({currentMember.publicIdentity}),{' '}
              {currentMember.institutionalRole}.
            </p>

            {/* Member Switcher */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '14px' }}>
              {BOARD_MEMBERS.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  style={{
                    padding: '4px 10px',
                    fontFamily: 'var(--mono)',
                    fontSize: '11px',
                    borderRadius: '4px',
                    border: '1px solid',
                    borderColor: m.slug === activeMemberSlug ? '#d4af37' : 'rgba(212, 175, 55, 0.25)',
                    background: m.slug === activeMemberSlug ? 'rgba(212, 175, 55, 0.15)' : 'transparent',
                    color: m.slug === activeMemberSlug ? '#d4af37' : 'var(--ash)',
                    cursor: 'pointer',
                  }}
                  onClick={() => {
                    sound.playClick(1050, 0.02);
                    setActiveMemberSlug(m.slug);
                  }}
                >
                  {m.publicIdentity}
                </button>
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              gap: '6px',
              flexWrap: 'wrap',
              marginBottom: '14px',
            }}
          >
            {(
              [
                { id: 'apa', label: 'APA' },
                { id: 'chicago', label: 'CHICAGO' },
                { id: 'bluebook', label: 'BLUEBOOK' },
                { id: 'bibtex', label: 'BIBTEX' },
                { id: 'markdown', label: 'MARKDOWN' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                className={`board-filter-pill ${format === item.id ? 'board-filter-pill--active' : ''}`}
                onClick={() => {
                  sound.playClick(1100, 0.02);
                  setFormat(item.id);
                }}
                style={{ fontSize: '11px', padding: '5px 12px' }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Citation Text Box */}
          <div
            style={{
              position: 'relative',
              background: 'rgba(7, 9, 8, 0.95)',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              borderRadius: '6px',
              padding: '16px',
              marginBottom: '16px',
            }}
          >
            <pre
              style={{
                margin: 0,
                fontFamily: 'var(--mono)',
                fontSize: '12px',
                color: '#f4f3ec',
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
                lineHeight: 1.6,
              }}
            >
              {citationText}
            </pre>
          </div>

          {/* Actions Bar */}
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px',
            }}
          >
            <span style={{ fontSize: '11px', color: '#888', fontFamily: 'var(--mono)' }}>
              RATIFIED // 2026-10-11-DIR-001
            </span>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="member-card__primary-btn"
                onClick={handleCopy}
                style={{
                  background: copied
                    ? '#2ea043'
                    : 'linear-gradient(135deg, #d4af37, #967417)',
                  color: copied ? '#ffffff' : '#070807',
                  border: 'none',
                  padding: '8px 18px',
                  fontWeight: 700,
                  fontSize: '11px',
                }}
              >
                {copied ? '✓ COPIED TO CLIPBOARD' : 'COPY CITATION'}
              </button>
              <button
                type="button"
                className="member-card__sub-btn"
                onClick={onClose}
                style={{ padding: '8px 14px', fontSize: '11px' }}
              >
                DONE
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
