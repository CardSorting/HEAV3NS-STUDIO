'use client';

import React from 'react';

interface MachineLabelProps {
  children: React.ReactNode;
  accent?: boolean;
  prefix?: string;
  dot?: boolean;
  className?: string;
}

export function MachineLabel({
  children,
  accent = false,
  prefix,
  dot = false,
  className = '',
}: MachineLabelProps) {
  return (
    <span
      className={`machine-label ${accent ? 'machine-label--accent' : ''} ${className}`}
    >
      {dot && <span className="machine-label__dot" />}
      {prefix && <span className="machine-label__prefix">[{prefix}] </span>}
      {children}
    </span>
  );
}
