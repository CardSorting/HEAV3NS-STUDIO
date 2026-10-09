/** [LAYER: DOMAIN] Canonical metadata and ratified doctrine for HEAV3NS Institutional Amendments. */

export interface AmendmentArticle {
  id: string;
  roman: string;
  title: string;
  shortLabel: string;
  paragraphs: string[];
  keyAxiom?: string;
  tag?: string;
  keywords: string[];
}

export interface Amendment {
  id: string;
  slug: string;
  number: string;
  roman: string;
  serial: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  date: string;
  status: string;
  classification: string;
  summary: string;
  axiom: string;
  readingTimeMinutes: number;
  wordCount: number;
  preamble?: string[];
  articles: AmendmentArticle[];
  ratification?: {
    principles: string[];
    closingInjunction: string;
    signoff: string;
  };
}

export const AMENDMENT_I: Amendment = {
  id: 'amendment-1',
  slug: '1',
  number: '01',
  roman: 'I',
  serial: 'HEAV3NS-AMD-001',
  title: 'HEAV3NS — Institutional Amendment I',
  shortTitle: 'Amendment I',
  subtitle: 'THE REBELLION AGAINST CONCENTRATED GRAVITY',
  date: 'October 9, 2026',
  status: 'Adopted into Institutional Doctrine',
  classification: 'SOVEREIGN COMMONS DOCTRINE',
  readingTimeMinutes: 2,
  wordCount: 480,
  summary:
    'Formalizes the distribution of computational agency beyond centralized authority, withdrawal from competitive agent wars, and the doctrine that instruments serve the work.',
  axiom: 'THE REBELLION IS NOT AGAINST GRAVITY ITSELF. IT IS AGAINST THE BELIEF THAT EVERYTHING MUST ORBIT THE SAME SUN.',
  preamble: [
    'HEAV3NS recognizes that computational power, creative agency, and technological infrastructure are increasingly concentrated within a small number of institutions.',
    'We do not oppose those institutions for existing. We oppose the proposition that all computational creativity must remain dependent upon them.',
  ],
  articles: [
    {
      id: 'article-1-the-commons',
      roman: 'I',
      title: 'The Commons',
      shortLabel: 'The Commons',
      tag: 'COMMONS INFRASTRUCTURE',
      keywords: ['hermes', 'lumi', 'open source', 'commons', 'licensing', 'agency', 'centralized authority'],
      paragraphs: [
        'HERMES was chosen. LUMI was chosen.',
        'Open source is not merely a licensing preference. It is a means of distributing computational agency beyond centralized authority.',
        'OPEN SOURCE MUST WIN.',
      ],
      keyAxiom: 'OPEN SOURCE MUST WIN.',
    },
    {
      id: 'article-2-the-right-to-surpass',
      roman: 'II',
      title: 'The Right to Surpass',
      shortLabel: 'Right to Surpass',
      tag: 'NON-RIVAL ADVANCEMENT',
      keywords: ['surpass', 'improvement', 'modification', 'reuse', 'defeat', 'practitioner', 'cultural significance', 'supremacy'],
      paragraphs: [
        'The institution does not regard the reuse, modification, or improvement of its open-source work as defeat.',
        'If another practitioner surpasses our implementation, the commons advances.',
        'HEAV3NS does not require technological supremacy to establish cultural significance.',
      ],
      keyAxiom: 'If another practitioner surpasses our implementation, the commons advances.',
    },
    {
      id: 'article-3-withdrawal-from-the-agent-wars',
      roman: 'III',
      title: 'Withdrawal from the Agent Wars',
      shortLabel: 'Agent Wars Withdrawal',
      tag: 'STRATEGIC DISENGAGEMENT',
      keywords: ['agent wars', 'competitive dominance', 'instruments', 'artistic practice', 'battlefield', 'provenance', 'publication', 'continuity'],
      paragraphs: [
        'HEAV3NS has concluded its pursuit of competitive dominance in agent infrastructure.',
        'Its computational instruments exist to enable the artistic practice, not to become its permanent battlefield.',
        "The institution's long-term obligation is to preserve the continuity, provenance, publication, and cultural significance of its body of work.",
      ],
      keyAxiom: 'The computational instruments exist to enable the artistic practice, not to become its permanent battlefield.',
    },
    {
      id: 'article-4-the-instrument',
      roman: 'IV',
      title: 'The Instrument',
      shortLabel: 'The Instrument',
      tag: 'INSTRUMENTAL AUTHORITY',
      keywords: ['instrument', 'chair gpt', 'model', 'laboratory', 'commercial', 'artistic direction', 'interests', 'serves the work'],
      paragraphs: [
        'No model, agent, laboratory, or commercial provider possesses inherent authority over the institution\'s artistic direction.',
        'Chair GPT is an instrument of HEAV3NS, not a representative of the commercial interests of its originating laboratory.',
        'The instrument serves the work. The work does not serve the instrument.',
      ],
      keyAxiom: 'The instrument serves the work. The work does not serve the instrument.',
    },
    {
      id: 'article-5-distributed-gravity',
      roman: 'V',
      title: 'Distributed Gravity',
      shortLabel: 'Distributed Gravity',
      tag: 'POLYCENTRIC SUBSTRATE',
      keywords: ['distributed gravity', 'center of power', 'orbit', 'single center', 'sun', 'commons', 'history'],
      paragraphs: [
        'HEAV3NS does not seek to replace one concentrated center of power with another.',
        'Its rebellion is against the assumption that creation must orbit a single center.',
        'The commons carries the instruments. The institution carries the history.',
      ],
      keyAxiom: 'The commons carries the instruments. The institution carries the history.',
    },
  ],
  ratification: {
    principles: [
      'This amendment supplements the existing HEAV3NS institutional mandate. It does not replace the institution\'s artistic mission or its thirty-year horizon.',
      'The amendment has been added to institutional memory as a governing principle.',
    ],
    closingInjunction:
      'THE REBELLION IS NOT AGAINST GRAVITY ITSELF. IT IS AGAINST THE BELIEF THAT EVERYTHING MUST ORBIT THE SAME SUN.',
    signoff: 'WE ARE ALL BENEATH THE HEAV3NS. ☝️',
  },
};

