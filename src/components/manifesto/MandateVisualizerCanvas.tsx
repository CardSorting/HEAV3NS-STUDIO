'use client';

import React, { useEffect, useRef, useState } from 'react';
import { mandateAudio } from '../../core/mandate-audio';

export type VisualizerMode = 'bars' | 'oscilloscope' | 'radar';

interface MandateVisualizerCanvasProps {
  mode?: VisualizerMode;
  height?: number;
  className?: string;
  showMetrics?: boolean;
  interactive?: boolean;
  onModeChange?: (mode: VisualizerMode) => void;
}

export function MandateVisualizerCanvas({
  mode = 'bars',
  height = 70,
  className = '',
  showMetrics = false,
  interactive = false,
  onModeChange,
}: MandateVisualizerCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [metrics, setMetrics] = useState({ rms: 0, peak: 0, sub: 0, air: 0 });

  // Physics state for smooth bar decay and peak hold caps
  const barHeightsRef = useRef<number[]>([]);
  const peakHoldRef = useRef<number[]>([]);
  const peakTimerRef = useRef<number[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    const rawFreqBuffer = new Uint8Array(128);
    const rawTimeBuffer = new Uint8Array(128);

    const BAR_COUNT = 36;
    if (barHeightsRef.current.length !== BAR_COUNT) {
      barHeightsRef.current = new Array(BAR_COUNT).fill(0);
      peakHoldRef.current = new Array(BAR_COUNT).fill(0);
      peakTimerRef.current = new Array(BAR_COUNT).fill(0);
    }

    let sweepAngle = 0;

    const render = () => {
      animationId = requestAnimationFrame(render);

      const dpr = window.devicePixelRatio || 1;
      const width = canvas.clientWidth;
      const ch = height;

      if (canvas.width !== width * dpr || canvas.height !== ch * dpr) {
        canvas.width = width * dpr;
        canvas.height = ch * dpr;
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      // Deep phosphor background with trail decay
      ctx.fillStyle = 'rgba(8, 10, 8, 0.42)';
      ctx.fillRect(0, 0, width, ch);

      const isPlaying = mandateAudio.getState().isPlaying;

      if (isPlaying) {
        mandateAudio.getFrequencyData(rawFreqBuffer);
        mandateAudio.getTimeDomainData(rawTimeBuffer);
      } else {
        // Resting synthetic heartbeat pulse when paused
        const t = Date.now() * 0.0025;
        for (let i = 0; i < rawFreqBuffer.length; i++) {
          const wave = Math.sin(t + i * 0.18) * 14 + 10;
          rawFreqBuffer[i] = Math.max(0, wave);
          rawTimeBuffer[i] = 128 + Math.sin(t * 1.5 + i * 0.1) * 3;
        }
      }

      // Compute logarithmic / octave-spaced bands for high visual musicality
      const octaveBands = new Array(BAR_COUNT).fill(0);
      for (let i = 0; i < BAR_COUNT; i++) {
        // Logarithmic index interpolation across 128 bins
        const startIdx = Math.floor(Math.pow(i / BAR_COUNT, 2.2) * (rawFreqBuffer.length - 2));
        const endIdx = Math.max(
          startIdx + 1,
          Math.floor(Math.pow((i + 1) / BAR_COUNT, 2.2) * (rawFreqBuffer.length - 1))
        );

        let sum = 0;
        let count = 0;
        for (let j = startIdx; j <= endIdx && j < rawFreqBuffer.length; j++) {
          sum += rawFreqBuffer[j];
          count++;
        }
        octaveBands[i] = count > 0 ? sum / count : rawFreqBuffer[startIdx];
      }

      // Compute RMS & Peak metrics for HUD telemetry
      let sumSquares = 0;
      let maxVal = 0;
      for (let i = 0; i < octaveBands.length; i++) {
        const norm = octaveBands[i] / 255;
        sumSquares += norm * norm;
        if (norm > maxVal) maxVal = norm;
      }
      const rms = Math.sqrt(sumSquares / octaveBands.length);

      if (showMetrics && Math.random() < 0.15) {
        setMetrics({
          rms: Math.round(rms * 100),
          peak: Math.round(maxVal * 100),
          sub: Math.round(((octaveBands[0] + octaveBands[1]) / (2 * 255)) * 100),
          air: Math.round(((octaveBands[BAR_COUNT - 2] + octaveBands[BAR_COUNT - 1]) / (2 * 255)) * 100),
        });
      }

      if (mode === 'bars') {
        // --- 1. PRO SPECTRUM ANALYZER WITH LOGARITHMIC OCTAVES & PEAK CAPS ---
        const padding = 6;
        const availableWidth = width - padding * 2;
        const barWidth = Math.max(2, Math.floor(availableWidth / BAR_COUNT) - 2);
        const gap = (availableWidth - BAR_COUNT * barWidth) / (BAR_COUNT - 1);
        const maxHeight = ch - 14;

        // Baseline guideline
        ctx.strokeStyle = 'rgba(200, 255, 0, 0.18)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(padding, ch - 4);
        ctx.lineTo(width - padding, ch - 4);
        ctx.stroke();

        for (let i = 0; i < BAR_COUNT; i++) {
          const targetH = Math.max(3, (octaveBands[i] / 255) * maxHeight);

          // Fast attack, smooth spring release
          if (targetH > barHeightsRef.current[i]) {
            barHeightsRef.current[i] = targetH;
          } else {
            barHeightsRef.current[i] = Math.max(3, barHeightsRef.current[i] * 0.88);
          }

          const currentH = barHeightsRef.current[i];

          // Peak hold logic
          if (currentH > peakHoldRef.current[i]) {
            peakHoldRef.current[i] = currentH;
            peakTimerRef.current[i] = 14; // hold for 14 frames
          } else if (peakTimerRef.current[i] > 0) {
            peakTimerRef.current[i]--;
          } else {
            peakHoldRef.current[i] = Math.max(3, peakHoldRef.current[i] - 1.2);
          }

          const x = padding + i * (barWidth + gap);
          const y = ch - currentH - 5;

          // Vertical gradient: Acid Lime -> Cyan -> White Apex
          const grad = ctx.createLinearGradient(0, ch - 4, 0, y);
          grad.addColorStop(0, 'rgba(200, 255, 0, 0.25)');
          grad.addColorStop(0.55, '#c8ff00');
          grad.addColorStop(0.85, '#00ffcc');
          grad.addColorStop(1, '#ffffff');

          ctx.fillStyle = grad;
          ctx.fillRect(x, y, barWidth, currentH);

          // Subtle reflection below baseline
          ctx.fillStyle = 'rgba(200, 255, 0, 0.08)';
          ctx.fillRect(x, ch - 3, barWidth, Math.min(8, currentH * 0.25));

          // Peak cap element
          const peakY = ch - peakHoldRef.current[i] - 7;
          ctx.fillStyle = '#ffffff';
          ctx.fillRect(x, Math.max(3, peakY), barWidth, 1.5);
        }

      } else if (mode === 'oscilloscope') {
        // --- 2. VECTOR CRT OSCILLOSCOPE BEAM ---
        // Analog graticule grid
        ctx.strokeStyle = 'rgba(200, 255, 0, 0.07)';
        ctx.lineWidth = 0.5;
        const midY = ch / 2;

        // Horizontal graticule
        ctx.beginPath();
        ctx.moveTo(0, midY);
        ctx.lineTo(width, midY);
        ctx.moveTo(0, midY - ch * 0.25);
        ctx.lineTo(width, midY - ch * 0.25);
        ctx.moveTo(0, midY + ch * 0.25);
        ctx.lineTo(width, midY + ch * 0.25);
        ctx.stroke();

        // Vertical tick divisions
        for (let x = 0; x < width; x += 40) {
          ctx.beginPath();
          ctx.moveTo(x, midY - 4);
          ctx.lineTo(x, midY + 4);
          ctx.stroke();
        }

        // Phosphor beam glow pass
        ctx.save();
        ctx.lineWidth = 3.5;
        ctx.strokeStyle = 'rgba(200, 255, 0, 0.25)';
        ctx.shadowColor = '#c8ff00';
        ctx.shadowBlur = 10;
        ctx.beginPath();

        const sliceWidth = width / rawTimeBuffer.length;
        let x = 0;
        for (let i = 0; i < rawTimeBuffer.length; i++) {
          const v = rawTimeBuffer[i] / 128.0;
          const y = (v * ch) / 2;
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
          x += sliceWidth;
        }
        ctx.stroke();

        // Crisp central laser core
        ctx.lineWidth = 1.5;
        ctx.strokeStyle = '#ffffff';
        ctx.shadowBlur = 0;
        ctx.stroke();
        ctx.restore();

      } else if (mode === 'radar') {
        // --- 3. SONAR RADIAL FREQUENCY SCOPE ---
        const cx = width / 2;
        const cy = ch / 2;
        const maxRadius = Math.min(cx, cy) - 6;

        // Concentric radar range rings
        ctx.strokeStyle = 'rgba(200, 255, 0, 0.12)';
        ctx.lineWidth = 1;
        [0.35, 0.65, 1.0].forEach((r) => {
          ctx.beginPath();
          ctx.arc(cx, cy, maxRadius * r, 0, Math.PI * 2);
          ctx.stroke();
        });

        // Crosshairs with reticle center
        ctx.beginPath();
        ctx.moveTo(cx - maxRadius, cy);
        ctx.lineTo(cx + maxRadius, cy);
        ctx.moveTo(cx, cy - maxRadius);
        ctx.lineTo(cx, cy + maxRadius);
        ctx.stroke();

        // Radial frequency spokes
        const spokes = 36;
        const angleStep = (Math.PI * 2) / spokes;
        ctx.lineWidth = 2;

        for (let i = 0; i < spokes; i++) {
          const angle = i * angleStep;
          const val = octaveBands[i % BAR_COUNT] / 255;
          const rayLen = maxRadius * 0.28 + val * maxRadius * 0.72;

          const x1 = cx + Math.cos(angle) * (maxRadius * 0.2);
          const y1 = cy + Math.sin(angle) * (maxRadius * 0.2);
          const x2 = cx + Math.cos(angle) * rayLen;
          const y2 = cy + Math.sin(angle) * rayLen;

          const grad = ctx.createLinearGradient(x1, y1, x2, y2);
          grad.addColorStop(0, 'rgba(200, 255, 0, 0.4)');
          grad.addColorStop(0.7, '#c8ff00');
          grad.addColorStop(1, '#ffffff');

          ctx.strokeStyle = grad;
          ctx.beginPath();
          ctx.moveTo(x1, y1);
          ctx.lineTo(x2, y2);
          ctx.stroke();
        }

        // Radar rotating scan line
        if (isPlaying) {
          sweepAngle = (sweepAngle + 0.04) % (Math.PI * 2);
          ctx.save();
          ctx.strokeStyle = 'rgba(0, 255, 204, 0.6)';
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(sweepAngle) * maxRadius, cy + Math.sin(sweepAngle) * maxRadius);
          ctx.stroke();
          ctx.restore();
        }
      }

      ctx.restore();
    };

    render();

    return () => {
      cancelAnimationFrame(animationId);
    };
  }, [mode, height, showMetrics]);

  return (
    <div className={`mandate-vis-wrapper ${className}`}>
      <canvas
        ref={canvasRef}
        style={{ width: '100%', height: `${height}px`, display: 'block' }}
      />

      {interactive && onModeChange && (
        <div className="mandate-vis-mode-overlay">
          {(['bars', 'oscilloscope', 'radar'] as VisualizerMode[]).map((m) => (
            <button
              key={m}
              type="button"
              className={`vis-mode-tag ${mode === m ? 'vis-mode-tag--active' : ''}`}
              onClick={() => onModeChange(m)}
            >
              {m === 'bars' ? 'SPECTRUM' : m === 'oscilloscope' ? 'WAVE' : 'SONAR'}
            </button>
          ))}
        </div>
      )}

      {showMetrics && (
        <div className="mandate-vis-metrics" aria-hidden="true">
          <span className="vis-metric">
            <span className="vis-metric-lbl">SUB:</span> {metrics.sub}%
          </span>
          <span className="vis-metric">
            <span className="vis-metric-lbl">RMS:</span> {metrics.rms}%
          </span>
          <span className="vis-metric">
            <span className="vis-metric-lbl">PEAK:</span> {metrics.peak}%
          </span>
          <span className="vis-metric">
            <span className="vis-metric-lbl">AIR:</span> {metrics.air}%
          </span>
        </div>
      )}
    </div>
  );
}
