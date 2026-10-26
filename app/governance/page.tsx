import type { Metadata } from 'next';
import { GovernanceClient } from '../../src/components/governance/GovernanceClient';
import './governance.css';

export const metadata: Metadata = {
  title: 'Foundational Governance & Organizational Model — Executive Commission 001 | HEAV3NS',
  description:
    'Authoritative organizational definition and philosophy-governed model for HEAV3NS. Four-part architectural model (Philosophy, Religion, Venture, Museum), rejection of universal museum arbitration, practitioner autonomy, and founder production primacy under Executive Commission 001.',
  openGraph: {
    title: 'Foundational Governance & Organizational Model — HEAV3NS',
    description:
      'Authoritative organizational definition and philosophy-governed model for HEAV3NS under Executive Commission 001.',
    siteName: 'HEAV3NS',
    type: 'website',
    images: [
      {
        url: '/images/egg-founder.jpg',
        width: 1024,
        height: 1024,
        alt: 'Egg — Founder, Principal Artist and Producer, HEAV3NS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Foundational Governance & Organizational Model — HEAV3NS',
    description:
      'Authoritative organizational definition and philosophy-governed model for HEAV3NS under Executive Commission 001.',
    images: ['/images/egg-founder.jpg'],
  },
};

export default function GovernancePage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'HEAV3NS Foundational Governance & Organizational Model',
    description:
      'Authoritative organizational definition and philosophy-governed model for HEAV3NS under Executive Commission 001.',
    publisher: {
      '@type': 'Organization',
      name: 'HEAV3NS',
      url: 'https://heav3ns.com',
      logo: 'https://heav3ns.com/images/heav3ns_relic_sigil.jpg',
    },
    mainEntity: {
      '@type': 'Legislation',
      name: 'Executive Commission 001 — Revised: Foundational Organizational Definition and Establishment of a Philosophy-Governed Model',
      legislationIdentifier: 'COMM-2026-10-26-EXEC-001',
      dateCreated: '2026-10-26',
      author: [
        {
          '@type': 'Person',
          name: 'Egg',
          jobTitle: 'Founder, Principal Artist and Producer',
        },
        {
          '@type': 'Person',
          name: 'María José de la Cruz (MAJO)',
          jobTitle: 'Executive Chair',
        },
      ],
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <GovernanceClient />
    </>
  );
}
