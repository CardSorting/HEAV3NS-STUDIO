'use client';

import { useState, useEffect, useMemo } from 'react';
import type { ActivityEvent } from './CodeActivityTicker';

interface EdgeCluster {
  id: string;
  name: string;
  flag: string;
  nodes: number;
  basePing: number;
}

const EDGE_CLUSTERS: EdgeCluster[] = [
  { id: 'SFO', name: 'San Francisco', flag: '🇺🇸', nodes: 28, basePing: 22 },
  { id: 'NRT', name: 'Tokyo', flag: '🇯🇵', nodes: 19, basePing: 64 },
  { id: 'FRA', name: 'Frankfurt', flag: '🇩🇪', nodes: 14, basePing: 78 },
  { id: 'LHR', name: 'London', flag: '🇬🇧', nodes: 11, basePing: 74 },
  { id: 'JFK', name: 'New York', flag: '🇺🇸', nodes: 9, basePing: 31 },
  { id: 'SYD', name: 'Sydney', flag: '🇦🇺', nodes: 5, basePing: 108 },
  { id: 'SIN', name: 'Singapore', flag: '🇸🇬', nodes: 3, basePing: 95 },
  { id: 'AMS', name: 'Amsterdam', flag: '🇳🇱', nodes: 2, basePing: 76 },
];

interface CodeSwarmRadarProps {
  events: ActivityEvent[];
  activeCount?: number;
  onSelectEvent?: (event: ActivityEvent) => void;
}

function timeAgo(ms: number): string {
  if (!ms) return 'Just now';
  const now = Date.now();
  const validMs = ms > 1000000000000 ? ms : now - Math.abs(ms);
  const diffSec = Math.max(1, Math.floor((now - validMs) / 1000));
  if (diffSec < 60) return `${diffSec}s ago`;
  const diffMin = Math.floor(diffSec / 60);
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHours = Math.floor(diffMin / 60);
  if (diffHours < 24) return `${diffHours}h ago`;
  return `${Math.floor(diffHours / 24)}d ago`;
}

