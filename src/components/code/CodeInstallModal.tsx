'use client';

import { useState, useEffect, useCallback } from 'react';

type TabKey = 'direct' | 'terminal' | 'gatekeeper' | 'verify' | 'gumroad';

interface TabDefinition {
  key: TabKey;
  label: string;
  icon: string;
  shortcut: string;
}

const TABS: TabDefinition[] = [
  { key: 'direct', label: 'Direct Download', icon: '⚡', shortcut: '1' },
  { key: 'terminal', label: 'Terminal 1-Liner', icon: '⌨️', shortcut: '2' },
  { key: 'gatekeeper', label: 'Gatekeeper Setup', icon: '🛡️', shortcut: '3' },
  { key: 'verify', label: 'Verify Checksum', icon: '🔑', shortcut: '4' },
  { key: 'gumroad', label: 'Gumroad ($0+)', icon: '🛍️', shortcut: '5' },
];

export function CodeInstallModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<TabKey>('direct');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const directDmgUrl = 'https://releases.heav3ns.com/HEAV3NS-CODE-latest.dmg';
  const directZipUrl = 'https://releases.heav3ns.com/HEAV3NS-CODE-v0.1.0-macOS-arm64.zip';
  const gumroadUrl = 'https://goldeneggie.gumroad.com/l/hkipiu';
  const terminalCommand = 'curl -fsSL https://heav3ns.com/install.sh | bash';
  const dmgChecksum = 'cf6337e6b73f900080b03fc02f6180177abbb88e5a4fb62b9ba4336d4e951012';
  const gatekeeperCommand = 'xattr -cr /Applications/HEAV3NS-CODE.app';
  const verifyCommand = 'shasum -a 256 ~/Downloads/HEAV3NS-CODE-latest.dmg';
  const oneLineVerifyCommand = `echo "${dmgChecksum}  $HOME/Downloads/HEAV3NS-CODE-latest.dmg" | shasum -a 256 --check`;

  const copyToClipboard = useCallback((text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2500);
  }, []);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === '1') {
        setActiveTab('direct');
      } else if (e.key === '2') {
        setActiveTab('terminal');
      } else if (e.key === '3') {
        setActiveTab('gatekeeper');
      } else if (e.key === '4') {
        setActiveTab('verify');
      } else if (e.key === '5') {
        setActiveTab('gumroad');
      } else if (e.key === 'ArrowRight') {
        const currIdx = TABS.findIndex((t) => t.key === activeTab);
        const nextIdx = (currIdx + 1) % TABS.length;
        setActiveTab(TABS[nextIdx].key);
      } else if (e.key === 'ArrowLeft') {
        const currIdx = TABS.findIndex((t) => t.key === activeTab);
        const prevIdx = (currIdx - 1 + TABS.length) % TABS.length;
        setActiveTab(TABS[prevIdx].key);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeTab, onClose]);

  if (!isOpen) return null;

  return (
    <div className="store-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="store-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="store-modal-header">
          <div className="store-modal-header__brand">
            <span className="store-modal-logo">⚡</span>
            <div>
              <h3 id="modal-title" className="store-modal-title">Get HEAV3NS-CODE</h3>
              <p className="store-modal-sub">Direct Edge CDN • macOS Universal Disk Image & ZIP</p>
            </div>
          </div>
          <button
            type="button"
            className="store-modal-close"
            onClick={onClose}
            aria-label="Close installation window [Esc]"
            title="Close [Esc]"
          >
            ✕
          </button>
        </div>

        {/* Modal Tabs with Keyboard Shortcut Badges */}
        <div className="store-modal-tabs" role="tablist">
          {TABS.map((tab) => {
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`store-modal-tab ${isActive ? 'is-active' : ''}`}
                onClick={() => setActiveTab(tab.key)}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
                <span className="store-kbd">{tab.shortcut}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Body */}
        <div className="store-modal-body">
          {activeTab === 'direct' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Direct download the pre-compiled, self-contained macOS binary package hosted on Cloudflare Anycast edge CDN. Zero waiting, zero intermediary friction.
              </p>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(230px, 1fr))', gap: '0.85rem', margin: '1rem 0' }}>
                <a
                  href={directDmgUrl}
                  className="code-hero__action-primary"
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '0.25rem',
                    padding: '0.85rem 1.15rem',
                    borderRadius: '8px',
                    background: 'var(--acid)',
                    color: '#050705',
                    fontWeight: 700,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                    <span>💿</span>
                    <span>Download Apple Silicon DMG</span>
                  </div>
                  <small style={{ fontSize: '0.75rem', opacity: 0.85, fontWeight: 500, fontFamily: 'var(--mono)' }}>
                    HEAV3NS-CODE-latest.dmg • ~198 MB
                  </small>
                </a>

                <a
                  href={directZipUrl}
                  className="code-hero__action-secondary"
                  style={{
                    textDecoration: 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'flex-start',
                    gap: '0.25rem',
                    padding: '0.85rem 1.15rem',
                    borderRadius: '8px',
                    background: 'rgba(244, 243, 236, 0.06)',
                    border: '1px solid var(--line-mid)',
                    color: 'var(--bone)',
                    fontWeight: 600,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.95rem' }}>
                    <span>📦</span>
                    <span>Download Standalone ZIP</span>
                  </div>
                  <small style={{ fontSize: '0.75rem', color: 'var(--silver)', fontWeight: 500, fontFamily: 'var(--mono)' }}>
                    HEAV3NS-CODE-v0.1.0-macOS-arm64.zip • ~176 MB
                  </small>
                </a>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', marginBottom: '1rem' }}>
                <button
                  type="button"
                  className="code-copy-btn"
                  style={{ marginTop: 0 }}
                  onClick={() => copyToClipboard(directDmgUrl)}
                >
                  {copiedText === directDmgUrl ? '✓ COPIED DMG URL' : '🔗 COPY DMG URL'}
                </button>
                <button
                  type="button"
                  className="code-copy-btn"
                  style={{ marginTop: 0 }}
                  onClick={() => copyToClipboard(directZipUrl)}
                >
                  {copiedText === directZipUrl ? '✓ COPIED ZIP URL' : '🔗 COPY ZIP URL'}
                </button>
              </div>

              <ol className="store-install-steps" style={{ marginTop: '0.75rem' }}>
                <li>Open <code>HEAV3NS-CODE-latest.dmg</code> and drag <strong>HEAV3NS-CODE.app</strong> into your <strong>/Applications</strong> folder.</li>
                <li>Launch the app (or run the Gatekeeper bypass command if prompted on first launch).</li>
                <li>Configure your Claude DirectSDK or OpenAI key, and start flying.</li>
              </ol>
            </div>
          )}

          {activeTab === 'terminal' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Install HEAV3NS-CODE in seconds using the official automated macOS one-liner. The script downloads the verified DMG from Cloudflare Anycast edge, mounts it, installs <code>HEAV3NS-CODE.app</code> to <code>/Applications</code>, and clears quarantine flags automatically.
              </p>
              <div className="code-block-wrap" style={{ marginTop: '0.75rem' }}>
                <pre><code>{terminalCommand}</code></pre>
                <button
                  type="button"
                  className="code-copy-btn"
                  onClick={() => copyToClipboard(terminalCommand)}
                >
                  {copiedText === terminalCommand ? '✓ COPIED ONE-LINER' : 'COPY ONE-LINER'}
                </button>
              </div>
              <ol className="store-install-steps" style={{ marginTop: '0.75rem' }}>
                <li>Paste the one-liner into Terminal and press Return.</li>
                <li>The script will verify Apple Silicon or Intel architecture and install the app.</li>
                <li>Run <code>open /Applications/HEAV3NS-CODE.app</code> to launch immediately.</li>
              </ol>
            </div>
          )}

          {activeTab === 'gatekeeper' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Since HEAV3NS-CODE is an independently distributed binary, macOS Gatekeeper may ask for confirmation on first launch. If blocked, run this one-line clearance command in Terminal:
              </p>
              <div className="code-block-wrap" style={{ marginTop: '0.75rem' }}>
                <pre><code>{gatekeeperCommand}</code></pre>
                <button
                  type="button"
                  className="code-copy-btn"
                  onClick={() => copyToClipboard(gatekeeperCommand)}
                >
                  {copiedText === gatekeeperCommand ? '✓ COPIED' : 'COPY COMMAND'}
                </button>
              </div>
              <p className="store-install-note" style={{ marginTop: '0.75rem' }}>
                Alternatively, you can Control-click (or right-click) the app in Finder and choose <strong>Open</strong>, then click <strong>Open</strong> in the system prompt.
              </p>
            </div>
          )}

          {activeTab === 'verify' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Ensure the authenticity of your downloaded disk image before opening by checking its cryptographic SHA-256 fingerprint:
              </p>
              <div className="code-block-wrap" style={{ marginTop: '0.75rem' }}>
                <pre><code>{verifyCommand}</code></pre>
                <button
                  type="button"
                  className="code-copy-btn"
                  onClick={() => copyToClipboard(verifyCommand)}
                >
                  {copiedText === verifyCommand ? '✓ COPIED' : 'COPY CHECK COMMAND'}
                </button>
              </div>
              <div style={{ marginTop: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--store-text-muted)' }}>1-Line Automated SHA-256 Verification:</span>
                <div className="code-block-wrap" style={{ marginTop: '0.35rem' }}>
                  <pre><code>{oneLineVerifyCommand}</code></pre>
                  <button
                    type="button"
                    className="code-copy-btn"
                    onClick={() => copyToClipboard(oneLineVerifyCommand)}
                  >
                    {copiedText === oneLineVerifyCommand ? '✓ COPIED' : 'COPY 1-LINER'}
                  </button>
                </div>
              </div>
              <div style={{ marginTop: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--store-text-muted)' }}>Expected SHA-256:</span>
                <code style={{ display: 'block', wordBreak: 'break-all', fontSize: '0.75rem', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', marginTop: '0.25rem', color: 'var(--acid)' }}>
                  {dmgChecksum}
                </code>
              </div>
            </div>
          )}

          {activeTab === 'gumroad' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Prefer getting it through Gumroad? You can support the lab with a voluntary Pay-What-You-Want ($0+) contribution, save it to your Gumroad library, and receive automated email receipts.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', margin: '1rem 0', flexWrap: 'wrap' }}>
                <a
                  href={gumroadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="code-hero__action-primary"
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.65rem 1.25rem',
                    fontSize: '0.875rem',
                    background: 'var(--acid)',
                    color: '#050705',
                    borderRadius: '6px',
                    fontWeight: 700,
                  }}
                >
                  <span>🛍️</span> Download on Gumroad →
                </a>
                <button
                  type="button"
                  className="code-hero__action-secondary"
                  onClick={() => copyToClipboard(gumroadUrl)}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.65rem 1.1rem',
                    fontSize: '0.825rem',
                    background: 'rgba(244, 243, 236, 0.06)',
                    border: '1px solid var(--line-mid)',
                    color: 'var(--bone)',
                    borderRadius: '6px',
                    cursor: 'pointer',
                  }}
                >
                  <span>🔗</span> {copiedText === gumroadUrl ? '✓ LINK COPIED' : 'COPY GUMROAD LINK'}
                </button>
              </div>
              <ol className="store-install-steps" style={{ marginTop: '0.75rem' }}>
                <li>Get the download package on Gumroad and open <code>HEAV3NS-CODE-v0.1.0-macOS-arm64.dmg</code>.</li>
                <li>Drag <strong>HEAV3NS-CODE.app</strong> into your <strong>/Applications</strong> folder.</li>
                <li>Launch the app, configure your Claude DirectSDK or OpenAI key, and start flying.</li>
              </ol>
            </div>
          )}
        </div>

        {/* Modal Requirements Footer */}
        <div className="store-modal-footer">
          <div className="store-modal-reqs">
            <span className="req-item"><strong>OS:</strong> macOS 14.0+</span>
            <span className="req-item"><strong>Architecture:</strong> Apple Silicon (M1–M4)</span>
            <span className="req-item"><strong>Package:</strong> Signed DMG / ZIP</span>
          </div>
          <button type="button" className="store-modal-done-btn" onClick={onClose}>
            Done [Esc]
          </button>
        </div>
      </div>
    </div>
  );
}
