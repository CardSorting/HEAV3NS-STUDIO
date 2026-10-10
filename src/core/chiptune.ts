/** [LAYER: CORE] Sovereign 4-Channel Web Audio Chiptune Synthesizer Engine & Mythological Soundtrack for HEAV3NS. */

export interface ChiptuneTrack {
  id: string;
  number: string;
  title: string;
  bpm: number;
  lore: string;
  sceneId: string;
  // 32-step patterns (16th notes = 2 bars)
  lead: (number | null)[];
  harmony: (number | null)[];
  bass: (number | null)[];
  drums: ('K' | 'S' | 'H' | null)[]; // Kick, Snare, Hi-hat
}

// Frequency map (Hz)
const N = {
  // Octave 2
  F2: 87.31,
  A2: 110.00,
  B2: 123.47,
  // Octave 3
  C3: 130.81,
  D3: 146.83,
  E3: 164.81,
  F3: 174.61,
  G3: 196.00,
  A3: 220.00,
  B3: 246.94,
  // Octave 4
  C4: 261.63,
  D4: 293.66,
  E4: 329.63,
  F4: 349.23,
  G4: 392.00,
  A4: 440.00,
  B4: 493.88,
  // Octave 5
  C5: 523.25,
  D5: 587.33,
  E5: 659.25,
  F5: 698.46,
  G5: 783.99,
  A5: 880.00,
  B5: 987.77,
  // Octave 6
  C6: 1046.50,
  D6: 1174.66,
  E6: 1318.51,
  F6: 1396.91,
};

