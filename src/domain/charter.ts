/** [LAYER: DOMAIN] Canonical metadata and ratified text for HEAV3NS Charter of Public Participation and Curatorial Conduct. */

export type CharterCategory = 'partnerships' | 'artist-policy' | 'conduct';

export interface CharterArticle {
  id: string;
  roman: string;
  title: string;
  shortLabel: string;
  tag: string;
  category: CharterCategory;
  paragraphs: string[];
  listItems?: string[];
  paragraphsAfter?: string[];
  keyAxiom?: string;
  closingNote?: string;
  keywords: string[];
}

export interface CharterData {
  id: string;
  serial: string;
  title: string;
  subtitle: string;
  leadThesis: string;
  date: string;
  status: string;
  classification: string;
  readingTimeMinutes: number;
  wordCount: number;
  summary: string;
  axiom: string;
  preamble: {
    paragraphs: string[];
    axiom: string;
  };
  articles: CharterArticle[];
  covenant: {
    title: string;
    paragraphs: string[];
    keyAxioms: string[];
    closingThesis: string;
    finalDeclaration: string[];
    signoff: string;
  };
}

export const CHARTER_ARTICLES: CharterArticle[] = [
  {
    id: 'article-1-freedom-of-artistic-expression',
    roman: 'I',
    title: 'Freedom of Artistic Expression',
    shortLabel: 'Artistic Expression',
    tag: 'ARTIST POLICY',
    category: 'artist-policy',
    keywords: [
      'expression',
      'freedom',
      'artistic',
      'creation',
      'authorship',
      'ai',
      'artificial intelligence',
      'creativity',
      'disagreement',
      'curatorial selection',
      'endorsement',
    ],
    paragraphs: [
      'Participants may create, present, and interpret work through their chosen artistic methods.',
      'No participant is required to adopt HEAV3NS’s philosophy concerning authorship, artificial intelligence, human creativity, or cultural production.',
      'Artistic disagreement is permitted.',
    ],
    keyAxiom:
      'Freedom of expression does not create an automatic right to exhibition, publication, or institutional endorsement.',
    closingNote: 'All works remain subject to curatorial selection.',
  },
  {
    id: 'article-2-curatorial-sovereignty',
    roman: 'II',
    title: 'Curatorial Sovereignty',
    shortLabel: 'Curatorial Sovereignty',
    tag: 'CURATORIAL AUTHORITY',
    category: 'artist-policy',
    keywords: [
      'curatorial',
      'sovereignty',
      'authority',
      'exhibitions',
      'publications',
      'screenings',
      'selection',
      'themes',
      'attribution',
      'provenance',
      'loyalty test',
    ],
    paragraphs: [
      'HEAV3NS retains authority over its exhibitions, publications, screenings, showcases, and institutional programs.',
      'Curatorial authority may:',
    ],
    listItems: [
      'Select or decline submitted works.',
      'Determine exhibition themes, formats, and presentation requirements.',
      'Establish conditions for participation.',
      'Require accurate attribution and provenance.',
      'Decline participation inconsistent with the program’s curatorial purpose.',
      'Suspend or withdraw participation when material obligations are violated.',
    ],
    closingNote: 'Selection is not an ideological loyalty test.',
    keyAxiom:
      'The institution has the right to determine what it presents without claiming authority over what others may create.',
  },
  {
    id: 'article-3-respect-for-participants',
    roman: 'III',
    title: 'Respect for Participants',
    shortLabel: 'Respect & Safety',
    tag: 'CONDUCT & SAFETY',
    category: 'conduct',
    keywords: [
      'respect',
      'safety',
      'dignity',
      'harassment',
      'threats',
      'abuse',
      'discrimination',
      'disruption',
      'interference',
      'retaliation',
      'criticism',
      'satire',
    ],
    paragraphs: [
      'Participants shall respect the personal safety, dignity, and ability of others to participate.',
      'The following conduct is prohibited:',
    ],
    listItems: [
      'Threats, harassment, intimidation, or targeted abuse.',
      'Discriminatory mistreatment of participants.',
      'Deliberate disruption of exhibitions, screenings, or public programs.',
      'Unauthorized interference with another participant’s work.',
      'Repeated unwanted contact after a clear request to stop.',
      'Retaliation against individuals for raising legitimate concerns.',
    ],
    closingNote:
      'Disagreement, criticism, satire, and rejection of artistic ideas do not by themselves constitute misconduct.',
  },
  {
    id: 'article-4-integrity-of-works-and-provenance',
    roman: 'IV',
    title: 'Integrity of Works and Provenance',
    shortLabel: 'Provenance & Integrity',
    tag: 'ARTIST POLICY & PROVENANCE',
    category: 'artist-policy',
    keywords: [
      'provenance',
      'integrity',
      'origin',
      'ownership',
      'permissions',
      'production history',
      'human contributions',
      'computational processes',
      'authorship',
      'attribution',
      'falsification',
    ],
    paragraphs: [
      'Participants shall not knowingly misrepresent the origin, ownership, permissions, or production history of works submitted to HEAV3NS.',
      'Where relevant to an exhibition, accurate documentation may include human contributions, computational processes, collaborative authorship, and material production methods.',
      'Participants retain their own artistic philosophies and legitimate rights.',
    ],
    keyAxiom: 'Provenance is a historical record, not a test of artistic worth.',
    closingNote:
      'HEAV3NS shall not falsify or conceal the documented history of a work to improve its public reception.',
  },
  {
    id: 'article-5-exhibition-and-venue-conduct',
    roman: 'V',
    title: 'Exhibition and Venue Conduct',
    shortLabel: 'Venue & Operations',
    tag: 'VENUE CONDUCT',
    category: 'conduct',
    keywords: [
      'venue',
      'exhibition',
      'conduct',
      'access',
      'capacity',
      'safety',
      'installation',
      'handling',
      'preservation',
      'photography',
      'recording',
      'accessibility',
      'damage',
    ],
    paragraphs: [
      'Participants shall observe the practical conditions established for each program.',
      'These may include:',
    ],
    listItems: [
      'Venue access, capacity, and safety requirements.',
      'Installation and equipment restrictions.',
      'Artwork handling and preservation procedures.',
      'Photography, recording, and documentation permissions.',
      'Scheduled presentation and removal arrangements.',
      'Accessibility and reasonable accommodation procedures.',
    ],
    closingNote:
      'Participants shall not damage, alter, remove, or interfere with works or installations without authorization.',
  },
  {
    id: 'article-6-media-and-public-representation',
    roman: 'VI',
    title: 'Media and Public Representation',
    shortLabel: 'Media & Voice',
    tag: 'MEDIA & REPRESENTATION',
    category: 'partnerships',
    keywords: [
      'media',
      'representation',
      'spokesperson',
      'curator',
      'statements',
      'announcements',
      'sponsorship commitments',
      'partnerships',
      'endorsement',
      'philosophy',
    ],
    paragraphs: [
      'Participation in HEAV3NS does not authorize an individual to represent themselves as an institutional officer, curator, spokesperson, or authorized agent.',
      'Artists may discuss their own work and experiences freely.',
      'Official statements, institutional announcements, sponsorship commitments, and media partnerships require authorization from the appropriate HEAV3NS office.',
      'Participation does not imply endorsement of every statement or activity of the institution.',
      'HEAV3NS shall likewise avoid falsely presenting an artist as endorsing its founding philosophy.',
    ],
    keyAxiom:
      'Participation does not imply endorsement of every statement or activity of the institution.',
  },
  {
    id: 'article-7-sponsors-patrons-and-commercial-partners',
    roman: 'VII',
    title: 'Sponsors, Patrons, and Commercial Partners',
    shortLabel: 'Partnerships & Sponsors',
    tag: 'PARTNERSHIPS POLICY',
    category: 'partnerships',
    keywords: [
      'sponsors',
      'patrons',
      'commercial partners',
      'partnerships',
      'financial support',
      'curatorial authority',
      'artistic independence',
      'commercial',
      'branding',
      'sponsorship',
      'ideological',
      'transparent',
    ],
    paragraphs: [
      'Financial support does not confer curatorial authority.',
      'Sponsors, patrons, and partners shall respect the institution’s artistic independence.',
      'Commercial participants may not:',
    ],
    listItems: [
      'Demand favorable artistic coverage as a condition of support.',
      'Alter works without the artist’s authorization.',
      'Claim institutional endorsement beyond agreed terms.',
      'Impose unrelated ideological requirements on participating artists.',
      'Use HEAV3NS branding or media assets outside agreed permissions.',
    ],
    closingNote:
      'Agreed commercial benefits and obligations shall be fulfilled transparently.',
    keyAxiom:
      'Financial support does not confer curatorial authority. Sponsors, patrons, and partners shall respect the institution’s artistic independence.',
  },
  {
    id: 'article-8-public-dialogue-and-criticism',
    roman: 'VIII',
    title: 'Public Dialogue and Criticism',
    shortLabel: 'Dialogue & Debate',
    tag: 'PUBLIC DIALOGUE',
    category: 'conduct',
    keywords: [
      'dialogue',
      'criticism',
      'debate',
      'question',
      'rejection',
      'audience',
      'approval',
      'harassment',
      'obstruction',
      'commandeer',
    ],
    paragraphs: [
      'Participants may question, criticize, reject, or debate works and institutional decisions.',
      'No participant is required to defend their artistic practice in public discussion.',
      'No audience member is required to express approval.',
      'However, public dialogue must not be used to threaten, harass, obstruct, or deliberately prevent others from participating.',
    ],
    keyAxiom: 'The right to disagree does not include the right to commandeer the exhibition.',
  },
  {
    id: 'article-9-access-suspension-and-removal',
    roman: 'IX',
    title: 'Access, Suspension, and Removal',
    shortLabel: 'Access & Suspension',
    tag: 'GOVERNANCE & ENFORCEMENT',
    category: 'conduct',
    keywords: [
      'access',
      'suspension',
      'revocation',
      'removal',
      'violations',
      'safety',
      'disruption',
      'conditions',
      'correction',
      'notice',
      'proportionate',
      'expression',
    ],
    paragraphs: [
      'HEAV3NS reserves the authority to decline, suspend, or revoke participation in its programs.',
      'Access restrictions may be imposed for:',
    ],
    listItems: [
      'Material violations of this charter.',
      'Threats to participant or venue safety.',
      'Unauthorized interference with works or programming.',
      'Deliberate misrepresentation of institutional authority.',
      'Serious breaches of agreed exhibition or partnership conditions.',
      'Repeated disruption after clear notice.',
    ],
    paragraphsAfter: [
      'Where appropriate, HEAV3NS may communicate the concern and allow correction.',
      'For serious or immediate safety concerns, access may be suspended without advance warning.',
      'Decisions shall be proportionate, documented when material, and made by the responsible institutional authority.',
    ],
    keyAxiom:
      'Removal concerns access to HEAV3NS programming. It does not constitute a judgment on an individual’s right to create or express themselves elsewhere.',
  },
  {
    id: 'article-10-authority-and-accountability',
    roman: 'X',
    title: 'Authority and Accountability',
    shortLabel: 'Authority & Recourse',
    tag: 'INSTITUTIONAL ACCOUNTABILITY',
    category: 'conduct',
    keywords: [
      'authority',
      'accountability',
      'curatorial authority',
      'media chair',
      'event operators',
      'delegated',
      'agents',
      'exclusion',
      'permanent bans',
      'reconsideration',
      'standards',
      'pretext',
    ],
    paragraphs: [
      'Curatorial authority governs artistic selection and presentation.',
      'The Media Chair governs approved distribution, communications, and media partnerships.',
      'Event operators enforce venue and program requirements within their delegated authority.',
      'Agents may carry out approved operational instructions but shall not independently invent new grounds for exclusion.',
      'Material restrictions and permanent participation bans require authorization from the appropriate institutional authority.',
      'Participants may request clarification or reconsideration of an access decision through the institution’s designated contact.',
      'HEAV3NS shall apply its standards consistently and shall not use conduct enforcement as a pretext for suppressing ordinary artistic disagreement.',
    ],
    keyAxiom:
      'HEAV3NS shall apply its standards consistently and shall not use conduct enforcement as a pretext for suppressing ordinary artistic disagreement.',
  },
];

