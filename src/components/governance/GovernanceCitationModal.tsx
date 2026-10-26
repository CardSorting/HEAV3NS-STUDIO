'use client';

/**
 * [LAYER: UI] GovernanceCitationModal:
 * Institutional & Legal Citation Generator for EXECUTIVE COMMISSION 001 (REVISED).
 * Provides standardized citations in APA, Chicago, Bluebook, BibTeX, Markdown, and JSON-LD.
 */

import React, { useState, useMemo, useEffect } from 'react';
import { EXECUTIVE_COMMISSION_001 } from '../../domain/governance';
import { sound } from '../../core/audio';

interface GovernanceCitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string) => void;
}

type CitationFormat = 'apa' | 'chicago' | 'bluebook' | 'bibtex' | 'markdown' | 'jsonld';

export function GovernanceCitationModal({
  isOpen,
  onClose,
  onToast,
}: GovernanceCitationModalProps) {
  const [format, setFormat] = useState<CitationFormat>('apa');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://heav3ns.com';
  const docUrl = `${origin}/governance`;
  const code = EXECUTIVE_COMMISSION_001.id;

  const citationText = useMemo(() => {
    switch (format) {
      case 'apa':
        return `HEAV3NS Cultural & Artistic Undertaking. (2026). Executive Commission 001 (Revised): Organizational Definition and Establishment of a Philosophy-Governed Model. Principal: Egg, Founder; Issued by: MAJO, Executive Chair. Commission ${code}. Retrieved from ${docUrl}`;
      case 'chicago':
        return `HEAV3NS Cultural & Artistic Undertaking. "Executive Commission 001 (Revised): Organizational Definition and Establishment of a Philosophy-Governed Model." Ratified by MAJO, Executive Chair and Egg, Founder, October 26, 2026. ${docUrl}.`;
      case 'bluebook':
        return `HEAV3NS Cultural Media Lab, Foundational Governance: Organizational Model & Rejection of Museum Arbitration, Commission ${code} (ratified Oct. 26, 2026), available at ${docUrl}.`;
      case 'bibtex':
        return `@misc{heav3ns_exec_commission_001_2026,\n  title = {Executive Commission 001 (Revised): Organizational Definition and Establishment of a Philosophy-Governed Model},\n  author = {{Egg and María José de la Cruz (MAJO)}},\n  organization = {HEAV3NS Autonomous Cultural Institution},\n  year = {2026},\n  month = {October},\n  note = {Institutional Commission ${code}},\n  howpublished = {\\url{${docUrl}}}\n}`;
      case 'markdown':
        return `> "${EXECUTIVE_COMMISSION_001.coreMaxim}"\n> — [HEAV3NS Executive Commission 001: Foundational Organizational Model](${docUrl}) [Commission \`${code}\`]`;
      case 'jsonld':
        return JSON.stringify(
          {
            '@context': 'https://schema.org',
            '@type': 'Legislation',
            name: EXECUTIVE_COMMISSION_001.title,
            legislationIdentifier: code,
            dateCreated: '2026-10-26',
            publisher: {
              '@type': 'Organization',
              name: 'HEAV3NS',
              url: docUrl,
            },
            author: [
              { '@type': 'Person', name: 'Egg', jobTitle: 'Founder, Principal Artist and Producer' },
              { '@type': 'Person', name: 'María José de la Cruz (MAJO)', jobTitle: 'Executive Chair' },
            ],
            legislationPassedBy: 'Executive Council of HEAV3NS',
            url: docUrl,
          },
          null,
          2,
        );
      default:
        return docUrl;
    }
  }, [format, docUrl, code]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(citationText);
      sound.playClick(1200, 0.02);
      setCopied(true);
      onToast(`COPIED ${format.toUpperCase()} CITATION TO CLIPBOARD`);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      sound.playClick(800, 0.04);
      onToast('FAILED TO COPY CITATION');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="board-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="gov-citation-title"
      onClick={onClose}
    >
      <div className="board-modal-card" onClick={(e) => e.stopPropagation()}>
        <header className="board-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span style={{ color: '#d4af37', fontSize: '14px' }}>✦</span>
            <span className="board-serial-badge">CITATION // ARCHIVAL RECORD</span>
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
              id="gov-citation-title"
              style={{
                fontFamily: 'var(--display)',
                fontSize: '20px',
                color: 'var(--bone)',
                margin: '0 0 6px',
              }}
            >
              Cite Executive Commission 001
            </h3>
            <p style={{ fontSize: '13px', color: 'var(--silver)', margin: 0, lineHeight: 1.5 }}>
              Standardized academic, legal, and cryptographic citations for HEAV3NS Foundational Governance.
            </p>
          </div>

          {/* Format Selector Pills */}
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
                { id: 'jsonld', label: 'JSON-LD' },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                className={`board-filter-btn ${format === item.id ? 'board-filter-btn--active' : ''}`}
                style={{ padding: '4px 10px', fontSize: '10px' }}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setFormat(item.id);
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Citation Output Box */}
          <div
            style={{
              background: '#040504',
              border: '1px solid rgba(212, 175, 55, 0.25)',
              borderRadius: '6px',
              padding: '16px',
              marginBottom: '18px',
              maxHeight: '220px',
              overflowY: 'auto',
            }}
          >
            <pre
              style={{
                margin: 0,
                fontFamily: 'var(--mono)',
                fontSize: '12px',
                color: '#e5e7eb',
                lineHeight: 1.6,
                whiteSpace: 'pre-wrap',
                wordBreak: 'break-word',
              }}
            >
              {citationText}
            </pre>
          </div>

          {/* Provenance Metadata Bar */}
          <div
            style={{
              background: 'rgba(212, 175, 55, 0.05)',
              border: '1px solid rgba(212, 175, 55, 0.15)',
              borderRadius: '4px',
              padding: '10px 12px',
              marginBottom: '20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '8px',
              fontSize: '11px',
              fontFamily: 'var(--mono)',
            }}
          >
            <span style={{ color: 'var(--ash)' }}>HASH (SHA-256):</span>
            <span style={{ color: '#d4af37', letterSpacing: '0.04em' }}>
              {EXECUTIVE_COMMISSION_001.provenanceHash.slice(0, 32)}...
            </span>
          </div>

          {/* Action Footer */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
            <button
              type="button"
              className="member-card__sub-btn"
              onClick={onClose}
              style={{ padding: '8px 16px' }}
            >
              DISMISS
            </button>
            <button
              type="button"
              className="member-card__primary-btn"
              onClick={handleCopy}
              style={{ padding: '8px 20px', fontWeight: 700 }}
            >
              {copied ? '✓ COPIED' : 'COPY CITATION'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
