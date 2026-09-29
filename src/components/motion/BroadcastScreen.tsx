'use client';

import { useState } from 'react';
import Link from 'next/link';
import { HorizonSequence } from './HorizonSequence';
import { MotionControl, MotionSystem, useMotionSystem } from './MotionSystem';

type BroadcastProps = { portrait: boolean; capture: boolean; showBrand: boolean };

export function BroadcastScreen(props: BroadcastProps) {
  return <MotionSystem><Broadcast {...props} /></MotionSystem>;
}

function Broadcast({ portrait, capture, showBrand }: BroadcastProps) {
  const [take, setTake] = useState(0);
  const { paused, reduced } = useMotionSystem();
  const frame = portrait ? 'portrait' : 'landscape';
  const markQuery = showBrand ? '' : '&brand=0';

  return (
    <main className={`broadcast-page ${capture ? 'broadcast-page--capture' : ''}`}>
      <header className="broadcast-toolbar">
        <Link href="/">BACK TO THE LAB</Link>
        <span>HORIZON ACQUISITION <span>/</span> 001</span>
        <MotionControl />
      </header>
      <div className={`broadcast-frame broadcast-frame--${frame}`}>
        <HorizonSequence key={`${frame}-${showBrand}-${take}`} broadcast showBrand={showBrand} />
      </div>
      <footer className="broadcast-controls">
        <nav aria-label="Broadcast format">
          <Link aria-current={!portrait ? 'page' : undefined} href={`/broadcast?frame=landscape${markQuery}`}>16:9</Link>
          <Link aria-current={portrait ? 'page' : undefined} href={`/broadcast?frame=portrait${markQuery}`}>9:16</Link>
          <Link aria-label={showBrand ? 'View without wordmark' : 'Show wordmark'} href={`/broadcast?frame=${frame}${showBrand ? '&brand=0' : ''}`}>{showBrand ? 'WITHOUT WORDMARK' : 'SHOW WORDMARK'}</Link>
        </nav>
        <button type="button" onClick={() => setTake(value => value + 1)} disabled={paused || reduced}>REPLAY TRANSMISSION</button>
      </footer>
    </main>
  );
}
