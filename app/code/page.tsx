import type { Metadata } from 'next';
import { CodeAppStore } from '../../src/components/code/CodeAppStore';
import './code.css';

export const metadata: Metadata = {
  title: 'HEAV3NS-CODE — Sovereign AI Coding Cockpit for macOS',
  description:
    'A local-first native AppKit coding agent for the tight coding loop. Fast context, reviewable recovery, and pilot-in-command execution.',
  openGraph: {
    title: 'HEAV3NS-CODE — Sovereign AI Coding Cockpit for macOS',
    description:
      'Your cockpit for the tight coding loop. Local-first AI agent for macOS with AppKit multi-window UI and CLI engine.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HEAV3NS-CODE — Sovereign AI Coding Cockpit for macOS',
    description:
      'A local-first native AppKit coding agent for the tight coding loop. Fast context, reviewable recovery, and pilot-in-command execution.',
  },
};

export default function CodePage() {
  return <CodeAppStore />;
}
