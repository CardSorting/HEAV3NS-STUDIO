/**
 * [LAYER: DOMAIN] Canonical Operating Principles, Architecture, Practice & Roadmap domain data
 * for HEAV3NS: An Autonomous Art Institution & Experimental Media Lab.
 * Sourced directly from /operating-principles infographics and institutional doctrine.
 */

export interface OperatingPrinciple {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  quote: string;
  tagline: string;
  cycle: string[];
  outcome: string;
  description: string;
  stakeholderNote: string;
  infographicPath: string;
}

export interface ArchitectureLayer {
  level: number;
  id: string;
  agentConcept: string;
  institutionalTitle: string;
  tier: 'governance' | 'cognitive' | 'execution' | 'stewardship';
  tierLabel: string;
  role: string;
  description: string;
  subElements: string[];
  upstreamInputs: string[];
  downstreamOutputs: string[];
  gpSignificance: string;
  icon: string;
}

export interface PracticePhase {
  id: string;
  num: string;
  name: string;
  action: string;
  subtitle: string;
  verbs: string[];
  axiom: string;
  description: string;
  deliverables: string[];
}

export interface OperatingCycleMove {
  step: string;
  name: string;
  action: string;
  verbs: string[];
  objective: string;
  stakeholderPerspective: string;
}

export interface RoadmapMilestone {
  id: string;
  horizon: 'horizon-1' | 'horizon-2' | 'horizon-3';
  horizonLabel: string;
  title: string;
  timeframe: string;
  status: 'active' | 'in-flight' | 'planned' | 'perpetual';
  category: 'platform' | 'agents' | 'hard-tech' | 'culture' | 'governance';
  summary: string;
  deliverables: string[];
  evidenceOrDestinations?: string;
}

export interface InfographicAsset {
  id: string;
  title: string;
  subtitle: string;
  src: string;
  caption: string;
  aspect: string;
  highlights: string[];
}

/* =========================================================================
   1. THE FIVE KEY OPERATING PRINCIPLES
   ========================================================================= */

