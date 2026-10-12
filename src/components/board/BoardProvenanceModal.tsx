'use client';

/**
 * [LAYER: UI] Board of Directors Provenance & Forensic Commission Modal.
 * Displays cryptographic SHA-256 fingerprint, model-card grounding,
 * revocability notice, and academic citations.
 */

import React, { useEffect, useCallback } from 'react';
import { type BoardMember } from '../../domain/board';
import { sound } from '../../core/audio';

interface BoardProvenanceModalProps {
  member: BoardMember;
  isOpen: boolean;
  onClose: () => void;
  onCopyHash: (hash: string) => void;
}

export function BoardProvenanceModal({
  member,
  isOpen,
  onClose,
  onCopyHash,
}: BoardProvenanceModalProps) {
  // Close on Escape
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sound.playClick(900, 0.02);
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="board-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="provenance-modal-title"
      onClick={onClose}
    >
      <div
        className="board-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="board-modal-header">
          <h2 id="provenance-modal-title" className="board-modal-title">
            <span style={{ color: '#d4af37' }}>✦</span>
            <span>PROVENANCE & COMMISSION RECORD</span>
          </h2>
          <button
            type="button"
            className="board-modal-close-btn"
            onClick={() => {
              sound.playClick(900, 0.02);
              onClose();
            }}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Content */}
        <div className="board-modal-body">
          {/* Commission ID & Authority */}
          <div className="board-modal-field">
            <span className="board-modal-label">COMMISSION IDENTIFIER</span>
            <div className="board-modal-value">{member.commission.commissionId}</div>
          </div>

          <div className="board-modal-field">
            <span className="board-modal-label">COMMISSIONING AUTHORITY</span>
            <div className="board-modal-value">{member.commission.commissioningAuthority}</div>
          </div>

          <div className="board-modal-field">
            <span className="board-modal-label">ASSIGNED DEPUTY</span>
            <div className="board-modal-value">{member.commission.assignedDeputy}</div>
          </div>

          <div className="board-modal-field">
            <span className="board-modal-label">RATIFICATION DATE</span>
            <div className="board-modal-value">{member.commission.ratificationDate}</div>
          </div>

          <div className="board-modal-field">
            <span className="board-modal-label">GOVERNING MANDATE & CODEX</span>
            <div className="board-modal-value">{member.commission.governingMandate}</div>
          </div>

          {/* Cryptographic SHA-256 Provenance Fingerprint */}
          <div className="board-modal-field">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span className="board-modal-label">SHA-256 ARTIFACT FINGERPRINT</span>
              <button
                type="button"
                className="bio-subnav-btn"
                style={{ padding: '2px 8px', fontSize: '10px' }}
                onClick={() => onCopyHash(member.commission.provenanceHash)}
              >
                COPY HASH
              </button>
            </div>
            <div className="board-modal-value" style={{ color: '#f3e5ab' }}>
              {member.commission.provenanceHash}
            </div>
          </div>

          {/* Revocability Notice */}
          <div className="board-modal-field">
            <span className="board-modal-label">REVOCABILITY & BOUNDED AUTHORITY NOTICE</span>
            <div
              className="board-modal-value"
              style={{
                background: 'rgba(139, 21, 27, 0.15)',
                borderColor: 'rgba(139, 21, 27, 0.4)',
                color: '#ffc1c4',
              }}
            >
              {member.commission.revocabilityNotice}
            </div>
          </div>

          {/* Archival Citation */}
          <div className="board-modal-field">
            <span className="board-modal-label">ACADEMIC & REPOSITORY CITATION</span>
            <div className="board-modal-value" style={{ fontStyle: 'italic' }}>
              {member.commission.archivalCitation}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