export const CHIPTUNE_TRACKS: readonly ChiptuneTrack[] = [
  {
    id: 'track-01-return',
    number: '01',
    title: 'THE RETURN',
    bpm: 128,
    lore: 'A signal in the dark. Open fifths, orbital echoes, a rising pulse.',
    sceneId: 'return',
    // 32 steps
    lead: [
      N.A4, null, N.C5, null, N.E5, null, N.A5, N.B5,
      N.C6, null, N.B5, null, N.A5, null, N.E5, null,
      N.F5, null, N.A5, null, N.C6, null, N.E6, null,
      N.D6, null, N.B5, null, N.G5, N.A5, N.B5, null,
    ],
    harmony: [
      N.C4, null, N.E4, null, N.A4, null, N.C5, null,
      N.E4, null, N.G4, null, N.C5, null, N.E5, null,
      N.D4, null, N.F4, null, N.A4, null, N.D5, null,
      N.E4, null, N.G4, null, N.B4, null, N.E5, null,
    ],
    bass: [
      N.A2, null, N.A3, null, N.A2, null, N.A3, null,
      N.C3, null, N.C4, null, N.C3, null, N.C4, null,
      N.D3, null, N.D4, null, N.D3, null, N.D4, null,
      N.E3, null, N.E4, null, N.E3, null, N.E4, null,
    ],
    drums: [
      'K', 'H', 'H', 'H', 'S', 'H', 'H', 'H',
      'K', 'H', 'K', 'H', 'S', 'H', 'H', 'H',
      'K', 'H', 'H', 'H', 'S', 'H', 'H', 'H',
      'K', 'H', 'K', 'K', 'S', 'H', 'S', 'H',
    ],
  },
  {
    id: 'track-02-joyzoning',
    number: '02',
    title: 'JOYZONING',
    bpm: 154,
    lore: 'The world is editable. Skipping drums and bright, restless arpeggios.',
    sceneId: 'joyzoning',
    lead: [
      N.C5, N.E5, N.G5, N.C6, N.B5, N.G5, N.E5, N.G5,
      N.A5, N.C6, N.A5, N.F5, N.G5, N.E5, N.C5, N.D5,
      N.E5, N.E5, N.G5, N.A5, N.C6, N.D6, N.C6, N.B5,
      N.A5, N.G5, N.F5, N.E5, N.D5, N.E5, N.F5, N.G5,
    ],
    harmony: [
      N.E4, null, N.G4, null, N.C5, null, N.E4, null,
      N.F4, null, N.A4, null, N.C5, null, N.D4, null,
      N.C4, null, N.E4, null, N.G4, null, N.C5, null,
      N.D4, null, N.F4, null, N.A4, null, N.B4, null,
    ],
    bass: [
      N.C3, N.C3, null, N.C3, N.G3, null, N.C3, null,
      N.F3, N.F3, null, N.F3, N.C3, null, N.F3, null,
      N.A3, N.A3, null, N.A3, N.E3, null, N.A3, null,
      N.G3, N.G3, null, N.G3, N.D3, null, N.G3, null,
    ],
    drums: [
      'K', 'H', 'K', 'H', 'S', 'H', 'K', 'H',
      'K', 'H', 'K', 'H', 'S', 'H', 'K', 'H',
      'K', 'H', 'K', 'H', 'S', 'H', 'K', 'H',
      'K', 'K', 'S', 'H', 'S', 'S', 'K', 'S',
    ],
  },
  {
    id: 'track-03-lumi',
    number: '03',
    title: 'OPEN SYSTEMS',
    bpm: 136,
    lore: 'Interlocking patterns. A machine rhythm with room for a human answer.',
    sceneId: 'lumi',
    lead: [
      N.D5, null, N.D5, N.F5, null, N.D5, N.A5, null,
      N.G5, null, N.F5, null, N.D5, N.C5, N.D5, null,
      N.F5, null, N.F5, N.G5, null, N.F5, N.C6, null,
      N.A5, null, N.F5, null, N.E5, N.D5, N.C5, null,
    ],
    harmony: [
      N.D4, N.F4, N.A4, N.D4, N.F4, N.A4, N.D4, N.F4,
      N.C4, N.E4, N.G4, N.C4, N.E4, N.G4, N.C4, N.E4,
      N.D4, N.F4, N.A4, N.D4, N.F4, N.A4, N.D4, N.F4,
      N.A3, N.C4, N.E4, N.A3, N.C4, N.E4, N.A3, N.C4,
    ],
    bass: [
      N.D3, null, N.D3, null, N.D3, null, N.D3, null,
      N.C3, null, N.C3, null, N.C3, null, N.C3, null,
      N.B2, null, N.B2, null, N.B2, null, N.B2, null,
      N.A2, null, N.A2, null, N.A2, null, N.A2, null,
    ],
    drums: [
      'K', 'H', 'H', 'H', 'S', 'H', 'K', 'H',
      'K', 'H', 'H', 'H', 'S', 'H', 'H', 'H',
      'K', 'H', 'H', 'H', 'S', 'H', 'K', 'H',
      'K', 'H', 'K', 'H', 'S', 'H', 'S', 'H',
    ],
  },
  {
    id: 'track-04-aci',
    number: '04',
    title: 'ACI SYNAPSE',
    bpm: 118,
    lore: 'Two voices finding a shared orbit. Half-time drums and suspended light.',
    sceneId: 'aci',
    lead: [
      N.E5, null, N.G5, null, N.B5, null, N.D6, null,
      N.C6, null, N.B5, null, N.A5, null, N.G5, null,
      N.F5, null, N.A5, null, N.C6, null, N.E6, null,
      N.D6, null, N.C6, null, N.B5, null, N.A5, null,
    ],
    harmony: [
      N.B4, null, N.E5, null, N.G5, null, N.B5, null,
      N.A4, null, N.C5, null, N.E5, null, N.C5, null,
      N.D4, null, N.F4, null, N.A4, null, N.D5, null,
      N.G4, null, N.B4, null, N.D5, null, N.G5, null,
    ],
    bass: [
      N.E3, null, null, N.E3, null, null, N.E3, null,
      N.A2, null, null, N.A2, null, null, N.A2, null,
      N.D3, null, null, N.D3, null, null, N.D3, null,
      N.G3, null, null, N.G3, null, null, N.G3, null,
    ],
    drums: [
      'K', null, 'H', null, 'S', null, 'H', null,
      'K', null, 'H', null, 'S', null, 'H', null,
      'K', null, 'H', null, 'S', null, 'H', null,
      'K', null, 'H', 'K', 'S', null, 'H', 'S',
    ],
  },
  {
    id: 'track-05-mandate',
    number: '05',
    title: 'THE MANDATE',
    bpm: 144,
    lore: 'Keep building. A low-end march opening into a collective, eight-bit hymn.',
    sceneId: 'mandate',
    lead: [
      N.A5, N.A5, N.E5, N.A5, N.C6, N.B5, N.A5, N.G5,
      N.A5, N.A5, N.E5, N.A5, N.C6, N.D6, N.C6, N.B5,
      N.C6, N.C6, N.G5, N.C6, N.E6, N.D6, N.C6, N.B5,
      N.A5, N.B5, N.C6, N.D6, N.E6, N.F6, N.E6, null,
    ],
    harmony: [
      N.C4, N.E4, N.A4, N.C4, N.E4, N.A4, N.C4, N.E4,
      N.C4, N.E4, N.A4, N.C4, N.E4, N.A4, N.C4, N.E4,
      N.E4, N.G4, N.C5, N.E4, N.G4, N.C5, N.E4, N.G4,
      N.F4, N.A4, N.D5, N.F4, N.G4, N.B4, N.E5, null,
    ],
    bass: [
      N.A2, N.A2, N.A3, N.A2, N.A2, N.A3, N.A2, N.A3,
      N.F2, N.F2, N.F3, N.F2, N.F2, N.F3, N.F2, N.F3,
      N.C3, N.C3, N.C4, N.C3, N.C3, N.C4, N.C3, N.C4,
      N.D3, N.D3, N.D4, N.D3, N.E3, N.E3, N.E4, null,
    ],
    drums: [
      'K', 'H', 'S', 'H', 'K', 'H', 'S', 'H',
      'K', 'H', 'S', 'H', 'K', 'K', 'S', 'H',
      'K', 'H', 'S', 'H', 'K', 'H', 'S', 'H',
      'K', 'K', 'S', 'S', 'K', 'S', 'K', 'S',
    ],
  },
] as const;