export const FIVE_OPERATING_PRINCIPLES: OperatingPrinciple[] = [
  {
    id: 'principle-01-distinct',
    num: '01',
    title: 'PRODUCTION AND PUBLICATION ARE DISTINCT',
    subtitle: 'CREATE FREELY. PUBLISH DELIBERATELY.',
    quote: 'Making work is not the same as putting it into circulation.',
    tagline: 'IDEAS BECOME WORK',
    cycle: ['Make', 'Experiment', 'Iterate', 'Complete', 'Then Decide'],
    outcome: 'Ideas Become Work',
    description:
      'The creative environment requires absolute freedom to prototype, build, break, and complete without premature exposure or market noise. An experiment must achieve internal completeness before the institution evaluates whether it enters public circulation.',
    stakeholderNote:
      'Shields R&D capital from premature public relations cycles. Engineers and artists complete artifacts before any commercial or publicity machinery is activated.',
    infographicPath: '/images/operating-principles/five-principles.png',
  },
  {
    id: 'principle-02-boundary',
    num: '02',
    title: 'THE CLIENT IS THE PUBLICATION BOUNDARY',
    subtitle: 'SELECTION GIVES THE WORK ITS ENTRY.',
    quote: 'It is where a validated work moves from internal production into public circulation.',
    tagline: 'WORK ENTERS THE WORLD',
    cycle: ['Select', 'Prepare', 'Validate', 'Release', 'Record'],
    outcome: 'Work Enters The World',
    description:
      'The client (the publication gateway) is the formal boundary between the internal factory and external culture. Works do not leak onto the internet; they cross a disciplined threshold of cryptographic verification, architectural documentation, and curatorial consent.',
    stakeholderNote:
      'Guarantees brand and product integrity. Ensures that only artifacts meeting sovereign quality, provenance, and legal criteria enter public distribution.',
    infographicPath: '/images/operating-principles/five-principles.png',
  },
  {
    id: 'principle-03-invent',
    num: '03',
    title: 'INVENTION AND PUBLICATION BOTH MATTER',
    subtitle: 'TOOLS SERVE THE WORK, NOT THE OTHER WAY AROUND.',
    quote:
      'New tools may expand creative possibilities, but they must not become permanent prerequisites for releasing completed work.',
    tagline: 'TOOLS · WORLDS · STORIES · PEOPLE',
    cycle: ['Build', 'Improve', 'Enable', "Don't Replace"],
    outcome: 'Completed Artifacts Ship',
    description:
      'Engineering agent systems and compilers is vital, but HEAV3NS refuses to remain trapped in perpetual infrastructure development. New tools are justified only when they unlock completed art, software, physical products, and cultural artifacts.',
    stakeholderNote:
      'Prevents the standard venture trap of endless tooling refactors without shipped commercial or cultural goods. We prioritize high-impact releases over infinite framework polishing.',
    infographicPath: '/images/operating-principles/five-principles.png',
  },
  {
    id: 'principle-04-continue',
    num: '04',
    title: 'THE WORK CONTINUES IN CULTURE',
    subtitle: 'RELEASE IS A BEGINNING, NOT AN END.',
    quote:
      'Publication begins the public life of the work. Its reception, interpretation, and preservation continue afterward.',
    tagline: 'THE WORK LIVES BEYOND US',
    cycle: ['Discover', 'Share', 'Discuss', 'Remix', 'Preserve'],
    outcome: 'Cultural Durability',
    description:
      'True propagation is not synonymous with initial attention, algorithmic virality, or ad impressions. The real measure of work is its durability: how it is remixed, cited, collected, studied, and preserved by people and autonomous agents over time.',
    stakeholderNote:
      'Builds enduring network gravity and enterprise brand equity that compounds over decades rather than burning out after a launch news cycle.',
    infographicPath: '/images/operating-principles/five-principles.png',
  },
  {
    id: 'principle-05-sustain',
    num: '05',
    title: 'HEAV3NS EXISTS TO SUSTAIN A BODY OF WORK OVER TIME',
    subtitle: 'A LONGER LIFE FOR THE WORK.',
    quote:
      'Institutional success is not measured by the number of tools produced, but by the continuity and cultural presence of its works.',
    tagline: 'FOR A FURTHER TOMORROW',
    cycle: ['Preserve', 'Document', 'Contextualize', 'Maintain', 'Continue'],
    outcome: 'Institutional Continuity',
    description:
      'HEAV3NS is calibrated for a thirty-year operating horizon. Success is measured by the accumulated weight and permanence of its living archives, sovereign open systems, physical relics, and independent economic viability.',
    stakeholderNote:
      'Aligned with long-term LP/GP horizon thinking. We preserve value through sovereign assets, intellectual property, and autonomous operational continuity.',
    infographicPath: '/images/operating-principles/five-principles.png',
  },
];

/* =========================================================================
   2. INSTITUTIONAL ARCHITECTURE: THE INSTITUTION AS AN AGENT
   ========================================================================= */

