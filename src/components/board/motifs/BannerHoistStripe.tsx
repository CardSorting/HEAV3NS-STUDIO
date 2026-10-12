'use client';

/**
 * [LAYER: UI] Banner Hoist Stripe SVG Motif.
 * Grounded in "Celestial Crown and Crimson Banner.png":
 * - Vertical ivory/bone stripe with dual gold edge bindings
 * - Fine black pinstripe
 * - Three gold 8-point compass stars vertically aligned
 */

import React from 'react';

interface BannerHoistStripeProps {
  height?: number | string;
  width?: number;
  className?: string;
  horizontal?: boolean;
}

export function BannerHoistStripe({
  height = '100%',
  width = 32,
  className = '',
  horizontal = false,
}: BannerHoistStripeProps) {
  if (horizontal) {
    return (
      <svg
        width="100%"
        height={width}
        viewBox="0 0 320 32"
        preserveAspectRatio="none"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
      >
        <rect x="0" y="0" width="320" height="32" fill="#eae8dc" />
        <line x1="0" y1="2" x2="320" y2="2" stroke="#d4af37" strokeWidth="2.5" />
        <line x1="0" y1="30" x2="320" y2="30" stroke="#d4af37" strokeWidth="2.5" />
        <line x1="0" y1="7" x2="320" y2="7" stroke="#070807" strokeWidth="1" />

        {/* 3 Horizontal Compass Stars */}
        <g fill="#d4af37">
          <StarAt x={60} y={16} />
          <StarAt x={160} y={16} />
          <StarAt x={260} y={16} />
        </g>
      </svg>
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox="0 0 32 320"
      preserveAspectRatio="none"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      {/* Ivory Silk Base */}
      <rect x="0" y="0" width="32" height="320" fill="#eae8dc" />

      {/* Gold Border Bindings */}
      <line x1="2" y1="0" x2="2" y2="320" stroke="#d4af37" strokeWidth="2.5" />
      <line x1="30" y1="0" x2="30" y2="320" stroke="#d4af37" strokeWidth="2.5" />

      {/* Fine Black Pinstripe */}
      <line x1="7" y1="0" x2="7" y2="320" stroke="#070807" strokeWidth="1" />

      {/* Three Vertically Stacked Gold 8-Point Stars */}
      <g fill="#d4af37">
        <StarAt x={18} y={60} />
        <StarAt x={18} y={160} />
        <StarAt x={18} y={260} />
      </g>
    </svg>
  );
}

function StarAt({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x - 8}, ${y - 8})`}>
      {/* 8-point compass star */}
      <polygon points="8,0 9.5,6.5 16,8 9.5,9.5 8,16 6.5,9.5 0,8 6.5,6.5" fill="#d4af37" />
      <polygon points="8,3 9,7 13,8 9,9 8,13 7,9 3,8 7,7" fill="#fff5cc" />
      <circle cx="8" cy="8" r="1.5" fill="#8c6d17" />
    </g>
  );
}
