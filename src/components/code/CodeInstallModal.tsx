'use client';

import { useState, useEffect, useCallback } from 'react';
import { CodeChecksumVerifier } from './CodeChecksumVerifier';
import { useLatestRelease, selectReleaseArchitecture } from './useLatestRelease';

export type TabKey = 'direct' | 'terminal' | 'gatekeeper' | 'verify' | 'gumroad' | 'github';

interface TabDefinition {
  key: TabKey;
  label: string;
  icon: string;
  shortcut: string;
}

const TABS: TabDefinition[] = [
  { key: 'direct', label: 'Direct Download', icon: '⚡', shortcut: '1' },
  { key: 'terminal', label: 'Terminal 1-Liner', icon: '⌨️', shortcut: '2' },
  { key: 'gatekeeper', label: 'Signing & Trust', icon: '🛡️', shortcut: '3' },
  { key: 'verify', label: 'Verify Checksum', icon: '🔑', shortcut: '4' },
  { key: 'gumroad', label: 'Gumroad ($0+)', icon: '🛍️', shortcut: '5' },
  { key: 'github', label: 'GitHub Source', icon: '🐙', shortcut: '6' },
];

interface CodeInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialTab?: TabKey;
}

export function CodeInstallModal({
  isOpen,
  onClose,
  initialTab = 'direct',
}: CodeInstallModalProps) {
  const latestRelease = useLatestRelease();
  const [selectedArchitecture, setSelectedArchitecture] = useState<'arm64' | 'x86_64'>('arm64');
  const release = selectReleaseArchitecture(latestRelease, selectedArchitecture);
  const [activeTab, setActiveTab] = useState<TabKey>(initialTab);
  const [copiedText, setCopiedText] = useState<string | null>(null);

  const directDmgUrl = release.dmg.url;
  const directZipUrl = release.zip.url;
  const gumroadUrl = 'https://goldeneggie.gumroad.com/l/hkipiu';
  const githubRepoUrl = 'https://github.com/CardSorting/HEAV3NS-CODE';
  const terminalCommand = release.oneLineCommand;
  const dmgChecksum = release.dmg.sha256;
  const gatekeeperCommand = 'spctl --assess --type execute --verbose=2 /Applications/HEAV3NS-CODE.app';
  const oneLineVerifyCommand = release.verifyCommand;

  const copyToClipboard = useCallback((text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedText(text);
    setTimeout(() => setCopiedText(null), 2500);
  }, []);

  useEffect(() => {
    if (isOpen && initialTab) {
      setActiveTab(initialTab);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' && (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement || e.target instanceof HTMLSelectElement)) return;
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
      } else if (e.key === '6') {
        setActiveTab('github');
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
    <div
      className="store-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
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
          {/* 1. Direct Download */}
          {activeTab === 'direct' && (
            <div className="store-install-method">
              <label className="store-install-desc" style={{ display: 'block', margin: '1rem 0' }}>Mac processor <select aria-label="Mac processor" value={selectedArchitecture} onChange={(event) => setSelectedArchitecture(event.target.value as 'arm64' | 'x86_64')} style={{ marginLeft: '0.75rem', padding: '0.5rem' }}><option value="arm64">Apple Silicon</option>{latestRelease.architectures?.x86_64 && <option value="x86_64">Intel</option>}</select></label>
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
                    <span>Download {selectedArchitecture === 'arm64' ? 'Apple Silicon' : 'Intel'} DMG</span>
                  </div>
                  <small style={{ fontSize: '0.75rem', opacity: 0.85, fontWeight: 500, fontFamily: 'var(--mono)' }}>
                    {release.dmg.filename} • ~{release.dmg.sizeFormatted}B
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
                    <span>Download {selectedArchitecture === 'arm64' ? 'Apple Silicon' : 'Intel'} ZIP</span>
                  </div>
                  <small style={{ fontSize: '0.75rem', color: 'var(--silver)', fontWeight: 500, fontFamily: 'var(--mono)' }}>
                    {release.zip.filename} • ~{release.zip.sizeFormatted}B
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
                <li>Open <code>{release.dmg.filename}</code> and drag <strong>HEAV3NS-CODE.app</strong> into your <strong>/Applications</strong> folder.</li>
                <li>Launch the app normally. Its Developer ID signature and notarization are checked by macOS.</li>
                <li>Configure your Claude DirectSDK, OpenAI key, or local Ollama, and start flying.</li>
              </ol>
            </div>
          )}

          {/* 2. Terminal 1-Liner */}
          {activeTab === 'terminal' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                The verified installer downloads your architecture’s ZIP, checks SHA-256, the Developer Team and Gatekeeper acceptance, then updates your existing app or installs to <code>~/Applications</code>. Quit the app before updating; the installer keeps a rollback copy.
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
                <li>The script selects your architecture, verifies the checksum and Apple signing identity, and keeps your prior app for rollback.</li>
                <li>Run <code>open /Applications/HEAV3NS-CODE.app</code> to launch immediately.</li>
              </ol>
            </div>
          )}

          {activeTab === 'gatekeeper' && (
            <div className="store-install-method">
              <p className="store-install-desc">HEAV3NS-CODE is Developer ID signed, notarized, and stapled. Open the matching DMG, drag the app to Applications, and launch normally.</p>
              <p className="store-install-note">To inspect Apple’s assessment, run this read-only command. Adjust the path if your app is installed elsewhere.</p>
              <div className="code-block-wrap"><pre><code>{gatekeeperCommand}</code></pre>
                <button type="button" className="code-copy-btn" onClick={() => copyToClipboard(gatekeeperCommand)}>COPY VERIFICATION COMMAND</button>
              </div>
              <p className="store-install-note">If macOS rejects the download, get a fresh copy from the official release and verify its checksum. Keep Gatekeeper enabled.</p>
              <p className="store-install-note">Use HEAV3NS-CODE → Check for Updates… or enable automatic checks in the app menu. Updates wait for active work and unsaved edits.</p>
            </div>
          )}

          {/* 4. Verify Checksum with Interactive Browser Hashing */}
          {activeTab === 'verify' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                Ensure 100% cryptographic authenticity before launching. Verify using our in-browser WebCrypto inspector, or run the terminal command:
              </p>

              {/* In-Browser Interactive Dropzone */}
              <CodeChecksumVerifier expectedChecksum={dmgChecksum} />

              <div style={{ marginTop: '1.25rem' }}>
                <span style={{ fontSize: '0.75rem', color: 'var(--store-text-muted)' }}>Or verify via 1-Line Terminal command:</span>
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
                <span style={{ fontSize: '0.75rem', color: 'var(--store-text-muted)' }}>Official SHA-256 Fingerprint:</span>
                <code style={{ display: 'block', wordBreak: 'break-all', fontSize: '0.75rem', padding: '0.5rem', background: 'rgba(0,0,0,0.3)', borderRadius: '4px', marginTop: '0.25rem', color: 'var(--acid)' }}>
                  {dmgChecksum}
                </code>
              </div>
            </div>
          )}

          {/* 5. Gumroad */}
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
                <li>Get the download package on Gumroad and open <code>{release.dmg.filename}</code>.</li>
                <li>Drag <strong>HEAV3NS-CODE.app</strong> into your <strong>/Applications</strong> folder.</li>
                <li>Launch the app, configure your Claude DirectSDK or OpenAI key, and start flying.</li>
              </ol>
            </div>
          )}

          {/* 6. GitHub Repository */}
          {activeTab === 'github' && (
            <div className="store-install-method">
              <p className="store-install-desc">
                HEAV3NS-CODE is an open-source local-first AI coding cockpit licensed under Apache 2.0. Explore the codebase, review architectural decision records (ADRs), audit security benchmarks, or build the native AppKit application directly from source.
              </p>
              <div className="code-block-wrap" style={{ marginTop: '0.75rem' }}>
                <pre><code>git clone {githubRepoUrl}.git</code></pre>
                <button
                  type="button"
                  className="code-copy-btn"
                  onClick={() => copyToClipboard(`git clone ${githubRepoUrl}.git`)}
                >
                  {copiedText === `git clone ${githubRepoUrl}.git` ? '✓ COPIED CLONE CMD' : 'COPY CLONE CMD'}
                </button>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem', margin: '1rem 0', flexWrap: 'wrap' }}>
                <a
                  href={githubRepoUrl}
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
                  <span>🐙</span> Open GitHub Repo →
                </a>
                <a
                  href={`${githubRepoUrl}/releases`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="code-hero__action-secondary"
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.65rem 1.1rem',
                    fontSize: '0.825rem',
                    background: 'rgba(244, 243, 236, 0.06)',
                    border: '1px solid var(--line-mid)',
                    color: 'var(--bone)',
                    borderRadius: '6px',
                  }}
                >
                  <span>📦</span> Releases & Changelog
                </a>
                <a
                  href={`${githubRepoUrl}/issues`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="code-hero__action-secondary"
                  style={{
                    textDecoration: 'none',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    padding: '0.65rem 1.1rem',
                    fontSize: '0.825rem',
                    background: 'rgba(244, 243, 236, 0.06)',
                    border: '1px solid var(--line-mid)',
                    color: 'var(--bone)',
                    borderRadius: '6px',
                  }}
                >
                  <span>💬</span> Issues & Feedback
                </a>
              </div>
              <ol className="store-install-steps" style={{ marginTop: '0.75rem' }}>
                <li>Clone the repo: <code>git clone {githubRepoUrl}.git</code></li>
                <li>Install dependencies: <code>npm install</code></li>
                <li>Build the native AppKit shell or run in dev mode: <code>npm run build</code> / <code>npm run dev</code></li>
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
