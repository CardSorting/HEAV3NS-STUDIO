/** [LAYER: DOMAIN] Place mythology vocabulary for the HEAV3NS About experience: UTAH → SLC → UTAH. */

export type PlaceSceneId =
  | 'utah-01'
  | 'terrain'
  | 'grid'
  | 'make-something'
  | 'joyzoning-place'
  | 'lab'
  | 'instruments'
  | 'aci-from-here'
  | 'utah-09'
  | 'transmission';

export interface PlaceScene {
  id: PlaceSceneId;
  index: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  signal: string;
  coordinates: string;
  elevation: string;
  materials: string[];
}

export const PLACE_SCENES: readonly PlaceScene[] = [
  {
    id: 'utah-01',
    index: '01',
    label: 'UTAH',
    shortLabel: 'Utah',
    subtitle: 'WHY UTAH // THE SILICON CRUCIBLE',
    signal: 'CRUCIBLE // 40°N 111°W',
    coordinates: '40°45\'00"N 111°53\'00"W',
    elevation: '1,288 M',
    materials: ['SALT', 'STONE', 'SNOW', 'SILICON', 'COMPUTE'],
  },
  {
    id: 'terrain',
    index: '02',
    label: 'The Terrain',
    shortLabel: 'Terrain',
    subtitle: 'EXTREME MATERIALS // IMPOSSIBLE REALITY',
    signal: 'MATERIAL // 09 ELEMENTS',
    coordinates: '40°46\'18"N 112°09\'14"W',
    elevation: '1,280 M',
    materials: ['SALT', 'STONE', 'SNOW', 'DUST', 'SUN', 'CONCRETE', 'GLASS', 'SILICON', 'STEEL'],
  },
  {
    id: 'grid',
    index: '03',
    label: 'The Grid',
    shortLabel: 'Grid',
    subtitle: 'SALT LAKE CITY // ORDER × WILDERNESS',
    signal: 'SYSTEM // CARTESIAN',
    coordinates: '40°45\'39"N 111°53\'28"W',
    elevation: '1,320 M',
    materials: ['ASPHALT', 'BLOCKS', 'POWER LINES', 'WAREHOUSES'],
  },
  {
    id: 'make-something',
    index: '04',
    label: 'Billions Must Compute',
    shortLabel: 'Compute',
    subtitle: 'THE HERO MANDATE // PRODUCTION GROUND',
    signal: 'MANDATE // COMPUTE',
    coordinates: '40°45\'12"N 111°54\'02"W',
    elevation: '1,310 M',
    materials: ['SOVEREIGN BENCH', 'CIRCUITS', 'RTX MATRIX', 'PROTOTYPES'],
  },
  {
    id: 'joyzoning-place',
    index: '05',
    label: 'Joyzoning',
    shortLabel: 'Joyzoning',
    subtitle: 'THE WORLD ARRIVED UNFINISHED // GOOD',
    signal: 'RUPTURE // VANDALISM',
    coordinates: '40°44\'55"N 111°53\'40"W',
    elevation: '1,315 M',
    materials: ['STICKERS', 'SYNTHETIC COLOR', 'CORRUPTED MAPS'],
  },
  {
    id: 'lab',
    index: '06',
    label: 'The Lab',
    shortLabel: 'Lab',
    subtitle: 'HEAV3NS / SALT LAKE CITY / UTAH',
    signal: 'POINT // H3-SLC-01',
    coordinates: '40°45\'24"N 111°53\'50"W',
    elevation: '1,318 M',
    materials: ['COORDINATE', 'OPEN AGENT SYSTEMS', 'EXPERIMENTAL ARTIFACTS'],
  },
  {
    id: 'instruments',
    index: '07',
    label: 'The Instruments',
    shortLabel: 'Tools',
    subtitle: 'INTELLIGENCE IS AN INSTRUMENT',
    signal: 'MACHINERY // EXECUTABLE',
    coordinates: '40°45\'30"N 111°53\'45"W',
    elevation: '1,318 M',
    materials: ['AGENTS', 'CODE', 'FABRICATION', 'INTENTION'],
  },
  {
    id: 'aci-from-here',
    index: '08',
    label: 'ACI / From Here',
    shortLabel: 'ACI',
    subtitle: 'ACI // COUPLED CAPABILITY',
    signal: 'PROPOSITION // COUPLED',
    coordinates: '40°45\'33"N 111°53\'30"W',
    elevation: '1,322 M',
    materials: ['HUMAN', 'AGENT', 'TOOLS', 'CONTEXT', 'ARTIFACTS'],
  },
  {
    id: 'utah-09',
    index: '09',
    label: 'Below The HEAV3NS',
    shortLabel: 'Heavens',
    subtitle: 'WE ARE ALL BELOW THE HEAV3NS',
    signal: 'UNIVERSAL // CANOPY',
    coordinates: '40°45\'00"N 111°53\'00"W',
    elevation: '1,288 M',
    materials: ['ALL MINDS', 'EQUAL SKY', 'SOVEREIGN RESOLVE'],
  },
  {
    id: 'transmission',
    index: '10',
    label: 'Transmission',
    shortLabel: 'Transmit',
    subtitle: 'SLC // UTAH // EARTH // PROPAGATE',
    signal: 'PROPAGATE // OUTWARD',
    coordinates: '00°00\'00"N 00°00\'00"E',
    elevation: '∞',
    materials: ['DESCENDANTS', 'SIGNALS', 'LIVING CULTURE'],
  },
] as const;

export const getPlaceScene = (id: PlaceSceneId): PlaceScene =>
  PLACE_SCENES.find((scene) => scene.id === id) ?? PLACE_SCENES[0];
