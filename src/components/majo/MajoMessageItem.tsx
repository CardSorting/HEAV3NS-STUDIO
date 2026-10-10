'use client';

/**
 * [LAYER: UI] Message row renderer for MAJO v2.0 chat thread.
 * Benchmark world-class conversational ergonomics (mirroring ChatGPT, Claude, Perplexity):
 * - Interactive canon citation badges linking directly to canonical anchors
 * - Standard Markdown links with external/anchor glyphs
 * - Dynamic suggested next moves (contextual follow-up action chips)
 * - Message action toolbar: Copy, TTS Speech read aloud, Feedback (👍/👎), Retry
 * - Word count & token estimation metadata
 * - Fenced code blocks with language badge and copy action
 */

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ChatMessage } from '../../domain/majo/types';
import { CLOUDFLARE_MODEL_INFO } from '../../core/ai/cloudflare';
import { lookupCanonCitation, getSuggestedNextMoves } from '../../domain/majo/documents';
import { majoVoice, MajoTtsState } from '../../core/tts';

interface Props {
  message: ChatMessage;
  isStreamingLast?: boolean;
  onRetry?: () => void;
  onSelectFollowUp?: (prompt: string) => void;
}

export function MajoMessageItem({
  message,
  isStreamingLast,
  onRetry,
  onSelectFollowUp,
}: Props) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null);
  const [ttsState, setTtsState] = useState<MajoTtsState>(() => majoVoice.getState());

  useEffect(() => {
    return majoVoice.subscribe(setTtsState);
  }, []);

  const isUser = message.role === 'user';
  const isSpeakingThis = ttsState.isPlaying && ttsState.activeMessageId === message.id;
  const wordCount = message.content ? message.content.trim().split(/\s+/).filter(Boolean).length : 0;
  const tokenEst = Math.round(wordCount * 1.3);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {}
  };

  const handleToggleTts = async () => {
    if (isSpeakingThis) {
      majoVoice.stop();
    } else {
      await majoVoice.speak(message.content, message.id);
    }
  };

  const followUpMoves =
    !isUser && !isStreamingLast && message.content && onSelectFollowUp
      ? getSuggestedNextMoves(message.content, message.contextMode)
      : [];

  return (
    <div className={`majo-message-row ${isUser ? 'majo-message-row--user' : 'majo-message-row--assistant'}`}>
      <div className="majo-message-container">
        {/* Avatar Column */}
        <div className="majo-message-avatar-wrap">
          {isUser ? (
            <div className="majo-user-avatar">
              <span>YOU</span>
            </div>
          ) : (
            <div className="majo-assistant-avatar-frame">
              <Image
                src="/images/majo-avatar.jpg"
                alt="MAJO"
                width={38}
                height={38}
                className="majo-assistant-avatar-img"
              />
              <span className="majo-assistant-status-pip" />
            </div>
          )}
        </div>

        {/* Message Content Column */}
        <div className="majo-message-body-wrap">
          {/* Header Metadata */}
          <div className="majo-message-meta">
            <span className="majo-message-author">
              {isUser ? 'You' : 'MAJO (Tita María José)'}
            </span>
            {!isUser && (
              <>
                <span className="majo-message-model-tag">{CLOUDFLARE_MODEL_INFO.name}</span>
                {message.contextMode && (
                  <span className="majo-message-context-tag">
                    {message.contextMode.toUpperCase()}
                  </span>
                )}
                {isSpeakingThis && (
                  <span className="majo-tts-transmitting-tag">
                    <span className="majo-status-dot majo-status-dot--acid" />
                    <span>EN-GB VOCAL TRANSMISSION (WEB AUDIO)</span>
                  </span>
                )}
              </>
            )}
            <span className="majo-message-time">
              {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
            {wordCount > 0 && (
              <span className="majo-message-stats">
                {wordCount} words • ~{tokenEst} tokens
              </span>
            )}
          </div>

          {/* Rendered Text */}
          <div className="majo-message-content">
            {renderFormattedContent(message.content)}
            {isStreamingLast && <span className="majo-streaming-cursor" />}
          </div>

          {/* Action Toolbar */}
          <div className="majo-message-actions">
            <button
              className="majo-action-btn"
              onClick={handleCopy}
              title="Copy message to clipboard"
            >
              {copied ? '✓ Copied' : '⧉ Copy'}
            </button>

            {!isUser && typeof window !== 'undefined' && 'speechSynthesis' in window && (
              <button
                className={`majo-action-btn ${isSpeakingThis ? 'majo-action-btn--active majo-action-btn--tts-active' : ''}`}
                onClick={handleToggleTts}
                title={
                  isSpeakingThis
                    ? 'Stop MAJO vocal transmission'
                    : `Transmit vocalization: ${ttsState.voiceName} (Web Audio API)`
                }
              >
                {isSpeakingThis ? (
                  <>
                    <span className="majo-voice-waves">
                      <span className="majo-wave-bar" />
                      <span className="majo-wave-bar" />
                      <span className="majo-wave-bar" />
                    </span>
                    <span>⏹ Stop Voice</span>
                  </>
                ) : (
                  <>
                    <span>🔊 Transmit Voice</span>
                    <span className="majo-tts-badge">en-GB</span>
                  </>
                )}
              </button>
            )}

            {!isUser && !isStreamingLast && (
              <div className="majo-feedback-group">
                <button
                  className={`majo-action-btn ${feedback === 'up' ? 'majo-action-btn--active' : ''}`}
                  onClick={() => setFeedback(feedback === 'up' ? null : 'up')}
                  title="Helpful response"
                >
                  👍
                </button>
                <button
                  className={`majo-action-btn ${feedback === 'down' ? 'majo-action-btn--active' : ''}`}
                  onClick={() => setFeedback(feedback === 'down' ? null : 'down')}
                  title="Needs refinement"
                >
                  👎
                </button>
              </div>
            )}

            {!isUser && onRetry && !isStreamingLast && (
              <button
                className="majo-action-btn"
                onClick={onRetry}
                title="Regenerate this response"
              >
                ↺ Retry
              </button>
            )}
          </div>

          {/* Suggested Next Moves (Follow-up chips) */}
          {followUpMoves.length > 0 && onSelectFollowUp && (
            <div className="majo-followup-container">
              <div className="majo-followup-header">
                <span className="majo-followup-sigil">✦</span>
                <span className="majo-followup-title">SUGGESTED NEXT MOVES</span>
              </div>
              <div className="majo-followup-chips">
                {followUpMoves.map((chipText, idx) => (
                  <button
                    key={idx}
                    className="majo-followup-chip"
                    onClick={() => onSelectFollowUp(chipText)}
                    title={`Ask: "${chipText}"`}
                  >
                    <span className="majo-chip-text">{chipText}</span>
                    <span className="majo-chip-arrow">→</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/**
 * Lightweight, zero-dependency Markdown renderer tailored for HEAV3NS visual grammar.
 * Parses code fences, headings, quotes, lists, citations, and inline tokens.
 */
function renderFormattedContent(text: string): React.ReactNode {
  if (!text) return null;

  // Split on fenced code blocks: ```lang ... ```
  const codeBlockRegex = /```([a-zA-Z0-9_\-\+]*)\n([\s\S]*?)```/g;
  const elements: React.ReactNode[] = [];
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let blockKey = 0;

  while ((match = codeBlockRegex.exec(text)) !== null) {
    const preText = text.slice(lastIndex, match.index);
    if (preText) {
      elements.push(
        <div key={`text-${blockKey++}`} className="majo-prose-block">
          {renderProse(preText)}
        </div>
      );
    }

    const lang = match[1] || 'code';
    const codeBody = match[2];

    elements.push(
      <CodeBlockSnippet key={`code-${blockKey++}`} lang={lang} code={codeBody} />
    );

    lastIndex = match.index + match[0].length;
  }

  const remaining = text.slice(lastIndex);
  if (remaining) {
    elements.push(
      <div key={`text-${blockKey++}`} className="majo-prose-block">
        {renderProse(remaining)}
      </div>
    );
  }

  return elements;
}

function CodeBlockSnippet({ lang, code }: { lang: string; code: string }) {
  const [copiedCode, setCopiedCode] = useState(false);

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2000);
    } catch {}
  };

  return (
    <div className="majo-code-block">
      <div className="majo-code-header">
        <span className="majo-code-lang">{lang.toUpperCase()}</span>
        <button className="majo-code-copy-btn" onClick={handleCopyCode}>
          {copiedCode ? '✓ Copied' : 'Copy Code'}
        </button>
      </div>
      <pre className="majo-code-pre">
        <code>{code}</code>
      </pre>
    </div>
  );
}

function renderProse(raw: string): React.ReactNode {
  const lines = raw.split('\n');

  return lines.map((line, idx) => {
    const trimmed = line.trim();

    if (!trimmed) {
      return <div key={idx} className="majo-line-gap" />;
    }

    // Headings
    if (trimmed.startsWith('### ')) {
      return (
        <h4 key={idx} className="majo-prose-h4">
          {formatInline(trimmed.slice(4))}
        </h4>
      );
    }
    if (trimmed.startsWith('## ')) {
      return (
        <h3 key={idx} className="majo-prose-h3">
          {formatInline(trimmed.slice(3))}
        </h3>
      );
    }
    if (trimmed.startsWith('# ')) {
      return (
        <h2 key={idx} className="majo-prose-h2">
          {formatInline(trimmed.slice(2))}
        </h2>
      );
    }

    // Blockquote
    if (trimmed.startsWith('> ')) {
      return (
        <blockquote key={idx} className="majo-prose-quote">
          {formatInline(trimmed.slice(2))}
        </blockquote>
      );
    }

    // Bullet points
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      return (
        <div key={idx} className="majo-prose-bullet">
          <span className="majo-bullet-symbol">•</span>
          <span className="majo-bullet-text">{formatInline(trimmed.slice(2))}</span>
        </div>
      );
    }

    // Numbered list: e.g. "1. "
    const numMatch = trimmed.match(/^(\d+)\.\s+(.*)/);
    if (numMatch) {
      return (
        <div key={idx} className="majo-prose-numbered">
          <span className="majo-numbered-digit">{numMatch[1]}.</span>
          <span className="majo-numbered-text">{formatInline(numMatch[2])}</span>
        </div>
      );
    }

    // Paragraph
    return (
      <p key={idx} className="majo-prose-p">
        {formatInline(line)}
      </p>
    );
  });
}

/**
 * Parses inline formatting:
 * 1. Markdown links: [title](url)
 * 2. Bracketed canon citations: [Manifesto §04: Joyzoning], [Charter Art. VII], etc.
 * 3. Bold: **text**
 * 4. Code: `code`
 * 5. Italics: *text*
 */
function formatInline(text: string): React.ReactNode {
  // Regex to match markdown links, bracketed expressions, bold, code, and italics
  const tokenRegex = /(\[[^\]]+\]\([^)]+\)|\[[^\]]+\]|\*\*[^*]+\*\*|`[^`]+`|\*[^*]+\*)/g;
  const parts: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let key = 0;

  while ((match = tokenRegex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      parts.push(text.slice(lastIdx, match.index));
    }

    const token = match[0];

    // Markdown link: [Title](url)
    const mdLinkMatch = token.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (mdLinkMatch) {
      const linkLabel = mdLinkMatch[1];
      const linkUrl = mdLinkMatch[2];
      const isExternal = linkUrl.startsWith('http');

      parts.push(
        <a
          key={key++}
          href={linkUrl}
          className="majo-prose-link"
          target={isExternal ? '_blank' : undefined}
          rel={isExternal ? 'noopener noreferrer' : undefined}
        >
          <span>{linkLabel}</span>
          <span className="majo-link-glyph">{isExternal ? ' ↗' : ' →'}</span>
        </a>
      );
    }
    // Bracketed token: [Manifesto §04: Joyzoning] or [Amendment I]
    else if (token.startsWith('[') && token.endsWith(']')) {
      const inner = token.slice(1, -1);
      const canonRef = lookupCanonCitation(inner);

      if (canonRef) {
        parts.push(
          <a
            key={key++}
            href={canonRef.url}
            className={`majo-citation-pill majo-citation-pill--${canonRef.category}`}
            title={`${canonRef.label} — ${canonRef.axiom}`}
          >
            <span className="majo-citation-icon">{canonRef.icon}</span>
            <span className="majo-citation-label">{canonRef.token}</span>
            <span className="majo-citation-arrow">↗</span>
          </a>
        );
      } else {
        // Fallback for regular brackets
        parts.push(token);
      }
    }
    // Bold: **text**
    else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(<strong key={key++}>{token.slice(2, -2)}</strong>);
    }
    // Code: `text`
    else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(<code key={key++} className="majo-inline-code">{token.slice(1, -1)}</code>);
    }
    // Italics: *text*
    else if (token.startsWith('*') && token.endsWith('*')) {
      parts.push(<em key={key++}>{token.slice(1, -1)}</em>);
    }
    else {
      parts.push(token);
    }

    lastIdx = match.index + token.length;
  }

  if (lastIdx < text.length) {
    parts.push(text.slice(lastIdx));
  }

  return parts;
}
