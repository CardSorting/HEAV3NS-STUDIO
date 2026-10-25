/** [LAYER: DOMAIN] Data definitions and metadata for the HEAV3NS-CODE App Store surface. */

export interface CodeScreenshot {
  id: string;
  src: string;
  title: string;
  badge: string;
  caption: string;
  highlight: string;
}

export interface SpecialistRole {
  id: string;
  name: string;
  title: string;
  icon: string;
  color: string;
  bestFor: string;
  description: string;
  sampleInput: string;
  sampleOutput: string;
}

export interface VersionHistoryItem {
  version: string;
  date: string;
  tag: string;
  headline: string;
  changes: string[];
}

export const CODE_SCREENSHOTS: CodeScreenshot[] = [
  {
    id: 'workspace',
    src: '/images/code/01-workspace.png',
    title: 'Workspace Cockpit',
    badge: 'HUMAN–AGENT COCKPIT',
    highlight: 'Conversation leads. Projects on the left, inspect tools on the right.',
    caption:
      'Human–agent dialogue owns the center with a persistent natural-language composer. Projects and sessions stay accessible on the left; supporting Walkthrough, Changes, and Code context stay on the right without clutter.',
  },
  {
    id: 'symbols',
    src: '/images/code/02-symbols.png',
    title: 'Code & Symbol Context',
    badge: 'SPIDER AST ENGINE',
    highlight: 'Inspect classes, methods, and files without leaving conversation.',
    caption:
      'The right Inspect tab reveals project outlines, functions, and a read-only preview. Powered by Spider Code Checks for instantaneous syntax parsing, cycle alerts, and declaration navigation.',
  },
  {
    id: 'approval',
    src: '/images/code/03-approval.png',
    title: 'Reviewable Decision Gate',
    badge: 'PILOT IN COMMAND',
    highlight: 'Granular permissions right beside the agent’s request.',
    caption:
      'See exactly why an operation is requested and make the call inside chat: Allow Once, Deny, or inspect touched files. Dangerous actions require explicit consent before execution.',
  },
  {
    id: 'working',
    src: '/images/code/04-working.png',
    title: 'Observable Live Walkthrough',
    badge: 'EXECUTION TELEMETRY',
    highlight: 'Follow step-by-step progress with reversible states.',
    caption:
      'The center stream carries intent and follow-up directives while the right panel displays observable agent steps, active file touches, and live execution metrics with a Stop & Send safeguard.',
  },
  {
    id: 'changes',
    src: '/images/code/05-changes.png',
    title: 'Visual Git Diffs & Checkpoints',
    badge: 'ZERO-RISK ROLLBACK',
    highlight: 'Automatic before/after Git checkpoints for every instruction.',
    caption:
      'Inspect clean side-by-side and inline diffs before committing. Automatic Git checkpoints link project versions to instructions, allowing one-click reviewed restoration if an AI change goes wrong.',
  },
  {
    id: 'projects',
    src: '/images/code/06-projects.png',
    title: 'Local Project Library',
    badge: 'WORKSPACE MANAGER',
    highlight: 'Quick switch between pinned & recent codebases.',
    caption:
      'Open existing project folders directly with the native macOS file picker or create clean workspace directories. Zero cloud tracking, no mandatory account, completely local-first.',
  },
  {
    id: 'welcome',
    src: '/images/code/07-welcome.png',
    title: 'Direct Model Connection',
    badge: 'FLEXIBLE PROVIDERS',
    highlight: 'Connect Claude DirectSDK, ChatGPT, or local Ollama models.',
    caption:
      'Bring your own API key or connect directly to your Claude / OpenAI subscriptions. Run high-velocity models like Claude 3.5 Sonnet, GPT-4o, or local Hermes / Nous Research weights.',
  },
];

export const SPECIALISTS: SpecialistRole[] = [
  {
    id: 'coder',
    name: 'coder',
    title: 'Lead Systems Engineer',
    icon: '💻',
    color: '#cbff18',
    bestFor: 'Architecture, Refactoring & Test-Driven Development',
    description:
      'Writes clean, idiomatic code, refactors complex modules, fixes regressions, and writes verified unit tests with deterministic assertions.',
    sampleInput: 'Refactor auth.ts to add expiration checks and mock unit tests',
    sampleOutput:
      'Checked auth.ts, applied 14-line scoped modification, and added 3 passing Mocha assertions under tests/auth.test.ts.',
  },
  {
    id: 'researcher',
    name: 'researcher',
    title: 'Deep Research Specialist',
    icon: '🔬',
    color: '#00f0ff',
    bestFor: 'Documentation Search, API Audits & Fact-Checking',
    description:
      'Indexes external documentation, searches RFCs, reviews API drift between library versions, and synthesizes evidence-grounded findings.',
    sampleInput: 'Audit breaking changes between Next.js 15 and 16 App Router',
    sampleOutput:
      'Generated architectural migration guide noting async searchParams resolution, updated serverExternalPackages rules, and static export constraints.',
  },
  {
    id: 'sre',
    name: 'sre',
    title: 'Site Reliability Engineer',
    icon: '🛡️',
    color: '#ff1f7d',
    bestFor: 'Port Collisions, Crash Dumps & Process Recovery',
    description:
      'Diagnoses error logs, traces zombie listeners holding TCP ports, verifies process isolation, and executes graceful port clearing without touching container daemons.',
    sampleInput: 'Port 3000 is occupied by an orphan process from an unclean exit',
    sampleOutput:
      'Detected PID 38969 in .next/dev/lock. Verified non-Docker process signature and cleanly terminated orphan listener. Port 3000 verified free.',
  },
  {
    id: 'writer',
    name: 'writer',
    title: 'Technical Documentation Author',
    icon: '✍️',
    color: '#eae8dc',
    bestFor: 'READMEs, Architecture Decision Records (ADRs) & Guides',
    description:
      'Produces clear, uncompromising documentation, developer quickstarts, and structured Architecture Decision Records adhering to project standards.',
    sampleInput: 'Write ADR-138 documenting static export migration',
    sampleOutput:
      'Created ADR-138 with Context, Decision Matrix, Consequences, and Forensic Verification criteria in docs/adr/.',
  },
  {
    id: 'student',
    name: 'student',
    title: 'Curious Onboarding Partner',
    icon: '🎓',
    color: '#bec2b7',
    bestFor: 'Code Explanations, Learning Unknown Codebases & AST walkthroughs',
    description:
      'Deconstructs unfamiliar abstractions into clear, approachable mental models with ASCII diagrams and step-by-step logic traces.',
    sampleInput: 'How does the Spider engine resolve AST symbol hierarchies?',
    sampleOutput:
      'Broken down into 3 phases: 1) Tree-sitter query extraction, 2) Scope-level symbol table resolution, 3) Bounded circular import traversal.',
  },
  {
    id: 'minimal',
    name: 'minimal',
    title: 'Focused Script Automation',
    icon: '⚡',
    color: '#ff5500',
    bestFor: 'Rapid Edits, Single-File Patches & Minimal Context Overhead',
    description:
      'Bypasses extended conversational pleasantries for instantaneous targeted file updates with maximum token economy.',
    sampleInput: 'Bump version in package.json to 0.1.0-alpha.26',
    sampleOutput: 'Updated package.json version field. 1 file modified.',
  },
];

