'use client';

/**
 * [LAYER: UI] "A Delegated Presence. Not a Throne" Sigil SVG Motif.
 * Grounded verbatim in HEAV3NS_ Majo Character Dossier.png:
 * - Celestial crown at apex with compass rays
 * - Golden aureole ring containing the stylized crimson-red glowing "3" numeral
 * - Subtitle: "A DELEGATED PRESENCE. NOT A THRONE."
 */

import React from 'react';

interface DelegatedPresenceSigilProps {
  width?: number;
  height?: number;
  className?: string;
  showCaption?: boolean;
}

export function DelegatedPresenceSigil({
  width = 160,
  height = 240,
  className = '',
  showCaption = true,
}: DelegatedPresenceSigilProps) {
  return (
    <div
      className={`delegated-presence-container ${className}`}
      style={{
        width,
        height: showCaption ? height + 40 : height,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <svg
        width={width}
        height={height}
        viewBox="0 0 160 240"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-label="A Delegated Presence Sigil with Stylized 3"
      >
        <defs>
          <linearGradient id="presenceGold" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fff1ba" />
            <stop offset="50%" stopColor="#d4af37" />
            <stop offset="100%" stopColor="#8c6d17" />
          </linearGradient>

          <linearGradient id="numeralCrimson" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ff4d5a" />
            <stop offset="35%" stopColor="#c51624" />
            <stop offset="80%" stopColor="#8a0f18" />
            <stop offset="100%" stopColor="#54050b" />
          </linearGradient>

          <filter id="crimsonGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Outer Fine Border Box */}
        <rect
          x="4"
          y="4"
          width="152"
          height="232"
          rx="6"
          fill="#070807"
          stroke="url(#presenceGold)"
          strokeWidth="1.2"
        />
        <rect
          x="8"
          y="8"
          width="144"
          height="224"
          rx="4"
          fill="none"
          stroke="rgba(212, 175, 55, 0.25)"
          strokeWidth="0.8"
          strokeDasharray="3 3"
        />

        {/* Crown at Apex */}
        <path
          d="M56 38 L65 24 L73 34 L80 18 L87 34 L95 24 L104 38 C94 40 66 40 56 38 Z"
          fill="url(#presenceGold)"
          stroke="#070807"
          strokeWidth="0.8"
        />
        {/* Crown Peak Diamond */}
        <polygon
          points="80,14 82,17 84,18 82,19 80,22 78,19 76,18 78,17"
          fill="#ff4d5a"
        />

        {/* Golden Aureole Oval Ring */}
        <ellipse
          cx="80"
          cy="120"
          rx="46"
          ry="68"
          stroke="url(#presenceGold)"
          strokeWidth="1.6"
          fill="none"
        />
        <ellipse
          cx="80"
          cy="120"
          rx="52"
          ry="74"
          stroke="url(#presenceGold)"
          strokeWidth="0.6"
          strokeOpacity="0.4"
          strokeDasharray="2 4"
        />

        {/* Horizontal & Diagonal Ray Lines */}
        <line x1="24" y1="120" x2="136" y2="120" stroke="url(#presenceGold)" strokeWidth="0.8" strokeOpacity="0.5" />
        <line x1="42" y1="82" x2="118" y2="158" stroke="url(#presenceGold)" strokeWidth="0.5" strokeOpacity="0.3" />
        <line x1="118" y1="82" x2="42" y2="158" stroke="url(#presenceGold)" strokeWidth="0.5" strokeOpacity="0.3" />

        {/* Four Star Accents on Axis */}
        <circle cx="80" cy="52" r="2" fill="url(#presenceGold)" />
        <circle cx="80" cy="188" r="2" fill="url(#presenceGold)" />
        <circle cx="34" cy="120" r="2" fill="url(#presenceGold)" />
        <circle cx="126" cy="120" r="2" fill="url(#presenceGold)" />

        {/* Stylized Crimson Numeral '3' (The HEAV3NS Core Brand Rune) */}
        <g filter="url(#crimsonGlow)">
          <path
            d="M62 82
               C62 74 72 68 84 68
               C98 68 106 76 106 88
               C106 97 99 104 90 108
               C102 112 110 121 110 134
               C110 148 98 160 81 160
               C68 160 58 152 56 142
               L68 139
               C70 144 75 149 82 149
               C91 149 97 142 97 133
               C97 122 89 116 78 116
               L72 116
               L72 105
               L78 105
               C87 105 94 99 94 90
               C94 82 89 77 82 77
               C75 77 69 81 68 86
               Z"
            fill="url(#numeralCrimson)"
            stroke="#ff9b9f"
            strokeWidth="0.8"
          />
          {/* Internal Ruby Highlight Spire */}
          <polygon points="80,105 82,109 80,113 78,109" fill="#ffffff" />
        </g>
      </svg>

      {showCaption && (
        <div
          style={{
            fontFamily: 'var(--mono)',
            fontSize: '9px',
            fontWeight: 700,
            letterSpacing: '0.14em',
            color: '#f3e5ab',
            textTransform: 'uppercase',
            textAlign: 'center',
            marginTop: '8px',
            lineHeight: 1.4,
          }}
        >
          <div>A DELEGATED PRESENCE.</div>
          <div style={{ color: 'var(--ash)', fontSize: '8px' }}>NOT A THRONE.</div>
        </div>
      )}
    </div>
  );
}