export const CHIP_STEPS = 512; // 32 bars: eight four-bar movements.
export const CHIP_PHASES = ['Arrival', 'Gathering', 'First light', 'Counterpoint', 'Open space', 'Rebuild', 'Together', 'Carry onward'];
const PROFILES = [
  { swing: 0, cutoff: 4200, echo: .16, lead: 'square' as OscillatorType, bass: .12 },
  { swing: .12, cutoff: 6200, echo: .09, lead: 'square' as OscillatorType, bass: .10 },
  { swing: .06, cutoff: 3400, echo: .12, lead: 'square' as OscillatorType, bass: .13 },
  { swing: .04, cutoff: 3000, echo: .22, lead: 'triangle' as OscillatorType, bass: .12 },
  { swing: 0, cutoff: 4600, echo: .14, lead: 'square' as OscillatorType, bass: .14 },
];
export interface ChipState {
  playing: boolean; starting: boolean; trackIndex: number; step: number;
  volume: number; muted: boolean; warp: number; repeatOne: boolean; error: string;
}
export interface ChipScore {
  lead: number | null; harmony: number | null; bass: number | null;
  kick: boolean; snare: boolean; hat: boolean; accent: number; phase: number;
}
/** Authored density, call/response and drum changes around each track's original motif. */
export function chipScore(trackIndex: number, step: number): ChipScore {
  const track = CHIPTUNE_TRACKS[trackIndex];
  const phase = Math.floor(step / 64) % 8;
  const position = step % 32;
  const beat = step % 16;
  const answer = Math.floor(step / 32) % 2 === 1;
  let lead = track.lead[position];
  let harmony = track.harmony[position];
  // Sparse first contact; the full motif arrives after eight bars.
  if ((phase === 0 && position % 4 !== 0) || (phase === 4 && position % 8 !== 0)) lead = null;
  if (phase === 0 || (phase === 1 && position % 4 !== 2)) harmony = null;
  // Answer phrases pass the melody down an octave and open room for counterpoint.
  if (answer && (phase === 3 || phase === 5) && lead !== null) lead /= 2;
  if (phase === 3 && harmony !== null && position % 4 === 0) harmony *= 2;
  if (phase === 7 && position > 23) lead = null;
  const sparse = phase === 0 || phase === 4;
  const halfTime = trackIndex === 3 || phase === 4;
  const fill = step % 64 >= 60 && !sparse;
  return {
    lead, harmony,
    bass: sparse && position % 8 !== 0 ? null : track.bass[position],
    kick: beat === 0 || (!sparse && (beat === 8 || (trackIndex === 1 && beat === 10) || (trackIndex === 4 && beat === 6))),
    snare: phase !== 0 && (halfTime ? beat === 8 : beat === 4 || beat === 12) || fill && beat % 2 === 0,
    hat: !sparse && (beat % 2 === 0 || (phase === 6 && trackIndex !== 3) || fill),
    accent: phase === 0 ? .65 : phase === 4 ? .55 : phase === 6 ? 1 : .85,
    phase,
  };
}

