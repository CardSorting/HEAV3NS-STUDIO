'use client';

/** [LAYER: UI] CharterCitationModal: Legal & Academic citation generator for institutional partners */

import React, { useState, useMemo } from 'react';
import type { CharterArticle } from '../../domain/charter';
import { CHARTER_ARTICLES, CHARTER_DATA } from '../../domain/charter';
import { sound } from '../../core/audio';

interface CharterCitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  selectedArticle?: CharterArticle | null;
  onToast: (msg: string, icon?: string) => void;
}

type CitationFormat = 'bluebook' | 'markdown' | 'bibtex' | 'permalink';

export function CharterCitationModal({
  isOpen,
  onClose,
  selectedArticle,
  onToast,
}: CharterCitationModalProps) {
  const [activeArticleId, setActiveArticleId] = useState<string>(
    selectedArticle?.id || 'article-7-sponsors-patrons-and-commercial-partners'
  );
  const [format, setFormat] = useState<CitationFormat>('bluebook');

  const currentArticle = useMemo(() => {
    return (
      CHARTER_ARTICLES.find((a) => a.id === activeArticleId) ||
      CHARTER_ARTICLES[0]
    );
  }, [activeArticleId]);

  const origin = typeof window !== 'undefined' ? window.location.origin : 'https://heav3ns.com';
  const articleUrl = `${origin}/charter#${currentArticle.id}`;

  const citationText = useMemo(() => {
    if (format === 'bluebook') {
      return `HEAV3NS Experimental Media Lab, Charter of Public Participation and Curatorial Conduct, Art. ${currentArticle.roman}: ${currentArticle.title} (ratified Oct. 2026), available at ${articleUrl}.`;
    }
    if (format === 'markdown') {
      const quote = currentArticle.keyAxiom || currentArticle.paragraphs[0];
      return `> "${quote}"\n> — [HEAV3NS Charter, Art. ${currentArticle.roman}: ${currentArticle.title}](${articleUrl})`;
    }
    if (format === 'bibtex') {
      return `@misc{heav3ns_charter_art_${currentArticle.roman.toLowerCase()}_2026,
  title = {Charter of Public Participation and Curatorial Conduct: Article ${currentArticle.roman} (${currentArticle.title})},
  author = {{HEAV3NS Cultural Media Institution}},
  year = {2026},
  month = {October},
  note = {HEAV3NS-DOC-003},
  url = {${articleUrl}}
}`;
    }
    if (format === 'permalink') {
      return articleUrl;
    }
    return '';
  }, [format, currentArticle, articleUrl]);

  const handleCopy = async () => {
    sound.playClick(1100, 0.02);
    try {
      await navigator.clipboard.writeText(citationText);
      onToast(`Copied ${format.toUpperCase()} citation to clipboard`, '⚖️');
    } catch {
      onToast('Failed to copy citation', '✕');
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="charter-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Citation Generator"
    >
      <div className="charter-modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="charter-modal-header">
          <div className="modal-header-tag">
            <span>LEGAL CITATION GENERATOR</span>
            <span className="modal-serial">H3-DOC-003</span>
          </div>
          <button
            type="button"
            className="charter-modal-close-btn"
            onClick={onClose}
            aria-label="Close citation modal"
          >
            ✕
          </button>
        </div>

        <div className="charter-modal-body">
          {/* Article Selector Dropdown */}
          <div className="modal-form-group">
            <label htmlFor="citation-article-select" className="modal-label">
              CHOOSE ARTICLE TO CITE:
            </label>
            <select
              id="citation-article-select"
              className="modal-select"
              value={activeArticleId}
              onChange={(e) => setActiveArticleId(e.target.value)}
            >
              {CHARTER_ARTICLES.map((art) => (
                <option key={art.id} value={art.id}>
                  Article {art.roman} — {art.title} ({art.tag})
                </option>
              ))}
            </select>
          </div>

          {/* Format Tabs */}
          <div className="modal-format-tabs" role="tablist" aria-label="Citation Formats">
            <button
              type="button"
              role="tab"
              aria-selected={format === 'bluebook'}
              className={`format-tab-btn ${format === 'bluebook' ? 'format-tab-btn--active' : ''}`}
              onClick={() => setFormat('bluebook')}
            >
              Legal / Institutional
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={format === 'markdown'}
              className={`format-tab-btn ${format === 'markdown' ? 'format-tab-btn--active' : ''}`}
              onClick={() => setFormat('markdown')}
            >
              Markdown Quote
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={format === 'bibtex'}
              className={`format-tab-btn ${format === 'bibtex' ? 'format-tab-btn--active' : ''}`}
              onClick={() => setFormat('bibtex')}
            >
              BibTeX
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={format === 'permalink'}
              className={`format-tab-btn ${format === 'permalink' ? 'format-tab-btn--active' : ''}`}
              onClick={() => setFormat('permalink')}
            >
              Direct Link
            </button>
          </div>

          {/* Formatted Citation Output Code Box */}
          <div className="modal-code-box">
            <pre>
              <code>{citationText}</code>
            </pre>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="charter-modal-footer">
          <span className="modal-footer-hint">
            Ratified into HEAV3NS sovereign doctrine October 2026
          </span>
          <div className="modal-btn-group">
            <button
              type="button"
              className="charter-modal-btn charter-modal-btn--secondary"
              onClick={onClose}
            >
              Dismiss
            </button>
            <button
              type="button"
              className="charter-modal-btn charter-modal-btn--primary"
              onClick={handleCopy}
            >
              Copy Citation 📋
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
