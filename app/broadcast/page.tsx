'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { BroadcastScreen } from '../../src/components/motion/BroadcastScreen';
import './broadcast.css';

function BroadcastView() {
  const searchParams = useSearchParams();
  const frame = searchParams.get('frame');
  const capture = searchParams.get('capture');
  const brand = searchParams.get('brand');
  return (
    <BroadcastScreen
      portrait={frame === 'portrait'}
      capture={capture === '1'}
      showBrand={brand !== '0'}
    />
  );
}

export default function BroadcastPage() {
  return (
    <Suspense fallback={null}>
      <BroadcastView />
    </Suspense>
  );
}
