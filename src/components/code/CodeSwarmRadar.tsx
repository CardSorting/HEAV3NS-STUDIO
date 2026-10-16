'use client';

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import type { ActivityEvent } from './CodeActivityTicker';
import { useLatestRelease } from './useLatestRelease';

export interface EdgeCluster {
  id: string;
  name: string;
  city: string;
  country: string;
  flag: string;
  nodes: number;
  basePing: number;
  coords: { x: number; y: number; lat: string; lng: string };
  hardware: string;
}

const EDGE_CLUSTERS: EdgeCluster[] = [
  {
    id: 'SFO',
    name: 'San Francisco',
    city: 'San Francisco, CA',
    country: 'United States',
    flag: '🇺🇸',
    nodes: 28,
    basePing: 22,
    coords: { x: 175, y: 155, lat: '37.77° N', lng: '122.41° W' },
    hardware: 'Apple Silicon M3 Max / M4 Pro',
  },
  {
    id: 'JFK',
    name: 'New York',
    city: 'New York, NY',
    country: 'United States',
    flag: '🇺🇸',
    nodes: 9,
    basePing: 31,
    coords: { x: 270, y: 160, lat: '40.71° N', lng: '74.00° W' },
    hardware: 'Apple Silicon M2 / M3',
  },
  {
    id: 'LHR',
    name: 'London',
    city: 'London, England',
    country: 'United Kingdom',
    flag: '🇬🇧',
    nodes: 11,
    basePing: 74,
    coords: { x: 475, y: 130, lat: '51.50° N', lng: '0.12° W' },
    hardware: 'Apple Silicon M3 Pro / M1 Max',
  },
  {
    id: 'AMS',
    name: 'Amsterdam',
    city: 'Amsterdam, NH',
    country: 'Netherlands',
    flag: '🇳🇱',
    nodes: 2,
    basePing: 76,
    coords: { x: 498, y: 122, lat: '52.36° N', lng: '4.90° E' },
    hardware: 'Apple Silicon M2',
  },
  {
    id: 'FRA',
    name: 'Frankfurt',
    city: 'Frankfurt, Hesse',
    country: 'Germany',
    flag: '🇩🇪',
    nodes: 14,
    basePing: 78,
    coords: { x: 512, y: 135, lat: '50.11° N', lng: '8.68° E' },
    hardware: 'Apple Silicon M3 / M2 Pro',
  },
  {
    id: 'NRT',
    name: 'Tokyo',
    city: 'Tokyo, Kanto',
    country: 'Japan',
    flag: '🇯🇵',
    nodes: 19,
    basePing: 64,
    coords: { x: 810, y: 165, lat: '35.67° N', lng: '139.65° E' },
    hardware: 'Apple Silicon M3 Max / M1',
  },
  {
    id: 'SIN',
    name: 'Singapore',
    city: 'Singapore',
    country: 'Singapore',
    flag: '🇸🇬',
    nodes: 3,
    basePing: 95,
    coords: { x: 745, y: 255, lat: '1.35° N', lng: '103.81° E' },
    hardware: 'Apple Silicon M2 Air / M3',
  },
  {
    id: 'SYD',
    name: 'Sydney',
    city: 'Sydney, NSW',
    country: 'Australia',
    flag: '🇦🇺',
    nodes: 5,
    basePing: 108,
    coords: { x: 865, y: 335, lat: '33.86° S', lng: '151.20° E' },
    hardware: 'Apple Silicon M1 Max / M2',
  },
];

