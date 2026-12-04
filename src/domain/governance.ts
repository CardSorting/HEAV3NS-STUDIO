/**
 * [LAYER: DOMAIN] Canonical Governance & Organizational Model Registry.
 *
 * Grounded in:
 * - EXECUTIVE COMMISSION 001 — REVISED (Issued by MAJO, Executive Chair; Principal: Egg, Founder)
 * - Four-Part Conceptual Model: Philosophy, Religion, Venture, Museum
 * - The Governing Principle: "Philosophy inspires action; organizational expressions enable, produce, or preserve its manifestations."
 * - Rejection of universal museum arbitration & preservation of practitioner autonomy.
 */

export interface ArchitecturalPillar {
  id: 'philosophy' | 'religion' | 'venture' | 'museum';
  title: string;
  subtitle: string;
  verb: string;
  summary: string;
  functionScope: string;
  governingStatus: 'active' | 'established' | 'dormant-open' | 'reformed';
  keyAxiom: string;
  establishedAspects: string[];
  reformedAspects?: string[];
  openQuestions?: string[];
  icon: string;
}

export interface DisciplineItem {
  id: string;
  tier: 'established' | 'proposed' | 'unknown';
  tierLabel: string;
  title: string;
  summary: string;
  implication: string;
  requiresEggReview?: boolean;
}

export interface AuditedGovernanceFile {
  path: string;
  title: string;
  role: string;
  alignmentSummary: string;
  retainedAxiom: string;
}

export const EXECUTIVE_COMMISSION_001 = {
  id: 'COMM-2026-10-26-EXEC-001',
  title: 'EXECUTIVE COMMISSION 001 — REVISED',
  subtitle: 'HEAV3NS: Organizational Definition and Establishment of a Philosophy-Governed Model',
  issuedBy: 'MAJO, Executive Chair of HEAV3NS',
  principal: 'Egg, Founder, Artist and Producer',
  commissionedTo: 'HEAV3NS Agent',
  classification: 'Foundational organizational commission',
  priority: 'Establish the documented organizational model and its governing principles',
  ratificationDate: 'October 26, 2026',
  provenanceHash: 'e9921f716aa4aa814c1c7f77eff85360e0ab002009254b395a6f6a0dc53c49c',
  coreMaxim: 'Philosophy inspires action; organizational expressions enable, produce, or preserve its manifestations.',
  operatingSummary:
    'The philosophy inspires. Practitioners embody. The venture produces. The museum remembers. The purpose of organizational structure is to serve these activities, not to become an end in itself.',
};

