'use client';

/**
 * [LAYER: UI] Message stream container for MAJO v2.0 chat thread.
 * Industry-standard ergonomic auto-scroll (ChatGPT / Claude pattern):
 * - Auto-scrolls only when user is near bottom
 * - Prevents jarring scroll snapping if user scrolled up to read earlier messages
 * - Displays sleek floating "↓ New response" button when scrolled away
 * - Smooth anchor scrolling
 */

import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ChatMessage } from '../../domain/majo/types';
import { MajoMessageItem } from './MajoMessageItem';
import { MajoEmptyHero } from './MajoEmptyHero';
import { sound } from '../../core/audio';

interface Props {
  messages: ChatMessage[];
  isStreaming: boolean;
  onSelectStarterPrompt: (prompt: string) => void;
  onRetryLastMessage: () => void;
}

export function MajoMessageList({
  messages,
  isStreaming,
  onSelectStarterPrompt,
  onRetryLastMessage,
}: Props) {
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const isUserScrolledUpRef = useRef<boolean>(false);
  const [showScrollBottom, setShowScrollBottom] = useState<boolean>(false);

  const scrollToBottom = useCallback((smooth = true) => {
    bottomRef.current?.scrollIntoView({
      behavior: smooth ? 'smooth' : 'auto',
      block: 'end',
    });
    isUserScrolledUpRef.current = false;
    setShowScrollBottom(false);
  }, []);

  // Monitor scroll position
  const handleScroll = () => {
    const el = scrollAreaRef.current;
    if (!el) return;

    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    const isScrolledUp = distanceFromBottom > 140;

    isUserScrolledUpRef.current = isScrolledUp;
    setShowScrollBottom(isScrolledUp);
  };

  // Auto-scroll when new messages or tokens arrive, ONLY if not scrolled up
  useEffect(() => {
    if (!isUserScrolledUpRef.current) {
      scrollToBottom(false);
    }
  }, [messages, isStreaming, scrollToBottom]);

  if (messages.length === 0) {
    return (
      <div className="majo-messages-scroll-area" ref={scrollAreaRef} onScroll={handleScroll}>
        <MajoEmptyHero onSelectPrompt={onSelectStarterPrompt} />
        <div ref={bottomRef} />
      </div>
    );
  }

  return (
    <div className="majo-messages-scroll-area" ref={scrollAreaRef} onScroll={handleScroll}>
      <div className="majo-messages-inner">
        {messages.map((msg, idx) => {
          const isLast = idx === messages.length - 1;
          const isStreamingLast = isLast && isStreaming && msg.role === 'assistant';

          return (
            <MajoMessageItem
              key={msg.id || idx}
              message={msg}
              isStreamingLast={isStreamingLast}
              onRetry={isLast && msg.role === 'assistant' ? onRetryLastMessage : undefined}
              onSelectFollowUp={onSelectStarterPrompt}
            />
          );
        })}
        <div ref={bottomRef} className="majo-scroll-anchor" />
      </div>

      {/* Floating Scroll to Bottom Button */}
      {showScrollBottom && (
        <button
          type="button"
          className="majo-scroll-bottom-pill"
          onClick={() => {
            sound.playClick(1000, 0.02);
            scrollToBottom(true);
          }}
          title="Scroll to latest response"
          aria-label="Scroll to bottom"
        >
          <span className="majo-scroll-bottom-arrow">↓</span>
          <span>{isStreaming ? 'Streaming response...' : 'Scroll to bottom'}</span>
        </button>
      )}
    </div>
  );
}
