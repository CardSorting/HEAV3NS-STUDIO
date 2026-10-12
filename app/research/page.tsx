import type { Metadata } from 'next';
import { ResearchPageClient } from '../../src/components/research/ResearchPageClient';
import { INTENT_DRIVEN_DEVELOPMENT_PAPER } from '../../src/domain/research-papers';

export const metadata: Metadata = {
  title: 'Intent-Driven Development — HEAV3NS Research & Working Papers',
  description:
    'Working Paper 1.0: Computational Fabrication, Contracts, and the Artistic Use of HEAV3NS-CODE. A formal thesis on intent-driven development, the pressure molding analogy, and behavioral contracts.',
  keywords: [
    'intent-driven development',
    'computational fabrication',
    'agent systems',
    'artistic instruments',
    'executable contracts',
    'provenance',
    'HEAV3NS-CODE',
    'research papers',
    'HEAV3NS',
  ],
  openGraph: {
    title: 'Intent-Driven Development: Computational Fabrication & Contracts — HEAV3NS',
    description:
      'Working Paper 1.0: Computational Fabrication, Contracts, and the Artistic Use of HEAV3NS-CODE. The proposed cycle: Repository → Prompt → Heat → Prompt → Heat → Mold → Output.',
    siteName: 'HEAV3NS Experimental Media Lab',
    type: 'article',
    url: 'https://heav3ns.com/research',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Intent-Driven Development — HEAV3NS Research',
    description:
      'Computational Fabrication, Contracts, and the Artistic Use of HEAV3NS-CODE. Working Paper 1.0.',
  },
};

export default function ResearchPage() {
  const paper = INTENT_DRIVEN_DEVELOPMENT_PAPER;

  // Schema.org ScholarlyArticle JSON-LD for academic indexing
  const scholarlyArticleSchema = {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    headline: `${paper.title}: ${paper.subtitle}`,
    name: paper.title,
    alternateName: paper.subtitle,
    description: paper.abstract,
    datePublished: '2026-10-10',
    inLanguage: 'en',
    author: [
      {
        '@type': 'Organization',
        name: 'HEAV3NS Experimental Media Lab',
        url: 'https://heav3ns.com',
      },
      {
        '@type': 'Person',
        name: 'Founding Custodian',
      },
    ],
    publisher: {
      '@type': 'Organization',
      name: 'HEAV3NS Experimental Media Lab',
      url: 'https://heav3ns.com',
    },
    url: 'https://heav3ns.com/research',
    keywords: paper.keywords.join(', '),
    articleBody: paper.abstract,
    about: [
      { '@type': 'Thing', name: 'Intent-Driven Development' },
      { '@type': 'Thing', name: 'Computational Fabrication' },
      { '@type': 'Thing', name: 'Agent Systems' },
      { '@type': 'Thing', name: 'Executable Contracts' },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(scholarlyArticleSchema) }}
      />
      <ResearchPageClient />
    </>
  );
}
