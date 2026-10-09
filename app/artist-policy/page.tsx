import type { Metadata } from 'next';
import { CharterPageClient } from '../../src/components/charter/CharterPageClient';

export const metadata: Metadata = {
  title: 'Artist Policy & Curatorial Conduct — HEAV3NS Experimental Media Lab',
  description:
    'Official HEAV3NS Artist Policy: Freedom of artistic expression, curatorial sovereignty, integrity of works and provenance, media representation, and participant rights.',
  openGraph: {
    title: 'Artist Policy & Curatorial Conduct — HEAV3NS Experimental Media Lab',
    description:
      'Official HEAV3NS Artist Policy: Freedom of artistic expression, curatorial sovereignty, integrity of works and provenance, media representation, and participant rights.',
    siteName: 'HEAV3NS',
    type: 'article',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Artist Policy & Curatorial Conduct — HEAV3NS',
    description:
      'Official HEAV3NS Artist Policy: Freedom of artistic expression, curatorial sovereignty, integrity of works and provenance, media representation, and participant rights.',
  },
};

export default function ArtistPolicyPage() {
  return (
    <CharterPageClient
      initialCategory="artist-policy"
      navActiveDoc="artist-policy"
      customTitle="INSTITUTIONAL ARTIST POLICY"
      customSubtitle="FREEDOM OF EXPRESSION, CURATORIAL SOVEREIGNTY & DOCUMENTED PROVENANCE"
      personaBriefing={{
        badge: "ARTIST & PARTICIPANT BRIEFING // ARTICLES I, II, IV, VI, IX",
        headline: "You are free to create. Provenance is history, not a test of artistic worth.",
        text: "Participants create and interpret work through their chosen artistic methods without adopting institutional philosophy concerning AI, authorship, or cultural production. Provenance remains an inspectable record of human, computational, and material history.",
        keyAxiom: "The institution has the right to determine what it presents without claiming authority over what others may create.",
        focusArticleId: "article-1-freedom-of-artistic-expression",
      }}
    />
  );
}
