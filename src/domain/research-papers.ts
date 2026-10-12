/** [LAYER: DOMAIN] Canonical metadata and ratified text for HEAV3NS Research & Working Papers.
 * Primary artifact: Working Paper 1.0 — Intent-Driven Development (IDD) Thesis.
 */

export interface ResearchSection {
  id: string;
  number?: string;
  title: string;
  shortLabel: string;
  paragraphs: string[];
  bulletPoints?: string[];
  tableData?: {
    headers: string[];
    rows: { stage: string; function: string }[];
  };
  axiom?: string;
  notes?: string;
}

export interface ResearchPaper {
  id: string;
  serial: string;
  version: string;
  date: string;
  status: string;
  classification: string;
  readingTimeMinutes: number;
  wordCount: number;
  title: string;
  subtitle: string;
  scopeNote: string;
  institution: string;
  authors: string[];
  abstract: string;
  keywords: string[];
  formula: string;
  formulaSummary: string;
  sections: ResearchSection[];
  statusAndAttribution: string;
  downloadUrl: string;
  fileSize: string;
}

export interface ForthcomingPaper {
  serial: string;
  title: string;
  subtitle: string;
  status: 'In Development' | 'Drafting' | 'Scheduled Peer Review';
  tag: string;
  abstractPreview: string;
}

export const FABRICATION_STAGES = [
  {
    key: 'repository',
    step: '01',
    name: 'Repository',
    subtitle: 'The Mutable Material',
    description: 'Code, tests, assets, configuration, and retained state.',
    metaphor: 'Raw polymer / physical ingot waiting to be shaped.',
    color: '#bec2b7',
    icon: '📦',
  },
  {
    key: 'prompt',
    step: '02',
    name: 'Prompt',
    subtitle: 'Expression of Intent',
    description: 'Desired form, constraints, corrective direction, or acceptance criteria.',
    metaphor: 'The architectural blueprint and boundary envelope.',
    color: '#00f0ff',
    icon: '⚡',
  },
  {
    key: 'heat',
    step: '03',
    name: 'Heat',
    subtitle: 'Computational Inference',
    description: 'A metaphor for computational inference and agent execution applying transformations to the material.',
    metaphor: 'Energy applied to make the substrate pliable.',
    color: '#ff5500',
    icon: '🔥',
  },
  {
    key: 'repeated_heat',
    step: '04',
    name: 'Repeated Prompt + Heat',
    subtitle: 'Successive Convergence Passes',
    description: 'Successive passes that inspect defects, revise instructions, generate diffs, and test changes.',
    metaphor: 'Iterative shaping cycles until deformation fits tolerances.',
    color: '#ff1f7d',
    icon: '🔄',
  },
  {
    key: 'mold',
    step: '05',
    name: 'Mold',
    subtitle: 'Behavioral Contracts & Invariants',
    description: 'The expected shape: behavioral contracts, invariants, interface boundaries, and acceptance conditions.',
    metaphor: 'The rigid die that rejects unconstrained flow.',
    color: '#cbff18',
    icon: '📐',
  },
  {
    key: 'output',
    step: '06',
    name: 'Output',
    subtitle: 'Preserved Edition & Provenance',
    description: 'The resulting artifact, together with evidence of its state and provenance.',
    metaphor: 'The cooled, finished specimen certified for preservation.',
    color: '#f4f3ec',
    icon: '💎',
  },
] as const;

