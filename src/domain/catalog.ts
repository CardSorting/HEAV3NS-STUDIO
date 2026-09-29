/** [LAYER: DOMAIN] Rich archeological catalog data for HEAV3NS artifacts, feats, and objects. */

export interface FieldArtifact {
  id: string;
  catalogNumber: string;
  title: string;
  medium: string;
  origin: string;
  lineage: string;
  timestamp: string;
  tags: string[];
  classification: string;
  note: string;
}

export const FIELD_ARTIFACTS: readonly FieldArtifact[] = [
  {
    id: 'art-0412',
    catalogNumber: 'OBJECT 0412',
    title: 'CHROMATIC POLYMER DIALECT',
    medium: 'Frosted Lucite × Synthetic Vector Glyph',
    origin: 'NODE 09 / KYOTO RELIC',
    lineage: 'DESCENDANT 00043',
    timestamp: '2024.11.02 // 04:19 UTC',
    tags: ['POLYMER', 'MUTATION', 'UNAUTHORIZED'],
    classification: 'PHYSICAL-COMPUTATIONAL HYBRID',
    note: 'Recovered from a dormant terminal. The surface exhibits thermal wear and hand-scratched coordinates.',
  },
  {
    id: 'art-008',
    catalogNumber: 'REMIX OF REMIX 008',
    title: 'ANARCHIC TYPOGRAPHIC COLLISION',
    medium: 'Offset Risograph × Corrupted SVG Kernel',
    origin: 'DISTRICT 4 // JOYZONE RUN',
    lineage: 'DERIVED FROM OBJECT 0002',
    timestamp: '2025.03.14 // 19:22 UTC',
    tags: ['PRINT', 'REMIX', 'ACID-SCALE'],
    classification: 'CULTURAL DESCENDANT',
    note: 'Third-generation variant with distorted sacred geometry and intentional scanner overexposure.',
  },
  {
    id: 'art-unauth',
    catalogNumber: 'UNAUTHORIZED BEAUTIFICATION',
    title: 'SUBSTRATE INVASION 07',
    medium: 'Laser Etched Aluminum × Foil Transfer',
    origin: 'ORIGIN UNKNOWN',
    lineage: 'BRANCH 82 / SPONTANEOUS',
    timestamp: '2025.08.29 // 11:04 UTC',
    tags: ['FOIL', 'CHROME', 'BEAUTIFICATION'],
    classification: 'FIELD RELIC',
    note: 'Operator attached a machined brass reticle over public infrastructure without prior consensus.',
  },
  {
    id: 'art-0091',
    catalogNumber: 'DESCENDANT 00091',
    title: 'HARMONIC TACTILE CARTRIDGE',
    medium: 'Injection-Molded Resin × Thermal Tape',
    origin: 'LAB 03 // AMSTERDAM',
    lineage: 'LUMI-REACTIVE INSTANCE',
    timestamp: '2026.01.10 // 08:33 UTC',
    tags: ['EQUIPMENT', 'TACTILE', 'LUMI'],
    classification: 'EXECUTABLE HARDWARE',
    note: 'Plugged directly into human intention bus. Contains cached wave tables of 2,400 collaborative sessions.',
  },
  {
    id: 'art-00043',
    catalogNumber: 'DESCENDANT 00043',
    title: 'THE MUTATED RETICLE',
    medium: 'Optical Glass × Vacuum Sputtered Silver',
    origin: 'TRANSMISSION 44 / BASEL',
    lineage: 'REMIX 07',
    timestamp: '2026.02.19 // 22:50 UTC',
    tags: ['OPTICAL', 'RETICLE', 'SACRED'],
    classification: 'MEASUREMENT SEAL',
    note: 'Calibrated to align divine proportions with Y2K UI constraints. Exhibits prismatic refraction under cold light.',
  },
  {
    id: 'art-0711',
    catalogNumber: 'OBJECT 0711',
    title: 'NEOCLASSICAL GLITCH TORSO',
    medium: '3D Laser Scan × Marble Dust Polymer',
    origin: 'SECTOR 12 // MILAN',
    lineage: 'ANCIENT × COMPUTATIONAL',
    timestamp: '2026.03.01 // 14:15 UTC',
    tags: ['CLASSICAL', 'CHAOS', 'VOID'],
    classification: 'CORRUPTED FORM',
    note: 'Ancient Winged Victory geometry corrupted by vector quantization. The wings repeat infinitely.',
  },
] as const;

