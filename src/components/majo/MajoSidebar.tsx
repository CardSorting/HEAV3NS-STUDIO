'use client';

/**
 * [LAYER: UI] ChatGPT-Style Collapsible Sidebar for MAJO v2.0.
 * Benchmark navigational ergonomics:
 * - Real-time session search filter
 * - Timeline grouping (Today, Yesterday, Previous 7 Days, Older)
 * - Direct quick-jump shortcuts to HEAV3NS canonical surfaces (/manifesto, /amendments, /charter, /self-activate, /code)
 * - Operating Context switcher (Public, Executive, Research)
 * - Edge runtime status & persona indicator
 * - Keyboard shortcut cheatsheet hints
 */

import React, { useState, useMemo } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChatSession, MajoContextMode } from '../../domain/majo/types';
import { CLOUDFLARE_MODEL_INFO } from '../../core/ai/cloudflare';
import { sound } from '../../core/audio';

interface Props {
  isOpen: boolean;
  onToggle: () => void;
  sessions: ChatSession[];
  currentSessionId: string;
  onSelectSession: (id: string) => void;
  onNewSession: () => void;
  onDeleteSession: (id: string) => void;
  contextMode: MajoContextMode;
  onContextModeChange: (mode: MajoContextMode) => void;
  onOpenInspector: () => void;
}

interface GroupedSessions {
  today: ChatSession[];
  yesterday: ChatSession[];
  previousWeek: ChatSession[];
  older: ChatSession[];
}

