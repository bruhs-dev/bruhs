# Christmas Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Longidude's scene is decorated from December 20 to 26, in all twelve lands, and is unchanged on every other day.

**Architecture:** `src/game/holidays.ts` says which day is which holiday. `src/world/trim.ts` holds what the holiday now on puts on things, and is empty on other days. Things call it as they draw themselves, as they call `mark`. Each holiday's art is a file in `src/world/holidays/` that is imported only on its days.

**Tech stack:** TypeScript, canvas 2D and WebGL 2, `node --test`, Astro 7 with one React island.

**Spec:** [`design.md`](design.md)

## Global constraints

- Colors only by theme name through `col`. Everything on the scene's own pixel grid. No image files.
- No words on any screen about it, and no change to questions, points or distances.
- With reduced motion, lights are on and still.
- A holiday that fails to load leaves the scene plain. It never holds the game up.
- `FIRST_DAY`, the save key and days already played are not touched.

## Review focus

1. The page is open as December 26 turns into 27, or 19 into 20: decorations and hat change together, and a player who has just jumped isn't pulled back to the jetty.
2. The holiday's file doesn't load: plain scene, no error screen.
3. A fruit is picked in a decorated place: the decorations are still there after it's drawn again.
4. A bulb is drawn where a buoy's sign is: the sign can still be read.
5. Reduced motion: nothing twinkles or bobs.

### Task 1: Which day is which

**Files:** create `src/game/holidays.ts`, `test/holidays.test.ts`; modify `src/world/secrets.ts` (`hatFor(holiday)` in place of `hatOn(date)`), `test/secrets.test.ts`.

**Produces:** `type Holiday`, `holidayOn(date: Date): Holiday | null`.

- [ ] Test: December 19, 20, 26, 27 give null, christmas, christmas, null. New Year and Halloween keep the hat days they have now.
- [ ] Implement, run, commit.

### Task 2: Things ask what to wear

**Files:** create `src/world/trim.ts`; modify `place.ts`, `lands.ts`, `west.ts`, `props.ts`, `trees.ts`, `rigging.ts`, `dock.ts`, `voyage.ts`.

**Produces:** `interface Trim` (one optional method for each kind of thing, `places` and `live` by place id such as `"durian 1"`, `"home"`, `"finish"`), `trim(): Trim | null`, `celebrate(on: Holiday | null): Promise<void>`, `celebrated(): Holiday | null`, `bulb(g, x, y, n, ink)`, and `Voyage.wear(hat: Hat | null): void`, which now redraws the jetty if the Bruh is standing on it.

- [ ] Test, with a canvas that only writes down what's drawn: every place draws the same before a holiday and after one is over.
- [ ] Test: a holiday whose file is missing leaves `trim()` null and `celebrate` resolved.
- [ ] Implement, run, commit.

### Task 3: Christmas

**Files:** create `src/world/holidays/christmas.ts`, `src/world/holidays/kit.ts` (lights, bows, wreaths, garlands, stars: shared with later holidays).

- [ ] Test: every place draws at Christmas with only the theme's colors, differs from its plain self, and keeps its decorations after `pick(0)`.
- [ ] Draw every row of the design's table. Look at all of them at 390 and 700 wide.
- [ ] Commit.

### Task 4: In the game

**Files:** modify `src/components/Game.tsx`, `src/world/picture.ts`, `docs/design.md`, `README.md`.

- [ ] `Game.tsx` calls `celebrate` beside the scene's import, and again whenever a day is opened on a date with another holiday.
- [ ] The shared picture wears the hat and decorations. `scripts/card.ts` doesn't celebrate, so the card stays plain.
- [ ] Compare the plain scene with `main`, pixel for pixel. Run `pnpm check:longidude`. Try the built game on December 25, on December 28, across midnight and with reduced motion.
- [ ] Commit, review, push, and look at the live site.
