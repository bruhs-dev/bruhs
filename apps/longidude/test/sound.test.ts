import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import { type LandName, NAMES, ORDER } from "../src/game/lands.ts";
import { AMBIENCE, shares } from "../src/world/ambience.ts";
import { type Noise, notes, second, TICKS } from "../src/world/notes.ts";
import { Sound } from "../src/world/sound.ts";

/** What was played, and a browser that only lets sound start when it's told to. */
let played: number[] = [];
let looping = 0;
let context: FakeContext;
const param = () => ({ value: 0, setValueAtTime(value: number) { this.value = value; }, exponentialRampToValueAtTime() {}, setTargetAtTime() {} });
const part = (more = {}) => ({ gain: param(), frequency: param(), Q: param(), pan: param(), connect: (to: unknown) => to, disconnect() {}, start() {}, stop() {}, ...more });
class FakeSource {
	loop = false;
	connect = (to: unknown) => to;
	start() { looping++; }
	stop() { looping--; }
}
class FakeContext {
	state = "suspended";
	currentTime = 0;
	sampleRate = 100;
	destination = {};
	onstatechange = () => {};
	constructor() { context = this; }
	turn(state: string) { this.state = state; this.onstatechange(); }
	resume = async () => {};
	suspend = async () => this.turn("suspended");
	close = async () => {};
	createGain = () => part();
	createBiquadFilter = () => part();
	createStereoPanner = () => part();
	createOscillator() {
		const voice = part();
		return { ...voice, start: () => played.push(voice.frequency.value) };
	}
	createBufferSource = () => new FakeSource();
	createBuffer = (_: number, long: number) => ({ getChannelData: () => new Float32Array(long) });
}
Object.assign(globalThis, { AudioContext: FakeContext, AudioBufferSourceNode: FakeSource, document: { hidden: false, addEventListener() {}, removeEventListener() {} } });
beforeEach(() => { played = []; looping = 0; });

const made = (on = true) => { const sound = new Sound(); sound.on = on; return sound; };

test("the press that wakes the sound up is heard, once it can be", () => {
	const sound = made();
	sound.start();
	sound.play([{ kind: "plip", across: 0.5, near: 0.5 }]);
	assert.equal(played.length, 0);
	context.turn("running");
	assert.ok(played.length > 0);
	sound.destroy();
});

test("nothing is heard with the sound off, and turning it off stops the water too", () => {
	const quiet = made(false);
	quiet.start();
	quiet.play([{ kind: "splash" }]);
	assert.equal(played.length + looping, 0);

	const sound = made();
	sound.around(ORDER.east, 0);
	sound.start();
	context.turn("running");
	assert.ok(looping > 0);
	sound.on = false;
	assert.equal(looping, 0);
	assert.equal(context.state, "suspended");
});

test("the clock ticks once for each of the last seconds, and starts over with the next question", () => {
	const ticks = (from: number) => {
		let [was, many] = [0, 0];
		for (let left = from; left >= 0; left -= 0.1) { const { now, tick } = second(left, was); was = now; if (tick) many++; }
		return many;
	};
	assert.equal(ticks(30), TICKS);
	assert.equal(second(30, 1).tick, false);
	assert.equal(second(0, 1).tick, false);
});

test("a better answer and a longer voyage have more to them", () => {
	const many = (noise: Noise) => notes(noise).length;
	for (let well = 1; well <= 4; well++) assert.ok(many({ kind: "land", well }) > many({ kind: "land", well: well - 1 }));
	for (let leg = 1; leg <= 6; leg++) assert.ok(many({ kind: "end", leg }) > many({ kind: "end", leg: leg - 1 }));
});

test("the sea climbs a scale from left to right", () => {
	const pitch = (across: number) => notes({ kind: "plip", across, near: 0 })[0]?.to ?? 0;
	for (let i = 1; i <= 9; i++) assert.ok(pitch(i / 9) > pitch((i - 1) / 9));
});

test("every sound can be played: a fade can't end before it's come up, and nothing starts from silence", () => {
	const all: Noise[] = [
		...(["splash", "creak", "pop", "hop", "thunder", "out"] as const).map((kind) => ({ kind })),
		...[0, 1, 2, 3, 4].map((well): Noise => ({ kind: "land", well })), ...[1, 5].map((left): Noise => ({ kind: "tick", left })), ...[0, 6].map((leg): Noise => ({ kind: "end", leg })), { kind: "knock", step: 0 },
	];
	const lines = [...all.map(notes), ...Object.values(AMBIENCE).flatMap(({ calls }) => calls)];
	for (const note of lines.flat()) assert.ok(note.loud > 0.0001 && note.long > (note.soft ?? 0.006) && note.pitch > 0 && (note.to ?? 1) > 0);
});

test("every land has its own sound, and two of them fade into each other", () => {
	assert.deepEqual(Object.keys(AMBIENCE).sort(), Object.keys(NAMES).sort());
	assert.equal(new Set(Object.values(AMBIENCE).map((land) => JSON.stringify(land))).size, Object.keys(NAMES).length);
	const [first, next] = ORDER.west as [LandName, LandName];
	assert.deepEqual([...shares(ORDER.west, 0)], [[first, 1]]);
	assert.deepEqual([...shares(ORDER.west, 0.25)], [[first, 0.75], [next, 0.25]]);
});
