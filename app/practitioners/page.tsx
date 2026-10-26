import type { Metadata } from 'next';
import { PractitionerClient } from '../../src/components/practitioners/PractitionerClient';
import '../governance/governance.css';

export const metadata: Metadata = {
  title: 'Practitioner Sovereignty & Autonomy Covenant | HEAV3NS',
  description:
    'Constitutional charter of practitioner participation and creative autonomy under Executive Commission 001. Voluntary embodiment, creative independence without mimicking the founder, zero surrender of artistic agency, and negative arbitration protections.',
  openGraph: {
    title: 'Practitioner Sovereignty & Autonomy Covenant — HEAV3NS',
    description:
      'Constitutional charter of practitioner participation and creative autonomy under Executive Commission 001.',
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
    title: 'Practitioner Sovereignty & Autonomy Covenant — HEAV3NS',
    description:
      'Constitutional charter of practitioner participation and creative autonomy under Executive Commission 001.',
    images: ['/images/egg-founder.jpg'],
  },
};

export default function PractitionersPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'HEAV3NS Practitioner Sovereignty & Autonomy Covenant',
    description:
      'Constitutional charter of practitioner participation and creative autonomy under Executive Commission 001.',
    publisher: {
      '@type': 'Organization',
      name: 'HEAV3NS',
      url: 'https://heav3ns.com',
    },
    mainEntity: {
      '@type': 'DigitalDocument',
      name: 'HEAV3NS Practitioner Sovereignty Covenant',
      encodingFormat: 'text/html',
      author: {
        '@type': 'Person',
        name: 'Egg',
        jobTitle: 'Founder, Principal Artist and Producer',
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <PractitionerClient />
    </>
  );
}
