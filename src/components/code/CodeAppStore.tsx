'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { CodeGallery } from './CodeGallery';
import { SpecialistViewer } from './SpecialistViewer';
import { CodeInstallModal, type TabKey } from './CodeInstallModal';
import { CodeCommandPalette } from './CodeCommandPalette';
import { CodeTelemetryModal } from './CodeTelemetryModal';
import { CodeActivityTicker, type ActivityEvent } from './CodeActivityTicker';
import { CodeMilestoneBanner } from './CodeMilestoneBanner';
import { CodeMilestoneModal } from './CodeMilestoneModal';
import { CodeGenesisPass } from './CodeGenesisPass';
import { CodeSwarmRadar } from './CodeSwarmRadar';
import { CodeFloatingDock } from './CodeFloatingDock';
import { CodeSubNav } from './CodeSubNav';
import { CodeFlightManifest } from './CodeFlightManifest';
import { CodeToast, type ToastMessage } from './CodeToast';
import { usePlatformDetection } from './usePlatformDetection';
import { useLatestRelease } from './useLatestRelease';
import {
  APP_SPECS,
  FLIGHT_BENCHMARKS,
  VERSION_HISTORY,
} from '../../domain/code-data';

export function CodeAppStore() {
  const release = useLatestRelease();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalInitialTab, setModalInitialTab] = useState<TabKey>('direct');
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const [telemetryModalOpen, setTelemetryModalOpen] = useState(false);
  const [roadmapModalOpen, setRoadmapModalOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [showFloatingDock, setShowFloatingDock] = useState(false);
  const [activeSection, setActiveSection] = useState('overview');
  const [copiedTerminal, setCopiedTerminal] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [stats, setStats] = useState({
    activeInstallations: 89,
    totalInstalls: 1420,
    installerRuns: 341,
    genesisRemaining: 1080,
    activeCountries: 42,
    milestones: {
      currentTier: 2,
      currentTierName: 'Sovereign Network Wave',
      targetTotal: 2500,
      progressPercent: 57,
      waveProgressPercent: 57,
      nextUnlock: 'v0.2.0 Multi-Pod Fleet Sync & Homebrew Tap Formula',
      previousUnlock: 'Genesis Flight Runtime & Hardened Gatekeeper Clearance',
    },
    recentActivity: [] as ActivityEvent[],
  });

  useEffect(() => {
    // Live metrics come from the Cloudflare Worker, which is not part of `next dev`.
    if (process.env.NODE_ENV === 'development') return;

    fetch('/api/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.activeInstallations === 'number') {
          setStats({
            activeInstallations: data.activeInstallations,
            totalInstalls: data.totalInstalls || 1420,
            installerRuns: data.installerRuns || 341,
            genesisRemaining: data.genesisRemaining || 1080,
            activeCountries: data.activeCountries || 42,
            milestones: data.milestones || {
              currentTier: 2,
              currentTierName: 'Sovereign Network Wave',
              targetTotal: 2500,
              progressPercent: Math.round(((data.totalInstalls || 1420) / 2500) * 100),
              waveProgressPercent: 57,
              nextUnlock: 'v0.2.0 Multi-Pod Fleet Sync & Homebrew Tap Formula',
              previousUnlock: 'Genesis Flight Runtime & Hardened Gatekeeper Clearance',
            },
            recentActivity: data.recentActivity || [],
          });
        }
      })
      .catch(() => {});
  }, []);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const platform = usePlatformDetection();

  type TerminalProtocol = 'curl' | 'brew' | 'git';

  const PROTOCOL_CONFIG: Record<
    TerminalProtocol,
    {
      name: string;
      icon: string;
      command: string;
      subtitle: string;
      tag: string;
    }
  > = {
    curl: {
      name: 'curl',
      icon: '⚡',
      command: 'curl -fsSL https://heav3ns.com/install.sh | bash',
      subtitle: '⚡ 1,420+ Installs • 🛡️ Signed & Notarized • Apple Silicon & Intel · macOS 14+',
      tag: 'FAST INSTALLER',
    },
    brew: {
      name: 'brew',
      icon: '🍺',
      command: 'brew install cardsorting/tap/heav3ns-code',
      subtitle: '🍺 Official Homebrew Tap • Auto-upgraded with brew upgrade • Apple Silicon & Intel',
      tag: 'PACKAGE MANAGER',
    },
    git: {
      name: 'git clone',
      icon: '🐙',
      command: 'git clone https://github.com/CardSorting/HEAV3NS-CODE.git',
      subtitle: '🐙 Apache-2.0 License • Full Source & Spider AST Engine • Contributor Ready',
      tag: 'SOURCE REPOSITORY',
    },
  };

  const [terminalProtocol, setTerminalProtocol] = useState<TerminalProtocol>('curl');
  const [repoCloneMethod, setRepoCloneMethod] = useState<'https' | 'ssh' | 'cli'>('https');
  const [copiedClone, setCopiedClone] = useState(false);

  const cloneCommands = {
    https: 'git clone https://github.com/CardSorting/HEAV3NS-CODE.git',
    ssh: 'git clone git@github.com:CardSorting/HEAV3NS-CODE.git',
    cli: 'gh repo clone CardSorting/HEAV3NS-CODE',
  };

  const directDmgUrl = release.dmg.url;
  const directZipUrl = release.zip.url;
  const gumroadUrl = 'https://goldeneggie.gumroad.com/l/hkipiu';
  const terminalCommand = PROTOCOL_CONFIG[terminalProtocol].command;
  const gatekeeperCommand = 'spctl --assess --type execute --verbose=2 /Applications/HEAV3NS-CODE.app';

  const copyText = async (text: string, successMessage: string, icon: string) => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard access is unavailable');
      await navigator.clipboard.writeText(text);
      setToast({ id: Date.now().toString(), icon, message: successMessage });
      return true;
    } catch {
      setToast({
        id: Date.now().toString(),
        icon: '⚠️',
        message: 'Could not copy to clipboard. Check browser permissions and try again.',
      });
      return false;
    }
  };

  const copyTerminal = async (protocolOverride?: TerminalProtocol) => {
    const proto = protocolOverride || terminalProtocol;
    const current = PROTOCOL_CONFIG[proto];
    if (await copyText(current.command, `Copied ${current.name} installer command.`, current.icon)) {
      setCopiedTerminal(true);
      window.setTimeout(() => setCopiedTerminal(false), 2500);
    }
  };

  const copyCloneCommand = async () => {
    const cmd = cloneCommands[repoCloneMethod];
    if (await copyText(cmd, 'Copied Git clone command.', '🐙')) {
      setCopiedClone(true);
      window.setTimeout(() => setCopiedClone(false), 2500);
    }
  };

  const triggerDirectDownload = () => {
    setToast({
      id: Date.now().toString(),
      icon: '⬇️',
      message: `Initiating download: ${release.dmg.filename} (${platform.architectureTag})`,
    });
    window.location.href = directDmgUrl;
  };

  const openInstallModalWithTab = (tab: TabKey = 'direct') => {
    setModalInitialTab(tab);
    setModalOpen(true);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduceMotion ? 'instant' : 'smooth', block: 'start' });
      setActiveSection(id);
    }
  };

  const isAnyModalOpenRef = useRef(false);
  useEffect(() => {
    isAnyModalOpenRef.current = modalOpen || commandPaletteOpen || telemetryModalOpen || roadmapModalOpen;
  }, [modalOpen, commandPaletteOpen, telemetryModalOpen, roadmapModalOpen]);

  useEffect(() => {
    const handleScroll = () => {
      setShowFloatingDock(window.scrollY > 450);
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target instanceof HTMLElement ? e.target : null;
      const tag = target?.tagName.toLowerCase();
      const isEditing = tag === 'input' || tag === 'textarea' || tag === 'select' || target?.isContentEditable;
      const isControl = target?.closest('button, a, [role="button"], [role="tab"], summary');
      if (isEditing || (isControl && !(e.metaKey || e.ctrlKey))) {
        return;
      }

      if (isAnyModalOpenRef.current) {
        if (e.key === 'Escape') {
          setDropdownOpen(false);
          setModalOpen(false);
          setCommandPaletteOpen(false);
          setTelemetryModalOpen(false);
          setRoadmapModalOpen(false);
        }
        return;
      }

      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setDropdownOpen(false);
        setModalOpen(false);
        setCommandPaletteOpen(false);
        setTelemetryModalOpen(false);
        setRoadmapModalOpen(false);
      } else if ((e.key === 'c' || e.key === 'C') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        copyTerminal();
      } else if ((e.key === 'd' || e.key === 'D') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        triggerDirectDownload();
      } else if ((e.key === '?' || e.key === 'o' || e.key === 'O') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        openInstallModalWithTab('direct');
      } else if ((e.key === 't' || e.key === 'T') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setTelemetryModalOpen((prev) => !prev);
      } else if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        setRoadmapModalOpen((prev) => !prev);
      } else if ((e.key === 'g' || e.key === 'G') && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        window.open('https://github.com/CardSorting/HEAV3NS-CODE', '_blank', 'noopener,noreferrer');
      } else if (e.key === '1' && !e.metaKey && !e.ctrlKey) {
        setTerminalProtocol('curl');
      } else if (e.key === '2' && !e.metaKey && !e.ctrlKey) {
        setTerminalProtocol('brew');
      } else if (e.key === '3' && !e.metaKey && !e.ctrlKey) {
        setTerminalProtocol('git');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKeyDown);

    // IntersectionObserver to observe sections and update active sub-nav pill
    const sectionIds = [
      'overview',
      'milestones',
      'swarm-radar',
      'showcase',
      'changelog',
      'specialists',
      'architecture',
      'repository',
      'specs',
      'benchmarks',
      'flight-deck',
    ];
    const observers: IntersectionObserver[] = [];

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort(
            (a, b) =>
              Math.abs(a.boundingClientRect.top - window.innerHeight * 0.3) -
              Math.abs(b.boundingClientRect.top - window.innerHeight * 0.3)
          );
        if (visibleSections[0]) setActiveSection(visibleSections[0].target.id);
      },
      {
        rootMargin: '-20% 0px -55% 0px',
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    observers.push(observer);

    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKeyDown);
      observers.forEach((obs) => obs.disconnect());
    };
  }, [platform, terminalProtocol, repoCloneMethod]);

  return (
    <div className="heav3ns-experience code-appstore">
      <a className="skip-link" href="#store-main">
        Skip to App Store content
      </a>

      {/* Global Masthead */}
      <header className="masthead code-masthead" role="banner">
        <div className="masthead__brand-group">
          <Link href="/" className="wordmark" aria-label="HEAV3NS Experimental Media Lab home">
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash">∕</span>
          <span className="masthead__route-tag">HEAV3NS-CODE</span>
        </div>

        <div className="masthead__status">
          <span className="status-dot status-dot--acid" />
          <span className="status-label">MAC APP STORE NATIVE PREVIEW // {release.versionTag}</span>
        </div>

        <nav className="masthead__actions" aria-label="Main navigation">
          <Link
            href="/majo"
            className="masthead__nav-link masthead__nav-link--accent"
            title="MAJO v2.0 DevRel Lead & Synthetic Resident"
          >
            ✦ MAJO AI
          </Link>
          <Link href="/cinematics" className="masthead__nav-link">CINEMATICS</Link>
          <Link
            href="/research"
            className="masthead__nav-link masthead__nav-link--accent"
            title="HEAV3NS Working Papers: Intent-Driven Development"
          >
            RESEARCH
          </Link>
          <Link
            href="/governance"
            className="masthead__nav-link"
            style={{ color: '#d4af37', fontWeight: 700, borderColor: 'rgba(212, 175, 55, 0.4)' }}
            title="Executive Commission 001: Foundational Governance Model"
          >
            👑 GOVERNANCE
          </Link>
          <Link
            href="/practitioners"
            className="masthead__nav-link"
            style={{ color: '#f3e5ab' }}
            title="Practitioner Sovereignty & Autonomy Covenant"
          >
            PRACTITIONERS
          </Link>
          <Link
            href="/practitioners/agents"
            className="masthead__nav-link"
            style={{ color: '#4fc3f7' }}
            title="Agentic Protocol for AI Agents"
          >
            AGENTS (AI)
          </Link>
          <Link href="/manifesto" className="masthead__nav-link">MANIFESTO</Link>
          <Link href="/self-activate" className="masthead__nav-link">SELF-ACTIVATE</Link>
          <Link href="/about" className="masthead__nav-link">
            <span className="home-origin-full">ORIGIN ∕∕ </span>UTAH
          </Link>
          <Link href="/directory" className="masthead__nav-link">
            DIRECTORY
          </Link>
        </nav>
      </header>

      {/* Sticky Segmented Sub-Navigation Bar (Linear / Apple product pattern) */}
      <CodeSubNav
        activeSection={activeSection}
        onOpenModal={() => openInstallModalWithTab('direct')}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onOpenTelemetry={() => setTelemetryModalOpen(true)}
        onOpenRoadmap={() => setRoadmapModalOpen(true)}
        activeNodesCount={stats.activeInstallations}
        progressPercent={stats.milestones.progressPercent}
        platformLabel={platform.platformLabel}
      />

      {/* Main App Store Surface */}
      <main id="store-main" className="store-body">
        {/* Breadcrumb Header */}
        <div className="store-breadcrumbs">
          <Link href="/">HEAV3NS LAB</Link>
          <span>›</span>
          <span>DEVELOPER TOOLS</span>
          <span>›</span>
          <span className="store-breadcrumbs__active">HEAV3NS-CODE</span>
        </div>

        {/* Real-time Global Node Propagation Feed */}
        {stats.recentActivity && stats.recentActivity.length > 0 && (
          <CodeActivityTicker
            events={stats.recentActivity}
            onOpenTelemetry={() => setTelemetryModalOpen(true)}
          />
        )}

        {/* Hero App Card */}
        <section id="overview" className="store-hero-card" aria-labelledby="app-title">
          <div className="store-hero-card__main">
            <div className="store-app-icon-wrap">
              <Image
                src="/images/code/AppIcon-Master.png"
                alt="HEAV3NS-CODE app icon featuring a silver-haired crowned pilot"
                width={140}
                height={140}
                priority
                className="store-app-icon"
              />
              <span className="store-app-icon-sheen" aria-hidden="true" />
            </div>

            <div className="store-hero-card__details">
              <div className="store-hero-card__tags">
                <span className="store-pill store-pill--acid">
                  ⚡ {platform.platformLabel.toUpperCase()}
                </span>
                <button
                  type="button"
                  className="store-pill store-pill--interactive"
                  onClick={() => setTelemetryModalOpen(true)}
                  title="Click to view Sovereign Network & Telemetry HUD [T]"
                >
                  <span className="status-dot status-dot--acid" />
                  <span>{stats.activeInstallations} ACTIVE NODES</span>
                  <span className="store-pill-arrow">›</span>
                </button>
                <a
                  href="https://github.com/CardSorting/HEAV3NS-CODE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="store-pill store-pill--interactive"
                  title="CardSorting/HEAV3NS-CODE on GitHub (Apache 2.0)"
                  style={{ textDecoration: 'none' }}
                >
                  🐙 OPEN SOURCE
                </a>
                <span className="store-pill">LOCAL-FIRST</span>
                <span className="store-pill">NATIVE APPKIT</span>
                <span className="store-pill">CLI COCKPIT</span>
              </div>
              <h1 id="app-title" className="store-app-title">
                HEAV3NS-CODE
              </h1>
              <p className="store-app-tagline">
                Your cockpit for the tight coding loop. Local-first AI agent for macOS.
              </p>
              <div className="store-app-author">
                <span>By</span> <strong>CardSorting / HEAV3NS Media Lab</strong> •{' '}
                <a
                  href="https://github.com/CardSorting/HEAV3NS-CODE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="store-meta-link"
                  style={{ color: 'var(--acid)', textDecoration: 'none' }}
                >
                  GitHub (CardSorting/HEAV3NS-CODE)
                </a>{' '}
                • <span>Direct Edge CDN & Gumroad</span>
              </div>
            </div>
          </div>

          {/* Action CTAs */}
          <div className="store-hero-card__actions">
            <div className="store-split-btn-group" ref={dropdownRef}>
              <a
                href={directDmgUrl}
                className="store-split-btn-primary"
                id="get-app-button"
                onClick={(e) => {
                  e.preventDefault();
                  triggerDirectDownload();
                }}
              >
                <span>{platform.primaryButtonLabel}</span>
                <small>{platform.primaryButtonSubtext}</small>
              </a>

              <button
                type="button"
                className="store-split-btn-toggle"
                onClick={() => setDropdownOpen(!dropdownOpen)}
                aria-expanded={dropdownOpen}
                aria-label="Select alternative download format or installation method"
              >
                <span style={{ transform: dropdownOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.15s ease' }}>
                  ▼
                </span>
              </button>

              {dropdownOpen && (
                <div className="store-dropdown-menu" role="menu">
                  <a
                    href={directDmgUrl}
                    className="store-dropdown-item"
                    role="menuitem"
                    onClick={() => {
                      setDropdownOpen(false);
                      triggerDirectDownload();
                    }}
                  >
                    <div>
                      <strong>🍏 Apple Silicon DMG</strong>
                      <div className="store-dropdown-item-meta">M1 / M2 / M3 / M4 • Recommended</div>
                    </div>
                    <span className="store-dropdown-item-meta">~{release.dmg.sizeFormatted}B</span>
                  </a>

                  <a
                    href={directZipUrl}
                    className="store-dropdown-item"
                    role="menuitem"
                    onClick={() => {
                      setDropdownOpen(false);
                      setToast({
                        id: Date.now().toString(),
                        icon: '📦',
                        message: `Downloading standalone ZIP: ${release.zip.filename}`,
                      });
                    }}
                  >
                    <div>
                      <strong>📦 Standalone ZIP</strong>
                      <div className="store-dropdown-item-meta">Direct extraction • Zero mount</div>
                    </div>
                    <span className="store-dropdown-item-meta">~{release.zip.sizeFormatted}B</span>
                  </a>

                  <div className="store-dropdown-divider" />

                  <button
                    type="button"
                    className="store-dropdown-item"
                    role="menuitem"
                    onClick={() => {
                      setDropdownOpen(false);
                      copyTerminal();
                    }}
                  >
                    <div>
                      <strong>⌨️ Terminal One-Liner</strong>
                      <div className="store-dropdown-item-meta">curl -fsSL https://heav3ns.com/install.sh | bash</div>
                    </div>
                    <span className="store-dropdown-item-meta">COPY [C]</span>
                  </button>

                  <a
                    href={gumroadUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="store-dropdown-item"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <div>
                      <strong>🛍️ Gumroad ($0+ PWYW)</strong>
                      <div className="store-dropdown-item-meta">Backer updates & library receipt</div>
                    </div>
                    <span className="store-dropdown-item-meta">WEB</span>
                  </a>

                  <a
                    href="https://github.com/CardSorting/HEAV3NS-CODE"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="store-dropdown-item"
                    role="menuitem"
                    onClick={() => setDropdownOpen(false)}
                  >
                    <div>
                      <strong>🐙 GitHub Repository</strong>
                      <div className="store-dropdown-item-meta">Open-source code, Apache 2.0 & issues</div>
                    </div>
                    <span className="store-dropdown-item-meta">SRC ↗</span>
                  </a>

                  <div className="store-dropdown-divider" />

                  <button
                    type="button"
                    className="store-dropdown-item"
                    role="menuitem"
                    onClick={() => {
                      setDropdownOpen(false);
                      setModalOpen(true);
                    }}
                  >
                    <div>
                      <strong>🔑 Verify SHA-256 Checksum</strong>
                      <div className="store-dropdown-item-meta">Checksum and Apple signature verification</div>
                    </div>
                    <span className="store-dropdown-item-meta">GUIDE [?]</span>
                  </button>
                </div>
              )}
            </div>

            <a
              href="https://github.com/CardSorting/HEAV3NS-CODE"
              target="_blank"
              rel="noopener noreferrer"
              className="store-btn-secondary"
              aria-label="View HEAV3NS-CODE open-source repository on GitHub"
              title="Open GitHub repository (CardSorting/HEAV3NS-CODE) [Shortcut: G]"
              style={{ textDecoration: 'none' }}
            >
              <code>🐙 GITHUB <span className="store-kbd">G</span></code>
            </a>

            <button
              type="button"
              className="store-btn-secondary"
              onClick={() => setModalOpen(true)}
              aria-label="View installation details, checksum, and alternate formats"
            >
              <code>OPTIONS & CHECKSUM <span className="store-kbd">?</span></code>
            </button>
          </div>

          {/* In-Hero Terminal Fast-Installer Pill (Mirroring Bun / Ghostty / Ollama) */}
          <div className="store-hero-terminal">
            <div className="store-hero-terminal__tabs" role="tablist" aria-label="Terminal Installation Protocol">
              {(['curl', 'brew', 'git'] as TerminalProtocol[]).map((protoKey, idx) => {
                const proto = PROTOCOL_CONFIG[protoKey];
                const isActive = terminalProtocol === protoKey;
                return (
                  <button
                    key={protoKey}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`store-hero-terminal__tab ${isActive ? 'is-active' : ''}`}
                    onClick={() => setTerminalProtocol(protoKey)}
                    title={`Switch to ${proto.name} installer [Shortcut: ${idx + 1}]`}
                  >
                    <span>{proto.icon}</span>
                    <span>{proto.name}</span>
                    <span className="store-kbd">{idx + 1}</span>
                  </button>
                );
              })}
              <span className="store-hero-terminal__tab-tag">{PROTOCOL_CONFIG[terminalProtocol].tag}</span>
            </div>

            <div className="store-hero-terminal__box">
              <div className="store-hero-terminal__code-group">
                <span className="store-hero-terminal__prompt">$</span>
                <code className="store-hero-terminal__cmd">{terminalCommand}</code>
              </div>
              <button
                type="button"
                className={`store-hero-terminal__copy ${copiedTerminal ? 'is-copied' : ''}`}
                onClick={() => copyTerminal()}
                title="Copy command to clipboard [Shortcut: C]"
              >
                {copiedTerminal ? '✓ COPIED' : (
                  <>
                    <span>COPY</span>
                    <span className="store-kbd">C</span>
                  </>
                )}
              </button>
            </div>
            <div className="store-hero-terminal__sub">
              <span>{PROTOCOL_CONFIG[terminalProtocol].subtitle}</span>
            </div>
          </div>
        </section>

        {/* Metrics Bar Ribbon */}
        <section className="store-metrics-ribbon" aria-label="App ratings and specs">
          <div className="store-metric-item">
            <span className="metric-header">78 CHECKS</span>
            <div className="metric-stars" aria-label="5 out of 5 stars">
              ★★★★★
            </div>
            <span className="metric-footer">Flight Harness 100%</span>
          </div>

          <div className="store-metric-divider" />

          <div className="store-metric-item">
            <span className="metric-header">RANKING</span>
            <span className="metric-large">#1</span>
            <span className="metric-footer">Local Coding Agent</span>
          </div>

          <div className="store-metric-divider" />

          <div className="store-metric-item">
            <span className="metric-header">PLATFORM</span>
            <span className="metric-large">macOS</span>
            <span className="metric-footer">14.0+ Sonoma or later</span>
          </div>

          <div className="store-metric-divider" />

          <div className="store-metric-item">
            <span className="metric-header">PRIVACY</span>
            <span className="metric-large">0 KB</span>
            <span className="metric-footer">Telemetry Collected</span>
          </div>

          <div className="store-metric-divider" />

          <div
            className="store-metric-item store-metric-item--clickable"
            onClick={() => setTelemetryModalOpen(true)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') setTelemetryModalOpen(true);
            }}
            aria-label="View active sovereign nodes telemetry details"
          >
            <span className="metric-header">ACTIVE NODES</span>
            <span className="metric-large">{stats.activeInstallations}</span>
            <span className="metric-footer">{stats.totalInstalls.toLocaleString()}+ Lifetime Installs ›</span>
          </div>
        </section>

        {/* Curatory Community Adoption Milestone Progress Banner & Genesis Operator Slip */}
        <section id="milestones">
          <CodeMilestoneBanner
            totalInstalls={stats.totalInstalls}
            genesisRemaining={stats.genesisRemaining}
            milestones={stats.milestones}
            onOpenRoadmap={() => setRoadmapModalOpen(true)}
          />

          <CodeGenesisPass
            totalInstalls={stats.totalInstalls}
            genesisRemaining={stats.genesisRemaining}
            onDownloadDmg={triggerDirectDownload}
            onCopyTerminal={copyTerminal}
            onOpenTelemetry={() => setTelemetryModalOpen(true)}
            onOpenRoadmap={() => setRoadmapModalOpen(true)}
          />
        </section>

        {/* Full-Width Cinematic Global Sovereign Swarm Radar & Adoption Curve */}
        <section id="swarm-radar" aria-label="Global Sovereign Swarm Radar & Adoption Curve">
          <CodeSwarmRadar
            events={stats.recentActivity}
            activeCount={stats.activeInstallations}
            totalInstalls={stats.totalInstalls}
            genesisRemaining={stats.genesisRemaining}
            isCinematic={true}
          />
        </section>

        {/* Interactive Screenshot Showcase */}
        <section id="showcase">
          <CodeGallery />
        </section>

        {/* What's New / Release Notes Section */}
        <section id="changelog" className="store-whats-new" aria-labelledby="whats-new-title">
          <div className="store-whats-new__header">
            <div>
              <span className="store-section-tag">VERSION HISTORY</span>
              <h2 id="whats-new-title" className="store-whats-new__title">
                What’s New in {VERSION_HISTORY[0].version}
              </h2>
            </div>
            <div className="store-whats-new__meta">
              <span className="store-badge store-badge--acid">{VERSION_HISTORY[0].tag}</span>
              <span className="store-whats-new__date">{VERSION_HISTORY[0].date}</span>
            </div>
          </div>

          <div className="store-whats-new__content">
            <p className="store-whats-new__headline">{VERSION_HISTORY[0].headline}</p>
            <ul className="store-whats-new__list">
              {VERSION_HISTORY[0].changes.map((change, i) => (
                <li key={i}>{change}</li>
              ))}
            </ul>
          </div>
        </section>

        {/* AI Specialist Persona Simulator */}
        <section id="specialists">
          <SpecialistViewer />
        </section>

        {/* Core Pillars / Mission Profile */}
        <section id="architecture" className="store-pillars" aria-labelledby="pillars-title">
          <div className="store-pillars__header">
            <span className="store-section-tag">DESIGN THESIS & ARCHITECTURE</span>
            <h2 id="pillars-title" className="store-pillars__title">
              Precision at Speed. Pilot in Command.
            </h2>
            <p className="store-pillars__sub">
              Every agent has a flight profile. Cargo planes carry the operation; fighter jets are built for tight turns.
              HEAV3NS takes the fighter-jet mission: one focused coding task close to the code—inspect context, make a scoped change, verify it, then hand control back to the developer.
            </p>
          </div>

          <div className="store-pillars__grid">
            <div className="store-pillar-card">
              <div className="store-pillar-card__icon">🎯</div>
              <h3 className="store-pillar-card__title">The Fighter-Jet Profile</h3>
              <p className="store-pillar-card__text">
                Designed for high velocity inside the inner loop. Takes tightly scoped directives, performs bounded context scans, applies changes, and runs verifications before returning control.
              </p>
            </div>

            <div className="store-pillar-card">
              <div className="store-pillar-card__icon">🕹️</div>
              <h3 className="store-pillar-card__title">Operate Mode</h3>
              <p className="store-pillar-card__text">
                Communicate intent, observe the agent in real time, inspect evidence, and approve or deny operations directly. You don’t need to fight an editor: conversation leads the workspace.
              </p>
            </div>

            <div className="store-pillar-card">
              <div className="store-pillar-card__icon">⏪</div>
              <h3 className="store-pillar-card__title">Reviewable Recovery</h3>
              <p className="store-pillar-card__text">
                Automatic before/after Git checkpoints for every instruction. If an AI edit produces regressions or hallucinates, a single click restores your working state with complete safety.
              </p>
            </div>

            <div className="store-pillar-card">
              <div className="store-pillar-card__icon">🕷️</div>
              <h3 className="store-pillar-card__title">Spider AST Checks</h3>
              <p className="store-pillar-card__text">
                Instant syntax parsing, import resolution, and advisory cycle detection without the weight and latency of heavy language server daemons. Sub-85ms workspace perception.
              </p>
            </div>
          </div>
        </section>

        {/* Dedicated Open-Source & GitHub Architecture Hub */}
        <section id="repository" className="store-repo-section" aria-labelledby="repo-title">
          <div className="store-repo-section__header">
            <div className="store-repo-badge-wrap">
              <span className="store-section-tag">OPEN SOURCE ARCHITECTURE</span>
              <span className="store-badge store-badge--acid">APACHE-2.0 LICENSE</span>
            </div>
            <h2 id="repo-title" className="store-repo-title">
              Inspect, Verify & Extend on GitHub
            </h2>
            <p className="store-repo-sub">
              HEAV3NS-CODE is an open sovereign developer platform built on zero telemetry, local deterministic checkpointing, and independent compiler engines. Full source code, flight test suites, and architectural blueprints are published under the Apache-2.0 license.
            </p>
          </div>

          {/* Repository Quick Stats & Actions */}
          <div className="store-repo-hero-card">
            <div className="store-repo-hero-main">
              <div className="store-repo-octo-icon">
                <svg width="34" height="34" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
              </div>
              <div className="store-repo-info">
                <div className="store-repo-org-line">
                  <span className="store-repo-org">CardSorting</span>
                  <span className="store-repo-slash">/</span>
                  <span className="store-repo-name">HEAV3NS-CODE</span>
                  <span className="store-repo-tag-pill">PUBLIC</span>
                  <span className="store-repo-tag-pill store-repo-tag-pill--acid">APACHE 2.0</span>
                </div>
                <p className="store-repo-desc-line">
                  Native macOS local-first AI coding agent with AppKit cockpit, 78-check verification harness & Spider AST engine.
                </p>
              </div>
            </div>

            <div className="store-repo-actions-line">
              <a
                href="https://github.com/CardSorting/HEAV3NS-CODE"
                target="_blank"
                rel="noopener noreferrer"
                className="store-repo-btn-primary"
                title="Open GitHub repository (CardSorting/HEAV3NS-CODE) [Shortcut: G]"
              >
                <span>OPEN ON GITHUB ↗</span>
                <span className="store-kbd">G</span>
              </a>
              <a
                href="https://github.com/CardSorting/HEAV3NS-CODE/releases"
                target="_blank"
                rel="noopener noreferrer"
                className="store-repo-btn-secondary"
              >
                <span>RELEASES & ASSETS ↗</span>
              </a>
              <a
                href="https://github.com/CardSorting/HEAV3NS-CODE/issues"
                target="_blank"
                rel="noopener noreferrer"
                className="store-repo-btn-secondary"
              >
                <span>ISSUES & RFCS ↗</span>
              </a>
            </div>
          </div>

          {/* Multi-Format Git Clone Box with 1-Click Copy */}
          <div className="store-repo-clone-card">
            <div className="store-repo-clone-header">
              <div className="store-repo-clone-tabs" role="tablist">
                {(['https', 'ssh', 'cli'] as const).map((method) => {
                  const isActive = repoCloneMethod === method;
                  return (
                    <button
                      key={method}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      className={`store-repo-clone-tab ${isActive ? 'is-active' : ''}`}
                      onClick={() => setRepoCloneMethod(method)}
                    >
                      {method === 'cli' ? 'GH CLI' : method.toUpperCase()}
                    </button>
                  );
                })}
              </div>
              <span className="store-repo-clone-hint">Clone source repository locally</span>
            </div>

            <div className="store-repo-clone-box">
              <span className="store-repo-clone-prompt">$</span>
              <code className="store-repo-clone-cmd">{cloneCommands[repoCloneMethod]}</code>
              <button
                type="button"
                className={`store-repo-clone-copy-btn ${copiedClone ? 'is-copied' : ''}`}
                onClick={copyCloneCommand}
                title="Copy git clone command"
              >
                {copiedClone ? '✓ COPIED' : 'COPY'}
              </button>
            </div>
          </div>

          {/* Architecture Deep-Dive Blueprint Cards */}
          <div className="store-repo-blueprints-grid">
            <div className="store-repo-blueprint-card">
              <div className="blueprint-card-badge">ADR-135</div>
              <h3 className="blueprint-card-title">Forensic Context Grounding</h3>
              <p className="blueprint-card-text">
                Deterministic substrate auditing with binary checkpointing. Takes before/after Git working tree snapshots for zero-loss recovery from unwanted code hallucinations.
              </p>
              <div className="blueprint-card-meta">
                <span>✓ Git Checkpointing</span>
                <span>✓ Self-Healing Rollbacks</span>
              </div>
            </div>

            <div className="store-repo-blueprint-card">
              <div className="blueprint-card-badge">ADR-136</div>
              <h3 className="blueprint-card-title">Sovereign Direct Routing</h3>
              <p className="blueprint-card-text">
                Direct TLS streaming to Anthropic, OpenAI, or local Ollama / LM Studio endpoints. No middleman relay servers, no telemetry proxies, and no prompt logging.
              </p>
              <div className="blueprint-card-meta">
                <span>✓ 0 Intermediate Daemons</span>
                <span>✓ Apple Keychain AES-256</span>
              </div>
            </div>

            <div className="store-repo-blueprint-card">
              <div className="blueprint-card-badge">SPIDER-V15</div>
              <h3 className="blueprint-card-title">High-Speed Spider AST Scanner</h3>
              <p className="blueprint-card-text">
                Lightweight AST parsing and circular dependency sensing without the CPU overhead and latency of bloated LSP server daemons. Sub-85ms cold workspace perception.
              </p>
              <div className="blueprint-card-meta">
                <span>✓ &lt;85ms Perception</span>
                <span>✓ Ghost Symbol Sensing</span>
              </div>
            </div>

            <div className="store-repo-blueprint-card">
              <div className="blueprint-card-badge">APPKIT-V01</div>
              <h3 className="blueprint-card-title">Native macOS Swift & AppKit</h3>
              <p className="blueprint-card-text">
                Engineered natively for macOS Sonoma & Sequoia. Glassmorphic window frames, discrete menu bar flight monitors, and hardware-accelerated fluid transitions.
              </p>
              <div className="blueprint-card-meta">
                <span>✓ Native Apple Silicon</span>
                <span>✓ Apple Notarized</span>
              </div>
            </div>
          </div>
        </section>

        {/* Specifications & Privacy Nutrition Label Grid */}
        <section id="specs">
          <div className="store-specs-privacy-grid">
            {/* Specifications Table */}
            <div className="store-specs" aria-labelledby="specs-title">
              <span className="store-section-tag">SYSTEM REQUIREMENTS</span>
              <h2 id="specs-title" className="store-specs__title">Information</h2>
              <dl className="store-specs-list">
                {APP_SPECS.map((spec, i) => (
                  <div key={i} className="store-spec-row">
                    <dt className="store-spec-label">{spec.label}</dt>
                    <dd className="store-spec-value">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Privacy Nutrition Card */}
            <div className="store-privacy-card" aria-labelledby="privacy-title">
              <div className="store-privacy-header">
                <span className="store-privacy-shield">🛡️</span>
                <div>
                  <span className="store-section-tag">ZERO TELEMETRY</span>
                  <h2 id="privacy-title" className="store-privacy-title">App Privacy</h2>
                </div>
              </div>

              <div className="store-nutrition-box">
                <div className="nutrition-badge">DATA NOT COLLECTED</div>
                <p className="nutrition-desc">
                  The developer does not collect any personal data, source code, prompt contents, or usage analytics from this application.
                </p>
                <div className="nutrition-breakdown">
                  <div className="nutrition-item">
                    <span className="nutrition-check">✓</span>
                    <div>
                      <strong>Local State Only</strong>
                      <p>Conversations, checkpoints, and files remain strictly on your local disk.</p>
                    </div>
                  </div>
                  <div className="nutrition-item">
                    <span className="nutrition-check">✓</span>
                    <div>
                      <strong>Direct Provider Calls</strong>
                      <p>Model requests travel directly between your machine and your provider with zero intermediate proxies.</p>
                    </div>
                  </div>
                  <div className="nutrition-item">
                    <span className="nutrition-check">✓</span>
                    <div>
                      <strong>Encrypted Keychain Storage</strong>
                      <p>API keys and credentials are saved inside Apple’s native macOS Keychain.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Gatekeeper Transparency & One-Click Clearance Banner */}
            <div className="store-gatekeeper-banner">
              <div className="store-gatekeeper-banner__header">
                <div className="store-gatekeeper-banner__title">
                  <span>🛡️</span>
                  <span>macOS Signature and Notarization</span>
                </div>
                <span className="store-badge store-badge--acid">SOVEREIGN BINARY</span>
              </div>
              <p className="store-gatekeeper-banner__desc">HEAV3NS-CODE is Developer ID signed, notarized, and stapled for Apple Silicon and Intel. Install and launch normally. Native updates verify signed feeds and archives and wait for active work and unsaved edits.</p>
              <div className="store-gatekeeper-banner__action-box">
                <code>{gatekeeperCommand}</code>
                <button
                  type="button"
                  className="store-gatekeeper-banner__copy-btn"
                  onClick={() => {
                    void copyText(gatekeeperCommand, 'Copied signature verification command.', '🛡️');
                  }}
                >
                  COPY COMMAND
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Flight Benchmark Evidence Banner */}
        <section id="benchmarks" className="store-benchmarks" aria-labelledby="benchmarks-title">
          <div className="store-benchmarks__header">
            <span className="store-section-tag">VERIFIED MEASUREMENTS</span>
            <h2 id="benchmarks-title" className="store-benchmarks__title">
              Agent Flight Test Evidence
            </h2>
            <p className="store-benchmarks__sub">
              Measured using the 78-test quality verification suite on a deterministic local provider harness.
            </p>
          </div>

          <div className="store-benchmarks__cards">
            {FLIGHT_BENCHMARKS.map((b, i) => (
              <div key={i} className="store-bench-card">
                <span className="bench-metric">{b.metric}</span>
                <span className="bench-label">{b.label}</span>
                <p className="bench-detail">{b.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Flight Deck Manifest */}
        <CodeFlightManifest
          onActivateNode={() => {
            setModalInitialTab('direct');
            setModalOpen(true);
          }}
          onScrollToRadar={() => {
            const el = document.getElementById('swarm-radar');
            if (el) el.scrollIntoView({ behavior: 'smooth' });
          }}
          onShowToast={(msg) => {
            setToast({
              id: Date.now().toString(),
              icon: '⚡',
              message: msg,
            });
          }}
        />

        {/* Final Download Call to Action */}
        <section className="store-footer-cta" aria-labelledby="footer-cta-title">
          <div className="store-footer-cta__art" aria-hidden="true">
            <Image
              src="/images/code/04-working.png"
              alt=""
              fill
              sizes="(max-width: 768px) 100vw, 72vw"
              className="store-footer-cta__image"
            />
          </div>
          <div className="store-footer-cta__content">
            <p className="store-footer-cta__eyebrow">YOUR NEXT BUILD STARTS HERE</p>
            <h2 id="footer-cta-title" className="store-footer-cta__title">Bring your workspace into the cockpit.</h2>
            <p className="store-footer-cta__sub">
              Download the native macOS app, then review every proposed change before it lands.
            </p>
          </div>
          <div className="store-footer-cta__actions">
            <a
              href={directDmgUrl}
              className="store-btn-primary store-btn-primary--lg"
              aria-label={`Download HEAV3NS-CODE for macOS ${platform.architectureTag}`}
              onClick={(e) => {
                e.preventDefault();
                triggerDirectDownload();
              }}
            >
              <span>Download for macOS</span>
              <small>.DMG · {platform.architectureTag}</small>
            </a>
            <button
              type="button"
              className="store-btn-ghost"
              onClick={() => setModalOpen(true)}
            >
              View install options
            </button>
          </div>
          <p className="store-footer-cta__note">
            macOS 14+ <span aria-hidden="true">·</span> Apple Silicon &amp; Intel <span aria-hidden="true">·</span> Source on GitHub
          </p>
        </section>
      </main>

      {/* Persistent Floating Quick-Download Dock */}
      {showFloatingDock && (
        <div className="store-floating-dock" role="complementary" aria-label="Quick download navigation">
          <div className="store-dock-brand">
            <Image
              src="/images/code/AppIcon-Master.png"
              alt="HEAV3NS-CODE icon"
              width={32}
              height={32}
              className="store-dock-icon"
            />
            <div className="store-dock-info">
              <span className="store-dock-name">HEAV3NS-CODE</span>
              <span className="store-dock-tagline">macOS 14+ • {platform.architectureTag}</span>
            </div>
          </div>

          <div className="store-dock-actions">
            <a
              href={directDmgUrl}
              className="store-dock-btn-primary"
              onClick={(e) => {
                e.preventDefault();
                triggerDirectDownload();
              }}
            >
              <span>DOWNLOAD .DMG</span>
            </a>
            <button
              type="button"
              className="store-dock-btn-secondary"
              onClick={() => setModalOpen(true)}
            >
              GUIDE
            </button>
          </div>
        </div>
      )}

      {/* Tactile Floating Toast Notification */}
      <CodeToast toast={toast} onDismiss={() => setToast(null)} />

      {/* Interactive Install Modal with Embedded WebCrypto Verifier */}
      <CodeInstallModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialTab={modalInitialTab}
      />

      {/* Sovereign Network & Telemetry Inspector */}
      <CodeTelemetryModal
        isOpen={telemetryModalOpen}
        onClose={() => setTelemetryModalOpen(false)}
        initialStats={stats}
      />

      {/* Community Milestones & Roadmap Unlock Modal */}
      <CodeMilestoneModal
        isOpen={roadmapModalOpen}
        onClose={() => setRoadmapModalOpen(false)}
        totalInstalls={stats.totalInstalls}
        genesisRemaining={stats.genesisRemaining}
      />

      {/* Spotlight Command Palette (⌘K) */}
      <CodeCommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
        onOpenInstallModal={(tab) => openInstallModalWithTab(tab as TabKey)}
        onOpenTelemetryModal={() => setTelemetryModalOpen(true)}
        onOpenRoadmapModal={() => setRoadmapModalOpen(true)}
        onScrollToSection={scrollToSection}
        onCopyTerminal={copyTerminal}
        onDownloadDmg={triggerDirectDownload}
      />

      {/* Keyboard Shortcuts Floating Quick HUD Pill */}
      <div className="store-keyboard-hud" role="region" aria-label="Keyboard Shortcuts Quick Reference">
        <button
          type="button"
          className="store-keyboard-hud__pill"
          onClick={() => setCommandPaletteOpen(true)}
          title="Open Command Palette & Shortcuts Cheatsheet [Shortcut: ⌘K]"
        >
          <span className="store-keyboard-hud__item">
            <kbd>⌘K</kbd> <span>Palette</span>
          </span>
          <span className="store-keyboard-hud__sep">•</span>
          <span className="store-keyboard-hud__item">
            <kbd>1-3</kbd> <span>Install</span>
          </span>
          <span className="store-keyboard-hud__sep">•</span>
          <span className="store-keyboard-hud__item">
            <kbd>C</kbd> <span>Copy</span>
          </span>
          <span className="store-keyboard-hud__sep">•</span>
          <span className="store-keyboard-hud__item">
            <kbd>D</kbd> <span>DMG</span>
          </span>
          <span className="store-keyboard-hud__sep">•</span>
          <span className="store-keyboard-hud__item">
            <kbd>G</kbd> <span>GitHub</span>
          </span>
          <span className="store-keyboard-hud__sep">•</span>
          <span className="store-keyboard-hud__item">
            <kbd>?</kbd> <span>Help</span>
          </span>
        </button>
      </div>

      {/* Ergonomic Floating Action Dock */}
      <CodeFloatingDock
        activeCount={stats.activeInstallations}
        totalInstalls={stats.totalInstalls}
        progressPercent={stats.milestones.progressPercent}
        onOpenTelemetry={() => setTelemetryModalOpen(true)}
        onOpenRoadmap={() => setRoadmapModalOpen(true)}
        onOpenGenesisPass={() => scrollToSection('milestones')}
        onCopyTerminal={copyTerminal}
        onOpenCommandPalette={() => setCommandPaletteOpen(true)}
        onDownloadDmg={triggerDirectDownload}
      />
    </div>
  );
}
