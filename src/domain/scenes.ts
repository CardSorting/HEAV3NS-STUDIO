/** [LAYER: DOMAIN] Pure scene vocabulary for the continuous HEAV3NS composition. */

export type SceneId =
  | 'return'
  | 'purpose'
  | 'joyzoning'
  | 'aci'
  | 'control'
  | 'field'
  | 'propagation'
  | 'feats'
  | 'objects'
  | 'mandate';

export type Scene = {
  id: SceneId;
  index: string;
  label: string;
  shortLabel: string;
  subtitle: string;
  signal: string;
  coordinates: string;
  frequency: string;
};

export const SCENES: readonly Scene[] = [
  {
    id: 'return',
    index: '01',
    label: 'The Return',
    shortLabel: 'Return',
    subtitle: 'THE RETURN HAS ALREADY BEGUN',
    signal: 'RETURN // ONLINE',
    coordinates: '37°46\'29"N 122°25\'10"W',
    frequency: '432.00 MHz',
  },
  {
    id: 'purpose',
    index: '02',
    label: 'Lab Purpose',
    shortLabel: 'Purpose',
    subtitle: 'WHAT SURVIVES CONTACT WITH THE WORLD',
    signal: 'PURPOSE // THESIS',
    coordinates: '40°45\'00"N 111°53\'00"W',
    frequency: '720.00 MHz',
  },
  {
    id: 'joyzoning',
    index: '03',
    label: 'Joyzoning',
    shortLabel: 'Joyzoning',
    subtitle: 'THE WORLD IS EDITABLE',
    signal: 'JOYZONING // WORLD',
    coordinates: '51°30\'26"N 00°07\'39"W',
    frequency: '808.20 MHz',
  },
  {
    id: 'aci',
    index: '04',
    label: 'ACI',
    shortLabel: 'ACI',
    subtitle: 'COUPLED CREATIVE INTELLIGENCE',
    signal: 'ACI // COUPLED',
    coordinates: '47°22\'38"N 08°32\'35"E',
    frequency: '1240.50 MHz',
  },
  {
    id: 'control',
    index: '05',
    label: 'Control',
    shortLabel: 'Control',
    subtitle: 'THE HAND ON THE MACHINE',
    signal: 'CONTROL // HAND',
    coordinates: '40°42\'46"N 74°00\'21"W',
    frequency: '2412.00 MHz',
  },
  {
    id: 'field',
    index: '06',
    label: 'The Field',
    shortLabel: 'Field',
    subtitle: 'BILLIONS MUST CREATE',
    signal: 'FIELD // BILLIONS',
    coordinates: '01°17\'22"N 103°51\'00"E',
    frequency: '5180.00 MHz',
  },
  {
    id: 'propagation',
    index: '07',
    label: 'Propagation',
    shortLabel: 'Propagation',
    subtitle: 'HEAV3NS SURVIVES TRANSFORMATION',
    signal: 'PROPAGATION // 01—82',
    coordinates: '52°31\'12"N 13°24\'18"E',
    frequency: '5745.00 MHz',
  },
  {
    id: 'feats',
    index: '08',
    label: 'The Feats',
    shortLabel: 'Feats',
    subtitle: 'BELIEF ACCUMULATES',
    signal: 'FEATS // ACCUMULATING',
    coordinates: '22°16\'50"N 114°10\'44"E',
    frequency: '28.400 GHz',
  },
  {
    id: 'objects',
    index: '09',
    label: 'HEAV3NS Objects',
    shortLabel: 'Objects',
    subtitle: 'EARTH INSTANCE / CREATIVE EQUIPMENT',
    signal: 'OBJECTS // EARTH',
    coordinates: '34°03\'08"N 118°14\'37"W',
    frequency: '60.000 GHz',
  },
  {
    id: 'mandate',
    index: '10',
    label: 'The Mandate',
    shortLabel: 'Mandate',
    subtitle: 'KEEP THE HAND ON THE MACHINE',
    signal: 'MANDATE // THRESHOLD',
    coordinates: '00°00\'00"N 00°00\'00"E',
    frequency: '∞ Hz',
  },
] as const;

export const getScene = (id: SceneId): Scene =>
  SCENES.find((scene) => scene.id === id) ?? SCENES[0];
