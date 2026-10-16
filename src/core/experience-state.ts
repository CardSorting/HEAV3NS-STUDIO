/** [LAYER: CORE] Pure transition helpers and state models for the HEAV3NS experience. */

import type { SceneId } from '../domain/scenes';

export type GateState = 'DORMANT' | 'SIGNAL ACQUIRED' | 'OPERATOR IMMERSED';

export const nextGateState = (current: GateState): GateState => {
  switch (current) {
    case 'DORMANT':
      return 'SIGNAL ACQUIRED';
    case 'SIGNAL ACQUIRED':
      return 'OPERATOR IMMERSED';
    case 'OPERATOR IMMERSED':
      return 'DORMANT';
  }
};

export interface JoyzoneSticker {
  id: string;
  text: string;
  tone: 'acid' | 'pink' | 'cyan' | 'foil' | 'bone';
  x: number; // percentage
  y: number; // percentage
  rotation: number; // deg
  scale?: number;
}

export const INITIAL_STICKERS: readonly JoyzoneSticker[] = [
  { id: 'stk-1', text: 'NO FUTURE\nLIKE THIS ONE', tone: 'pink', x: 74, y: 22, rotation: 8 },
  { id: 'stk-2', text: 'MAKE THE WORLD\nMORE YOURS', tone: 'acid', x: 22, y: 64, rotation: -6 },
  { id: 'stk-3', text: 'UNAUTHORIZED\nBEAUTIFICATION', tone: 'cyan', x: 62, y: 72, rotation: 14 },
  { id: 'stk-4', text: 'TOUCH IT\nCHANGE IT', tone: 'foil', x: 80, y: 48, rotation: -12 },
  { id: 'stk-5', text: 'BILLIONS\nMUST CREATE', tone: 'bone', x: 38, y: 28, rotation: 4 },
];

export interface LumiSettings {
  vector: number; // 0 to 100
  flux: number; // 0 to 100
  harmonic: number; // 0 to 100
  mode: 'RECEPTIVE' | 'TRANSMITTING' | 'COUPLING';
}

export const INITIAL_LUMI_SETTINGS: LumiSettings = {
  vector: 78,
  flux: 64,
  harmonic: 92,
  mode: 'TRANSMITTING',
};

export const sceneFromHash = (hash: string): SceneId | null => {
  const value = hash.replace('#', '') as SceneId;
  const valid: SceneId[] = [
    'return',
    'purpose',
    'joyzoning',
    'aci',
    'control',
    'field',
    'propagation',
    'feats',
    'objects',
    'mandate',
  ];
  return valid.includes(value) ? value : null;
};