export interface LineageGeneration {
  generation: string;
  stage: 'ORIGIN' | 'REMIX' | 'MUTATION' | 'CULTURE';
  title: string;
  divergence: number; // 0 to 100%
  description: string;
  operatorNotes: string;
  sigilRotation: number;
}

export const PROPAGATION_LINEAGE: readonly LineageGeneration[] = [
  {
    generation: 'GEN 00',
    stage: 'ORIGIN',
    title: 'THE PRIMAL VECTOR',
    divergence: 0,
    description: 'A singular sacred reticle drawn under strict geometric control.',
    operatorNotes: 'Strict symmetry. Initial intention encoded without noise or corruption.',
    sigilRotation: 0,
  },
  {
    generation: 'GEN 03',
    stage: 'REMIX',
    title: 'THE FIRST MISUNDERSTANDING',
    divergence: 28,
    description: 'An external operator interpreted the outer orbit as a tactile control dial and added manual handles.',
    operatorNotes: 'Fidelity broke intentionally. The design welcomed the human error.',
    sigilRotation: 45,
  },
  {
    generation: 'GEN 09',
    stage: 'MUTATION',
    title: 'CORRUPTED REPLICATION',
    divergence: 65,
    description: 'Re-rendered through a malfunctioning thermal receipt printer and passed through 40 community hands.',
    operatorNotes: 'Heavy dither artifacts. Original axis sheared by 23 degrees.',
    sigilRotation: 115,
  },
  {
    generation: 'GEN 24',
    stage: 'CULTURE',
    title: 'AUTONOMOUS CULTURE INSTANCE',
    divergence: 98,
    description: 'The artifact has escaped its creator. It is now worn as physical jewelry, spray-stenciled on walls, and embedded in software kernels.',
    operatorNotes: 'HEAV3NS survives transformation. The origin is forgotten; the vitality is universal.',
    sigilRotation: 210,
  },
] as const;

export interface FeatRelic {
  id: string;
  featNumber: string;
  title: string;
  timestamp: string;
  operator: string;
  hash: string;
  fieldNote: string;
  proof: string;
  metrics: {
    collaborators: string;
    iterations: string;
    velocity: string;
  };
}

export const FEATS: readonly FeatRelic[] = [
  {
    id: 'feat-001',
    featNumber: 'FEAT 001',
    title: 'FIRST LIGHT INTO MATTER',
    timestamp: '2023.10.14 // 00:00:01 UTC',
    operator: 'HUMAN 01 × LUMI KERNEL α',
    hash: '0x8f3c...99a1_VERIFIED',
    fieldNote: 'Coupled intelligence ignited for the first time. A single human gesture directed 4,000 parallel vector calculations into an immaculate tangible print.',
    proof: 'PHYSICAL PROOF: DEPOSITED IN ARCHIVE REPOSITORY #001',
    metrics: {
      collaborators: '1 HUMAN / 1 MACHINE',
      iterations: '84 TACTILE CYCLES',
      velocity: '0.04s TRANSMISSION',
    },
  },
  {
    id: 'feat-019',
    featNumber: 'FEAT 019',
    title: 'THE THING THAT ESCAPED',
    timestamp: '2024.08.22 // 16:42:19 UTC',
    operator: 'JOY-BRIGADE // COLLECTIVE',
    hash: '0x22b4...cc08_UNBOUND',
    fieldNote: 'A generative interface mutated beyond its digital container and spontaneously manufactured 500 physical foil stickers across three printing presses in Zurich and Tokyo.',
    proof: 'ARTIFACT SIGHTING: DOCUMENTED ON BERLIN S-BAHN & SHIBUYA OVERPASS',
    metrics: {
      collaborators: '37 OPERATORS',
      iterations: '1,420 MUTATIONS',
      velocity: 'REAL-WORLD ESCAPE',
    },
  },
  {
    id: 'feat-084',
    featNumber: 'FEAT 084',
    title: 'UNAUTHORIZED BEAUTIFICATION',
    timestamp: '2026.02.04 // 03:11:58 UTC',
    operator: 'SUBSTRATE EXPEDITION 2026',
    hash: '0xfe01...77e9_AUTHENTICATED',
    fieldNote: 'Redesigned an entire regional public transport teletext network into high-contrast Y2K sacred geometry overnight without halting a single commuter train.',
    proof: 'SYSTEM RESTORED WITH PERMANENT COSMETIC UPGRADE',
    metrics: {
      collaborators: '82 PARALLEL PILOTS',
      iterations: '12,980 COMMITS',
      velocity: 'ZERO SYSTEM DRIFT',
    },
  },
] as const;

