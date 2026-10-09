import type { Metadata } from 'next';
import { AMENDMENT_III } from '../../../src/domain/amendments';
import { StandaloneAmendmentClient } from '../../../src/components/amendments/StandaloneAmendmentClient';

export const metadata: Metadata = {
  title: 'Amendment III: The Integrity of Institutional Identity — HEAV3NS',
  description:
    'HEAV3NS Amendment III: The Integrity of Institutional Identity. Revised Governing Text October 9, 2026. Codifying authentic provenance, permissible inheritance, and institutional sovereignty.',
  openGraph: {
    title: 'Amendment III: The Integrity of Institutional Identity — HEAV3NS',
    description:
      'HEAV3NS Amendment III: The Integrity of Institutional Identity. Revised Governing Text October 9, 2026.',
    siteName: 'HEAV3NS',
    type: 'article',
  },
};

export default function Amendment3Page() {
  return <StandaloneAmendmentClient amendment={AMENDMENT_III} />;
}
