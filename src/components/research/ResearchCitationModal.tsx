'use client';

/** [LAYER: UI] ResearchCitationModal:
 * Comprehensive academic citation engine supporting BibTeX, APA 7th, IEEE,
 * Chicago, Harvard, Markdown, and direct .bib file exports for Zotero and Mendeley.
 */

import React, { useState } from 'react';
import { generateCitations, type ResearchPaper } from '../../domain/research-papers';
import { sound } from '../../core/audio';

interface ResearchCitationModalProps {
  paper: ResearchPaper;
  isOpen: boolean;
  onClose: () => void;
  onCopied: (formatName: string) => void;
}

type CitationFormatKey = 'bibtex' | 'apa' | 'ieee' | 'chicago' | 'harvard' | 'markdown' | 'plaintext';

export function ResearchCitationModal({
  paper,
  isOpen,
  onClose,
  onCopied,
}: ResearchCitationModalProps) {
  const [activeFormat, setActiveFormat] = useState<CitationFormatKey>('bibtex');

  if (!isOpen) return null;

  const citations = generateCitations(paper);
  const activeText = citations[activeFormat];

  const handleCopy = async () => {
    sound.playClick(1300, 0.03);
    try {
      await navigator.clipboard.writeText(activeText);
      onCopied(activeFormat.toUpperCase());
    } catch {
      // Fallback
    }
  };

  const handleDownloadBibFile = () => {
    sound.playClick(1200, 0.02);
    const blob = new Blob([citations.bibtex], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `heav3ns-wp001-intent-driven-development.bib`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    onCopied('BIBTEX .BIB FILE');
  };

  return (
    <div
      className="research-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="citation-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          sound.playClick(900, 0.02);
          onClose();
        }
      }}
    >
      <div className="research-modal">
        <div className="research-modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <h3 id="citation-modal-title" className="research-modal-title">
              Cite This Paper // {paper.serial}
            </h3>
            <span className="research-pill research-pill--accent">ACADEMIC EXPORT</span>
          </div>
          <button
            type="button"
            className="research-modal-close-btn"
            onClick={() => {
              sound.playClick(900, 0.02);
              onClose();
            }}
            aria-label="Close citation modal"
          >
            ✕
          </button>
        </div>

        <div className="research-modal-body">
          {/* Format selection tabs */}
          <div className="citation-tabs" role="tablist" aria-label="Citation Formats">
            {(
              [
                ['bibtex', 'BibTeX'],
                ['apa', 'APA 7th'],
                ['ieee', 'IEEE'],
                ['chicago', 'Chicago'],
                ['harvard', 'Harvard'],
                ['markdown', 'Markdown'],
                ['plaintext', 'Plaintext'],
              ] as const
            ).map(([key, label]) => {
              const isActive = activeFormat === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`citation-tab-btn ${isActive ? 'citation-tab-btn--active' : ''}`}
                  onClick={() => {
                    sound.playClick(1050, 0.02);
                    setActiveFormat(key);
                  }}
                >
                  {label}
                </button>
              );
            })}
          </div>

          {/* Citation text preview */}
          <pre className="citation-preview-code">
            <code>{activeText}</code>
          </pre>
        </div>

        <div className="citation-modal-footer">
          <button
            type="button"
            className="research-action-btn"
            onClick={handleDownloadBibFile}
            title="Download as BibTeX .bib file for reference managers"
          >
            <span>📥 Download .bib File</span>
            <span className="btn-badge">ZOTERO / MENDELEY</span>
          </button>

          <button
            type="button"
            className="research-action-btn research-action-btn--primary"
            onClick={handleCopy}
          >
            <span>Copy {activeFormat.toUpperCase()}</span>
            <span className="btn-badge">CLIPBOARD</span>
          </button>
        </div>
      </div>
    </div>
  );
}