export interface Heav3nsObject {
  id: string;
  catalogCode: string;
  instanceType: string;
  name: string;
  material: string;
  dimensions: string;
  status: string;
  directive: string;
  batch: string;
  description: string;
  colorway: string;
}

export const HEAV3NS_OBJECTS: readonly Heav3nsObject[] = [
  {
    id: 'obj-0007',
    catalogCode: 'HEAV3NS OBJECT 0007',
    instanceType: 'EARTH INSTANCE // CREATIVE EQUIPMENT',
    name: 'POLYCARBONATE PILOT WAND',
    material: 'Optical-Grade Clear Polycarbonate × Machined Anodized Silver',
    dimensions: '180mm × 24mm × 14mm // 142g',
    status: 'ACTIVE RUN',
    directive: 'DO NOT PRESERVE. USE UNTIL ABRASION REVEALS SUBSTRATE.',
    batch: 'H3-00291 / BATCH C',
    description: 'A tactile input instrument developed within HEAV3NS open agent-system work, continuing the historical LUMI lineage. It couples human muscle micro-twitches with algorithmic vectors and ships in vacuum-sealed anti-static foil.',
    colorway: 'Frosted White / Acid Indicator / Chrome Screws',
  },
  {
    id: 'obj-0019',
    catalogCode: 'HEAV3NS OBJECT 0019',
    instanceType: 'EARTH INSTANCE // SPATIAL RELIC',
    name: 'CHROME PRISM SEAL',
    material: 'Monolithic Die-Cast Zinc × Mirror Chromium Plate',
    dimensions: '60mm × 60mm × 60mm // 580g',
    status: 'RECOVERED SPECIMEN',
    directive: 'PLACE ON COMPUTATIONAL APPARATUS TO GROUND DRIFT.',
    batch: 'H3-00104 / BATCH A',
    description: 'Laser-engraved with the complete coordinates of the ten HEAV3NS compositions. Dense, cold, and mirror-reflective.',
    colorway: 'Mirror Chrome / Laser Etched Black Infill',
  },
  {
    id: 'obj-0042',
    catalogCode: 'HEAV3NS OBJECT 0042',
    instanceType: 'EARTH INSTANCE // WEARABLE SPECIFICATION',
    name: 'THERMAL FOIL CREATIVE HARNESS',
    material: 'Ballistic Woven Nylon × Holographic Thermal Stamp × Safety Hardware',
    dimensions: 'Adjustable 90cm–140cm // Width 38mm',
    status: 'LIMITED FIELD ISSUE',
    directive: 'WEAR IN TRANSIT. TRANSMIT INTENT WITHOUT WORDS.',
    batch: 'H3-00812 / BATCH F',
    description: 'Industrial utility strap bearing registration targets, coordinate grids, and bold typography: BILLIONS MUST CREATE.',
    colorway: 'Tactical Bone / Fluor Pink Accents / Steel Buckles',
  },
] as const;
