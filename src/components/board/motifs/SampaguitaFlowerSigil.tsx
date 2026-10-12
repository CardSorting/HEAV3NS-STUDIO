'use client';

/**
 * [LAYER: UI] Sampaguita Flower Institutional Sigil SVG Motif.
 * Grounded in the footer mark of HEAV3NS_ Majo Character Dossier.png:
 * "For a more infinite tomorrow."
 * Represents Philippine heritage, humility, pure dedication, and archival bloom.
 *
 * Implements React useId() for SVG gradient isolation across concurrent instances.
 */

import React, { useId } from 'react';

interface SampaguitaFlowerSigilProps {
  size?: number;
  className?: string;
  color?: string;
  interactive?: boolean;
  onClick?: () => void;
  title?: string;
}

export function SampaguitaFlowerSigil({
  size = 28,
  className = '',
  color = '#d4af37',
  interactive = false,
  onClick,
  title = 'Sampaguita Flower Sigil — For a more infinite tomorrow',
}: SampaguitaFlowerSigilProps) {
  const rawId = useId();
  const gradId = `sampaguita-grad-${rawId.replace(/:/g, '')}`;
  const coreGradId = `sampaguita-core-${rawId.replace(/:/g, '')}`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`sampaguita-sigil ${interactive ? 'sampaguita-sigil--interactive' : ''} ${className}`}
      aria-label={title}
      onClick={onClick}
      style={{
        cursor: interactive ? 'pointer' : 'default',
        transition: 'transform 0.25s cubic-bezier(0.16, 1, 0.3, 1), filter 0.25s ease',
      }}
    >
      <title>{title}</title>
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="35%" stopColor="#f7f4ea" />
          <stop offset="70%" stopColor={color} />
          <stop offset="100%" stopColor="#876712" />
        </linearGradient>

        <radialGradient id={coreGradId} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b0" />
          <stop offset="60%" stopColor="#d4af37" />
          <stop offset="100%" stopColor="#8b151b" />
        </radialGradient>
      </defs>

      {/* 6 Radiant Sampaguita Petals in Symmetrical Star Configuration */}
      {/* 1. Top North Petal */}
      <path
        d="M18 3 C15.5 10 14.5 15 18 20 C21.5 15 20.5 10 18 3 Z"
        fill={`url(#${gradId})`}
        stroke="rgba(10, 12, 10, 0.7)"
        strokeWidth="0.5"
      />

      {/* 2. Top-Right Northeast Petal */}
      <path
        d="M18 18 C23 12 28 9.5 32 12 C32.5 16.5 28 19.5 22 20 Z"
        fill={`url(#${gradId})`}
        stroke="rgba(10, 12, 10, 0.7)"
        strokeWidth="0.5"
      />

      {/* 3. Bottom-Right Southeast Petal */}
      <path
        d="M20 20 C26 21.5 30 25.5 29 29.5 C25 31 21 27 18 22 Z"
        fill={`url(#${gradId})`}
        stroke="rgba(10, 12, 10, 0.7)"
        strokeWidth="0.5"
      />

      {/* 4. Bottom South Petal */}
      <path
        d="M18 20 C16 26 15.5 30 18 33 C20.5 30 20 26 18 20 Z"
        fill={`url(#${gradId})`}
        stroke="rgba(10, 12, 10, 0.7)"
        strokeWidth="0.5"
      />

      {/* 5. Bottom-Left Southwest Petal */}
      <path
        d="M16 20 C10 21.5 6 25.5 7 29.5 C11 31 15 27 18 22 Z"
        fill={`url(#${gradId})`}
        stroke="rgba(10, 12, 10, 0.7)"
        strokeWidth="0.5"
      />

      {/* 6. Top-Left Northwest Petal */}
      <path
        d="M18 18 C13 12 8 9.5 4 12 C3.5 16.5 8 19.5 14 20 Z"
        fill={`url(#${gradId})`}
        stroke="rgba(10, 12, 10, 0.7)"
        strokeWidth="0.5"
      />

      {/* Filigree Inner Petal Accents */}
      <circle cx="18" cy="20" r="4.5" fill="rgba(212, 175, 55, 0.25)" />

      {/* Central Radiant Stamen & Ruby Heart */}
      <circle cx="18" cy="20" r="2.4" fill={`url(#${coreGradId})`} />
      <circle cx="18" cy="20" r="1.1" fill="#c51624" />
      <circle cx="18" cy="19.4" r="0.4" fill="#ffffff" />
    </svg>
  );
}
