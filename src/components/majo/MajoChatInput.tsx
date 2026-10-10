'use client';

/**
 * [LAYER: UI] ChatGPT-Style Bottom Floating Input Bar for MAJO v2.0.
 * Includes auto-expanding textarea, stop/send buttons, and privacy disclosure.
 */

import React, { useState, useRef, useEffect, KeyboardEvent } from 'react';

interface Props {
  onSendMessage: (text: string) => void;
  isStreaming: boolean;
  onStopStreaming: () => void;
  contextMode: string;
}

export function MajoChatInput({
  onSendMessage,
  isStreaming,
  onStopStreaming,
  contextMode,
}: Props) {
  const [inputText, setInputText] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  // Auto-resize textarea height
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      const scrollH = textareaRef.current.scrollHeight;
      textareaRef.current.style.height = `${Math.min(scrollH, 200)}px`;
    }
  }, [inputText]);

  const handleSend = () => {
    const trimmed = inputText.trim();
    if (!trimmed || isStreaming) return;

    onSendMessage(trimmed);
    setInputText('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="majo-input-container">
      <div className="majo-input-box-wrap">
        <textarea
          id="majo-prompt-textarea"
          ref={textareaRef}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Consult MAJO or explore HEAV3NS artifacts (Enter to send, Shift+Enter for newline, ⌘K to focus)..."
          className="majo-textarea"
          rows={1}
          disabled={isStreaming}
        />

        <div className="majo-input-controls">
          {!inputText.trim() && !isStreaming && (
            <kbd className="majo-input-kbd-pill" title="Press ⌘K or Ctrl+K to focus input">⌘K</kbd>
          )}
          {isStreaming ? (
            <button
              className="majo-stop-btn"
              onClick={onStopStreaming}
              title="Stop streaming response"
              aria-label="Stop generation"
            >
              <span className="majo-stop-square" />
              <span>Stop</span>
            </button>
          ) : (
            <button
              className={`majo-send-btn ${inputText.trim() ? 'majo-send-btn--active' : ''}`}
              onClick={handleSend}
              disabled={!inputText.trim()}
              title="Send consultation to MAJO"
              aria-label="Send message"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <line x1="12" y1="19" x2="12" y2="5" />
                <polyline points="5 12 12 5 19 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      <div className="majo-input-footnote">
        <span>Cloudflare Workers AI • GLM-4.7-Flash • Context: {contextMode.toUpperCase()}</span>
        <span className="majo-footnote-separator">•</span>
        <span>Zero-Surveillance Architecture: No prompts stored in permanent institutional memory</span>
      </div>
    </div>
  );
}
