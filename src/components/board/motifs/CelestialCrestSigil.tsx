'use client';

/**
 * [LAYER: UI] Celestial Crest Sigil SVG Motif.
 * Grounded in "Celestial Crown and Crimson Banner.png":
 * - 5-pointed crown at apex with red ruby peak star
 * - Radiant 8-point compass star with faceted ruby core
 * - Twin golden crescent wings forming a celestial halo
 * - Concentric ripple wave rings and stepped triangular reflection frequency
 *
 * Implements React useId() for isolated SVG gradient definitions across instances.
 */

import React, { useId } from 'react';

interface CelestialCrestSigilProps {
  size?: number;
  className?: string;
  glow?: boolean;
}

export function CelestialCrestSigil({
  size = 120,
  className = '',
  glow = true,
}: CelestialCrestSigilProps) {
  const rawId = useId();
  const idPrefix = `crest-${rawId.replace(/:/g, '')}`;
  const goldGradId = `${idPrefix}-gold`;
  const darkGoldGradId = `${idPrefix}-darkgold`;
  const rubyGradId = `${idPrefix}-ruby`;
  const glowFilterId = `${idPrefix}-glow`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="HEAV3NS Celestial Crest Sigil"
    >
      <defs>
        {/* Metallic Gold Gradient */}
        <linearGradient id={goldGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#fff2c2" />
          <stop offset="25%" stopColor="#d4af37" />
          <stop offset="60%" stopColor="#aa8420" />
          <stop offset="100%" stopColor="#f3e5ab" />
        </linearGradient>

        {/* Burnished Dark Gold */}
        <linearGradient id={darkGoldGradId} x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#967417" />
          <stop offset="50%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#faebc5" />
        </linearGradient>

        {/* Faceted Ruby Crimson */}
        <radialGradient id={rubyGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff4d5a" />
          <stop offset="40%" stopColor="#c51624" />
          <stop offset="85%" stopColor="#7a0a13" />
          <stop offset="100%" stopColor="#400308" />
        </radialGradient>

        {/* Soft Gold Glow */}
        {glow && (
          <filter id={glowFilterId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3.5" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        )}
      </defs>

      <g filter={glow ? `url(#${glowFilterId})` : undefined}>
        {/* Outer Circular Halo Rings */}
        <circle
          cx="120"
          cy="110"
          r="74"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.2"
          strokeOpacity="0.45"
          strokeDasharray="4 3"
        />
        <circle
          cx="120"
          cy="110"
          r="82"
          stroke={`url(#${goldGradId})`}
          strokeWidth="0.8"
          strokeOpacity="0.25"
        />

        {/* Apex Crown Ornament */}
        <path
          d="M86 64 L96 46 L108 58 L120 38 L132 58 L144 46 L154 64 C142 66 98 66 86 64 Z"
          fill={`url(#${goldGradId})`}
          stroke="#070807"
          strokeWidth="1"
        />
        {/* Crown Peak Ruby Star */}
        <polygon
          points="120,32 122.5,37 127,38 122.5,39 120,44 117.5,39 113,38 117.5,37"
          fill={`url(#${rubyGradId})`}
          stroke="#ff9b9f"
          strokeWidth="0.5"
        />

        {/* Twin Golden Crescent Wings */}
        <path
          d="M74 110 C74 72 96 48 120 48 C102 54 88 80 88 110 C88 136 100 156 120 162 C96 162 74 144 74 110 Z"
          fill={`url(#${darkGoldGradId})`}
          opacity="0.9"
        />
        <path
          d="M166 110 C166 72 144 48 120 48 C138 54 152 80 152 110 C152 136 140 156 120 162 C144 162 166 144 166 110 Z"
          fill={`url(#${darkGoldGradId})`}
          opacity="0.9"
        />

        {/* Central Radiant 8-Point Compass Star */}
        {/* Vertical Spire Spike */}
        <polygon
          points="120,42 124,110 120,152 116,110"
          fill={`url(#${goldGradId})`}
        />
        {/* Horizontal Cross Arm */}
        <polygon
          points="62,110 120,114 178,110 120,106"
          fill={`url(#${goldGradId})`}
        />
        {/* Diagonal Ray Spikes */}
        <polygon
          points="84,74 120,110 156,146 120,110"
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.5"
        />
        <polygon
          points="156,74 120,110 84,146 120,110"
          stroke={`url(#${goldGradId})`}
          strokeWidth="2.5"
        />

        {/* Minor Compass Spikes */}
        <polygon points="120,70 122,110 120,132 118,110" fill="#f3e5ab" />
        <polygon points="80,110 120,112 160,110 120,108" fill="#f3e5ab" />

        {/* Central Faceted Ruby Core Diamond */}
        <polygon
          points="120,96 130,110 120,124 110,110"
          fill={`url(#${rubyGradId})`}
          stroke="#f3e5ab"
          strokeWidth="1"
        />
        <polygon
          points="120,102 126,110 120,118 114,110"
          fill="#ff4d5a"
          opacity="0.8"
        />
        <circle cx="120" cy="110" r="2.5" fill="#ffffff" />

        {/* Base Concentric Water Ripple Rings */}
        <ellipse
          cx="120"
          cy="166"
          rx="52"
          ry="6"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.5"
          fill="none"
        />
        <ellipse
          cx="120"
          cy="174"
          rx="40"
          ry="4.5"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1.2"
          fill="none"
          strokeOpacity="0.8"
        />
        <ellipse
          cx="120"
          cy="181"
          rx="28"
          ry="3"
          stroke={`url(#${goldGradId})`}
          strokeWidth="1"
          fill="none"
          strokeOpacity="0.6"
        />

        {/* Stepped Triangular Frequency Base Emitter */}
        <path
          d="M120 184 L142 184 L120 188 L136 188 L120 192 L130 192 L120 196 L124 196 L120 206 L116 196 L120 196 L110 192 L120 192 L104 188 L120 188 L98 184 Z"
          fill={`url(#${goldGradId})`}
        />
        {/* Terminal Star Point at base */}
        <polygon
          points="120,206 121.5,210 125,211 121.5,212 120,216 118.5,212 115,211 118.5,210"
          fill={`url(#${goldGradId})`}
        />
      </g>
    </svg>
  );
}