function noiseBuffer(ctx: BaseAudioContext) {
  const buffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let seed = 7703;
  for (let i = 0; i < data.length; i++) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    data[i] = seed / 2147483648 - 1;
  }
  return buffer;
}
function outputCompressor(ctx: BaseAudioContext) {
  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.value = -14; compressor.knee.value = 12; compressor.ratio.value = 3;
  compressor.attack.value = .006; compressor.release.value = .18;
  compressor.connect(ctx.destination);
  return compressor;
}
function chipBus(ctx: BaseAudioContext, destination: AudioNode, trackIndex: number, warp: number) {
  const input = ctx.createGain();
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass'; filter.frequency.value = PROFILES[trackIndex].cutoff;
  const echo = ctx.createDelay(2);
  echo.delayTime.value = 60 / (CHIPTUNE_TRACKS[trackIndex].bpm * warp) * .75;
  const wet = ctx.createGain(); wet.gain.value = PROFILES[trackIndex].echo;
  const feedback = ctx.createGain(); feedback.gain.value = .23;
  const pan = ctx.createStereoPanner(); pan.pan.value = .35;
  input.connect(filter); filter.connect(destination);
  filter.connect(echo); echo.connect(wet); wet.connect(pan); pan.connect(destination);
  echo.connect(feedback); feedback.connect(echo);
  return { input, dispose: () => [input, filter, echo, wet, feedback, pan].forEach(node => node.disconnect()) };
}
function renderStep(ctx: BaseAudioContext, bus: AudioNode, noise: AudioBuffer, trackIndex: number, step: number, time: number, warp: number) {
  const score = chipScore(trackIndex, step);
  const duration = 60 / (CHIPTUNE_TRACKS[trackIndex].bpm * warp) / 4;
  const nodes: AudioScheduledSourceNode[] = [];
  function tone(frequency: number, type: OscillatorType, volume: number, length: number, panValue: number, kick = false) {
    const osc = ctx.createOscillator(); const gain = ctx.createGain(); const pan = ctx.createStereoPanner();
    osc.type = type; osc.frequency.setValueAtTime(frequency * warp, time);
    if (kick) osc.frequency.exponentialRampToValueAtTime(42, time + .12);
    pan.pan.value = panValue;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime(volume * score.accent, time + .004);
    gain.gain.exponentialRampToValueAtTime(.0001, time + length);
    osc.connect(gain); gain.connect(pan); pan.connect(bus);
    osc.onended = () => { osc.disconnect(); gain.disconnect(); pan.disconnect(); };
    osc.start(time); osc.stop(time + length + .01); nodes.push(osc);
  }
  if (score.lead) tone(score.lead, PROFILES[trackIndex].lead, .065, duration * (score.phase === 4 ? 3 : .85), -.18);
  if (score.harmony) tone(score.harmony, 'triangle', .065, duration * 1.5, .24);
  if (score.bass) tone(score.bass, 'triangle', PROFILES[trackIndex].bass, duration * 1.4, 0);
  if (score.kick) tone(155, 'sine', .22, .16, 0, true);
  function percussion(snare: boolean) {
    const source = ctx.createBufferSource(); source.buffer = noise;
    const filter = ctx.createBiquadFilter(); filter.type = 'highpass'; filter.frequency.value = snare ? 1500 : 6500;
    const gain = ctx.createGain(); const length = snare ? .12 : .035;
    gain.gain.setValueAtTime(0, time);
    gain.gain.linearRampToValueAtTime((snare ? .10 : step % 4 === 0 ? .026 : .016) * score.accent, time + .002);
    gain.gain.exponentialRampToValueAtTime(.0001, time + length);
    source.connect(filter); filter.connect(gain); gain.connect(bus);
    source.onended = () => { source.disconnect(); filter.disconnect(); gain.disconnect(); };
    source.start(time); source.stop(time + length + .01); nodes.push(source);
    if (snare) tone(180, 'triangle', .035, .075, 0);
  }
  if (score.snare) percussion(true);
  if (score.hat) percussion(false);
  return nodes;
}
/** Shared renderer for offline audio QA; the browser player uses the same graph and score. */
export async function renderChipPreview(trackIndex: number, steps = CHIP_STEPS) {
  const duration = 60 / CHIPTUNE_TRACKS[trackIndex].bpm / 4;
  const ctx = new OfflineAudioContext(2, Math.ceil((steps * duration + 2) * 44100), 44100);
  const master = ctx.createGain(); master.gain.value = .65; master.connect(outputCompressor(ctx));
  const bus = chipBus(ctx, master, trackIndex, 1); const noise = noiseBuffer(ctx);
  for (let step = 0; step < steps; step++) renderStep(ctx, bus.input, noise, trackIndex, step, .02 + step * duration + (step % 2 ? duration * PROFILES[trackIndex].swing : 0), 1);
  return ctx.startRendering();
}

