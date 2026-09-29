'use client';

import React from 'react';

interface ArchivalBadgeProps {
  serial?: string;
  classification?: string;
  variant?: 'barcode' | 'target' | 'plate' | 'stamp';
  className?: string;
  accent?: boolean;
}

export function ArchivalBadge({
  serial = 'H3-00291',
  classification = 'EARTH INSTANCE',
  variant = 'barcode',
  className = '',
  accent = false,
}: ArchivalBadgeProps) {
  if (variant === 'barcode') {
    return (
      <div className={`archival-badge archival-badge--barcode ${accent ? 'archival-badge--accent' : ''} ${className}`}>
        <div className="barcode-bars" aria-hidden="true">
          <span style={{ width: 2 }} />
          <span style={{ width: 1 }} />
          <span style={{ width: 3 }} />
          <span style={{ width: 1 }} />
          <span style={{ width: 4 }} />
          <span style={{ width: 2 }} />
          <span style={{ width: 1 }} />
          <span style={{ width: 2 }} />
          <span style={{ width: 3 }} />
          <span style={{ width: 1 }} />
          <span style={{ width: 5 }} />
          <span style={{ width: 2 }} />
          <span style={{ width: 1 }} />
          <span style={{ width: 3 }} />
        </div>
        <div className="barcode-labels">
          <span className="barcode-serial">{serial}</span>
          <span className="barcode-class">{classification}</span>
        </div>
      </div>
    );
  }

  if (variant === 'target') {
    return (
      <div className={`archival-badge archival-badge--target ${className}`}>
        <span className="target-cross">✛</span>
        <span className="target-serial">{serial}</span>
        <span className="target-mark">⊕</span>
      </div>
    );
  }

  if (variant === 'stamp') {
    return (
      <div className={`archival-badge archival-badge--stamp ${className}`}>
        <span className="stamp-box">HEAV3NS VERIFIED</span>
        <span className="stamp-serial">{serial}</span>
      </div>
    );
  }

  return (
    <div className={`archival-badge archival-badge--plate ${className}`}>
      <span className="plate-dot" />
      <span className="plate-serial">{serial}</span>
      <span className="plate-sep">∕</span>
      <span className="plate-class">{classification}</span>
    </div>
  );
}