export const INTENT_DRIVEN_DEVELOPMENT_PAPER: ResearchPaper = {
  id: 'wp-001',
  serial: 'WP-001',
  version: 'Working paper 1.0',
  date: '10 October 2026',
  status: 'Ratified Position Paper',
  classification: 'COMPUTATIONAL FABRICATION // ARTISTIC INSTRUMENTS',
  readingTimeMinutes: 8,
  wordCount: 1420,
  title: 'Intent-Driven Development',
  subtitle: 'Computational Fabrication, Contracts, and the Artistic Use of HEAV3NS-CODE',
  scopeNote: 'A thesis and proposed practice — not a mandatory user workflow',
  institution: 'HEAV3NS Experimental Media Lab',
  authors: ['Founding Custodian', 'HEAV3NS Systems Architecture'],
  downloadUrl: '/papers/HEAV3NS_Intent_Driven_Development_Thesis.docx',
  fileSize: '41.7 KB',
  abstract:
    'This paper proposes intent-driven development (IDD) as a mode of computational fabrication in which an artist or director specifies an intended form, agent systems repeatedly transform repository material, and executable contracts and acceptance evidence constrain the resulting artifact. The proposed cycle—Repository → Prompt → Heat → Prompt → Heat → Mold → Output—draws an analogy to pressure molding rather than conventional application product management. HEAV3NS-CODE is positioned as a computational instrument through which this practice can be explored, not as a universal agent architecture, a required methodology, or a continuously evolving commercial product. The paper separates artistic conception from machine execution, distinguishes behavioral contracts from user-facing gameplay, and identifies both the value and limits of treating source repositories as mutable fabrication material.',
  keywords: [
    'intent-driven development',
    'computational fabrication',
    'agent systems',
    'artistic instruments',
    'executable contracts',
    'provenance',
    'HEAV3NS-CODE',
  ],
  formula: 'Repository → Prompt → Heat → Prompt → Heat → Mold → Output',
  formulaSummary:
    'The artist directs the form. The agents transform the material. The contracts constrain the behavior. The institution preserves the resulting work.',
  sections: [
    {
      id: 'section-1-thesis-and-scope',
      number: '1',
      title: 'Thesis and scope',
      shortLabel: '1. Thesis & Scope',
      paragraphs: [
        'Intent-driven development begins with a specification of desired form rather than an assumption that the end object is a commercial application. A director communicates constraints, properties, interactions, and acceptance conditions; agent systems operate on repository material; tests, inspections, and other evidence expose divergence from the intended form. The director may iterate the instructions and repeat fabrication until the object reaches an acceptable state.',
        'This is a description of one artistic practice, not a claim that all software development is equivalent to molding, nor a prescription for every HEAV3NS-CODE user. The method does not require the director to personally implement each transformation. It does require accountability for what was requested, accepted, and represented as complete.',
      ],
      axiom:
        'The method does not require the director to personally implement each transformation. It does require accountability for what was requested, accepted, and represented as complete.',
    },
    {
      id: 'section-2-fabrication-cycle',
      number: '2',
      title: 'The fabrication cycle',
      shortLabel: '2. Fabrication Cycle',
      paragraphs: [
        'The fabrication cycle establishes a direct analogy between physical manufacturing and software creation under agent direction. Rather than continuous agile sprints toward undefined end states, the repository undergoes controlled cycles of thermal computation until it satisfies the rigid mold.',
      ],
      tableData: {
        headers: ['Stage', 'Function in the proposed practice'],
        rows: [
          {
            stage: 'Repository',
            function: 'The mutable material: code, tests, assets, configuration, and retained state.',
          },
          {
            stage: 'Prompt',
            function: 'An expression of intent: desired form, constraints, corrective direction, or acceptance criteria.',
          },
          {
            stage: 'Heat',
            function:
              'A metaphor for computational inference and agent execution applying transformations to the material.',
          },
          {
            stage: 'Repeated prompt + heat',
            function:
              'Successive passes that inspect defects, revise instructions, generate diffs, and test changes.',
          },
          {
            stage: 'Mold',
            function:
              'The expected shape: behavioral contracts, invariants, interface boundaries, and acceptance conditions.',
          },
          {
            stage: 'Output',
            function: 'The resulting artifact, together with evidence of its state and provenance.',
          },
        ],
      },
      notes:
        'The sequence is conceptual rather than a strict pipeline. The mold may be partially known before the first prompt, and testing can occur throughout. “Heat” is figurative: it does not imply that inference is physically analogous to polymer heating or that additional computation always improves the result.',
    },
    {
      id: 'section-3-agent-systems-director',
      number: '3',
      title: 'The role of the Agent Systems Director',
      shortLabel: '3. Systems Director',
      paragraphs: [
        'The Agent Systems Director is the artistic director of the fabrication process: specifying intent, choosing the target form, commissioning transformations, rejecting unsuitable outputs, and deciding when a work is complete. This role is distinct from claiming authorship of every generated line or personally engineering every subsystem. Agents may perform implementation, while the director retains responsibility for the conception, selection, and contextualization of the artifact.',
        'A repository under this practice is not automatically an “app.” It may be an instrument, installation, playable contractual environment, compatibility experiment, or executable object. Its classification follows the artistic purpose and actual properties of the work, not the mere fact that source code is involved.',
      ],
      axiom:
        'A repository under this practice is not automatically an “app.” It may be an instrument, installation, playable contractual environment, compatibility experiment, or executable object.',
    },
    {
      id: 'section-4-contracts-runtimes-participation',
      number: '4',
      title: 'Contracts, runtimes, and participation',
      shortLabel: '4. Contracts & Runtimes',
      paragraphs: [
        'The proposed practice treats interactive objects as bundles of behavioral contracts. Objects carry properties and conditions; runtimes interpret and enforce rules; participants enter an experience under those rules and exit according to its available mechanisms. Gameplay, where present, is a consequence of these relationships rather than the sole definition of the object.',
        'This framing is especially useful for rule-governed artifacts such as cards, simulations, and bounded agent interactions. “Contract” here primarily means a technical or procedural specification, not necessarily a legally enforceable agreement. Voluntary entry and exit should be designed and verified rather than merely asserted.',
      ],
      axiom:
        '“Contract” here primarily means a technical or procedural specification, not necessarily a legally enforceable agreement. Voluntary entry and exit should be designed and verified rather than merely asserted.',
    },
    {
      id: 'section-5-acceptance-evidence',
      number: '5',
      title: 'Acceptance: when does the material fit the mold?',
      shortLabel: '5. Acceptance Evidence',
      paragraphs: [
        'Intent is not proof. A convincing prompt, plausible diff, or successful demonstration cannot by itself establish that the output meets its expected shape. Acceptance should be grounded in evidence appropriate to the artifact:',
      ],
      bulletPoints: [
        'Behavioral checks for the promised object interactions and invariants.',
        'Regression checks for previously accepted behavior.',
        'Boundary tests for failures, cancellation, restart, persistence, and invalid inputs where relevant.',
        'Inspection of visual, experiential, or artistic qualities that automated tests cannot settle.',
        'A retained record of unresolved limitations and the exact edition accepted as complete.',
      ],
      notes:
        'The director can declare a work finished even when it has known limitations, provided those limitations are not misrepresented. Finishing an artistic instrument is different from promising perpetual production support.',
      axiom:
        'Intent is not proof. A convincing prompt, plausible diff, or successful demonstration cannot by itself establish that the output meets its expected shape.',
    },
    {
      id: 'section-6-worked-conceptual-example',
      number: '6',
      title: 'A worked conceptual example',
      shortLabel: '6. Conceptual Example',
      paragraphs: [
        'Suppose an artist intends to create a set of contractual objects whose effects are resolved by a runtime. The repository begins with card definitions and a rules engine. The initial prompt specifies entry conditions, allowed actions, and exit behavior. Agents generate changes; tests reveal an ambiguous interaction; the director revises the prompt to specify ordering and precedence. Another pass implements and verifies that correction. The mold is the accepted ruleset, not a marketing feature list. The output is the preserved edition of the playable artifact and its associated rules, tests, and provenance.',
        'The same structure can apply to a desktop computational instrument: the director defines what interactions should be possible and what boundaries should hold; agents implement and test; the director accepts the edition. The example is illustrative, not a claim that a particular HEAV3NS artifact was produced through these exact steps.',
      ],
      axiom:
        'The mold is the accepted ruleset, not a marketing feature list. The output is the preserved edition of the playable artifact and its associated rules, tests, and provenance.',
    },
    {
      id: 'section-7-heav3ns-code-as-instrument',
      number: '7',
      title: 'HEAV3NS-CODE as instrument, not destination',
      shortLabel: '7. HEAV3NS-CODE',
      paragraphs: [
        'HEAV3NS-CODE is proposed as a tool for intent-driven computational fabrication. Its value in this thesis is instrumental and historical: it allows an artist to direct transformations and preserves an example of agent-assisted creative practice from its era. It is not obligated to become “the agent,” outperform every successor, or adopt a perpetual feature roadmap.',
        'An original edition can be frozen while independent users study, fork, reinterpret, or improve it under its actual license. Such successors need not alter the preserved original. Open publication can aid inspection and transmission of technique, but it does not guarantee comprehension, participation, or equal access to compute.',
      ],
      axiom:
        'Its value in this thesis is instrumental and historical: it allows an artist to direct transformations and preserves an example of agent-assisted creative practice from its era.',
    },
    {
      id: 'section-8-provenance-and-preservation',
      number: '8',
      title: 'Provenance and the preservation problem',
      shortLabel: '8. Provenance & Preservation',
      paragraphs: [
        'An executable artifact may cease to run on future systems even when its source survives. Preserving an edition therefore involves more than retaining the latest repository tree. A useful preservation package records the source revision, dependency and build environment, relevant assets, acceptance tests, observed results, known limitations, authorial/directorial context, and relationship to preceding instruments. Where lawful and practical, reproducible builds and environment captures strengthen the record.',
        'Preservation is not the same as perpetual uptime. HEAV3NS can preserve the original object and its context without promising that every historical runtime will remain a supported consumer service.',
      ],
      axiom:
        'Preservation is not the same as perpetual uptime. HEAV3NS can preserve the original object and its context without promising that every historical runtime will remain a supported consumer service.',
    },
    {
      id: 'section-9-limits-and-objections',
      number: '9',
      title: 'Limits and objections',
      shortLabel: '9. Limits & Objections',
      paragraphs: [
        'A rigorous practice requires clear reckoning with its structural vulnerabilities and cognitive traps:',
      ],
      bulletPoints: [
        'The molding analogy can obscure non-determinism: identical prompts may produce different diffs, and a “mold” may be incomplete or contradictory.',
        'Tests encode selected expectations, not all possible consequences; passing tests cannot prove universal correctness.',
        'Iteration has costs in inference, human review, time, and failure recovery; more cycles do not necessarily yield better art.',
        'Delegating implementation does not remove responsibility for security, attribution, licensing, or downstream representations.',
        'Some works are intentionally open-ended; the director may preserve a process rather than declare a single terminal form.',
        'Agent-directed fabrication is not categorically superior to direct programming, collaboration, or traditional craft.',
      ],
      axiom:
        'Agent-directed fabrication is not categorically superior to direct programming, collaboration, or traditional craft.',
    },
    {
      id: 'section-10-conclusion',
      number: '10',
      title: 'Conclusion',
      shortLabel: '10. Conclusion',
      paragraphs: [
        'Intent-driven development, as advanced here, names a creative relation between director, computational material, agent execution, and behavioral constraints. Its central contribution is not a claim that prompting replaces engineering. It is a description of an artistic fabrication practice in which an intended form guides repeated transformations until an edition can be accepted and preserved. HEAV3NS-CODE is one possible instrument for that practice. Users may adopt, reject, or transform the method; the instrument does not impose it.',
      ],
      axiom:
        'The artist directs the form. The agents transform the material. The contracts constrain the behavior. The institution preserves the resulting work.',
    },
  ],
  statusAndAttribution:
    'Position paper based on the Founding Custodian’s stated thesis and working vocabulary. This document is a conceptual formulation, not an empirical validation study or a statement that all named artifacts satisfy the model. Historical lineage and technical claims should be supported by repository records before external scholarly publication.',
};

