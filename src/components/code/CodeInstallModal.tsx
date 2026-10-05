'use client';

import { useState } from 'react';

export function CodeInstallModal({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const [activeTab, setActiveTab] = useState<'dmg' | 'gatekeeper' | 'verify'>('dmg');
  const [copiedText, setCopiedText] = useState<string | null>(null);

  if (!isOpen) return null;

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2500);
  };

  const gumroadUrl = 'https://goldeneggie.gumroad.com/l/hkipiu';
  const dmgChecksum = 'cf6337e6b73f900080b03fc02f6180177abbb88e5a4fb62b9ba4336d4e951012';
  const gatekeeperCommand = 'xattr -cr /Applications/HEAV3NS-CODE.app';
  const verifyCommand = 'shasum -a 256 ~/Downloads/HEAV3NS-CODE-v0.1.0-macOS-arm64.dmg';

  return (
    <div className="store-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="store-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="store-modal-header">
          <div className="store-modal-header__brand">
            <span className="store-modal-logo">⚡</span>
            <div>
              <h3 id="modal-title" className="store-modal-title">Get HEAV3NS-CODE</h3>
              <p className="store-modal-sub">macOS Universal Disk Image • Hosted on Gumroad</p>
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
            <span>💿</span> Gumroad Package
          </button>
          <button
            type="button"
            className={`store-modal-tab ${activeTab === 'gatekeeper' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('gatekeeper')}
          >
            <span>🛡️</span> Gatekeeper Setup
          </button>
          <button
            type="button"
            className={`store-modal-tab ${activeTab === 'verify' ? 'is-active' : ''}`}
            onClick={() => setActiveTab('verify')}
          >
            <span>🔑</span> Verify Checksum
          </button>
        </div>

        {/* Tab Body */}
        <div className="store-modal-body">
          {activeTab === 'dmg' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Download the official, pre-compiled macOS disk image hosted on Gumroad. Includes embedded Node 22 worker runtime, native AppKit cockpit, and drag-and-drop installer.
              </p>
              <div style={{ display: 'flex', gap: '0.75rem', margin: '1rem 0', flexWrap: 'wrap' }}>
                <a
                  href={gumroadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="code-hero__action-primary"
                  style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1.25rem', fontSize: '0.875rem' }}
                >
                  <span>🛍️</span> Download on Gumroad →
                </a>
                <button
                  type="button"
                  className="code-hero__action-secondary"
                  onClick={() => copyToClipboard(gumroadUrl)}
                  style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', padding: '0.65rem 1.1rem', fontSize: '0.825rem' }}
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
                  {copiedText === verifyCommand ? '✓ COPIED' : 'COPY COMMAND'}
                </button>
              </div>
              <div style={{ marginTop: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--store-text-muted)' }}>Expected SHA-256:</span>
                <code style={{ display: 'block', wordBreak: 'break-all', fontSize: '0.75rem', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', marginTop: '0.25rem', color: 'var(--acid)' }}>
                  {dmgChecksum}
                </code>
              </div>
            </div>
          )}
        </div>

        {/* Modal Requirements Footer */}
        <div className="store-modal-footer">
          <div className="store-modal-reqs">
            <span className="req-item"><strong>OS:</strong> macOS 14.0+</span>
            <span className="req-item"><strong>Architecture:</strong> Apple Silicon (M1–M4)</span>
            <span className="req-item"><strong>Package:</strong> Signed DMG</span>
          </div>
          <button type="button" className="store-modal-done-btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
