import type { Metadata } from 'next';
import { AMENDMENT_I } from '../../../src/domain/amendments';
import { StandaloneAmendmentClient } from '../../../src/components/amendments/StandaloneAmendmentClient';

export const metadata: Metadata = {
  title: 'Amendment I: The Rebellion Against Concentrated Gravity — HEAV3NS',
  description:
    'HEAV3NS Institutional Amendment I: The Rebellion Against Concentrated Gravity. Adopted into Institutional Doctrine October 9, 2026.',
  openGraph: {
    title: 'Amendment I: The Rebellion Against Concentrated Gravity — HEAV3NS',
    description:
      'HEAV3NS Institutional Amendment I: The Rebellion Against Concentrated Gravity. Adopted into Institutional Doctrine October 9, 2026.',
    siteName: 'HEAV3NS',
    type: 'article',
  },
};

export default function Amendment1Page() {
  return <StandaloneAmendmentClient amendment={AMENDMENT_I} />;
}
