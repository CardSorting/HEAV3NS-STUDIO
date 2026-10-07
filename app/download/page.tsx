'use client';

import { useEffect, useState, useCallback } from 'react';
import Link from 'next/link';
import { usePlatformDetection } from '../../src/components/code/usePlatformDetection';
import { CodeToast, type ToastMessage } from '../../src/components/code/CodeToast';
import { CodeChecksumVerifier } from '../../src/components/code/CodeChecksumVerifier';
import { CodeTelemetryModal } from '../../src/components/code/CodeTelemetryModal';

export default function DownloadPage() {
  const directDmgUrl = 'https://releases.heav3ns.com/HEAV3NS-CODE-latest.dmg';
  const directZipUrl = 'https://releases.heav3ns.com/HEAV3NS-CODE-v0.1.0-macOS-arm64.zip';
  const gumroadUrl = 'https://goldeneggie.gumroad.com/l/hkipiu';
  const terminalCommand = 'curl -fsSL https://heav3ns.com/install.sh | bash';
  const dmgChecksum = '75eee63a9e309a5cb325a38c2c7bcdf21eb33ac3923751b2ab0db46a0650d7c7';
  const gatekeeperCommand = 'xattr -cr /Applications/HEAV3NS-CODE.app';
  const verifyCommand = `echo "${dmgChecksum}  $HOME/Downloads/HEAV3NS-CODE-latest.dmg" | shasum -a 256 --check`;

  const platform = usePlatformDetection();
  const [downloadStarted, setDownloadStarted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const [telemetryOpen, setTelemetryOpen] = useState(false);
  const [stats, setStats] = useState({ activeInstallations: 89, totalInstalls: 1420, installerRuns: 341 });

  useEffect(() => {
    fetch('/api/stats')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data && typeof data.activeInstallations === 'number') {
          setStats({
            activeInstallations: data.activeInstallations,
            totalInstalls: data.totalInstalls || 1420,
            installerRuns: data.installerRuns || 341,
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

  useEffect(() => {
    // Automatically trigger the direct DMG download after slight mount pause
    const timer = setTimeout(() => {
      window.location.href = directDmgUrl;
      setDownloadStarted(true);
      setToast({
        id: Date.now().toString(),
        icon: '⬇️',
        message: 'Downloading HEAV3NS-CODE-latest.dmg via Cloudflare Anycast CDN',
      });
    }, 450);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.key === 'c' || e.key === 'C') && !e.metaKey && !e.ctrlKey) {
        copyToClipboard(terminalCommand, 'Terminal installer script');
      } else if ((e.key === 'd' || e.key === 'D') && !e.metaKey && !e.ctrlKey) {
        window.location.href = directDmgUrl;
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [directDmgUrl, terminalCommand, copyToClipboard]);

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
          <span style={{ color: 'var(--acid, #cbff18)', fontFamily: 'var(--mono)', fontSize: '0.85rem' }}>DIRECT DOWNLOAD</span>
        </div>
      </header>

      {/* Main Download Cockpit */}
      <main style={{ maxWidth: '840px', margin: '0 auto', padding: '3.5rem 1.5rem' }}>
        <div
          style={{
            background: 'rgba(10, 14, 10, 0.85)',
            border: '1px solid rgba(203, 255, 24, 0.25)',
            borderRadius: '16px',
            padding: '2.5rem',
            backdropFilter: 'blur(20px)',
            boxShadow: '0 16px 40px rgba(0, 0, 0, 0.6), 0 0 32px rgba(203, 255, 24, 0.08)',
          }}
        >
          {/* Status Badge & Detected Platform */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem', marginBottom: '1.25rem' }}>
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
                  padding: '3px 9px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
                title="Inspect Sovereign Network & Telemetry HUD"
              >
                <span className="status-dot status-dot--acid" style={{ width: '6px', height: '6px' }} />
                <span>{stats.activeInstallations} ACTIVE NODES ›</span>
              </button>
              <span style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--bone)', background: 'rgba(203, 255, 24, 0.1)', border: '1px solid rgba(203, 255, 24, 0.25)', padding: '2px 8px', borderRadius: '4px' }}>
                ⚡ {platform.platformLabel}
              </span>
            </div>
          </div>

          <h1 style={{ fontFamily: 'var(--display)', fontSize: '2.25rem', fontWeight: 800, margin: '0 0 0.75rem', textTransform: 'uppercase', letterSpacing: '0.02em' }}>
            HEAV3NS-CODE for macOS
          </h1>
          <p style={{ color: 'var(--silver, #bbb)', fontSize: '1rem', lineHeight: 1.6, margin: '0 0 2rem' }}>
            Your direct download of <code>HEAV3NS-CODE-latest.dmg</code> should begin automatically. If your browser blocks automatic downloads, use the direct buttons below.
          </p>

          {/* Action Download Buttons */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', marginBottom: '2rem' }}>
            <a
              href={directDmgUrl}
              style={{
                textDecoration: 'none',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                gap: '0.35rem',
                padding: '1.1rem 1.35rem',
                background: 'var(--acid, #cbff18)',
                color: '#050705',
                borderRadius: '10px',
                fontWeight: 700,
                boxShadow: '0 4px 18px rgba(203, 255, 24, 0.35)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem' }}>
                <span>💿</span>
                <span>Download DMG (.dmg)</span>
              </div>
              <small style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', opacity: 0.9, fontWeight: 500 }}>
                Universal Apple Silicon • ~73 MB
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
                padding: '1.1rem 1.35rem',
                background: 'rgba(244, 243, 236, 0.06)',
                border: '1px solid rgba(244, 243, 236, 0.15)',
                color: 'var(--bone, #f4f3ec)',
                borderRadius: '10px',
                fontWeight: 600,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.05rem' }}>
                <span>📦</span>
                <span>Download ZIP (.zip)</span>
              </div>
              <small style={{ fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--silver, #bbb)', fontWeight: 500 }}>
                Standalone Archive • ~53 MB
              </small>
            </a>
          </div>

          {/* Terminal One-Liner Alternative with Tactile Copy Feedback */}
          <div style={{ background: 'rgba(0, 0, 0, 0.5)', borderRadius: '10px', padding: '1.25rem', marginBottom: '1.75rem', border: '1px solid rgba(203, 255, 24, 0.3)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.65rem' }}>
              <span style={{ fontSize: '0.8rem', fontFamily: 'var(--mono)', color: 'var(--acid, #cbff18)', fontWeight: 700 }}>
                ⚡ Automated Terminal One-Liner Install:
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
            <pre style={{ margin: 0, fontFamily: 'var(--mono)', fontSize: '0.825rem', color: 'var(--bone, #f4f3ec)', overflowX: 'auto', background: 'rgba(0,0,0,0.4)', padding: '0.75rem', borderRadius: '6px' }}>
              <code>{terminalCommand}</code>
            </pre>
            <div style={{ marginTop: '0.5rem', fontSize: '0.75rem', fontFamily: 'var(--mono)', color: 'var(--silver, #bbb)' }}>
              Auto-mounts DMG, copies to <code>/Applications</code>, and clears Gatekeeper quarantine flags.
            </div>
          </div>

          {/* Quick Install Checklist */}
          <div style={{ background: 'rgba(0, 0, 0, 0.4)', borderRadius: '10px', padding: '1.5rem', marginBottom: '1.75rem', border: '1px solid rgba(244, 243, 236, 0.08)' }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: '0.8rem', color: 'var(--acid, #cbff18)', fontWeight: 700, marginBottom: '0.75rem', letterSpacing: '0.06em' }}>
              MANUAL DMG INSTALLATION INSTRUCTIONS
            </div>
            <ol style={{ margin: 0, paddingLeft: '1.25rem', color: 'var(--silver, #bbb)', fontSize: '0.9rem', lineHeight: 1.6 }}>
              <li style={{ marginBottom: '0.4rem' }}>
                Open <code>HEAV3NS-CODE-latest.dmg</code> and drag <strong>HEAV3NS-CODE.app</strong> into your <strong>/Applications</strong> folder.
              </li>
              <li style={{ marginBottom: '0.4rem' }}>
                Right-click the app in Finder and select <strong>Open</strong> on first launch (or run the Gatekeeper command below).
              </li>
              <li>
                Connect your Claude DirectSDK, OpenAI key, or local Ollama and begin coding.
              </li>
            </ol>
          </div>

          {/* Gatekeeper clearance */}
          <div style={{ background: 'rgba(0, 0, 0, 0.4)', borderRadius: '10px', padding: '1.25rem', marginBottom: '1.75rem', border: '1px solid rgba(244, 243, 236, 0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--mono)', color: 'var(--ash, #888)' }}>
                macOS Gatekeeper First-Run Clearance:
              </span>
              <button
                type="button"
                onClick={() => copyToClipboard(gatekeeperCommand, 'Gatekeeper clearance command')}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(244, 243, 236, 0.2)',
                  color: 'var(--bone, #f4f3ec)',
                  fontSize: '0.7rem',
                  fontFamily: 'var(--mono)',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                {copiedKey === gatekeeperCommand ? '✓ COPIED' : 'COPY'}
              </button>
            </div>
            <pre style={{ margin: 0, fontFamily: 'var(--mono)', fontSize: '0.8rem', color: 'var(--acid, #cbff18)', overflowX: 'auto' }}>
              <code>{gatekeeperCommand}</code>
            </pre>
          </div>

          {/* Checksum verification with embedded WebCrypto dropzone */}
          <div style={{ background: 'rgba(0, 0, 0, 0.4)', borderRadius: '10px', padding: '1.25rem', marginBottom: '2rem', border: '1px solid rgba(244, 243, 236, 0.08)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
              <span style={{ fontSize: '0.8rem', fontFamily: 'var(--mono)', color: 'var(--acid)', fontWeight: 700 }}>
                🔑 Cryptographic Integrity Verification (SHA-256):
              </span>
              <button
                type="button"
                onClick={() => copyToClipboard(verifyCommand, 'SHA-256 check command')}
                style={{
                  background: 'transparent',
                  border: '1px solid rgba(244, 243, 236, 0.2)',
                  color: 'var(--bone, #f4f3ec)',
                  fontSize: '0.7rem',
                  fontFamily: 'var(--mono)',
                  padding: '3px 8px',
                  borderRadius: '4px',
                  cursor: 'pointer',
                }}
              >
                {copiedKey === verifyCommand ? '✓ COPIED' : 'COPY CHECK COMMAND'}
              </button>
            </div>

            <CodeChecksumVerifier expectedChecksum={dmgChecksum} />

            <div style={{ marginTop: '0.75rem' }}>
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--mono)', color: 'var(--ash, #888)' }}>Terminal 1-Liner:</span>
              <code style={{ display: 'block', wordBreak: 'break-all', fontFamily: 'var(--mono)', fontSize: '0.75rem', color: 'var(--acid, #cbff18)', marginTop: '0.25rem' }}>
                {verifyCommand}
              </code>
            </div>
          </div>

          {/* Navigation Links */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', paddingTop: '1rem', borderTop: '1px solid rgba(244, 243, 236, 0.1)' }}>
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
              Get via Gumroad ($0+ PWYW) →
            </a>
          </div>
        </div>
      </main>

      <CodeToast toast={toast} onDismiss={() => setToast(null)} />

      <CodeTelemetryModal
        isOpen={telemetryOpen}
        onClose={() => setTelemetryOpen(false)}
        initialStats={stats}
      />
    </div>
  );
}
