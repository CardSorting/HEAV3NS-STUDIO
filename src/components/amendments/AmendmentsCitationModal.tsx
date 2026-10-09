'use client';

/** [LAYER: UI] AmendmentsCitationModal: Legal & Academic citation generator for institutional governance */

import React, { useState, useMemo, useEffect } from 'react';
import type { AmendmentArticle, Amendment } from '../../domain/amendments';
import { AMENDMENTS } from '../../domain/amendments';
import { sound } from '../../core/audio';

interface AmendmentsCitationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialArticle?: AmendmentArticle | null;
  onToast: (msg: string, icon?: string) => void;
}

type CitationFormat = 'bluebook' | 'markdown' | 'bibtex' | 'permalink';

export function AmendmentsCitationModal({
  isOpen,
  onClose,
  initialArticle,
  onToast,
}: AmendmentsCitationModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);
  // Find which amendment contains the initial article, defaulting to Amendment III
  const initialAmendment = useMemo(() => {
    if (initialArticle) {
      const found = AMENDMENTS.find((amd) =>
        amd.articles.some((a) => a.id === initialArticle.id)
      );
      if (found) return found;
    }
    return AMENDMENTS[2]; // Default to Amendment III
  }, [initialArticle]);

  const [selectedAmendmentSlug, setSelectedAmendmentSlug] = useState<string>(
    initialAmendment.slug
  );
  const [selectedArticleId, setSelectedArticleId] = useState<string>(
    initialArticle?.id || initialAmendment.articles[0].id
  );
  const [format, setFormat] = useState<CitationFormat>('bluebook');

  const currentAmendment = useMemo(() => {
    return (
      AMENDMENTS.find((a) => a.slug === selectedAmendmentSlug) || AMENDMENTS[0]
    );
  }, [selectedAmendmentSlug]);

  const currentArticle = useMemo(() => {
    return (
      currentAmendment.articles.find((a) => a.id === selectedArticleId) ||
      currentAmendment.articles[0]
    );
  }, [currentAmendment, selectedArticleId]);

  const origin =
    typeof window !== 'undefined' ? window.location.origin : 'https://heav3ns.com';
  const articleUrl = `${origin}/amendments#${currentArticle.id}`;

  const citationText = useMemo(() => {
    if (format === 'bluebook') {
      return `HEAV3NS Institutional Amend. ${currentAmendment.roman}, art. ${currentArticle.roman}: ${currentArticle.title} (${currentAmendment.date}), available at ${articleUrl}.`;
    }
    if (format === 'markdown') {
      const quote = currentArticle.keyAxiom || currentArticle.paragraphs[0];
      return `> "${quote}"\n> — [HEAV3NS Institutional Amendment ${currentAmendment.roman}, Art. ${currentArticle.roman}: ${currentArticle.title}](${articleUrl})`;
    }
    if (format === 'bibtex') {
      return `@misc{heav3ns_amd_${currentAmendment.slug}_art_${currentArticle.roman.toLowerCase()}_2026,
  title = {HEAV3NS Institutional Amendment ${currentAmendment.roman}: Article ${currentArticle.roman} (${currentArticle.title})},
  author = {{HEAV3NS Cultural Media Institution}},
  year = {2026},
  month = {October},
  note = {${currentAmendment.serial}},
  url = {${articleUrl}}
}`;
    }
    if (format === 'permalink') {
      return articleUrl;
    }
    return '';
  }, [format, currentAmendment, currentArticle, articleUrl]);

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
      className="amendments-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Institutional Citation Generator"
    >
      <div className="amendments-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Header */}
        <div className="amendments-modal-header">
          <div className="amendments-modal-title-group">
            <span className="amendments-modal-icon">⚖️</span>
            <div>
              <h2 className="amendments-modal-title">INSTITUTIONAL CITATION GENERATOR</h2>
              <p className="amendments-modal-subtitle">
                Official academic, legal, and curatorial attribution standards for HEAV3NS doctrine
              </p>
            </div>
          </div>
          <button
            type="button"
            className="amendments-modal-close"
            onClick={onClose}
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>

        {/* Amendment Picker Tabs */}
        <div className="citation-amendment-tabs" role="tablist">
          {AMENDMENTS.map((amd) => {
            const isSelected = amd.slug === selectedAmendmentSlug;
            return (
              <button
                key={amd.id}
                role="tab"
                aria-selected={isSelected}
                type="button"
                className={`citation-amd-tab citation-amd-tab--${amd.slug} ${isSelected ? 'is-active' : ''}`}
                onClick={() => {
                  sound.playClick(950, 0.02);
                  setSelectedAmendmentSlug(amd.slug);
                  setSelectedArticleId(amd.articles[0].id);
                }}
              >
                <span>CODEX {amd.roman}</span>
                <span className="tab-pill">{amd.articles.length} ARTS</span>
              </button>
            );
          })}
        </div>

        {/* Article Selector Dropdown / Grid */}
        <div className="citation-selector-row">
          <label htmlFor="citation-article-select" className="citation-label">
            TARGET ARTICLE:
          </label>
          <select
            id="citation-article-select"
            className="citation-select"
            value={currentArticle.id}
            onChange={(e) => {
              sound.playClick(900, 0.02);
              setSelectedArticleId(e.target.value);
            }}
          >
            {currentAmendment.articles.map((art) => (
              <option key={art.id} value={art.id}>
                Article {art.roman} — {art.title} [{art.tag || 'DOCTRINE'}]
              </option>
            ))}
          </select>
        </div>

        {/* Format Selector Tabs */}
        <div className="citation-format-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={format === 'bluebook'}
            className={`citation-format-btn ${format === 'bluebook' ? 'is-active' : ''}`}
            onClick={() => {
              sound.playClick(900, 0.02);
              setFormat('bluebook');
            }}
          >
            Bluebook / Legal
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={format === 'markdown'}
            className={`citation-format-btn ${format === 'markdown' ? 'is-active' : ''}`}
            onClick={() => {
              sound.playClick(950, 0.02);
              setFormat('markdown');
            }}
          >
            Markdown Blockquote
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={format === 'bibtex'}
            className={`citation-format-btn ${format === 'bibtex' ? 'is-active' : ''}`}
            onClick={() => {
              sound.playClick(1000, 0.02);
              setFormat('bibtex');
            }}
          >
            BibTeX Record
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={format === 'permalink'}
            className={`citation-format-btn ${format === 'permalink' ? 'is-active' : ''}`}
            onClick={() => {
              sound.playClick(1050, 0.02);
              setFormat('permalink');
            }}
          >
            Permanent URL
          </button>
        </div>

        {/* Output Box */}
        <div className="citation-output-box">
          <pre className="citation-code">{citationText}</pre>
        </div>

        {/* Article Preview Excerpt */}
        {currentArticle.keyAxiom && (
          <div className="citation-axiom-preview">
            <span className="axiom-preview-label">CANONICAL AXIOM EXCERPT:</span>
            <p className="axiom-preview-text">
              &ldquo;{currentArticle.keyAxiom}&rdquo;
            </p>
          </div>
        )}

        {/* Actions Footer */}
        <div className="amendments-modal-footer">
          <span className="citation-telemetry">
            SERIAL: {currentAmendment.serial} ∕∕ ARTICLE {currentArticle.roman}
          </span>
          <div className="modal-footer-btns">
            <button
              type="button"
              className="amendments-modal-cancel-btn"
              onClick={onClose}
            >
              Close
            </button>
            <button
              type="button"
              className="amendments-modal-copy-btn"
              onClick={handleCopy}
            >
              <span>⧉</span>
              <span>Copy {format.toUpperCase()} Citation</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
