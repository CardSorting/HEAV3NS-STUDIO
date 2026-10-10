'use client';

/** [LAYER: UI] Traditional SEO Searchable Footer for HEAV3NS.
 * Provides a crawlable, multi-column sitemap directory with real-time route filtering,
 * category scoping chips, mobile-responsive accordions, telemetry status, and Schema.org JSON-LD.
 */

import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import Link from 'next/link';
import {
  SITE_DIRECTORY,
  ALL_DIRECTORY_LINKS,
  generateSiteNavigationJsonLd,
  type DirectoryCategoryKey,
  type DirectoryLink,
} from '../../domain/site-directory';
import { sound } from '../../core/audio';

export function SiteFooter() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | DirectoryCategoryKey>('all');
  const [openMobileCategories, setOpenMobileCategories] = useState<Record<DirectoryCategoryKey, boolean>>({
    compositions: true,
    software: false,
    doctrine: false,
    cinematics: false,
    origins: false,
  });
  const [currentTime, setCurrentTime] = useState('21:00:00 MST');
  const searchInputRef = useRef<HTMLInputElement>(null);

  // Live MST clock updater
  useEffect(() => {
    function updateClock() {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-US', {
        timeZone: 'America/Denver',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
      setCurrentTime(`${timeStr} MST`);
    }
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Global keyboard shortcut: Press '/' to focus directory search
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === '/' && document.activeElement !== searchInputRef.current) {
        const target = e.target as HTMLElement;
        const isInput =
          target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable;
        if (!isInput) {
          e.preventDefault();
          searchInputRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          searchInputRef.current?.focus();
        }
      } else if (e.key === 'Escape' && document.activeElement === searchInputRef.current) {
        setSearchQuery('');
        searchInputRef.current?.blur();
      }
    }
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Smooth back-to-top handler
  const handleScrollToTop = useCallback(() => {
    sound.playClick(1100, 0.02);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Filter links based on search query and selected category
  const filteredLinks = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ALL_DIRECTORY_LINKS.filter((link) => {
      // Category match
      if (selectedCategory !== 'all' && link.category !== selectedCategory) {
        return false;
      }
      // Query match
      if (!q) return true;
      return (
        link.title.toLowerCase().includes(q) ||
        link.desc.toLowerCase().includes(q) ||
        link.href.toLowerCase().includes(q) ||
        (link.badge && link.badge.toLowerCase().includes(q)) ||
        link.keywords.some((kw) => kw.toLowerCase().includes(q))
      );
    });
  }, [searchQuery, selectedCategory]);

  const filteredLinksSet = useMemo(() => {
    return new Set(filteredLinks.map((l) => l.id));
  }, [filteredLinks]);

  // Highlight search matching text in titles/descriptions
  const highlightMatch = useCallback(
    (text: string, query: string) => {
      const q = query.trim();
      if (!q) return text;
      const parts = text.split(new RegExp(`(${q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'));
      return parts.map((part, index) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark key={index} className="site-footer__highlight">
            {part}
          </mark>
        ) : (
          part
        )
      );
    },
    []
  );

  // Toggle mobile accordion
  const toggleMobileCategory = (catId: DirectoryCategoryKey) => {
    sound.playClick(950, 0.015);
    setOpenMobileCategories((prev) => ({
      ...prev,
      [catId]: !prev[catId],
    }));
  };

  const handleCategoryChipClick = (catKey: 'all' | DirectoryCategoryKey) => {
    sound.playClick(1000, 0.02);
    setSelectedCategory(catKey);
  };

  const handleClearSearch = () => {
    sound.playClick(900, 0.02);
    setSearchQuery('');
    setSelectedCategory('all');
    searchInputRef.current?.focus();
  };

  // Structured Data JSON-LD
  const jsonLd = useMemo(() => generateSiteNavigationJsonLd(), []);

  return (
    <footer
      id="site-footer"
      className="site-footer"
      role="contentinfo"
      aria-label="HEAV3NS Complete Site Directory and System Index"
    >
      {/* Schema.org Structured Data for SEO Sitelinks */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLd }}
      />

      <div className="site-footer__inner">
        {/* =========================================================================
            1. BRAND, TELEMETRY & BACK TO TOP RAIL
            ========================================================================= */}
        <div className="site-footer__masthead">
          <div className="site-footer__brand-group">
            <Link
              href="/"
              className="site-footer__brand-link"
              aria-label="Return to HEAV3NS home surface"
              onClick={() => sound.playClick(900, 0.02)}
            >
              HEAV<span>3</span>NS
            </Link>
            <span className="site-footer__brand-pill">EXPERIMENTAL MEDIA LAB</span>
          </div>

          <div className="site-footer__telemetry">
            <span className="site-footer__telemetry-pulse" aria-hidden="true" />
            <span>SLC, UTAH // 37°46&apos;29&quot;N 122°25&apos;10&quot;W // 432.00 MHz</span>
          </div>

          <button
            type="button"
            className="site-footer__back-to-top"
            onClick={handleScrollToTop}
            aria-label="Scroll back to top of page"
          >
            <span>BACK TO TOP</span>
            <span aria-hidden="true">↑</span>
          </button>
        </div>

        {/* =========================================================================
            2. SEARCH & DIRECTORY FILTER COCKPIT (Ergonomic Searchable Footer)
            ========================================================================= */}
        <div className="site-footer__cockpit">
          <div className="site-footer__search-row">
            <div className="site-footer__search-box">
              <span className="site-footer__search-icon" aria-hidden="true">
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
              </span>
              <input
                ref={searchInputRef}
                type="search"
                className="site-footer__search-input"
                aria-label="Search directory and layered links"
                placeholder="Filter 37 layered routes, software, doctrines & lab artifacts... (/ to focus)"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              <div className="site-footer__search-tools">
                {searchQuery && (
                  <button
                    type="button"
                    className="site-footer__search-clear"
                    onClick={handleClearSearch}
                    aria-label="Clear search query"
                    title="Clear filter (Esc)"
                  >
                    ✕
                  </button>
                )}
                <kbd className="site-footer__search-kbd" title="Press / anywhere to focus">
                  /
                </kbd>
              </div>
            </div>

            <div className="site-footer__search-meta">
              <span className="site-footer__match-count" aria-live="polite">
                SHOWING <strong>{filteredLinks.length}</strong> OF {ALL_DIRECTORY_LINKS.length} NODES
              </span>
            </div>
          </div>

          {/* Quick-filter Category Pills */}
          <div className="site-footer__filter-chips" role="group" aria-label="Directory Category Filters">
            <button
              type="button"
              className={`site-footer__filter-chip ${selectedCategory === 'all' ? 'is-active' : ''}`}
              onClick={() => handleCategoryChipClick('all')}
              aria-pressed={selectedCategory === 'all'}
            >
              <span>ALL LAYERS</span>
              <span className="site-footer__filter-chip-count">({ALL_DIRECTORY_LINKS.length})</span>
            </button>
            {SITE_DIRECTORY.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`site-footer__filter-chip ${selectedCategory === cat.id ? 'is-active' : ''}`}
                onClick={() => handleCategoryChipClick(cat.id)}
                aria-pressed={selectedCategory === cat.id}
              >
                <span>{cat.name.toUpperCase()}</span>
                <span className="site-footer__filter-chip-count">({cat.links.length})</span>
              </button>
            ))}
          </div>
        </div>

        {/* =========================================================================
            3. MULTI-COLUMN LAYERED DIRECTORY GRID
            ========================================================================= */}
        <div className="site-footer__grid" role="region" aria-label="Layered Site Sitemap">
          {filteredLinks.length === 0 ? (
            <div className="site-footer__empty">
              <div className="site-footer__empty-title">NO DIRECTORY NODES MATCHED</div>
              <p className="site-footer__empty-desc">
                No active routes, doctrines, or artifacts match your query &ldquo;{searchQuery}&rdquo;.
              </p>
              <button type="button" className="site-footer__empty-btn" onClick={handleClearSearch}>
                RESET SEARCH FILTERS
              </button>
            </div>
          ) : (
            SITE_DIRECTORY.map((cat) => {
              const categoryFilteredLinks = cat.links.filter((l) => filteredLinksSet.has(l.id));
              const hasMatches = categoryFilteredLinks.length > 0;
              const isMobileOpen = Boolean(searchQuery.trim()) || openMobileCategories[cat.id];

              if (!hasMatches && selectedCategory === cat.id) {
                return null;
              }

              return (
                <div
                  key={cat.id}
                  className={`site-footer__col ${!hasMatches ? 'is-dimmed' : ''} ${isMobileOpen ? 'is-open' : ''}`}
                >
                  <div className="site-footer__col-header">
                    <button
                      type="button"
                      className="site-footer__col-toggle"
                      onClick={() => toggleMobileCategory(cat.id)}
                      aria-expanded={isMobileOpen}
                      aria-controls={`footer-cat-${cat.id}`}
                    >
                      <div className="site-footer__col-title-wrap">
                        <span className="site-footer__col-roman">{cat.roman}</span>
                        <h3 className="site-footer__col-title">{cat.name}</h3>
                      </div>
                      <span className="site-footer__col-chevron" aria-hidden="true">
                        ▾
                      </span>
                    </button>
                    <span className="site-footer__col-subtitle">{cat.subtitle}</span>
                  </div>

                  <nav
                    id={`footer-cat-${cat.id}`}
                    className="site-footer__links-nav"
                    aria-label={`${cat.name} Navigation`}
                  >
                    <ul className="site-footer__link-list" role="list">
                      {categoryFilteredLinks.map((link: DirectoryLink) => (
                        <li key={link.id} className="site-footer__link-item">
                          <Link
                            href={link.href}
                            className="site-footer__link"
                            title={`${link.title} — ${link.desc}`}
                            onClick={() => sound.playClick(1020, 0.015)}
                          >
                            <div className="site-footer__link-head">
                              <span className="site-footer__link-title">
                                {highlightMatch(link.title, searchQuery)}
                                <span className="site-footer__link-arrow" aria-hidden="true">
                                  ↗
                                </span>
                              </span>
                              {link.badge && (
                                <span className="site-footer__link-badge">
                                  {highlightMatch(link.badge, searchQuery)}
                                </span>
                              )}
                            </div>
                            <p className="site-footer__link-desc">
                              {highlightMatch(link.desc, searchQuery)}
                            </p>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </nav>
                </div>
              );
            })
          )}
        </div>

        {/* =========================================================================
            4. BOTTOM UTILITY, SOVEREIGNTY & STATUS BAR
            ========================================================================= */}
        <div className="site-footer__bottom">
          <div className="site-footer__legal">
            <span className="site-footer__copyright">
              © 2026 HEAV3NS. SOVEREIGN ARTIFACT SUBSTRATE.
            </span>
            <span className="site-footer__tagline">
              WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.
            </span>
          </div>

          <div className="site-footer__status-cluster">
            <div className="site-footer__status-badge" title="Live Local Substrate Time">
              <span className="site-footer__status-dot" aria-hidden="true" />
              <span>{currentTime}</span>
            </div>
            <div className="site-footer__status-badge" title="Decentralized Substrate Node Status">
              <span>SUBSTRATE V2.0.2 // STABLE</span>
            </div>
          </div>

          <div className="site-footer__fast-jumps" aria-label="Key Destination Jump Links">
            <Link
              href="/manifesto"
              className="site-footer__fast-link"
              onClick={() => sound.playClick(1000, 0.02)}
            >
              MANIFESTO
            </Link>
            <Link
              href="/code"
              className="site-footer__fast-link"
              onClick={() => sound.playClick(1000, 0.02)}
            >
              CODE
            </Link>
            <Link
              href="/amendments"
              className="site-footer__fast-link"
              onClick={() => sound.playClick(1000, 0.02)}
            >
              AMENDMENTS
            </Link>
            <Link
              href="/charter"
              className="site-footer__fast-link"
              onClick={() => sound.playClick(1000, 0.02)}
            >
              CHARTER
            </Link>
            <Link
              href="/contact"
              className="site-footer__fast-link"
              onClick={() => sound.playClick(1000, 0.02)}
            >
              CONTACT
            </Link>
            <a
              href="https://discord.gg/ua5UUXZTyz"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__fast-link"
              onClick={() => sound.playClick(1000, 0.02)}
              title="Join HEAV3NS Community Swarm"
            >
              DISCORD<span>↗</span>
            </a>
            <a
              href="https://x.com/HEAV3NSAI"
              target="_blank"
              rel="noopener noreferrer"
              className="site-footer__fast-link"
              onClick={() => sound.playClick(1000, 0.02)}
              title="Official X Channel"
            >
              X.COM<span>↗</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
