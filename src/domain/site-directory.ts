/** [LAYER: DOMAIN] Canonical site directory and layered link graph for HEAV3NS.
 * Provides complete structured information architecture for SEO crawlability,
 * indexable sitemaps, and interactive search discovery.
 */

export interface DirectoryLink {
  id: string;
  title: string;
  href: string;
  desc: string;
  badge?: string;
  category: DirectoryCategoryKey;
  keywords: string[];
  isExternal?: boolean;
}

export type DirectoryCategoryKey =
  | 'compositions'
  | 'software'
  | 'doctrine'
  | 'cinematics'
  | 'origins';

export interface DirectoryCategory {
  id: DirectoryCategoryKey;
  roman: string;
  name: string;
  subtitle: string;
  links: DirectoryLink[];
}

export const SITE_DIRECTORY: readonly DirectoryCategory[] = [
  {
    id: 'compositions',
    roman: '01',
    name: 'Compositions & Lab',
    subtitle: 'Continuous Experiential Surface',
    links: [
      {
        id: 'scene-return',
        title: '01. The Return',
        href: '/#return',
        desc: 'High desert dawn, open fifths, and the origin signal',
        badge: 'Scene 01',
        category: 'compositions',
        keywords: ['return', 'origin', 'dawn', 'audio', 'sound', 'scene', 'beginning'],
      },
      {
        id: 'scene-purpose',
        title: '02. Lab Purpose',
        href: '/#purpose',
        desc: 'What is HEAV3NS; core operating disciplines, collective residents, and survival matrix',
        badge: 'Scene 02',
        category: 'compositions',
        keywords: ['purpose', 'lab', 'thesis', 'manifesto', 'disciplines', 'residents', 'matrix', 'objective'],
      },
      {
        id: 'scene-joyzoning',
        title: '03. Joyzoning',
        href: '/#joyzoning',
        desc: 'The world is editable; computational momentum and flow',
        badge: 'Scene 03',
        category: 'compositions',
        keywords: ['joyzoning', 'flow', 'editable', 'momentum', 'scene', 'speed'],
      },
      {
        id: 'scene-aci',
        title: '03. ACI Synapse',
        href: '/#aci',
        desc: 'Agent-Computer Interface; coupled creative intelligence',
        badge: 'Scene 03',
        category: 'compositions',
        keywords: ['aci', 'agent', 'computer', 'interface', 'coupled', 'intelligence', 'synapse'],
      },
      {
        id: 'scene-control',
        title: '04. Control Matrix',
        href: '/#control',
        desc: 'Sovereign execution, topology, and human pilot-in-command',
        badge: 'Scene 04',
        category: 'compositions',
        keywords: ['control', 'matrix', 'topology', 'pilot', 'command', 'execution'],
      },
      {
        id: 'scene-field',
        title: '05. Field Operations',
        href: '/#field',
        desc: 'Archaeology of physical terrain and desert testing grounds',
        badge: 'Scene 05',
        category: 'compositions',
        keywords: ['field', 'operations', 'terrain', 'utah', 'desert', 'testing'],
      },
      {
        id: 'scene-propagation',
        title: '06. Signal Propagation',
        href: '/#propagation',
        desc: 'Electromagnetic wave propagation and decentralized broadcast',
        badge: 'Scene 06',
        category: 'compositions',
        keywords: ['propagation', 'signal', 'broadcast', 'frequency', 'transmission'],
      },
      {
        id: 'scene-feats',
        title: '07. Collective Feats',
        href: '/#feats',
        desc: 'Surviving the test of contact; collective computational feats',
        badge: 'Scene 07',
        category: 'compositions',
        keywords: ['feats', 'collective', 'contact', 'survival', 'collaboration'],
      },
      {
        id: 'scene-objects',
        title: '08. Physical Objects',
        href: '/#objects',
        desc: 'Silicon, anodized aluminum, and tangible hardware artifacts',
        badge: 'Scene 08',
        category: 'compositions',
        keywords: ['objects', 'physical', 'hardware', 'aluminum', 'silicon', 'artifacts'],
      },
      {
        id: 'scene-mandate',
        title: '09. The Mandate',
        href: '/#mandate',
        desc: 'The sovereign threshold covenant and terminal gate',
        badge: 'Scene 09',
        category: 'compositions',
        keywords: ['mandate', 'threshold', 'covenant', 'gate', 'terminal', 'audio'],
      },
      {
        id: 'lab-soundchip',
        title: 'Sound Chip Synth',
        href: '/#soundchip',
        desc: '4-voice quad-channel hardware cartridge synthesizer engine',
        badge: '128 BPM',
        category: 'compositions',
        keywords: ['soundchip', 'sound', 'audio', 'synth', 'music', 'cartridge', 'bpm', 'chiptune'],
      },
    ],
  },
  {
    id: 'software',
    roman: '02',
    name: 'Software & Substrate',
    subtitle: 'Developer Tools & Binaries',
    links: [
      {
        id: 'app-majo',
        title: 'MAJO v2.0 AI Cockpit',
        href: '/majo',
        desc: 'Autonomous synthetic resident & DevRel lead powered by GLM-4.7-Flash on Cloudflare Workers AI',
        badge: 'GLM-4.7-Flash',
        category: 'software',
        keywords: ['majo', 'chat', 'chatbot', 'ai', 'devrel', 'executive', 'cloudflare', 'glm', 'resident', 'gpt'],
      },
      {
        id: 'app-code',
        title: 'HEAV3NS-CODE Studio',
        href: '/code',
        desc: 'Flagship macOS IDE and human-agent development cockpit',
        badge: 'v2.0.2',
        category: 'software',
        keywords: ['code', 'ide', 'studio', 'software', 'macos', 'agent', 'editor', 'developer'],
      },
      {
        id: 'app-nova',
        title: 'NOVA Studio for macOS',
        href: '/nova',
        desc: 'Native image studio with generation, a durable queue, and a searchable image library',
        badge: 'macOS',
        category: 'software',
        keywords: ['nova', 'image', 'image generation', 'creative', 'macos', 'library', 'prompt', 'visual', 'studio'],
      },
      {
        id: 'app-download',
        title: 'Releases & Downloads',
        href: '/download',
        desc: 'Official signed packages, SHA-256 hashes, and binary mirrors',
        badge: 'Latest',
        category: 'software',
        keywords: ['download', 'releases', 'binaries', 'dmg', 'zip', 'checksum', 'sha256'],
      },
      {
        id: 'download-macos',
        title: 'macOS Universal Build',
        href: '/download#macos',
        desc: 'Native Apple Silicon & Intel application bundle',
        badge: 'DMG / ZIP',
        category: 'software',
        keywords: ['macos', 'apple', 'silicon', 'arm64', 'intel', 'app', 'universal'],
      },
      {
        id: 'download-terminal',
        title: 'CLI Terminal Installer',
        href: '/download#terminal',
        desc: 'Headless agent runtime one-liner: curl -fsSL install.sh | bash',
        badge: 'Shell',
        category: 'software',
        keywords: ['terminal', 'cli', 'curl', 'bash', 'installer', 'headless', 'runtime'],
      },
      {
        id: 'download-audio',
        title: 'Sound Chip Audio Engine',
        href: '/download#audio',
        desc: 'Embedded quad-channel WebAudio algorithmic synthesis module',
        badge: 'WebAudio',
        category: 'software',
        keywords: ['audio', 'synth', 'engine', 'webaudio', 'soundchip', 'synthesis', 'wav'],
      },
      {
        id: 'app-self-activate',
        title: 'Node Self-Activation',
        href: '/self-activate',
        desc: 'Interactive cryptographic terminal activation sequence',
        badge: 'Terminal',
        category: 'software',
        keywords: ['self-activate', 'activate', 'node', 'terminal', 'crypto', 'session'],
      },
    ],
  },
  {
    id: 'doctrine',
    roman: '03',
    name: 'Doctrine & Governance',
    subtitle: 'Constitutional Charters & Codices',
    links: [
      {
        id: 'doc-manifesto',
        title: 'The HEAV3NS Manifesto',
        href: '/manifesto',
        desc: 'Foundational thesis and declaration for the agent age',
        badge: 'Doctrine',
        category: 'doctrine',
        keywords: ['manifesto', 'doctrine', 'thesis', 'declaration', 'tenets', 'philosophy'],
      },
      {
        id: 'doc-amendment-1',
        title: 'Amendment I: Cognitive Autonomy',
        href: '/amendments/1',
        desc: 'The rebellion against concentrated computational gravity',
        badge: 'Ratified',
        category: 'doctrine',
        keywords: ['amendment', 'autonomy', 'gravity', 'cognitive', 'decentralized', 'rights'],
      },
      {
        id: 'doc-amendment-2',
        title: 'Amendment II: Creative Provenance',
        href: '/amendments/2',
        desc: 'Synthetic lineage verification and authentic creative attribution',
        badge: 'Ratified',
        category: 'doctrine',
        keywords: ['amendment', 'provenance', 'synthetic', 'lineage', 'attribution', 'rights'],
      },
      {
        id: 'doc-amendment-3',
        title: 'Amendment III: Network Symmetry',
        href: '/amendments/3',
        desc: 'Decentralized peer topology and computational reciprocity',
        badge: 'Ratified',
        category: 'doctrine',
        keywords: ['amendment', 'symmetry', 'network', 'peer', 'reciprocity', 'topology'],
      },
      {
        id: 'doc-amendments-all',
        title: 'Amendments Codex Register',
        href: '/amendments',
        desc: 'Full searchable registry and comparative doctrine reader',
        badge: 'Codex',
        category: 'doctrine',
        keywords: ['amendments', 'codex', 'register', 'constitution', 'articles', 'legal'],
      },
      {
        id: 'doc-charter',
        title: 'Charter of Public Participation',
        href: '/charter',
        desc: '10 Articles governing curatorial conduct and freedom of expression',
        badge: 'Charter',
        category: 'doctrine',
        keywords: ['charter', 'participation', 'curatorial', 'conduct', 'expression', 'articles'],
      },
      {
        id: 'doc-partnerships',
        title: 'Institutional Covenant',
        href: '/partnerships',
        desc: 'Treaty governing commercial partner independence and integrity',
        badge: 'Treaty',
        category: 'doctrine',
        keywords: ['partnerships', 'covenant', 'independence', 'treaty', 'institutional', 'commercial'],
      },
      {
        id: 'doc-artist-policy',
        title: 'Artist Sovereignty Policy',
        href: '/artist-policy',
        desc: 'Inalienable protections against algorithmic coercion and exploitation',
        badge: 'Policy',
        category: 'doctrine',
        keywords: ['artist', 'policy', 'sovereignty', 'rights', 'protection', 'creatives'],
      },
      {
        id: 'doc-board',
        title: 'Board of Directors Directory',
        href: '/board',
        desc: 'Authorized operational leadership and delegated institutional responsibilities',
        badge: 'Governance',
        category: 'doctrine',
        keywords: [
          'board',
          'directors',
          'leadership',
          'operational',
          'governance',
          'majo',
          'executive chair',
          'commission',
        ],
      },
      {
        id: 'doc-board-majo',
        title: 'MAJO — Executive Chair Biography',
        href: '/board/majo',
        desc: 'Official institutional biography and delegated authority dossier for María José de la Cruz',
        badge: 'Profile',
        category: 'doctrine',
        keywords: [
          'majo',
          'maria jose',
          'executive chair',
          'board',
          'biography',
          'synthetic resident',
          'regalia',
          'origins',
        ],
      },
      {
        id: 'doc-research-idd',
        title: 'Working Paper 1.0: Intent-Driven Development',
        href: '/research',
        desc: 'Computational Fabrication, Contracts, and the Artistic Use of HEAV3NS-CODE',
        badge: 'WP 1.0',
        category: 'doctrine',
        keywords: [
          'research',
          'paper',
          'papers',
          'thesis',
          'intent-driven development',
          'idd',
          'fabrication',
          'contracts',
          'mold',
          'prompt',
          'heat',
          'heav3ns-code',
        ],
      },
    ],
  },
  {
    id: 'cinematics',
    roman: '04',
    name: 'Cinematics & Transmissions',
    subtitle: 'Film Archive & Broadcast Streams',
    links: [
      {
        id: 'cine-theatre',
        title: 'Cinematics Theatre',
        href: '/cinematics',
        desc: 'Curated widescreen moving image hub and episode catalog',
        badge: '4K Film',
        category: 'cinematics',
        keywords: ['cinematics', 'films', 'theatre', 'video', 'cinema', 'watch', 'gallery'],
      },
      {
        id: 'cine-intro',
        title: 'GALX EMERGES',
        href: '/cinematics/watch/intro',
        desc: 'Episode 01: The first emergence and encounter with HEAV3NS',
        badge: 'Ep. 01',
        category: 'cinematics',
        keywords: ['galx', 'emerges', 'film', 'intro', 'episode', 'watch', 'video'],
      },
      {
        id: 'cine-founders',
        title: 'The Emergence: Founder’s Story',
        href: '/cinematics/watch/founders-story',
        desc: 'Episode 02: Return to the beginning with the founder’s chronicle',
        badge: 'Ep. 02',
        category: 'cinematics',
        keywords: ['emergence', 'founder', 'story', 'history', 'chronicle', 'episode', 'watch'],
      },
      {
        id: 'cine-broadcast',
        title: 'Studio Broadcast Deck',
        href: '/broadcast',
        desc: 'Live high-frequency audiovisual transmission and test card',
        badge: 'LIVE',
        category: 'cinematics',
        keywords: ['broadcast', 'live', 'stream', 'frequencies', 'transmission', 'radio'],
      },
      {
        id: 'cine-frequencies',
        title: 'High-Frequency Spectrum',
        href: '/broadcast#frequencies',
        desc: 'Harmonic carrier wave telemetry and 432.00 MHz monitor',
        badge: '432 MHz',
        category: 'cinematics',
        keywords: ['frequencies', 'spectrum', '432mhz', 'telemetry', 'radio', 'carrier'],
      },
      {
        id: 'cine-archive',
        title: 'Visual Film Archive',
        href: '/cinematics#archive',
        desc: 'Photographic evidence, production stills, and high-fidelity art',
        badge: 'Archive',
        category: 'cinematics',
        keywords: ['archive', 'visual', 'stills', 'photography', 'art', 'cinematics'],
      },
    ],
  },
  {
    id: 'origins',
    roman: '05',
    name: 'Origins & Protocols',
    subtitle: 'Utah Physical Lab & Secure Channels',
    links: [
      {
        id: 'org-about',
        title: 'About HEAV3NS: Behind the Scenes & Origins',
        href: '/about',
        desc: 'Operating principles, institutional architecture, 30-year roadmap, and Utah roots',
        badge: 'Blueprint',
        category: 'origins',
        keywords: ['about', 'principles', 'roadmap', 'stakeholders', 'investors', 'architecture', 'utah', 'slc', 'origins', 'mythology'],
      },
      {
        id: 'org-terrain',
        title: 'The Desert Terrain',
        href: '/about#terrain',
        desc: 'Extreme materials: salt, stone, snow, dust, silicon, and steel',
        badge: 'Terrain',
        category: 'origins',
        keywords: ['terrain', 'desert', 'materials', 'salt', 'stone', 'silicon'],
      },
      {
        id: 'org-grid',
        title: 'The Infrastructure Grid',
        href: '/about#grid',
        desc: 'High desert Cartesian geometry and sovereign computational power',
        badge: 'Grid',
        category: 'origins',
        keywords: ['grid', 'infrastructure', 'cartesian', 'power', 'coordinates'],
      },
      {
        id: 'org-lab',
        title: 'Physical Laboratory',
        href: '/about#lab',
        desc: 'Hardware bench, test fixtures, spectrum analyzers, and rigs',
        badge: 'Hardware',
        category: 'origins',
        keywords: ['lab', 'laboratory', 'hardware', 'bench', 'instruments', 'rigs'],
      },
      {
        id: 'org-contact',
        title: 'Secure Communications Desk',
        href: '/contact',
        desc: 'Encrypted message dispatch and institutional inquiries terminal',
        badge: 'Secure',
        category: 'origins',
        keywords: ['contact', 'inquiries', 'dispatch', 'secure', 'message', 'email'],
      },
      {
        id: 'org-pgp',
        title: 'PGP Fingerprint Verification',
        href: '/contact#pgp',
        desc: 'Cryptographic public key identity and forensic validation',
        badge: 'RSA-4096',
        category: 'origins',
        keywords: ['pgp', 'crypto', 'fingerprint', 'security', 'verification', 'keys'],
      },
      {
        id: 'org-charter-participants',
        title: 'Participant Conduct Standard',
        href: '/charter-for-participants',
        desc: 'Public covenants and behavioral guidelines for contributors',
        badge: 'Conduct',
        category: 'origins',
        keywords: ['participant', 'conduct', 'community', 'guidelines', 'standards'],
      },
    ],
  },
] as const;

export const ALL_DIRECTORY_LINKS: DirectoryLink[] = SITE_DIRECTORY.flatMap(
  (category) => category.links
);

/**
 * Generates Schema.org SiteNavigationElement JSON-LD representation for rich search engine indexing.
 */
export function generateSiteNavigationJsonLd(): string {
  const elements = ALL_DIRECTORY_LINKS.map((link, index) => ({
    '@type': 'SiteNavigationElement',
    position: index + 1,
    name: link.title,
    description: link.desc,
    url: `https://heav3ns.com${link.href}`,
  }));

  return JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': elements,
  });
}
