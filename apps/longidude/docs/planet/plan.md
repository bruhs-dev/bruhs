# Longidude planet, rafts and west's lands: implementation plan

2026-12-22

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** The map becomes a planet, the start buttons become rafts, and west gets five lands of its own.

**Architecture:** Where lands stand on the ring and which are found is plain code in `src/game/planet.ts`, with tests. `src/world` draws: `minis.ts` the lands from far off, `planet.ts` the planet, `words.ts` the rafts and the crate. `Planet.tsx` replaces `Chart.tsx`, and `Start.tsx` takes the start screen's controls out of `Game.tsx`.

**Tech Stack:** Astro 7, React 19, Tailwind 4, `@bruhs/theme`, 2D canvas, `node --test`.

**Spec:** [`design.md`](design.md). Part 1, seven questions, is built in the session "Daily answer game concepts" and isn't here.

**Method:** Native, in this session, because the owner said to build it.

## Global Constraints

- Two sessions share this checkout. The other owns `src/data/{course,list,question,days}.ts`, `src/data/lists`, `src/game/{question,read,rules,save}.ts` and `scripts`. Read a shared file again right before editing it.
- No commit, push or deploy without the owner's OK. Commits name their files.
- Copy has no bullets, dots or dashes as separators, and no arrows. Each fact once per screen.
- Works at 320 by 300, from a keyboard, without WebGL and with reduced motion.
- Only theme colors, by token name. `bruhs-theme-lint src` passes.
- The Bruh is 20 pixels in the scene, and its face comes from `bruhGeometry`.
- Lands are at 0, 18, 45, 72, 99, 126 and 153 degrees each way, and 180 is the far side.

## Review Focus

- A save from before today, with a west voyage in it: the map lights west's new lands to the same degrees.
- Turning the planet past the far side: it goes the short way and names the right side.
- A day that fails to load, or has no game: the rafts give way to the message, as the buttons do now.
- A phone on its side or 300 pixels high: rafts shrink and nothing covers anything else.
- The map opened and shut many times: one drawing loop at most, and none once it's shut.

### Task 1: Where things stand on the planet

**Files:** create `src/game/planet.ts`; modify `src/game/lands.ts`; test `test/planet.test.ts`, `test/game.test.ts:74`.

**Produces:**
- `LandName` with `rambutan | longan | jackfruit | coconut | starfruit`; `ORDER.west = ["pandan", "rambutan", "longan", "jackfruit", "coconut", "starfruit", "mangosteen"]`; their `NAMES`
- `interface Stop { land: LandName; leg: number; way: Way | null; at: number }`, `at` in degrees, west below 0, `way` null for the two shared
- `RING: readonly Stop[]`, 12 of them, west to east
- `wrap(degrees): number` to -180..180, `standing(degrees): Stop`, `beside(stop, by: 1 | -1): Stop`
- `found(stop, far: Record<Way, number>): boolean`, `far` in degrees; `told(stop, far): { name, line }`

- [x] Test: 12 stops, only `pandan` and `mangosteen` on both ways, in `ORDER` too
- [x] Test: `found` at 17 and 18 degrees east; the far side from either way at 153; `pandan` always
- [x] Test: `beside` goes through the far side and back round; `standing(179)` and `standing(-179)` are the far side
- [x] Test: `told` gives "Unknown land" and "Reach 45° west to see it"; for a found one its name and "45° to 72° west"
- [x] Build it, then `node --test test/planet.test.ts` passes

### Task 2: The planet and its lands from far off

**Files:** create `src/world/minis.ts` from sketches `8-minis.ts` and `9-west.ts`, `src/world/planet.ts` from `9-planet.ts`.

**Produces:**
- `mini(land: LandName): HTMLCanvasElement`, `SIZE = 44`, `BASE = 40`, `tinyRaft(g, x, y, cloth)`
- `class Planet { constructor(canvas, size: number, radius: number, { stars, raft }); draw(turn: number, clock: number, far: Record<Way, number>): void }`, which works out each pixel's angle and height once