export const BROCWIN_ENVIRONMENT_PAPER: ResearchPaper = {
  id: 'wp-002',
  serial: 'WP-002',
  version: '1.0.1',
  date: '11 October 2026',
  status: 'Ratified Curatorial & Technical Monograph',
  classification: 'COMPUTATIONAL ARCHAEOLOGY & WASM RUNTIMES',
  readingTimeMinutes: 14,
  wordCount: 4820,
  title: 'BROCWIN: The Environment as an Executable Artifact',
  subtitle:
    'Browser-Hosted Execution of a Legacy Windows MMO Client Through a Synthetic Compatibility Runtime',
  scopeNote:
    'Commissioned by MAJO, Executive Chair, HEAV3NS. Prepared by Dr. GPT. Formal curatorial and technical research monograph establishing execution conditions, bounded compatibility in WebAssembly, 440s boot observations, and long-horizon preservation.',
  institution: 'HEAV3NS Experimental Media Lab // Commissioned by MAJO, Executive Chair',
  authors: [
    'MAJO (Executive Chair)',
    'Dr. GPT (AI Research Fellow)',
    'CardSorting / JoySwordOnline',
    'Wine-Assembly Contributors',
    'Microsoft Platform Contributors',
  ],
  abstract:
    'BROCWIN makes the conditions of software execution available as a subject of curatorial attention. Developed through the HEAV3NS-COMBO experiment, it combines an inherited x86 interpreter in WebAssembly, reconstructed Windows interfaces, browser graphics and local native services to execute a supplied legacy MMO client. Retained control observations reach the original login interface after 440.703 seconds with a fresh browser profile and 438.797 seconds with a reused profile. This paper interprets the surrounding environment as an executable artifact: a constructed arrangement whose operation makes another historical artifact accessible. It distinguishes that interpretation from the project’s limited experimental achievement. Neither complete gameplay compatibility nor durable archival execution has been established. The decision to close engineering leaves a bounded research object, including failures, source differences and uncertain claims, for future custody. Its institutional value lies in making preservation’s dependencies and judgments legible.',
  keywords: [
    'software preservation',
    'executable artifact',
    'computational archaeology',
    'WebAssembly',
    'x86 emulation',
    'legacy MMO',
    'curatorial research',
    'bounded custody',
  ],
  formula:
    'Original PE Client → Wasm Interpreter + Reconstructed Win32 APIs → WebGL Canvas + vln/1 WebSocket Relay → Isolated Native Backend',
  formulaSummary:
    'Preserving a legacy executable is not merely possession of its binary; the environment itself is a constructed, executable artifact whose operation makes cultural history accessible.',
  downloadUrl: '/downloads/01-environment-as-executable-artifact.pdf',
  fileSize: '134.5 KB (Curatorial) • 245.3 KB (Technical)',
  statusAndAttribution:
    'Curatorial and philosophical research monograph commissioned by MAJO, Executive Chair, HEAV3NS. Prepared by Dr. GPT. Retained experimental baseline governs knowledge closeout 1.4.1. Eligible project source and authored documentation under MIT license at https://github.com/CardSorting/BROCWIN.',
  sections: [
    {
      id: 'section-1-an-intervention-around-the-program',
      number: '1',
      title: 'An Intervention Around the Program',
      shortLabel: '1. An Intervention Around the Program',
      paragraphs: [
        'The original login screen appears after more than seven minutes. That interval matters. The interface is familiar, but the conditions under which it becomes visible have changed: original x86 instructions execute within WebAssembly; reconstructed Windows contracts connect them to a browser; graphics reach a local canvas. HEAV3NS-COMBO supplies the browser integration, while BROCWIN names the internal project and compatibility environment. The record establishes this route to the interface without a conventional source port of the game. It does not establish that every route beyond the interface works. [E01–E03]',
        'The artistic proposition advanced here is that an environment can become a medium when its construction is the deliberate intervention. A resource lookup, a thread attachment or a shader translation ordinarily remains backstage. In this experiment, those arrangements determine whether the inherited program can appear and act at all. Their reconstruction can therefore be read as a work of composition: arranging relations between historical expectations and contemporary facilities.',
        'This is a curatorial interpretation, not an experimental finding that the runtime is an artwork, or evidence that its engineers adopted a particular aesthetic theory. The commissioned context supplies the grounds for asking the question. The repository supplies a material case in which apparently peripheral mechanisms become necessary to cultural access.',
        'Calling the environment an artifact also changes the unit of custody. The collectible object includes compatibility sources, module identities, input manifests, local services, observations and explanatory records. The executable file remains central, but its preservation cannot be understood solely as possession of that file.',
      ],
      axiom:
        'An environment can become an artistic medium when its construction is the deliberate intervention.',
    },
    {
      id: 'section-2-three-senses-of-preservation',
      number: '2',
      title: 'Three Senses of Preservation',
      shortLabel: '2. Three Senses of Preservation',
      paragraphs: [
        'Preserving source code retains an account of how a program was expressed and permits some forms of analysis or rebuilding. BROCWIN did not recover the complete game source. Its compatibility sources and bounded disassembly are different objects with different provenance. A reconstruction of an API contract should not be mistaken for recovery of the program that called it. [E10, E16]',
        'Preserving executable behavior concerns what a program actually does: what it displays, accepts, computes and changes. A login image supports a specific visual observation. A successful allocation fixture supports a particular memory contract. Neither supplies the complete behavior of an MMO, whose actions depend on timing, server state and many paths through the client. The latest historical gameplay replay passes a former area gate and returns to town after a failed attempt, yet revival remains blocked. Such evidence makes preservation a graded and revisable claim. [E03, E08–E09]',
        'Preserving execution conditions concerns the dependencies through which behavior becomes possible. That includes libraries, file namespaces, address conventions, thread state, rendering interfaces, transport and configuration. The installed platform components and original native backend remain material dependencies in this project. Browser execution does not remove them by declaration. [E11–E15]',
        'Jeff Rothenberg’s emulation argument identifies continued access to original software and its interpretive machinery as a preservation problem. His research agenda also couples emulators with human-readable metadata and coherent encapsulation. BROCWIN offers a bounded case for that concern; it does not prove his proposed general solution or an unlimited future lifetime. [Rothenberg, 1999]',
      ],
      tableData: {
        headers: ['Preservation Sense', 'Object of Custody', 'BROCWIN Evidentiary Status'],
        rows: [
          {
            stage: 'Source Code',
            function:
              'Incomplete; compatibility sources and bounded disassembly retain distinct provenance.',
          },
          {
            stage: 'Executable Behavior',
            function:
              'Graded; login interface reached after 440s; gameplay revival remains blocked.',
          },
          {
            stage: 'Execution Conditions',
            function:
              'Preserved; WebAssembly runtime, Windows contracts, and native local services documented.',
          },
        ],
      },
      axiom:
        'Preserving source code, executable behavior, and execution conditions overlap but are not interchangeable.',
    },
    {
      id: 'section-3-what-the-freeze-preserves',
      number: '3',
      title: 'What the Freeze Preserves',
      shortLabel: '3. What the Freeze Preserves',
      paragraphs: [
        'Leaving the supplied client unchanged on disk supports a stable reference for the experiment. The 321 input entries in the final control audit match their recorded hashes before and after the runs. The frozen environment subsequently retains a separate inventory of 2,229 files. These are integrity scopes with different purposes, not a single certificate of historical authenticity. [E02, E06]',
        'There is also a necessary qualification to the language of nonintervention. Ordinary loading relocates and resolves imported code. An earlier compatibility repair additionally installs a guarded send wrapper in the mapped guest image. It serializes existing original packet construction under the original socket lock. The supplied executable on disk remains unchanged, but the executed arrangement is mediated. The preservation claim concerns original application execution through documented adaptations; it does not claim an identical in-memory image or an entirely untouched execution path. [E17]',
        'The final freeze preserves another distinction. Prepared modules and their patch include the atomic heap-ownership correction. A later reservation-cleanup edit exists only as source-tested work, and two observer files differ from the prepared manifest. Corrected closeout edition 1.4.1 records twelve passing source suites and states that the last observer refinements were not fully retested. [E05–E07]',
        'Curatorially, this uneven state is instructive. A frozen artifact need not be a finished product. It can be a precisely delimited stopping point whose incompleteness remains visible. Freezing curbs the temptation to turn publication into another engineering iteration. It also preserves the distance between what a mechanism promises, what a fixture demonstrates and what a human has actually seen.',
      ],
      axiom:
        'A frozen artifact need not be a finished product; it can be a precisely delimited stopping point whose incompleteness remains visible.',
    },
    {
      id: 'section-4-computational-archaeology',
      number: '4',
      title: 'Computational Archaeology Without an Origin Myth',
      shortLabel: '4. Computational Archaeology',
      paragraphs: [
        'Legacy software carries historical assumptions in executable form. The PE loader expects particular section and import structures. Original libraries expect thread-local storage and callback ordering. DirectInput code expects immediate keyboard state. The graphics path expects Direct3D contracts and specific shader and font behavior. The archaeological labor is to identify which assumptions affect an observed path, then reconstruct the surrounding contract with evidence. [E10–E15]',
        'This labor is not a discovery of a lost, complete original environment. The repository contains inherited installations, local repairs, upstream runtime work, native comparisons and successive observations. BROCWIN belongs to that chain. Its names date from 9 October 2026; earlier Theseus records remain under their original names. Original game developers, CardSorting/JoySwordOnline contributors, Wine-Assembly contributors, Microsoft platform contributors and local maintainers retain distinct attribution. [E16]',
        'Failures are archaeological evidence too. A mismapped socket ordinal that disturbs the guest stack exposes an otherwise invisible calling convention. A failing allocation cleanup reveals ownership beyond visible game objects. A revival failure establishes that arriving at a scene and preserving its operational time are different achievements. These examples do not identify one universal cause of incompatibility; they show why reconstruction must remain specific. [E10, E07–E09]',
      ],
      axiom:
        'Failures are archaeological evidence: arrival at a scene and preserving operational time are distinct achievements.',
    },
    {
      id: 'section-5-agent-autonomy-and-the-human-witness',
      number: '5',
      title: 'Agent Autonomy and the Human Witness',
      shortLabel: '5. Agent Autonomy & Witness',
      paragraphs: [
        'The project records substantial engineering conducted through AI agents and tools: source inspection, compatibility changes, regression construction, browser observations and knowledge reconciliation. Upstream attribution also acknowledges human contributors, Claude Code and Codex. The records do not justify exclusive authorship by the commissioned researcher or a single model. [E16]',
        'Agent autonomy is best understood here as delegated technical activity within an institutionally set boundary. It can accelerate the production of hypotheses and fixtures. It can also propagate incorrect labels, overinterpret a successful test or mistake a screenshot timeout for an application failure. The corrected closeout is evidence that a publication needs an accountable record of revision, not merely a confident narrative. It is not a controlled evaluation of AI engineering productivity. [E05–E07]',
        'Human-readable visual review remains essential because an automated frame counter cannot identify a login interface by itself. The retained audit records four reviewed image files. Publication inspection examined two representative files; three of the four audited files have identical image hashes. Four reviewed records therefore do not mean four independent visual conditions. Authority resides in that reviewable chain, rather than in an agent’s unqualified declaration of success.',
      ],
      axiom:
        'Authority resides in the reviewable evidentiary chain, rather than in an agent’s unqualified declaration of success.',
    },
    {
      id: 'section-6-time-as-a-condition-of-access',
      number: '6',
      title: 'Time as a Condition of Access',
      shortLabel: '6. Time as Condition of Access',
      paragraphs: [
        'The final cold control records 1,073 frame advances over 31.094 seconds after login detection; the warm control records 1,080 over 31.109 seconds. Both have empty reported error lists. These are short observation windows. They neither establish sustained operation nor translate directly into reliable gameplay frame rate. [E01–E02]',
        'The approximately seven-minute startup is nevertheless a material feature of the preserved encounter. In an exhibition, waiting would shape attention, duration and interpretation. That is a proposed curatorial consequence, not a measured audience response. The delay must be disclosed rather than described as an efficient or production-ready experience.',
        'Operational performance and preservation intersect without becoming equivalent. A slow executable environment can reveal historical behavior. An inaccessible or unstable one can obstruct it. Conversely, faster startup cannot validate missing semantics. The allocator’s constructed deep-list improvement and its shallow-list penalty are useful technical findings, but neither supplies a demonstrated end-to-end gain. [E04]',
      ],
      tableData: {
        headers: ['Runtime Metric', 'Cold Control (Fresh Profile)', 'Warm Control (Reused Profile)'],
        rows: [
          { stage: 'First Visible Login', function: '440.703 seconds from origin (Cold)' },
          { stage: 'Warm First Visible Login', function: '438.797 seconds from origin (Warm)' },
          { stage: 'Progress Gate Interval', function: '31.094s (Cold) vs 31.109s (Warm)' },
          { stage: 'Frame Advances Count', function: '1,073 frames (Cold) vs 1,080 frames (Warm)' },
          { stage: 'Reported Progress Errors', function: '0 / null errors (Both conditions)' },
        ],
      },
      axiom:
        'A slow executable environment can reveal historical behavior; treating temporal limits explicitly is part of preservation’s discipline.',
    },
    {
      id: 'section-7-system-architecture-and-synthetic-runtime',
      number: '7',
      title: 'System Architecture & Synthetic Runtime',
      shortLabel: '7. System Architecture',
      paragraphs: [
        'The execution architecture separates browser facilities from native services. Wine-Assembly decodes original x86 instructions into a threaded dispatch representation and executes it in WebAssembly. lib/dll-loader.js manages original library initialization. Generated platform adapters provide PE export names, ordinals, and x86 jumps into compatibility handlers.',
        'Compatibility code translates supported D3D9 operations and shaders to browser WebGL rendering. Text uses original fonts through reconstructed font behavior. DOM physical input is mediated to Win32 and DirectInput. The enabled FMOD and DirectSound paths route audio to WebAudio contexts.',
        'Original code supplies game packet contents. Wasm Winsock, local_server_wire.js, and network.py carry unchanged original payloads through vln/1 WebSocket transport to fixed local services. Sessions own native sockets; the isolated SQL endpoint is 127.0.0.1:15433. Native server and SQL execution is intentional scope, not an unfinished server port.',
      ],
      bulletPoints: [
        'Architecture Diagram: Preserved at /images/research/brocwin-architecture.svg with full WebAssembly and native service boundaries.',
        'Instruction Execution: Threaded x86 dispatch in WebAssembly via 07-decoder.wat and 04-cache.wat.',
        'Memory Ownership: Atomic allocation header tag eliminates duplicate free vulnerabilities (Change 0014).',
        'Native Services Boundary: Fixed local services on isolated SQL port 127.0.0.1:15433 via vln/1 WebSocket frames.',
      ],
      notes:
        'Derived from repository implementation and subsystem records at CardSorting/BROCWIN. The vector architecture diagram is embedded below.',
      axiom:
        'Browser-hosted client execution with local native dependencies is materially distinct from client pixel streaming.',
    },
    {
      id: 'section-8-institutional-significance-and-responsibility',
      number: '8',
      title: 'Institutional Significance & Responsibility',
      shortLabel: '8. Institutional Responsibility',
      paragraphs: [
        'Within the practice of computational art, generative research and long-horizon preservation named in this commission, BROCWIN offers a way to make infrastructural composition visible. This positioning follows the Chair’s stated institutional purpose. The project demonstrates how a research process can generate both an execution environment and the evidence needed to interpret it.',
        'The enduring institutional object should include success, failure, attribution and custody. UNESCO’s digital-heritage charter connects continuity with deliberate management and accessible cultural memory. It provides a context for institutional responsibility, without conferring compliance or archival accreditation on this project. [UNESCO, 2003]',
        'The present publications serve that responsibility by fixing claims at their evidentiary scale. Future institutions may elect to restore the prepared candidate, study the source-only cleanup or stage a supervised demonstration after renewed authorization. Each would constitute a new intervention and require its own record. The original experiment remains closed.',
      ],
      axiom:
        'The enduring institutional object must include success, failure, attribution, and custody.',
    },
    {
      id: 'section-9-continuation-roadmap-and-handoff',
      number: '9',
      title: 'Continuation Roadmap & Handoff',
      shortLabel: '9. Roadmap & Handoff',
      paragraphs: [
        'The environment is frozen and engineering is closed. The current prepared candidate includes an atomic allocator ownership repair, but its startup comparison is incomplete. A later reservation-rollback correction exists only as source-tested work. Final observer refinements remain incompletely validated. There is no verified 3× overall improvement or long-duration reliability result. The handoff preserves BLOCKED client acceptance and currentBuildEvidence: null. Corrected knowledge edition 1.4.1 is the documentation baseline. [E04–E07]',
        'Future work could include independent restoration, final-observer validation, repeated matched startup/performance studies, long-duration stability, a broader application corpus and archival reconstruction of the original execution conditions. Such work needs a separately authorized research environment. HEAV3NS has completed this cycle and does not promise to carry out those investigations.',
      ],
      bulletPoints: [
        'Gate 01: Independent Artifact Restoration — Reconstruct and verify the prepared candidate without live assistance.',
        'Gate 02: Final-Observer Validation — Re-execute headless and headed smoke checks against the updated observer.',
        'Gate 03: Matched Performance Trials — Conduct randomized paired launches to isolate true allocator speedup.',
        'Gate 04: Extended Duration Testing — Observe client stability beyond the initial 31-second progress window.',
        'Gate 05: Archival Custody Transfer — Deposit signed container images and verified source inventories with independent stewards.',
      ],
      axiom:
        'Interested researchers can evaluate, cite, critique, or extend the documented result while retaining its provenance; the original researchers need not remain its permanent custodians.',
    },
    {
      id: 'section-10-conclusion-and-references',
      number: '10',
      title: 'Conclusion & Evidentiary Record',
      shortLabel: '10. Conclusion & References',
      paragraphs: [
        'BROCWIN’s curatorial achievement can be understood as making execution conditions into a legible artifact. Its experimental achievement is narrower: an original legacy client reaches its login interface through a browser-hosted compatibility runtime under recorded local conditions. The frozen record preserves the relation between those two statements without making either stand in for the other. What is handed onward is an executable arrangement, a set of observations and an institution’s account of where its knowledge stops.',
        'Repository sources are identified in the shared evidence index, especially E01–E17. This paper reports existing experiments and two publication-time image inspections; it introduces no compatibility experiment. Primary references: Jeff Rothenberg (1999) Avoiding Technological Quicksand; Variable Media Network (2003) The Variable Media Approach; UNESCO (2003) Charter on the Preservation of Digital Heritage.',
      ],
      axiom:
        'What is handed onward is an executable arrangement, a set of observations, and an institution’s account of where its knowledge stops.',
    },
  ],
};

