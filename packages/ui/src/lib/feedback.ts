/** Optional interface sounds. Importing this module never opens a device. */
export const feedbackCues = ["select", "confirm", "undo", "error", "notify", "celebrate"] as const;
export type FeedbackCue = (typeof feedbackCues)[number];

const pulses = {
  select: [9],
  confirm: [12, 45, 20],
  undo: [16],
  error: [26, 55, 26],
  notify: [14, 80, 10],
  celebrate: [10, 45, 12, 60, 24],
} satisfies Record<FeedbackCue, number[]>;

/** Alternating pulses and pauses in milliseconds, starting with a pulse. */
export function vibrationPattern(cue: FeedbackCue): number[] {
  return [...pulses[cue]];
}

// A brief strike excites a wooden body and a quieter, higher resonance.
// The pitch settles over the first few milliseconds as the strike fades.
type Strike = [startMs: number, lengthMs: number, hz: number, level: number, bend: number];
const strikes: Record<FeedbackCue, Strike[]> = {
  select: [[0, 85, 790, 0.25, 0.35]],
  confirm: [[0, 115, 535, 0.21, 0.16], [58, 182, 850, 0.19, 0.12]],
  undo: [[0, 175, 405, 0.24, 1.2]],
  error: [[0, 125, 300, 0.26, 0.22], [82, 155, 225, 0.25, 0.18]],
  notify: [[0, 325, 990, 0.16, -0.09], [95, 250, 740, 0.12, -0.06]],
  celebrate: [[0, 145, 580, 0.21, 0.4], [56, 180, 925, 0.18, 0.32], [128, 300, 1340, 0.14, 0.24]],
};

export const sampleRate = 24000;

/** Mono PCM for the sound and its waveform. */
export function soundSamples(cue: FeedbackCue): Float32Array<ArrayBuffer> {
  const hits = strikes[cue];
  const perMs = sampleRate / 1000;
  const samples = new Float32Array(Math.max(...hits.map(([at, length]) => at + length)) * perMs);
  for (const [at, length, hz, level, bend] of hits) {
    const count = length * perMs;
    let phase = 0;
    for (let i = 0; i < count; i++) {
      const ms = i / perMs;
      const attack = Math.min(ms / 2, 1);
      const decay = (1 - i / count) ** 3;
      const strike = Math.exp(-ms / 14);
      phase += (2 * Math.PI * hz * (1 + bend * strike)) / sampleRate;
      samples[at * perMs + i] += level * attack * decay * (Math.sin(phase) + 0.4 * strike * Math.sin(2.73 * phase));
    }
  }
  return samples;
}

/** Use the app's context and return the source so a new action can stop the previous sound. */
export function playSound(context: AudioContext, cue: FeedbackCue): AudioBufferSourceNode {
  const samples = soundSamples(cue);
  const buffer = context.createBuffer(1, samples.length, sampleRate);
  buffer.copyToChannel(samples, 0);
  const source = context.createBufferSource();
  source.buffer = buffer;
  source.connect(context.destination);
  source.start();
  return source;
}
