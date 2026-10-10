'use client';

/** [LAYER: UI] AmendmentReader: World-class reading ergonomics, deep permalinks & quote sharing */

import React, { useState } from 'react';
import Link from 'next/link';
import type { Amendment, AmendmentArticle } from '../../domain/amendments';
import { MachineLabel } from '../primitives/MachineLabel';
import { sound } from '../../core/audio';

interface AmendmentReaderProps {
  amendment: Amendment;
  standalone?: boolean;
  searchQuery?: string;
  onToast?: (message: string, icon?: string) => void;
  onOpenCitation?: (article: AmendmentArticle) => void;
}

function highlightMatch(text: string, query: string): React.ReactNode {
  const clean = query.trim();
  if (!clean) return text;
  try {
    const regex = new RegExp(`(${clean.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
    const parts = text.split(regex);
    return parts.map((part, i) =>
      regex.test(part) ? (
        <mark key={i} className="doctrine-search-highlight">
          {part}
        </mark>
      ) : (
        part
      )
    );
  } catch {
    return text;
  }
}

export function AmendmentReader({
  amendment,
  standalone = false,
  searchQuery = '',
  onToast,
  onOpenCitation,
}: AmendmentReaderProps) {
  const [copyStatus, setCopyStatus] = useState<string>('');
  const isSecond = amendment.slug === '2';
  const isThird = amendment.slug === '3';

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
      className={`amendment-section ${isSecond ? 'amendment-section--two' : ''} ${isThird ? 'amendment-section--three' : ''}`}
      aria-labelledby={`${amendment.id}-heading`}
    >
      <header className="amendment-section__header">
        <div className="amendment-section__topline">
          <MachineLabel accent={!isSecond && !isThird} dot prefix={`CODEX // ${amendment.number}`}>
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
                  {highlightMatch(art.title, searchQuery)}
                </h3>
                {/* Permalink Anchor Button */}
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
                {/* Inline Citation Generator Trigger */}
                <button
                  type="button"
                  className="article-cite-btn"
                  onClick={() => {
                    sound.playClick(1000, 0.02);
                    onOpenCitation?.(art);
                  }}
                  title={`Generate citation for Article ${art.roman}`}
                  aria-label={`Generate citation for Article ${art.roman}: ${art.title}`}
                >
                  <span className="cite-icon">⚖</span>
                  <span className="cite-label">CITE</span>
                </button>
                {/* In-Context MAJO Consultation Action */}
                <Link
                  href={`/majo?q=${encodeURIComponent(`Explain Amendment ${amendment.number} Article ${art.roman} (${art.title}) in the HEAV3NS governing codex.`)}`}
                  className="article-cite-btn article-action-chip--majo"
                  onClick={() => sound.playClick(1200, 0.02)}
                  title={`Ask MAJO AI about Article ${art.roman}`}
                  style={{ textDecoration: 'none' }}
                >
                  <span className="cite-icon">✦</span>
                  <span className="cite-label">ASK MAJO</span>
                </Link>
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
                        {highlightMatch(p, searchQuery)}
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
                return <p key={pIdx}>{highlightMatch(p, searchQuery)}</p>;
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

        <Link
          href={`/majo?q=${encodeURIComponent(`Explain ${amendment.title} (${amendment.shortTitle}) and why it was adopted into HEAV3NS doctrine.`)}`}
          className="amendment-copy-btn article-action-chip--majo"
          style={{ textDecoration: 'none' }}
          onClick={() => sound.playClick(1200, 0.02)}
          title={`Consult MAJO AI about ${amendment.shortTitle}`}
        >
          <span>✦</span>
          <span>ASK MAJO ABOUT {amendment.shortTitle.toUpperCase()}</span>
        </Link>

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