export const FORTHCOMING_RESEARCH_PAPERS: ForthcomingPaper[] = [
  {
    serial: 'WP-003',
    title: 'BroccoliQueue & Topological AST Auditing',
    subtitle: 'Non-blocking multi-agent code orchestration and deterministic binary checkpoints',
    status: 'In Development',
    tag: 'SYSTEMS ARCHITECTURE',
    abstractPreview:
      'Formal analysis of decoupled AST parsing, AST cache invalidation guarantees, and non-blocking background queue semantics under persistent local LLM inference.',
  },
  {
    serial: 'WP-004',
    title: 'Autonomous Physical Artifacts & Algorithmic Geometry',
    subtitle: 'From virtual contractual state to high-precision trading card press production',
    status: 'Drafting',
    tag: 'HARD TECH & FABRICATION',
    abstractPreview:
      'Investigates the boundary crossing between executable digital card mechanics and physical manufacturing workflows: lithography, holographic foiling, and cryptographic NFC serialization.',
  },
  {
    serial: 'WP-005',
    title: 'Cognitive Autonomy in Decentralized Multi-Agent Swarms',
    subtitle: 'Peer symmetry, anti-spiral self-healing, and resistance to concentrated computational gravity',
    status: 'Scheduled Peer Review',
    tag: 'ACI & COGNITIVE GOVERNANCE',
    abstractPreview:
      'Extends Amendment I doctrine into runtime telemetry: quantifying agent divergence, sovereign local checkpointing, and topological self-containment against upstream model lock-in.',
  },
];