export const APP_SPECS = [
  { label: 'Provider', value: 'CardSorting / HEAV3NS Media Lab' },
  { label: 'Bundle Size', value: '48.2 MB (Native Universal App)' },
  { label: 'Category', value: 'Developer Tools • AI Coding Agents' },
  { label: 'Compatibility', value: 'macOS 14.0 Sonoma or later (M1–M4 & Intel)' },
  { label: 'Languages', value: 'English (AppKit Swift GUI + TypeScript Worker)' },
  { label: 'License', value: 'Apache 2.0 Open Source' },
  { label: 'Repository', value: 'github.com/CardSorting/HEAV3NS-CODE' },
  { label: 'Telemetry', value: '0 bytes • Absolute Local Privacy' },
  { label: 'Key Storage', value: 'Encrypted macOS Native Keychain' },
  { label: 'Model Support', value: 'Claude 3.5 / Opus, GPT-4o, Hermes, Ollama' },
  { label: 'Substrate', value: 'Local Git, Spider AST, Bounded Checkpoints' },
];

export const FLIGHT_BENCHMARKS = [
  {
    metric: '78 / 78',
    label: 'Flight Checks Passed',
    detail: 'Deterministic local test harness pass rate with zero flaky executions.',
  },
  {
    metric: '< 85ms',
    label: 'AST Symbol Search',
    detail: 'Workspace-wide symbol resolution time via Spider perception layer.',
  },
  {
    metric: '100%',
    label: 'Reversible Checkpoints',
    detail: 'Atomic Git before/after snapshots for every single AI modification.',
  },
  {
    metric: '0 KB',
    label: 'External Telemetry',
    detail: 'Zero metrics, usage logs, or code payloads sent to third-party clouds.',
  },
];

export const VERSION_HISTORY: VersionHistoryItem[] = [
  {
    version: 'v0.2.0',
    date: 'October 2026',
    tag: 'Latest Release',
    headline: 'Native Sparkle OTA, Dynamic Anycast Mirroring & Swarm Radar',
    changes: [
      'Universal zero-manual dynamic release mirroring with live R2 integration and canonical /download/dmg redirects.',
      'Sparkle Framework cryptographic inside-out signature verification and background OTA updates (appcast.xml).',
      'Global Sovereign Swarm Radar: peer discovery, Anycast edge node telemetry, and real-time topology map.',
      'Hardware-accelerated in-browser WebCrypto SHA-256 verification with dual DMG and ZIP drag-and-drop verification.',
      'Automated one-line installer script with dynamic manifest resolution, pre-mount sha256 check, and Developer ID signature verification.',
      'Multi-specialist state persistence, reversible Git snapshots, and atomic zero-leak sandbox runtimes.',
    ],
  },
  {
    version: 'v0.1.0-alpha.26',
    date: 'October 2026',
    tag: 'Genesis Wave',
    headline: 'Sovereign of Heavens and Code native AppKit release',
    changes: [
      'Introduced sovereign MAJO app icon with AppKit continuous corner radius.',
      'Human–agent cockpit layout approved in Journey v3: central chat, left project explorer, right Inspect inspector.',
      'Integrated Spider Code Checks for fast AST syntax verification without heavy LSPs.',
      'DirectSDK provider support for personal Claude subscriptions without proxy friction.',
      'Added automatic before/after Git checkpoints with safety copy and one-click rollback.',
      'Local Run panel with automated process management and instant browser preview.',
    ],
  },
  {
    version: 'v0.0.9-alpha',
    date: 'September 2026',
    tag: 'TUI Engine',
    headline: 'Terminal UI hardening & Agent Flight Test harness',
    changes: [
      'Implemented Mocha CLI-native test profile with 78 quality-of-life verifications.',
      'Multi-specialist system: coder, researcher, sre, writer, student, minimal roles.',
      'Port collision detector and safe process freer protecting Docker daemons.',
      'Typo-tolerant fuzzy file finder and AST symbol extraction.',
    ],
  },
];
