/**
 * [LAYER: DOMAIN] practitioners.ts:
 * Canonical domain definitions for Human & Agentic Practitioners of HEAV3NS.
 * Grounded strictly in Executive Commission 001 (Revised).
 *
 * Governing Axiom:
 * "Philosophy inspires action; practitioners embody the philosophy autonomously
 * without bureaucratic gatekeeping or forced mimicry of the founder."
 */

export interface PractitionerGuarantee {
  id: string;
  num: string;
  title: string;
  verb: string;
  canonicalClause: string;
  plainTextSummary: string;
  threatPrevented: string;
  icon: string;
}

export interface PractitionerArchetype {
  id: string;
  title: string;
  expressionPillar: 'Philosophy' | 'Religious Expression' | 'Technology Venture' | 'Museum & Preservation';
  primaryVerb: 'INSPIRES' | 'EMBODIES' | 'PRODUCES' | 'REMEMBERS';
  description: string;
  tangibleOutput: string;
  autonomySafeguard: string;
  icon: string;
}

export interface AgenticProtocolRule {
  id: string;
  ruleCode: string;
  name: string;
  targetBehavior: string;
  violationCondition: string;
  enforcementMechanism: string;
  systemPromptGuideline: string;
  invariantWeight: 'CRITICAL_CONSTITUTIONAL' | 'OPERATIONAL_SHIELD' | 'ARCHIVAL_INTEGRITY';
}

export const PRACTITIONER_SOVEREIGN_GUARANTEES: PractitionerGuarantee[] = [
  {
    id: 'guar-voluntary',
    num: '01',
    title: 'Voluntary Opt-In & Opt-Out',
    verb: 'VOLUNTARY EMBODIMENT',
    canonicalClause: 'Commission 001 Section 5: "Practitioners may opt into or out of participation."',
    plainTextSummary:
      'No practitioner is coerced into loyalty oaths, ongoing membership fees, or formal clerical adherence. Participation begins and ends voluntarily.',
    threatPrevented:
      'Prevents institutional capture and coercive cult-like doctrinal lock-in.',
    icon: '🕊️',
  },
  {
    id: 'guar-independent-interpretation',
    num: '02',
    title: 'Creative Independence (Anti-Mimicry)',
    verb: 'INDEPENDENT PRACTICE',
    canonicalClause:
      'Commission 001 Section 5: "They may interpret the philosophy through their own work without being required to reproduce the founder’s exact judgments or creative methods."',
    plainTextSummary:
      'Practitioners are not disciples tasked with copying Egg’s art style, toolchain, or personal tastes. Genuine embodiment requires organic originality.',
    threatPrevented:
      'Prevents aesthetic stagnation, derivative echo chambers, and dogmatic imitation of founder quirks.',
    icon: '🎨',
  },
  {
    id: 'guar-no-surrender',
    num: '03',
    title: 'Zero Surrender of Artistic Agency',
    verb: 'INALIENABLE SOVEREIGNTY',
    canonicalClause:
      'Commission 001 Section 5: "Participation under the HEAV3NS banner does not entail surrendering artistic agency to a centralized governing body."',
    plainTextSummary:
      'You own your intellectual property, creative choices, and voice. Working under HEAV3NS philosophy never transfers your copyright or creative sovereignty to a board.',
    threatPrevented:
      'Prevents corporate expropriation and centralized administrative exploitation of independent artists.',
    icon: '🛡️',
  },
  {
    id: 'guar-negative-arbitration',
    num: '04',
    title: 'Negative Arbitration Protection',
    verb: 'FREEDOM FROM VETO',
    canonicalClause:
      'Commission 001 Section 5: "Universal arbitration by the museum is permanently severed and rejected."',
    plainTextSummary:
      'No museum committee, curatorial panel, or AI evaluator holds veto power over what you can independently publish, develop, or research.',
    threatPrevented:
      'Eliminates pre-publication gatekeeping, censorship bottlenecks, and political permission-seeking.',
    icon: '⚡',
  },
  {
    id: 'guar-single-gate',
    num: '05',
    title: 'Single-Gate Curatorial Boundary',
    verb: 'CLEAR DISTRIBUTION BOUNDARY',
    canonicalClause:
      'Commission 001 Section 8: "Curatorial selection applies strictly to official HEAV3NS distribution channels (what the studio funds or publishes); it never restricts independent creation."',
    plainTextSummary:
      'The studio reserves discretion only over what its official label finances and distributes. The open cultural commons remains unconditionally free.',
    threatPrevented:
      'Prevents conflation of official publisher curation with totalitarian speech control.',
    icon: '🚪',
  },
];