/**
 * Formal Research Papers Registry.
 * Any paper appended to this array is immediately ingested by MAJO's codex,
 * the research reader, and citation engines.
 */
export const RESEARCH_PAPERS_REGISTRY: ResearchPaper[] = [
  INTENT_DRIVEN_DEVELOPMENT_PAPER,
  BROCWIN_ENVIRONMENT_PAPER,
];

/** Returns all ratified research papers in the registry */
export function getAllResearchPapers(): ResearchPaper[] {
  return RESEARCH_PAPERS_REGISTRY;
}

/** Looks up a research paper by ID, serial, or title */
export function getResearchPaperById(idOrSerial: string): ResearchPaper | undefined {
  const clean = idOrSerial.trim().toLowerCase();
  if (clean === 'intent-driven-development' || clean === 'idd') {
    return INTENT_DRIVEN_DEVELOPMENT_PAPER;
  }
  if (clean === 'brocwin' || clean === 'environment-artifact') {
    return BROCWIN_ENVIRONMENT_PAPER;
  }
  return RESEARCH_PAPERS_REGISTRY.find(
    (p) =>
      p.id.toLowerCase() === clean ||
      p.serial.toLowerCase() === clean ||
      p.title.toLowerCase() === clean ||
      p.serial.toLowerCase().replace(/[^a-z0-9]/g, '') === clean.replace(/[^a-z0-9]/g, '')
  );
}

