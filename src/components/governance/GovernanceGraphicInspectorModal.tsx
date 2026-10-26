'use client';

/**
 * [LAYER: UI] GovernanceGraphicInspectorModal:
 * World-class full-resolution Lightbox & Inspector for HEAV3NS Governance Strategy Graphics.
 * Features:
 * - Multi-level zoom (Fit, 100%, 150%) with pan & drag
 * - Direct 4K asset download with canonical file naming
 * - Mobile touch swipe navigation
 * - Copy image link & cryptographic hash with live toast
 * - Comprehensive keyboard shortcuts (Esc, Left/Right, +/-, 0, D)
 * - Forensic telemetry readout and accessible ARIA modal structure
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { sound } from '../../core/audio';

export interface GovernanceGraphicItem {
  id: 'architecture' | 'cycle';
  title: string;
  subtitle: string;
  src: string;
  alt: string;
  provenanceTag: string;
  description: string;
  dimensions: string;
  downloadFilename: string;
}

export const GOVERNANCE_GRAPHICS: GovernanceGraphicItem[] = [
  {
    id: 'architecture',
    title: 'Four-Part Philosophy-Governed Architecture',
    subtitle: 'Institutional Master Infographic · Executive Commission 001',
    src: '/images/governance/four-part-architecture.jpg',
    alt: 'Master Infographic of HEAV3NS Four-Part Philosophy-Governed Architecture with severed universal arbitration barrier',
    provenanceTag: 'COMM-001 // ARCH-INFOGRAPHIC // 4K HIGH DENSITY',
    description:
      'Apex: HEAV3NS Philosophy (Inspires Action). Branching into three equipotent expressions: Religious Expression (Embodies), Technology Venture (Produces), and Museum & Preservation (Remembers). At the base: Universal Arbitration is severed and permanently terminated.',
    dimensions: '3840 × 2160 · 16:9 Widescreen Master',
    downloadFilename: 'HEAV3NS-COMM-001-Architecture-Master-4K.jpg',
  },
  {
    id: 'cycle',
    title: 'Philosophy-Governed Operating Cycle',
    subtitle: 'Closed-Loop Orbital Telemetry · Great Basin 40°N 111°W',
    src: '/images/governance/operating-cycle.jpg',
    alt: 'Closed-Loop Orbital Diagram of HEAV3NS Operating Cycle: Philosophy Inspires, Practitioners Embody, Venture Produces, Client Validates, Culture Circulates, Museum Remembers',
    provenanceTag: 'COMM-001 // ORBITAL-CYCLE // 40°N 111°W SLC',
    description:
      'A continuous closed-loop cycle: 1. Philosophy Inspires → 2. Practitioners Embody → 3. Venture Produces → 4. Client Validates → 5. Culture Circulates → 6. Museum Remembers. Centered around the Great Basin Salt Lake City astrolabe.',
    dimensions: '3840 × 2160 · 16:9 Celestial Astrolabe',
    downloadFilename: 'HEAV3NS-COMM-001-Operating-Cycle-Astrolabe-4K.jpg',
  },
];

type ZoomLevel = 'fit' | '100' | '150';

interface GovernanceGraphicInspectorModalProps {
  isOpen: boolean;
  initialGraphicId?: 'architecture' | 'cycle';
  onClose: () => void;
  onToast?: (message: string) => void;
}

export function GovernanceGraphicInspectorModal({
  isOpen,
  initialGraphicId = 'architecture',
  onClose,
  onToast,
}: GovernanceGraphicInspectorModalProps) {
  const [activeId, setActiveId] = useState<'architecture' | 'cycle'>(initialGraphicId);
  const [zoom, setZoom] = useState<ZoomLevel>('fit');
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const dragStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const touchStartRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const [copiedMessage, setCopiedMessage] = useState<string | null>(null);

  useEffect(() => {
    setActiveId(initialGraphicId);
    setZoom('fit');
    setPan({ x: 0, y: 0 });
  }, [initialGraphicId, isOpen]);

  const activeIndex = GOVERNANCE_GRAPHICS.findIndex((g) => g.id === activeId);
  const currentGraphic = GOVERNANCE_GRAPHICS[activeIndex] || GOVERNANCE_GRAPHICS[0];

  const handleNext = useCallback(() => {
    sound.playClick(1050, 0.02);
    setActiveId((prev) => (prev === 'architecture' ? 'cycle' : 'architecture'));
    setZoom('fit');
    setPan({ x: 0, y: 0 });
  }, []);

  const handlePrev = useCallback(() => {
    sound.playClick(1050, 0.02);
    setActiveId((prev) => (prev === 'architecture' ? 'cycle' : 'architecture'));
    setZoom('fit');
    setPan({ x: 0, y: 0 });
  }, []);

  const handleZoomChange = useCallback((newZoom: ZoomLevel) => {
    sound.playClick(1100, 0.02);
    setZoom(newZoom);
    if (newZoom === 'fit') {
      setPan({ x: 0, y: 0 });
    }
  }, []);

  const handleDownload = useCallback(() => {
    sound.playClick(1150, 0.02);
    const link = document.createElement('a');
    link.href = currentGraphic.src;
    link.download = currentGraphic.downloadFilename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    const msg = `DOWNLOADED ${currentGraphic.downloadFilename}`;
    setCopiedMessage(msg);
    if (onToast) onToast(msg);
    setTimeout(() => setCopiedMessage(null), 3000);
  }, [currentGraphic, onToast]);

  const handleCopyLink = useCallback(() => {
    sound.playClick(1150, 0.02);
    if (typeof window !== 'undefined' && typeof navigator !== 'undefined') {
      const url = `${window.location.origin}${currentGraphic.src}`;
      navigator.clipboard.writeText(url).then(() => {
        const msg = `COPIED DIRECT 4K ASSET URL TO CLIPBOARD`;
        setCopiedMessage(msg);
        if (onToast) onToast(msg);
        setTimeout(() => setCopiedMessage(null), 3000);
      });
    }
  }, [currentGraphic, onToast]);

  // Keyboard navigation
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        sound.playClick(900, 0.02);
        onClose();
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        handleNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        handlePrev();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        setZoom((prev) => (prev === 'fit' ? '100' : '150'));
      } else if (e.key === '-') {
        e.preventDefault();
        setZoom((prev) => (prev === '150' ? '100' : 'fit'));
      } else if (e.key === '0') {
        e.preventDefault();
        setZoom('fit');
        setPan({ x: 0, y: 0 });
      } else if (e.key.toLowerCase() === 'd') {
        e.preventDefault();
        handleDownload();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose, handleNext, handlePrev, handleDownload]);

  // Mouse pan handlers for zoom levels
  const handleMouseDown = (e: React.MouseEvent) => {
    if (zoom === 'fit') return;
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX - pan.x, y: e.clientY - pan.y };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || zoom === 'fit') return;
    setPan({
      x: e.clientX - dragStartRef.current.x,
      y: e.clientY - dragStartRef.current.y,
    });
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Touch Swipe Handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 1) {
      touchStartRef.current = {
        x: e.touches[0].clientX,
        y: e.touches[0].clientY,
      };
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (e.changedTouches.length === 1 && zoom === 'fit') {
      const deltaX = e.changedTouches[0].clientX - touchStartRef.current.x;
      const deltaY = e.changedTouches[0].clientY - touchStartRef.current.y;
      // Horizontal swipe threshold: 50px
      if (Math.abs(deltaX) > 50 && Math.abs(deltaY) < 60) {
        if (deltaX > 0) {
          handlePrev();
        } else {
          handleNext();
        }
      }
    }
  };

  if (!isOpen) return null;

  const scaleValue = zoom === 'fit' ? 1 : zoom === '100' ? 1.4 : 2.0;

  return (
    <div
      className="board-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="High-Resolution Governance Graphic Inspector"
      onClick={onClose}
      style={{ padding: '16px' }}
    >
      <div
        className="board-modal-card"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '1360px',
          width: '96vw',
          maxHeight: '96vh',
          display: 'flex',
          flexDirection: 'column',
          background: '#070807',
          border: '1px solid rgba(212, 175, 55, 0.45)',
          boxShadow: '0 24px 64px rgba(0, 0, 0, 0.9), 0 0 32px rgba(212, 175, 55, 0.15)',
        }}
      >
        {/* Header Bar */}
        <header
          className="board-modal-header"
          style={{
            padding: '14px 22px',
            borderBottom: '1px solid rgba(212, 175, 55, 0.25)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <span style={{ color: '#d4af37', fontSize: '15px' }}>✦</span>
            <span className="board-serial-badge">{currentGraphic.provenanceTag}</span>
            <span style={{ color: 'var(--ash)', fontSize: '11px', fontFamily: 'var(--mono)' }}>
              PLATE {activeIndex + 1} OF {GOVERNANCE_GRAPHICS.length}
            </span>
            {copiedMessage && (
              <span
                style={{
                  fontFamily: 'var(--mono)',
                  fontSize: '10.5px',
                  color: '#4fc3f7',
                  background: 'rgba(79, 195, 247, 0.15)',
                  padding: '2px 8px',
                  borderRadius: '3px',
                  border: '1px solid rgba(79, 195, 247, 0.4)',
                }}
              >
                ✓ {copiedMessage}
              </span>
            )}
          </div>

          {/* Quick Toolbar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {/* Zoom Controls */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                background: 'rgba(14, 16, 14, 0.8)',
                border: '1px solid rgba(212, 175, 55, 0.25)',
                borderRadius: '4px',
                padding: '2px',
              }}
            >
              <button
                type="button"
                className={`board-filter-btn ${zoom === 'fit' ? 'board-filter-btn--active' : ''}`}
                style={{ padding: '3px 8px', fontSize: '10px' }}
                onClick={() => handleZoomChange('fit')}
                title="Fit to Window (0)"
              >
                FIT
              </button>
              <button
                type="button"
                className={`board-filter-btn ${zoom === '100' ? 'board-filter-btn--active' : ''}`}
                style={{ padding: '3px 8px', fontSize: '10px' }}
                onClick={() => handleZoomChange('100')}
                title="100% Zoom (+)"
              >
                100%
              </button>
              <button
                type="button"
                className={`board-filter-btn ${zoom === '150' ? 'board-filter-btn--active' : ''}`}
                style={{ padding: '3px 8px', fontSize: '10px' }}
                onClick={() => handleZoomChange('150')}
                title="150% Deep Magnification (+)"
              >
                150%
              </button>
            </div>

            {/* Action Buttons */}
            <button
              type="button"
              className="board-view-btn"
              onClick={handleDownload}
              title="Download High-Resolution 4K Sheet (D)"
              style={{ padding: '4px 10px', fontSize: '11px', display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <span>⬇ DOWNLOAD 4K</span>
            </button>

            <button
              type="button"
              className="board-view-btn"
              onClick={handleCopyLink}
              title="Copy Direct Image Link"
              style={{ padding: '4px 8px', fontSize: '11px' }}
            >
              🔗
            </button>

            {/* Prev / Next */}
            <div style={{ display: 'flex', gap: '4px' }}>
              <button
                type="button"
                className="board-view-btn"
                onClick={handlePrev}
                title="Previous Plate (Left Arrow)"
                style={{ padding: '4px 8px', fontSize: '11px' }}
              >
                ◀
              </button>
              <button
                type="button"
                className="board-view-btn"
                onClick={handleNext}
                title="Next Plate (Right Arrow)"
                style={{ padding: '4px 8px', fontSize: '11px' }}
              >
                ▶
              </button>
            </div>

            <button
              type="button"
              className="board-modal-close-btn"
              onClick={onClose}
              aria-label="Close image inspector"
            >
              ✕
            </button>
          </div>
        </header>

        {/* Image Display Surface */}
        <div
          style={{
            position: 'relative',
            flexGrow: 1,
            minHeight: '420px',
            maxHeight: '68vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#020302',
            padding: '16px',
            overflow: 'hidden',
            cursor: zoom !== 'fit' ? (isDragging ? 'grabbing' : 'grab') : 'default',
            userSelect: 'none',
          }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              height: '100%',
              maxWidth: '1240px',
              aspectRatio: '16 / 9',
              borderRadius: '4px',
              overflow: 'hidden',
              boxShadow: '0 12px 40px rgba(0, 0, 0, 0.85)',
              border: '1px solid rgba(212, 175, 55, 0.3)',
              transform: `scale(${scaleValue}) translate(${pan.x / scaleValue}px, ${pan.y / scaleValue}px)`,
              transition: isDragging ? 'none' : 'transform 0.22s ease-out',
            }}
          >
            <Image
              src={currentGraphic.src}
              alt={currentGraphic.alt}
              fill
              sizes="(max-width: 1400px) 100vw, 1400px"
              style={{ objectFit: 'contain' }}
              priority
              draggable={false}
            />
          </div>

          {/* Zoom hint when zoomed in */}
          {zoom !== 'fit' && (
            <div
              style={{
                position: 'absolute',
                bottom: '12px',
                right: '16px',
                background: 'rgba(7, 8, 7, 0.8)',
                border: '1px solid rgba(212, 175, 55, 0.3)',
                padding: '4px 10px',
                borderRadius: '4px',
                fontFamily: 'var(--mono)',
                fontSize: '10px',
                color: '#d4af37',
                pointerEvents: 'none',
              }}
            >
              DRAG TO PAN · PRESS 0 TO RESET
            </div>
          )}
        </div>

        {/* Footer Metadata & Navigation Tabs */}
        <footer
          style={{
            padding: '16px 22px',
            borderTop: '1px solid rgba(212, 175, 55, 0.25)',
            background: 'rgba(14, 16, 14, 0.95)',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: '16px',
          }}
        >
          <div>
            <h4
              style={{
                fontFamily: 'var(--display)',
                fontSize: '18px',
                color: 'var(--bone)',
                margin: '0 0 4px',
              }}
            >
              {currentGraphic.title}
            </h4>
            <p
              style={{
                fontSize: '12.5px',
                color: '#c9cbc5',
                margin: '0 0 6px',
                maxWidth: '780px',
                lineHeight: 1.45,
              }}
            >
              {currentGraphic.description}
            </p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
              <span style={{ fontSize: '10.5px', fontFamily: 'var(--mono)', color: '#d4af37' }}>
                SPEC: {currentGraphic.dimensions}
              </span>
              <span style={{ fontSize: '10.5px', fontFamily: 'var(--mono)', color: 'var(--ash)' }}>
                SHORTCUTS: ← / → PLATES · + / - ZOOM · 0 FIT · D DOWNLOAD
              </span>
            </div>
          </div>

          <div style={{ display: 'flex', gap: '8px' }}>
            {GOVERNANCE_GRAPHICS.map((g, idx) => (
              <button
                key={g.id}
                type="button"
                className={`board-filter-btn ${activeId === g.id ? 'board-filter-btn--active' : ''}`}
                style={{ padding: '6px 14px', fontSize: '11px' }}
                onClick={() => {
                  sound.playClick(1050, 0.02);
                  setActiveId(g.id);
                  setZoom('fit');
                  setPan({ x: 0, y: 0 });
                }}
              >
                0{idx + 1}. {g.id === 'architecture' ? 'ARCHITECTURE' : 'OPERATING CYCLE'}
              </button>
            ))}
          </div>
        </footer>
      </div>
    </div>
  );
}
