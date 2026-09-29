import { Suspense } from 'react';
import type { Metadata } from 'next';
import CommerceApp from './CommerceApp';
import './commerce.css';
export const metadata: Metadata = {
  title: 'Circulation — HEAV3NS',
  description: 'The HEAV3NS catalog and publishing workspace.',
};
export default function CommercePage() {
  return (
    <Suspense fallback={<main className="commerce-loading">Opening the store…</main>}>
      <CommerceApp />
    </Suspense>
  );
}
