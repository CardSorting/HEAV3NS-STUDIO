'use client';

import { useState } from 'react';

export function CodeInstallModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<'dmg' | 'cli' | 'desktop' | 'source'>('dmg');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const dmgChecksum = '24c575bae40e0e724fcd664ee76d58c9d2bd5a06c36b03d1b559da2c5ebb252e';
  const gatekeeperCommand = 'xattr -cr /Applications/HEAV3NS-CODE.app';

  const cliSnippet = `git clone --recurse-submodules https://github.com/CardSorting/LUMI-JOY.git
cd LUMI-JOY
npm install && npm run build
npx tsx src/index.ts --setup`;

  const desktopSnippet = `git clone --recurse-submodules https://github.com/CardSorting/LUMI-JOY.git
cd LUMI-JOY
npm install
npm run desktop:build
open build/native/HEAV3NS-CODE.app`;

  const runSnippet = `npx tsx src/index.ts --profile coder`;

  return (
    <div className="store-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="store-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="store-modal-header">
          <div className="store-modal-header__brand">
            <span className="store-modal-logo">⚡</span>
            <div>
              <h3 id="modal-title" className="store-modal-title">Install HEAV3NS-CODE</h3>
              <p className="store-modal-sub">Alpha v0.1.0 • macOS Universal & Terminal Cockpit</p>
            </div>
          </div>
          <button type="button" className="store-modal-close" onClick={onClose} aria-label="Close installation window">
            ✕
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="store-modal-tabs">
          <button
            type="button"
            className={`store-modal-tab ${activeTab === 'dmg' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('dmg')}
          >
            <span>💿</span> DMG (Gumroad)
          </button>
          <button
            type="button"
            className={`store-modal-tab ${activeTab === 'cli' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('cli')}
          >
            <span>💻</span> Terminal CLI
          </button>
          <button
            type="button"
            className={`store-modal-tab ${activeTab === 'desktop' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('desktop')}
          >
            <span>🍏</span> Build from Source
          </button>
          <button
            type="button"
            className={`store-modal-tab ${activeTab === 'source' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('source')}
          >
            <span>⚡</span> One-Line Run
          </button>
        </div>

        {/* Tab Body */}
        <div className="store-modal-body">
          {activeTab === 'dmg' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Download the pre-compiled, self-contained macOS universal disk image (~76 MB) hosted on Gumroad. Includes embedded Node 22 worker runtime, AppKit native cockpit, and drag-and-drop installer.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', margin: '1rem 0', flexWrap: 'wrap' }}>
                <a
                  href="https://gumroad.com"
                  target="_blank"
                  rel="noreferrer"
                  className="code-hero__action-primary"
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1.25rem', fontSize: '0.875rem' }}
                >
                  <span>🛍️</span> Get on Gumroad ($0+ Pay-What-You-Want)
                </a>
                <button
                  type="button"
                  className="code-hero__action-secondary"
                  onClick={() => copyToClipboard(dmgChecksum)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1.1rem', fontSize: '0.825rem' }}
                >
                  <span>🔑</span> {copiedText === dmgChecksum ? '✓ CHECKSUM COPIED' : 'COPY SHA256 HASH'}
                </button>
              </div>
              <div className="code-block-wrap" style={{ marginTop: '0.75rem' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--store-text-muted)', marginBottom: '0.25rem' }}>
                  macOS Gatekeeper First-Run Bypass:
                </div>
                <pre><code>{gatekeeperCommand}</code></pre>
                <button
                  type="button"
                  className="code-copy-btn"
                  onClick={() => copyToClipboard(gatekeeperCommand)}
                >
                  {copiedText === gatekeeperCommand ? '✓ COPIED' : 'COPY COMMAND'}
                </button>
              </div>
              <ol className="store-install-steps" style={{ marginTop: '0.75rem' }}>
                <li>Mount <code>HEAV3NS-CODE-v0.1.0-macOS-arm64.dmg</code> and drag the app into <code>/Applications</code>.</li>
                <li>Right-click the app and choose <strong>Open</strong> (or run the gatekeeper bypass above).</li>
                <li>Connect your Claude DirectSDK, OpenAI key, or local Ollama and start building.</li>
              </ol>
            </div>
          )}
          {activeTab === 'cli' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Install the complete CLI coding partner with interactive terminal UI, 6 specialist profiles, and automatic Git checkpoints.
              </p>
              <div className="code-block-wrap">
                <pre><code>{cliSnippet}</code></pre>
                <button
                  type="button"
                  className="code-copy-btn"
                  onClick={() => copyToClipboard(cliSnippet)}
                >
                  {copiedText === cliSnippet ? '✓ COPIED TO CLIPBOARD' : 'COPY COMMANDS'}
                </button>
              </div>
              <ol className="store-install-steps">
                <li>Run <code>--setup</code> to choose your provider (Claude DirectSDK, OpenAI, or local Ollama).</li>
                <li>Launch your first coding session with <code>--profile coder</code>.</li>
              </ol>
            </div>
          )}

          {activeTab === 'desktop' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Build and launch the native AppKit client with multi-window support, Spider Code Checks, and the approved Journey v3 interface.
              </p>
              <div className="code-block-wrap">
                <pre><code>{desktopSnippet}</code></pre>
                <button
                  type="button"
                  className="code-copy-btn"
                  onClick={() => copyToClipboard(desktopSnippet)}
                >
                  {copiedText === desktopSnippet ? '✓ COPIED TO CLIPBOARD' : 'COPY BUILD SCRIPT'}
                </button>
              </div>
              <ul className="store-install-checklist">
                <li>Requires macOS 14.0 Sonoma or later on Apple Silicon or Intel.</li>
                <li>Compiled locally using Apple’s native Swift toolchain (Xcode or CLT).</li>
                <li>Signed with local development entitlements; zero third-party telemetry.</li>
              </ul>
            </div>
          )}

          {activeTab === 'source' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Already cloned the repository? Jump straight into the coder cockpit right now:
              </p>
              <div className="code-block-wrap">
                <pre><code>{runSnippet}</code></pre>
                <button
                  type="button"
                  className="code-copy-btn"
                  onClick={() => copyToClipboard(runSnippet)}
                >
                  {copiedText === runSnippet ? '✓ COPIED' : 'COPY'}
                </button>
              </div>
              <p className="store-install-note">
                Use <code>Ctrl+M</code> to hot-swap models mid-chat, or <code>Ctrl+P</code> to re-run configuration.
              </p>
            </div>
          )}
        </div>

        {/* Modal Requirements Footer */}
        <div className="store-modal-footer">
          <div className="store-modal-reqs">
            <span className="req-item"><strong>OS:</strong> macOS 14.0+</span>
            <span className="req-item"><strong>Node:</strong> 22.12+</span>
            <span className="req-item"><strong>License:</strong> Apache 2.0</span>
            <span className="req-item"><strong>Storage:</strong> Local Git</span>
          </div>
          <button type="button" className="store-modal-done-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