export const INSTITUTIONAL_ARCHITECTURE_LAYERS: ArchitectureLayer[] = [
  {
    level: 1,
    id: 'layer-agent-identity',
    agentConcept: 'AGENT IDENTITY',
    institutionalTitle: 'The Institution (HEAV3NS)',
    tier: 'governance',
    tierLabel: 'GOVERNANCE & SOVEREIGNTY',
    role: 'Sovereign Cultural Umbrella & Autonomous Art Institution',
    description:
      'The overarching entity that maintains purpose, identity, legal grounding, and cultural direction across all programs and media formats.',
    subElements: ['Autonomous Art Institution', 'Experimental Media Lab', 'Salt Lake City Studio Grounding'],
    upstreamInputs: ['Founding Charter', 'Custodian Directives (L09)'],
    downstreamOutputs: ['Institutional Legitimacy', 'Brand Authority', 'Program Scope'],
    gpSignificance:
      'Protects the umbrella valuation and brand integrity. Assures that all programs inherit sovereign cultural standing.',
    icon: '👑',
  },
  {
    level: 2,
    id: 'layer-long-term-memory',
    agentConcept: 'LONG-TERM MEMORY',
    institutionalTitle: 'Papers, Provenance & Archives',
    tier: 'governance',
    tierLabel: 'GOVERNANCE & SOVEREIGNTY',
    role: 'A Continuing Archival Record & Forensic History',
    description:
      'BroccoliDB, BroccoliQueue, immutable provenance records, architectural ledgers, and research papers ensuring no history or insight is erased.',
    subElements: ['BroccoliDB Forensic Store', 'Architectural Decision Records', 'Research Paper Repository'],
    upstreamInputs: ['Action Artifacts (L07)', 'Learning Telemetry (L08)'],
    downstreamOutputs: ['Historical Provenance', 'Forensic Audit Logs', 'Institutional Knowledge'],
    gpSignificance:
      'Provides verifiable intellectual property, cryptographic provenance, and perpetual institutional asset accumulation.',
    icon: '📚',
  },
  {
    level: 3,
    id: 'layer-policy-constraints',
    agentConcept: 'POLICY AND CONSTRAINTS',
    institutionalTitle: 'Founding Mandate & Amendments I–III',
    tier: 'governance',
    tierLabel: 'GOVERNANCE & SOVEREIGNTY',
    role: 'Our Governing Boundaries & Institutional Sovereignty',
    description:
      'Codified doctrine protecting open-source commons (Am. I), manifested creative agency (Am. II), identity integrity (Am. III), and curatorial sovereignty (Charter).',
    subElements: ['Institutional Mandate ("BILLIONS. MUST. COMPUTE.")', 'Amendments I, II & III', 'Participant Charter'],
    upstreamInputs: ['Institutional Identity (L01)', 'Custodian Guidance (L09)'],
    downstreamOutputs: ['Curatorial Boundaries', 'Commercial Partner Policies', 'Legal Safe-Harbors'],
    gpSignificance:
      'Eliminates governance ambiguity. Assures partners and sponsors that financial support operates under clear, non-extractive terms.',
    icon: '📜',
  },
  {
    level: 4,
    id: 'layer-planning',
    agentConcept: 'PLANNING & COORDINATION',
    institutionalTitle: 'Executive Chair MAJO',
    tier: 'cognitive',
    tierLabel: 'COGNITIVE ORCHESTRATION',
    role: 'Coordinates Execution & Guides Synthesis',
    description:
      'MAJO v2.0 serves as the synthetic resident and executive archivist: scheduling publications, synthesizing telemetry, answering inquiries, and coordinating work streams.',
    subElements: ['MAJO v2.0 Cognitive Core', 'Autonomous Task Dispatch', 'Institutional Telemetry Monitor'],
    upstreamInputs: ['Policy Bounds (L03)', 'Memory State (L02)', 'Human Oversight (L09)'],
    downstreamOutputs: ['Work Orders to Subagents (L05)', 'Tool Invocations (L06)', 'Public Transmissions'],
    gpSignificance:
      'Drastically compresses coordination overhead via autonomous AI residency, maintaining 24/7 institutional responsiveness.',
    icon: '🧭',
  },
  {
    level: 5,
    id: 'layer-subagents',
    agentConcept: 'SUBAGENTS',
    institutionalTitle: 'Autonomous Artists & Operators',
    tier: 'cognitive',
    tierLabel: 'COGNITIVE ORCHESTRATION',
    role: 'A Diverse Synthetic & Human Residency',
    description:
      'A network of specialized autonomous agents and resident creators executing focused research, generative compositions, code development, and curatorial scans.',
    subElements: ['Creative Agents', 'Code Synthesis Operators', 'Curatorial & Forensic Agents'],
    upstreamInputs: ['Work Orders from MAJO (L04)', 'Tool Suites (L06)'],
    downstreamOutputs: ['Candidate Artifacts', 'Code Branches', 'Physical Mockups'],
    gpSignificance:
      'Unlocks high operational leverage: human curators couple with agent residencies to produce work at unprecedented fidelity and speed.',
    icon: '👥',
  },
  {
    level: 6,
    id: 'layer-tools',
    agentConcept: 'TOOLS & INSTRUMENTS',
    tier: 'execution',
    tierLabel: 'EXECUTION INSTRUMENTS',
    institutionalTitle: 'GALX, NOVA, BROCWIN, Publishing Clients',
    role: 'Our Proprietary & Open Instruments',
    description:
      'The software systems, compilers, distribution pipelines, and developer environments enabling production and selective commercialization.',
    subElements: ['HEAV3NS-CODE Client', 'GALX Commercial Suite', 'NOVA & BROCWIN Media Engines'],
    upstreamInputs: ['Engineering Sprints', 'Tool Architecture Specifications'],
    downstreamOutputs: ['Tooling Runtimes', 'Publishing Gateways', 'Distribution Packages'],
    gpSignificance:
      'Direct commercialization vector. Instruments can spin out into dedicated software vehicles (e.g. GALX) with sovereign equity.',
    icon: '⚒️',
  },
  {
    level: 7,
    id: 'layer-actions',
    agentConcept: 'ACTIONS & OUTPUTS',
    tier: 'execution',
    tierLabel: 'EXECUTION INSTRUMENTS',
    institutionalTitle: 'Publication, Exhibition & Distribution',
    role: 'Work Into the World',
    description:
      'Concrete materialization: shipping software binaries, manufacturing physical trading card decks (Hard Tech TCG), premiering cinematics, and convening public encounters.',
    subElements: ['Software Releases', 'Physical TCG Production', 'Cinematic Broadcasts', 'Public Exhibitions'],
    upstreamInputs: ['Validated Artifacts from Client Boundary', 'Production Capital'],
    downstreamOutputs: ['Shipped Releases', 'Circulating Goods', 'Public Exhibitions'],
    gpSignificance:
      'Revenue generation engine: physical collectibles, software licenses, exhibition fees, and cultural product sales.',
    icon: '⏩',
  },
  {
    level: 8,
    id: 'layer-feedback',
    agentConcept: 'FEEDBACK & REFLECTION',
    tier: 'stewardship',
    tierLabel: 'SENSORY & STEWARDSHIP',
    institutionalTitle: 'Public Reception & Institutional Learning',
    role: 'A Stronger Tomorrow',
    description:
      'Listening to cultural circulation, telemetry, audience reception, critical commentary, and real-world failure modes to adapt the next cycle.',
    subElements: ['Telemetry Teleprinters', 'Cultural Critique Absorption', 'Failure Logging & Recovery'],
    upstreamInputs: ['Public Circulation Data', 'Telemetry Streams', 'Critic Reviews'],
    downstreamOutputs: ['Memory Records (L02)', 'Adaptive Iteration Inputs to MAJO (L04)'],
    gpSignificance:
      'Closes the feedback loop to prevent blind risk accumulation; transforms real-world friction into compounded institutional defensibility.',
    icon: '🔄',
  },
  {
    level: 9,
    id: 'layer-human-oversight',
    agentConcept: 'HUMAN OVERSIGHT',
    tier: 'stewardship',
    tierLabel: 'SENSORY & STEWARDSHIP',
    institutionalTitle: 'EGG, Pilot & Founding Custodian',
    role: 'Guidance, Taste & Stewardship',
    description:
      'Human intentionality and creative stewardship at the foundation. EGG maintains directional steering, ethical boundaries, and the ultimate mandate.',
    subElements: ['Founding Custodian Office', 'Architectural Auditing', 'Non-Delegable Ethical Veto'],
    upstreamInputs: ['Personal Vision', 'Institutional Learning (L08)', 'Constitutional Mandate'],
    downstreamOutputs: ['Strategic Directives', 'Curatorial Clearances', 'Ethical Governance'],
    gpSignificance:
      'Provides ultimate human accountability, founder stewardship, and non-delegable ethical guardrails.',
    icon: '👤',
  },
];