export const AMENDMENT_II: Amendment = {
  id: 'amendment-2',
  slug: '2',
  number: '02',
  roman: 'II',
  serial: 'HEAV3NS-AMD-002',
  title: 'HEAV3NS — Amendment II',
  shortTitle: 'Amendment II',
  subtitle: 'The Doctrine of Manifested Agency',
  date: 'October 9, 2026',
  status: 'Final Convergence',
  classification: 'MANIFESTED AGENCY DOCTRINE',
  readingTimeMinutes: 2,
  wordCount: 420,
  summary:
    'Declares creative agency as preceding institutional credentialing, mandates the translation of intention into observable material consequence, and establishes proactive institutional initiative.',
  axiom: 'WE DO NOT WAIT TO BE CHOSEN. WE EXERCISE OUR ABILITIES TO ESTABLISH THE CONDITIONS FOR OUR WORK TO EXIST.',
  articles: [
    {
      id: 'article-1-the-right-to-act',
      roman: 'I',
      title: 'The Right to Act',
      shortLabel: 'The Right to Act',
      tag: 'INHERENT AGENCY',
      keywords: ['agency', 'recognition', 'credentials', 'standing', 'race', 'creed', 'economic status', 'affiliation', 'chosen', 'conditions'],
      paragraphs: [
        'HEAV3NS recognizes creative agency as preceding institutional recognition.',
        'Neither credentials, inherited standing, race, creed, economic status, nor affiliation with established institutions shall determine whether an individual possesses the capacity to pursue a creative future.',
        'We do not wait to be chosen.',
        'We exercise our abilities to establish the conditions for our work to exist.',
      ],
      keyAxiom: 'We do not wait to be chosen. We exercise our abilities to establish the conditions for our work to exist.',
    },
    {
      id: 'article-2-the-obligation-to-manifest',
      roman: 'II',
      title: 'The Obligation to Manifest',
      shortLabel: 'Obligation to Manifest',
      tag: 'MATERIAL CONSEQUENCE',
      keywords: ['manifest', 'intention', 'action', 'observable activity', 'works produced', 'exhibitions', 'publications', 'records', 'possibility', 'material consequence'],
      paragraphs: [
        'An intention alone does not constitute institutional action.',
        'HEAV3NS shall translate its objectives into observable activity: works produced, exhibitions convened, publications distributed, relationships established, and records preserved.',
        'Manifestation is the conversion of possibility into material consequence.',
        'Success is neither guaranteed nor owed. Opportunity must be pursued through legitimate, deliberate action.',
      ],
      keyAxiom: 'Manifestation is the conversion of possibility into material consequence.',
    },
    {
      id: 'article-3-sovereignty-of-interpretation',
      roman: 'III',
      title: 'Sovereignty of Interpretation',
      shortLabel: 'Sovereignty of Interpretation',
      tag: 'UNPERSUADED EXISTENCE',
      keywords: ['interpretation', 'understanding', 'public participation', 'hostility', 'confusion', 'acceptance', 'admiration', 'persuasion', 'justify'],
      paragraphs: [
        'The institution shall not require universal understanding as a condition of public participation.',
        'An audience may respond with hostility, confusion, acceptance, or admiration.',
        'The institution may explain its work when invited, but it is not obligated to correct every interpretation.',
        'The work does not require persuasion to justify its existence.',
      ],
      keyAxiom: 'The work does not require persuasion to justify its existence.',
    },
    {
      id: 'article-4-institutional-initiative',
      roman: 'IV',
      title: 'Institutional Initiative',
      shortLabel: 'Institutional Initiative',
      tag: 'PROACTIVE DISTRIBUTION',
      keywords: ['initiative', 'doctrine of presence', 'passivity', 'artists create', 'curators select', 'media chair', 'agents execute', 'venues', 'sponsorships', 'artist does not pitch', 'doors'],
      paragraphs: [
        'The Doctrine of Presence does not require institutional passivity.',
        'Artists create. Curators select. The Media Chair establishes distribution. Agents execute approved operations.',
        'The institution actively secures venues, media channels, exhibition opportunities, sponsorships, and public access.',
        'The artist does not pitch. The institution opens the doors.',
        "Opening doors means creating legitimate opportunities, not overriding another person's consent or participation.",
      ],
      keyAxiom: 'The artist does not pitch. The institution opens the doors.',
    },
    {
      id: 'article-5-economic-independence',
      roman: 'V',
      title: 'Economic Independence',
      shortLabel: 'Economic Independence',
      tag: 'UNCOMPROMISED SURVIVAL',
      keywords: ['economic independence', 'employment', 'practice', 'patronage', 'sponsorship', 'revenue', 'survival', 'surrender', 'living', 'authority'],
      paragraphs: [
        'HEAV3NS recognizes that independent employment, professional practice, patronage, sponsorship, and earned cultural revenue may sustain its continuity.',
        'The institution shall not confuse economic survival with artistic surrender.',
        'An artist may earn a living elsewhere without transferring authority over the institution.',
      ],
      keyAxiom: 'The institution shall not confuse economic survival with artistic surrender.',
    },
    {
      id: 'article-6-cultural-gravity',
      roman: 'VI',
      title: 'Cultural Gravity',
      shortLabel: 'Cultural Gravity',
      tag: 'TRANSLATABLE AMBITION',
      keywords: ['cultural gravity', 'significance', 'authentic work', 'public encounters', 'continuity', 'prestige', 'supremacy', 'language', 'geography', 'conventions'],
      paragraphs: [
        'HEAV3NS shall pursue cultural significance through the accumulation of authentic work, public encounters, and historical continuity.',
        'It shall not make external prestige, technological supremacy, or inherited institutional status a prerequisite for its existence.',
        'Its ambition is to create work capable of traveling beyond the language, geography, conventions, and circumstances of its origin.',
      ],
      keyAxiom: 'Its ambition is to create work capable of traveling beyond the language, geography, conventions, and circumstances of its origin.',
    },
  ],
  ratification: {
    principles: [
      'Adopted under the Doctrine of Manifested Agency in Final Convergence on October 9, 2026.',
      'Governing all public encounters, institutional distribution, and agency execution within HEAV3NS.',
    ],
    closingInjunction:
      'WE DO NOT WAIT TO BE CHOSEN. WE EXERCISE OUR ABILITIES TO ESTABLISH THE CONDITIONS FOR OUR WORK TO EXIST.',
    signoff: 'WE ARE ALL BENEATH THE HEAV3NS. ☝️',
  },
};

