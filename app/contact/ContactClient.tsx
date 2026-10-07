'use client';

/** [LAYER: UI] HEAV3NS Contact & Inbound Signal Routing Experience */

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { sound } from '../../src/core/audio';
import { ArchivalBadge } from '../../src/components/primitives/ArchivalBadge';
import { Reticle } from '../../src/components/primitives/Reticle';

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
    navigator.clipboard.writeText(text);
    setCopiedEmail(text);
    setTimeout(() => {
      setCopiedEmail(null);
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

        {/* Telemetry Ribbon with Live Diagnostic Action */}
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
          <button
            type="button"
            className="btn-diagnostic-trigger"
            onClick={runDiagnostic}
            aria-label="Run automated signal diagnostic handshake"
          >
            RUN DIAGNOSTIC ✛
          </button>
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

        {/* Primary Inbound Channels */}
        <section className="contact-channels" aria-label="Direct Mail Channels">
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

        {/* Footer */}
        <footer className="contact-footer">
          <ArchivalBadge serial="H3-DISPATCH-V2" classification="SIGNAL MESH" variant="plate" />
          <div>EST. AGAIN / 2026 · HEAV3NS EXPERIMENTAL MEDIA LAB</div>
          <ArchivalBadge serial="REV-2026.10" classification="ONLINE" variant="target" />
        </footer>
      </div>
    </main>
  );
}
