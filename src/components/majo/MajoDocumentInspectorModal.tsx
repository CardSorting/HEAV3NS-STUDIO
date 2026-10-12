'use client';

/**
 * [LAYER: UI] MAJO v2.0 Modular Documents Inspector.
 * World-class developer and curatorial documentation explorer:
 * - Real-time keyword filter across all sections, axioms, and modules
 * - Module category filter tabs (Canon, Developer Ecosystem, Community, Operating Protocols)
 * - Section-level copy buttons and metadata stats
 * - Raw prompt assembly inspection with word count and token estimation
 * - Operating Context mode switcher (Public, Executive, Research)
 */

import React, { useState, useMemo } from 'react';
import { MajoContextMode, MajoModularDocument } from '../../domain/majo/types';
import { MAJO_MODULAR_DOCUMENTS, getAllModularDocuments, buildMajoSystemPrompt } from '../../domain/majo/documents';
import { sound } from '../../core/audio';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  contextMode: MajoContextMode;
  onContextModeChange: (mode: MajoContextMode) => void;
}

type ModuleFilterCategory = 'all' | 'canon' | 'devrel' | 'community' | 'operations' | 'research';

const MODULE_CATEGORIES: { id: ModuleFilterCategory; label: string; icon: string }[] = [
  { id: 'all', label: 'All Modules (9)', icon: '✦' },
  { id: 'canon', label: 'Constitutional Canon', icon: '📜' },
  { id: 'devrel', label: 'Developer Ecosystem', icon: '💻' },
  { id: 'community', label: 'Community & Activation', icon: '⚡' },
  { id: 'operations', label: 'Operating Protocols', icon: '⚖️' },
  { id: 'research', label: 'Research & Working Papers', icon: '🔬' },
];

