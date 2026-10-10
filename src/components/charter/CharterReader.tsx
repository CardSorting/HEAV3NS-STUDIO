'use client';

/** [LAYER: UI] CharterReader: Article renderer with permalinks, copy actions, citation triggers, and linear next/prev pagination */

import React, { useState } from 'react';
import Link from 'next/link';
import type { CharterArticle } from '../../domain/charter';
import { CHARTER_ARTICLES } from '../../domain/charter';
import { MachineLabel } from '../primitives/MachineLabel';
import { sound } from '../../core/audio';

interface CharterReaderProps {
  articles: CharterArticle[];
  searchQuery?: string;
  onToast?: (message: string, icon?: string) => void;
  onOpenCitation?: (article: CharterArticle) => void;
  onScrollTo?: (id: string) => void;
}

export function CharterReader({
  articles,
  searchQuery = '',
  onToast,
  onOpenCitation,
  onScrollTo,
}: CharterReaderProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const cleanQuery = searchQuery.trim().toLowerCase();

  const highlightMatch = (text: string) => {
    if (!cleanQuery) return text;
    const parts = text.split(new RegExp(`(${cleanQuery})`, 'gi'));
    return parts.map((part, i) =>
      part.toLowerCase() === cleanQuery ? (
        <mark key={i} className="doctrine-search-highlight">
          {part}
        </mark>
      ) : (
        part
      )
    );
  };

  const copyPermalink = (article: CharterArticle) => {
    sound.playClick(1000, 0.02);
    const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/charter#${article.id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(article.id);
    onToast?.(`Copied permalink for Article ${article.roman}: ${article.title}`, '🔗');
    setTimeout(() => setCopiedId(null), 2500);
  };

  const copyAxiomQuote = (axiomText: string, articleTitle: string) => {
    sound.playClick(1100, 0.02);
    const quote = `"${axiomText}" — HEAV3NS Charter (${articleTitle})`;
    navigator.clipboard.writeText(quote);
    onToast?.('Axiom quote copied to clipboard', '⧉');
  };

  const copyArticleText = async (article: CharterArticle) => {
    sound.playClick(1050, 0.02);
    let fullText = `Article ${article.roman} — ${article.title}\n`;
    fullText += `${article.tag}\n\n`;
    fullText += article.paragraphs.join('\n\n') + '\n\n';

    if (article.listItems && article.listItems.length > 0) {
      fullText += article.listItems.map((item, idx) => `${idx + 1}. ${item}`).join('\n') + '\n\n';
    }

    if (article.paragraphsAfter && article.paragraphsAfter.length > 0) {
      fullText += article.paragraphsAfter.join('\n\n') + '\n\n';
    }

    if (article.keyAxiom) {
      fullText += `Axiom: ${article.keyAxiom}\n\n`;
    }

    if (article.closingNote) {
      fullText += `${article.closingNote}\n`;
    }

    try {
      await navigator.clipboard.writeText(fullText.trim());
      onToast?.(`Copied Article ${article.roman} text to clipboard`, '✓');
    } catch {
      onToast?.('Failed to copy', '✕');
    }
  };

  if (articles.length === 0) {
    return (
      <div className="doctrine-empty-state">
        <span className="empty-state-icon">⌕</span>
        <h3>NO MATCHING CHARTER ARTICLES</h3>
        <p>No articles matched your filter or search query "{searchQuery}".</p>
      </div>
    );
  }

  return (
    <div className="charter-articles-feed">
      {articles.map((article, index) => {
        const isPartnership = article.category === 'partnerships';
        const isArtistPolicy = article.category === 'artist-policy';

        // Calculate global previous and next article in the complete 10-article charter
        const globalIdx = CHARTER_ARTICLES.findIndex((a) => a.id === article.id);
        const prevArticle = globalIdx > 0 ? CHARTER_ARTICLES[globalIdx - 1] : null;
        const nextArticle =
          globalIdx < CHARTER_ARTICLES.length - 1
            ? CHARTER_ARTICLES[globalIdx + 1]
            : null;

        // Estimated word count
        const wordCount =
          article.paragraphs.join(' ').split(/\s+/).length +
          (article.listItems ? article.listItems.join(' ').split(/\s+/).length : 0);

        return (
          <article
            key={article.id}
            id={article.id}
            className={`charter-article-card ${
              isPartnership ? 'charter-article-card--partnership' : ''
            } ${isArtistPolicy ? 'charter-article-card--artist-policy' : ''}`}
            aria-labelledby={`${article.id}-heading`}
          >
            {/* Article Top Bar */}
            <div className="charter-article-card__topline">
              <div className="topline-left">
                <MachineLabel
                  accent={isPartnership}
                  dot
                  prefix={`ARTICLE // ${article.roman}`}
                >
                  {article.tag}
                </MachineLabel>
                <span className="article-telemetry-badge">
                  ~{Math.max(1, Math.round(wordCount / 180))} MIN READ · {wordCount} WORDS
                </span>
              </div>

              <div className="topline-actions">
                <Link
                  href={`/majo?q=${encodeURIComponent(`Explain Charter Article ${article.roman} (${article.title}) in the HEAV3NS Charter and how it governs participants.`)}`}
                  className="article-action-btn article-action-btn--majo"
                  title={`Ask MAJO AI to explain Article ${article.roman}`}
                  onClick={() => sound.playClick(1200, 0.02)}
                >
                  <span>ASK MAJO ✦</span>
                </Link>
                <button
                  type="button"
                  className="article-action-btn"
                  onClick={() => copyPermalink(article)}
                  title="Copy direct permalink"
                  aria-label={`Copy permalink for Article ${article.roman}`}
                >
                  <span>{copiedId === article.id ? 'COPIED 🔗' : 'LINK 🔗'}</span>
                </button>
                <button
                  type="button"
                  className="article-action-btn"
                  onClick={() => onOpenCitation?.(article)}
                  title="Generate legal citation"
                  aria-label={`Generate citation for Article ${article.roman}`}
                >
                  <span>CITE ⚖️</span>
                </button>
                <button
                  type="button"
                  className="article-action-btn"
                  onClick={() => copyArticleText(article)}
                  title="Copy full text of this article"
                  aria-label={`Copy text of Article ${article.roman}`}
                >
                  <span>COPY TXT ⧉</span>
                </button>
              </div>
            </div>

            {/* Article Title with Direct Anchor Hover */}
            <h2 id={`${article.id}-heading`} className="charter-article-card__title">
              <a
                href={`#${article.id}`}
                className="article-heading-anchor"
                onClick={(e) => {
                  e.preventDefault();
                  copyPermalink(article);
                  onScrollTo?.(article.id);
                }}
                title="Click to copy section permalink"
              >
                <span className="article-roman">{article.roman}.</span> {highlightMatch(article.title)}
                <span className="anchor-hash-symbol">#</span>
              </a>
            </h2>

            {/* Article Body Paragraphs */}
            <div className="charter-article-card__prose">
              {article.paragraphs.map((p, idx) => (
                <p key={idx}>{highlightMatch(p)}</p>
              ))}

              {/* List Items if present */}
              {article.listItems && article.listItems.length > 0 && (
                <ul className="charter-article-list">
                  {article.listItems.map((li, idx) => (
                    <li key={idx}>
                      <span className="list-bullet-num">
                        {article.id === 'article-2-curatorial-sovereignty' ||
                        article.id === 'article-9-access-suspension-and-removal'
                          ? `${idx + 1}.`
                          : '—'}
                      </span>
                      <span className="list-bullet-text">{highlightMatch(li)}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Post-list Paragraphs if present */}
              {article.paragraphsAfter && article.paragraphsAfter.length > 0 && (
                <div className="charter-article-prose-after">
                  {article.paragraphsAfter.map((p, idx) => (
                    <p key={idx}>{highlightMatch(p)}</p>
                  ))}
                </div>
              )}

              {/* Highlighted Key Axiom Plaque */}
              {article.keyAxiom && (
                <blockquote
                  className="charter-article-axiom"
                  onClick={() => article.keyAxiom && copyAxiomQuote(article.keyAxiom, article.title)}
                  title="Click to copy axiom citation"
                >
                  <div className="axiom-tag">CORE PRINCIPLE // BINDING AXIOM</div>
                  <p className="axiom-text">"{highlightMatch(article.keyAxiom)}"</p>
                  <div className="axiom-copy-hint">CLICK TO COPY QUOTE ⧉</div>
                </blockquote>
              )}

              {/* Closing Note if present */}
              {article.closingNote && (
                <p className="charter-article-closing-note">
                  {highlightMatch(article.closingNote)}
                </p>
              )}

              {/* Contextual MAJO Deep-Link Prompt Callouts */}
              {isPartnership && (
                <div style={{ marginTop: '14px' }}>
                  <Link
                    href={`/majo?q=${encodeURIComponent('How does HEAV3NS ensure commercial independence from corporate sponsors under Charter Article VII?')}`}
                    className="doctrine-majo-consult-pill"
                    onClick={() => sound.playClick(1200, 0.02)}
                  >
                    <span className="pill-sigil">✦</span>
                    <span>Consult MAJO: "How does HEAV3NS prevent sponsor interference in curation?"</span>
                    <span className="pill-action">ASK MAJO →</span>
                  </Link>
                </div>
              )}

              {isArtistPolicy && (
                <div style={{ marginTop: '14px' }}>
                  <Link
                    href={`/majo?q=${encodeURIComponent(`Explain artistic sovereignty and computational provenance under Charter Article ${article.roman}.`)}`}
                    className="doctrine-majo-consult-pill"
                    onClick={() => sound.playClick(1200, 0.02)}
                  >
                    <span className="pill-sigil">✦</span>
                    <span>Consult MAJO: "Explain artistic sovereignty & computational provenance"</span>
                    <span className="pill-action">ASK MAJO →</span>
                  </Link>
                </div>
              )}
            </div>

            {/* Linear Next / Previous Article Reading Pagination (GitBook / Apple style) */}
            <nav className="article-pagination" aria-label={`Navigation from Article ${article.roman}`}>
              {prevArticle ? (
                <button
                  type="button"
                  className="pagination-btn pagination-btn--prev"
                  onClick={() => {
                    sound.playClick(900, 0.02);
                    onScrollTo?.(prevArticle.id);
                  }}
                  title={`Go to Article ${prevArticle.roman}: ${prevArticle.title}`}
                >
                  <span className="pagination-sub">← PREVIOUS ARTICLE</span>
                  <span className="pagination-title">
                    Art. {prevArticle.roman}: {prevArticle.shortLabel}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  className="pagination-btn pagination-btn--prev"
                  onClick={() => {
                    sound.playClick(900, 0.02);
                    onScrollTo?.('preamble');
                  }}
                  title="Return to Preamble"
                >
                  <span className="pagination-sub">← PRELIMINARY</span>
                  <span className="pagination-title">Preamble & Conditions</span>
                </button>
              )}

              {nextArticle ? (
                <button
                  type="button"
                  className="pagination-btn pagination-btn--next"
                  onClick={() => {
                    sound.playClick(950, 0.02);
                    onScrollTo?.(nextArticle.id);
                  }}
                  title={`Go to Article ${nextArticle.roman}: ${nextArticle.title}`}
                >
                  <span className="pagination-sub">NEXT ARTICLE →</span>
                  <span className="pagination-title">
                    Art. {nextArticle.roman}: {nextArticle.shortLabel}
                  </span>
                </button>
              ) : (
                <button
                  type="button"
                  className="pagination-btn pagination-btn--next"
                  onClick={() => {
                    sound.playClick(950, 0.02);
                    onScrollTo?.('institutional-covenant');
                  }}
                  title="Jump to The Institutional Covenant"
                >
                  <span className="pagination-sub">CONVERGENCE →</span>
                  <span className="pagination-title">The Institutional Covenant</span>
                </button>
              )}
            </nav>

            {/* Bottom Meta Footer */}
            <footer className="charter-article-card__footer">
              <span className="footer-category">
                CLASSIFICATION: {article.category.toUpperCase().replace('-', ' ')}
              </span>
              <a href={`#${article.id}`} className="footer-anchor">
                #{article.id}
              </a>
            </footer>
          </article>
        );
      })}
    </div>
  );
}
