'use client';

import React from 'react';

interface ReticleProps {
  className?: string;
  color?: 'silver' | 'acid' | 'pink' | 'dark' | 'white';
  size?: number | string;
  animate?: boolean;
}

export function Reticle({
  className = '',
  color = 'silver',
  size = 320,
  animate = true,
}: ReticleProps) {
  return (
    <svg
      className={`reticle reticle--${color} ${animate ? 'reticle--spinning' : ''} ${className}`}
      viewBox="0 0 320 320"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <defs>
        <radialGradient id={`glow-${color}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.25" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle radial aura */}
      <circle cx="160" cy="160" r="140" fill={`url(#glow-${color})`} />

      {/* Outer measurement ring with dashes */}
      <circle className="reticle__ring reticle__ring--outer" cx="160" cy="160" r="144" />

      {/* Mid coordinate tick ring */}
      <circle className="reticle__ring reticle__ring--mid" cx="160" cy="160" r="112" />

      {/* Inner sacred ring */}
      <circle className="reticle__ring reticle__ring--inner" cx="160" cy="160" r="76" />

      {/* Center core target */}
      <circle className="reticle__core" cx="160" cy="160" r="6" />
      <circle cx="160" cy="160" r="16" stroke="currentColor" strokeWidth="0.75" fill="none" opacity="0.6" />

      {/* Cardinal crosshairs */}
      <path className="reticle__axes" d="M160 0v36M160 284v36M0 160h36M284 160h36" />

      {/* Diagonal corner registration ticks */}
      <path className="reticle__diagonal" d="M54 54l16 16M266 54l-16 16M54 266l16-16M266 266l-16-16" />

      {/* Orbital arc trail */}
      <path
        className="reticle__orbit"
        d="M26 195c42 58 114 84 174 57 66-30 95-105 65-165"
      />

      {/* Measurement calibrations at 12, 3, 6, 9 */}
      <text x="164" y="24" className="reticle__text">000°</text>
      <text x="290" y="156" className="reticle__text">090°</text>
      <text x="164" y="306" className="reticle__text">180°</text>
      <text x="10" y="156" className="reticle__text">270°</text>
    </svg>
  );
}
