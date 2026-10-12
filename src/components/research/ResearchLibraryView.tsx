'use client';

/** [LAYER: UI] ResearchLibraryView:
 * Comprehensive Working Papers Catalog & Series Archive.
 * Mirrors Apple Machine Learning Research, OpenAI Publications, and Stripe Press.
 */

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import {
  INTENT_DRIVEN_DEVELOPMENT_PAPER,
  BROCWIN_ENVIRONMENT_PAPER,
  RESEARCH_PAPERS_REGISTRY,
  FORTHCOMING_RESEARCH_PAPERS,
  type ResearchPaper,
  type ForthcomingPaper,
} from '../../domain/research-papers';
import { ArchivalBadge } from '../primitives/ArchivalBadge';
import { sound } from '../../core/audio';

interface ResearchLibraryViewProps {
  onSelectPaper: (paperId: string) => void;
  onOpenCitation: (paper: ResearchPaper) => void;
  onDownloadDocx: () => void;
}

type LibraryFilterCategory = 'all' | 'fabrication' | 'systems' | 'hardtech' | 'governance';

export function ResearchLibraryView({
  onSelectPaper,
  onOpenCitation,
  onDownloadDocx,
}: ResearchLibraryViewProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<LibraryFilterCategory>('all');
  const [showAbstractPreview, setShowAbstractPreview] = useState(true);

  // Filter papers
  const matchesSearch = (text: string) => {
    if (!searchQuery.trim()) return true;
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  };

  const filteredRatified = useMemo(() => {
    return RESEARCH_PAPERS_REGISTRY.filter((p) => {
      if (selectedCategory === 'fabrication' && p.id !== 'wp-001') return false;
      if (selectedCategory === 'systems' && p.id !== 'wp-002') return false;
      if (selectedCategory === 'hardtech' || selectedCategory === 'governance') return false;

      return (
        matchesSearch(p.title) ||
        matchesSearch(p.subtitle) ||
        matchesSearch(p.abstract) ||
        matchesSearch(p.serial) ||
        p.keywords.some((k) => matchesSearch(k))
      );
    });
  }, [searchQuery, selectedCategory]);

  const filteredForthcoming = useMemo(() => {
    return FORTHCOMING_RESEARCH_PAPERS.filter((fp) => {
      // Category check
      if (selectedCategory === 'fabrication') return false;
      if (selectedCategory === 'systems' && !fp.tag.includes('SYSTEMS')) return false;
      if (selectedCategory === 'hardtech' && !fp.tag.includes('HARD TECH')) return false;
      if (selectedCategory === 'governance' && !fp.tag.includes('GOVERNANCE')) return false;

      // Query check
      return (
        matchesSearch(fp.title) ||
        matchesSearch(fp.subtitle) ||
        matchesSearch(fp.abstractPreview) ||
        matchesSearch(fp.serial) ||
        matchesSearch(fp.tag)
      );
    });
  }, [searchQuery, selectedCategory]);

  return (
    <section className="research-library-surface" aria-label="Working Papers Library">
      {/* Cockpit Search & Filter Header */}
      <div className="library-cockpit-bar">
        <div className="library-search-box">
          <span className="library-search-icon" aria-hidden="true">
            🔍
          </span>
          <input
            type="search"
            className="library-search-input"
            placeholder="Search papers by title, abstract, keyword, or serial..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          {searchQuery && (
            <button
              type="button"
              className="library-search-clear"
              onClick={() => {
                sound.playClick(900, 0.02);
                setSearchQuery('');
              }}
            >
              ✕
            </button>
          )}
        </div>

        {/* Category Pills */}
        <div className="library-filter-pills" role="group" aria-label="Filter by Topic">
          {(
            [
              ['all', 'All Dispatches (4)'],
              ['fabrication', 'Computational Fabrication (1)'],
              ['systems', 'Systems Architecture (1)'],
              ['hardtech', 'Hard Tech & Press (1)'],
              ['governance', 'ACI & Governance (1)'],
            ] as const
          ).map(([catKey, label]) => {
            const isActive = selectedCategory === catKey;
            return (
              <button
                key={catKey}
                type="button"
                className={`library-filter-pill ${isActive ? 'library-filter-pill--active' : ''}`}
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setSelectedCategory(catKey);
                }}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Ratified Working Papers */}
      {filteredRatified.map((paperItem) => (
        <div
          key={paperItem.id}
          className="featured-paper-card"
          style={paperItem.id === 'wp-002' ? { borderLeft: '3px solid var(--cyan)' } : {}}
        >
          <div className="featured-paper-ribbon">
            <span style={paperItem.id === 'wp-002' ? { color: 'var(--cyan)' } : {}}>
              {paperItem.serial} // {paperItem.status.toUpperCase()}
            </span>
            <span className="featured-status-pill">AVAILABLE TO READ & CITE</span>
          </div>

          <div className="featured-paper-content">
            <div className="featured-paper-header">
              <div className="featured-paper-meta-cluster">
                <span className="research-pill research-pill--accent">{paperItem.serial}</span>
                <span className="research-pill">{paperItem.version}</span>
                <span className="research-pill">{paperItem.date}</span>
                <span className="research-pill">~{paperItem.readingTimeMinutes} MIN READ</span>
                <span className="research-pill">{paperItem.fileSize}</span>
              </div>
              <ArchivalBadge
                serial={`WP-2026-${paperItem.serial}`}
                classification={paperItem.classification}
                variant="barcode"
              />
            </div>

            <h3 className="featured-paper-title">{paperItem.title}</h3>
            <div className="featured-paper-subtitle">{paperItem.subtitle}</div>
            <p className="featured-paper-scope">“{paperItem.scopeNote}”</p>

            {showAbstractPreview && (
              <div className="featured-paper-abstract">
                <strong>ABSTRACT:</strong> {paperItem.abstract}
              </div>
            )}

            <div className="featured-paper-keywords">
              <span className="keywords-label">INDEX TERMS:</span>
              {paperItem.keywords.map((k) => (
                <span key={k} className="keyword-tag">
                  {k}
                </span>
              ))}
            </div>

            <div className="featured-paper-actions">
              <button
                type="button"
                className="research-action-btn research-action-btn--primary"
                onClick={() => {
                  sound.playClick(1150, 0.02);
                  onSelectPaper(paperItem.id);
                }}
              >
                <span>📄 Read Full Paper</span>
                <span className="btn-badge">READER</span>
              </button>

              {paperItem.id === 'wp-001' ? (
                <button
                  type="button"
                  className="research-action-btn"
                  onClick={onDownloadDocx}
                >
                  <span>📥 Download DOCX</span>
                  <span className="btn-badge">ORIGINAL</span>
                </button>
              ) : (
                <a
                  href="/downloads/01-environment-as-executable-artifact.pdf"
                  download="01-environment-as-executable-artifact.pdf"
                  className="research-action-btn"
                  onClick={() => sound.playClick(1100, 0.02)}
                >
                  <span>📥 Download PDF</span>
                  <span className="btn-badge">134 KB</span>
                </a>
              )}

              <button
                type="button"
                className="research-action-btn"
                onClick={() => {
                  sound.playClick(1100, 0.02);
                  onOpenCitation(paperItem);
                }}
              >
                <span>📋 Cite Paper</span>
                <span className="btn-badge">BIBTEX</span>
              </button>

              <button
                type="button"
                className="research-action-btn"
                onClick={() => {
                  sound.playClick(1000, 0.02);
                  setShowAbstractPreview((p) => !p);
                }}
              >
                <span>{showAbstractPreview ? 'Hide Abstract' : 'Show Abstract'}</span>
              </button>
            </div>
          </div>
        </div>
      ))}

      {/* Series Registry Section */}
      <div className="library-section-heading">
        <h4>HEAV3NS Working Papers Pipeline & Forthcoming Dispatches</h4>
        <span className="research-pill">ACTIVE RESEARCH REGISTRY</span>
      </div>

      <div className="library-papers-grid">
        {filteredForthcoming.map((fp) => (
          <div key={fp.serial} className="library-card">
            <div className="library-card-header">
              <span className="library-card-serial">{fp.serial}</span>
              <span className="library-card-status">{fp.status}</span>
            </div>

            <h4 className="library-card-title">{fp.title}</h4>
            <div className="library-card-subtitle">{fp.subtitle}</div>
            <p className="library-card-preview">{fp.abstractPreview}</p>

            <div className="library-card-footer">
              <span className="research-pill">{fp.tag}</span>
              <Link
                href="/contact"
                className="library-inquire-link"
                onClick={() => sound.playClick(1050, 0.02)}
              >
                Inquire Dispatch →
              </Link>
            </div>
          </div>
        ))}
      </div>

      {/* Peer Inquiry Callout */}
      <div className="library-inquiry-banner">
        <div>
          <h4>Independent Peer Review & Repository Inspection</h4>
          <p>
            HEAV3NS encourages sovereign engineers, model researchers, and independent scholars to review
            working paper manuscripts, fork verification test suites, and submit archival critiques.
          </p>
        </div>
        <div style={{ display: 'flex', gap: 10 }}>
          <Link
            href="/contact"
            className="research-action-btn research-action-btn--primary"
            onClick={() => sound.playClick(1100, 0.02)}
          >
            Submit Research Inquiry
          </Link>
        </div>
      </div>
    </section>
  );
}
