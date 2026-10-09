'use client';

/** [LAYER: UI] AmendmentReader: World-class reading ergonomics, deep permalinks & quote sharing */

import React, { useState } from 'react';
import Link from 'next/link';
import type { Amendment } from '../../domain/amendments';
import { MachineLabel } from '../primitives/MachineLabel';
import { sound } from '../../core/audio';

interface AmendmentReaderProps {
  amendment: Amendment;
  standalone?: boolean;
  searchQuery?: string;
  onToast?: (message: string, icon?: string) => void;
}

export function AmendmentReader({
  amendment,
  standalone = false,
  searchQuery = '',
  onToast,
}: AmendmentReaderProps) {
  const [copyStatus, setCopyStatus] = useState<string>('');
  const isSecond = amendment.slug === '2';

  const cleanQuery = searchQuery.trim().toLowerCase();

  // Filter articles if search query is active
  const filteredArticles = cleanQuery
    ? amendment.articles.filter((art) => {
        return (
          art.title.toLowerCase().includes(cleanQuery) ||
          art.tag?.toLowerCase().includes(cleanQuery) ||
          (art.keyAxiom && art.keyAxiom.toLowerCase().includes(cleanQuery)) ||
          art.paragraphs.some((p) => p.toLowerCase().includes(cleanQuery)) ||
          art.keywords.some((k) => k.toLowerCase().includes(cleanQuery))
        );
      })
    : amendment.articles;

  const copyAmendmentText = async () => {
    sound.playClick(1100, 0.02);
    let fullText = `${amendment.title}\n`;
    if (amendment.subtitle) fullText += `${amendment.subtitle}\n`;
    fullText += `${amendment.date} · ${amendment.status}\n\n`;

    if (amendment.preamble) {
      fullText += amendment.preamble.join('\n\n') + '\n\n';
    }

    amendment.articles.forEach((art) => {
      fullText += `Article ${art.roman} — ${art.title}\n`;
      fullText += art.paragraphs.join('\n\n') + '\n\n';
    });

    if (amendment.ratification) {
      fullText += 'Ratification\n';
      fullText += amendment.ratification.principles.join('\n\n') + '\n\n';
      fullText += `${amendment.ratification.closingInjunction}\n\n`;
      fullText += `${amendment.ratification.signoff}\n`;
    }

    try {
      await navigator.clipboard.writeText(fullText.trim());
      setCopyStatus('AMENDMENT COPIED TO CLIPBOARD');
      onToast?.(`Copied entire text of ${amendment.shortTitle}`, '✓');
      setTimeout(() => setCopyStatus(''), 3000);
    } catch {
      setCopyStatus('FAILED TO COPY');
      setTimeout(() => setCopyStatus(''), 3000);
    }
  };

  const copyPermalink = (articleId: string, articleTitle: string) => {
    sound.playClick(1000, 0.02);
    const url = `${typeof window !== 'undefined' ? window.location.origin : ''}/amendments#${articleId}`;
    navigator.clipboard.writeText(url);
    onToast?.(`Copied permalink for ${articleTitle}`, '🔗');
  };

  const copyAxiomQuote = (axiomText: string) => {
    sound.playClick(1100, 0.02);
    const quote = `"${axiomText}" — HEAV3NS ${amendment.shortTitle}`;
    navigator.clipboard.writeText(quote);
    onToast?.('Axiom quote copied to clipboard', '⧉');
  };

  if (cleanQuery && filteredArticles.length === 0) {
    return null;
  }

  return (
    <article
      id={amendment.id}
      className={`amendment-section ${isSecond ? 'amendment-section--two' : ''}`}
      aria-labelledby={`${amendment.id}-heading`}
    >
      <header className="amendment-section__header">
        <div className="amendment-section__topline">
          <MachineLabel accent={!isSecond} dot prefix={`CODEX // ${amendment.number}`}>
            {amendment.classification}
          </MachineLabel>
          <div className="amendment-telemetry-meta">
            <span className="telemetry-pill">~{amendment.readingTimeMinutes} MIN READ</span>
            <span className="telemetry-pill">{amendment.wordCount} WORDS</span>
            <span className="telemetry-date">{amendment.date} ∕∕ {amendment.status}</span>
          </div>
        </div>

        <h2 id={`${amendment.id}-heading`} className="amendment-section__title">
          {amendment.title}
        </h2>
        <div className="amendment-section__subtitle">
          {amendment.subtitle}
        </div>
      </header>

      {/* Preamble if present and not currently filtering down */}
      {!cleanQuery && amendment.preamble && amendment.preamble.length > 0 && (
        <div className="amendment-preamble" role="region" aria-label={`${amendment.shortTitle} Preamble`}>
          <MachineLabel dot prefix="PREAMBLE">
            INSTITUTIONAL POSITION
          </MachineLabel>
          <div style={{ marginTop: '14px' }}>
            {amendment.preamble.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
        </div>
      )}

      {/* Articles */}
      <div className="amendment-articles">
        {filteredArticles.map((art) => (
          <section
            key={art.id}
            id={art.id}
            className="article-block"
            aria-labelledby={`${art.id}-title`}
          >
            <div className="article-block__head">
              <div className="article-block__title-group">
                <span className="article-block__numeral">Article {art.roman}</span>
                <span style={{ color: 'var(--ash)' }}>—</span>
                <h3 id={`${art.id}-title`} className="article-block__title">
                  {art.title}
                </h3>
                {/* Permallink Anchor Button */}
                <button
                  type="button"
                  className="article-anchor-btn"
                  onClick={() => copyPermalink(art.id, `Article ${art.roman}: ${art.title}`)}
                  title={`Copy permanent link to Article ${art.roman}`}
                  aria-label={`Copy permanent link to Article ${art.roman}: ${art.title}`}
                >
                  <span className="anchor-hash">#</span>
                  <span className="anchor-tooltip">Copy Link</span>
                </button>
              </div>
              {art.tag && <span className="article-block__tag">[{art.tag}]</span>}
            </div>

            <div className="article-block__body">
              {art.paragraphs.map((p, pIdx) => {
                const isKeyAxiom = art.keyAxiom && p.trim() === art.keyAxiom.trim();
                if (isKeyAxiom) {
                  return (
                    <div key={pIdx} className="article-axiom-wrapper">
                      <blockquote className="article-block__axiom">
                        {p}
                      </blockquote>
                      <button
                        type="button"
                        className="axiom-copy-chip"
                        onClick={() => copyAxiomQuote(p)}
                        title="Copy axiom quotation"
                        aria-label="Copy axiom quotation"
                      >
                        <span>⧉</span>
                        <span>COPY AXIOM</span>
                      </button>
                    </div>
                  );
                }
                return <p key={pIdx}>{p}</p>;
              })}
            </div>
          </section>
        ))}
      </div>

      {/* Ratification Clause (shown when not filtering) */}
      {!cleanQuery && amendment.ratification && (
        <div className="amendment-ratification">
          <span className="amendment-ratification__label">
            RATIFICATION & INSTITUTIONAL RECORD
          </span>
          {amendment.ratification.principles.map((pr, prIdx) => (
            <p key={prIdx}>{pr}</p>
          ))}
          <div className="amendment-ratification__injunction">
            {amendment.ratification.closingInjunction}
          </div>
          <div className="amendment-ratification__signoff">
            {amendment.ratification.signoff}
          </div>
        </div>
      )}

      {/* Tools / Action Bar */}
      <div className="amendment-tools">
        <button
          type="button"
          className="amendment-copy-btn"
          onClick={copyAmendmentText}
          aria-label={`Copy verbatim text of ${amendment.shortTitle}`}
        >
          <span>{copyStatus ? '✓' : '⧉'}</span>
          <span>{copyStatus || `COPY ${amendment.shortTitle.toUpperCase()} TEXT`}</span>
        </button>

        {standalone ? (
          <Link
            href="/amendments"
            className="amendment-copy-btn"
            style={{ textDecoration: 'none' }}
          >
            ← ALL AMENDMENTS
          </Link>
        ) : (
          <Link
            href={`/amendments/${amendment.slug}`}
            className="amendment-copy-btn"
            style={{ textDecoration: 'none' }}
          >
            STANDALONE VIEW →
          </Link>
        )}
      </div>
    </article>
  );
}
