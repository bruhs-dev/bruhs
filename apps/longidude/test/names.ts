import assert from "node:assert/strict";
import { days } from "../src/data/days.ts";
import { lists } from "../src/data/lists/index.ts";
import { question } from "../src/data/question.ts";
import type { Way } from "../src/game/lands.ts";
import { read } from "../src/game/read.ts";

/** Types every answer to every question there is a day for. It takes a while, so each way is a test file of its own and they run together. */
export function readBack(way: Way) {
	for (const id of new Set(days.flatMap((day) => day[way]))) {
		const asked = question(id, lists);
		const short = new Set(asked.short);
		for (const name of asked.answers.flatMap((answer) => [answer.name, ...(answer.also ?? [])])) {
			const reading = read(asked, name);
			if (!asked.long && short.has(name)) assert.equal(reading.kind, "say", `${id}: ${name}`);
			else assert.ok(reading.kind === "lay" && reading.name === name, `${id}: ${name} read as ${JSON.stringify(reading)}`);
		}
	}
}
