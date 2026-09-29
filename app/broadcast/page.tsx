import type { Metadata } from 'next';
import { BroadcastScreen } from '../../src/components/motion/BroadcastScreen';
import './broadcast.css';

export const metadata: Metadata = {
  title: 'Horizon Acquisition — HEAV3NS Broadcast',
  description: 'A field transmission from Utah. The HEAV3NS motion system in one continuous score.',
};

export default async function BroadcastPage({ searchParams }: { searchParams: Promise<{ frame?: string; capture?: string; brand?: string }> }) {
  const query = await searchParams;
  return <BroadcastScreen portrait={query.frame === 'portrait'} capture={query.capture === '1'} showBrand={query.brand !== '0'} />;
}
