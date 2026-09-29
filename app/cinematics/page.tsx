import type { Metadata } from 'next';
import { Cinematics } from '../../src/components/cinematics/Cinematics';
import './cinematics.css';

export const metadata: Metadata = {
  title: 'Cinematics — HEAV3NS',
  description: 'Watch the HEAV3NS cinematics. Begin with GALX EMERGES, then discover The Emergence: the founder’s story.',
  openGraph: { title: 'Cinematics — HEAV3NS', description: 'Two films. One beginning. Watch the intro and the founder’s story.', type: 'website' },
};

export default function CinematicsPage() { return <Cinematics />; }