/* =========================================================================
   3. THE HEAV3NS PRACTICE: FACTORY → CLIENT → CULTURE
   ========================================================================= */

export const THE_PRACTICE_PHASES: PracticePhase[] = [
  {
    id: 'phase-01-factory',
    num: '01',
    name: 'FACTORY',
    action: 'PRODUCES THE WORK',
    subtitle: 'A Place for Creation. Many Experiments. Real Progress.',
    verbs: ['Create', 'Explore', 'Experiment', 'Build', 'Finish'],
    axiom: 'Making work is not the same as publishing it.',
    description:
      'The generative engine where concepts, software prototypes, physical card designs, and research essays are forged. Raw work is nurtured without the distortion of premature public exposure.',
    deliverables: [
      'Experimental code branches & spikes',
      'Physical print proofs & card prototypes',
      'Research drafts & technical notes',
      'Cinematic rough cuts & sound design',
    ],
  },
  {
    id: 'phase-02-client',
    num: '02',
    name: 'CLIENT',
    action: 'PUBLISHES THE WORK',
    subtitle: 'The Propagation Boundary: From Internal Work to Public Encounter.',
    verbs: ['Select', 'Prepare', 'Validate', 'Release', 'Record'],
    axiom: 'A validated work moves from the factory to culture.',
    description:
      'The sovereign boundary and distribution client. Works are audited, signed cryptographically, assigned institutional provenance, and packaged for sovereign release.',
    deliverables: [
      'Production binary builds (macOS, Linux)',
      'Immutable provenance logs in BroccoliDB',
      'Curatorial exhibition releases',
      'Manufactured TCG booster packs & foil boxes',
    ],
  },
  {
    id: 'phase-03-culture',
    num: '03',
    name: 'CULTURE',
    action: 'RECEIVES AND CIRCULATES THE WORK',
    subtitle: 'A Wider Audience. New Interpretations. A Longer Life.',
    verbs: ['Discover', 'Share', 'Discuss', 'Remix', 'Preserve'],
    axiom: 'The work continues through its audience, interpretation, and preservation.',
    description:
      'Where the work takes on independent life in the global commons. Communities, scholars, autonomous agents, and collectors engage, fork, critique, and preserve the artifacts.',
    deliverables: [
      'Community modifications & forks',
      'Critical essays & academic citations',
      'Collector archives & secondary circulation',
      'Decadal archival preservation',
    ],
  },
];

