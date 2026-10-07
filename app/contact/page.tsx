import type { Metadata } from 'next';
import { ContactClient } from './ContactClient';
import './contact.css';

export const metadata: Metadata = {
  title: 'Contact & Social Hub — HEAV3NS Experimental Media Lab',
  description:
    'Direct communication channels and sovereign social hub for HEAV3NS. Connect via Discord swarm (discord.gg/ua5UUXZTyz), X (@HEAV3NSAI), and confidential mail mesh.',
  openGraph: {
    title: 'Contact & Sovereign Social Hub — HEAV3NS Experimental Media Lab',
    description:
      'Direct communication channels and live discourse frequencies for HEAV3NS. Connect via Discord community swarm, @HEAV3NSAI on X, and sovereign mail relay.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@HEAV3NSAI',
    creator: '@HEAV3NSAI',
    title: 'Contact & Social Hub — HEAV3NS Experimental Media Lab',
    description:
      'Connect with the HEAV3NS flight force across our Discord swarm (discord.gg/ua5UUXZTyz), official X frequency (@HEAV3NSAI), and sovereign inbound mail mesh.',
  },
};

export default function ContactPage() {
  return <ContactClient />;
}
