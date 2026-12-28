/** Procedural Web Audio cues — zero external sound files, silent when muted or hidden. */

let ctx: AudioContext | null = null;
let enabled = true;

export function setSoundEnabled(on: boolean): void {
  enabled = on;
}

function tone(freq: number, dur = 0.08, type: OscillatorType = "triangle", vol = 0.09, delay = 0): void {
  if (!enabled || (typeof document !== "undefined" && document.hidden)) return;
  try {
    const AudioCtor =
      window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtor) return;
    if (!ctx) ctx = new AudioCtor();
    if (ctx.state === "suspended") void ctx.resume();
    const now = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(vol, now + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + dur);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + dur + 0.02);
  } catch {
    // Audio is strictly optional.
  }
}

const SCALE = [293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99];

export const sfxPeg = (): void => tone(210, 0.045, "square", 0.035);
export const sfxErase = (): void => tone(165, 0.05, "triangle", 0.045);
export const sfxPlant = (count: number): void => {
  const f = SCALE[Math.min(SCALE.length - 1, Math.max(0, count - 1))]!;
  tone(f, 0.14, "triangle", 0.11);
  tone(f * 2, 0.07, "sine", 0.04, 0.02);
};
export const sfxConflict = (): void => {
  tone(185, 0.09, "sawtooth", 0.055);
  tone(146.8, 0.13, "sawtooth", 0.055, 0.06);
};
export const sfxHint = (): void => tone(523.25, 0.12, "sine", 0.08);
export const sfxWin = (): void => {
  [392, 493.88, 587.33, 783.99, 987.77].forEach((f, i) => {
    tone(f, 0.24, "triangle", 0.1, i * 0.075);
  });
};