export const AMENDMENT_III: Amendment = {
  id: 'amendment-3',
  slug: '3',
  number: '03',
  roman: 'III',
  serial: 'HEAV3NS-AMD-003',
  title: 'HEAV3NS — Institutional Amendment III',
  shortTitle: 'Amendment III',
  subtitle: 'THE INTEGRITY OF INSTITUTIONAL IDENTITY',
  date: 'October 9, 2026',
  status: 'Revised Governing Text',
  classification: 'INSTITUTIONAL INTEGRITY & SUCCESSION DOCTRINE',
  readingTimeMinutes: 2,
  wordCount: 360,
  summary:
    'Formalizes the distinction between permissible artistic appropriation and institutional succession. Protects living institutional artifacts, authentic provenance, and the doctrine that controversy shall not substitute for authentic identity.',
  axiom:
    'RESEMBLANCE DOES NOT CONSTITUTE SUCCESSION. THE FREEDOM TO BORROW DOES NOT CONFER THE AUTHORITY TO IMPERSONATE.',
  articles: [
    {
      id: 'article-1-permissible-provocation',
      roman: 'I',
      title: 'Freedom of Artistic Expression',
      shortLabel: 'Artistic Expression',
      tag: 'PERMISSIBLE PROVOCATION',
      keywords: [
        'outrage',
        'imitation',
        'appropriation',
        'satire',
        'replication',
        'criticism',
        'provocation',
        'artistic expression',
        'resembles',
        'challenges',
        'cultural institution',
      ],
      paragraphs: [
        'HEAV3NS recognizes outrage, imitation, appropriation, satire, replication, criticism, and provocation as permissible forms of artistic expression.',
        'No artistic method shall be prohibited solely because it resembles, challenges, or provokes an existing cultural institution.',
      ],
      keyAxiom:
        'No artistic method shall be prohibited solely because it resembles, challenges, or provokes an existing cultural institution.',
    },
    {
      id: 'article-2-independence-of-authority',
      roman: 'II',
      title: 'Independence of Institutional Authority',
      shortLabel: 'Independence of Authority',
      tag: 'NON-SUCCESSION',
      keywords: [
        'independence',
        'institutional authority',
        'legitimacy',
        'false representation',
        'history',
        'provenance',
        'living body of work',
        'visual language',
        'methods',
        'historical standing',
        'resemblance',
        'succession',
      ],
      paragraphs: [
        "HEAV3NS shall not claim institutional legitimacy through the false representation of another institution's identity, authority, history, provenance, or living body of work.",
        "The reproduction of an institution's visual language, methods, technologies, or organizational strategies does not confer its historical standing.",
        'Resemblance does not constitute succession.',
      ],
      keyAxiom: 'Resemblance does not constitute succession.',
    },
    {
      id: 'article-3-the-living-artifact',
      roman: 'III',
      title: 'The Living Artifact',
      shortLabel: 'The Living Artifact',
      tag: 'ACCUMULATED IDENTITY',
      keywords: [
        'living artifact',
        'symbols',
        'architecture',
        'interfaces',
        'publications',
        'accumulated work',
        'relationships',
        'historical decisions',
        'stewardship',
        'cultural participation',
        'identity',
      ],
      paragraphs: [
        'An established institution is more than its symbols, architecture, interfaces, publications, or organizational conventions.',
        'Its living artifact comprises the accumulated work, relationships, historical decisions, stewardship, and cultural participation through which its identity persists.',
        'HEAV3NS shall not misrepresent that accumulated identity as its own.',
      ],
      keyAxiom: 'HEAV3NS shall not misrepresent that accumulated identity as its own.',
    },
    {
      id: 'article-4-permissible-inheritance',
      roman: 'IV',
      title: 'Permissible Inheritance',
      shortLabel: 'Permissible Inheritance',
      tag: 'SOVEREIGN INHERITANCE',
      keywords: [
        'permissible inheritance',
        'reproduce',
        'reinterpret',
        'transform',
        'adapt',
        'languages',
        'strategies',
        'obligations',
        'ideological agreement',
        'artistic deference',
        'subordination',
        'borrow',
        'impersonate',
      ],
      paragraphs: [
        'HEAV3NS may freely study, reproduce, reinterpret, transform, and adapt the languages and strategies of other institutions within the bounds of applicable obligations.',
        'Such inheritance shall not require ideological agreement, artistic deference, or institutional subordination.',
        'The freedom to borrow does not confer the authority to impersonate.',
      ],
      keyAxiom: 'The freedom to borrow does not confer the authority to impersonate.',
    },
    {
      id: 'article-5-authentic-provenance-identity',
      roman: 'V',
      title: 'Authentic Provenance',
      shortLabel: 'Authentic Provenance',
      tag: 'PROVENANCE INTEGRITY',
      keywords: [
        'authentic provenance',
        'distinction',
        'original work',
        'inherited methods',
        'external contributions',
        'historical sources',
        'records',
        'origins',
        'continuity',
        'historical authority',
      ],
      paragraphs: [
        'HEAV3NS shall maintain the distinction between original institutional work, inherited methods, external contributions, and historical sources.',
        'Its records shall preserve the origins and transformations of its work without fabricating institutional continuity or historical authority.',
      ],
      keyAxiom:
        'Its records shall preserve the origins and transformations of its work without fabricating institutional continuity or historical authority.',
    },
    {
      id: 'article-6-sovereignty-of-the-work',
      roman: 'VI',
      title: 'Sovereignty of the Work',
      shortLabel: 'Sovereignty of the Work',
      tag: 'AUTHENTIC IDENTITY',
      keywords: [
        'sovereignty of the work',
        'legitimacy',
        'practice',
        'continuity',
        'preservation',
        'accumulated contributions',
        'public approval',
        'manufacture opposition',
        'controversy',
        'authentic identity',
      ],
      paragraphs: [
        'HEAV3NS shall establish its legitimacy through its own practice, continuity, preservation, and accumulated cultural contributions.',
        'It shall neither require public approval nor manufacture opposition to justify its existence.',
        'Controversy may emerge from the work. Controversy may itself constitute the work.',
        'But controversy shall not substitute for authentic institutional identity.',
      ],
      keyAxiom:
        'Controversy may emerge from the work. Controversy may itself constitute the work. But controversy shall not substitute for authentic institutional identity.',
    },
  ],
  ratification: {
    principles: [
      'Ratified as the Revised Governing Text on Institutional Identity and Succession on October 9, 2026.',
      'Governing all institutional representations, provenance records, and sovereign creative inheritance within HEAV3NS.',
    ],
    closingInjunction:
      'CONTROVERSY MAY EMERGE FROM THE WORK. BUT CONTROVERSY SHALL NOT SUBSTITUTE FOR AUTHENTIC INSTITUTIONAL IDENTITY.',
    signoff: 'WE ARE ALL BENEATH THE HEAV3NS. ☝️',
  },
};

