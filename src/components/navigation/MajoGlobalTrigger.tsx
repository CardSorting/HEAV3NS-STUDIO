'use client';

/**
 * [LAYER: UI] MajoGlobalTrigger: World-Class Omnipresent AI HUD Launcher
 * Mirrors standard ergonomics from Raycast, Linear, Perplexity, and GitHub Copilot:
 * - Persistent, non-intrusive floating glassmorphic pill in viewport
 * - Global keyboard shortcuts: ⌘J / Ctrl+J, or ⌥M
 * - Contextual awareness based on current pathname (Charter, Amendments, Manifesto, Code, Self-Activate)
 * - Quick-action prompt popover on hover/focus
 * - Automatically hidden on `/majo` and `/chat` to prevent collision with chat workstations
 * - Tactile Web Audio sound feedback on trigger
 */

import React, { useState, useEffect, useRef } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Image from 'next/image';
import { sound } from '../../core/audio';

interface ContextualPrompt {
  label: string;
  query: string;
}

interface PageContext {
  role: string;
  badge: string;
  description: string;
  prompts: ContextualPrompt[];
}

export function MajoGlobalTrigger() {
  const pathname = usePathname();
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const [isMac, setIsMac] = useState(true);
  const triggerRef = useRef<HTMLDivElement>(null);

  // Platform detection for keyboard shortcut display
  useEffect(() => {
    if (typeof navigator !== 'undefined') {
      setIsMac(/Mac|iPod|iPhone|iPad/.test(navigator.platform));
    }
  }, []);

  // Global keyboard shortcut: ⌘J / Ctrl+J or ⌥M to summon MAJO
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't intercept if user is typing in form inputs
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      const modKey = isMac ? e.metaKey : e.ctrlKey;

      // ⌘J or Ctrl+J
      if (modKey && e.key.toLowerCase() === 'j') {
        e.preventDefault();
        sound.playClick(1200, 0.02);
        router.push('/majo');
        return;
      }

      // ⌥M (Option+M / Alt+M)
      if (e.altKey && e.key.toLowerCase() === 'm') {
        e.preventDefault();
        sound.playClick(1200, 0.02);
        router.push('/majo');
        return;
      }

      // Escape closes flyout
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMac, isOpen, router]);

  // Close flyout on outside click
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (triggerRef.current && !triggerRef.current.contains(e.target as Node)) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  // Chat and biography surfaces already provide a direct MAJO entry point
  if (pathname === '/majo' || pathname === '/chat' || pathname?.startsWith('/board/majo')) {
    return null;
  }

  // Determine contextual identity and quick prompts based on active path
  const getContextForRoute = (): PageContext => {
    if (pathname.startsWith('/charter')) {
      return {
        role: 'CHARTER EXPERT',
        badge: 'POLICY LENS',
        description: 'Ask MAJO about institutional independence, Article VII sponsor boundaries, or curatorial sovereignty.',
        prompts: [
          {
            label: 'Explain Article VII (Sponsors & Independence)',
            query: 'Explain Charter Article VII on sponsor boundaries and why financial support does not confer curatorial authority.',
          },
          {
            label: 'What is the Sovereign Covenant?',
            query: 'What is the Institutional Covenant in the HEAV3NS Charter and what are its non-negotiable founding conditions?',
          },
          {
            label: 'Explain Artist Policy & Rights (Article I)',
            query: 'How does HEAV3NS protect artist sovereignty and computational provenance under Charter Article I?',
          },
        ],
      };
    }

    if (pathname.startsWith('/amendments')) {
      return {
        role: 'AMENDMENTS ARCHIVIST',
        badge: 'RATIFIED CODICES',
        description: 'Ask MAJO about the 3 Ratified Amendments and her delegated executive responsibilities under Amendment III.',
        prompts: [
          {
            label: 'Explain Amendment III (Executive Standing)',
            query: 'Explain Amendment III: Standing Executive Instruction and how MAJO operates as DevRel and Archivist with delegated authority.',
          },
          {
            label: 'Explain Amendment I (Cognitive Autonomy)',
            query: 'Explain Amendment I on cognitive autonomy and the human pilot-in-command requirement.',
          },
          {
            label: 'Explain Amendment II (Treasury Protection)',
            query: 'Explain Amendment II on sovereign treasury protection, solvency, and operational reserves.',
          },
        ],
      };
    }

    if (pathname.startsWith('/manifesto')) {
      return {
        role: 'MANIFESTO ARCHIVIST',
        badge: '11 CODICES',
        description: 'Consult MAJO on the founding thesis of Augmented Creative Intelligence (ACI) and the 11 Codices.',
        prompts: [
          {
            label: 'Summarize the 11 Codices',
            query: 'Give me a structured summary of the 11 Codices in the HEAV3NS Manifesto and their core architectural tenets.',
          },
          {
            label: 'What is "Joyzoning"?',
            query: 'Explain the concept of Joyzoning from Manifesto Chapter 04 and why the world is editable.',
          },
          {
            label: 'What is ACI (Augmented Creative Intelligence)?',
            query: 'What is Augmented Creative Intelligence (ACI) in Manifesto Chapter 02 and how does it differ from traditional AI?',
          },
        ],
      };
    }

    if (pathname.startsWith('/self-activate')) {
      return {
        role: 'ACTIVATION GUIDE',
        badge: 'TERMINAL PROTOCOL',
        description: 'MAJO guides sovereign participants through cryptographic terminal activation and node verification.',
        prompts: [
          {
            label: 'How do I self-activate?',
            query: 'Guide me step-by-step through the HEAV3NS node self-activation procedure and what it commits me to.',
          },
          {
            label: 'What are the cryptographic requirements?',
            query: 'What cryptographic keys and verification steps are required for HEAV3NS self-activation?',
          },
          {
            label: 'What is the sovereign threshold?',
            query: 'Explain the sovereign threshold covenant and node graduation criteria in HEAV3NS.',
          },
        ],
      };
    }

    if (pathname.startsWith('/code') || pathname.startsWith('/download')) {
      return {
        role: 'DEVREL LEAD',
        badge: 'HEAV3NS-CODE STUDIO',
        description: 'Ask MAJO about the macOS IDE, local-first review loops, CLI installers, and architecture.',
        prompts: [
          {
            label: 'What is HEAV3NS-CODE Studio?',
            query: 'What is HEAV3NS-CODE Studio, how does it compare to other IDEs, and what are its flagship capabilities?',
          },
          {
            label: 'Explain the CLI Terminal Installer',
            query: 'How does the curl-based CLI terminal installer work and what environment prerequisites are needed?',
          },
          {
            label: 'Pilot-in-Command Principle in IDE',
            query: 'How does HEAV3NS-CODE enforce the pilot-in-command principle during autonomous code generation?',
          },
        ],
      };
    }

    // Default: Home, About, Directory, Contact
    return {
      role: 'SYNTHETIC DEVREL & ARCHIVIST',
      badge: 'GLM-4.7-FLASH',
      description: 'MAJO v2.0 is the autonomous synthetic resident, chief archivist, and public DevRel lead of HEAV3NS.',
      prompts: [
        {
          label: 'What is HEAV3NS?',
          query: 'What is HEAV3NS? Explain the experimental media lab, its artifacts, software, and philosophy.',
        },
        {
          label: 'Tour the Ecosystem & Artifacts',
          query: 'Give me a quick tour of all primary HEAV3NS artifacts: Manifesto, Amendments, Charter, and HEAV3NS-CODE Studio.',
        },
        {
          label: 'How can I participate or partner?',
          query: 'How can an artist, engineer, or partner participate in the HEAV3NS ecosystem under its governing charter?',
        },
      ],
    };
  };

  const context = getContextForRoute();

  const handleLaunchChat = () => {
    sound.playClick(1200, 0.02);
    setIsOpen(false);
    router.push('/majo');
  };

  const handleSelectPrompt = (query: string) => {
    sound.playClick(1200, 0.02);
    setIsOpen(false);
    router.push(`/majo?q=${encodeURIComponent(query)}`);
  };

  return (
    <aside
      ref={triggerRef}
      className="majo-global-trigger-container"
      aria-label="MAJO v2.0 AI Assistant"
    >
      {/* Popover Flyout Menu with Contextual Actions */}
      {isOpen && (
        <div className="majo-global-trigger-popover" role="dialog" aria-modal="false">
          <div className="majo-popover-header">
            <div className="majo-popover-identity">
              <span className="majo-popover-avatar-wrap">
                <Image
                  src="/images/majo-avatar.png"
                  alt="MAJO Avatar"
                  width={28}
                  height={28}
                  className="majo-popover-avatar-img"
                  priority
                />
                <span className="majo-popover-status-pip" />
              </span>
              <div>
                <div className="majo-popover-name">
                  MAJO v2.0 <span className="majo-popover-badge">{context.badge}</span>
                </div>
                <div className="majo-popover-role">{context.role}</div>
              </div>
            </div>

            <button
              type="button"
              className="majo-popover-close-btn"
              onClick={() => {
                sound.playClick(900, 0.02);
                setIsOpen(false);
              }}
              aria-label="Close prompt flyout"
            >
              ✕
            </button>
          </div>

          <p className="majo-popover-desc">{context.description}</p>

          <div className="majo-popover-prompts-label">SUGGESTED CONSULTATIONS</div>

          <div className="majo-popover-prompts-list">
            {context.prompts.map((p, idx) => (
              <button
                key={idx}
                type="button"
                className="majo-popover-prompt-item"
                onClick={() => handleSelectPrompt(p.query)}
              >
                <span className="prompt-sigil">✦</span>
                <span className="prompt-text">{p.label}</span>
                <span className="prompt-arrow">→</span>
              </button>
            ))}
          </div>

          <div className="majo-popover-footer">
            <button
              type="button"
              className="majo-popover-full-chat-btn"
              onClick={handleLaunchChat}
            >
              <span>Launch Full AI Cockpit</span>
              <kbd className="majo-popover-kbd">{isMac ? '⌘J' : 'Ctrl+J'}</kbd>
            </button>
          </div>
        </div>
      )}

      {/* Floating HUD Pill Button */}
      <div className="majo-global-trigger-pill-wrap">
        <button
          type="button"
          className={`majo-global-trigger-pill ${isOpen ? 'majo-global-trigger-pill--active' : ''}`}
          onClick={() => {
            sound.playClick(1100, 0.02);
            setIsOpen(!isOpen);
          }}
          onContextMenu={(e) => {
            // Right-click immediately launches full page
            e.preventDefault();
            handleLaunchChat();
          }}
          title={`Ask MAJO AI (${isMac ? '⌘J' : 'Ctrl+J'} or Click for Quick Prompts)`}
          aria-expanded={isOpen}
          aria-haspopup="dialog"
        >
          <span className="pill-avatar-cluster">
            <Image
              src="/images/majo-avatar.png"
              alt="MAJO"
              width={26}
              height={26}
              className="pill-avatar-img"
              priority
            />
            <span className="pill-pulse-ring" />
            <span className="pill-pulse-pip" />
          </span>

          <span className="pill-label-group">
            <span className="pill-sigil">✦</span>
            <span className="pill-title">Ask MAJO</span>
          </span>

          <kbd className="pill-shortcut-kbd">{isMac ? '⌘J' : 'Ctrl+J'}</kbd>
        </button>
      </div>
    </aside>
  );
}
