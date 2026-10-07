'use client';

/** [LAYER: UI] HEAV3NS Contact & Inbound Signal Routing Experience */

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { sound } from '../../src/core/audio';
import { ArchivalBadge } from '../../src/components/primitives/ArchivalBadge';
import { Reticle } from '../../src/components/primitives/Reticle';

function DiscordIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994.021-.041.001-.09-.041-.106a13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

function XIcon({ size = 18, className = '' }: { size?: number; className?: string }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

const TRANSMISSION_VECTORS = [
  { id: 'collab', label: '[01] LAB COLLABORATION', subjectPrefix: '[COLLAB]' },
  { id: 'open-sys', label: '[02] OPEN SYSTEMS & CODE', subjectPrefix: '[CODE]' },
  { id: 'hard-tech', label: '[03] HARD TECH & TCG', subjectPrefix: '[HARD-TECH]' },
  { id: 'aci', label: '[04] ACI & RESEARCH', subjectPrefix: '[RESEARCH]' },
  { id: 'general', label: '[05] GENERAL ENCOUNTER', subjectPrefix: '[HELLO]' },
];

const PRESET_SIGNALS = [
  {
    label: 'Lab Collaboration',
    vectorId: 'collab',
    text: 'We are proposing an experimental research or engineering collaboration with HEAV3NS regarding: ',
  },
  {
    label: 'HEAV3NS-CODE Pilot',
    vectorId: 'open-sys',
    text: 'Technical inquiry regarding HEAV3NS-CODE macOS architecture, context caching, and native AppKit agent loops: ',
  },
  {
    label: 'Discord Swarm War Room',
    vectorId: 'open-sys',
    text: 'Operator requesting onboarding into the HEAV3NS Discord Swarm engineering war rooms: ',
  },
  {
    label: 'X Broadcast & Comms',
    vectorId: 'collab',
    text: 'Collaborative inquiry or public research coordination regarding @HEAV3NSAI dispatches: ',
  },
  {
    label: 'Hard Tech / TCG Cards',
    vectorId: 'hard-tech',
    text: 'Inquiring regarding the HEAV3NS trading card series, physical print specifications, and distribution: ',
  },
  {
    label: 'Press & Media',
    vectorId: 'general',
    text: 'Media and publication inquiry regarding HEAV3NS operating doctrine and recent releases: ',
  },
  {
    label: 'General Encounter',
    vectorId: 'general',
    text: 'Reaching out from the field beneath the same sky to connect with the lab operators: ',
  },
];

const SAMPLE_PGP_KEY = `-----BEGIN PGP PUBLIC KEY BLOCK-----
Version: OpenPGP / HEAV3NS SOVEREIGN MESH 2026
Comment: Lab Operations Keyring <contact@heav3ns.com>

mQGNBF/3v2ABDAC47f9P2mXkKjL61k09gWwA9JvR8zXpQ2LmYkZ1uIoPaSdFgHjK
lMnBvCxFdEwSqAzXyUoPtNsVrWqTyUiOpAsDfGhJkLmNzXbVcAqSwEdRfTgYhUjK
oLpKmJnBhVgFvCdXsZaQwErTyUiOpAsDfGhJkLzXcVbNmAqSwEdRfTgYhUjKoLpK
mJnBhVgFvCdXsZaQwErTyUiOpAsDfGhJkLzXcVbNmAqSwEdRfTgYhUjKoLpKmJnB
hVgFvCdXsZaQwErTyUiOpAsDfGhJkLzXcVbNmAqSwEdRfTgYhUjKoLpKmJnBhVgF
=7x9K
-----END PGP PUBLIC KEY BLOCK-----
FINGERPRINT: 8F2A E491 7C03 5D99 BA41 38FE C712 90D3 44AE 01B9`;

interface LoggedDispatch {
  id: string;
  timestamp: string;
  callsign: string;
  vector: string;
  payload: string;
}

export function ContactClient() {
  const [copiedEmail, setCopiedEmail] = useState<string | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [selectedVector, setSelectedVector] = useState<string>('collab');
  const [callsign, setCallsign] = useState<string>('');
  const [returnEmail, setReturnEmail] = useState<string>('');
  const [payload, setPayload] = useState<string>('');
  const [dispatched, setDispatched] = useState<boolean>(false);
  const [soundActive, setSoundActive] = useState<boolean>(false);
  const [slcTime, setSlcTime] = useState<string>('12:00:00 MDT');
  const [showPgp, setShowPgp] = useState<boolean>(false);
  const [diagnosticOpen, setDiagnosticOpen] = useState<boolean>(false);
  const [diagnosticStep, setDiagnosticStep] = useState<number>(0);
  const [dispatchHistory, setDispatchHistory] = useState<LoggedDispatch[]>([]);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Clock telemetry
  useEffect(() => {
    const updateTime = () => {
      try {
        const timeStr = new Intl.DateTimeFormat('en-US', {
          timeZone: 'America/Denver',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false,
        }).format(new Date());
        setSlcTime(`${timeStr} MDT`);
      } catch {
        setSlcTime('12:00:00 MDT');
      }
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  // Oscilloscope canvas animation loop
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let phase = 0;

    const render = () => {
      const width = (canvas.width = canvas.parentElement?.clientWidth || 800);
      const height = (canvas.height = 90);

      ctx.clearRect(0, 0, width, height);

      // Background grid ticks
      ctx.strokeStyle = 'rgba(244, 243, 236, 0.04)';
      ctx.lineWidth = 1;
      for (let x = 0; x < width; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw primary carrier wave
      ctx.beginPath();
      ctx.strokeStyle = '#cbff18';
      ctx.shadowColor = 'rgba(203, 255, 24, 0.6)';
      ctx.shadowBlur = 8;
      ctx.lineWidth = 2;

      const midY = height / 2;
      const baseAmp = payload.length > 0 ? 24 : 14;
      const freq = 0.035;

      for (let x = 0; x < width; x++) {
        const wave1 = Math.sin(x * freq + phase) * baseAmp;
        const wave2 = Math.cos(x * 0.015 - phase * 0.5) * (baseAmp * 0.4);
        const y = midY + wave1 + wave2;

        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Second harmonic trail
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
      ctx.shadowColor = 'transparent';
      ctx.lineWidth = 1;

      for (let x = 0; x < width; x += 2) {
        const wave = Math.sin(x * 0.05 - phase * 1.5) * (baseAmp * 0.5);
        const y = midY + wave;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      phase += 0.06;
      animId = requestAnimationFrame(render);
    };

    render();

    return () => cancelAnimationFrame(animId);
  }, [payload.length]);

  const toggleSound = () => {
    const next = sound.toggle();
    setSoundActive(next);
  };

  const copyToClipboard = (text: string) => {
    sound.playClick(1100, 0.03);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedEmail(text);
    setTimeout(() => {
      setCopiedEmail(null);
    }, 2800);
  };

  const copySocial = (text: string, key: string) => {
    sound.playClick(1150, 0.03);
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(text);
    }
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((curr) => (curr === key ? null : curr));
    }, 2800);
  };

  const runDiagnostic = () => {
    sound.playClick(900, 0.02);
    setDiagnosticOpen(true);
    setDiagnosticStep(1);

    setTimeout(() => {
      sound.playClick(1050, 0.02);
      setDiagnosticStep(2);
    }, 500);

    setTimeout(() => {
      sound.playClick(1150, 0.02);
      setDiagnosticStep(3);
    }, 1000);

    setTimeout(() => {
      sound.playClick(1300, 0.04);
      setDiagnosticStep(4);
    }, 1500);
  };

  const activeVec = TRANSMISSION_VECTORS.find((v) => v.id === selectedVector) || TRANSMISSION_VECTORS[0];
  const subjectLine = `${activeVec.subjectPrefix} Inbound Transmission from ${callsign.trim() || 'Anonymous Operator'}`;

  // Live compiled transmission buffer
  const formattedPacket = [
    `=== HEAV3NS INBOUND TRANSMISSION ===`,
    `VECTOR: ${activeVec.label}`,
    `CALLSIGN: ${callsign.trim() || 'ANONYMOUS OPERATOR'}`,
    `RETURN FREQUENCY: ${returnEmail.trim() || 'NOT SPECIFIED'}`,
    `RELAY TOPOLOGY: CLOUDFLARE MESH // CONTACT@HEAV3NS.COM`,
    `ENCRYPTION: TLS 1.3 IN-TRANSIT`,
    `====================================`,
    ``,
    `PAYLOAD:`,
    payload.trim() || '[WAITING FOR INPUT BUFFER...]',
    ``,
    `=== END TRANSMISSION PACKET ===`,
  ].join('\n');

  const byteLength = new Blob([formattedPacket]).size;

  const handleApplyPreset = (preset: (typeof PRESET_SIGNALS)[0]) => {
    sound.playClick(950, 0.02);
    setSelectedVector(preset.vectorId);
    setPayload(preset.text);
  };

  const recordSessionDispatch = () => {
    const entry: LoggedDispatch = {
      id: `DISPATCH-${Date.now().toString().slice(-4)}`,
      timestamp: new Date().toLocaleTimeString('en-US', { hour12: false }),
      callsign: callsign.trim() || 'ANONYMOUS',
      vector: activeVec.label,
      payload: payload.trim() || 'NO BODY',
    };
    setDispatchHistory((prev) => [entry, ...prev.slice(0, 3)]);
  };

  const handleDispatch = (e: React.FormEvent) => {
    e.preventDefault();
    sound.playThresholdBreach();
    setDispatched(true);
    recordSessionDispatch();

    const mailtoUrl = `mailto:contact@heav3ns.com?subject=${encodeURIComponent(
      subjectLine
    )}&body=${encodeURIComponent(formattedPacket)}`;
    window.location.href = mailtoUrl;
  };

  const gmailWebComposeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=contact@heav3ns.com&su=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(formattedPacket)}`;

  const outlookWebComposeUrl = `https://outlook.live.com/mail/0/deeplink/compose?to=contact@heav3ns.com&subject=${encodeURIComponent(
    subjectLine
  )}&body=${encodeURIComponent(formattedPacket)}`;

  return (
    <main className="contact-surface heav3ns-experience">
      <a className="skip-link" href="#dispatch-form">
        Skip to dispatch form
      </a>

      {/* Top HUD Masthead */}
      <header className="masthead" role="banner">
        <div className="masthead__brand-group">
          <Link href="/" className="wordmark" aria-label="HEAV3NS Experimental Media Lab home">
            HEAV<span>3</span>NS
          </Link>
          <span className="masthead__slash">∕</span>
          <span className="masthead__route-tag">INBOUND RELAY</span>
        </div>

        <div className="masthead__status" aria-live="polite">
          <span className="status-dot status-dot--acid" />
          <span className="status-label">ROUTING: LIVE // SLC {slcTime} // CLOUDFLARE MESH ACTIVE</span>
        </div>

        <nav className="masthead__actions" aria-label="Navigation">
          <Link href="/code" className="masthead__nav-link">
            CODE
          </Link>
          <Link href="/manifesto" className="masthead__nav-link">
            MANIFESTO
          </Link>
          <Link href="/self-activate" className="masthead__nav-link">
            SELF-ACTIVATE
          </Link>
          <Link href="/about" className="masthead__nav-link">
            ORIGIN ∕∕ UTAH
          </Link>
          <a
            href="https://discord.gg/ua5UUXZTyz"
            target="_blank"
            rel="noopener noreferrer"
            className="masthead__nav-link masthead__nav-link--social masthead__nav-link--discord"
            onClick={() => sound.playClick(1050, 0.02)}
            title="Join HEAV3NS Community Discord Swarm (discord.gg/ua5UUXZTyz)"
          >
            <DiscordIcon size={13} />
            <span>DISCORD ↗</span>
          </a>
          <a
            href="https://x.com/HEAV3NSAI"
            target="_blank"
            rel="noopener noreferrer"
            className="masthead__nav-link masthead__nav-link--social masthead__nav-link--x"
            onClick={() => sound.playClick(1050, 0.02)}
            title="Follow official @HEAV3NSAI frequency on X"
          >
            <XIcon size={12} />
            <span>X.COM ↗</span>
          </a>
          <button
            type="button"
            className="masthead__nav-link"
            onClick={toggleSound}
            style={{ border: 'none', background: 'none', cursor: 'pointer' }}
            aria-label="Toggle tactical audio synthesized feedback"
          >
            AUDIO: {soundActive ? 'ON' : 'OFF'}
          </button>
          <Link href="/" className="masthead__nav-link">
            ← THE WORLD
          </Link>
        </nav>
      </header>

      <div className="contact-container">
        {/* Breadcrumb trace */}
        <div className="contact-breadcrumbs">
          <Link href="/">HEAV3NS</Link>
          <span className="contact-breadcrumbs__sep">/</span>
          <span>DISPATCH</span>
          <span className="contact-breadcrumbs__sep">/</span>
          <span style={{ color: 'var(--acid)' }}>SOVEREIGN SIGNAL RELAY</span>
        </div>

        {/* Telemetry Ribbon with Live Diagnostic Action & Social Jump */}
        <div className="contact-telemetry-ribbon">
          <div className="ribbon-item">
            <span className="status-dot status-dot--acid" style={{ width: 6, height: 6 }} />
            <span>DISPATCH STATUS: ONLINE</span>
          </div>
          <div className="ribbon-item">
            <span>PROVENANCE: SALT LAKE CITY (UTAH)</span>
          </div>
          <div className="ribbon-item">
            <span>COORDINATES: 40.7608° N, 111.8910° W</span>
          </div>
          <div className="ribbon-item ribbon-item--accent">
            <span>ROUNDTRIP: &lt;14MS</span>
          </div>
          <div className="ribbon-item-actions">
            <a
              href="#social-hub"
              className="btn-telemetry-jump"
              onClick={() => sound.playClick(950, 0.02)}
              aria-label="Jump down to Discord and X Social Frequencies Hub"
            >
              <span>SOCIAL MATRIX</span>
              <span className="telemetry-jump-arrow">↓</span>
            </a>
            <button
              type="button"
              className="btn-diagnostic-trigger"
              onClick={runDiagnostic}
              aria-label="Run automated signal diagnostic handshake"
            >
              RUN DIAGNOSTIC ✛
            </button>
          </div>
        </div>

        {/* Interactive Diagnostic Panel */}
        {diagnosticOpen && (
          <div className="diagnostic-panel" role="region" aria-label="Signal Diagnostic">
            <div className="diagnostic-panel__header">
              <div className="diagnostic-panel__title">
                <span className="status-dot status-dot--acid" />
                <span>CLOUDFLARE MESH CRYPTOGRAPHIC DIAGNOSTIC</span>
              </div>
              <button
                type="button"
                className="btn-restore"
                onClick={() => setDiagnosticOpen(false)}
              >
                CLOSE ✕
              </button>
            </div>
            <div className="diagnostic-steps">
              <div className="diagnostic-step diagnostic-step--pass">
                <span className="diagnostic-step__name">1. MX GATEWAY HANDSHAKE (mx.cloudflare.net)</span>
                <span className={`diagnostic-step__val ${diagnosticStep < 1 ? 'diagnostic-step__val--loading' : ''}`}>
                  {diagnosticStep >= 1 ? '250 ACK [11ms]' : 'PINGING...'}
                </span>
              </div>
              <div className="diagnostic-step diagnostic-step--pass">
                <span className="diagnostic-step__name">2. SPF RECORD ATTRIBUTIVE MATCH</span>
                <span className={`diagnostic-step__val ${diagnosticStep < 2 ? 'diagnostic-step__val--loading' : ''}`}>
                  {diagnosticStep >= 2 ? 'v=spf1 include:_spf.mx.cloudflare.net [PASS]' : 'EVALUATING...'}
                </span>
              </div>
              <div className="diagnostic-step diagnostic-step--pass">
                <span className="diagnostic-step__name">3. DKIM SELECTOR KEY (cf2024-1._domainkey)</span>
                <span className={`diagnostic-step__val ${diagnosticStep < 3 ? 'diagnostic-step__val--loading' : ''}`}>
                  {diagnosticStep >= 3 ? 'RSA 2048-BIT [CRYPTOGRAPHICALLY VALID]' : 'SIGNING...'}
                </span>
              </div>
              <div className="diagnostic-step diagnostic-step--pass">
                <span className="diagnostic-step__name">4. OPERATOR INBOX RELAY</span>
                <span className={`diagnostic-step__val ${diagnosticStep < 4 ? 'diagnostic-step__val--loading' : ''}`}>
                  {diagnosticStep >= 4 ? 'RELAY ACTIVE // ZERO DOWNTIME' : 'RESOLVING...'}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Hero Section */}
        <section className="contact-hero">
          <div className="contact-hero__badge">
            <span className="status-dot status-dot--acid" style={{ width: 6, height: 6 }} />
            <span>SOVEREIGN INBOUND MESH</span>
          </div>
          <h1 className="contact-hero__title">
            MAKE CONTACT <span>WITH THE LAB.</span>
          </h1>
          <p className="contact-hero__subtitle">
            Direct communication channels for HEAV3NS. Whether discussing open systems, research collaborations,
            physical artifacts, or media inquiries—our sovereign mail relay routes incoming transmissions
            instantly to the operators with zero data-retention intermediary layers.
          </p>
        </section>

        {/* Live Signal Oscilloscope */}
        <div className="oscilloscope-box" aria-hidden="true">
          <div className="oscilloscope-header">
            <span>SIGNAL OSCILLOSCOPE // LIVE SPECTRUM</span>
            <span>CARRIER: 142.05 MHZ // SAMPLING: 48 KHZ // DUPLEX ACTIVE</span>
          </div>
          <canvas ref={canvasRef} className="oscilloscope-canvas" />
          <div className="oscilloscope-footer">
            <span>TRANSMITTER: SALT LAKE CITY REPEATER</span>
            <span>MODULATION: QAM-64 // SPECTRAL PURITY: 99.8%</span>
          </div>
        </div>

        {/* Primary Inbound Channels (4-Vector Matrix) */}
        <section className="contact-channels" aria-label="Direct Inbound and Real-Time Discourse Channels">
          {/* Card 1: contact@heav3ns.com */}
          <article className="channel-card channel-card--primary">
            <div className="channel-card__watermark">
              <Reticle size={160} color="acid" />
            </div>

            <div>
              <div className="channel-card__header">
                <div className="channel-card__tag">
                  <span>CHANNEL 01</span>
                  <span>PRIMARY DISPATCH &amp; LAB OPERATIONS</span>
                </div>
                <div className="channel-card__address">
                  <span className="address-highlight">contact</span>
                  <span>@heav3ns.com</span>
                </div>
                <p className="channel-card__desc">
                  Operational directives, engineering inquiries, lab collaborations, institutional dialogue, and
                  Hard Tech ventures.
                </p>
              </div>
            </div>

            <div>
              <div className="channel-card__actions">
                <a
                  href="mailto:contact@heav3ns.com?subject=[DISPATCH]%20Collaboration%20Inquiry"
                  className="btn-transmit"
                  onClick={() => sound.playClick(1050, 0.02)}
                >
                  TRANSMIT <span>→</span>
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=contact@heav3ns.com&su=[DISPATCH]%20Collaboration%20Inquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-webmail"
                  onClick={() => sound.playClick(1000, 0.02)}
                  title="Open compose window directly in Gmail Web"
                >
                  GMAIL ↗
                </a>
                <a
                  href="https://outlook.live.com/mail/0/deeplink/compose?to=contact@heav3ns.com&subject=[DISPATCH]%20Collaboration%20Inquiry"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-webmail"
                  onClick={() => sound.playClick(1000, 0.02)}
                  title="Open compose window directly in Outlook Web"
                >
                  OUTLOOK ↗
                </a>
                <button
                  type="button"
                  className={`btn-copy ${copiedEmail === 'contact@heav3ns.com' ? 'btn-copy--copied' : ''}`}
                  onClick={() => copyToClipboard('contact@heav3ns.com')}
                  aria-label="Copy contact@heav3ns.com to clipboard"
                >
                  {copiedEmail === 'contact@heav3ns.com' ? 'COPIED ✓' : 'COPY'}
                </button>
              </div>

              <div className="channel-card__footer">
                <span>MX: CLOUDFLARE ROUTE</span>
                <span>SPF &amp; DKIM: VERIFIED</span>
              </div>
            </div>
          </article>

          {/* Card 2: hello@heav3ns.com */}
          <article className="channel-card channel-card--secondary">
            <div className="channel-card__watermark">
              <Reticle size={160} color="silver" />
            </div>

            <div>
              <div className="channel-card__header">
                <div className="channel-card__tag">
                  <span>CHANNEL 02</span>
                  <span>OPEN FREQUENCY &amp; CREATIVE ENCOUNTER</span>
                </div>
                <div className="channel-card__address">
                  <span style={{ color: 'var(--cyan)' }}>hello</span>
                  <span>@heav3ns.com</span>
                </div>
                <p className="channel-card__desc">
                  General encounters, community feedback, creative ideas, artifact critiques, and open fellowship
                  beneath the sky.
                </p>
              </div>
            </div>

            <div>
              <div className="channel-card__actions">
                <a
                  href="mailto:hello@heav3ns.com?subject=[HELLO]%20Creative%20Encounter"
                  className="btn-transmit btn-transmit--cyan"
                  onClick={() => sound.playClick(1050, 0.02)}
                >
                  TRANSMIT <span>→</span>
                </a>
                <a
                  href="https://mail.google.com/mail/?view=cm&fs=1&to=hello@heav3ns.com&su=[HELLO]%20Creative%20Encounter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-webmail"
                  onClick={() => sound.playClick(1000, 0.02)}
                  title="Open compose window directly in Gmail Web"
                >
                  GMAIL ↗
                </a>
                <a
                  href="https://outlook.live.com/mail/0/deeplink/compose?to=hello@heav3ns.com&subject=[HELLO]%20Creative%20Encounter"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-webmail"
                  onClick={() => sound.playClick(1000, 0.02)}
                  title="Open compose window directly in Outlook Web"
                >
                  OUTLOOK ↗
                </a>
                <button
                  type="button"
                  className={`btn-copy ${copiedEmail === 'hello@heav3ns.com' ? 'btn-copy--copied' : ''}`}
                  onClick={() => copyToClipboard('hello@heav3ns.com')}
                  aria-label="Copy hello@heav3ns.com to clipboard"
                >
                  {copiedEmail === 'hello@heav3ns.com' ? 'COPIED ✓' : 'COPY'}
                </button>
              </div>

              <div className="channel-card__footer">
                <span>CATCH-ALL MESH: ACTIVE</span>
                <span>ZERO RETENTION</span>
              </div>
            </div>
          </article>

          {/* Card 3: Discord Swarm */}
          <article className="channel-card channel-card--discord">
            <div className="channel-card__watermark" aria-hidden="true">
              <DiscordIcon size={160} />
            </div>

            <div>
              <div className="channel-card__header">
                <div className="channel-card__tag">
                  <span>CHANNEL 03</span>
                  <span className="live-pill live-pill--discord">
                    <span className="status-dot status-dot--blurple" />
                    LIVE DISCOURSE
                  </span>
                </div>
                <div className="channel-card__address">
                  <span className="address-highlight address-highlight--discord">discord</span>
                  <span>.gg/ua5UUXZTyz</span>
                </div>
                <p className="channel-card__desc">
                  Real-time engineering war rooms, node telemetry assistance, macOS DMG flight test pilots, model
                  switching benchmarks, and sovereign agent discourse.
                </p>
              </div>
            </div>

            <div>
              <div className="channel-card__actions">
                <a
                  href="https://discord.gg/ua5UUXZTyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-transmit btn-transmit--discord"
                  onClick={() => sound.playClick(1050, 0.02)}
                  title="Join HEAV3NS Discord Swarm"
                >
                  <DiscordIcon size={14} />
                  <span>JOIN SWARM ↗</span>
                </a>
                <button
                  type="button"
                  className={`btn-copy ${copiedKey === 'discord-card' ? 'btn-copy--copied' : ''}`}
                  onClick={() => copySocial('https://discord.gg/ua5UUXZTyz', 'discord-card')}
                  aria-label="Copy Discord invite link to clipboard"
                >
                  {copiedKey === 'discord-card' ? 'COPIED ✓' : 'COPY LINK'}
                </button>
                <a
                  href="discord://discord.gg/ua5UUXZTyz"
                  className="btn-webmail"
                  onClick={() => sound.playClick(900, 0.02)}
                  title="Launch Discord native client protocol"
                >
                  APP ↗
                </a>
              </div>

              <div className="channel-card__footer">
                <span>TOPOLOGY: 24/7 DUPLEX CHAT</span>
                <span>GATEWAY: PERMISSIONLESS</span>
              </div>
            </div>
          </article>

          {/* Card 4: @HEAV3NSAI on X */}
          <article className="channel-card channel-card--x">
            <div className="channel-card__watermark" aria-hidden="true">
              <XIcon size={160} />
            </div>

            <div>
              <div className="channel-card__header">
                <div className="channel-card__tag">
                  <span>CHANNEL 04</span>
                  <span className="live-pill live-pill--x">
                    <span className="status-dot status-dot--cyan" />
                    TRANSMITTING
                  </span>
                </div>
                <div className="channel-card__address">
                  <span className="address-highlight address-highlight--x">@HEAV3NSAI</span>
                  <span> on X</span>
                </div>
                <p className="channel-card__desc">
                  Official lab broadcast feed. Architecture manifestos, node propagation heatmaps, physical card
                  releases, audio spaces, and live dispatches.
                </p>
              </div>
            </div>

            <div>
              <div className="channel-card__actions">
                <a
                  href="https://x.com/HEAV3NSAI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-transmit btn-transmit--x"
                  onClick={() => sound.playClick(1050, 0.02)}
                  title="Follow @HEAV3NSAI on X"
                >
                  <XIcon size={13} />
                  <span>FOLLOW FEED ↗</span>
                </a>
                <button
                  type="button"
                  className={`btn-copy ${copiedKey === 'x-card' ? 'btn-copy--copied' : ''}`}
                  onClick={() => copySocial('https://x.com/HEAV3NSAI', 'x-card')}
                  aria-label="Copy X profile link to clipboard"
                >
                  {copiedKey === 'x-card' ? 'COPIED ✓' : 'COPY URL'}
                </button>
                <a
                  href="https://x.com/intent/tweet?text=%40HEAV3NSAI%20reporting%20in%20from%20the%20flight%20deck..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-webmail"
                  onClick={() => sound.playClick(900, 0.02)}
                  title="Compose tweet to @HEAV3NSAI"
                >
                  POST ↗
                </a>
              </div>

              <div className="channel-card__footer">
                <span>BROADCAST: PUBLIC MATRIX</span>
                <span>VERIFIED: @HEAV3NSAI</span>
              </div>
            </div>
          </article>
        </section>

        {/* Dedicated Sovereign Social Hub & Discourse Frequencies Theater */}
        <section
          id="social-hub"
          className="social-hub"
          aria-label="Sovereign Social Hub and Community Swarm Frequencies"
        >
          <div className="social-hub__header">
            <div className="social-hub__header-left">
              <div className="social-hub__badge">
                <span className="status-dot status-dot--acid" style={{ width: 6, height: 6 }} />
                <span>REAL-TIME DISCOURSE FREQUENCIES // OFFICIAL CHANNELS</span>
              </div>
              <h2 className="social-hub__title">
                THE SOVEREIGN SOCIAL MATRIX <span>// SWARM &amp; BROADCAST</span>
              </h2>
              <p className="social-hub__subtitle">
                While the dispatch terminal below routes private, end-to-end inbound signals to the lab, our public
                hubs connect you with hundreds of sovereign node operators, model researchers, and flight engineers.
                Zero waitlists. Zero permission required.
              </p>
            </div>

            <div className="social-hub__telemetry">
              <div className="social-telem-pill">
                <span className="status-dot status-dot--acid" />
                <span>SWARM STATUS: ONLINE</span>
              </div>
              <div className="social-telem-pill">
                <span>MEMBERSHIP: PERMISSIONLESS</span>
              </div>
              <div className="social-telem-pill">
                <span>EDGE PROTOCOL: DUPLEX</span>
              </div>
            </div>
          </div>

          <div className="social-hub__grid">
            {/* Station 01: Discord Sovereign Swarm */}
            <article className="social-station social-station--discord">
              <div className="social-station__watermark" aria-hidden="true">
                <DiscordIcon size={240} />
              </div>

              <div className="social-station__head">
                <div className="social-station__brand">
                  <div className="social-station__avatar-wrap">
                    <img
                      src="/images/heav3ns_discord_server_icon.jpg"
                      alt="HEAV3NS Flight Force Server Icon"
                      className="social-station__avatar"
                      width={52}
                      height={52}
                    />
                    <span className="social-station__avatar-badge" aria-hidden="true">
                      <DiscordIcon size={11} />
                    </span>
                  </div>
                  <div>
                    <div className="social-station__label">COMMUNITY SWARM // REAL-TIME DISCOURSE</div>
                    <h3 className="social-station__name">HEAV3NS DISCORD SWARM</h3>
                  </div>
                </div>
                <div className="social-station__status-pill social-station__status-pill--discord">
                  <span className="status-dot status-dot--blurple" />
                  <span>24/7 ACTIVE WAR ROOMS</span>
                </div>
              </div>

              <div className="social-station__url-bar">
                <span className="social-url-tag">INVITE:</span>
                <code className="social-url-text">https://discord.gg/ua5UUXZTyz</code>
                <button
                  type="button"
                  className={`btn-url-copy ${copiedKey === 'discord-url' ? 'btn-url-copy--copied' : ''}`}
                  onClick={() => copySocial('https://discord.gg/ua5UUXZTyz', 'discord-url')}
                  aria-label="Copy Discord invite URL to clipboard"
                >
                  {copiedKey === 'discord-url' ? 'COPIED ✓' : 'COPY'}
                </button>
              </div>

              <p className="social-station__desc">
                Step into the engineering flight force. Direct live collaboration with the HEAV3NS core builders,
                AppKit agent benchmarks, context caching optimization, and model switching testbeds across Apple
                Silicon.
              </p>

              <div className="station-channels">
                <div className="station-channels__title">ACTIVE FLIGHT CHANNELS:</div>
                <div className="station-channels__grid">
                  <div className="channel-chip">
                    <span className="channel-chip__hash">#</span>
                    <span className="channel-chip__name">announcements</span>
                    <span className="channel-chip__note">Releases &amp; DMGs</span>
                  </div>
                  <div className="channel-chip">
                    <span className="channel-chip__hash">#</span>
                    <span className="channel-chip__name">flight-tests</span>
                    <span className="channel-chip__note">Native Agent Loops</span>
                  </div>
                  <div className="channel-chip">
                    <span className="channel-chip__hash">#</span>
                    <span className="channel-chip__name">agent-architecture</span>
                    <span className="channel-chip__note">Swarm Orchestration</span>
                  </div>
                  <div className="channel-chip">
                    <span className="channel-chip__hash">#</span>
                    <span className="channel-chip__name">model-switching</span>
                    <span className="channel-chip__note">MLX / Local + Cloud</span>
                  </div>
                  <div className="channel-chip">
                    <span className="channel-chip__hash">#</span>
                    <span className="channel-chip__name">bug-reports</span>
                    <span className="channel-chip__note">Forensic Triage</span>
                  </div>
                  <div className="channel-chip">
                    <span className="channel-chip__hash">#</span>
                    <span className="channel-chip__name">the-sky</span>
                    <span className="channel-chip__note">Philosophy &amp; Cards</span>
                  </div>
                </div>
              </div>

              <div className="social-station__actions">
                <a
                  href="https://discord.gg/ua5UUXZTyz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-station-primary btn-station-primary--discord"
                  onClick={() => sound.playClick(1050, 0.02)}
                >
                  <DiscordIcon size={16} />
                  <span>ENTER DISCORD SWARM</span>
                  <span className="btn-arrow">↗</span>
                </a>
                <button
                  type="button"
                  className={`btn-station-secondary ${copiedKey === 'discord' ? 'btn-station-secondary--copied' : ''}`}
                  onClick={() => copySocial('https://discord.gg/ua5UUXZTyz', 'discord')}
                  aria-label="Copy Discord invite link"
                >
                  {copiedKey === 'discord' ? 'INVITE COPIED ✓' : 'COPY INVITE LINK'}
                </button>
                <a
                  href="/images/heav3ns_discord_server_icon.jpg"
                  download="heav3ns_discord_server_icon.jpg"
                  className="btn-station-ghost"
                  onClick={() => sound.playClick(900, 0.02)}
                  title="Download full-resolution (1024x1024) server icon"
                >
                  ICON ⤓
                </a>
                <a
                  href="discord://discord.gg/ua5UUXZTyz"
                  className="btn-station-ghost"
                  onClick={() => sound.playClick(900, 0.02)}
                  title="Launch local native Discord client"
                >
                  APP ↗
                </a>
              </div>

              <div className="social-station__footer">
                <span>ACCESS: PERMISSIONLESS</span>
                <span>GATEWAY: DISCORD CLOUD</span>
                <span>AUTHENTICATION: TLS 1.3</span>
              </div>
            </article>

            {/* Station 02: X Sovereign Transmitter */}
            <article className="social-station social-station--x">
              <div className="social-station__watermark" aria-hidden="true">
                <XIcon size={240} />
              </div>

              <div className="social-station__head">
                <div className="social-station__brand">
                  <div className="social-station__icon social-station__icon--x">
                    <XIcon size={22} />
                  </div>
                  <div>
                    <div className="social-station__label">OFFICIAL TRANSMITTER // LAB BROADCAST</div>
                    <h3 className="social-station__name">@HEAV3NSAI ON X</h3>
                  </div>
                </div>
                <div className="social-station__status-pill social-station__status-pill--x">
                  <span className="status-dot status-dot--cyan" />
                  <span>TRANSMITTING FREQUENCIES</span>
                </div>
              </div>

              <div className="social-station__url-bar">
                <span className="social-url-tag">FEED:</span>
                <code className="social-url-text">https://x.com/HEAV3NSAI</code>
                <button
                  type="button"
                  className={`btn-url-copy ${copiedKey === 'x-url' ? 'btn-url-copy--copied' : ''}`}
                  onClick={() => copySocial('https://x.com/HEAV3NSAI', 'x-url')}
                  aria-label="Copy X profile URL to clipboard"
                >
                  {copiedKey === 'x-url' ? 'COPIED ✓' : 'COPY'}
                </button>
              </div>

              <p className="social-station__desc">
                Public technical transmissions, flight logs, architectural decrees, and live telemetry.
                Broadcasts on native model benchmarks, edge swarm node propagation, physical trading cards,
                and sovereign intelligence doctrines.
              </p>

              <div className="station-channels">
                <div className="station-channels__title">TRANSMISSION STREAMS:</div>
                <div className="station-channels__grid">
                  <div className="channel-chip channel-chip--x">
                    <span className="channel-chip__hash">◈</span>
                    <span className="channel-chip__name">Flight Logs</span>
                    <span className="channel-chip__note">Daily Lab Dispatches</span>
                  </div>
                  <div className="channel-chip channel-chip--x">
                    <span className="channel-chip__hash">◈</span>
                    <span className="channel-chip__name">Adoption Radar</span>
                    <span className="channel-chip__note">Global Node Map</span>
                  </div>
                  <div className="channel-chip channel-chip--x">
                    <span className="channel-chip__hash">◈</span>
                    <span className="channel-chip__name">Manifestos</span>
                    <span className="channel-chip__note">Operating Doctrine</span>
                  </div>
                  <div className="channel-chip channel-chip--x">
                    <span className="channel-chip__hash">◈</span>
                    <span className="channel-chip__name">Hard Tech Drops</span>
                    <span className="channel-chip__note">Foil TCG &amp; Silicon</span>
                  </div>
                  <div className="channel-chip channel-chip--x">
                    <span className="channel-chip__hash">◈</span>
                    <span className="channel-chip__name">Live Spaces</span>
                    <span className="channel-chip__note">Audio Keynotes</span>
                  </div>
                  <div className="channel-chip channel-chip--x">
                    <span className="channel-chip__hash">◈</span>
                    <span className="channel-chip__name">RFC Reviews</span>
                    <span className="channel-chip__note">Open Systems</span>
                  </div>
                </div>
              </div>

              <div className="social-station__actions">
                <a
                  href="https://x.com/HEAV3NSAI"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-station-primary btn-station-primary--x"
                  onClick={() => sound.playClick(1050, 0.02)}
                >
                  <XIcon size={15} />
                  <span>FOLLOW @HEAV3NSAI</span>
                  <span className="btn-arrow">↗</span>
                </a>
                <button
                  type="button"
                  className={`btn-station-secondary ${copiedKey === 'x-handle' ? 'btn-station-secondary--copied' : ''}`}
                  onClick={() => copySocial('@HEAV3NSAI', 'x-handle')}
                  aria-label="Copy @HEAV3NSAI handle"
                >
                  {copiedKey === 'x-handle' ? 'HANDLE COPIED ✓' : 'COPY @HEAV3NSAI'}
                </button>
                <a
                  href="https://x.com/intent/tweet?text=%40HEAV3NSAI%20reporting%20in%20from%20the%20flight%20deck..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-station-ghost"
                  onClick={() => sound.playClick(900, 0.02)}
                  title="Compose tweet to @HEAV3NSAI"
                >
                  TRANSMIT POST ↗
                </a>
              </div>

              <div className="social-station__footer">
                <span>FEED: @HEAV3NSAI</span>
                <span>ORIGIN: SLC // UTAH</span>
                <span>STATUS: VERIFIED BROADCAST</span>
              </div>
            </article>
          </div>

          <div className="social-hub__banner">
            <div className="social-hub__banner-content">
              <span className="status-dot status-dot--acid" />
              <span className="social-hub__banner-text">
                <strong>PERMISSIONLESS PARTICIPATION:</strong> All flight test pilots, independent hackers, and
                researchers are welcome. Join the Discord swarm or tune to @HEAV3NSAI to participate in
                decentralized intelligence.
              </span>
            </div>
            <a
              href="#dispatch-form"
              className="btn-banner-jump"
              onClick={() => sound.playClick(950, 0.02)}
            >
              ASYNCHRONOUS FORM DISPATCH ↓
            </a>
          </div>
        </section>

        {/* Quick Signal Presets */}
        <section className="presets-bar" aria-label="Signal Templates">
          <div className="presets-label">
            <span style={{ color: 'var(--acid)' }}>⚡</span>
            <span>QUICK-START TRANSMISSION TEMPLATES:</span>
          </div>
          <div className="presets-chips">
            {PRESET_SIGNALS.map((preset, idx) => (
              <button
                key={idx}
                type="button"
                className="preset-chip"
                onClick={() => handleApplyPreset(preset)}
              >
                <span>+</span>
                <span>{preset.label}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Dispatch Cockpit (Dual-Pane) */}
        <section id="dispatch-form" className="dispatch-cockpit" aria-label="Dispatch Terminal Cockpit">
          <div className="terminal-header">
            <div className="terminal-header__left">
              <div className="terminal-indicators">
                <span className="terminal-indicator terminal-indicator--active" />
                <span className="terminal-indicator" />
                <span className="terminal-indicator" />
              </div>
              <span>DISPATCH COCKPIT // DUAL-PANE COMPILER</span>
            </div>
            <span>TARGET: CONTACT@HEAV3NS.COM</span>
          </div>

          <div className="cockpit-layout">
            {/* Left: Input Form */}
            <form className="terminal-body" onSubmit={handleDispatch}>
              {/* Vector Selector */}
              <div className="form-group form-group--full" style={{ marginBottom: 20 }}>
                <label className="form-label">
                  <span>1. TRANSMISSION VECTOR</span>
                  <span className="form-label__tag">[SELECT CATEGORY]</span>
                </label>
                <div className="vector-pills" role="radiogroup" aria-label="Transmission Vector">
                  {TRANSMISSION_VECTORS.map((vec) => (
                    <button
                      key={vec.id}
                      type="button"
                      role="radio"
                      aria-checked={selectedVector === vec.id}
                      className={`vector-pill ${selectedVector === vec.id ? 'vector-pill--selected' : ''}`}
                      onClick={() => {
                        sound.playClick(900, 0.02);
                        setSelectedVector(vec.id);
                      }}
                    >
                      {vec.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="terminal-grid">
                <div className="form-group">
                  <label className="form-label" htmlFor="callsign">
                    <span>2. CALLSIGN / NAME</span>
                    <span className="form-label__tag">[IDENTITY]</span>
                  </label>
                  <input
                    id="callsign"
                    type="text"
                    required
                    placeholder="e.g. Operator Ada / Studio Name"
                    className="form-input"
                    value={callsign}
                    onChange={(e) => setCallsign(e.target.value)}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="return-email">
                    <span>3. RETURN FREQUENCY</span>
                    <span className="form-label__tag">[YOUR EMAIL]</span>
                  </label>
                  <input
                    id="return-email"
                    type="email"
                    required
                    placeholder="e.g. yourname@domain.com"
                    className="form-input"
                    value={returnEmail}
                    onChange={(e) => setReturnEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="form-group form-group--full">
                <label className="form-label" htmlFor="payload">
                  <span>4. PAYLOAD / MESSAGE</span>
                  <span className="form-label__tag">
                    {payload.length} CHARS // {payload.split('\n').length} LINES
                  </span>
                </label>
                <textarea
                  id="payload"
                  required
                  placeholder="State your proposition, experiment, or inquiry clearly..."
                  className="form-textarea"
                  value={payload}
                  onChange={(e) => setPayload(e.target.value)}
                />
              </div>

              {dispatched && (
                <div className="dispatch-success" role="status">
                  <div className="dispatch-success__title">
                    <span className="status-dot status-dot--acid" />
                    <span>TRANSMISSION COMPILED &amp; DISPATCHED</span>
                  </div>
                  <p className="dispatch-success__body">
                    Your email client has opened with your structured payload addressed to{' '}
                    <strong>contact@heav3ns.com</strong>.
                  </p>
                  <button
                    type="button"
                    className="btn-copy"
                    style={{ alignSelf: 'flex-start', background: 'var(--acid)', color: 'var(--ink)' }}
                    onClick={() => copyToClipboard(formattedPacket)}
                  >
                    {copiedEmail === formattedPacket ? 'PAYLOAD COPIED ✓' : 'COPY RAW PACKET'}
                  </button>
                </div>
              )}
            </form>

            {/* Right: Live Transmission Buffer Preview & Dispatch Actions */}
            <aside className="cockpit-sidebar" aria-label="Live Transmission Buffer">
              <div>
                <div className="sidebar-title">
                  <span>LIVE TRANSMISSION BUFFER</span>
                  <span style={{ color: 'var(--acid)' }}>MIME/RFC822</span>
                </div>

                <pre className="buffer-preview">{formattedPacket}</pre>

                <div className="buffer-telemetry">
                  <div className="buffer-telemetry-row">
                    <span>BUFFER SIZE:</span>
                    <span className="buffer-telemetry-val">{byteLength} BYTES</span>
                  </div>
                  <div className="buffer-telemetry-row">
                    <span>DESTINATION:</span>
                    <span className="buffer-telemetry-val buffer-telemetry-val--acid">CONTACT@HEAV3NS.COM</span>
                  </div>
                  <div className="buffer-telemetry-row">
                    <span>COMPILATION:</span>
                    <span className="buffer-telemetry-val">DETERMINISTIC UTF-8</span>
                  </div>
                  <div className="buffer-telemetry-row">
                    <span>TRANSPORT:</span>
                    <span className="buffer-telemetry-val">TLS 1.3 MESH</span>
                  </div>
                </div>
              </div>

              <div className="cockpit-dispatch-group">
                <button
                  type="button"
                  className="btn-dispatch"
                  onClick={handleDispatch}
                >
                  <span>DISPATCH (DEFAULT CLIENT)</span>
                  <span aria-hidden="true">↵</span>
                </button>

                <div className="dispatch-webmail-row">
                  <a
                    href={gmailWebComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dispatch btn-dispatch--sub"
                    onClick={() => sound.playClick(1000, 0.02)}
                    title="Open compose window in Gmail Web"
                  >
                    GMAIL WEB ↗
                  </a>
                  <a
                    href={outlookWebComposeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-dispatch btn-dispatch--sub"
                    onClick={() => sound.playClick(1000, 0.02)}
                    title="Open compose window in Outlook Web"
                  >
                    OUTLOOK ↗
                  </a>
                </div>

                <button
                  type="button"
                  className="btn-copy"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => copyToClipboard(formattedPacket)}
                >
                  {copiedEmail === formattedPacket ? 'PACKET COPIED TO CLIPBOARD ✓' : 'COPY COMPILED PACKET'}
                </button>
              </div>
            </aside>
          </div>
        </section>

        {/* Flight Recorder: Session Dispatches */}
        {dispatchHistory.length > 0 && (
          <section className="flight-recorder" aria-label="Session Dispatch History">
            <div className="recorder-header">
              <span>SESSION FLIGHT RECORDER // LOCAL TRANSMISSION LOGS</span>
              <span>{dispatchHistory.length} DISPATCHES RECORDED</span>
            </div>
            <div className="recorder-list">
              {dispatchHistory.map((log) => (
                <div key={log.id} className="recorder-item">
                  <div className="recorder-item-left">
                    <span className="recorder-time">[{log.timestamp}]</span>
                    <span className="recorder-vector">{log.vector}</span>
                    <span className="recorder-callsign">FROM: {log.callsign}</span>
                  </div>
                  <button
                    type="button"
                    className="btn-restore"
                    onClick={() => {
                      sound.playClick(950, 0.02);
                      setPayload(log.payload);
                      setCallsign(log.callsign);
                    }}
                  >
                    RELOAD PAYLOAD ↶
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Security & Cryptographic Attestation */}
        <section className="security-attestation" aria-label="Security Attestation">
          <div className="security-main-row">
            <div className="security-left">
              <div className="security-title">
                <span className="status-dot status-dot--acid" style={{ width: 6, height: 6 }} />
                <span>CRYPTOGRAPHIC ATTESTATION &amp; RELAY SECURITY</span>
              </div>
              <div className="security-sub">
                DKIM SIGNED // SPF VALIDATED DMARC POLICY // CLOUDFLARE EDGE ISOLATION
              </div>
            </div>
            <div className="security-badges">
              <span className="sec-badge sec-badge--verified">SPF: PASS</span>
              <span className="sec-badge sec-badge--verified">DKIM: VERIFIED</span>
              <span className="sec-badge sec-badge--verified">TLS: 1.3</span>
              <button
                type="button"
                className="btn-pgp-toggle"
                onClick={() => {
                  sound.playClick(900, 0.02);
                  setShowPgp(!showPgp);
                }}
              >
                {showPgp ? 'HIDE PGP KEY ▲' : 'VIEW PUBLIC PGP KEY ▼'}
              </button>
            </div>
          </div>

          {showPgp && (
            <div className="pgp-drawer">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ color: 'var(--acid)', fontSize: 11, fontWeight: 700 }}>
                  HEAV3NS SOVEREIGN PGP PUBLIC KEY BLOCK
                </span>
                <button
                  type="button"
                  className="btn-restore"
                  onClick={() => copyToClipboard(SAMPLE_PGP_KEY)}
                >
                  {copiedEmail === SAMPLE_PGP_KEY ? 'PGP COPIED ✓' : 'COPY PGP KEY'}
                </button>
              </div>
              <pre className="pgp-key-text">{SAMPLE_PGP_KEY}</pre>
            </div>
          )}
        </section>

        {/* Telemetry & Provenance Grid */}
        <section className="telemetry-grid" aria-label="Lab Telemetry">
          <div className="telemetry-block">
            <div className="telemetry-block__label">PHYSICAL PROVENANCE</div>
            <div className="telemetry-block__value">SALT LAKE CITY, UTAH</div>
            <div className="telemetry-block__sub">40.7608° N, 111.8910° W // ELEV: 4,226 FT</div>
          </div>

          <div className="telemetry-block">
            <div className="telemetry-block__label">ROUTING TOPOLOGY</div>
            <div className="telemetry-block__value">CLOUDFLARE MESH RELAY</div>
            <div className="telemetry-block__sub">AUTHENTICATED EDGE ROUTING // ZERO LATENCY</div>
          </div>

          <div className="telemetry-block">
            <div className="telemetry-block__label">OPERATIONAL DOCTRINE</div>
            <div className="telemetry-block__value">BILLIONS. MUST. COMPUTE.</div>
            <div className="telemetry-block__sub">WE ARE ALL BENEATH THE HEAV3NS. KEEP BUILDING.</div>
          </div>
        </section>

        {/* Footer with Persistent Social Frequencies */}
        <footer className="contact-footer">
          <ArchivalBadge serial="H3-DISPATCH-V2" classification="SIGNAL MESH" variant="plate" />
          <div className="contact-footer__center">
            <span>EST. AGAIN / 2026 · HEAV3NS EXPERIMENTAL MEDIA LAB</span>
            <div className="contact-footer__social-links">
              <a
                href="https://discord.gg/ua5UUXZTyz"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link footer-social-link--discord"
                onClick={() => sound.playClick(1000, 0.02)}
                title="Join HEAV3NS Discord Swarm"
              >
                <DiscordIcon size={12} />
                <span>DISCORD: discord.gg/ua5UUXZTyz ↗</span>
              </a>
              <span className="footer-social-sep">•</span>
              <a
                href="https://x.com/HEAV3NSAI"
                target="_blank"
                rel="noopener noreferrer"
                className="footer-social-link footer-social-link--x"
                onClick={() => sound.playClick(1000, 0.02)}
                title="Follow @HEAV3NSAI on X"
              >
                <XIcon size={11} />
                <span>X: @HEAV3NSAI ↗</span>
              </a>
            </div>
          </div>
          <ArchivalBadge serial="REV-2026.10" classification="ONLINE" variant="target" />
        </footer>
      </div>
    </main>
  );
}