- [x] Build both. The Bruh heads take their face from `bruhGeometry`
- [x] Measure: a 228 pixel planet draws in under 4 ms on this Mac

### Task 3: The map

**Files:** create `src/components/Planet.tsx`; delete `src/components/Chart.tsx`, `src/world/view.ts`; modify `Game.tsx`, `Sheet.tsx`, `global.css`.

**Consumes:** Tasks 1 and 2, `farthest` and `sailed` in degrees. **Produces:** `<Planet open onClose save />`

- [x] It fills the window: planet, the land's name and line in a `role="status"`, West and East, Close
- [x] Drag, tap a land, the two buttons, and the left and right arrow keys all turn it
- [x] Opening scales the planet up from the raft over the slow duration, and not with reduced motion
- [x] The loop runs only while it's open
- [x] Check in a browser at 320 by 300, 390 by 844 and 1440 by 900

### Task 4: The start screen

**Files:** create `src/world/words.ts`, `src/components/Start.tsx`; modify `Game.tsx`, `global.css`.

**Produces:** `word(canvas, way, clock, { wind, sink, furled })`, `crate(canvas)`, `<Start>` with the props the start screen's block in `Game.tsx` uses now

- [x] Rafts are buttons named "Sail west", "Continue east", or "Sailed east, 94°. See how it went"
- [x] Captions: the goal, "Question 3 of 7", or "94° east" with the sails furled
- [x] Map is a small planet with the player's own progress; Past days is the crate, from day 2; the day or the streak between them
- [x] A late day, a failed day, no game, no scene and a finished day all still show what they do now
- [x] Check in a browser at the same three sizes

### Task 5: West's fruit

**Files:** modify `src/world/fruit.ts`.

- [x] Five fruits, whole and cut where it shows something: hairy red rambutans, brown longans in bunches, a big knobbly jackfruit, a coconut, a starfruit whose cut end is a star
- [x] The plants: rambutan and longan trees, a jackfruit bearing on its trunk, a coconut palm that bends, a starfruit tree
- [x] Look at all of them on one sheet, next to the seven there are

### Task 6: West's five lands

**Files:** create `src/world/west.ts` with the five, joined in `src/world/lands.ts`; modify `src/world/rigging.ts` (`Afloat`), `src/world/props.ts`, `src/world/voyage.ts` for lightning.

- [x] Each has a look, two far shores, three places, its air, its `Afloat` and its light, as in the design's table
- [x] Lightning at most once in three seconds, a soft step in the light, none when calm
- [x] Look at every place and every border on the way west, at 390 and 1440 wide
- [x] `voyage.ts` takes the course's length from `src/game/lands.ts`, for its end, its buoys and its borders

### Task 7: Finish

- [x] `pnpm check:longidude` passes
- [x] Play west and east to the end in a browser, one with reduced motion
- [x] Fold this design into `docs/design.md` and the README, and take the map's old description out
- [x] Ask the owner before any commit or push

## Rulings

- Tasks 5 and 6 were built before 2, 3 and 4, because the planet draws from every land's colors.
- The scene's length is fixed in degrees, and `Voyage.lay` takes what a perfect voyage is worth that day. The plan had it read the course's length from `lands.ts`, which another session was changing.
- What floats off the reef is a turtle, not the starfish in the design. A starfish doesn't float, and a star shape already belongs to Starfruit Sky.
- `place.ts` holds what `lands.ts` and `west.ts` share, so that neither has to import the other's art.
- Let go of after a drag, the planet settles on the land it has got to, so what's named is always at the top.
- The map's words in the middle are left out under 360 pixels of height, where they'd run into the land's name.
- A hang older than this work is fixed in `voyage.ts`: an answer sent within about a second and a half of the last arrival could leave the raft at its mooring.
- `standing` replaced the plan's `nearest`: it goes by a land's borders. Going by the nearest middle, the map could name the next land before a voyage had reached it.
- The start screen's rafts shrink on short windows to stay clear of the raft at sea. At 390 pixels high they're drawn at their smallest whole size.