export const FOUR_PART_ARCHITECTURE: ArchitecturalPillar[] = [
  {
    id: 'philosophy',
    title: 'HEAV3NS Philosophy',
    subtitle: 'The Organizing Foundation & Source',
    verb: 'INSPIRES',
    summary:
      'Provides the foundational ideas and orientation that inspire action across HEAV3NS. Embodied by practitioners rather than enforced through compliance rules.',
    functionScope:
      'Informs judgment and creative practice. Open to interpretation, challenge, and extension by practitioners beyond the founder’s direct involvement.',
    governingStatus: 'established',
    keyAxiom: 'Philosophy inspires action; it is not an exhaustive compliance manual.',
    establishedAspects: [
      'Foundational ideas supplied or authorized by Egg',
      'Non-coercive embodiment by practitioners',
      'Transfers beyond founder direct oversight',
    ],
    openQuestions: [
      'Which further philosophical treatises should be codified as practitioners expand their work?',
    ],
    icon: '✨',
  },
  {
    id: 'religion',
    title: 'Religious Expression',
    subtitle: 'Belief, Interpretation & Engagement',
    verb: 'EMBODIES',
    summary:
      'Concerns belief in, interpretation of, and engagement with the ideas that emerge from HEAV3NS. Distinct from producing software artifacts or archiving records.',
    functionScope:
      'A cultural and spiritual relationship with HEAV3NS concepts. Does not mandate rigid dogma or formal hierarchical clergy unless authorized.',
    governingStatus: 'dormant-open',
    keyAxiom:
      'Spiritual and interpretive depth without premature institutional dogmatism.',
    establishedAspects: [
      'Distinct function from tech venture and museum archiving',
      'No assumption of rigid membership or doctrine without Egg’s explicit direction',
    ],
    openQuestions: [
      'What specific public expressions or rites (if any) are envisioned for this expression?',
      'How does individual practitioner interpretation relate to communal spiritual practice?',
    ],
    icon: '🕊️',
  },
  {
    id: 'venture',
    title: 'Technology Venture',
    subtitle: 'Artifacts, Systems & Applications',
    verb: 'PRODUCES',
    summary:
      'Produces artifacts, applications, tools, and experiences through which people engage with HEAV3NS ideas. A production function, not the complete definition.',
    functionScope:
      'Practical software engineering, systems delivery, and tool development. Immediate priority: shipping two applications without governance drag.',
    governingStatus: 'active',
    keyAxiom:
      'The venture produces tools to unlock creative work; it does not displace art.',
    establishedAspects: [
      'Production function within the broader undertaking',
      'Founder priority: shipping two primary applications',
      'Protected from unnecessary governance overhead and bureaucratic paralysis',
    ],
    openQuestions: [
      'Canonical designation and release sequence of the two targeted applications',
    ],
    icon: '⚡',
  },
  {
    id: 'museum',
    title: 'Museum & Cultural Preservation',
    subtitle: 'Archival Memory, Provenance & History',
    verb: 'REMEMBERS',
    summary:
      'Preserves artifacts, documents history, and contextualizes relationships between works. Universal arbitration and creative gatekeeping are decisively ended.',
    functionScope:
      'Long-term archival storage, provenance logging, and historical contextualization. Does not possess authority over future creative decisions.',
    governingStatus: 'reformed',
    keyAxiom:
      'Preservation remembers history; it does not confer authority to govern future creation.',
    establishedAspects: [
      'Valuable archival and historical contextualization function',
      'Former universal arbitration role formally rejected and terminated',
      'No physical museum bureaucracy assumed',
    ],
    reformedAspects: [
      'Former universal gatekeeping over research, publishing, and code is eliminated',
      'Practitioners no longer require centralized clearance to build under the philosophy',
    ],
    icon: '🏛️',
  },
];

