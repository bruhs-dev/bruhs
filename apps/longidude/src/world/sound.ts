/** Small sounds made in code. Each letter lands one note higher than the last, so a long word climbs a tune. */

export type Noise = { kind: "knock"; step: number } | { kind: "splash" | "creak" | "pop" | "end" };

const SCALE = [0, 2, 4, 7, 9];
const note = (step: number) => 262 * 2 ** ((12 * Math.floor(step / 5) + (SCALE[step % 5] as number)) / 12);

export class Sound {
	#context: AudioContext | null = null;
	#hiss: AudioBuffer | null = null;
	on = false;

	/** Call this inside a press, or the browser won't let it make a sound. */
	start(): void {
		if (!this.on || typeof AudioContext === "undefined") return;
		this.#context ??= new AudioContext();
		// After a call an iPhone leaves it "interrupted", which has to be resumed too.
		if (this.#context.state !== "running") void this.#context.resume();
	}

	play(noises: readonly Noise[]): void {
		const context = this.#context;
		if (!this.on || !context || context.state !== "running") return;
		noises.slice(0, 32).forEach((noise, at) => {
			const when = context.currentTime + (noise.kind === "knock" ? at * 0.03 : 0);
			switch (noise.kind) {
				case "knock":
					this.#tone(context, when, note(Math.min(noise.step, 19)), 0.13, 0.16, "triangle");
					this.#rush(context, when, 1800, 0.02, 0.08);
					break;
				case "splash":
					this.#rush(context, when, 900, 0.45, 0.16, 300);
					break;
				case "creak":
					this.#tone(context, when, 150, 0.22, 0.05, "sawtooth", 105);
					this.#rush(context, when + 0.1, 500, 0.6, 0.07, 220);
					break;
				case "pop":
					this.#tone(context, when, 420, 0.09, 0.12, "sine", 140);
					this.#rush(context, when + 0.03, 3200, 0.3, 0.05);
					break;
				case "end":
					[0, 2, 4, 5, 7].forEach((step, k) => this.#tone(context, when + k * 0.11, note(step + 3), k === 4 ? 0.7 : 0.2, 0.13, "triangle"));
			}
		});
	}

	#fade(context: AudioContext, when: number, long: number, loud: number): GainNode {
		const gain = context.createGain();
		gain.gain.setValueAtTime(0.0001, when);
		gain.gain.exponentialRampToValueAtTime(loud, when + 0.006);
		gain.gain.exponentialRampToValueAtTime(0.0001, when + long);
		gain.connect(context.destination);
		return gain;
	}

	#tone(context: AudioContext, when: number, pitch: number, long: number, loud: number, wave: OscillatorType, slide?: number): void {
		const voice = context.createOscillator();
		voice.type = wave;
		voice.frequency.setValueAtTime(pitch, when);
		if (slide) voice.frequency.exponentialRampToValueAtTime(slide, when + long);
		voice.connect(this.#fade(context, when, long, loud));
		voice.start(when);
		voice.stop(when + long + 0.02);
	}

	#rush(context: AudioContext, when: number, pitch: number, long: number, loud: number, slide?: number): void {
		if (!this.#hiss) {
			this.#hiss = context.createBuffer(1, context.sampleRate, context.sampleRate);
			const data = this.#hiss.getChannelData(0);
			for (let at = 0; at < data.length; at++) data[at] = Math.random() * 2 - 1;
		}
		const [source, filter] = [context.createBufferSource(), context.createBiquadFilter()];
		source.buffer = this.#hiss;
		filter.type = "bandpass";
		filter.frequency.setValueAtTime(pitch, when);
		if (slide) filter.frequency.exponentialRampToValueAtTime(slide, when + long);
		source.connect(filter).connect(this.#fade(context, when, long, loud));
		source.start(when);
		source.stop(when + long + 0.02);
	}
}
