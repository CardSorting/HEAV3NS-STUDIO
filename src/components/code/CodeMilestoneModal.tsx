'use client';

import { useEffect, useState } from 'react';
import { useLatestRelease } from './useLatestRelease';

interface CodeMilestoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  totalInstalls: number;
  genesisRemaining: number;
}

export function CodeMilestoneModal({
  isOpen,
  onClose,
  totalInstalls,
  genesisRemaining,
}: CodeMilestoneModalProps) {
  const release = useLatestRelease();
  const [copiedInvite, setCopiedInvite] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentTotal = totalInstalls || 1420;
  const remaining = genesisRemaining || Math.max(0, 2500 - currentTotal);
  const seatNumber = currentTotal + 1;
  const percent = Math.min(100, Math.round((currentTotal / 2500) * 100));

  const handleShareInvite = () => {
    const text = `Join the sovereign runtime: I just claimed Cockpit #${seatNumber.toLocaleString()} for HEAV3NS-CODE. Only ${remaining.toLocaleString()} Genesis seats remaining before Tier 2 closes: https://heav3ns.com/code`;
    navigator.clipboard.writeText(text);
    setCopiedInvite(true);
    setTimeout(() => setCopiedInvite(false), 2500);
  };

  return (
    <div
      className="store-modal-overlay"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="milestone-modal-title"
    >
      <div
        className="store-modal-card milestone-modal-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="store-modal-header">
          <div className="store-modal-header__brand">
            <span className="store-modal-logo">⚡</span>
            <div>
              <h3 id="milestone-modal-title" className="store-modal-title">
                Community Milestones & Sovereign Roadmap
              </h3>
              <p className="store-modal-sub">
                Decentralized Participant Unlocks • Genesis Wave Trajectory • Collective Momentum
              </p>
            </div>
          </div>
          <button
            type="button"
            className="store-modal-close"
            onClick={onClose}
            aria-label="Close roadmap modal [Esc]"
          >
            ✕
          </button>
        </div>

        {/* Live Milestone Progress Summary */}
        <div className="milestone-summary-box">
          <div className="milestone-summary-stat">
            <span className="milestone-summary-label">CURRENT PARTICIPANTS</span>
            <strong className="milestone-summary-val text-acid">{currentTotal.toLocaleString()} NODES</strong>
          </div>
          <div className="milestone-summary-divider" />
          <div className="milestone-summary-stat">
            <span className="milestone-summary-label">TIER 2 TARGET</span>
            <strong className="milestone-summary-val">2,500 COCKPITS ({percent}%)</strong>
          </div>
          <div className="milestone-summary-divider" />
          <div className="milestone-summary-stat">
            <span className="milestone-summary-label">WAVE 2 REMAINING</span>
            <strong className="milestone-summary-val" style={{ color: 'var(--cyan, #00f0ff)' }}>
              {remaining.toLocaleString()} SPOTS
            </strong>
          </div>
          <div className="milestone-summary-divider" />
          <div className="milestone-summary-stat">
            <span className="milestone-summary-label">NEXT COCKPIT SEAT</span>
            <strong className="milestone-summary-val" style={{ color: 'var(--acid)' }}>
              #{seatNumber.toLocaleString()}
            </strong>
          </div>
        </div>

        {/* Milestone Tier Cards */}
        <div className="milestone-tiers-list">
          {/* Tier 1 */}
          <div className="milestone-tier-card is-unlocked">
            <div className="milestone-tier-header">
              <div className="milestone-tier-badge">
                <span>✓ TIER 1 UNLOCKED</span>
              </div>
              <span className="milestone-tier-target">1,000 NODES REACHED</span>
            </div>
            <h4 className="milestone-tier-title">Genesis Flight & Sovereign Runtime</h4>
            <ul className="milestone-tier-features">
              <li>✓ Native AppKit macOS Architecture (Apple Silicon M1–M4)</li>
              <li>✓ Hardened inside-out code signing and notarization and verified update workflow</li>
              <li>✓ Over-The-Air engine hot-updates via Sparkle EdDSA cryptographic feed</li>
              <li>✓ Zero-telemetry anonymous heartbeat monitoring via Cloudflare Anycast</li>
            </ul>
          </div>

          {/* Tier 2 */}
          <div className="milestone-tier-card is-active">
            <div className="milestone-tier-header">
              <div className="milestone-tier-badge milestone-tier-badge--active">
                <span className="status-dot status-dot--acid" />
                <span>● TIER 2 IN PROGRESS ({percent}%)</span>
              </div>
              <span className="milestone-tier-target">2,500 TARGET // {remaining} REMAINING</span>
            </div>
            <h4 className="milestone-tier-title">Sovereign Mesh & Native Ecosystem Tap</h4>
            <ul className="milestone-tier-features">
              <li>⚡ <strong>Official Homebrew Tap Formula:</strong> <code>brew install heav3ns/tap/code</code></li>
              <li>⚡ <strong>Decentralized Multi-Pod Fleet Sync:</strong> Local peer-to-peer workspace coordination</li>
              <li>⚡ <strong>Zed & VS Code Integration Bridges:</strong> Direct socket attach to running cockpits</li>
              <li>⚡ <strong>Custom Specialist Persona Packs:</strong> SRE, Kernel Auditor, and Forensic Researcher</li>
            </ul>
          </div>

          {/* Tier 3 */}
          <div className="milestone-tier-card is-locked">
            <div className="milestone-tier-header">
              <div className="milestone-tier-badge milestone-tier-badge--locked">
                <span>🔒 TIER 3 LOCKED</span>
              </div>
              <span className="milestone-tier-target">5,000 NODES TARGET</span>
            </div>
            <h4 className="milestone-tier-title">Autonomous Swarm & Speculative Airgap Mesh</h4>
            <ul className="milestone-tier-features">
              <li>🔒 Zero-Configuration Local Airgap Mesh networking</li>
              <li>🔒 Multi-Model Speculative Execution (Parallel local Ollama 7B + remote Claude 3.5 Sonnet)</li>
              <li>🔒 Immutable Genesis Backer Cryptographic Ledger in app binary</li>
            </ul>
          </div>
        </div>

        {/* Curatory Participant Assurance & Invite Accelerate Button */}
        <div className="milestone-assurance">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '10px' }}>
            <div>
              <strong>💎 THE EARLY OPERATOR PRIVILEGE</strong>
              <p>
                Every participant running HEAV3NS-CODE in Tier 1 and Tier 2 holds a permanent Genesis node certificate stored locally in <code>~/Library/Application Support/HEAV3NS-CODE/client-id</code>. Genesis operators receive priority OTA hot-patch propagation, early model adapters, and lifetime sovereign privileges.
              </p>
            </div>
            <button
              type="button"
              className="code-copy-btn"
              onClick={handleShareInvite}
              style={{ marginTop: '6px', whiteSpace: 'nowrap' }}
            >
              {copiedInvite ? '✓ INVITE COPIED' : '📋 ACCELERATE TIER 2 (SHARE)'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="store-modal-footer">
          <div className="store-modal-reqs">
            <span className="req-item"><strong>Distribution:</strong> Cloudflare Edge Anycast</span>
            <span className="req-item"><strong>Release:</strong> {release.versionTag} Sovereign Release</span>
          </div>
          <button type="button" className="store-modal-done-btn" onClick={onClose}>
            Done [Esc]
          </button>
        </div>
      </div>
    </div>
  );
}
