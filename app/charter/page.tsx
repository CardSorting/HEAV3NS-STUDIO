import type { Metadata } from 'next';
import { CharterPageClient } from '../../src/components/charter/CharterPageClient';

export const metadata: Metadata = {
  title: 'Charter of Public Participation & Curatorial Conduct — HEAV3NS',
  description:
    'Institutional Charter governing Partnerships and Artist Policy across HEAV3NS: freedom of expression, curatorial sovereignty, commercial partner independence, and participant conduct.',
  openGraph: {
    title: 'Charter of Public Participation & Curatorial Conduct — HEAV3NS Experimental Media Lab',
    description:
      'Institutional Charter governing Partnerships and Artist Policy across HEAV3NS: freedom of expression, curatorial sovereignty, commercial partner independence, and participant conduct.',
    siteName: 'HEAV3NS',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Charter of Public Participation & Curatorial Conduct — HEAV3NS',
    description:
      'Institutional Charter governing Partnerships and Artist Policy across HEAV3NS: freedom of expression, curatorial sovereignty, commercial partner independence, and participant conduct.',
  },
};

export default function CharterPage() {
  return <CharterPageClient initialCategory="all" navActiveDoc="charter" />;
}