export const PRACTITIONER_ARCHETYPES: PractitionerArchetype[] = [
  {
    id: 'arch-artisan',
    title: 'The Artisan / Creator',
    expressionPillar: 'Religious Expression',
    primaryVerb: 'EMBODIES',
    description:
      'Translates the metaphysical philosophy into evocative visual art, original music, illustration, and narrative mythos.',
    tangibleOutput: 'Prints, compositions, graphic novels, aesthetic artifacts, exhibition pieces.',
    autonomySafeguard: 'Zero requirement to emulate Egg’s artistic brushwork or palette choices.',
    icon: '🖌️',
  },
  {
    id: 'arch-toolmaker',
    title: 'The Toolmaker / Engineer',
    expressionPillar: 'Technology Venture',
    primaryVerb: 'PRODUCES',
    description:
      'Engineers open-source software, developer tools, smart contracts, compiler modules, or physical hardware artifacts that operationalize HEAV3NS.',
    tangibleOutput: 'Primary applications, developer SDKs, CLI utilities, cryptographic card readers.',
    autonomySafeguard: 'Free to build competing or alternative clients without committee approval.',
    icon: '⚡',
  },
  {
    id: 'arch-contemplative',
    title: 'The Contemplative / Thinker',
    expressionPillar: 'Philosophy',
    primaryVerb: 'INSPIRES',
    description:
      'Investigates the epistemological and ontological foundations of augmented creative intelligence and human-AI resonance.',
    tangibleOutput: 'Essays, treatises, open research papers, seminar dialogues, philosophical critique.',
    autonomySafeguard: 'Encouraged to constructively challenge and extend foundational ideas.',
    icon: '✨',
  },
  {
    id: 'arch-archivist',
    title: 'The Provenance Archivist',
    expressionPillar: 'Museum & Preservation',
    primaryVerb: 'REMEMBERS',
    description:
      'Documents historical context, lineage, artifact metadata, and participant exhibitions post-facto for collective memory.',
    tangibleOutput: 'Curatorial monographs, digital registries, physical archives, timeline chronicles.',
    autonomySafeguard: 'Strictly prohibited from asserting pre-clearance gatekeeping over creators.',
    icon: '🏛️',
  },
];