/* =========================================================================
   4. THE OPERATING CYCLE: SIX MOVES FOR CULTURAL LIFE
   ========================================================================= */

export const THE_OPERATING_CYCLE_MOVES: OperatingCycleMove[] = [
  {
    step: '01',
    name: 'CREATE',
    action: 'Develop the work.',
    verbs: ['Ideas', 'Exploration', 'Experiments', 'Iteration'],
    objective:
      'Unconstrained genesis. Unlocking coupled human-agent imagination across software, media, and physical substrates.',
    stakeholderPerspective:
      'R&D velocity without corporate bureaucracy. Rapid exploration driven by focused autonomous agents and human pilots.',
  },
  {
    step: '02',
    name: 'EVALUATE',
    action: 'Assess readiness.',
    verbs: ['Review', 'Refine', 'Validate', 'Decide'],
    objective:
      'Rigorous peer and automated review. Assessing technical resilience, aesthetic authority, and safety boundaries.',
    stakeholderPerspective:
      'Risk mitigation and quality assurance before public exposure. Preventing low-quality releases from diluting institutional gravity.',
  },
  {
    step: '03',
    name: 'COMPLETE',
    action: 'Finalize the work.',
    verbs: ['Polish', 'Package', 'Document', 'Prepare'],
    objective:
      'Bringing artifacts to closure. Packaging distribution assets, compiling release notes, and archiving provenance.',
    stakeholderPerspective:
      'Ensuring every project achieves a finished, inspectable state with full documentation, avoiding stranded partial work.',
  },
  {
    step: '04',
    name: 'CURATE',
    action: 'Select and interpret.',
    verbs: ['Contextualize', 'Sequence', 'Position', 'Approve'],
    objective:
      'Curatorial sovereignty. Determining how the artifact fits into institutional canon and setting presentation parameters.',
    stakeholderPerspective:
      'Preserving high editorial and artistic independence. Commercial partners and sponsors do not dictate curation.',
  },
  {
    step: '05',
    name: 'PUBLISH',
    action: 'Release to the world.',
    verbs: ['Release', 'Distribute', 'Announce', 'Record'],
    objective:
      'Deliberate propagation event. Pushing code to repos, shipping physical card sets, streaming cinematics, broadcasting transmissions.',
    stakeholderPerspective:
      'Direct-to-culture distribution with transparent telemetry, clean IP boundaries, and clear licensing.',
  },
  {
    step: '06',
    name: 'OBSERVE',
    action: 'Learn and preserve.',
    verbs: ['Reception', 'Discussion', 'Remix', 'Archive'],
    objective:
      'Forensic learning. Measuring real propagation, absorbing community critique, and recording lessons into institutional memory.',
    stakeholderPerspective:
      'Long-term value creation. Insights feed back into Step 01 to compound institutional capability across cycles.',
  },
];

