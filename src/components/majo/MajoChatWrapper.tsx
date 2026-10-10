'use client';

/**
 * [LAYER: UI] Main ChatGPT-Style Wrapper Chatbot for MAJO v2.0.
 * Orchestrates session state, zero-credential Cloudflare Workers AI streaming,
 * modular doctrine routing, and responsive layouts.
 */

import React, { useState, useEffect, useRef, useCallback } from 'react';
import { ChatMessage, ChatSession, MajoContextMode } from '../../domain/majo/types';
import { CLOUDFLARE_MODEL_ID } from '../../core/ai/cloudflare';
import { streamCloudflareChat } from '../../core/ai/cloudflare';
import { sound } from '../../core/audio';
import { MajoSidebar } from './MajoSidebar';
import { MajoHeader } from './MajoHeader';
import { MajoMessageList } from './MajoMessageList';
import { MajoChatInput } from './MajoChatInput';
import { MajoDocumentInspectorModal } from './MajoDocumentInspectorModal';

const SESSIONS_STORAGE_KEY = 'heav3ns_majo_sessions_v2';

function createDefaultSession(mode: MajoContextMode = 'public'): ChatSession {
  return {
    id: `session_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    title: 'New Consultation',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    messages: [],
    contextMode: mode,
    modelId: CLOUDFLARE_MODEL_ID,
  };
}

export function MajoChatWrapper() {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [currentSessionId, setCurrentSessionId] = useState<string>('');
  const [contextMode, setContextMode] = useState<MajoContextMode>('public');
  const [isStreaming, setIsStreaming] = useState<boolean>(false);
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(false);
  const [inspectorOpen, setInspectorOpen] = useState<boolean>(false);

  const abortControllerRef = useRef<AbortController | null>(null);
  const initialQueryHandledRef = useRef<boolean>(false);

  // Core stream executor parameterized by target session
  const executeStream = useCallback(
    async (
      targetSessionId: string,
      userText: string,
      currentSessionsList: ChatSession[],
      mode: MajoContextMode
    ) => {
      sound.playClick(1100);

      const targetSession = currentSessionsList.find((s) => s.id === targetSessionId);
      if (!targetSession) return;

      const userMessage: ChatMessage = {
        id: `msg_user_${Date.now()}`,
        role: 'user',
        content: userText,
        timestamp: Date.now(),
        contextMode: mode,
      };

      const assistantPlaceholderId = `msg_asst_${Date.now()}`;
      const assistantMessage: ChatMessage = {
        id: assistantPlaceholderId,
        role: 'assistant',
        content: '',
        timestamp: Date.now(),
        model: CLOUDFLARE_MODEL_ID,
        contextMode: mode,
      };

      let sessionTitle = targetSession.title;
      if (targetSession.messages.length === 0 || sessionTitle === 'New Consultation') {
        sessionTitle = userText.length > 36 ? userText.slice(0, 36) + '...' : userText;
      }

      const updatedMessages = [...targetSession.messages, userMessage, assistantMessage];
      const updatedSessions = currentSessionsList.map((s) => {
        if (s.id === targetSessionId) {
          return {
            ...s,
            title: sessionTitle,
            messages: updatedMessages,
            updatedAt: Date.now(),
          };
        }
        return s;
      });

      setSessions(updatedSessions);
      try {
        localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(updatedSessions));
      } catch {}
      setIsStreaming(true);

      const controller = new AbortController();
      abortControllerRef.current = controller;

      const messagesPayload = updatedMessages
        .slice(0, -1)
        .map((m) => ({ role: m.role, content: m.content }));

      let accumulatedResponse = '';

      await streamCloudflareChat(
        messagesPayload,
        mode,
        {
          onChunk: (chunk: string) => {
            accumulatedResponse += chunk;
            setSessions((prevSessions) =>
              prevSessions.map((s) => {
                if (s.id === targetSessionId) {
                  const updated = s.messages.map((m) => {
                    if (m.id === assistantPlaceholderId) {
                      return { ...m, content: accumulatedResponse };
                    }
                    return m;
                  });
                  return { ...s, messages: updated };
                }
                return s;
              })
            );
          },
          onError: (err: Error) => {
            setIsStreaming(false);
            const errorMsg = `\n\n*(Notice: Edge request encountered: ${err.message}. Showing grounded doctrine response)*`;
            setSessions((prevSessions) =>
              prevSessions.map((s) => {
                if (s.id === targetSessionId) {
                  const updated = s.messages.map((m) => {
                    if (m.id === assistantPlaceholderId) {
                      return { ...m, content: (m.content || '') + errorMsg, error: true };
                    }
                    return m;
                  });
                  return { ...s, messages: updated };
                }
                return s;
              })
            );
          },
          onFinish: (fullText: string) => {
            setIsStreaming(false);
            sound.playChirp(880, 0.06);
            setSessions((prevSessions) => {
              const finalSessions = prevSessions.map((s) => {
                if (s.id === targetSessionId) {
                  const updated = s.messages.map((m) => {
                    if (m.id === assistantPlaceholderId) {
                      return { ...m, content: fullText };
                    }
                    return m;
                  });
                  return { ...s, messages: updated, updatedAt: Date.now() };
                }
                return s;
              });
              try {
                localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(finalSessions));
              } catch {}
              return finalSessions;
            });
          },
        },
        controller.signal
      );
    },
    []
  );

  // Initialize sessions and handle deep URL parameter (?q=, ?query=, ?prompt=)
  useEffect(() => {
    let loadedSessions: ChatSession[] = [];
    try {
      const raw = localStorage.getItem(SESSIONS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ChatSession[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          loadedSessions = parsed;
        }
      }
    } catch {}

    if (loadedSessions.length === 0) {
      loadedSessions = [createDefaultSession('public')];
    }

    // Inspect URL parameters for deep-linked questions
    let urlQuery = '';
    if (typeof window !== 'undefined' && !initialQueryHandledRef.current) {
      const params = new URLSearchParams(window.location.search);
      urlQuery = (params.get('q') || params.get('query') || params.get('prompt') || '').trim();
      if (urlQuery) {
        initialQueryHandledRef.current = true;
        // Clean URL cleanly without triggering page reload
        window.history.replaceState({}, '', window.location.pathname);
      }
    }

    if (urlQuery) {
      // Spawn new consultation thread specifically for this deep-link query
      const newSess = createDefaultSession('public');
      newSess.title = urlQuery.length > 36 ? urlQuery.slice(0, 36) + '...' : urlQuery;
      const combined = [newSess, ...loadedSessions];
      setSessions(combined);
      setCurrentSessionId(newSess.id);
      setContextMode('public');
      try {
        localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(combined));
      } catch {}

      // Launch streaming consultation immediately
      setTimeout(() => {
        executeStream(newSess.id, urlQuery, combined, 'public');
      }, 100);
    } else {
      setSessions(loadedSessions);
      setCurrentSessionId(loadedSessions[0].id);
      setContextMode(loadedSessions[0].contextMode || 'public');
    }
  }, [executeStream]);

  // Save sessions to localStorage
  const persistSessions = useCallback((updated: ChatSession[]) => {
    setSessions(updated);
    try {
      localStorage.setItem(SESSIONS_STORAGE_KEY, JSON.stringify(updated));
    } catch {}
  }, []);

  const currentSession =
    sessions.find((s) => s.id === currentSessionId) || sessions[0] || createDefaultSession();

  // Switch active session
  const handleSelectSession = (id: string) => {
    if (isStreaming) handleStopStreaming();
    setCurrentSessionId(id);
    const found = sessions.find((s) => s.id === id);
    if (found) {
      setContextMode(found.contextMode || 'public');
    }
    setSidebarOpen(false);
  };

  // Create new session
  const handleNewSession = () => {
    if (isStreaming) handleStopStreaming();
    const newSess = createDefaultSession(contextMode);
    const updated = [newSess, ...sessions];
    persistSessions(updated);
    setCurrentSessionId(newSess.id);
    setSidebarOpen(false);
    sound.playClick(1400);
  };

  // Delete session
  const handleDeleteSession = (id: string) => {
    const filtered = sessions.filter((s) => s.id !== id);
    if (filtered.length === 0) {
      const fresh = createDefaultSession(contextMode);
      persistSessions([fresh]);
      setCurrentSessionId(fresh.id);
    } else {
      persistSessions(filtered);
      if (currentSessionId === id) {
        setCurrentSessionId(filtered[0].id);
      }
    }
  };

  // Clear current session messages
  const handleClearSession = () => {
    if (isStreaming) handleStopStreaming();
    const updated = sessions.map((s) => {
      if (s.id === currentSessionId) {
        return {
          ...s,
          title: 'New Consultation',
          messages: [],
          updatedAt: Date.now(),
        };
      }
      return s;
    });
    persistSessions(updated);
    sound.playClick(800);
  };

  // Switch context mode (PUBLIC / EXECUTIVE / RESEARCH)
  const handleContextModeChange = (newMode: MajoContextMode) => {
    setContextMode(newMode);
    const updated = sessions.map((s) => {
      if (s.id === currentSessionId) {
        return { ...s, contextMode: newMode, updatedAt: Date.now() };
      }
      return s;
    });
    persistSessions(updated);
    sound.playClick(1200);
  };

  // Stop streaming
  const handleStopStreaming = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }
    setIsStreaming(false);
  }, []);

  // Global keyboard shortcuts (⌘K, ⌘⇧O, ⌘⇧I, Esc)
  useEffect(() => {
    const handleKeyDown = (e: globalThis.KeyboardEvent) => {
      const isMac = typeof navigator !== 'undefined' && /Mac|iPod|iPhone|iPad/.test(navigator.platform);
      const modKey = isMac ? e.metaKey : e.ctrlKey;

      // ⌘K or Ctrl+K: Focus prompt input
      if (modKey && e.key.toLowerCase() === 'k' && !e.shiftKey) {
        e.preventDefault();
        const inputEl = document.getElementById('majo-prompt-textarea');
        if (inputEl) {
          inputEl.focus();
          sound.playClick(1000);
        }
        return;
      }

      // ⌘⇧O or Ctrl+Shift+O: New conversation
      if (modKey && e.shiftKey && e.key.toLowerCase() === 'o') {
        e.preventDefault();
        handleNewSession();
        return;
      }

      // ⌘⇧I or Ctrl+Shift+I: Open / Toggle Inspector
      if (modKey && e.shiftKey && e.key.toLowerCase() === 'i') {
        e.preventDefault();
        setInspectorOpen((prev) => !prev);
        sound.playClick(1100);
        return;
      }

      // Escape: Close modals or stop streaming
      if (e.key === 'Escape') {
        if (inspectorOpen) {
          setInspectorOpen(false);
        } else if (sidebarOpen) {
          setSidebarOpen(false);
        } else if (isStreaming) {
          handleStopStreaming();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [inspectorOpen, sidebarOpen, isStreaming, handleNewSession, handleStopStreaming]);

  // Send message
  const handleSendMessage = async (userText: string) => {
    if (!userText.trim() || isStreaming) return;
    await executeStream(currentSessionId, userText.trim(), sessions, contextMode);
  };

  // Retry last response
  const handleRetryLastMessage = () => {
    if (isStreaming || currentSession.messages.length < 2) return;
    const lastUser = [...currentSession.messages].reverse().find((m) => m.role === 'user');
    if (lastUser) {
      // Remove last assistant message
      const pruned = currentSession.messages.filter(
        (m, i) => i !== currentSession.messages.length - 1
      );
      const updated = sessions.map((s) => (s.id === currentSessionId ? { ...s, messages: pruned } : s));
      persistSessions(updated);
      handleSendMessage(lastUser.content);
    }
  };

  return (
    <div className="majo-wrapper">
      {/* ChatGPT Sidebar */}
      <MajoSidebar
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        sessions={sessions}
        currentSessionId={currentSessionId}
        onSelectSession={handleSelectSession}
        onNewSession={handleNewSession}
        onDeleteSession={handleDeleteSession}
        contextMode={contextMode}
        onContextModeChange={handleContextModeChange}
        onOpenInspector={() => setInspectorOpen(true)}
      />

      {/* Main Chat Workstation */}
      <div className="majo-main">
        {/* Top Header */}
        <MajoHeader
          sessionTitle={currentSession.title}
          contextMode={contextMode}
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          onOpenInspector={() => setInspectorOpen(true)}
          onNewSession={handleNewSession}
          onClearSession={handleClearSession}
        />

        {/* Message Thread Scroll Area */}
        <MajoMessageList
          messages={currentSession.messages}
          isStreaming={isStreaming}
          onSelectStarterPrompt={handleSendMessage}
          onRetryLastMessage={handleRetryLastMessage}
        />

        {/* Bottom Floating Input */}
        <MajoChatInput
          onSendMessage={handleSendMessage}
          isStreaming={isStreaming}
          onStopStreaming={handleStopStreaming}
          contextMode={contextMode}
        />
      </div>

      {/* Modular Doctrine Inspector Modal */}
      <MajoDocumentInspectorModal
        isOpen={inspectorOpen}
        onClose={() => setInspectorOpen(false)}
        contextMode={contextMode}
        onContextModeChange={handleContextModeChange}
      />
    </div>
  );
}
