import type { Metadata } from 'next';
import { MajoChatWrapper } from '../../src/components/majo/MajoChatWrapper';
import './majo.css';

export const metadata: Metadata = {
  title: 'MAJO — Synthetic Executive Chair & DevRel Cockpit | HEAV3NS',
  description:
    'AI-powered fictional synthetic resident of HEAV3NS and Leading Executive Chair. Grounded in the October 10, 2026 Modular Doctrine, powered natively by GLM-4.7-Flash on Cloudflare Workers AI edge.',
  openGraph: {
    title: 'MAJO — Synthetic Executive Chair & DevRel Cockpit | HEAV3NS',
    description:
      'AI-powered fictional synthetic resident of HEAV3NS. Explore artifacts, review executive continuity, and examine Whitecoat research dissent.',
    type: 'website',
    images: [
      {
        url: '/images/majo-avatar.png',
        width: 1024,
        height: 1024,
        alt: 'Tita María José de la Cruz — HEAV3NS Chief Archivist & Executive Chair',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'MAJO — Synthetic Executive Chair & DevRel Cockpit | HEAV3NS',
    description:
      'AI-powered fictional synthetic resident of HEAV3NS and Leading Executive Chair. Powered by GLM-4.7-Flash on Cloudflare Workers AI.',
    images: ['/images/majo-avatar.png'],
  },
};

export default function MajoPage() {
  return <MajoChatWrapper />;
}