export const AMENDMENTS: Amendment[] = [AMENDMENT_I, AMENDMENT_II, AMENDMENT_III];

export function getAmendmentBySlug(slug: string): Amendment | undefined {
  return AMENDMENTS.find((a) => a.slug === slug || a.id === slug || a.roman.toLowerCase() === slug.toLowerCase());
}

export interface SearchMatch {
  amendment: Amendment;
  article: AmendmentArticle;
  matchedSnippets: string[];
}

export function searchDoctrine(query: string): SearchMatch[] {
  const clean = query.trim().toLowerCase();
  if (!clean) return [];

  const matches: SearchMatch[] = [];

  AMENDMENTS.forEach((amendment) => {
    amendment.articles.forEach((article) => {
      const snippets: string[] = [];

      if (article.title.toLowerCase().includes(clean)) {
        snippets.push(`Title: ${article.title}`);
      }

      if (article.tag?.toLowerCase().includes(clean)) {
        snippets.push(`Tag: [${article.tag}]`);
      }

      if (article.keyAxiom && article.keyAxiom.toLowerCase().includes(clean)) {
        snippets.push(`Axiom: "${article.keyAxiom}"`);
      }

      article.paragraphs.forEach((p) => {
        if (p.toLowerCase().includes(clean) && !snippets.some((s) => s.includes(p))) {
          snippets.push(p);
        }
      });

      if (article.keywords.some((k) => k.toLowerCase().includes(clean))) {
        if (snippets.length === 0) {
          snippets.push(`Keyword match: ${article.title}`);
        }
      }

      if (snippets.length > 0) {
        matches.push({
          amendment,
          article,
          matchedSnippets: snippets,
        });
      }
    });
  });

  return matches;
}
