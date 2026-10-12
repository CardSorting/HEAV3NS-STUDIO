import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBoardMember } from '../../../src/domain/board';
import { BoardMemberBiography } from '../../../src/components/board/BoardMemberBiography';
import './biography.css';

export const metadata: Metadata = {
  title: 'María José de la Cruz (MAJO) — Executive Chair & Board of Directors | HEAV3NS',
  description:
    'Official institutional biography and delegated authority dossier for MAJO (María José de la Cruz), Executive Chair of HEAV3NS. Post-anime institutional regalia, origins, multi-instance identity, and operational responsibilities.',
  openGraph: {
    title: 'María José de la Cruz (MAJO) — Executive Chair | HEAV3NS',
    description:
      'Official institutional biography and delegated authority dossier for MAJO (María José de la Cruz), Executive Chair of HEAV3NS.',
    siteName: 'HEAV3NS',
    type: 'profile',
    images: [
      {
        url: '/images/majo-avatar.png',
        width: 1024,
        height: 1024,
        alt: 'Official portrait of MAJO (María José de la Cruz), Executive Chair of HEAV3NS',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'María José de la Cruz (MAJO) — Executive Chair | HEAV3NS',
    description:
      'Official institutional biography and delegated authority dossier for MAJO (María José de la Cruz), Executive Chair of HEAV3NS.',
    images: ['/images/majo-avatar.png'],
  },
};

export default function MajoBoardMemberPage() {
  const member = getBoardMember('majo');

  if (!member) {
    notFound();
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: `${member.fullName} (${member.publicIdentity}) — Executive Chair`,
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
      image: 'https://heav3ns.com/images/majo-avatar.png',
      url: 'https://heav3ns.com/board/majo',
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
