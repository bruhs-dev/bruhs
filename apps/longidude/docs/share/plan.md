# Longidude boats and sharing: implementation plan

2026-12-23

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Each rating is a boat, and one Share button opens a panel with a tall picture and the text.

**Architecture:** `src/game/rules.ts` says what the ratings are, and `share.ts` writes the text from them. `src/world/boats.ts` draws the icons, `Boat.tsx` shows one, and `picture.ts` puts them under the scene. `Share.tsx` is the panel and holds everything about sending, which leaves `Over.tsx` with only the result.

**Tech Stack:** Astro 7, React 19, Tailwind 4, `@bruhs/theme`, 2D canvas, Web Share and Clipboard APIs, `node --test`.

**Spec:** [`design.md`](design.md). The look is in [`../sketches/11-share.html`](../sketches/11-share.html).

**Method:** Native, in this session, because the owner said to plan and build it.

## Global Constraints

- Another session is working in this checkout, on `Game.tsx`, `global.css`, `misses.ts`, `README.md` and `docs/design.md`. Read a shared file again right before editing it, and leave `Game.tsx` alone.
- No commit, push or deploy without the owner's OK. A push to main ships the game.
- Points, distances, streaks and saves don't change.
- Copy has no bullets, dots, dashes or arrows as separators. Each fact once per screen. No answer in anything shared.
- Works at 320 by 300, from a keyboard, without WebGL and with reduced motion.
- Only theme colors, by token name. `bruhs-theme-lint src` passes.
- Ratings: Rocket 100, Speedboat 90, Sailboat 70, Canoe 50, Driftwood below that, Anchor for no answer. Colors stay durian, dragonfruit, blueberry, pandan, rambutan, mangosteen.
- The picture is 1080 by 1350, and icons are 16 pixels, shown at whole multiples.

## Review Focus

- Share pressed before the picture is ready: the text can be copied, and the picture's buttons wait.
- The panel shut or opened again while the picture is being made: one picture, no error, nothing left behind.
- The phone's share sheet cancelled: no message, and nothing is copied.
- A device that can share text but not files: it still shares.
- An old voyage of six questions, with saved points between the old cut-offs and the new: it opens with a new name and the same points.

### Task 1: The ratings and the text

**Files:** modify `src/game/rules.ts`, `src/game/share.ts`, `src/styles/global.css` (the `[data-kind]` rules); test `test/game.test.ts`.

**Produces:** `RatingName = "rocket" | "speedboat" | "sailboat" | "canoe" | "driftwood"`; `Rating.emoji: string`; `ANCHOR = { name: "Anchor", emoji: "⚓" }`; `shareText(day, voyages, url)` unchanged in shape.

- [x] **Step 1:** Change the tests. Ratings at `[100, 99, 90, 89, 70, 69, 50, 49, 1, 0]` are Rocket, Speedboat, Speedboat, Sailboat, Sailboat, Canoe, Canoe, Driftwood, Driftwood, Driftwood. The share text for the day 1 voyage is its day, `105° east, Persimmon Canyon`, a row of boats and the address. One with both voyages has both pairs of lines, and one that went nowhere says `0° west, Pandan Bay`. No answer appears.
- [x] **Step 2:** Run `node --test test/game.test.ts`. Expect those to fail.
- [x] **Step 3:** Implement, and rename the kinds in the styles.
- [x] **Step 4:** Run it again. Expect a pass.

### Task 2: The boats

**Files:** create `src/world/boats.ts`, `src/components/Boat.tsx`; modify `Told.tsx`, `Over.tsx`, `global.css`; test `test/boats.test.ts`.

**Consumes:** `RatingName`. **Produces:** `type BoatName = RatingName | "anchor"`; `BOATS: Record<BoatName, readonly string[]>`, 16 rows of 16; `boat(name: BoatName): HTMLCanvasElement`; `<Boat name={BoatName} />`, hidden from screen readers.

- [x] **Step 1:** Write the test: every rating and the anchor has 16 rows of 16 marks, and every mark but `.` is a color in the theme.
- [x] **Step 2:** Run it and see it fail.
- [x] **Step 3:** Move the sketch's drawings in, with driftwood drawn again so it reads at 16 pixels, and `Boat.tsx` loading them as `Past.tsx` loads fruit.
- [x] **Step 4:** Put a boat in the answer card's heading at 32 pixels and its rows at 16, and in the end screen's rows. A heading with no answer keeps "Skipped" or "Time's up" and gets the anchor.
- [x] **Step 5:** Run the test, `astro check` and the theme lint.

### Task 3: The picture

**Files:** modify `src/world/picture.ts`.

**Consumes:** `boat`, `NAMES`, `landOf`. **Produces:** `pictureOf(play, font, words)` as now, giving a 1080 by 1350 PNG.

- [x] **Step 1:** Draw it as in the sketch: the land over the bearing and points, the scene at 5 to 1, and the strip with the boats centered, the day, the address and the Bruh. A title too wide for the picture gets smaller.
- [x] **Step 2:** Render all twelve lands, one of them with six questions, into one sheet in headless Chrome and look at it.

### Task 4: The panel

**Files:** create `src/components/Share.tsx`; modify `Over.tsx`, `global.css`.

**Consumes:** `pictureOf`, `shareText`, `Sheet`. **Produces:** `<Share open play text address onClose />`.

- [x] **Step 1:** Build it to the design's section 5. The picture starts when the panel opens, its space is held, and its object URL is let go when the panel shuts.
- [x] **Step 2:** `Over.tsx` keeps the result and gets one Share button.
- [x] **Step 3:** Drive the real game in headless Chrome with a saved voyage: open the panel, copy the text, copy the picture, save it, shut it and open it again. Do the same as a touch device with `navigator.share` replaced, sharing files, sharing text only, and cancelling.
- [x] **Step 4:** Look at it at 390 by 844, 320 by 300 and 1440 by 900, and with WebGL off.

### Task 5: Finish

- [x] **Step 1:** Fold the design into `../design.md`, section by section, reading it again first.
- [x] **Step 2:** Run `pnpm check:longidude`. Expect no errors.
- [x] **Step 3:** One fresh reviewer reads the change against the design. Fix what holds up.