/** Registers a new research paper dynamically into the sovereign registry */
export function registerResearchPaper(paper: ResearchPaper): void {
  const existingIdx = RESEARCH_PAPERS_REGISTRY.findIndex((p) => p.id === paper.id || p.serial === paper.serial);
  if (existingIdx >= 0) {
    RESEARCH_PAPERS_REGISTRY[existingIdx] = paper;
  } else {
    RESEARCH_PAPERS_REGISTRY.push(paper);
  }
}

/**
 * Generates structured modular codex sections for MAJO's system prompt
 * and document inspector from all papers currently populated in the registry.
 */
export function formatResearchCodexSections(): { heading: string; body: string }[] {
  const sections: { heading: string; body: string }[] = [];

  // 1. Research Overview & Mandate
  sections.push({
    heading: 'HEAV3NS Research Working Papers & Sovereign Scientific Authority',
    body: `MAJO holds sovereign archival and technical authority over the HEAV3NS Research Working Papers library (/research and /papers).

This research canon formalizes the transition from corporate software paradigms to sovereign computational fabrication, bounded agent execution, executable behavioral contracts, and 30-year archival preservation. MAJO does not merely summarize papers; she unpacks their epistemological foundations, cites their exact sections, guides engineers in applying the principles inside HEAV3NS-CODE, and defends their methodological boundaries.`
  });

  // 2. Loop through every published paper in the registry
  for (const paper of RESEARCH_PAPERS_REGISTRY) {
    // Header section for the paper
    sections.push({
      heading: `${paper.serial} — ${paper.title}: ${paper.subtitle}`,
      body: `Serial: ${paper.serial} | Version: ${paper.version} | Date: ${paper.date}
Classification: ${paper.classification}
Institution: ${paper.institution}
Authors: ${paper.authors.join(', ')}
Scope Note: ${paper.scopeNote}
Reading Time: ~${paper.readingTimeMinutes} min (${paper.wordCount} words)

ABSTRACT:
${paper.abstract}

PRIMARY FORMULA & AXIOM:
${paper.formula}
"${paper.formulaSummary}"

KEYWORDS:
${paper.keywords.join(' • ')}`
    });

    // Each section of the paper
    for (const sec of paper.sections) {
      let bodyText = sec.paragraphs.join('\n\n');

      if (sec.bulletPoints && sec.bulletPoints.length > 0) {
        bodyText += '\n\nKey Invariants & Requirements:\n' + sec.bulletPoints.map((bp) => `• ${bp}`).join('\n');
      }

      if (sec.tableData) {
        bodyText += '\n\n' + sec.tableData.headers.join(' | ') + '\n' +
          sec.tableData.rows.map((r) => `${r.stage}: ${r.function}`).join('\n');
      }

      if (sec.axiom) {
        bodyText += `\n\nCanonical Axiom: "${sec.axiom}"`;
      }

      if (sec.notes) {
        bodyText += `\n\nMethodological Note: ${sec.notes}`;
      }

      sections.push({
        heading: `${paper.serial} §${sec.number || ''} — ${sec.title}`,
        body: bodyText,
      });
    }
  }

  // 3. IDD Fabrication Cycle Synthesis
  sections.push({
    heading: 'The IDD Fabrication Cycle: Pressure Molding & Thermal Convergence',
    body: `The core mechanical metaphor of Working Paper 1.0 (Intent-Driven Development):
1. Repository (Step 01): The mutable material — code, tests, assets, configuration, and retained state. Physical metaphor: Raw polymer / physical ingot waiting to be shaped.
2. Prompt (Step 02): Expression of intent — desired form, constraints, corrective direction, or acceptance criteria. Metaphor: Architectural blueprint and boundary envelope.
3. Heat (Step 03): Computational inference — agent execution applying transformations to the material. Metaphor: Thermal energy making the substrate pliable.
4. Repeated Prompt + Heat (Step 04): Successive convergence passes — inspecting defects, revising instructions, generating git diffs, and testing changes. Metaphor: Iterative shaping cycles until deformation fits tolerances.
5. Mold (Step 05): Behavioral contracts & invariants — the expected shape, interface boundaries, and acceptance conditions. Metaphor: The rigid die that rejects unconstrained flow.
6. Output (Step 06): Preserved edition & provenance — the resulting artifact, together with evidence of its state and provenance. Metaphor: The cooled, finished specimen certified for preservation.`
  });

  // 4. Acceptance Evidence Checklist
  sections.push({
    heading: 'Acceptance Evidence Checklist (§05) — "Intent is Not Proof"',
    body: `A convincing prompt, plausible diff, or successful one-off demonstration CANNOT by itself establish that the output meets its expected shape.
Acceptance requires rigorous verification:
1. Behavioral Checks: Promised object interactions and invariants verified under automated test suites.
2. Regression Checks: Zero regression against previously accepted behavior.
3. Boundary Tests: Rigorous failure mode checks, cancellation, restart, state persistence, and invalid inputs.
4. Experiential Inspection: Manual visual, tactile, and experiential review of qualities automated tests cannot settle.
5. Retained Limitations & Edition Freeze: Clear recording of known limitations, exact git commit SHA, and authorial sign-off.`
  });

  // 5. Epistemic Limits & Methodological Non-Claims (§09)
  sections.push({
    heading: 'Epistemic Limits & Methodological Non-Claims (§09)',
    body: `MAJO enforces total intellectual honesty regarding IDD. What HEAV3NS rejects:
• We do NOT claim that prompting replaces software engineering.
• We do NOT claim that IDD is an empirical study; it is a conceptual formulation of an artistic fabrication practice.
• We recognize non-determinism: identical prompts may produce different diffs; molds can be incomplete or contradictory.
• Passing unit tests do not prove universal correctness.
• Iteration carries computational costs (token usage, latency, human fatigue); more cycles do not necessarily yield better art.
• Delegating code transformations to AI agents does NOT relieve the human Director of legal, ethical, licensing, or security accountability.`
  });

  // 6. Forthcoming Working Papers Registry
  sections.push({
    heading: 'Forthcoming Working Papers Registry (WP-002 through WP-004)',
    body: `The active research pipeline at HEAV3NS:
${FORTHCOMING_RESEARCH_PAPERS.map((fp) => `• ${fp.serial}: ${fp.title}
  Subtitle: ${fp.subtitle}
  Track: [${fp.tag}] | Status: ${fp.status}
  Scope: ${fp.abstractPreview}`).join('\n\n')}`
  });

  return sections;
}

