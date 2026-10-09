import type { Metadata } from 'next';
import { AMENDMENT_II } from '../../../src/domain/amendments';
import { StandaloneAmendmentClient } from '../../../src/components/amendments/StandaloneAmendmentClient';

export const metadata: Metadata = {
  title: 'Amendment II: The Doctrine of Manifested Agency — HEAV3NS',
  description:
    'HEAV3NS Amendment II: The Doctrine of Manifested Agency. Final Convergence October 9, 2026.',
  openGraph: {
    title: 'Amendment II: The Doctrine of Manifested Agency — HEAV3NS',
    description:
      'HEAV3NS Amendment II: The Doctrine of Manifested Agency. Final Convergence October 9, 2026.',
    siteName: 'HEAV3NS',
    type: 'article',
  },
};

export default function Amendment2Page() {
  return <StandaloneAmendmentClient amendment={AMENDMENT_II} />;
}