export const EVIDENCE_DISCIPLINE_ITEMS: DisciplineItem[] = [
  {
    id: 'disc-01',
    tier: 'established',
    tierLabel: 'ESTABLISHED BY COMMISSION 001',
    title: 'Four-Part Architectural Model',
    summary:
      'HEAV3NS consists of four equipotent expressions: Philosophy, Religious Expression, Technology Venture, and Museum/Preservation.',
    implication:
      'No single expression is sovereign over the others. Technology does not subordinate art; the museum does not gatekeep creation.',
  },
  {
    id: 'disc-02',
    tier: 'established',
    tierLabel: 'ESTABLISHED BY COMMISSION 001',
    title: 'Rejection of Universal Museum Arbitration',
    summary:
      'The former intention for the museum to act as universal arbitrator over all creative, technical, and research output is permanently terminated.',
    implication:
      'Eliminates pre-approval bottlenecks and centralized creative censorship across the institution.',
  },
  {
    id: 'disc-03',
    tier: 'established',
    tierLabel: 'ESTABLISHED BY COMMISSION 001',
    title: 'Practitioner Autonomy & Voluntary Embodiment',
    summary:
      'Practitioners may opt in or out of participation and embody the philosophy without surrendering artistic agency or mimicking the founder.',
    implication:
      'HEAV3NS grows through decentralized practice, not through hierarchical compliance policing.',
  },
  {
    id: 'disc-04',
    tier: 'established',
    tierLabel: 'ESTABLISHED BY COMMISSION 001',
    title: 'Founder Focus & Application Velocity',
    summary:
      'Egg is the founder, principal artist, and producer. Governance work must not displace the immediate practical priority of shipping two applications.',
    implication:
      'Egg is relieved of universal administrative arbitration; governance overhead is minimized.',
  },
  {
    id: 'disc-05',
    tier: 'proposed',
    tierLabel: 'PROPOSED BY AGENT FOR FORMALIZATION',
    title: 'Board Registry Integration: Egg as Principal Artist & Producer',
    summary:
      'Formally document Egg on the Board of Directors & Operational Leadership registry alongside MAJO, establishing clear authority delineations.',
    implication:
      'Publicly distinguishes Egg’s artistic authority over founder works from decentralized practitioner agency.',
    requiresEggReview: true,
  },
  {
    id: 'disc-06',
    tier: 'proposed',
    tierLabel: 'PROPOSED BY AGENT FOR FORMALIZATION',
    title: 'The Single-Gate Curatorial Rule',
    summary:
      'Curatorial boundaries apply strictly to official HEAV3NS distribution channels (the client boundary), never to independent practitioner creation.',
    implication:
      'Protects brand integrity on official channels while guaranteeing complete practitioner autonomy in the wild.',
    requiresEggReview: true,
  },
  {
    id: 'disc-07',
    tier: 'unknown',
    tierLabel: 'UNKNOWN / OPEN QUESTION',
    title: 'Religious Expression Doctrinal Articulation',
    summary:
      'The commission notes that religious expression concerns belief and engagement, but explicit doctrine, rites, or assemblies remain unarticulated.',
    implication:
      'Must remain open and uninvented until Egg provides explicit direction or authorization.',
    requiresEggReview: true,
  },
  {
    id: 'disc-08',
    tier: 'unknown',
    tierLabel: 'UNKNOWN / OPEN QUESTION',
    title: 'Identity of the Two Primary Applications',
    summary:
      'The commission references the immediate priority of shipping two applications. HEAV3NS-CODE remains active in the repository; NOVA Studio has been retired and decommissioned.',
    implication:
      'Confirmation from Egg regarding exact release order and public milestones.',
    requiresEggReview: true,
  },
];

export const AUDITED_GOVERNANCE_FILES: AuditedGovernanceFile[] = [
  {
    path: 'charter-for-participants.md',
    title: 'Charter of Public Participation & Curatorial Conduct',
    role: 'Exhibition & Program Covenants',
    alignmentSummary:
      'Article II curatorial sovereignty applies to institutional programs, while Article I explicitly protects participant freedom of expression.',
    retainedAxiom:
      'The institution has the right to determine what it presents without claiming authority over what others may create.',
  },
  {
    path: 'operating-principles/README.md',
    title: 'Operating Principles: Five Truths for a Longer Tomorrow',
    role: 'Institutional Architecture & Workflow',
    alignmentSummary:
      'Principles 01 & 02 enforce that production and publication are distinct; the client is a publication filter, not an obstacle to private creation.',
    retainedAxiom: 'Ideas become work before they become public. Machinery is an instrument.',
  },
  {
    path: 'BRAND.md',
    title: 'HEAV3NS Positioning & Brand Mandate',
    role: 'Cultural & Category Grounding',
    alignmentSummary:
      'Affirms that HEAV3NS is an experimental media lab whose artifacts speak for themselves, retaining the Mandate: "BILLIONS. MUST. COMPUTE."',
    retainedAxiom: 'Build the artifact. Release it. See what survives. Let it propagate.',
  },
  {
    path: 'src/domain/board.ts',
    title: 'Operational Leadership Registry',
    role: 'Authorized Public Representation',
    alignmentSummary:
      'Updated to include Egg (Founder, Principal Artist and Producer) alongside MAJO (Executive Chair), formalizing the new governance balance.',
    retainedAxiom: 'Authority across HEAV3NS is delegated, bounded, contextual, and revocable.',
  },
];
