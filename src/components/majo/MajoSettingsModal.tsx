'use client';

/**
 * [LAYER: UI] MAJO v2.0 Cloudflare Connection Settings Modal.
 * Configures Cloudflare Workers AI credentials.
 * Model is strictly locked to @cf/zai-org/glm-4.7-flash.
 */

import React, { useState } from 'react';
import { CloudflareConfig } from '../../domain/majo/types';
import { CLOUDFLARE_MODEL_ID, CLOUDFLARE_MODEL_INFO } from '../../core/ai/cloudflare';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  config: CloudflareConfig;
  onSaveConfig: (newConfig: CloudflareConfig) => void;
}

export function MajoSettingsModal({ isOpen, onClose, config, onSaveConfig }: Props) {
  const [accountId, setAccountId] = useState(config.accountId);
  const [apiToken, setApiToken] = useState(config.apiToken);
  const [temperature, setTemperature] = useState(config.temperature ?? 0.7);
  const [maxTokens, setMaxTokens] = useState(config.maxTokens ?? 2048);
  const [useEdgeProxy, setUseEdgeProxy] = useState(config.useEdgeProxy !== false);
  const [showToken, setShowToken] = useState(false);
  const [testStatus, setTestStatus] = useState<'idle' | 'testing' | 'success' | 'error'>('idle');
  const [testMessage, setTestMessage] = useState('');

  if (!isOpen) return null;

  const handleSave = () => {
    onSaveConfig({
      accountId: accountId.trim(),
      apiToken: apiToken.trim(),
      modelId: CLOUDFLARE_MODEL_ID,
      temperature,
      maxTokens,
      useEdgeProxy,
    });
    onClose();
  };

  const handleTestConnection = async () => {
    if (!accountId.trim() || !apiToken.trim()) {
      setTestStatus('error');
      setTestMessage('Please provide both Account ID and API Token.');
      return;
    }

    setTestStatus('testing');
    setTestMessage('Pinging Cloudflare Workers AI with GLM-4.7-Flash...');

    try {
      let targetUrl = `https://api.cloudflare.com/client/v4/accounts/${accountId.trim()}/ai/v1/chat/completions`;
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiToken.trim()}`,
      };

      if (useEdgeProxy && typeof window !== 'undefined') {
        targetUrl = '/api/cf-ai/chat';
        headers['X-CF-Account-ID'] = accountId.trim();
        headers['X-CF-API-Token'] = apiToken.trim();
      }

      const res = await fetch(targetUrl, {
        method: 'POST',
        headers,
        body: JSON.stringify({
          model: CLOUDFLARE_MODEL_ID,
          messages: [{ role: 'user', content: 'ping' }],
          max_tokens: 16,
          stream: false,
        }),
      });

      if (res.ok) {
        setTestStatus('success');
        setTestMessage('Handshake verified! GLM-4.7-Flash is active on Cloudflare Edge.');
      } else {
        const text = await res.text();
        let errMsg = `HTTP ${res.status}`;
        try {
          const j = JSON.parse(text);
          errMsg = j.errors?.[0]?.message || j.error?.message || text;
        } catch {}
        setTestStatus('error');
        setTestMessage(`Connection failed (${res.status}): ${errMsg}`);
      }
    } catch (e: unknown) {
      const err = e instanceof Error ? e.message : String(e);
      setTestStatus('error');
      setTestMessage(`Handshake network error: ${err}`);
    }
  };

  return (
    <div className="majo-modal-overlay" onClick={onClose} role="dialog" aria-modal="true">
      <div className="majo-modal-card" onClick={e => e.stopPropagation()}>
        <div className="majo-modal-header">
          <div>
            <div className="majo-modal-subtitle">CLOUDFLARE WORKERS AI PROVIDER</div>
            <h2 className="majo-modal-title">Provider & Edge Credentials</h2>
          </div>
          <button className="majo-modal-close" onClick={onClose} aria-label="Close modal">
            ✕
          </button>
        </div>

        <div className="majo-settings-body">
          {/* Locked Model Info Card */}
          <div className="majo-settings-section">
            <label className="majo-settings-label">DEDICATED MODEL (LOCKED)</label>
            <div className="majo-locked-model-card">
              <div className="majo-locked-model-card__header">
                <span className="majo-model-pill majo-model-pill--acid">
                  {CLOUDFLARE_MODEL_INFO.name}
                </span>
                <span className="majo-model-context-tag">
                  {CLOUDFLARE_MODEL_INFO.contextWindow.toLocaleString()} CONTEXT
                </span>
              </div>
              <div className="majo-locked-model-id">{CLOUDFLARE_MODEL_INFO.id}</div>
              <p className="majo-locked-model-desc">{CLOUDFLARE_MODEL_INFO.description}</p>
            </div>
          </div>

          {/* Account ID Input */}
          <div className="majo-settings-section">
            <label className="majo-settings-label" htmlFor="cf-account-id">
              CLOUDFLARE ACCOUNT ID
            </label>
            <input
              id="cf-account-id"
              type="text"
              className="majo-input-field"
              placeholder="e.g. 1a2b3c4d5e6f7g8h9i0j..."
              value={accountId}
              onChange={e => setAccountId(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
            <span className="majo-input-hint">
              Find this on your{' '}
              <a
                href="https://dash.cloudflare.com"
                target="_blank"
                rel="noreferrer"
                className="majo-link-accent"
              >
                Cloudflare Dashboard
              </a>{' '}
              overview sidebar.
            </span>
          </div>

          {/* API Token Input */}
          <div className="majo-settings-section">
            <div className="majo-settings-label-row">
              <label className="majo-settings-label" htmlFor="cf-api-token">
                CLOUDFLARE API TOKEN
              </label>
              <button
                type="button"
                className="majo-btn-text"
                onClick={() => setShowToken(!showToken)}
              >
                {showToken ? 'Hide Token' : 'Reveal Token'}
              </button>
            </div>
            <input
              id="cf-api-token"
              type={showToken ? 'text' : 'password'}
              className="majo-input-field"
              placeholder="Cloudflare API Token with Workers AI (Read/Edit) permissions"
              value={apiToken}
              onChange={e => setApiToken(e.target.value)}
              autoComplete="off"
              spellCheck={false}
            />
            <span className="majo-input-hint">
              Needs <code>Workers AI: Read</code> permissions. Kept strictly local in your browser&apos;s localStorage.
            </span>
          </div>

          {/* Sliders: Temperature & Max Tokens */}
          <div className="majo-settings-grid">
            <div className="majo-settings-section">
              <div className="majo-settings-label-row">
                <label className="majo-settings-label" htmlFor="cf-temperature">
                  TEMPERATURE
                </label>
                <span className="majo-slider-val">{temperature.toFixed(2)}</span>
              </div>
              <input
                id="cf-temperature"
                type="range"
                min="0.0"
                max="1.2"
                step="0.05"
                className="majo-range-slider"
                value={temperature}
                onChange={e => setTemperature(parseFloat(e.target.value))}
              />
            </div>

            <div className="majo-settings-section">
              <div className="majo-settings-label-row">
                <label className="majo-settings-label" htmlFor="cf-max-tokens">
                  MAX TOKENS
                </label>
                <span className="majo-slider-val">{maxTokens}</span>
              </div>
              <input
                id="cf-max-tokens"
                type="range"
                min="512"
                max="8192"
                step="256"
                className="majo-range-slider"
                value={maxTokens}
                onChange={e => setMaxTokens(parseInt(e.target.value, 10))}
              />
            </div>
          </div>

          {/* Edge Proxy Switch */}
          <div className="majo-checkbox-row">
            <input
              type="checkbox"
              id="cf-proxy-toggle"
              checked={useEdgeProxy}
              onChange={e => setUseEdgeProxy(e.target.checked)}
            />
            <label htmlFor="cf-proxy-toggle" className="majo-checkbox-label">
              Route through HEAV3NS Cloudflare Edge Proxy (<code>/api/cf-ai/chat</code>)
            </label>
          </div>

          {/* Test Status Feedback */}
          {testMessage && (
            <div
              className={`majo-test-banner ${
                testStatus === 'success'
                  ? 'majo-test-banner--success'
                  : testStatus === 'error'
                  ? 'majo-test-banner--error'
                  : 'majo-test-banner--testing'
              }`}
            >
              {testMessage}
            </div>
          )}
        </div>

        <div className="majo-modal-footer">
          <button
            type="button"
            className="majo-btn-outline"
            onClick={handleTestConnection}
            disabled={testStatus === 'testing'}
          >
            {testStatus === 'testing' ? 'Testing Handshake...' : 'Test Connection'}
          </button>
          <div className="majo-footer-actions">
            <button type="button" className="majo-btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="button" className="majo-btn-primary" onClick={handleSave}>
              Save & Apply
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