export const CHARTER_DATA: CharterData = {
  id: 'charter-for-participants',
  serial: 'HEAV3NS-DOC-003',
  title: 'Charter of Public Participation and Curatorial Conduct',
  subtitle: 'PARTNERSHIPS & ARTIST POLICY',
  leadThesis:
    'The work is present. Participation is voluntary. Access is conditional upon conduct.',
  date: 'October 2026',
  status: 'Adopted Institutional Policy',
  classification: 'SOVEREIGN GOVERNANCE // BINDING CHARTER',
  readingTimeMinutes: 4,
  wordCount: 960,
  summary:
    'The official charter governing artist rights, curatorial sovereignty, commercial partnerships, venue conduct, and institutional accountability across all HEAV3NS programs.',
  axiom:
    'THE WORK IS PRESENT. THE ENCOUNTER IS VOLUNTARY. THE INTERPRETATION IS FREE. THE CONDITIONS OF PARTICIPATION ARE BINDING.',
  preamble: {
    paragraphs: [
      'HEAV3NS is an independent cultural media institution dedicated to publishing, exhibiting, convening, distributing, and preserving creative work.',
      'We welcome artists, audiences, curators, patrons, exhibitors, and cultural partners whose practices and perspectives may differ from our own.',
      'Our founding principles govern the institution. Participants are not required to adopt them.',
      'However, participation in HEAV3NS programming is subject to the following conditions.',
    ],
    axiom: 'The institution shall remain open to interpretation, but not to disorder.',
  },
  articles: CHARTER_ARTICLES,
  covenant: {
    title: 'The Institutional Covenant',
    paragraphs: [
      'HEAV3NS offers a place for creative work to become present.',
      'We do not demand your allegiance.',
      'We do not prescribe your interpretation.',
      'We do not require you to share our founding philosophy.',
      'In return, participation requires respect for the people, works, spaces, permissions, and commitments that make the encounter possible.',
    ],
    keyAxioms: [
      'You are free to disagree.',
      'You are not free to destroy the conditions under which others participate.',
    ],
    closingThesis:
      'The institution retains the authority to curate its programs and protect their integrity.',
    finalDeclaration: [
      'THE WORK IS PRESENT.',
      'THE ENCOUNTER IS VOLUNTARY.',
      'THE INTERPRETATION IS FREE.',
      'THE CONDITIONS OF PARTICIPATION ARE BINDING.',
    ],
    signoff: 'WE ARE ALL BENEATH THE HEAV3NS.',
  },
};

