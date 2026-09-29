'use client';

import { useRef } from 'react';
import { HORIZON_PHASES } from '../../domain/motion';
import { useMotionSequence } from './useMotionSequence';
import './motion.css';

export function HorizonSequence({ broadcast = false, showBrand = true }: { broadcast?: boolean; showBrand?: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const { prepared, still, stopped, replay } = useMotionSequence(root);

  return (
    <div className={`h3-sequence ${broadcast ? 'h3-sequence--broadcast' : ''}`} ref={root} data-sequence-ready={prepared} data-brand={showBrand}>
      <div className="h3-carrier">
        <span className="h3-carrier__origin">UTAH, EARTH <span>40°45′ N &nbsp; 111°53′ W</span></span>
        <span className="h3-carrier__line" aria-hidden="true" />
        <span className="h3-carrier__channel">TRANSMISSION 001</span>
      </div>
      <h1 className="h3-ident" aria-label={showBrand ? 'HEAV3NS' : 'Horizon acquisition'}>
        {showBrand ? 'HEAV3NS'.split('').map((glyph, index) => (
          <span className="h3-ident__mask" key={index} aria-hidden="true">
            <span className={`h3-ident__glyph ${glyph === '3' ? 'h3-ident__glyph--signal' : ''}`}>{glyph}</span>
          </span>
        )) : <span className="h3-unmarked" aria-hidden="true"><i /><i /><i /></span>}
      </h1>
      <figure className="h3-landscape">
        <div className="h3-landscape__window">
          <img className="h3-landscape__image" src="/images/utah_salt_marker.webp" width="1376" height="768" fetchPriority="high" alt="An acid-yellow survey marker on Utah salt flats, with mountains and power lines crossing the open horizon." />
          <div className="h3-shutter h3-shutter--top" aria-hidden="true" />
          <div className="h3-shutter h3-shutter--bottom" aria-hidden="true" />
          <div className="h3-survey" aria-hidden="true"><span>ACQUIRING</span></div>
          <div className="h3-landscape__note"><span>FIELD STUDY / 001</span><span>HIGH DESERT, UTAH</span></div>
          {['nw', 'ne', 'sw', 'se'].map(corner => <svg key={corner} className={`h3-registration h3-registration--${corner}`} width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" aria-hidden="true"><path d="M12 0v24M0 12h24" /></svg>)}
          <div className="h3-landscape__axis" aria-hidden="true"><span>−</span><span>+</span></div>
        </div>
        <figcaption className="h3-caption">
          <span className="h3-caption__source">H3—001 <span>/</span> AN EXERCISE IN OBSERVATION</span>
          <span className="h3-caption__state" aria-label={showBrand ? 'HEAV3NS online' : 'Field registered'}>
            <span className="h3-signal-mark" aria-hidden="true"><i /><i /><i /></span>
            <span className="h3-phase-stack" aria-hidden="true">{HORIZON_PHASES.map((phase, index) => <span className="h3-phase" key={phase.label}>{!showBrand && index === 3 ? 'FIELD REGISTERED' : phase.label}</span>)}</span>
          </span>
        </figcaption>
      </figure>
      <div className="h3-sequence__tail">
        <span className="h3-sequence__edition">EST. AGAIN / 2026</span>
        <div className="h3-progress" aria-hidden="true"><span className="h3-progress__fill" /></div>
        {still ? <span className="h3-replay h3-replay--still">STILL FRAME</span> : <button className="h3-replay" type="button" onClick={replay} disabled={stopped || !prepared} aria-label="Replay opening sequence">
          <svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden="true"><path d="M3 5a5.5 5.5 0 1 1-1 4M3 1v4h4" /></svg>REPLAY SIGNAL
        </button>}
      </div>
    </div>
  );
}
