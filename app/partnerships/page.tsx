import type { Metadata } from 'next';
import { CharterPageClient } from '../../src/components/charter/CharterPageClient';

export const metadata: Metadata = {
  title: 'Institutional Partnerships Policy — HEAV3NS Experimental Media Lab',
  description:
    'Official HEAV3NS policy for Sponsors, Patrons, and Commercial Partners: financial support does not confer curatorial authority, commercial transparency, and artistic independence.',
  openGraph: {
    title: 'Institutional Partnerships Policy — HEAV3NS Experimental Media Lab',
    description:
      'Official HEAV3NS policy for Sponsors, Patrons, and Commercial Partners: financial support does not confer curatorial authority, commercial transparency, and artistic independence.',
    siteName: 'HEAV3NS',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Institutional Partnerships Policy — HEAV3NS',
    description:
      'Official HEAV3NS policy for Sponsors, Patrons, and Commercial Partners: financial support does not confer curatorial authority, commercial transparency, and artistic independence.',
  },
};

export default function PartnershipsPage() {
  return (
    <CharterPageClient
      initialCategory="partnerships"
      navActiveDoc="partnerships"
      customTitle="INSTITUTIONAL PARTNERSHIPS POLICY"
      customSubtitle="COMMERCIAL INDEPENDENCE, SPONSOR GUIDELINES & BRAND SOVEREIGNTY"
      personaBriefing={{
        badge: "PARTNERSHIPS BRIEFING // ARTICLE VII, VI, X",
        headline: "Financial support does not confer curatorial authority.",
        text: "Sponsors, patrons, and commercial partners respect the institution's artistic independence. HEAV3NS provides transparent contractual obligations without allowing commercial interference into artistic selection, ideological posture, or independent commentary.",
        keyAxiom: "Financial support does not confer curatorial authority. Agreed commercial benefits and obligations shall be fulfilled transparently.",
        focusArticleId: "article-7-sponsors-patrons-and-commercial-partners",
      }}
    />
  );
}