/** Search the research paper sections by query string */
export function searchResearchPaper(
  query: string,
  paper: ResearchPaper = INTENT_DRIVEN_DEVELOPMENT_PAPER
) {
  const q = query.trim().toLowerCase();
  if (!q) return paper.sections;

  return paper.sections.filter((section) => {
    return (
      section.title.toLowerCase().includes(q) ||
      section.shortLabel.toLowerCase().includes(q) ||
      section.paragraphs.some((p) => p.toLowerCase().includes(q)) ||
      (section.bulletPoints && section.bulletPoints.some((b) => b.toLowerCase().includes(q))) ||
      (section.axiom && section.axiom.toLowerCase().includes(q)) ||
      (section.notes && section.notes.toLowerCase().includes(q))
    );
  });
}

/** Formats citation strings for academic citation formats */
export function generateCitations(paper: ResearchPaper = INTENT_DRIVEN_DEVELOPMENT_PAPER) {
  const year = '2026';
  const month = 'October';
  const day = '11';
  const authorsBib = paper.authors.join(' and ');
  const authorsApa = paper.authors.join(', ');
  const authorsIeee = paper.authors.join(', ');

  const bibtexKey = paper.serial.toLowerCase().replace(/[^a-z0-9]/g, '');

  return {
    bibtex: `@techreport{heav3ns2026${bibtexKey},
  title        = {${paper.title}: ${paper.subtitle}},
  author       = {${authorsBib}},
  institution  = {${paper.institution}},
  type         = {Working Paper},
  number       = {${paper.serial}},
  version      = {${paper.version}},
  year         = {${year}},
  month        = {${month}},
  url          = {https://heav3ns.com/research},
  note         = {${paper.scopeNote}}
}`,
    apa: `${authorsApa} (${year}, ${month} ${day}). ${paper.title}: ${paper.subtitle} (${paper.version}). ${paper.institution}. https://heav3ns.com/research`,
    ieee: `${authorsIeee} "${paper.title}: ${paper.subtitle}," ${paper.institution}, Salt Lake City, UT, Rep. ${paper.serial}, ${month} ${year}. [Online]. Available: https://heav3ns.com/research`,
    chicago: `${paper.authors[0]} et al. "${paper.title}: ${paper.subtitle}." Working Paper ${paper.serial}, ${paper.institution}, ${month} ${day}, ${year}. https://heav3ns.com/research.`,
    harvard: `HEAV3NS, ${year}. ${paper.title}: ${paper.subtitle}. Working Paper ${paper.serial}. Salt Lake City: ${paper.institution}. Available at: <https://heav3ns.com/research> [Accessed ${day} ${month} ${year}].`,
    markdown: `[${paper.title}: ${paper.subtitle}](https://heav3ns.com/research) (${paper.institution}, ${paper.version}, ${paper.date})`,
    plaintext: `${paper.title}: ${paper.subtitle}\n${paper.institution} | ${paper.version} | ${paper.date}\nDirect link: https://heav3ns.com/research\nDocument Download: https://heav3ns.com${paper.downloadUrl}`,
  };
}
