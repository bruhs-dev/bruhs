/** Plays the game's sounds. They are all made in code, so there is nothing to load. What they are is in `notes.ts` and `ambience.ts`. */
import type { LandName } from "../game/lands.ts";
import { AMBIENCE, shares } from "./ambience.ts";
import { type Noise, type Note, notes, second } from "./notes.ts";

export type { Noise } from "./notes.ts";

/** The length of the noise everything is cut from. Any shorter and a wave can be heard coming round again. */
const HISS = 5;
/** How long a sound waits for the browser to let it be heard, in milliseconds. Later than this it's no longer about what was pressed. */
const HOLD = 600;

export class Sound {
	#context: AudioContext | null = null;
	#out: GainNode | null = null;
	#hiss: AudioBuffer | null = null;
	#on = false;
	#held: { noise: Noise; until: number }[] = [];
	/** The lands that are playing now, each with its own volume. */
	#lands = new Map<LandName, { gain: GainNode; stop: () => void; share: number }>();
	#order: readonly LandName[] = [];
	#at = 0;
	#call: ReturnType<typeof setTimeout> | undefined;
	#second = 0;

	get on(): boolean {
		return this.#on;
	}
	set on(on: boolean) {
		this.#on = on;
		if (!on) this.#rest();
	}

	/** Call this inside a press, or the browser won't let it make a sound. */
	start(): void {
		if (!this.#on || typeof AudioContext === "undefined") return;
		if (!this.#context) {
			const context = new AudioContext();
			this.#context = context;
			this.#out = context.createGain();
			this.#out.connect(context.destination);
			context.onstatechange = () => this.#awake();
			document.addEventListener("visibilitychange", this.#look);
		}
		// After a call an iPhone leaves it "interrupted", which has to be resumed too.
		if (this.#context.state !== "running") this.#context.resume().catch(() => {});
	}

	play(noises: readonly Noise[]): void {
		const context = this.#context;
		if (!this.#on || !context) return;
		// The press that wakes the sound up also makes one, a moment before it can be heard.
		if (context.state !== "running") {
			const until = performance.now() + HOLD;
			this.#held.push(...noises.map((noise) => ({ noise, until })));
			this.#held.splice(0, this.#held.length - 32);
			return;
		}
		noises.slice(0, 32).forEach((noise, i) => {
			if (noise.kind === "plip") this.#sing(context, notes(noise), 0, 0.88 + Math.random() * 0.24, (noise.across - 0.5) * 1.2); // No two drops are the same size.
			else this.#sing(context, notes(noise), noise.kind === "knock" ? i * 0.03 : 0, 1, 0);
		});
	}

	/** The clock, said as often as you like. It ticks once for each of the last few seconds. */
	count(left: number): void {
		const { now, tick } = second(left, this.#second);
		this.#second = now;
		if (tick) this.play([{ kind: "tick", left: now }]);
	}

	/** Where the voyage stands, counted in lands. Each one fades into the next as the raft sails. */
	around(order: readonly LandName[], at: number): void {
		if (order === this.#order && Math.abs(at - this.#at) < 0.01) return;
		[this.#order, this.#at] = [order, at];
		this.#blend();
	}

	destroy(): void {
		this.on = false;
		document.removeEventListener("visibilitychange", this.#look);
		void this.#context?.close();
		this.#context = null;
	}

	/** A page nobody is looking at is quiet. */
	#look = () => {
		if (document.hidden) this.#rest();
		else this.start();
	};

	#rest(): void {
		clearTimeout(this.#call);
		this.#held = [];
		for (const { stop } of this.#lands.values()) stop();
		this.#lands.clear();
		if (this.#context?.state === "running") this.#context.suspend().catch(() => {});
	}

	#awake(): void {
		if (this.#context?.state !== "running") {
			clearTimeout(this.#call);
			// Turned off and on again faster than it could go quiet.
			if (this.#context?.state === "suspended" && !document.hidden) this.start();
			return;
		}
		// It was turned off, or the page was left, before it had finished waking up.
		if (!this.#on || document.hidden) return this.#rest();
		const now = performance.now();
		const held = this.#held.filter(({ until }) => until > now).map(({ noise }) => noise);
		this.#held = [];
		this.play(held);
		this.#blend();
		this.#wait();
	}

	#blend(): void {
		const context = this.#context;
		if (!this.#on || !context || context.state !== "running") return;
		const heard = shares(this.#order, this.#at);
		for (const [land, share] of heard) {
			const bed = this.#lands.get(land) ?? this.#lay(context, land);
			if (bed.share !== share) bed.gain.gain.setTargetAtTime(share, context.currentTime, 0.5);
			bed.share = share;
		}
		for (const [land, bed] of this.#lands) if (!heard.has(land)) {
			this.#lands.delete(land);
			bed.gain.gain.setTargetAtTime(0, context.currentTime, 0.4);
			setTimeout(bed.stop, 2500);
		}
	}

	/** Starts a land's water and air, silent until `#blend` brings them up. */
	#lay(context: AudioContext, land: LandName) {
		const gain = context.createGain();
		gain.gain.value = 0;
		gain.connect(this.#out!);
		const sources = AMBIENCE[land].beds.flatMap((bed, i) => {
			const [source, filter, level, sway, depth] = [context.createBufferSource(), context.createBiquadFilter(), context.createGain(), context.createOscillator(), context.createGain()];
			Object.assign(source, { buffer: this.#noise(context), loop: true });
			filter.type = bed.filter;
			filter.frequency.value = bed.pitch;
			filter.Q.value = bed.narrow ?? 0.7;
			level.gain.value = bed.loud * (1 - bed.depth / 2);
			sway.frequency.value = 1 / bed.sway;
			depth.gain.value = (bed.loud * bed.depth) / 2;
			sway.connect(depth).connect(level.gain);
			source.connect(filter).connect(level).connect(gain);
			source.start(0, (i * 1.7) % HISS);
			sway.start();
			return [source, sway];
		});
		const made = { gain, share: 0, stop: () => { for (const source of sources) source.stop(); gain.disconnect(); } };
		this.#lands.set(land, made);
		return made;
	}

	/** Waits a while, and then something in the land the raft is in is heard. */
	#wait(): void {
		clearTimeout(this.#call);
		const here = () => AMBIENCE[this.#order[Math.round(this.#at)] ?? "pandan"];
		const [least, most] = here().every;
		this.#call = setTimeout(() => {
			const context = this.#context;
			if (!context || context.state !== "running") return;
			const { calls } = here();
			const call = calls[Math.floor(Math.random() * calls.length)];
			if (call) this.#sing(context, call, 0, 0.94 + Math.random() * 0.12, Math.random() * 1.4 - 0.7);
			this.#wait();
		}, (least + Math.random() * (most - least)) * 1000);
	}

	#sing(context: AudioContext, line: readonly Note[], late: number, tune: number, pan: number): void {
		const side = context.createStereoPanner();
		side.pan.value = pan;
		side.connect(this.#out!);
		for (const { at = 0, pitch, to, long, by = long, loud, wave = "sine", soft = 0.006 } of line) {
			const when = context.currentTime + late + at;
			const gain = context.createGain();
			gain.gain.setValueAtTime(0.0001, when);
			gain.gain.exponentialRampToValueAtTime(loud, when + soft);
			gain.gain.exponentialRampToValueAtTime(0.0001, when + long);
			gain.connect(side);
			let voice: OscillatorNode | AudioBufferSourceNode;
			let slide: AudioParam;
			if (wave === "hiss") {
				const filter = context.createBiquadFilter();
				filter.type = "bandpass";
				slide = filter.frequency;
				voice = context.createBufferSource();
				Object.assign(voice, { buffer: this.#noise(context), loop: true });
				voice.connect(filter).connect(gain);
			} else {
				voice = context.createOscillator();
				voice.type = wave;
				slide = voice.frequency;
				voice.connect(gain);
			}
			slide.setValueAtTime(pitch * tune, when);
			if (to) slide.exponentialRampToValueAtTime(to * tune, when + by);
			// Two splashes in a row are never quite the same.
			if (voice instanceof AudioBufferSourceNode) voice.start(when, Math.random() * HISS);
			else voice.start(when);
			voice.stop(when + long + 0.02);
		}
	}

	#noise(context: AudioContext): AudioBuffer {
		if (!this.#hiss) {
			this.#hiss = context.createBuffer(1, context.sampleRate * HISS, context.sampleRate);
			const data = this.#hiss.getChannelData(0);
			for (let at = 0; at < data.length; at++) data[at] = Math.random() * 2 - 1;
		}
		return this.#hiss;
	}
}
