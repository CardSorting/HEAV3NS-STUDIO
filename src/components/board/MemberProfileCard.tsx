'use client';

/**
 * [LAYER: UI] MemberProfileCard component for Board of Directors directory.
 * Incorporates the authentic motifs from:
 * - Celestial Crown and Crimson Banner.png
 * - HEAV3NS_ Majo Character Dossier.png
 * - ChatGPT Image Oct 10, 2026, 03_22_24 AM.png (Squircle Avatar)
 */

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { type BoardMember } from '../../domain/board';
import { sound } from '../../core/audio';

interface MemberProfileCardProps {
  member: BoardMember;
  viewMode: 'grid' | 'ledger';
  onInspectCommission: (member: BoardMember) => void;
}

export function MemberProfileCard({
  member,
  viewMode,
  onInspectCommission,
}: MemberProfileCardProps) {
  if (viewMode === 'ledger') {
    return (
      <tr className="board-ledger-tr">
        <td className="board-ledger-td">
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div
              style={{
                width: 38,
                height: 38,
                borderRadius: 4,
                overflow: 'hidden',
                border: '1px solid #d4af37',
                flexShrink: 0,
              }}
            >
              <Image
                src={member.avatarUrl}
                alt={member.avatarAlt}
                width={38}
                height={38}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
              />
            </div>
            <div>
              <Link
                href={`/board/${member.slug}`}
                style={{
                  color: 'var(--bone)',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'block',
                }}
                onClick={() => sound.playClick(1050, 0.02)}
              >
                {member.fullName}
              </Link>
              <span style={{ fontSize: '11px', color: '#d4af37', fontFamily: 'var(--mono)' }}>
                {member.publicIdentity}
              </span>
            </div>
          </div>
        </td>
        <td className="board-ledger-td" style={{ fontFamily: 'var(--mono)', fontSize: '11px' }}>
          {member.designation}
        </td>
        <td className="board-ledger-td" style={{ fontWeight: 600, color: 'var(--bone)' }}>
          {member.institutionalRole}
        </td>
        <td className="board-ledger-td" style={{ fontFamily: 'var(--mono)', fontSize: '11px' }}>
          <span
            className="board-regalia-badge board-regalia-badge--gold"
            style={{ fontSize: '9px' }}
          >
            {member.statusLabel}
          </span>
        </td>
        <td className="board-ledger-td" style={{ textAlign: 'right' }}>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
            <button
              type="button"
              className="member-card__sub-btn"
              onClick={() => {
                sound.playClick(1000, 0.02);
                onInspectCommission(member);
              }}
              title="Inspect Commission Record"
            >
              INSPECT 🔍
            </button>
            <Link
              href={`/board/${member.slug}`}
              className="member-card__primary-btn"
              style={{ padding: '4px 10px', fontSize: '10px' }}
              onClick={() => sound.playClick(1050, 0.02)}
            >
              DOSSIER →
            </Link>
          </div>
        </td>
      </tr>
    );
  }

  // A directory entry previews the member; the biography owns the full story.
  return (
    <article className="member-card member-card--profile" id={`member-${member.id}`}>
      <header className="member-card__header">
        <div className="member-card__avatar-frame">
          <Image
            src={member.avatarUrl}
            alt={member.avatarAlt}
            width={96}
            height={96}
            className="member-card__avatar-img"
          />
        </div>
        <div className="member-card__identity-meta">
          <h2 className="member-card__name">
            <Link href={`/board/${member.slug}`}>{member.fullName}</Link>
          </h2>
          <p className="member-card__public-alias">
            {member.publicIdentity} · {member.designation}
          </p>
          <p className="member-card__role">
            {member.institutionalRole} · {member.consularRepresentation}
          </p>
        </div>
      </header>
      <div className="member-card__body">
        <p className="member-card__brief-bio">{member.briefBiography}</p>
        <div className="member-card__authority-strip">
          <span className="member-card__authority-label">Authority</span>
          <span className="member-card__authority-value">{member.authorityType}</span>
        </div>
      </div>
      <footer className="member-card__footer">
        <Link href={`/board/${member.slug}`} className="member-card__primary-btn">
          Read biography
        </Link>
        <button
          type="button"
          className="member-card__sub-btn"
          onClick={() => onInspectCommission(member)}
        >
          Commission record
        </button>
      </footer>
    </article>
  );
}
