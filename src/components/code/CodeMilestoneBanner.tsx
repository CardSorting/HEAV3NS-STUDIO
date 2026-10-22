'use client';

interface MilestoneData {
  currentTier: number;
  currentTierName: string;
  targetTotal: number;
  progressPercent: number;
  waveProgressPercent: number;
  nextUnlock: string;
  previousUnlock: string;
}

interface CodeMilestoneBannerProps {
  totalInstalls: number;
  genesisRemaining: number;
  milestones?: MilestoneData;
  onOpenRoadmap: () => void;
}

export function CodeMilestoneBanner({
  totalInstalls,
  genesisRemaining,
  milestones,
  onOpenRoadmap,
}: CodeMilestoneBannerProps) {
  const currentTotal = totalInstalls || 1420;
  const target = milestones?.targetTotal || 2500;
  const percent = milestones?.progressPercent || Math.round((currentTotal / target) * 100);
  const remaining = genesisRemaining || Math.max(0, target - currentTotal);
  const nextUnlock = milestones?.nextUnlock || 'v0.2.0 Multi-Pod Fleet Sync & Homebrew Tap Formula';
  const seatNumber = currentTotal + 1;
  const dailyVelocity = 38;
  const daysLeft = Math.max(1, Math.round(remaining / dailyVelocity));

  return (
    <section className="milestone-banner" aria-label="Community Adoption Milestones">
      <div className="milestone-banner__inner">
        {/* Top Header */}
        <div className="milestone-banner__header">
          <div className="milestone-banner__title-group">
            <span className="store-badge store-badge--acid">COMMUNITY RUN // TIER 2</span>
            <h3 className="milestone-banner__heading">
              Sovereign Network Adoption Wave
            </h3>
            <span className="milestone-velocity-pill">
              🔥 ~{dailyVelocity} cockpits/day
            </span>
          </div>

          <div className="milestone-banner__meta">
            <span className="milestone-banner__counter">
              <strong>{currentTotal.toLocaleString()}</strong> / {target.toLocaleString()} COCKPITS CLAIMED ({percent}%)
            </span>
            <button
              type="button"
              className="milestone-banner__btn"
              onClick={onOpenRoadmap}
            >
              <span>ROADMAP UNLOCKS</span>
              <span className="store-kbd">M</span>
            </button>
          </div>
        </div>

        {/* Milestone Station Stepper */}
        <div className="milestone-stations-strip">
          <div className="milestone-station is-completed">
            <div className="milestone-station-dot">✓</div>
            <div className="milestone-station-label">
              <strong>1,000 NODES</strong>
              <span>Genesis Flight Runtime</span>
            </div>
          </div>
          <div className="milestone-station-line is-completed" />
          <div className="milestone-station is-current">
            <div className="milestone-station-dot">⚡</div>
            <div className="milestone-station-label">
              <strong>2,500 TARGET ({percent}%)</strong>
              <span>Homebrew Tap & Multi-Pod</span>
            </div>
          </div>
          <div className="milestone-station-line" />
          <div className="milestone-station is-upcoming">
            <div className="milestone-station-dot">🔒</div>
            <div className="milestone-station-label">
              <strong>5,000 NODES</strong>
              <span>Autonomous Swarm Mesh</span>
            </div>
          </div>
        </div>

        {/* Progress Gauge */}
        <div className="milestone-progress-bar" role="progressbar" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}>
          <div
            className="milestone-progress-fill"
            style={{ transform: `scaleX(${percent / 100})` }}
          />
          <div
            className="milestone-progress-pin"
            style={{ left: `${percent}%` }}
            title={`${currentTotal} cockpits claimed`}
          />
        </div>

        {/* Bottom Teaser Strips */}
        <div className="milestone-banner__footer">
          <div className="milestone-banner__remaining">
            <span className="status-dot status-dot--acid" />
            <span>
              Next available: <strong>Cockpit #{seatNumber.toLocaleString()}</strong> • Only <strong>{remaining.toLocaleString()}</strong> spots left (~{daysLeft} days)
            </span>
          </div>

          <div className="milestone-banner__next">
            <span className="milestone-tag">NEXT UNLOCK:</span>
            <span className="milestone-unlock-text">{nextUnlock}</span>
          </div>
        </div>
      </div>
    </section>
  );
}
