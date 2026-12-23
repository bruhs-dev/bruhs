# The dock and the streak: implementation plan

2026-12-23

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** On the start screen the Bruh waits on a jetty and jumps onto the raft that's picked, and the streak is a lantern and a number.

**Architecture:** A new `src/world/dock.ts` holds where things stand, how the Bruh leaps, and the drawing of the jetty and the moored rafts. `voyage.ts` gets a moored state that uses it, and turns the chosen raft into the voyage's own when the Bruh lands. `Start.tsx` keeps real buttons, see-through, over the rafts in the scene.

**Tech Stack:** Astro 7, React 19, Tailwind 4, `@bruhs/theme`, 2D canvas and WebGL 2, `node --test`.

**Spec:** [`design.md`](design.md)

## Global Constraints

- One checkout, on `main`. No commit or push without the owner's OK. A push ships the game.
- `FIRST_DAY`, the save key and shape, points, distances and how a streak is counted don't change.
- Works at 320 by 300, from a keyboard, without WebGL and with reduced motion.
- Theme colors by token name only. No separators or arrows in the words, each fact once per screen.
- `picture.ts` and `scripts/card.ts` use `launch`, `fit`, `lay`, `pose`, `ask`, `type` and `sail`, which keep working as they do.

## Review Focus

- Typing, or pressing Enter or Skip, before the Bruh has landed: it lands at once and nothing typed is lost.
- The other raft pressed during the jump: ignored.
- The phone's keyboard shrinking the frame during the jump: the Bruh and the rafts stay together and it still lands.
- The page hidden, or the graphics chip lost, during the jump: the voyage still begins, and the clock doesn't start before it.
- Done, a past day or another tab's save bringing back the start screen: the dock shows that day's rafts, furled where finished.

---

### Task 1: Where things stand and how the Bruh leaps

**Files:** Create `src/world/dock.ts`. Test `test/dock.test.ts`.

**Interfaces:**
- Consumes: `SEAT`, `B` from `rigging.ts`; `R` from `bruh.ts`; `Way`.
- Produces, in the scene's pixels:
  - `LEAP = 500`, in milliseconds
  - `berth(way: Way, w: number): { seat: number; from: number; to: number }`, the left edge of the seat, and both ends of the raft, on a screen `w` wide
  - `leap(t: number, from: number, to: number): { x: number; up: number; squash: number }`, for `t` from 0 to 1. The first 0.3 is the crouch.

- [ ] **Step 1: Write the failing tests**

```ts
test("the rafts are moored either side of the jetty, the same distance off, and fit the narrowest phone", () => {
	for (const w of [214, 260, 640]) {
		const [west, east] = [berth("west", w), berth("east", w)];
		assert.equal(east.to - east.from, SEAT + 4 * B);
		assert.equal(w - west.from, east.to);
		assert.equal(w - west.to, east.from);
		assert.ok(west.from >= 2 && east.to <= w - 2);
		assert.ok(east.from - west.to >= 2 * R + 8); // the Bruh has room to stand
		assert.equal(east.seat, east.from);
		assert.equal(west.seat, west.to - SEAT);
	}
});
test("the Bruh crouches, leaves the jetty, and lands on the seat", () => {
	assert.deepEqual(leap(0, 100, 140), { x: 100, up: 0, squash: 0 });
	const crouched = leap(0.25, 100, 140);
	assert.ok(crouched.x === 100 && crouched.up === 0 && crouched.squash > 0.1);
	const flying = leap(0.65, 100, 140);
	assert.ok(flying.up > 12 && flying.x > 110 && flying.x < 130 && flying.squash < 0);
	const down = leap(1, 100, 140);
	assert.ok(down.x === 140 && down.up === 0);
	assert.equal(leap(1.4, 100, 140).x, 140);
});
```

- [ ] **Step 2:** `node --test test/dock.test.ts`. Expected: FAIL, no `dock.ts`.
- [ ] **Step 3:** Write both functions, mirrored about `w / 2`. The flight is a parabola.
- [ ] **Step 4:** Run it again. Expected: PASS.

### Task 2: The dock in the scene

**Files:** Modify `src/world/voyage.ts`, `src/world/dock.ts`, `src/world/rigging.ts`.

**Interfaces:**
- Consumes: Task 1.
- Produces, on `Voyage`:
  - `dock(rafts: Record<Way, "new" | "begun" | "done">): void` goes to Pandan Bay with both rafts moored
  - `blow(way: Way | null): void` fills one raft's sails; `dip(way: Way): void` presses it under
  - `board(way: Way, points: number, course: number, turn: number): void` starts the jump, and on landing does what `lay` and `ask` do
  - `land(): void` ends a jump at once, and does nothing without one
  - `Hooks.leaving?(): void`, called once, on landing, just before the world changes
- Also `Letter.deep?: boolean` in `rigging.ts`: a dyed sail in the deeper ramp it already uses for hems, for EAST. It has to be part of `sailed`'s key.