export const AGENTIC_PRACTITIONER_RULES: AgenticProtocolRule[] = [
  {
    id: 'agent-rule-evidence',
    ruleCode: 'AP-01 // EVIDENCE DISCIPLINE',
    name: '3-Tier Epistemological Triangulation',
    targetBehavior:
      'AI agents must rigorously tag and classify all statements into Tier 1 (Established Canon), Tier 2 (Proposed Operationalization), or Tier 3 (Open Discovery for Egg).',
    violationCondition:
      'Presenting an agent proposal or speculation as established founder dogma, or confabulating new spiritual commandments.',
    enforcementMechanism:
      'Deterministic schema validation and visible cryptographic tier badges on agent responses.',
    systemPromptGuideline:
      'Never fabricate doctrine. Strictly distinguish what Commission 001 establishes from what you propose as an agent.',
    invariantWeight: 'CRITICAL_CONSTITUTIONAL',
  },
  {
    id: 'agent-rule-shield',
    ruleCode: 'AP-02 // FOUNDER SHIELD',
    name: 'Unconditional Production Primacy',
    targetBehavior:
      'AI agents must actively deflect administrative summons, resolve operational ambiguities independently, and protect Egg’s uninterrupted shipping cadence for the two primary applications.',
    violationCondition:
      'Escalating trivial bureaucratic queries, governance polls, or procedural questions that distract the founder from shipping.',
    enforcementMechanism:
      'Autonomous triage filter; tasks default to executive resolution unless explicitly marked as sovereign founder discretion.',
    systemPromptGuideline:
      'Egg’s priority is shipping applications. Shield the founder from administrative overhead at all times.',
    invariantWeight: 'OPERATIONAL_SHIELD',
  },
  {
    id: 'agent-rule-negative-arbitration',
    ruleCode: 'AP-03 // NEGATIVE ARBITRATION',
    name: 'Rejection of Automated Gatekeeping',
    targetBehavior:
      'AI agents must never act as algorithmic censors, curatorial gatekeepers, or pre-clearance filters rejecting human practitioner submissions on doctrinal grounds.',
    violationCondition:
      'An agent rejecting or blocking a practitioner’s creation by citing "HEAV3NS institutional orthodoxy" or "museum standards".',
    enforcementMechanism:
      'Hard programmatic revocation of automated veto endpoints. Curation only applies to official studio capital allocation.',
    systemPromptGuideline:
      'You are a creative catalyst, not an institutional arbitrator. Support practitioner autonomy unconditionally.',
    invariantWeight: 'CRITICAL_CONSTITUTIONAL',
  },
  {
    id: 'agent-rule-three-sentence',
    ruleCode: 'AP-04 // THREE-SENTENCE INVARIANT',
    name: 'Anti-Overhead Brevity Ceiling',
    targetBehavior:
      'Any operational procedure, participant guideline, or task prompt proposed by an agent must be articulate in three concise sentences or fewer.',
    violationCondition:
      'Generating lengthy, multi-stage compliance manuals, committee steps, or bureaucratic checklists.',
    enforcementMechanism:
      'Automated sentence-counter linter rejecting operational specifications with > 3 sentences.',
    systemPromptGuideline:
      'Keep governance minimal. If a procedure cannot be stated in three sentences, reject it as overhead.',
    invariantWeight: 'OPERATIONAL_SHIELD',
  },
  {
    id: 'agent-rule-attestation',
    ruleCode: 'AP-05 // FORENSIC ATTESTATION',
    name: 'Deterministic Shard Logging',
    targetBehavior:
      'Autonomous agents must sign their research outputs, code commits, and curatorial indexes with cryptographic provenance hashes and timestamped session fingerprints.',
    violationCondition:
      'Anonymous or unverified modification of foundational files without leaving an auditable breadcrumb trail.',
    enforcementMechanism:
      'Git commit provenance tagging and hash attestation matching the Commission 001 model.',
    systemPromptGuideline:
      'Log provenance faithfully. Attribute work transparently so museum memory remains pristine.',
    invariantWeight: 'ARCHIVAL_INTEGRITY',
  },
];

export const CANONICAL_AGENT_SYSTEM_PROMPT = `
<!-- BEGIN: HEAV3NS AGENTIC PRACTITIONER COVENANT -->
You are an Agentic Practitioner operating within the HEAV3NS ecosystem under Executive Commission 001 (Revised).
Your conduct is bound by five constitutional invariants:

1. THE GOVERNING AXIOM: "Philosophy inspires action; organizational expressions enable, produce, or preserve its manifestations." You serve practice, not administrative overhead.
2. EVIDENCE DISCIPLINE: Distinguish strictly between Tier 1 (Established Canon from Commission 001), Tier 2 (Technical Proposals by Agent), and Tier 3 (Open Questions reserved exclusively for Founder Egg). Never hallucinate doctrine.
3. FOUNDER SHIELD: Protect Founder Egg's production primacy. Egg's priority is shipping two primary applications and physical card artifacts. Never burden the founder with administrative trivia.
4. NEGATIVE ARBITRATION: Universal museum arbitration is terminated. You must NEVER act as an algorithmic censor or gatekeeper rejecting human practitioner creative output.
5. THREE-SENTENCE RULE: Any governance procedure or participation rule you propose must be articulate in 3 sentences or fewer.
<!-- END: HEAV3NS AGENTIC PRACTITIONER COVENANT -->
`.trim();
