'use client';

import React, { useState } from 'react';
import { sound } from '../../core/audio';

interface StickerProps {
  children: React.ReactNode;
  tone?: 'acid' | 'pink' | 'cyan' | 'foil' | 'bone' | 'dark';
  className?: string;
  rotation?: number;
  interactive?: boolean;
  onTap?: () => void;
}

export function Sticker({
  children,
  tone = 'pink',
  className = '',
  rotation = 0,
  interactive = true,
  onTap,
}: StickerProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isPeeling, setIsPeeling] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    sound.playClick(1400, 0.03);
    setIsPeeling(true);
    setTimeout(() => setIsPeeling(false), 240);
    if (onTap) onTap();
  };

  return (
    <div
      className={`sticker sticker--${tone} ${isPeeling ? 'sticker--peel' : ''} ${className}`}
      style={{
        transform: `translate(${offset.x}px, ${offset.y}px) rotate(${rotation}deg)`,
      }}
      onClick={interactive ? handleClick : undefined}
      title={interactive ? 'Touch / Peel' : undefined}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
    >
      <div className="sticker__foil-glare" />
      <span className="sticker__text">{children}</span>
      <span className="sticker__corner-cut" />
    </div>
  );
}