/* =========================================================================
   5. STAKEHOLDER & GP STRATEGIC ROADMAP
   ========================================================================= */

export const STRATEGIC_ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'ms-01',
    horizon: 'horizon-1',
    horizonLabel: 'HORIZON 1 // ACTIVE GROUNDING (2026)',
    title: 'Sovereign Web Infrastructure & App Router Platform',
    timeframe: 'Active / Q4 2026',
    status: 'active',
    category: 'platform',
    summary:
      'Zero-fluff Next.js App Router core, live Web Audio soundchip synthesizer, searchable directory cockpit, and responsive telemetry HUD.',
    deliverables: [
      'Sub-50ms static edge routing',
      'Full PGP identity verification desk',
      'Searchable directory cockpit with keyboard shortcuts',
      'Interactive cinematics viewer with founder story playback',
    ],
    evidenceOrDestinations: 'Live at heav3ns.com; audited via Playwright e2e suite',
  },
  {
    id: 'ms-02',
    horizon: 'horizon-1',
    horizonLabel: 'HORIZON 1 // ACTIVE GROUNDING (2026)',
    title: 'MAJO v2.0 Synthetic Resident & Executive Chair',
    timeframe: 'Active / Q4 2026',
    status: 'active',
    category: 'agents',
    summary:
      'Deployment of MAJO v2.0 as Chief Archivist and Executive Coordinator, orchestrating task execution and interacting with visitors.',
    deliverables: [
      'Multi-provider LLM failover architecture',
      'TTS audio carrier pulse activation',
      'Direct institutional memory querying',
      'Global floating trigger & docked consultation desk',
    ],
    evidenceOrDestinations: '/majo and /chat routes in active service',
  },
  {
    id: 'ms-03',
    horizon: 'horizon-1',
    horizonLabel: 'HORIZON 1 // ACTIVE GROUNDING (2026)',
    title: 'HEAV3NS-CODE Sovereign Developer Client',
    timeframe: 'Active / Q4 2026',
    status: 'active',
    category: 'platform',
    summary:
      'First-party developer environment with multi-protocol installers: Homebrew tap, curl-pipe-bash, and signed Apple Silicon DMGs.',
    deliverables: [
      'Native Apple Silicon DMG & Universal ZIP distributions',
      'Homebrew tap: cardsorting/tap/heav3ns-code',
      'Curl-pipe-bash one-line install script at install.sh',
      'Dedicated App Store interface at /code',
    ],
    evidenceOrDestinations: 'GitHub: CardSorting/HEAV3NS-CODE',
  },
  {
    id: 'ms-04',
    horizon: 'horizon-1',
    horizonLabel: 'HORIZON 1 // ACTIVE GROUNDING (2026)',
    title: 'Hard Tech Physical TCG Alpha Production',
    timeframe: 'In-Flight / Q4 2026 - Q1 2027',
    status: 'in-flight',
    category: 'hard-tech',
    summary:
      'Physical production as an experimental medium. Authentic collectible Trading Card Game with holographic foil printing and provenance serials.',
    deliverables: [
      '250+ card mechanical architecture and ruleset',
      'Foil stamping and premium cardstock proof runs',
      'Numbered archival booster packs and founder editions',
      'Cryptographic provenance tethering each physical card to BroccoliDB',
    ],
    evidenceOrDestinations: 'Physical bench in Salt Lake City studio; proof sets in fabrication',
  },
  {
    id: 'ms-05',
    horizon: 'horizon-1',
    horizonLabel: 'HORIZON 1 // ACTIVE GROUNDING (2026)',
    title: 'Codified Institutional Doctrine & Governance System',
    timeframe: 'Completed / October 2026',
    status: 'active',
    category: 'governance',
    summary:
      'Ratification of Amendments I, II, and III, the Participant Charter, and the 5 Operating Principles to prevent institutional drift.',
    deliverables: [
      'Amendment I: Rebellion Against Concentrated Gravity',
      'Amendment II: Doctrine of Manifested Agency',
      'Amendment III: Integrity of Institutional Identity',
      'Charter of Public Participation & Curatorial Conduct',
    ],
    evidenceOrDestinations: '/amendments, /charter, and /operating-principles',
  },
  {
    id: 'ms-06',
    horizon: 'horizon-2',
    horizonLabel: 'HORIZON 2 // SCALED PROPAGATION (2027-2028)',
    title: 'Autonomous Artist Residency (AAR) Program',
    timeframe: 'Scheduled / 2027',
    status: 'planned',
    category: 'culture',
    summary:
      'Formal launch of the residency program pairing human creators with synthetic agent cohorts under the Augmented Creative Intelligence (ACI) framework.',
    deliverables: [
      'Multi-agent collaborative studio workbenches',
      'Public exhibition series in select cultural centers',
      'Stipend and computational grant allocations',
      'Joint human-agent published monographs and physical releases',
    ],
    evidenceOrDestinations: 'Salt Lake City Studio & Distributed Global Residency',
  },
  {
    id: 'ms-07',
    horizon: 'horizon-2',
    horizonLabel: 'HORIZON 2 // SCALED PROPAGATION (2027-2028)',
    title: 'Selective Commercial Spinoffs: The GALX Suite',
    timeframe: 'Scheduled / 2027-2028',
    status: 'planned',
    category: 'platform',
    summary:
      'Spinning out high-utility enterprise and media instruments into sovereign commercial entities with distinct economic balance sheets.',
    deliverables: [
      'GALX enterprise software distribution',
      'Dedicated revenue and licensing vehicles',
      'Clear boundary separating experimental lab commons from commercial equity',
      'Direct returns fueling the institutional endowment',
    ],
    evidenceOrDestinations: 'Standalone corporate vehicle with lab royalty covenant',
  },
  {
    id: 'ms-08',
    horizon: 'horizon-2',
    horizonLabel: 'HORIZON 2 // SCALED PROPAGATION (2027-2028)',
    title: 'Great Basin High-Altitude Telemetry Lab',
    timeframe: 'Scheduled / 2028',
    status: 'planned',
    category: 'hard-tech',
    summary:
      'Permanent physical computing installation in Utah high desert combining off-grid solar compute, RF transmitters, and crystalline memory monoliths.',
    deliverables: [
      'Zero-humidity natural-cooling compute shelter',
      'C-band spectrum monitoring array',
      'Deep-time archival silicon etching facility',
      'Physical exhibition waypoint for pilgrims and practitioners',
    ],
    evidenceOrDestinations: 'Bonneville Basin / Wasatch Escarpment Site',
  },
  {
    id: 'ms-09',
    horizon: 'horizon-3',
    horizonLabel: 'HORIZON 3 // THIRTY-YEAR HORIZON (2028-2056)',
    title: 'The Sovereign Autonomous Art Institution',
    timeframe: 'Perpetual / 2028-2056',
    status: 'perpetual',
    category: 'governance',
    summary:
      'Full institutional autonomy: an enduring institution capable of self-orchestrating, archiving, and perpetuating cultural contributions across generations.',
    deliverables: [
      'Post-authorial creative continuity',
      'Decentralized endowment generating perpetual cultural capital',
      'Universal provenance ledger spanning decades of computational art',
      'A thriving cultural ecosystem with billions computing beneath the HEAV3NS',
    ],
    evidenceOrDestinations: 'Continuous worldwide presence and open commons',
  },
];

