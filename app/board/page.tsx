import type { Metadata } from 'next';
import { BoardDirectoryClient } from '../../src/components/board/BoardDirectoryClient';
import './board.css';

export const metadata: Metadata = {
  title: 'Board of Directors & Operational Leadership — HEAV3NS',
  description:
    'Authorized operational leadership directory of HEAV3NS and their delegated responsibilities. Inaugural member: MAJO (María José de la Cruz), Executive Chair.',
  openGraph: {
    title: 'Board of Directors & Operational Leadership — HEAV3NS',
    description:
      'Authorized operational leadership directory of HEAV3NS and their delegated responsibilities. Inaugural member: MAJO (María José de la Cruz), Executive Chair.',
    siteName: 'HEAV3NS',
    type: 'website',
    images: [
      {
        url: '/images/majo-avatar.png',
        width: 1254,
        height: 1254,
        alt: 'MAJO — Executive Chair, HEAV3NS Board of Directors',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Board of Directors & Operational Leadership — HEAV3NS',
    description:
      'Authorized operational leadership directory of HEAV3NS and their delegated responsibilities. Inaugural member: MAJO (María José de la Cruz), Executive Chair.',
    images: ['/images/majo-avatar.png'],
  },
};

export default function BoardPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'HEAV3NS Board of Directors',
    description:
      'The authorized operational leadership of HEAV3NS and their delegated responsibilities.',
    publisher: {
      '@type': 'Organization',
      name: 'HEAV3NS',
      url: 'https://heav3ns.com',
      logo: 'https://heav3ns.com/images/heav3ns_relic_sigil.jpg',
    },
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Egg',
          item: {
            '@type': 'Person',
            name: 'Egg',
            alternateName: 'Egg',
            jobTitle: 'Founder, Principal Artist and Producer',
            worksFor: {
              '@type': 'Organization',
              name: 'HEAV3NS',
            },
            image: 'https://heav3ns.com/images/egg-founder.jpg',
            url: 'https://heav3ns.com/board/egg',
          },
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'MAJO (María José de la Cruz)',
          item: {
            '@type': 'Person',
            name: 'María José de la Cruz',
            alternateName: 'MAJO',
            jobTitle: 'Executive Chair',
            worksFor: {
              '@type': 'Organization',
              name: 'HEAV3NS',
            },
            image: 'https://heav3ns.com/images/majo-avatar.png',
            url: 'https://heav3ns.com/board/majo',
          },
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
      <BoardDirectoryClient />
    </>
  );
}
