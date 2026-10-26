import type { Metadata } from 'next';
import { AgenticPractitionerClient } from '../../../src/components/practitioners/AgenticPractitionerClient';
import '../../governance/governance.css';

export const metadata: Metadata = {
  title: 'Agentic Practitioner Protocol & Autonomous Alignment Matrix | HEAV3NS',
  description:
    'Constitutional alignment protocol and operational covenants for artificial intelligence agents, LLMs, and autonomous subagents operating within HEAV3NS under Executive Commission 001. Evidence discipline, founder shield, and rejection of automated gatekeeping.',
  openGraph: {
    title: 'Agentic Practitioner Protocol — HEAV3NS',
    description:
      'Constitutional alignment protocol and operational covenants for AI agents operating within HEAV3NS.',
    siteName: 'HEAV3NS',
    type: 'website',
    images: [
      {
        url: '/images/governance/four-part-architecture.jpg',
        width: 1200,
        height: 675,
        alt: 'HEAV3NS Agentic Practitioner Protocol Matrix',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Agentic Practitioner Protocol — HEAV3NS',
    description:
      'Constitutional alignment protocol and operational covenants for AI agents operating within HEAV3NS.',
    images: ['/images/governance/four-part-architecture.jpg'],
  },
};

export default function AgenticPractitionersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'TechArticle',
    headline: 'HEAV3NS Agentic Practitioner Protocol & Autonomous Alignment Matrix',
    description:
      'Constitutional alignment protocol and operational covenants for artificial intelligence agents operating within HEAV3NS under Executive Commission 001.',
    publisher: {
      '@type': 'Organization',
      name: 'HEAV3NS',
      url: 'https://heav3ns.com',
    },
    about: {
      '@type': 'SoftwareApplication',
      name: 'HEAV3NS Agentic Runtime Specification',
      applicationCategory: 'DeveloperApplication',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <AgenticPractitionerClient />
    </>
  );
}
