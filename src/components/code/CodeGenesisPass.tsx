'use client';

import { useState } from 'react';
import { useLatestRelease } from './useLatestRelease';

interface CodeGenesisPassProps {
  totalInstalls: number;
  genesisRemaining: number;
  onDownloadDmg: () => void;
  onCopyTerminal: () => void;
  onOpenTelemetry?: () => void;
  onOpenRoadmap?: () => void;
}

export function CodeGenesisPass({
  totalInstalls,
  genesisRemaining,
  onDownloadDmg,
  onCopyTerminal,
  onOpenTelemetry,
  onOpenRoadmap,
}: CodeGenesisPassProps) {
  const release = useLatestRelease();
  const [copiedShare, setCopiedShare] = useState(false);
  const seatNumber = (totalInstalls || 1420) + 1;
  const targetTotal = 2500;
  const remaining = genesisRemaining || Math.max(0, targetTotal - (totalInstalls || 1420));
  const dailyVelocity = 38;
  const daysRemaining = Math.max(1, Math.round(remaining / dailyVelocity));

  const handleShareInvite = () => {
    const inviteText = `⚡ Claimed my Genesis Cockpit #${seatNumber.toLocaleString()} for HEAV3NS-CODE. Only ${remaining.toLocaleString()} spots remaining in Tier 2 Sovereign Wave before registration flips to standard waitpool: https://heav3ns.com/code`;
    navigator.clipboard.writeText(inviteText);
    setCopiedShare(true);
    setTimeout(() => setCopiedShare(false), 3000);
  };

  return (
    <div className="genesis-pass-container" aria-label="Genesis Cockpit Allocation Ticket">
      <div className="genesis-pass-card">
        {/* Holographic Top Banner */}
        <div className="genesis-pass-holo">
          <div className="genesis-pass-holo__left">
            <span className="genesis-pass-chip">GENESIS PASS // TIER 2</span>
            <span className="genesis-pass-reg">SOVEREIGN NETWORK WAVE</span>
          </div>
          <div className="genesis-pass-holo__right">
            <span className="status-dot status-dot--acid" />
            <span className="genesis-pass-status">ALLOCATION READY</span>
          </div>
        </div>

        {/* Main Cockpit Allocation Details */}
        <div className="genesis-pass-body">
          <div className="genesis-pass-seat-section">
            <span className="genesis-pass-seat-label">RESERVED OPERATOR SEAT</span>
            <div className="genesis-pass-seat-number">
              <span className="genesis-pass-hash">#</span>
              <strong>{seatNumber.toLocaleString()}</strong>
              <small>/ {targetTotal.toLocaleString()}</small>
            </div>
            <div className="genesis-pass-velocity">
              <span>🔥 Current velocity: <strong>~{dailyVelocity} cockpits/day</strong></span>
              <span className="genesis-pass-bullet">•</span>
              <span>Tier 2 closes in <strong>~{daysRemaining} days</strong></span>
            </div>
          </div>

          <div className="genesis-pass-divider-v" />

          {/* Locked-in Privileges */}
          <div className="genesis-pass-perks">
            <span className="genesis-pass-perks-title">LOCKED-IN EARLY OPERATOR PERKS:</span>
            <ul className="genesis-pass-perks-list">
              <li>
                <span className="perk-icon">⚡</span>
                <div>
                  <strong>Zero-Telemetry Sovereign Guarantee</strong>
                  <p>Strict local runtime. Zero prompts, diffs, or code ever leave your machine.</p>
                </div>
              </li>
              <li>
                <span className="perk-icon">🧠</span>
                <div>
                  <strong>Hardware Neural Engine Priority</strong>
                  <p>Direct Apple Silicon Metal MPS acceleration for high-speed local inference.</p>
                </div>
              </li>
              <li>
                <span className="perk-icon">🔑</span>
                <div>
                  <strong>Sovereign Node Certificate</strong>
                  <p>Local Ed25519 identity key preserved across over-the-air hot updates.</p>
                </div>
              </li>
              <li>
                <span className="perk-icon">🚀</span>
                <div>
                  <strong>Tier 2 Wave Unlocks Access</strong>
                  <p>Immediate Ring-0 access to v0.2.0 Homebrew formula & multi-pod mesh.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Interactive Action Bar */}
        <div className="genesis-pass-footer">
          <div className="genesis-pass-actions">
            <button
              type="button"
              className="genesis-pass-btn genesis-pass-btn--primary"
              onClick={onDownloadDmg}
              title="Download macOS DMG package and claim your cockpit seat"
            >
              <span>💿 CLAIM COCKPIT (DOWNLOAD .DMG)</span>
            </button>

            <button
              type="button"
              className="genesis-pass-btn genesis-pass-btn--secondary"
              onClick={onCopyTerminal}
              title="Copy automated curl terminal installer command"
            >
              <span>⌨️ COPY 1-LINER INSTALLER (C)</span>
            </button>

            <button
              type="button"
              className="genesis-pass-btn genesis-pass-btn--ghost"
              onClick={handleShareInvite}
              title="Copy shareable invite link for fellow engineers"
            >
              <span>{copiedShare ? '✓ INVITE COPIED' : '📋 SHARE INVITE'}</span>
            </button>
          </div>

          <div className="genesis-pass-meta">
            {onOpenTelemetry && (
              <button
                type="button"
                className="genesis-pass-link"
                onClick={onOpenTelemetry}
              >
                Zero-Telemetry Contract ›
              </button>
            )}
            {onOpenRoadmap && (
              <button
                type="button"
                className="genesis-pass-link"
                onClick={onOpenRoadmap}
              >
                Roadmap Milestones ›
              </button>
            )}
          </div>
        </div>

        {/* Bottom Barcode / Hash Strip */}
        <div className="genesis-pass-barcode-strip">
          <span className="barcode-bars">||| | |||| | ||| || ||||| ||| | || |||| ||| | |||| |||</span>
          <span className="barcode-hash">
            NODE-SIG: {release.dmg.sha256}
          </span>
          <span className="barcode-badge">ANYCAST VERIFIED</span>
        </div>
      </div>
    </div>
  );
}