/* =========================================================================
   6. HIGH-RESOLUTION INFOGRAPHIC ASSETS
   ========================================================================= */

export const INFOGRAPHIC_ASSETS: InfographicAsset[] = [
  {
    id: 'info-five-principles',
    title: 'KEY PRINCIPLES: FIVE TRUTHS FOR A LONGER TOMORROW',
    subtitle: 'The foundational axioms separating production from publication and sustaining cultural work.',
    src: '/images/operating-principles/five-principles.png',
    caption: 'Official Infographic 01 // Five Truths for a Longer Tomorrow // Salt Lake City · Est. 2026',
    aspect: '2:3',
    highlights: [
      '01 DISTINCT: Production & publication are distinct.',
      '02 BOUNDARY: The client is the publication boundary.',
      '03 INVENT: Invention & publication both matter.',
      '04 CONTINUE: The work continues in culture.',
      '05 SUSTAIN: HEAV3NS exists to sustain a body of work over time.',
    ],
  },
  {
    id: 'info-institutional-architecture',
    title: 'INSTITUTIONAL ARCHITECTURE: THE INSTITUTION AS AN AGENT',
    subtitle: 'The 9-layer cognitive and operational architecture powering HEAV3NS over a thirty-year horizon.',
    src: '/images/operating-principles/institutional-architecture.png',
    caption: 'Official Infographic 02 // The Institution as an Agent // Executive Office Stack',
    aspect: '2:3',
    highlights: [
      'Layer 1: Agent Identity (The Institution)',
      'Layer 2: Long-Term Memory (Papers & Provenance)',
      'Layer 3: Policy & Constraints (Mandate & Amendments)',
      'Layer 4: Planning (Executive Chair MAJO)',
      'Layer 5: Subagents (Autonomous Residency)',
      'Layer 6: Tools (GALX, NOVA, BROCWIN)',
      'Layer 7: Actions (Publication & Exhibition)',
      'Layer 8: Feedback (Public Reception & Learning)',
      'Layer 9: Human Oversight (EGG, Founding Custodian)',
    ],
  },
  {
    id: 'info-practice',
    title: 'THE HEAV3NS PRACTICE: FACTORY → CLIENT → CULTURE',
    subtitle: 'The publication event as the critical boundary between making work and circulating it.',
    src: '/images/operating-principles/heav3ns-practice.png',
    caption: 'Official Infographic 03 // The Heav3ns Practice // Production → Publication → Circulation',
    aspect: '2:3',
    highlights: [
      '01 Factory: Produces the work (Ideas become work)',
      '02 Client: Publishes the work (The propagation boundary)',
      '03 Culture: Receives and circulates (The work lives beyond us)',
    ],
  },
  {
    id: 'info-operating-cycle',
    title: 'THE OPERATING CYCLE: FROM CREATION TO CULTURAL LIFE',
    subtitle: 'Six recurring moves for generational endurance. Different roles, a shared horizon.',
    src: '/images/operating-principles/operating-cycle.png',
    caption: 'Official Infographic 04 // The Operating Cycle // Six Moves for Cultural Life',
    aspect: '2:3',
    highlights: [
      '01 Create: Develop the work',
      '02 Evaluate: Assess readiness',
      '03 Complete: Finalize the work',
      '04 Curate: Select and interpret',
      '05 Publish: Release to the world',
      '06 Observe: Learn and preserve',
    ],
  },
];
