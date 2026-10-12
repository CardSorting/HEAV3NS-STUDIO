import type { Metadata } from 'next';
import ResearchPage, { metadata as researchMetadata } from '../research/page';

export const metadata: Metadata = {
  ...researchMetadata,
  title: 'Research Papers — HEAV3NS Working Papers Series',
};

export default function PapersPage() {
  return <ResearchPage />;
}