- [ ] **Step 1:** In `dock.ts`, draw the jetty (boards, posts, wide enough for the Bruh) and one moored raft: seat, four letters, and `mainsail` or `flag`. West is dragonfruit, east persimmon with `deep`. A finished raft is furled. Letters are as tall as `voyage.ts` makes a word of four.
- [ ] **Step 2:** In `voyage.ts`, while moored: the camera holds east's seat at `berth("east", W).seat`, both rafts bob on the swell with foam and reflections, and the Bruh stands on the jetty and hops when touched. Nothing loose piles up on a raft. `lay` ends the moored state.
- [ ] **Step 3:** `board` runs `leap` with the "hop" sound, then dips and splashes the raft with "splash". On landing it calls `leaving`, lays the voyage with the camera set so the seat is at the same place on the screen, puts the four letters on it as the last word, and asks. The camera then eases to its usual place, and west's sail furls. With reduced motion it lands at once.
- [ ] **Step 4:** While jumping, `type` keeps the text for the landing. `sail`, `pass` and `refuse` call `land()` first. A second `board` is ignored.
- [ ] **Step 5:** `pnpm exec astro check` has no errors, and `pnpm run test` passes.

### Task 3: The start screen on the dock

**Files:** Modify `src/components/Game.tsx`, `src/components/Start.tsx`, `src/styles/global.css`, `src/world/words.ts`.

**Interfaces:**
- Consumes: Task 2; `berth` and `LEAP`.
- Produces: `Start` takes `scene: "loading" | "ready" | "none"`, `onBlow(way | null)` and `onDip(way)`. `words.ts` keeps only `CRATE` and `crate`.

- [ ] **Step 1:** Where `Game.tsx` goes to the start, in `open`, on launch and on Done, it calls `dock` with each raft's state. Done comes apart like setting out does.
- [ ] **Step 2:** In `begin`, from the start with an unfinished voyage: focus the answer box inside the press as now, then `board`. The scene's `leaving` copies the picture to the veil, starts it lifting and shows the herald. The goal and the clock wait for that and for `SETTING` after it. If `leaving` hasn't come `LEAP + 400` ms after the press, call `land()`. Without a scene, or from a result, it begins as it does now.
- [ ] **Step 3:** The buttons lie over the rafts, each as wide as its berth. `fit` sets `--line` on the frame, the raft's waterline less how far the picture has slid up. The caption stands under the waterline. The gap between them lets a touch through to the Bruh. Without WebGL they are the words West and East.
- [ ] **Step 4:** Remove `word`, `orange`, `WORD`, `--raft` and the `sail-off` animation. The question and answer box come in after the jump.
- [ ] **Step 5:** Run the game and look: 390 by 844, 320 by 568, 320 by 300, 844 by 390 and 1280 by 720. Start each way new, part way and finished. Go through every line of Review Focus. Check reduced motion, WebGL off, and Tab and Enter alone.

### Task 4: The lantern, and dates for past days

**Files:** Modify `src/game/save.ts`, `src/world/words.ts`, `src/components/Start.tsx`, `src/components/Game.tsx`, `src/styles/global.css`. Test `test/game.test.ts`.

**Interfaces:**
- Produces: `save.ts` exports `counts(days, day): boolean`, unchanged. `words.ts` exports `LANTERN = { w: 18, h: 26 }` and `lantern(k, lit: boolean, clock: number): void`. `Start` takes `streak: { days: number; lit: boolean } | null` and `next: string` in place of `note`.

- [ ] **Step 1: Write the failing test**

```ts
test("the lantern is dark until a voyage is finished today, and the streak still stands", () => {
	assert.deepEqual([streak(done(3, 4), 5), counts(done(3, 4), 5)], [2, false]);
	assert.deepEqual([streak(done(3, 4, 5), 5), counts(done(3, 4, 5), 5)], [3, true]);
	assert.equal(counts({ 5: { ...done(5)[5]!, late: ["east"] } }, 5), false);
});
```

- [ ] **Step 2:** `node --test test/game.test.ts`. Expected: FAIL, `counts` isn't exported. Export it. Expected: PASS.
- [ ] **Step 3:** Draw the lantern. Lit, it has a durian flame that flickers in whole pixels and stands still with reduced motion. Dark, it has no flame and dull glass. The two must be told apart by shape and not only by color.
- [ ] **Step 4:** Show it with the number between Map and Past days, spoken as "3 day streak", or "1 day streak". Nothing without a streak. "Next voyages in 5:12:33" goes under it once both are done.
- [ ] **Step 5:** A past day's title, spoken name and load error use its date, "December 22". Its line reads "A past day, so your streak stays as it is."
- [ ] **Step 6:** Look at no streak, 1 dark, 3 lit, 128 lit, both voyages done, and a past day, at 320 and 390 wide.

### Task 5: Docs and the whole check

**Files:** Modify `docs/design.md` (Start, Setting out), `README.md` (the `words.ts` line, and `dock.ts`).

- [ ] **Step 1:** Bring both up to date with the design.
- [ ] **Step 2:** From the repo root, `pnpm check:longidude`. Expected: no errors, every test passing, and a build.
- [ ] **Step 3:** Show the owner pictures of the dock, the jump part way, and the lantern dark and lit. Ask before committing and pushing.
