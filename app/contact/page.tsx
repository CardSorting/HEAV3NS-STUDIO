import type { Metadata } from 'next';
import { ContactClient } from './ContactClient';
import './contact.css';

export const metadata: Metadata = {
  title: 'Contact — HEAV3NS Experimental Media Lab',
  description:
    'Direct communication channels for HEAV3NS. Operational inquiries, research collaborations, physical artifacts, and open systems.',
  openGraph: {
    title: 'Contact — HEAV3NS Experimental Media Lab',
    description:
      'Direct communication channels for HEAV3NS. Connect with the lab via contact@heav3ns.com and hello@heav3ns.com.',
    type: 'website',
  },
  twitter: {
    card: 'summary',
    title: 'Contact — HEAV3NS Experimental Media Lab',
    description:
      'Direct communication channels for HEAV3NS. Connect with the lab via contact@heav3ns.com and hello@heav3ns.com.',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