export function MajoDocumentInspectorModal({
  isOpen,
  onClose,
  contextMode,
  onContextModeChange,
}: Props) {
  const [activeTab, setActiveTab] = useState<string>('doc_01_core');
  const [showRawPrompt, setShowRawPrompt] = useState<boolean>(false);
  const [copiedPrompt, setCopiedPrompt] = useState<boolean>(false);
  const [copiedSectionIdx, setCopiedSectionIdx] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [categoryFilter, setCategoryFilter] = useState<ModuleFilterCategory>('all');

  // Filter modules by category and query
  const filteredDocs = useMemo(() => {
    const allDocs = getAllModularDocuments();
    return allDocs.filter((doc) => {
      // Category filter
      let matchesCat = true;
      if (categoryFilter === 'canon') {
        matchesCat = ['doc_00_map', 'doc_01_core'].includes(doc.id);
      } else if (categoryFilter === 'devrel') {
        matchesCat = ['doc_05_devrel', 'doc_06_security'].includes(doc.id);
      } else if (categoryFilter === 'community') {
        matchesCat = ['doc_01_core', 'doc_03_operations'].includes(doc.id);
      } else if (categoryFilter === 'operations') {
        matchesCat = ['doc_02_executive', 'doc_04_whitecoat', 'doc_07_standing_instruction'].includes(doc.id);
      } else if (categoryFilter === 'research') {
        matchesCat = doc.id === 'doc_08_research_papers';
      }

      if (!matchesCat) return false;

      // Query filter
      const q = searchQuery.trim().toLowerCase();
      if (!q) return true;

      const titleMatch = doc.title.toLowerCase().includes(q);
      const descMatch = doc.description.toLowerCase().includes(q);
      const secMatch = doc.sections.some(
        (s) => s.heading.toLowerCase().includes(q) || s.body.toLowerCase().includes(q)
      );

      return titleMatch || descMatch || secMatch;
    });
  }, [categoryFilter, searchQuery]);

  // Keep active tab valid
  const currentDoc =
    filteredDocs.find((d) => d.id === activeTab) ||
    filteredDocs[0] ||
    getAllModularDocuments()[1];

  // Assembled prompt
  const assembledPrompt = useMemo(
    () => buildMajoSystemPrompt({ contextMode }),
    [contextMode]
  );
  const wordCount = assembledPrompt.split(/\s+/).filter(Boolean).length;
  const tokenEst = Math.round(wordCount * 1.3);

  if (!isOpen) return null;

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(assembledPrompt);
      setCopiedPrompt(true);
      setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {}
  };

  const handleCopySection = async (body: string, idx: number) => {
    try {
      await navigator.clipboard.writeText(body);
      setCopiedSectionIdx(idx);
      setTimeout(() => setCopiedSectionIdx(null), 2000);
    } catch {}
  };

  // Filter sections within current doc by search query
  const displayedSections = currentDoc
    ? currentDoc.sections.filter((s) => {
        const q = searchQuery.trim().toLowerCase();
        if (!q) return true;
        return s.heading.toLowerCase().includes(q) || s.body.toLowerCase().includes(q);
      })
    : [];

  return (
    <div className="majo-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="majo-modal-card majo-modal-card--wide" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="majo-modal-header">
          <div>
            <div className="majo-modal-subtitle">
              HEAV3NS / MAJO v2.0 / SOVEREIGN ARCHIVAL & DEVREL CODEX
            </div>
            <h2 className="majo-modal-title">Modular System Prompt & Doctrine Inspector</h2>
          </div>
          <button className="majo-modal-close" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        {/* Operating Context & View Switcher */}
        <div className="majo-inspector-mode-bar">
          <span className="majo-inspector-mode-label">ACTIVE CONTEXT:</span>
          <div className="majo-mode-chips">
            <button
              className={`majo-mode-chip ${contextMode === 'public' ? 'majo-mode-chip--active' : ''}`}
              onClick={() => {
                sound.playClick(1000);
                onContextModeChange('public');
              }}
            >
              PUBLIC (Archivist & Activation)
            </button>
            <button
              className={`majo-mode-chip ${contextMode === 'executive' ? 'majo-mode-chip--active' : ''}`}
              onClick={() => {
                sound.playClick(1100);
                onContextModeChange('executive');
              }}
            >
              EXECUTIVE (Canon & Architecture)
            </button>
            <button
              className={`majo-mode-chip ${contextMode === 'research' ? 'majo-mode-chip--active' : ''}`}
              onClick={() => {
                sound.playClick(1200);
                onContextModeChange('research');
              }}
            >
              RESEARCH (Charters & Rigor)
            </button>
          </div>
          <button
            className={`majo-btn-outline ${showRawPrompt ? 'majo-btn-outline--active' : ''}`}
            onClick={() => setShowRawPrompt(!showRawPrompt)}
          >
            {showRawPrompt ? '← Back to Modules' : 'View Assembled Prompt →'}
          </button>
        </div>

        {/* Modal Content Body */}
        {showRawPrompt ? (
          <div className="majo-raw-prompt-view">
            <div className="majo-raw-prompt-toolbar">
              <span className="majo-raw-prompt-stats">
                {wordCount} Words • ~{tokenEst} Tokens • Mode: {contextMode.toUpperCase()}
              </span>
              <button className="majo-btn-secondary" onClick={handleCopyPrompt}>
                {copiedPrompt ? '✓ Copied Full Directive' : 'Copy Full Directive'}
              </button>
            </div>
            <pre className="majo-raw-prompt-content">{assembledPrompt}</pre>
          </div>
        ) : (
          <div className="majo-inspector-body">
            {/* Left sidebar: Filter bar and 8 modules */}
            <div className="majo-inspector-nav">
              {/* Keyword Search */}
              <div className="majo-inspector-search-wrap">
                <input
                  type="text"
                  className="majo-inspector-search-input"
                  placeholder="Filter doctrine..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
                {searchQuery && (
                  <button
                    className="majo-inspector-search-clear"
                    onClick={() => setSearchQuery('')}
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Category Pills */}
              <div className="majo-inspector-cat-pills">
                {MODULE_CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    className={`majo-inspector-cat-pill ${categoryFilter === cat.id ? 'majo-inspector-cat-pill--active' : ''}`}
                    onClick={() => setCategoryFilter(cat.id)}
                  >
                    {cat.icon} {cat.label}
                  </button>
                ))}
              </div>

              {/* Module List */}
              <div className="majo-inspector-doc-list">
                {filteredDocs.length === 0 ? (
                  <div className="majo-inspector-empty">No modules match &quot;{searchQuery}&quot;</div>
                ) : (
                  filteredDocs.map((doc) => {
                    const isLoadedInMode =
                      (contextMode === 'public' &&
                        ['doc_01_core', 'doc_03_operations', 'doc_04_whitecoat', 'doc_05_devrel', 'doc_06_security', 'doc_07_standing_instruction'].includes(doc.id)) ||
                      contextMode === 'executive' ||
                      (contextMode === 'research' &&
                        ['doc_01_core', 'doc_03_operations', 'doc_04_whitecoat', 'doc_07_standing_instruction'].includes(doc.id));

                    const isActive = currentDoc?.id === doc.id;

                    return (
                      <button
                        key={doc.id}
                        className={`majo-inspector-nav-item ${isActive ? 'majo-inspector-nav-item--active' : ''}`}
                        onClick={() => {
                          sound.playClick(1300);
                          setActiveTab(doc.id);
                        }}
                      >
                        <div className="majo-nav-item-top">
                          <span className="majo-nav-number">[{doc.fileNumber}]</span>
                          <span
                            className={`majo-nav-badge ${isLoadedInMode ? 'majo-nav-badge--active' : ''}`}
                          >
                            {isLoadedInMode ? 'INJECTED' : 'UNLOADED'}
                          </span>
                        </div>
                        <div className="majo-nav-title">{doc.title}</div>
                      </button>
                    );
                  })
                )}
              </div>
            </div>

            {/* Right content: Document preview */}
            <div className="majo-inspector-content">
              {currentDoc ? (
                <>
                  <div className="majo-doc-header">
                    <div className="majo-doc-header-tag">
                      MODULE [{currentDoc.fileNumber}] • {currentDoc.date}
                    </div>
                    <h3 className="majo-doc-title">{currentDoc.title}</h3>
                    <p className="majo-doc-desc">{currentDoc.description}</p>
                  </div>

                  <div className="majo-doc-sections">
                    {displayedSections.length === 0 ? (
                      <div className="majo-inspector-empty">
                        No sections match &quot;{searchQuery}&quot; in this module.
                      </div>
                    ) : (
                      displayedSections.map((section, idx) => (
                        <div key={idx} className="majo-doc-section-card">
                          <div className="majo-section-card-header">
                            <h4 className="majo-section-heading">§ {section.heading}</h4>
                            <button
                              className="majo-section-copy-btn"
                              onClick={() => handleCopySection(section.body, idx)}
                              title="Copy section text"
                            >
                              {copiedSectionIdx === idx ? '✓ Copied' : '⧉ Copy'}
                            </button>
                          </div>
                          <p className="majo-section-body">{section.body}</p>
                        </div>
                      ))
                    )}
                  </div>
                </>
              ) : (
                <div className="majo-inspector-empty">No module selected.</div>
              )}
            </div>
          </div>
        )}

        {/* Modal Footer */}
        <div className="majo-modal-footer">
          <span className="majo-modal-notice">
            Zero hallucinations: The chatbot system prompt is assembled deterministically from these canonical records.
          </span>
          <button className="majo-btn-primary" onClick={onClose}>
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
