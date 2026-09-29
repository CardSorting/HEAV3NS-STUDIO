'use client';

import React from 'react';

interface SigilProps {
  tone?: 'acid' | 'pink' | 'cyan' | 'dark' | 'white' | 'silver';
  variant?: 'default' | 'small' | 'large' | 'complex';
  className?: string;
  rotate?: boolean;
}

export function Sigil({
  tone = 'acid',
  variant = 'default',
  className = '',
  rotate = false,
}: SigilProps) {
  return (
    <span
      className={`sigil sigil--${tone} sigil--${variant} ${rotate ? 'sigil--rotate' : ''} ${className}`}
      aria-hidden="true"
    >
      <i className="sigil__blade sigil__blade--1" />
      <i className="sigil__blade sigil__blade--2" />
      <i className="sigil__blade sigil__blade--3" />
      <b className="sigil__nucleus" />
      {variant === 'complex' && (
        <>
          <span className="sigil__ring" />
          <span className="sigil__tri-corner sigil__tri-corner--1" />
          <span className="sigil__tri-corner sigil__tri-corner--2" />
          <span className="sigil__tri-corner sigil__tri-corner--3" />
        </>
      )}
    </span>
  );
}
