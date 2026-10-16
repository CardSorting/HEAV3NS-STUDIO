'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { usePlatformDetection } from '../../src/components/code/usePlatformDetection';
import { useLatestRelease } from '../../src/components/code/useLatestRelease';
import { CodeToast, type ToastMessage } from '../../src/components/code/CodeToast';
import { CodeChecksumVerifier } from '../../src/components/code/CodeChecksumVerifier';
import { CodeTelemetryModal } from '../../src/components/code/CodeTelemetryModal';
import { CodeActivityTicker, type ActivityEvent } from '../../src/components/code/CodeActivityTicker';
import { CodeMilestoneModal } from '../../src/components/code/CodeMilestoneModal';
import { CodeGenesisPass } from '../../src/components/code/CodeGenesisPass';
import { CodeSwarmRadar } from '../../src/components/code/CodeSwarmRadar';

type DownloadTab = 'direct' | 'terminal' | 'gatekeeper' | 'verify' | 'swarm';

export default function DownloadPage() {
  const release = useLatestRelease();
  const directDmgUrl = release.dmg.url;
  const directZipUrl = release.zip.url;
  const gumroadUrl = 'https://goldeneggie.gumroad.com/l/hkipiu';
  const terminalCommand = release.oneLineCommand;
  const dmgChecksum = release.dmg.sha256;
  const gatekeeperCommand = 'xattr -cr /Applications/HEAV3NS-CODE.app';
  const verifyCommand = release.verifyCommand;

  const platform = usePlatformDetection();
  const [activeTab, setActiveTab] = useState<DownloadTab>('direct');
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [telemetryOpen, setTelemetryOpen] = useState(false);
  const [roadmapOpen, setRoadmapOpen] = useState(false);
  const [gatekeeperStrategy, setGatekeeperStrategy] = useState<'terminal' | 'finder' | 'settings'>('terminal');

  const [stats, setStats] = useState({
    activeInstallations: 89,
    totalInstalls: 1420,
    installerRuns: 341,
    genesisRemaining: 1080,
    milestones: {
      currentTier: 2,
      targetTotal: 2500,
      progressPercent: 57,
      nextUnlock: 'v0.2.0 Multi-Pod Fleet Sync & Homebrew Tap Formula',
    },
    recentActivity: [] as ActivityEvent[],
  });

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.activeInstallations === 'number') {
          setStats({
            activeInstallations: data.activeInstallations,
            totalInstalls: data.totalInstalls || 1420,
            installerRuns: data.installerRuns || 341,
            genesisRemaining: data.genesisRemaining || 1080,
            milestones: data.milestones || {
              currentTier: 2,
              targetTotal: 2500,
              progressPercent: Math.round(((data.totalInstalls || 1420) / 2500) * 100),
              nextUnlock: 'v0.2.0 Multi-Pod Fleet Sync & Homebrew Tap Formula',
            },
            recentActivity: data.recentActivity || [],
          });
        }
      })
      .catch(() => {});
  }, []);

  const copyToClipboard = useCallback((text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(text);
    setToast({
      id: Date.now().toString(),
      icon: '✓',
      message: `Copied to clipboard: ${label}`,
    });
    setTimeout(() => setCopiedKey(null), 2500);
  }, []);

  const triggerDownload = useCallback(() => {
    window.location.href = directDmgUrl;
    setDownloadStarted(true);
    setToast({
      id: Date.now().toString(),
      icon: '⬇️',
      message: 'Downloading HEAV3NS-CODE-latest.dmg (~73 MB)',
    });
  }, [directDmgUrl]);

  useEffect(() => {
    // Automatically trigger the direct DMG download after slight mount pause
    const timer = setTimeout(() => {
      triggerDownload();
    }, 450);

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;

      if ((e.key === 'c' || e.key === 'C') && !e.metaKey && !e.ctrlKey) {
        copyToClipboard(terminalCommand, 'Terminal installer script');
      } else if ((e.key === 'd' || e.key === 'D') && !e.metaKey && !e.ctrlKey) {
        triggerDownload();
      } else if ((e.key === 'v' || e.key === 'V') && !e.metaKey && !e.ctrlKey) {
        setActiveTab('verify');
      } else if ((e.key === 'm' || e.key === 'M') && !e.metaKey && !e.ctrlKey) {
        setRoadmapOpen((prev) => !prev);
      } else if ((e.key === 't' || e.key === 'T') && !e.metaKey && !e.ctrlKey) {
        setTelemetryOpen((prev) => !prev);
      } else if (e.key === '1') {
        setActiveTab('direct');
      } else if (e.key === '2') {
        setActiveTab('terminal');
      } else if (e.key === '3') {
        setActiveTab('gatekeeper');
      } else if (e.key === '4') {
        setActiveTab('verify');
      } else if (e.key === '5') {
        setActiveTab('swarm');
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [terminalCommand, copyToClipboard, triggerDownload]);

  return (
    <div className="heav3ns-experience" style={{ minHeight: '100vh', background: 'var(--ink, #050705)', color: 'var(--bone, #f4f3ec)' }}>
      {/* Fallback meta refresh for non-JS clients */}
      <noscript>
        <meta httpEquiv="refresh" content={`0; url=${directDmgUrl}`} />
      </noscript>

      {/* Global Masthead */}
      <header className="masthead" role="banner" style={{ borderBottom: '1px solid var(--line-subtle, rgba(244, 243, 236, 0.08))', padding: '1.25rem 2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <Link href="/" style={{ textDecoration: 'none', color: 'var(--bone, #f4f3ec)', fontFamily: 'var(--display)', fontSize: '1.25rem', fontWeight: 800 }}>
            HEAV<span style={{ color: 'var(--acid, #cbff18)' }}>3</span>NS
          </Link>
          <span style={{ color: 'var(--ash, #666)' }}>∕</span>
          <Link href="/code" style={{ textDecoration: 'none', color: 'var(--silver, #bbb)', fontFamily: 'var(--mono)', fontSize: '0.85rem' }}>
            HEAV3NS-CODE
          </Link>
          <span style={{ color: 'var(--ash, #666)' }}>∕</span>
          <span style={{ color: 'var(--acid, #cbff18)', fontFamily: 'var(--mono)', fontSize: '0.85rem' }}>DIRECT ONBOARDING COCKPIT</span>
        </div>
      </header>

      {/* Main Download Cockpit */}
      <main style={{ maxWidth: '920px', margin: '0 auto', padding: '2.5rem 1.5rem 4rem' }}>
        {/* Status Badge & Live Node Status Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
            <span
              style={{
                width: '10px',
                height: '10px',
                borderRadius: '50%',
                background: 'var(--acid, #cbff18)',
                boxShadow: '0 0 10px var(--acid, #cbff18)',
                display: 'inline-block',
              }}
            />
            <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', letterSpacing: '0.1em', color: 'var(--acid, #cbff18)', fontWeight: 600 }}>
              {downloadStarted ? 'DOWNLOAD INITIATED (CLOUDFLARE EDGE)' : 'PREPARING DIRECT DOWNLOAD...'}
            </span>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={() => setTelemetryOpen(true)}
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.75rem',
                color: 'var(--acid)',
                background: 'rgba(203, 255, 24, 0.08)',
                border: '1px solid rgba(203, 255, 24, 0.3)',
                padding: '4px 10px',
                borderRadius: '5px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              title="Inspect Sovereign Network & Telemetry HUD [Shortcut: T]"
            >
              <span className="status-dot status-dot--acid" style={{ width: '6px', height: '6px' }} />
              <span>{stats.activeInstallations} ACTIVE NODES ›</span>
            </button>

            <button
              type="button"
              onClick={() => setRoadmapOpen(true)}
              style={{
                fontFamily: 'var(--mono)',
                fontSize: '0.75rem',
                color: 'var(--cyan, #00f0ff)',
                background: 'rgba(0, 240, 255, 0.08)',
                border: '1px solid rgba(0, 240, 255, 0.3)',
                padding: '4px 10px',
                borderRadius: '5px',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
              title="View Tier 2 Roadmap & Unlocks [Shortcut: M]"
            >
              <span>⚡ TIER 2 ({stats.milestones.progressPercent}%)</span>
            </button>

            <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--bone)', background: 'rgba(203, 255, 24, 0.1)', border: '1px solid rgba(203, 255, 24, 0.25)', padding: '4px 10px', borderRadius: '5px' }}>
              ⚡ {platform.platformLabel}
            </span>
          </div>
        </div>

        {/* Live Global Node Propagation Ticker */}
        {stats.recentActivity && stats.recentActivity.length > 0 && (
          <div style={{ marginBottom: '1.75rem' }}>
            <CodeActivityTicker
              events={stats.recentActivity}
              onOpenTelemetry={() => setTelemetryOpen(true)}
            />
          </div>
        )}

        {/* Genesis Operator Cockpit Allocation Ticket */}
        <CodeGenesisPass
          totalInstalls={stats.totalInstalls}
          genesisRemaining={stats.genesisRemaining}
          onDownloadDmg={triggerDownload}
          onCopyTerminal={() => copyToClipboard(terminalCommand, 'Terminal installer script')}
          onOpenTelemetry={() => setTelemetryOpen(true)}
          onOpenRoadmap={() => setRoadmapOpen(true)}
        />

        {/* Main Installation Cockpit Card */}
        <div
          style={{
            background: 'rgba(10, 14, 10, 0.85)',
            border: '1px solid rgba(203, 255, 24, 0.25)',
            borderRadius: '16px',
            padding: '2rem 2.25rem',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 32px rgba(203, 255, 24, 0.08)',
            marginBottom: '2rem',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px', marginBottom: '1.5rem' }}>
            <div>
              <h1 style={{ fontFamily: 'var(--display)', fontSize: '2rem', fontWeight: 800, margin: '0 0 0.35rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
                HEAV3NS-CODE Installation Cockpit
              </h1>
              <p style={{ color: 'var(--silver, #bbb)', fontSize: '0.95rem', margin: 0 }}>
                Universal macOS Native Client • Apple Silicon (M1–M4) & Intel • Zero-Telemetry Airgap Architecture
              </p>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                className="code-copy-btn"
                onClick={triggerDownload}
                style={{ marginTop: 0 }}
              >
                ↻ RETRY DOWNLOAD [D]
              </button>
            </div>
          </div>

          {/* Ergonomic Tab Selector */}
          <div className="store-modal-tabs" role="tablist" style={{ marginBottom: '1.5rem' }}>
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'direct'}
              className={`store-modal-tab ${activeTab === 'direct' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('direct')}
            >
              <span>💿</span>
              <span>1. Direct DMG</span>
              <span className="store-kbd">1</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'terminal'}
              className={`store-modal-tab ${activeTab === 'terminal' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('terminal')}
            >
              <span>⌨️</span>
              <span>2. Terminal 1-Liner</span>
              <span className="store-kbd">2</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'gatekeeper'}
              className={`store-modal-tab ${activeTab === 'gatekeeper' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('gatekeeper')}
            >
              <span>🛡️</span>
              <span>3. Gatekeeper Setup</span>
              <span className="store-kbd">3</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'verify'}
              className={`store-modal-tab ${activeTab === 'verify' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('verify')}
            >
              <span>🔑</span>
              <span>4. Verify SHA-256</span>
              <span className="store-kbd">4</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeTab === 'swarm'}
              className={`store-modal-tab ${activeTab === 'swarm' ? 'is-active' : ''}`}
              onClick={() => setActiveTab('swarm')}
            >
              <span>🌐</span>
              <span>5. Live Swarm Radar</span>
              <span className="store-kbd">5</span>
            </button>
          </div>

          {/* TAB 1: Direct Download */}
          {activeTab === 'direct' && (
            <div>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem', marginBottom: '1.5rem' }}>
                <a
                  href={directDmgUrl}
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '0.35rem',
                    padding: '1.2rem 1.4rem',
                    background: 'var(--acid, #cbff18)',
                    color: '#050705',
                    borderRadius: '10px',
                    fontWeight: 700,
                    boxShadow: '0 4px 18px rgba(203, 255, 24, 0.35)',
                    transition: 'all 0.15s ease',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem' }}>
                    <span>💿</span>
                    <span>Download Apple Silicon DMG</span>
                  </div>
                  <small style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', opacity: 0.9, fontWeight: 500 }}>
                    {release.dmg.filename} • ~{release.dmg.sizeFormatted}B
                  </small>
                </a>

                <a
                  href={directZipUrl}
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '0.35rem',
                    padding: '1.2rem 1.4rem',
                    background: 'rgba(244, 243, 236, 0.06)',
                    border: '1px solid rgba(244, 243, 236, 0.15)',
                    color: 'var(--bone, #f4f3ec)',
                    borderRadius: '10px',
                    fontWeight: 600,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem' }}>
                    <span>📦</span>
                    <span>Download Standalone ZIP</span>
                  </div>
                  <small style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--silver, #bbb)', fontWeight: 500 }}>
                    {release.zip.filename} • ~{release.zip.sizeFormatted}B
                  </small>
                </a>
              </div>

              {/* Direct Link Copiers */}
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
                <button
                  type="button"
                  className="code-copy-btn"
                  style={{ marginTop: 0 }}
                  onClick={() => copyToClipboard(directDmgUrl, 'DMG download link')}
                >
                  {copiedKey === directDmgUrl ? '✓ COPIED DMG URL' : '🔗 COPY DMG URL'}
                </button>
                <button
                  type="button"
                  className="code-copy-btn"
                  style={{ marginTop: 0 }}
                  onClick={() => copyToClipboard(directZipUrl, 'ZIP download link')}
                >
                  {copiedKey === directZipUrl ? '✓ COPIED ZIP URL' : '🔗 COPY ZIP URL'}
                </button>
              </div>

              {/* Step checklist */}
              <div style={{ background: 'rgba(0, 0, 0, 0.4)', borderRadius: '10px', padding: '1.25rem', border: '1px solid rgba(244, 243, 236, 0.08)' }}>
                <div style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: 'var(--acid, #cbff18)', fontWeight: 700, marginBottom: '0.5rem', letterSpacing: '0.06em' }}>
                  3-STEP QUICKSTART GUIDE:
                </div>
                <ol style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--silver, #bbb)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                  <li>Open <code>HEAV3NS-CODE-latest.dmg</code> and drag <strong>HEAV3NS-CODE.app</strong> into <strong>/Applications</strong>.</li>
                  <li>Launch the app. If macOS displays a Gatekeeper prompt on first launch, use the one-liner in Tab 3 or right-click Open.</li>
                  <li>Configure your Claude DirectSDK key or local Ollama engine and experience sovereign local coding.</li>
                </ol>
              </div>
            </div>
          )}

          {/* TAB 2: Terminal 1-Liner */}
          {activeTab === 'terminal' && (
            <div>
              <p style={{ color: 'var(--silver, #bbb)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 1rem' }}>
                Paste this automated one-liner into your macOS Terminal. It pulls the DMG directly from Cloudflare Anycast edge, mounts the volume, copies the app into <code>/Applications</code>, and clears Gatekeeper quarantine flags automatically.
              </p>

              <div style={{ background: 'rgba(0, 0, 0, 0.6)', borderRadius: '10px', padding: '1.25rem', marginBottom: '1.25rem', border: '1px solid rgba(203, 255, 24, 0.3)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
                  <span style={{ fontSize: '0.8rem', fontFamily: 'var(--mono)', color: 'var(--acid, #cbff18)', fontWeight: 700 }}>
                    ⚡ Official Terminal Installer Script:
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(terminalCommand, 'Terminal installer script')}
                    style={{
                      background: copiedKey === terminalCommand ? 'var(--acid)' : 'rgba(203, 255, 24, 0.12)',
                      border: '1px solid rgba(203, 255, 24, 0.4)',
                      color: copiedKey === terminalCommand ? '#050705' : 'var(--acid)',
                      fontSize: '0.75rem',
                      fontFamily: 'var(--mono)',
                      fontWeight: 700,
                      padding: '4px 10px',
                      borderRadius: '5px',
                      cursor: 'pointer',
                      transition: 'all 0.15s ease',
                    }}
                  >
                    {copiedKey === terminalCommand ? '✓ COPIED [C]' : 'COPY SCRIPT [C]'}
                  </button>
                </div>
                <pre style={{ margin: 0, fontFamily: 'var(--mono)', fontSize: '0.825rem', color: 'var(--bone, #f4f3ec)', overflowX: 'auto', background: 'rgba(0,0,0,0.5)', padding: '0.75rem', borderRadius: '6px' }}>
                  <code>{terminalCommand}</code>
                </pre>
              </div>

              <div style={{ background: 'rgba(0, 0, 0, 0.35)', borderRadius: '10px', padding: '1rem', border: '1px solid rgba(244, 243, 236, 0.08)' }}>
                <span style={{ fontSize: '0.8rem', fontFamily: 'var(--mono)', color: 'var(--silver)', display: 'block', marginBottom: '4px' }}>
                  To launch immediately after installation:
                </span>
                <code style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: 'var(--acid)' }}>
                  open /Applications/HEAV3NS-CODE.app
                </code>
              </div>
            </div>
          )}

          {/* TAB 3: Gatekeeper Setup */}
          {activeTab === 'gatekeeper' && (
            <div>
              <p style={{ color: 'var(--silver, #bbb)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 1rem' }}>
                Because HEAV3NS-CODE is an independently distributed sovereign binary, macOS Gatekeeper may show an unverified developer dialog on first launch. Choose your preferred clearance path:
              </p>

              {/* Strategy Selector */}
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '1.25rem', flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className={`store-subnav__pill ${gatekeeperStrategy === 'terminal' ? 'is-active' : ''}`}
                  onClick={() => setGatekeeperStrategy('terminal')}
                >
                  ⚡ Method 1: Terminal Command (Fastest)
                </button>
                <button
                  type="button"
                  className={`store-subnav__pill ${gatekeeperStrategy === 'finder' ? 'is-active' : ''}`}
                  onClick={() => setGatekeeperStrategy('finder')}
                >
                  🖱️ Method 2: Finder Right-Click
                </button>
                <button
                  type="button"
                  className={`store-subnav__pill ${gatekeeperStrategy === 'settings' ? 'is-active' : ''}`}
                  onClick={() => setGatekeeperStrategy('settings')}
                >
                  ⚙️ Method 3: System Settings
                </button>
              </div>

              {gatekeeperStrategy === 'terminal' && (
                <div style={{ background: 'rgba(0, 0, 0, 0.4)', borderRadius: '10px', padding: '1.25rem', border: '1px solid rgba(244, 243, 236, 0.08)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                    <span style={{ fontSize: '0.8rem', fontFamily: 'var(--mono)', color: 'var(--ash)' }}>
                      Run in Terminal to strip quarantine flags:
                    </span>
                    <button
                      type="button"
                      onClick={() => copyToClipboard(gatekeeperCommand, 'Gatekeeper command')}
                      className="code-copy-btn"
                      style={{ marginTop: 0 }}
                    >
                      {copiedKey === gatekeeperCommand ? '✓ COPIED' : 'COPY COMMAND'}
                    </button>
                  </div>
                  <pre style={{ margin: 0, fontFamily: 'var(--mono)', fontSize: '0.825rem', color: 'var(--acid)', background: 'rgba(0,0,0,0.5)', padding: '0.75rem', borderRadius: '6px' }}>
                    <code>{gatekeeperCommand}</code>
                  </pre>
                  <p style={{ marginTop: '0.65rem', fontSize: '0.8rem', color: 'var(--silver)' }}>
                    This permanently removes the <code>com.apple.quarantine</code> extended attribute and lets the app open directly.
                  </p>
                </div>
              )}

              {gatekeeperStrategy === 'finder' && (
                <div style={{ background: 'rgba(0, 0, 0, 0.4)', borderRadius: '10px', padding: '1.25rem', border: '1px solid rgba(244, 243, 236, 0.08)' }}>
                  <ol style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--silver)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                    <li>Open <strong>Finder</strong> and navigate to your <strong>/Applications</strong> folder.</li>
                    <li><strong>Right-click</strong> (or Control-click) on <strong>HEAV3NS-CODE.app</strong> and click <strong>Open</strong>.</li>
                    <li>Click <strong>Open</strong> again in the security dialog to permanently authorize the application.</li>
                  </ol>
                </div>
              )}

              {gatekeeperStrategy === 'settings' && (
                <div style={{ background: 'rgba(0, 0, 0, 0.4)', borderRadius: '10px', padding: '1.25rem', border: '1px solid rgba(244, 243, 236, 0.08)' }}>
                  <ol style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--silver)', fontSize: '0.875rem', lineHeight: 1.6 }}>
                    <li>Open <strong>System Settings</strong> → <strong>Privacy & Security</strong>.</li>
                    <li>Scroll down to the <strong>Security</strong> section.</li>
                    <li>Click <strong>Open Anyway</strong> next to the <em>"HEAV3NS-CODE was blocked"</em> prompt.</li>
                  </ol>
                </div>
              )}
            </div>
          )}

          {/* TAB 4: In-Browser SHA-256 Verifier */}
          {activeTab === 'verify' && (
            <div>
              <p style={{ color: 'var(--silver, #bbb)', fontSize: '0.9rem', lineHeight: 1.6, margin: '0 0 1rem' }}>
                Verify the cryptographic authenticity of your downloaded file locally in your browser using the WebCrypto API. Zero bytes are uploaded to any server.
              </p>

              <CodeChecksumVerifier
                expectedChecksum={dmgChecksum}
                expectedZipChecksum={release.zip.sha256}
              />

              <div style={{ marginTop: '1rem', background: 'rgba(0, 0, 0, 0.4)', borderRadius: '8px', padding: '1rem', border: '1px solid rgba(244, 243, 236, 0.08)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.75rem', fontFamily: 'var(--mono)', color: 'var(--ash)' }}>
                    Alternative: Terminal Verification Command
                  </span>
                  <button
                    type="button"
                    onClick={() => copyToClipboard(verifyCommand, 'SHA-256 verification command')}
                    className="code-copy-btn"
                    style={{ marginTop: 0 }}
                  >
                    {copiedKey === verifyCommand ? '✓ COPIED' : 'COPY'}
                  </button>
                </div>
                <code style={{ display: 'block', wordBreak: 'break-all', fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--acid)' }}>
                  {verifyCommand}
                </code>
              </div>
            </div>
          )}

          {/* TAB 5: Live Swarm Radar */}
          {activeTab === 'swarm' && (
            <div>
              <CodeSwarmRadar
                events={stats.recentActivity}
                activeCount={stats.activeInstallations}
                totalInstalls={stats.totalInstalls}
                genesisRemaining={stats.genesisRemaining}
                isCinematic={false}
              />
            </div>
          )}

          {/* Bottom Cockpit Footer Navigation */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginTop: '2rem', paddingTop: '1.25rem', borderTop: '1px solid rgba(244, 243, 236, 0.1)' }}>
            <Link
              href="/code"
              style={{
                textDecoration: 'none',
                color: 'var(--acid, #cbff18)',
                fontFamily: 'var(--mono)',
                fontSize: '0.85rem',
                fontWeight: 600,
              }}
            >
              ← Back to HEAV3NS-CODE Storefront
            </Link>

            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <button
                type="button"
                onClick={() => setRoadmapOpen(true)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--cyan, #00f0ff)',
                  fontFamily: 'var(--mono)',
                  fontSize: '0.8rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Roadmap Milestones [M] ›
              </button>

              <a
                href={gumroadUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  textDecoration: 'none',
                  color: 'var(--silver, #bbb)',
                  fontFamily: 'var(--mono)',
                  fontSize: '0.85rem',
                }}
              >
                Gumroad ($0+ PWYW) →
              </a>
            </div>
          </div>
        </div>

        {/* Global Swarm Radar Section (Always visible below cockpit for high-impact social proof) */}
        {activeTab !== 'swarm' && (
          <CodeSwarmRadar
            events={stats.recentActivity}
            activeCount={stats.activeInstallations}
            totalInstalls={stats.totalInstalls}
            genesisRemaining={stats.genesisRemaining}
            isCinematic={true}
          />
        )}
      </main>

      <CodeToast toast={toast} onDismiss={() => setToast(null)} />

      <CodeTelemetryModal
        isOpen={telemetryOpen}
        onClose={() => setTelemetryOpen(false)}
        initialStats={stats}
      />

      <CodeMilestoneModal
        isOpen={roadmapOpen}
        onClose={() => setRoadmapOpen(false)}
        totalInstalls={stats.totalInstalls}
        genesisRemaining={stats.genesisRemaining}
      />
    </div>
  );
}