export const CHARTER_CATEGORIES = [
  {
    id: 'all',
    label: 'ALL ARTICLES',
    description: 'Complete 10-article charter and institutional covenant',
    count: 10,
  },
  {
    id: 'partnerships',
    label: 'PARTNERSHIPS & SPONSORS',
    description: 'Sponsors, patrons, commercial partners & media representation (Articles VII, VI, X)',
    count: 3,
  },
  {
    id: 'artist-policy',
    label: 'ARTIST POLICY',
    description: 'Artistic expression, curatorial sovereignty & provenance (Articles I, II, IV, VI, IX)',
    count: 5,
  },
  {
    id: 'conduct',
    label: 'CONDUCT & ACCESS',
    description: 'Participant respect, venue rules, public dialogue & suspension (Articles III, V, VIII, IX, X)',
    count: 5,
  },
] as const;

export function searchCharter(query: string): CharterArticle[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return CHARTER_ARTICLES;

  return CHARTER_ARTICLES.filter((article) => {
    return (
      article.title.toLowerCase().includes(clean) ||
      article.tag.toLowerCase().includes(clean) ||
      (article.keyAxiom && article.keyAxiom.toLowerCase().includes(clean)) ||
      (article.closingNote && article.closingNote.toLowerCase().includes(clean)) ||
      article.paragraphs.some((p) => p.toLowerCase().includes(clean)) ||
      (article.listItems && article.listItems.some((li) => li.toLowerCase().includes(clean))) ||
      article.keywords.some((k) => k.toLowerCase().includes(clean))
    );
  });
}

export function getArticlesByCategory(category: string): CharterArticle[] {
  if (category === 'all') return CHARTER_ARTICLES;
  if (category === 'partnerships') {
    return CHARTER_ARTICLES.filter((a) =>
      ['article-7-sponsors-patrons-and-commercial-partners', 'article-6-media-and-public-representation', 'article-10-authority-and-accountability'].includes(a.id)
    );
  }
  if (category === 'artist-policy') {
    return CHARTER_ARTICLES.filter((a) =>
      [
        'article-1-freedom-of-artistic-expression',
        'article-2-curatorial-sovereignty',
        'article-4-integrity-of-works-and-provenance',
        'article-6-media-and-public-representation',
        'article-9-access-suspension-and-removal',
      ].includes(a.id)
    );
  }
  if (category === 'conduct') {
    return CHARTER_ARTICLES.filter((a) =>
      [
        'article-3-respect-for-participants',
        'article-5-exhibition-and-venue-conduct',
        'article-8-public-dialogue-and-criticism',
        'article-9-access-suspension-and-removal',
        'article-10-authority-and-accountability',
      ].includes(a.id)
    );
  }
  return CHARTER_ARTICLES;
}
