'use client';

import { useState, useEffect } from 'react';

export interface ActivityEvent {
  id: string;
  action: string;
  platform: string;
  region: string;
  timestamp: number;
}

interface CodeActivityTickerProps {
  events: ActivityEvent[];
  onOpenTelemetry?: () => void;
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

export function CodeActivityTicker({
  events,
  onOpenTelemetry,
}: CodeActivityTickerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [fadeState, setFadeState] = useState<'in' | 'out'>('in');

  useEffect(() => {
    if (!events || events.length <= 1) return;

    const interval = setInterval(() => {
      setFadeState('out');
      setTimeout(() => {
        setCurrentIndex((prev) => (prev + 1) % events.length);
        setFadeState('in');
      }, 300);
    }, 4500);

    return () => clearInterval(interval);
  }, [events]);

  if (!events || events.length === 0) return null;

  const currentEvent = events[currentIndex] || events[0];

  return (
    <div
      className="activity-ticker-wrap"
      onClick={onOpenTelemetry}
      role="button"
      tabIndex={0}
      title="Live Global Node Activity Feed • Click to inspect"
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') onOpenTelemetry?.();
      }}
    >
      <div className="activity-ticker-badge">
        <span className="activity-ticker-pulse" />
        <span>LIVE FEED</span>
      </div>

      <div className={`activity-ticker-content ${fadeState === 'in' ? 'fade-in' : 'fade-out'}`}>
        <span className="activity-ticker-time">{timeAgo(currentEvent.timestamp)}</span>
        <span className="activity-ticker-sep">•</span>
        <strong className="activity-ticker-id">{currentEvent.id.toUpperCase()}</strong>
        <span className="activity-ticker-action">{currentEvent.action}</span>
        <span className="activity-ticker-sep">•</span>
        <span className="activity-ticker-region">{currentEvent.region}</span>
        <span className="activity-ticker-sep">•</span>
        <span className="activity-ticker-platform">{currentEvent.platform}</span>
      </div>

      <span className="activity-ticker-arrow">›</span>
    </div>
  );
}