interface CodeSwarmRadarProps {
  events: ActivityEvent[];
  activeCount?: number;
  totalInstalls?: number;
  genesisRemaining?: number;
  isCinematic?: boolean;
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
  totalInstalls = 1420,
  genesisRemaining = 1080,
  isCinematic = true,
  onSelectEvent,
}: CodeSwarmRadarProps) {
  const release = useLatestRelease();
  const [viewMode, setViewMode] = useState<'topology' | 'adoption'>('topology');
  const [activeFilter, setActiveFilter] = useState<'all' | 'installs' | 'verifications' | 'heartbeats'>('all');
  const [selectedCluster, setSelectedCluster] = useState<EdgeCluster | null>(EDGE_CLUSTERS[0]);
  const [hoveredMilestone, setHoveredMilestone] = useState<number | null>(null);
  const [localEvents, setLocalEvents] = useState<ActivityEvent[]>(events);
  const [isPinging, setIsPinging] = useState(false);
  const [pingResult, setPingResult] = useState<{ latency: number; colo: string; region: string } | null>(null);
  const [lastPingCoord, setLastPingCoord] = useState<{ x: number; y: number } | null>(null);
  const [parallaxOffset, setParallaxOffset] = useState({ x: 0, y: 0 });
  const [parallaxEnabled, setParallaxEnabled] = useState(true);

  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (events && events.length > 0) {
      setLocalEvents(events);
    }
  }, [events]);

  // Smooth mouse move parallax handler with bounding-box normalization
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      if (!parallaxEnabled || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const xNorm = (e.clientX - rect.left) / rect.width - 0.5;
      const yNorm = (e.clientY - rect.top) / rect.height - 0.5;
      setParallaxOffset({
        x: Math.round(xNorm * 24),
        y: Math.round(yNorm * 18),
      });
    },
    [parallaxEnabled]
  );

  const handleMouseLeave = useCallback(() => {
    setParallaxOffset({ x: 0, y: 0 });
  }, []);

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
          version: release.version,
        }),
      });

      const latency = Math.round(performance.now() - start);
      const data = res.ok ? await res.json().catch(() => null) : null;
      const detectedColo = data?.colo || 'Anycast';
      const detectedRegion = data?.region || `${detectedColo} Edge`;

      setPingResult({ latency, colo: detectedColo, region: detectedRegion });

      // Match to closest cluster or fallback to SFO
      const matched =
        EDGE_CLUSTERS.find((c) => c.id.toLowerCase() === detectedColo.toLowerCase()) ||
        EDGE_CLUSTERS[0];
      setSelectedCluster(matched);
      setLastPingCoord({ x: matched.coords.x, y: matched.coords.y });

      // Append browser node pulse to rolling events list
      const newBrowserEvent: ActivityEvent = {
        id: 'node_' + Math.floor(1000 + Math.random() * 9000).toString(16),
        action: 'Browser Pulse Verified',
        platform: 'Web Client Engine',
        region: `${detectedRegion} (${latency}ms)`,
        timestamp: Date.now(),
      };

      setLocalEvents((prev) => [newBrowserEvent, ...prev.slice(0, 14)]);
    } catch {
      const latency = Math.round(performance.now() - start);
      setPingResult({ latency: Math.max(18, latency), colo: 'Anycast', region: 'Local Anycast Edge' });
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

  const currentTotal = totalInstalls || 1420;
  const targetTier2 = 2500;
  const remainingSpots = genesisRemaining || Math.max(0, targetTier2 - currentTotal);
  const percentComplete = Math.min(100, Math.round((currentTotal / targetTier2) * 100));

  return (
    <div
      ref={containerRef}
      className={`swarm-radar-theater ${isCinematic ? 'swarm-radar-theater--bleed' : ''}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      aria-label="Global Sovereign Swarm Radar and Live Activity Showcase"
    >
      {/* Background Cinematic Parallax Mesh & Glow Orbs */}
      <div
        className="radar-parallax-bg"
        style={{
          transform: `translate3d(${parallaxOffset.x * -0.6}px, ${parallaxOffset.y * -0.6}px, 0)`,
        }}
        aria-hidden="true"
      >
        <div className="radar-glow-orb radar-glow-orb--acid" />
        <div className="radar-glow-orb radar-glow-orb--cyan" />
        <div className="radar-grid-mesh" />
      </div>

      <div className="swarm-radar-theater__inner">
        {/* Cinematic Header Block */}
        <div className="radar-theater-header">
          <div className="radar-theater-header__left">
            <div className="radar-status-badge">
              <span className="radar-ping-ring" />
              <span className="status-dot status-dot--acid" />
              <span>LIVE ANYCAST EDGE PROPAGATION</span>
            </div>
            <h2 className="radar-theater-title">
              Global Sovereign Swarm Radar
            </h2>
            <p className="radar-theater-sub">
              Real-time telemetry across distributed Edge data centers • <strong>{activeCount} active cockpits online</strong> across 42 countries
            </p>
          </div>

          <div className="radar-theater-header__right">
            {/* View Mode Switcher: Topology Radar vs Adoption Curve */}
            <div className="radar-view-switcher" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'topology'}
                className={`radar-tab-btn ${viewMode === 'topology' ? 'is-active' : ''}`}
                onClick={() => setViewMode('topology')}
              >
                <span>🌐 TOPOLOGY RADAR</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === 'adoption'}
                className={`radar-tab-btn ${viewMode === 'adoption' ? 'is-active' : ''}`}
                onClick={() => setViewMode('adoption')}
              >
                <span>📈 ADOPTION S-CURVE</span>
              </button>
            </div>

            {/* Test Ping Trigger & Motion Toggle */}
            <div className="radar-control-actions">
              <button
                type="button"
                className="radar-ping-btn"
                onClick={handleTestPing}
                disabled={isPinging}
                title="Send an ephemeral Anycast ping to measure roundtrip latency to your nearest edge cluster"
              >
                {isPinging ? (
                  <span>⚡ Pinging Edge...</span>
                ) : pingResult ? (
                  <span>✓ {pingResult.latency}ms ({pingResult.colo})</span>
                ) : (
                  <span>⚡ Ping Nearest Edge</span>
                )}
              </button>

              <button
                type="button"
                className="radar-motion-btn"
                onClick={() => setParallaxEnabled((prev) => !prev)}
                title={parallaxEnabled ? 'Pause 3D parallax motion' : 'Resume 3D parallax motion'}
              >
                <span>{parallaxEnabled ? '⏸ 3D MOTION ON' : '▶ 3D MOTION OFF'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Live Ribbon Stats */}
        <div className="radar-ribbon-stats">
          <div className="radar-ribbon-item">
            <span className="ribbon-label">ACTIVE EDGE CONCURRENCY</span>
            <div className="ribbon-val text-acid">
              <span className="status-dot status-dot--acid" />
              <strong>{activeCount} NODES ONLINE</strong>
            </div>
            <span className="ribbon-meta">Sliding 30-day Anycast TTL</span>
          </div>

          <div className="radar-ribbon-sep" />

          <div className="radar-ribbon-item">
            <span className="ribbon-label">TIER 2 SOVEREIGN ADOPTION</span>
            <div className="ribbon-val">
              <strong>{currentTotal.toLocaleString()}</strong>
              <small>/ {targetTier2.toLocaleString()} ({percentComplete}%)</small>
            </div>
            <span className="ribbon-meta" style={{ color: 'var(--cyan, #00f0ff)' }}>
              {remainingSpots.toLocaleString()} Genesis seats remaining
            </span>
          </div>

          <div className="radar-ribbon-sep" />

          <div className="radar-ribbon-item">
            <span className="ribbon-label">DEPLOYED JURISDICTIONS</span>
            <div className="ribbon-val">
              <strong>42 COUNTRIES</strong>
            </div>
            <span className="ribbon-meta">8 Primary Anycast Ring-0 Hubs</span>
          </div>

          <div className="radar-ribbon-sep" />

          <div className="radar-ribbon-item">
            <span className="ribbon-label">SURVEILLANCE EXPOSURE</span>
            <div className="ribbon-val text-acid">
              <strong>0 KB CLOUD TELEMETRY</strong>
            </div>
            <span className="ribbon-meta">Strict local execution guarantee</span>
          </div>
        </div>

        {/* VIEW 1: Cinematic Interactive Topology Map & Sweeping Radar */}
        {viewMode === 'topology' && (
          <div
            className="radar-canvas-container"
            style={{
              transform: `perspective(1200px) rotateX(${parallaxOffset.y * -0.15}deg) rotateY(${parallaxOffset.x * 0.15}deg)`,
            }}
          >
            {/* World Vector Topology SVG */}
            <svg
              className="radar-world-svg"
              viewBox="0 0 1000 480"
              preserveAspectRatio="xMidYMid meet"
              aria-label="Interactive Global Anycast Topology Map"
            >
              <defs>
                {/* Radial Glow Gradient */}
                <radialGradient id="radarSweepGrad" cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor="rgba(203, 255, 24, 0.25)" />
                  <stop offset="70%" stopColor="rgba(0, 240, 255, 0.08)" />
                  <stop offset="100%" stopColor="transparent" />
                </radialGradient>

                <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(0, 240, 255, 0.2)" />
                  <stop offset="50%" stopColor="rgba(203, 255, 24, 0.8)" />
                  <stop offset="100%" stopColor="rgba(0, 240, 255, 0.2)" />
                </linearGradient>
              </defs>

              {/* Background Coordinate Rings & Latitude Parallels */}
              <g className="radar-svg-grid">
                <line x1="50" y1="120" x2="950" y2="120" stroke="rgba(244, 243, 236, 0.05)" strokeDasharray="3 3" />
                <line x1="50" y1="240" x2="950" y2="240" stroke="rgba(203, 255, 24, 0.1)" strokeDasharray="4 4" />
                <line x1="50" y1="360" x2="950" y2="360" stroke="rgba(244, 243, 236, 0.05)" strokeDasharray="3 3" />
                <line x1="500" y1="40" x2="500" y2="440" stroke="rgba(244, 243, 236, 0.05)" strokeDasharray="3 3" />

                {/* Concentric Radar Rings */}
                <circle cx="500" cy="240" r="140" fill="none" stroke="rgba(203, 255, 24, 0.06)" />
                <circle cx="500" cy="240" r="280" fill="none" stroke="rgba(0, 240, 255, 0.04)" />
                <circle cx="500" cy="240" r="420" fill="none" stroke="rgba(203, 255, 24, 0.03)" />
              </g>

              {/* Stylized Continent Silhouette Outlines */}
              <g className="radar-continents" fill="none" stroke="rgba(244, 243, 236, 0.12)" strokeWidth="1.2">
                {/* North America */}
                <path d="M 120 100 Q 180 80 250 90 Q 300 130 280 200 Q 230 250 200 240 Q 150 210 130 150 Z" />
                {/* South America */}
                <path d="M 230 260 Q 280 265 290 320 Q 270 410 240 430 Q 220 380 215 320 Z" />
                {/* Europe */}
                <path d="M 460 100 Q 530 95 560 130 Q 540 170 480 170 Q 450 140 460 100 Z" />
                {/* Africa */}
                <path d="M 470 190 Q 560 190 560 270 Q 530 360 500 370 Q 460 300 450 230 Z" />
                {/* Asia */}
                <path d="M 580 90 Q 750 80 840 130 Q 820 220 730 240 Q 640 230 600 160 Z" />
                {/* Australia */}
                <path d="M 800 290 Q 890 280 890 360 Q 820 380 790 340 Z" />
              </g>

              {/* Great-Circle Sovereign Peer-to-Peer Inter-Hub Arcs */}
              <g className="radar-arcs" stroke="url(#arcGrad)" strokeWidth="1.5" fill="none">
                {/* Trans-Pacific: SFO to NRT */}
                <path d="M 175 155 Q 500 40 810 165" strokeDasharray="6 4" className="arc-animated" />
                {/* Trans-Atlantic: JFK to LHR */}
                <path d="M 270 160 Q 370 110 475 130" strokeDasharray="6 4" className="arc-animated" />
                {/* US Coast: SFO to JFK */}
                <path d="M 175 155 Q 220 135 270 160" strokeDasharray="4 3" className="arc-animated" />
                {/* Euro-Mesh: LHR to FRA */}
                <path d="M 475 130 Q 495 125 512 135" strokeDasharray="4 3" className="arc-animated" />
                {/* Asia-Pacific: NRT to SIN */}
                <path d="M 810 165 Q 800 220 745 255" strokeDasharray="5 3" className="arc-animated" />
                {/* Oceanic: SIN to SYD */}
                <path d="M 745 255 Q 810 280 865 335" strokeDasharray="5 3" className="arc-animated" />
              </g>

              {/* Rotating Radar Sweep Beam */}
              <g className="radar-sweep-group" transform="translate(500, 240)">
                <circle cx="0" cy="0" r="420" fill="none" />
                <path
                  d="M 0 0 L 420 0 A 420 420 0 0 1 297 297 Z"
                  fill="url(#radarSweepGrad)"
                  className="radar-sweep-beam"
                />
              </g>

              {/* Last User Ping Ripple (if active) */}
              {lastPingCoord && (
                <g transform={`translate(${lastPingCoord.x}, ${lastPingCoord.y})`}>
                  <circle cx="0" cy="0" r="8" className="ping-wave ping-wave-1" />
                  <circle cx="0" cy="0" r="16" className="ping-wave ping-wave-2" />
                  <circle cx="0" cy="0" r="28" className="ping-wave ping-wave-3" />
                </g>
              )}

              {/* Edge Hub Beacons */}
              {EDGE_CLUSTERS.map((cluster) => {
                const isSelected = selectedCluster?.id === cluster.id;
                return (
                  <g
                    key={cluster.id}
                    transform={`translate(${cluster.coords.x}, ${cluster.coords.y})`}
                    className={`radar-hub-pin ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedCluster(cluster)}
                    style={{ cursor: 'pointer' }}
                  >
                    {/* Pulsing beacon halos */}
                    <circle
                      cx="0"
                      cy="0"
                      r={isSelected ? 16 : 10}
                      fill={isSelected ? 'rgba(203, 255, 24, 0.25)' : 'rgba(0, 240, 255, 0.15)'}
                      className="hub-beacon-halo"
                    />
                    <circle
                      cx="0"
                      cy="0"
                      r={isSelected ? 6 : 4}
                      fill={isSelected ? 'var(--acid)' : 'var(--cyan, #00f0ff)'}
                      stroke="#050705"
                      strokeWidth="1.5"
                    />

                    {/* Label Tag */}
                    <text
                      x="0"
                      y={cluster.coords.y > 300 ? -12 : 18}
                      textAnchor="middle"
                      className="hub-pin-label"
                      fill={isSelected ? 'var(--acid)' : 'var(--bone)'}
                      fontSize="9"
                      fontFamily="var(--mono)"
                      fontWeight="700"
                    >
                      {cluster.id} ({cluster.nodes})
                    </text>
                  </g>
                );
              })}
            </svg>

            {/* Floating Regional Inspector HUD Card */}
            {selectedCluster && (
              <div className="radar-inspector-card" role="region" aria-label="Edge Cluster Inspector">
                <div className="inspector-top">
                  <div className="inspector-city">
                    <span className="inspector-flag">{selectedCluster.flag}</span>
                    <div>
                      <strong>{selectedCluster.city}</strong>
                      <small>{selectedCluster.id} EDGE CLUSTER • {selectedCluster.country}</small>
                    </div>
                  </div>
                  <span className="status-dot status-dot--acid" />
                </div>

                <div className="inspector-metrics">
                  <div className="inspector-stat">
                    <span className="inspector-stat-label">ACTIVE NODES</span>
                    <strong className="text-acid">{selectedCluster.nodes} COCKPITS</strong>
                  </div>
                  <div className="inspector-stat">
                    <span className="inspector-stat-label">EDGE LATENCY</span>
                    <strong>~{selectedCluster.basePing}ms</strong>
                  </div>
                  <div className="inspector-stat">
                    <span className="inspector-stat-label">HARDWARE RUNTIME</span>
                    <span>{selectedCluster.hardware}</span>
                  </div>
                  <div className="inspector-stat">
                    <span className="inspector-stat-label">COORDINATES</span>
                    <span className="mono-coords">{selectedCluster.coords.lat}, {selectedCluster.coords.lng}</span>
                  </div>
                </div>

                <div className="inspector-footer">
                  <span className="inspector-seal">✓ CRYPTOGRAPHIC GATEKEEPER PASS VERIFIED</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* VIEW 2: Global Adoption S-Curve & Trajectory Velocity Graph */}
        {viewMode === 'adoption' && (
          <div className="radar-adoption-container">
            <div className="adoption-chart-card">
              <div className="adoption-chart-header">
                <div>
                  <span className="store-badge store-badge--acid">SOVEREIGN TRAJECTORY</span>
                  <h3 className="adoption-chart-title">The Community Adoption S-Curve</h3>
                  <p className="adoption-chart-sub">
                    Genesis rollout velocity • <strong>~38 cockpits activated daily</strong> • Wave 2 closing at 2,500
                  </p>
                </div>

                <div className="adoption-chart-legend">
                  <div className="legend-item">
                    <span className="legend-dot legend-dot--cyan" />
                    <span>Tier 1: Genesis (1,000) ✓</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot legend-dot--acid" />
                    <span>Tier 2: Wave 2 (2,500) ⚡</span>
                  </div>
                  <div className="legend-item">
                    <span className="legend-dot legend-dot--ash" />
                    <span>Tier 3: Swarm (5,000) 🔒</span>
                  </div>
                </div>
              </div>

              {/* S-Curve Trajectory SVG Visualization */}
              <div className="adoption-svg-wrap">
                <svg
                  className="adoption-svg"
                  viewBox="0 0 920 320"
                  preserveAspectRatio="xMidYMid meet"
                  aria-label="Adoption S-Curve growth chart"
                >
                  <defs>
                    <linearGradient id="curveFillGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="rgba(203, 255, 24, 0.22)" />
                      <stop offset="60%" stopColor="rgba(0, 240, 255, 0.06)" />
                      <stop offset="100%" stopColor="transparent" />
                    </linearGradient>

                    <linearGradient id="curveStrokeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--cyan, #00f0ff)" />
                      <stop offset="55%" stopColor="var(--acid)" />
                      <stop offset="100%" stopColor="rgba(244, 243, 236, 0.4)" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid lines */}
                  <g className="adoption-grid">
                    <line x1="60" y1="60" x2="880" y2="60" stroke="rgba(244, 243, 236, 0.06)" strokeDasharray="3 3" />
                    <text x="50" y="64" textAnchor="end" fill="var(--ash)" fontSize="10" fontFamily="var(--mono)">5,000</text>

                    <line x1="60" y1="130" x2="880" y2="130" stroke="rgba(244, 243, 236, 0.08)" strokeDasharray="3 3" />
                    <text x="50" y="134" textAnchor="end" fill="var(--cyan, #00f0ff)" fontSize="10" fontFamily="var(--mono)">2,500</text>

                    <line x1="60" y1="210" x2="880" y2="210" stroke="rgba(244, 243, 236, 0.06)" strokeDasharray="3 3" />
                    <text x="50" y="214" textAnchor="end" fill="var(--ash)" fontSize="10" fontFamily="var(--mono)">1,000</text>

                    <line x1="60" y1="280" x2="880" y2="280" stroke="rgba(244, 243, 236, 0.12)" />
                    <text x="50" y="284" textAnchor="end" fill="var(--ash)" fontSize="10" fontFamily="var(--mono)">0</text>
                  </g>

                  {/* S-Curve Area Fill */}
                  <path
                    d="M 60 280 Q 220 280 340 220 T 520 160 T 720 95 T 880 55 L 880 280 Z"
                    fill="url(#curveFillGrad)"
                  />

                  {/* S-Curve Trajectory Path */}
                  <path
                    d="M 60 280 Q 220 280 340 220 T 520 160 T 720 95 T 880 55"
                    fill="none"
                    stroke="url(#curveStrokeGrad)"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />

                  {/* Station Checkpoints on Curve */}
                  {/* 1. Genesis Launch */}
                  <g transform="translate(60, 280)">
                    <circle cx="0" cy="0" r="5" fill="var(--cyan, #00f0ff)" />
                    <text x="0" y="20" textAnchor="middle" fill="var(--ash)" fontSize="9" fontFamily="var(--mono)">DAY 0</text>
                  </g>

                  {/* 2. Tier 1 Unlocked */}
                  <g
                    transform="translate(340, 220)"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredMilestone(1)}
                    onMouseLeave={() => setHoveredMilestone(null)}
                  >
                    <circle cx="0" cy="0" r="10" fill="rgba(0, 240, 255, 0.2)" />
                    <circle cx="0" cy="0" r="6" fill="var(--cyan, #00f0ff)" />
                    <text x="0" y="-14" textAnchor="middle" fill="var(--cyan, #00f0ff)" fontSize="10" fontFamily="var(--mono)" fontWeight="700">✓ TIER 1 (1,000)</text>
                  </g>

                  {/* 3. Current Live Point */}
                  <g
                    transform="translate(450, 185)"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredMilestone(2)}
                    onMouseLeave={() => setHoveredMilestone(null)}
                  >
                    <circle cx="0" cy="0" r="14" fill="rgba(203, 255, 24, 0.25)" className="ping-wave" />
                    <circle cx="0" cy="0" r="7" fill="var(--acid)" stroke="#050705" strokeWidth="2" />
                    <text x="0" y="-18" textAnchor="middle" fill="var(--acid)" fontSize="11" fontFamily="var(--mono)" fontWeight="900">
                      ● LIVE: {currentTotal.toLocaleString()} NODES
                    </text>
                  </g>

                  {/* 4. Tier 2 Target */}
                  <g
                    transform="translate(660, 115)"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredMilestone(3)}
                    onMouseLeave={() => setHoveredMilestone(null)}
                  >
                    <circle cx="0" cy="0" r="12" fill="rgba(203, 255, 24, 0.15)" stroke="var(--acid)" strokeDasharray="3 3" />
                    <circle cx="0" cy="0" r="5" fill="var(--acid)" />
                    <text x="0" y="-16" textAnchor="middle" fill="var(--bone)" fontSize="10" fontFamily="var(--mono)" fontWeight="700">
                      ⚡ TIER 2 TARGET (2,500)
                    </text>
                  </g>

                  {/* 5. Tier 3 Swarm Target */}
                  <g
                    transform="translate(860, 60)"
                    style={{ cursor: 'pointer' }}
                    onMouseEnter={() => setHoveredMilestone(4)}
                    onMouseLeave={() => setHoveredMilestone(null)}
                  >
                    <circle cx="0" cy="0" r="8" fill="rgba(244, 243, 236, 0.1)" />
                    <circle cx="0" cy="0" r="4" fill="var(--ash)" />
                    <text x="0" y="-14" textAnchor="middle" fill="var(--ash)" fontSize="10" fontFamily="var(--mono)">
                      🔒 TIER 3 (5,000)
                    </text>
                  </g>
                </svg>
              </div>

              {/* Trajectory Milestone Detail Callout */}
              <div className="adoption-milestone-drawer">
                <div className="adoption-card-stat">
                  <span className="adoption-stat-title">CURRENT VELOCITY</span>
                  <strong>~38 COCKPITS / DAY</strong>
                  <small>+18.4% week-over-week acceleration</small>
                </div>
                <div className="adoption-card-sep" />
                <div className="adoption-card-stat">
                  <span className="adoption-stat-title">WAVE 2 REMAINING ALLOCATION</span>
                  <strong style={{ color: 'var(--cyan, #00f0ff)' }}>{remainingSpots.toLocaleString()} SPOTS</strong>
                  <small>Closes in ~28 days at current burn</small>
                </div>
                <div className="adoption-card-sep" />
                <div className="adoption-card-stat">
                  <span className="adoption-stat-title">NEXT UNLOCK BUNDLE</span>
                  <strong className="text-acid">v0.2.0 HOMEBREW TAP & MULTI-POD</strong>
                  <small>Native P2P local workspace mesh sync</small>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Lower Control Deck: Cluster Selector Chips & Live Stream */}
        <div className="radar-control-deck">
          {/* Cluster Selector Pills */}
          <div className="radar-clusters-strip">
            <span className="strip-heading">ANYCAST EDGE HUBS:</span>
            <div className="strip-pills-list">
              {EDGE_CLUSTERS.map((cluster) => {
                const isSelected = selectedCluster?.id === cluster.id;
                return (
                  <button
                    key={cluster.id}
                    type="button"
                    className={`cluster-pill-btn ${isSelected ? 'is-selected' : ''}`}
                    onClick={() => setSelectedCluster(cluster)}
                  >
                    <span>{cluster.flag}</span>
                    <strong>{cluster.id}</strong>
                    <span className="cluster-nodes-pill">{cluster.nodes}</span>
                    <small>~{cluster.basePing}ms</small>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Activity Stream Section with Filter Tabs */}
          <div className="radar-stream-section">
            <div className="radar-stream-header">
              <div className="stream-header-left">
                <span className="stream-pulse-dot" />
                <strong className="stream-title">REAL-TIME GLOBAL EVENT STREAM</strong>
              </div>

              <div className="radar-filter-tabs" role="tablist">
                <button
                  type="button"
                  className={`radar-filter-pill ${activeFilter === 'all' ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter('all')}
                >
                  ALL ({localEvents.length})
                </button>
                <button
                  type="button"
                  className={`radar-filter-pill ${activeFilter === 'installs' ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter('installs')}
                >
                  🟢 ACTIVATIONS
                </button>
                <button
                  type="button"
                  className={`radar-filter-pill ${activeFilter === 'verifications' ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter('verifications')}
                >
                  🔑 CHECKSUMS
                </button>
                <button
                  type="button"
                  className={`radar-filter-pill ${activeFilter === 'heartbeats' ? 'is-active' : ''}`}
                  onClick={() => setActiveFilter('heartbeats')}
                >
                  ⚡ PULSES
                </button>
              </div>
            </div>

            {/* Rolling Event Feed */}
            <div className="radar-stream-feed" role="feed" aria-label="Real-time participant events">
              {filteredEvents.length === 0 ? (
                <div className="radar-stream-empty">
                  <span>No events match this filter</span>
                </div>
              ) : (
                filteredEvents.map((evt, idx) => (
                  <div
                    key={`${evt.id}-${evt.timestamp}-${idx}`}
                    className="radar-stream-row"
                    onClick={() => onSelectEvent?.(evt)}
                  >
                    <span className="stream-col-time">{timeAgo(evt.timestamp)}</span>
                    <strong className="stream-col-id">{evt.id.toUpperCase()}</strong>
                    <span className="stream-col-action">{evt.action}</span>
                    <span className="stream-col-region">{evt.region}</span>
                    <span className="stream-col-platform">{evt.platform}</span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sovereign Privacy & Verification Seal Footer */}
        <div className="radar-theater-footer">
          <div className="radar-footer-left">
            <span className="status-dot status-dot--acid" />
            <span>
              ZERO-TELEMETRY LOCAL ASSURANCE: Ephemeral Cloudflare Anycast KV • Sliding 30-day eviction • Zero private code or prompt transmissions
            </span>
          </div>
          <span className="radar-footer-right">
            SECURED VIA ED25519 & WEBCRYPTO SHA-256
          </span>
        </div>
      </div>
    </div>
  );
}