export function MajoSidebar({
  isOpen,
  onToggle,
  sessions,
  currentSessionId,
  onSelectSession,
  onNewSession,
  onDeleteSession,
  contextMode,
  onContextModeChange,
  onOpenInspector,
}: Props) {
  const [searchFilter, setSearchFilter] = useState('');
  const [showCanonLinks, setShowCanonLinks] = useState(true);

  // Filter sessions by search text
  const filteredSessions = useMemo(() => {
    const q = searchFilter.trim().toLowerCase();
    if (!q) return sessions;
    return sessions.filter((s) => {
      const matchTitle = (s.title || '').toLowerCase().includes(q);
      const matchContent = s.messages.some((m) => m.content.toLowerCase().includes(q));
      return matchTitle || matchContent;
    });
  }, [sessions, searchFilter]);

  // Group filtered sessions chronologically
  const grouped = useMemo<GroupedSessions>(() => {
    const now = Date.now();
    const oneDay = 24 * 60 * 60 * 1000;
    const twoDays = 48 * 60 * 60 * 1000;
    const sevenDays = 7 * oneDay;

    const res: GroupedSessions = {
      today: [],
      yesterday: [],
      previousWeek: [],
      older: [],
    };

    for (const s of filteredSessions) {
      const age = now - (s.updatedAt || s.createdAt);
      if (age < oneDay) {
        res.today.push(s);
      } else if (age < twoDays) {
        res.yesterday.push(s);
      } else if (age < sevenDays) {
        res.previousWeek.push(s);
      } else {
        res.older.push(s);
      }
    }
    return res;
  }, [filteredSessions]);

  const handleSessionClick = (id: string) => {
    sound.playClick(1200);
    onSelectSession(id);
  };

  const handleNewClick = () => {
    sound.playClick(1400);
    onNewSession();
  };

  return (
    <>
      {/* Mobile backdrop */}
      {isOpen && <div className="majo-sidebar-backdrop" onClick={onToggle} />}

      <aside className={`majo-sidebar ${isOpen ? 'majo-sidebar--open' : ''}`}>
        {/* Sidebar Header */}
        <div className="majo-sidebar-header">
          <div className="majo-sidebar-brand">
            <span className="majo-sidebar-sigil">✦</span>
            <div>
              <div className="majo-sidebar-title">MAJO v2.0</div>
              <div className="majo-sidebar-edition">HEAV3NS RESIDENT & SOVEREIGN HUB</div>
            </div>
          </div>
          <button className="majo-sidebar-close-btn" onClick={onToggle} aria-label="Close sidebar">
            ✕
          </button>
        </div>

        {/* New Chat Button & Shortcut */}
        <div className="majo-sidebar-action-wrap">
          <button className="majo-new-chat-btn" onClick={handleNewClick}>
            <span className="majo-plus-icon">+</span>
            <span>New Conversation</span>
            <kbd className="majo-kbd-hint">⌘⇧O</kbd>
          </button>
        </div>

        {/* Session Search Input */}
        <div className="majo-sidebar-search-wrap">
          <span className="majo-sidebar-search-icon">🔍</span>
          <input
            type="text"
            className="majo-sidebar-search-input"
            placeholder="Search conversations..."
            value={searchFilter}
            onChange={(e) => setSearchFilter(e.target.value)}
          />
          {searchFilter && (
            <button
              className="majo-sidebar-search-clear"
              onClick={() => setSearchFilter('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        {/* Operating Context Selector */}
        <div className="majo-sidebar-context-group">
          <div className="majo-sidebar-section-title">OPERATING CONTEXT</div>
          <div className="majo-context-pill-list">
            <button
              className={`majo-context-pill ${contextMode === 'public' ? 'majo-context-pill--active' : ''}`}
              onClick={() => {
                sound.playClick(1000);
                onContextModeChange('public');
              }}
            >
              <span className="majo-pill-dot" />
              <div className="majo-pill-info">
                <span className="majo-pill-title">PUBLIC (Archivist)</span>
                <span className="majo-pill-desc">Activation & Artifacts</span>
              </div>
            </button>
            <button
              className={`majo-context-pill ${contextMode === 'executive' ? 'majo-context-pill--active' : ''}`}
              onClick={() => {
                sound.playClick(1100);
                onContextModeChange('executive');
              }}
            >
              <span className="majo-pill-dot" />
              <div className="majo-pill-info">
                <span className="majo-pill-title">EXECUTIVE (Chair)</span>
                <span className="majo-pill-desc">Canon & Architecture</span>
              </div>
            </button>
            <button
              className={`majo-context-pill ${contextMode === 'research' ? 'majo-context-pill--active' : ''}`}
              onClick={() => {
                sound.playClick(1200);
                onContextModeChange('research');
              }}
            >
              <span className="majo-pill-dot" />
              <div className="majo-pill-info">
                <span className="majo-pill-title">RESEARCH (Whitecoat)</span>
                <span className="majo-pill-desc">Charters & Benchmarks</span>
              </div>
            </button>
          </div>
        </div>

        {/* Canonical Surfaces Shortcuts */}
        <div className="majo-sidebar-canon-group">
          <button
            className="majo-canon-toggle-btn"
            onClick={() => setShowCanonLinks(!showCanonLinks)}
          >
            <span>CANONICAL SURFACES</span>
            <span className="majo-toggle-arrow">{showCanonLinks ? '▾' : '▸'}</span>
          </button>

          {showCanonLinks && (
            <div className="majo-canon-link-list">
              <Link href="/manifesto" className="majo-canon-link">
                <span className="majo-canon-link-icon">📜</span>
                <div className="majo-canon-link-body">
                  <span className="majo-canon-link-name">Manifesto (11 Ch.)</span>
                  <span className="majo-canon-link-meta">Utah • ACI • Joyzoning</span>
                </div>
              </Link>
              <Link href="/amendments" className="majo-canon-link">
                <span className="majo-canon-link-icon">⚖️</span>
                <div className="majo-canon-link-body">
                  <span className="majo-canon-link-name">Amendments I-III</span>
                  <span className="majo-canon-link-meta">Rebellion Against Gravity</span>
                </div>
              </Link>
              <Link href="/charter" className="majo-canon-link">
                <span className="majo-canon-link-icon">🛡️</span>
                <div className="majo-canon-link-body">
                  <span className="majo-canon-link-name">Public Charter</span>
                  <span className="majo-canon-link-meta">Article VII Sponsorship</span>
                </div>
              </Link>
              <Link href="/self-activate" className="majo-canon-link">
                <span className="majo-canon-link-icon">⚡</span>
                <div className="majo-canon-link-body">
                  <span className="majo-canon-link-name">Self-Activation</span>
                  <span className="majo-canon-link-meta">The Sacred Pact</span>
                </div>
              </Link>
              <Link href="/code" className="majo-canon-link">
                <span className="majo-canon-link-icon">💻</span>
                <div className="majo-canon-link-body">
                  <span className="majo-canon-link-name">HEAV3NS-CODE</span>
                  <span className="majo-canon-link-meta">macOS Cockpit • Spider</span>
                </div>
              </Link>
            </div>
          )}
        </div>

        {/* Conversation Sessions List Grouped Chronologically */}
        <div className="majo-sidebar-history-group">
          <div className="majo-sidebar-section-title">
            <span>CONVERSATIONS</span>
            <span className="majo-session-count">{filteredSessions.length}</span>
          </div>

          <div className="majo-session-list">
            {filteredSessions.length === 0 ? (
              <div className="majo-no-sessions">
                {searchFilter ? `No sessions matching "${searchFilter}"` : 'No previous sessions.'}
              </div>
            ) : (
              <>
                {grouped.today.length > 0 && (
                  <SessionTimelineSection
                    label="Today"
                    sessions={grouped.today}
                    currentSessionId={currentSessionId}
                    totalCount={sessions.length}
                    onSelect={handleSessionClick}
                    onDelete={onDeleteSession}
                  />
                )}

                {grouped.yesterday.length > 0 && (
                  <SessionTimelineSection
                    label="Yesterday"
                    sessions={grouped.yesterday}
                    currentSessionId={currentSessionId}
                    totalCount={sessions.length}
                    onSelect={handleSessionClick}
                    onDelete={onDeleteSession}
                  />
                )}

                {grouped.previousWeek.length > 0 && (
                  <SessionTimelineSection
                    label="Previous 7 Days"
                    sessions={grouped.previousWeek}
                    currentSessionId={currentSessionId}
                    totalCount={sessions.length}
                    onSelect={handleSessionClick}
                    onDelete={onDeleteSession}
                  />
                )}

                {grouped.older.length > 0 && (
                  <SessionTimelineSection
                    label="Older"
                    sessions={grouped.older}
                    currentSessionId={currentSessionId}
                    totalCount={sessions.length}
                    onSelect={handleSessionClick}
                    onDelete={onDeleteSession}
                  />
                )}
              </>
            )}
          </div>
        </div>

        {/* Sidebar Footer Controls */}
        <div className="majo-sidebar-footer">
          <button className="majo-footer-nav-btn" onClick={onOpenInspector}>
            <span className="majo-footer-icon">📜</span>
            <span className="majo-footer-text">Inspect Modular Doctrine</span>
            <kbd className="majo-kbd-hint">⌘⇧I</kbd>
          </button>

          {/* Cloudflare Edge Status badge */}
          <div className="majo-edge-status-card">
            <div className="majo-edge-status-header">
              <span className="majo-status-dot majo-status-dot--acid" />
              <span className="majo-edge-status-label">CLOUDFLARE WORKERS AI</span>
            </div>
            <div className="majo-edge-status-sub">
              Edge Authority Active • {CLOUDFLARE_MODEL_INFO.name}
            </div>
          </div>

          {/* Persona Card */}
          <Link
            href="/board/majo"
            className="majo-persona-card"
            style={{ textDecoration: 'none', cursor: 'pointer' }}
            title="Inspect Official Board of Directors Biography & Dossier"
            onClick={() => sound.playClick(1050, 0.02)}
          >
            <div className="majo-persona-avatar-wrap">
              <Image
                src="/images/majo-avatar.png"
                alt="MAJO Portrait"
                width={36}
                height={36}
                className="majo-persona-avatar-img"
              />
              <span className="majo-status-pip" />
            </div>
            <div className="majo-persona-meta">
              <div className="majo-persona-name">
                Tita María José <span style={{ color: '#d4af37', fontSize: '10px' }}>↗</span>
              </div>
              <div className="majo-persona-role">Leading Executive Chair • Board</div>
            </div>
          </Link>
        </div>
      </aside>
    </>
  );
}

function SessionTimelineSection({
  label,
  sessions,
  currentSessionId,
  totalCount,
  onSelect,
  onDelete,
}: {
  label: string;
  sessions: ChatSession[];
  currentSessionId: string;
  totalCount: number;
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
}) {
  return (
    <div className="majo-timeline-group">
      <div className="majo-timeline-label">{label}</div>
      {sessions.map((s) => {
        const isActive = s.id === currentSessionId;
        return (
          <div
            key={s.id}
            className={`majo-session-item ${isActive ? 'majo-session-item--active' : ''}`}
            onClick={() => onSelect(s.id)}
          >
            <span className="majo-session-bubble-icon">💬</span>
            <span className="majo-session-title" title={s.title}>
              {s.title || 'Untitled Consultation'}
            </span>
            {totalCount > 1 && (
              <button
                className="majo-session-delete"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete(s.id);
                }}
                title="Delete conversation"
              >
                ✕
              </button>
            )}
          </div>
        );
      })}
    </div>
  );
}
