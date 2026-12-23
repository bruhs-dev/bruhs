import assert from "node:assert/strict";
import { test } from "node:test";
import { NAMES, ORDER, STARTS, WAYS } from "../src/game/lands.ts";
import { type Stop, RING, beside, found, standing, told, wrap } from "../src/game/planet.ts";

const stop = (land: string): Stop => RING.find((each) => each.land === land) as Stop;

test("the two ways round share only where they start and where they meet", () => {
	assert.deepEqual(ORDER.east.filter((land) => ORDER.west.includes(land)), ["pandan", "mangosteen"]);
	assert.equal(RING.length, 12);
	assert.deepEqual(RING.map(({ land }) => land).sort(), Object.keys(NAMES).sort());
	assert.deepEqual(RING.filter(({ way }) => way === null).map(({ land, at }) => [land, at]), [["pandan", 0], ["mangosteen", 180]]);
	for (const { way, at } of RING) if (way) assert.equal(way === "east", at > 0);
});

test("a land is found once a voyage has crossed into it", () => {
	assert.ok(found(stop("pandan"), { east: 0, west: 0 }));
	assert.ok(!found(stop("durian"), { east: 17, west: 180 }));
	assert.ok(found(stop("durian"), { east: 18, west: 0 }));
	assert.ok(found(stop("rambutan"), { east: 0, west: 18 }));
	assert.ok(!found(stop("mangosteen"), { east: 152, west: 152 }));
	assert.ok(found(stop("mangosteen"), { east: 153, west: 0 }) && found(stop("mangosteen"), { east: 0, west: 153 }));
});

test("the planet can be turned on past the far side, either way", () => {
	assert.equal(wrap(190), -170);
	assert.equal(wrap(-541), 179);
	for (const at of [179, -179, 181, 540]) assert.equal(standing(at).land, "mangosteen");
	assert.equal(standing(-360).land, "pandan");
	assert.equal(beside(stop("mangosteen"), 1).land, "starfruit");
	assert.equal(beside(stop("mangosteen"), -1).land, "lychee");
	assert.equal(beside(stop("pandan"), -1).land, "rambutan");
	let at = stop("pandan");
	for (let i = 0; i < 12; i++) at = beside(at, 1);
	assert.equal(at.land, "pandan");
});

test("a land says where it is, and one that isn't found only how to get there", () => {
	const far = { east: 50, west: 0 };
	assert.deepEqual(told(stop("durian"), far), { name: "Durian Dunes", line: "18° to 45° east" });
	assert.deepEqual(told(stop("longan"), far), { name: "Unknown land", line: "Reach 45° west to see it" });
	assert.deepEqual(told(stop("mangosteen"), far), { name: "Unknown land", line: "Reach 153° either way to see it" });
	assert.deepEqual(told(stop("mangosteen"), { east: 153, west: 0 }), { name: "Mangosteen Night", line: "The far side, where both ways meet" });
	assert.deepEqual(told(stop("pandan"), far), { name: "Pandan Bay", line: "Where every voyage starts" });
});

test("a place belongs to the land its degree is in, from one border to the next", () => {
	const name = (degrees: number) => standing(degrees).land;
	assert.deepEqual([0, 17.9, 18, 45, 72, 99, 126, 152.9, 153, 154.5, 180].map(name), ["pandan", "pandan", "durian", "dragonfruit", "blueberry", "persimmon", "lychee", "lychee", "mangosteen", "mangosteen", "mangosteen"]);
	assert.deepEqual([-17.9, -18, -45, -72, -99, -126, -153].map(name), ["pandan", "rambutan", "longan", "jackfruit", "coconut", "starfruit", "mangosteen"]);
	// The map and the voyage name the same land for every total there can be.
	for (const course of [600, 700]) for (const way of WAYS) for (let points = 0; points <= course; points++) {
		const degrees = (points * 180) / course;
		assert.equal(name(way === "east" ? degrees : -degrees), ORDER[way][STARTS.findLastIndex((start) => degrees >= start)], `${points} of ${course} ${way}`);
	}
});

test("a land isn't found a point early", () => {
	const durian = standing(18);
	assert.equal(found(durian, { east: (59 * 180) / 600, west: 0 }), false);
	assert.equal(found(durian, { east: (60 * 180) / 600, west: 0 }), true);
});
