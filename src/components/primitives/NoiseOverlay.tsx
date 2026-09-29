'use client';

import React from 'react';

export function NoiseOverlay() {
  return (
    <div className="noise-substrate" aria-hidden="true">
      <div className="noise-scanlines" />
      <div className="noise-grain" />
      <div className="registration-corner corner--tl">✛</div>
      <div className="registration-corner corner--tr">✛</div>
      <div className="registration-corner corner--bl">✛</div>
      <div className="registration-corner corner--br">✛</div>
    </div>
  );
}
