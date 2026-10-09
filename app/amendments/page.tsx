import type { Metadata } from 'next';
import { AmendmentsPageClient } from '../../src/components/amendments/AmendmentsPageClient';

export const metadata: Metadata = {
  title: 'Institutional Amendments (I, II & III) — HEAV3NS Experimental Media Lab',
  description:
    'Institutional Amendments I, II & III adopted into HEAV3NS doctrine: Concentrated Gravity, Manifested Agency, and Institutional Identity.',
  openGraph: {
    title: 'Institutional Amendments (I, II & III) — HEAV3NS Experimental Media Lab',
    description:
      'Institutional Amendments I, II & III adopted into HEAV3NS doctrine: Concentrated Gravity, Manifested Agency, and Institutional Identity.',
    siteName: 'HEAV3NS',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Amendments (I, II & III) — HEAV3NS',
    description:
      'Institutional Amendments I, II & III adopted into HEAV3NS doctrine: Concentrated Gravity, Manifested Agency, and Institutional Identity.',
  },
};

export default function AmendmentsPage() {
  return <AmendmentsPageClient />;
}
