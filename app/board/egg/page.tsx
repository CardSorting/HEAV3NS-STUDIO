import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBoardMember } from '../../../src/domain/board';
import { BoardMemberBiography } from '../../../src/components/board/BoardMemberBiography';
import '../majo/biography.css';

export const metadata: Metadata = {
  title: 'Egg — Founder, Principal Artist & Producer | HEAV3NS Board of Directors',
  description:
    'Official institutional biography and founding authority dossier for Egg, Founder, Principal Artist and Producer of HEAV3NS. Architecture of the philosophy-governed model, production primacy, application delivery, and practitioner autonomy under Executive Commission 001.',
  openGraph: {
    title: 'Egg — Founder, Principal Artist & Producer | HEAV3NS',
    description:
      'Official institutional biography and founding authority dossier for Egg, Founder, Principal Artist and Producer of HEAV3NS.',
    siteName: 'HEAV3NS',
    type: 'profile',
    images: [
      {
        url: '/images/egg-founder.jpg',
        width: 1024,
        height: 1024,
        alt: 'Official editorial portrait of Egg, Founder, Principal Artist and Producer of HEAV3NS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Egg — Founder, Principal Artist & Producer | HEAV3NS',
    description:
      'Official institutional biography and founding authority dossier for Egg, Founder, Principal Artist and Producer of HEAV3NS.',
    images: ['/images/egg-founder.jpg'],
  },
};

export default function EggBoardMemberPage() {
  const member = getBoardMember('egg');

  if (!member) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: `${member.fullName} (${member.publicIdentity}) — Founder, Principal Artist & Producer`,
    mainEntity: {
      '@type': 'Person',
      name: member.fullName,
      alternateName: member.publicIdentity,
      jobTitle: member.institutionalRole,
      worksFor: {
        '@type': 'Organization',
        name: 'HEAV3NS',
        url: 'https://heav3ns.com',
      },
      description: member.briefBiography,
      image: 'https://heav3ns.com/images/egg-founder.jpg',
      url: 'https://heav3ns.com/board/egg',
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <BoardMemberBiography member={member} />
    </>
  );
}
