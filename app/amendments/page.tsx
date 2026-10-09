import type { Metadata } from 'next';
import { AmendmentsPageClient } from '../../src/components/amendments/AmendmentsPageClient';

export const metadata: Metadata = {
  title: 'Institutional Amendments — HEAV3NS Experimental Media Lab',
  description:
    'Institutional Amendments I & II adopted into HEAV3NS doctrine: The Rebellion Against Concentrated Gravity and The Doctrine of Manifested Agency.',
  openGraph: {
    title: 'Institutional Amendments — HEAV3NS Experimental Media Lab',
    description:
      'Institutional Amendments I & II adopted into HEAV3NS doctrine: The Rebellion Against Concentrated Gravity and The Doctrine of Manifested Agency.',
    siteName: 'HEAV3NS',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Amendments — HEAV3NS',
    description:
      'Institutional Amendments I & II adopted into HEAV3NS doctrine: The Rebellion Against Concentrated Gravity and The Doctrine of Manifested Agency.',
  },
};

export default function AmendmentsPage() {
  return <AmendmentsPageClient />;
}
