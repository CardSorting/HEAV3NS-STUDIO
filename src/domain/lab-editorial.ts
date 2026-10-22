/** Curated homepage feed. Keep excerpts short and link each item to its canonical page. */
export interface LabEditorialItem {
  id: string;
  category: string;
  date: string;
  dateTime: string;
  serial?: string;
  title: string;
  dek: string;
  summary: string;
  href: string;
  readingTime?: string;
  featured?: boolean;
}

export const LAB_EDITORIAL_ITEMS: readonly LabEditorialItem[] = [
  {
    id: 'brocwin-environment',
    category: 'FEATURED RESEARCH',
    date: '11 October 2026',
    dateTime: '2026-10-11',
    serial: 'WP-002',
    title: 'BROCWIN: The Environment as an Executable Artifact',
    dek: 'Browser-hosted execution of a legacy Windows MMO client through a synthetic compatibility runtime.',
    summary:
      'A curatorial and technical monograph on software preservation, bounded compatibility, and the conditions that make historical software accessible.',
    href: '/research#wp-002',
    readingTime: '14 min read',
    featured: true,
  },
  {
    id: 'code-v020-release',
    category: 'PRODUCT UPDATE',
    date: 'October 2026',
    dateTime: '2026-10',
    title: 'HEAV3NS-CODE v0.2.0',
    dek: 'Native Sparkle OTA, dynamic release mirroring, and Swarm Radar.',
    summary:
      'The latest release brings signed background updates, release verification, and a global network activity view.',
    href: '/code#changelog',
  },
  {
    id: 'intent-driven-development',
    category: 'WORKING PAPER',
    date: '10 October 2026',
    dateTime: '2026-10-10',
    serial: 'WP-001',
    title: 'Intent-Driven Development',
    dek: 'Computational fabrication, contracts, and the artistic use of HEAV3NS-CODE.',
    summary:
      'A proposed practice for directing agent systems through successive transformations, with executable contracts and evidence shaping the output.',
    href: '/research#wp-001',
    readingTime: '8 min read',
  },
];