class ChiptuneEngine {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private bus: ReturnType<typeof chipBus> | null = null;
  private noise: AudioBuffer | null = null;
  private timer: ReturnType<typeof setInterval> | null = null;
  private nextTime = 0;
  private nextStep = 0;
  private generation = 0;
  private voices = new Set<AudioScheduledSourceNode>();
  private events: { time: number; step: number }[] = [];
  private listeners = new Set<(state: ChipState) => void>();
  private state: ChipState = { playing: false, starting: false, trackIndex: 0, step: 0, volume: .45, muted: false, warp: 1, repeatOne: false, error: '' };
  private preferencesLoaded = false;

  getState() { return { ...this.state }; }
  getIsPlaying() { return this.state.playing || this.state.starting; }
  getTrackIndex() { return this.state.trackIndex; }
  getTrack() { return CHIPTUNE_TRACKS[this.state.trackIndex]; }
  private publish(update: Partial<ChipState> = {}) { this.state = { ...this.state, ...update }; this.listeners.forEach(fn => fn(this.getState())); }
  subscribe(fn: (state: ChipState) => void) {
    if (!this.preferencesLoaded && typeof window !== 'undefined') {
      this.preferencesLoaded = true;
      try {
        const saved = JSON.parse(localStorage.getItem('heav3ns.soundchip.v2') || '{}');
        if (Number.isFinite(saved.volume)) this.state.volume = Math.max(0, Math.min(1, saved.volume));
        if (typeof saved.repeatOne === 'boolean') this.state.repeatOne = saved.repeatOne;
      } catch {}
    }
    this.listeners.add(fn); fn(this.getState()); return () => { this.listeners.delete(fn); };
  }
  private save() { try { localStorage.setItem('heav3ns.soundchip.v2', JSON.stringify({ volume: this.state.volume, repeatOne: this.state.repeatOne })); } catch {} }
  private applyVolume() {
    if (!this.ctx || !this.master) return;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(this.state.muted ? 0 : this.state.volume, this.ctx.currentTime, .025);
  }
  setVolume(value: number) { if (!Number.isFinite(value)) return; this.publish({ volume: Math.max(0, Math.min(1, value)), muted: false }); this.applyVolume(); this.save(); }
  toggleMute() { this.publish({ muted: !this.state.muted }); this.applyVolume(); }
  toggleRepeat() { this.publish({ repeatOne: !this.state.repeatOne }); this.save(); }
  setWarp(value: number) {
    if (!Number.isFinite(value)) return;
    const playing = this.state.playing;
    this.stopScheduled();
    this.publish({ warp: Math.max(.6, Math.min(1.6, value)) });
    if (playing) this.begin();
  }
  async play() {
    if (this.state.playing || this.state.starting) return;
    const request = ++this.generation;
    this.publish({ starting: true, error: '' });
    try {
      if (!this.ctx) {
        this.ctx = new AudioContext();
        this.master = this.ctx.createGain(); this.master.gain.value = 0;
        this.master.connect(outputCompressor(this.ctx));
        this.noise = noiseBuffer(this.ctx);
        this.ctx.onstatechange = () => { if (this.ctx?.state !== 'running' && this.state.playing) this.pause(); };
      }
      await this.ctx.resume();
      if (request !== this.generation) return;
      try {
        if (typeof window !== 'undefined') {
          import('./mandate-audio').then((m) => m.mandateAudio.pause(true)).catch(() => {});
        }
      } catch {}
      this.publish({ playing: true, starting: false });
      this.begin();
    } catch {
      if (request === this.generation) this.publish({ playing: false, starting: false, error: 'Sound could not start. Press Play to try again.' });
    }
  }
  private begin() {
    if (!this.ctx || !this.master) return;
    this.bus = chipBus(this.ctx, this.master, this.state.trackIndex, this.state.warp);
    this.nextStep = this.state.step; this.nextTime = this.ctx.currentTime + .04;
    this.applyVolume(); this.schedule();
    this.timer = setInterval(() => this.schedule(), 25);
  }
  private stopScheduled() {
    if (this.timer) clearInterval(this.timer);
    this.timer = null; this.events = [];
    const bus = this.bus; this.bus = null;
    const nodes = Array.from(this.voices); this.voices.clear();
    if (bus && this.ctx) {
      bus.input.gain.cancelScheduledValues(this.ctx.currentTime);
      bus.input.gain.setTargetAtTime(0, this.ctx.currentTime, .008);
      // Let the short de-click envelope finish before releasing scheduled voices and echoes.
      setTimeout(() => { nodes.forEach(node => { try { node.stop(); } catch {} }); bus.dispose(); }, 45);
    }
  }
  pause() { ++this.generation; this.stopScheduled(); this.publish({ playing: false, starting: false }); }
  togglePlay() { if (this.getIsPlaying()) this.pause(); else void this.play(); }
  setTrack(index: number) {
    if (!Number.isInteger(index)) return;
    const playing = this.state.playing;
    this.stopScheduled();
    this.publish({ trackIndex: ((index % CHIPTUNE_TRACKS.length) + CHIPTUNE_TRACKS.length) % CHIPTUNE_TRACKS.length, step: 0, error: '' });
    if (playing) this.begin();
  }
  nextTrack() { this.setTrack(this.state.trackIndex + 1); }
  prevTrack() { this.setTrack(this.state.step > 24 ? this.state.trackIndex : this.state.trackIndex - 1); }
  seekStep(step: number) {
    if (!Number.isFinite(step)) return;
    const clamped = Math.max(0, Math.min(CHIP_STEPS - 1, Math.floor(step)));
    const playing = this.state.playing;
    this.stopScheduled();
    this.publish({ step: clamped });
    if (playing) {
      this.nextStep = clamped;
      this.begin();
    }
  }
  private schedule() {
    if (!this.ctx || !this.bus || !this.noise || !this.state.playing) return;
    const now = this.ctx.currentTime;
    // Background throttling must never dump missed notes into one audible burst.
    if (this.nextTime < now - .15) this.nextTime = now + .02;
    let audible: number | undefined;
    while (this.events[0] && this.events[0].time <= now) audible = this.events.shift()!.step;
    if (audible !== undefined) this.publish({ step: audible });
    if (this.nextStep >= CHIP_STEPS) {
      if (now >= this.nextTime) this.setTrack(this.state.trackIndex + (this.state.repeatOne ? 0 : 1));
      return;
    }
    const duration = 60 / (this.getTrack().bpm * this.state.warp) / 4;
    while (this.nextTime < now + .1 && this.nextStep < CHIP_STEPS) {
      const time = this.nextTime + (this.nextStep % 2 ? duration * PROFILES[this.state.trackIndex].swing : 0);
      const nodes = renderStep(this.ctx, this.bus.input, this.noise, this.state.trackIndex, this.nextStep, time, this.state.warp);
      nodes.forEach(node => { this.voices.add(node); node.addEventListener('ended', () => this.voices.delete(node), { once: true }); });
      this.events.push({ time, step: this.nextStep }); this.nextStep++; this.nextTime += duration;
    }
  }
}
export const chiptune = new ChiptuneEngine();