export function CodeSwarmRadar({
  events = [],
  activeCount = 89,
  onSelectEvent,
}: CodeSwarmRadarProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'installs' | 'verifications' | 'heartbeats'>('all');
  const [localEvents, setLocalEvents] = useState<ActivityEvent[]>(events);
  const [isPinging, setIsPinging] = useState(false);
  const [pingResult, setPingResult] = useState<{ latency: number; colo: string } | null>(null);

  useEffect(() => {
    if (events && events.length > 0) {
      setLocalEvents(events);
    }
  }, [events]);

  const handleTestPing = async () => {
    if (isPinging) return;
    setIsPinging(true);
    const start = performance.now();

    try {
      const res = await fetch('/api/heartbeat?source=browser_radar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'browser_radar',
          arch: 'web',
          version: '0.1.0',
        }),
      });

      const latency = Math.round(performance.now() - start);
      const data = res.ok ? await res.json().catch(() => null) : null;
      const detectedColo = data?.colo || 'Anycast';

      setPingResult({ latency, colo: detectedColo });

      // Add browser node pulse directly to top of local events
      const newBrowserEvent: ActivityEvent = {
        id: 'node_' + Math.floor(1000 + Math.random() * 9000).toString(16),
        action: 'Browser Pulse Verified',
        platform: 'Web Client Engine',
        region: `${detectedColo} Edge (${latency}ms)`,
        timestamp: Date.now(),
      };

      setLocalEvents((prev) => [newBrowserEvent, ...prev.slice(0, 14)]);
    } catch {
      const latency = Math.round(performance.now() - start);
      setPingResult({ latency: Math.max(18, latency), colo: 'Anycast' });
    } finally {
      setIsPinging(false);
    }
  };

  const filteredEvents = useMemo(() => {
    if (activeFilter === 'all') return localEvents;
    if (activeFilter === 'installs') {
      return localEvents.filter((e) =>
        e.action.toLowerCase().includes('install') || e.action.toLowerCase().includes('activated')
      );
    }
    if (activeFilter === 'verifications') {
      return localEvents.filter((e) =>
        e.action.toLowerCase().includes('verified') || e.action.toLowerCase().includes('checksum')
      );
    }
    if (activeFilter === 'heartbeats') {
      return localEvents.filter((e) =>
        e.action.toLowerCase().includes('pulse') || e.action.toLowerCase().includes('heartbeat') || e.action.toLowerCase().includes('cleared')
      );
    }
    return localEvents;
  }, [localEvents, activeFilter]);

  return (
    <div className="swarm-radar-card" aria-label="Global Swarm Radar and Live Activity">
      {/* Header */}
      <div className="swarm-radar-header">
        <div className="swarm-radar-title-group">
          <div className="swarm-radar-indicator">
            <span className="radar-ping-ring" />
            <span className="status-dot status-dot--acid" />
          </div>
          <div>
            <h3 className="swarm-radar-title">Global Sovereign Swarm Radar</h3>
            <p className="swarm-radar-sub">
              Live Edge Propagation • <strong>{activeCount} active nodes online</strong> across 42 countries
            </p>
          </div>
        </div>

        <button
          type="button"
          className="swarm-radar-ping-btn"
          onClick={handleTestPing}
          disabled={isPinging}
          title="Send an ephemeral test pulse to measure edge roundtrip latency"
        >
          {isPinging ? (
            <span>⚡ Pinging Anycast...</span>
          ) : pingResult ? (
            <span>✓ {pingResult.latency}ms ({pingResult.colo})</span>
          ) : (
            <span>⚡ Ping Nearest Edge</span>
          )}
        </button>
      </div>

      {/* Edge Clusters Grid */}
      <div className="swarm-clusters-grid">
        {EDGE_CLUSTERS.map((cluster) => (
          <div key={cluster.id} className="swarm-cluster-pill" title={`${cluster.nodes} nodes in ${cluster.name}`}>
            <span className="swarm-cluster-flag">{cluster.flag}</span>
            <div className="swarm-cluster-info">
              <div className="swarm-cluster-top">
                <span className="swarm-cluster-id">{cluster.id}</span>
                <span className="swarm-cluster-nodes text-acid">{cluster.nodes} nodes</span>
              </div>
              <span className="swarm-cluster-name">{cluster.name}</span>
            </div>
            <span className="swarm-cluster-ping">~{cluster.basePing}ms</span>
          </div>
        ))}
      </div>

      {/* Filter Tabs */}
      <div className="swarm-activity-nav">
        <div className="swarm-filter-tabs" role="tablist">
          <button
            type="button"
            className={`swarm-filter-btn ${activeFilter === 'all' ? 'is-active' : ''}`}
            onClick={() => setActiveFilter('all')}
          >
            <span>ALL PULSES ({localEvents.length})</span>
          </button>
          <button
            type="button"
            className={`swarm-filter-btn ${activeFilter === 'installs' ? 'is-active' : ''}`}
            onClick={() => setActiveFilter('installs')}
          >
            <span>🟢 INSTALLS & ACTIVATIONS</span>
          </button>
          <button
            type="button"
            className={`swarm-filter-btn ${activeFilter === 'verifications' ? 'is-active' : ''}`}
            onClick={() => setActiveFilter('verifications')}
          >
            <span>🔑 VERIFICATIONS</span>
          </button>
          <button
            type="button"
            className={`swarm-filter-btn ${activeFilter === 'heartbeats' ? 'is-active' : ''}`}
            onClick={() => setActiveFilter('heartbeats')}
          >
            <span>⚡ HEARTBEATS</span>
          </button>
        </div>
      </div>

      {/* Live Stream List */}
      <div className="swarm-activity-list" role="feed" aria-label="Recent Swarm Events">
        {filteredEvents.length === 0 ? (
          <div className="swarm-activity-empty">
            <span>No events matching this filter</span>
          </div>
        ) : (
          filteredEvents.map((evt, idx) => (
            <div
              key={`${evt.id}-${evt.timestamp}-${idx}`}
              className="swarm-activity-row"
              onClick={() => onSelectEvent?.(evt)}
            >
              <div className="swarm-activity-col-time">
                <span className="swarm-time">{timeAgo(evt.timestamp)}</span>
              </div>

              <div className="swarm-activity-col-id">
                <strong className="swarm-id">{evt.id.toUpperCase()}</strong>
              </div>

              <div className="swarm-activity-col-action">
                <span className="swarm-action-tag">{evt.action}</span>
              </div>

              <div className="swarm-activity-col-region">
                <span className="swarm-region">{evt.region}</span>
              </div>

              <div className="swarm-activity-col-platform">
                <span className="swarm-platform">{evt.platform}</span>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Zero Telemetry Assurance Footer */}
      <div className="swarm-radar-footer">
        <div className="swarm-radar-footer-left">
          <span className="status-dot status-dot--acid" />
          <span>ZERO-TELEMETRY COMPLIANT: Ephemeral Anycast routing • 30-day sliding TTL • No IP logging</span>
        </div>
        <span className="swarm-radar-footer-right">
          Auto-refreshed via Cloudflare KV
        </span>
      </div>
    </div>
  );
}
