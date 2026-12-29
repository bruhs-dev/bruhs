# Orchard: design

2026-12-28. Approved in conversation the same day, from the playable sketch built alongside it.

## What it is

A daily browser logic game for phones and desktops, built for `bruhs.io/orchard`. Every day is one pixel-art orchard divided into fruit patches from the Bruhs palette. Place one Bruh in every row, every column, and every fruit patch, with no two Bruhs touching—not even diagonally.

It is the second game on `bruhs.io`, pairing with Longidude (timed, keyboard-heavy word recall) by offering the opposite daily rhythm: untimed, calm, one-thumb deduction with zero trivia or language barrier.

## Rules

- **One Bruh per row.**
- **One Bruh per column.**
- **One Bruh per fruit patch.**
- **No two Bruhs may touch**, orthogonally or diagonally (all 8 neighbors stay clear).
- **Every daily board has a single unique solution** and is verified to be solvable by pure deduction (constraint propagation + row/column/patch locking + common-adjacency elimination), with no guessing required.
- **No backend required to play.** Boards are deterministic from the day number, and progress is saved locally in `localStorage` under `bruhs:orchard`.

## Daily cadence

- **One board a day**, the same for everyone, rolling over at the player's own midnight (`FIRST_DAY = "2026-12-28"`).
- **Monday to Friday:** 7×7 grid using the 7 signature Bruhs fruit patches—**Pandan**, **Durian**, **Dragonfruit**, **Blueberry**, **Persimmon**, **Lychee**, and **Mangosteen**.
- **Saturday and Sunday:** 8×8 "Full Grove" grid adding **Longan** as the 8th patch.
- **Past days:** Any earlier day back to day 1 can be played from the Past Days drawer. A board solved on its own day extends the streak; a past day counts as completed without extending the streak.
- **Deterministic boards:** Each day's board is derived deterministically from a fixed salt + day number, verified by an exact backtracking solver (`solutionCount === 1`) and a human-logic solver (`tier === 2`), with a pre-verified seed table for instant 0ms load on phones.

## Controls & feel

- **Cycle mode (default):** Tap empty → wooden peg (`×`) → Bruh → empty.
- **Drag to mark:** Press and drag across empty tiles to lay down (or sweep-clear) pegs smoothly with one thumb.
- **Plant mode & right-click:** A compact `Cycle | Plant` switch lets single taps plant/remove Bruhs directly; desktop right-click always toggles a Bruh.
- **Optional Auto-peg:** Toggleable helper that automatically marks eliminated cells (row, column, patch, and 8 neighbors) whenever you plant a Bruh. Off by default.
- **Undo, Hint, Clear** are available while playing. Hint flags a misplaced Bruh first, then points to the most constrained unplanted patch. Clear removes the marks and keeps the elapsed time and hint count. Solved boards stay read-only, including past days.
- **Keyboard accessible:** Arrow keys move a pixel focus frame, `Space`/`Enter` acts on the cell, `X` toggles a peg, `B` toggles a Bruh, `Cmd/Ctrl+Z` undoes.

## Pixel art & sound

Follows [packages/ui/guide/pixel-art.md](../../../packages/ui/guide/pixel-art.md):

- **One shared native pixel grid** (`28px` per tile on 7×7, `24px` per tile on 8×8, inside a `10px` carved timber garden-bed frame), scaled cleanly with `image-rendering: pixelated`.
- **Continuous biome terrain:** Adjacent cells in the same fruit patch share continuous Bayer-dithered turf with quiet dotted inner seams; boundaries between different patches have crisp `2px` dark ink walls (`bruh-eye`) plus upper-left lit bevels and lower-right shade.
- **High contrast on every patch:** Biome midtones sit in `-700`/`-800` ramps (with Durian tuned to golden-olive husk tones) so the bright yellow Bruh (`bruh-base`, `bruhGeometry`) with its `1px` dark ink outline and cast shadow pops cleanly on all 8 patches.
- **Reactive Bruhs:** Planted Bruhs hop with squash-and-stretch, occasionally blink, subtly turn their eyes toward the hovered/focused tile (`bruhGeometry.faces.left/right`), glare with `strain` face and wobble on conflicts, and celebrate with `joy` face on solve.
- **Win bloom:** On solve, pegs clear and each patch sprouts its authentic pixel fruit sprite (ported from Longidude's `fruit.ts`) on a clear tile inside its patch—never covering a Bruh's face—while fruit sparks fall.
- **Fruit guide.** Each patch has an ink outline on the board. Turn on **Show fruit guide** in Settings to add fruit buttons below the board. The guide is off by default. Hover or focus a fruit to preview its patch. Select it to keep the patch highlighted. The status line names the fruit and says how many Bruhs it has. Check marks and warning icons distinguish completed patches from duplicates.
- **Procedural Web Audio:** Zero audio files. Soft wooden tick for pegs, climbing pentatonic pluck for Bruhs 1→8, two-note bonk for conflicts, and a rising arpeggio on solve. Muted cleanly with one button and silent when hidden.
- **Reduced motion:** Respects `prefers-reduced-motion: reduce` (no hops, wobbles, blinks, or particles).

## Sharing

Spoiler-free share text so players can post results without revealing today's Bruh coordinates:

```text
Orchard 1
0:42 · no hints
🟩🟨🩷🟦🟧🟥🟪
bruhs.io/orchard
```

## Save format & accounts

- Local save key: `bruhs:orchard` (never changes after launch).
- Stores completed and in-progress days (board cells, elapsed ms, hints used, solved timestamp, and whether solved late) plus preferences (`sound`, `autoMark`, `showFruitGuide`, `tapMode`).
- Streak and stats are derived purely from solved non-late days, matching Longidude's architecture so the `bruhs.io` hub can read both `bruhs:longidude` and `bruhs:orchard` directly from shared same-origin storage.
- Cross-device sync via `apps/accounts` (`orchardDays` table) follows the same pattern as `longidudeDays` in [apps/accounts/docs/design.md](../../accounts/docs/design.md), added when Orchard deploys alongside the hub.

## How `bruhs.io` hub connects Longidude and Orchard

Both `apps/longidude` (`/longidude`) and `apps/orchard` (`/orchard`) build into `dist/<slug>` under `site: "https://bruhs.io"`. When both are ready to deploy together:

- A lightweight hub app (`apps/io`) serves `bruhs.io/`, listing Longidude and Orchard with each game's live streak read from `bruhs:longidude` and `bruhs:orchard`, and composes both built `dist/<slug>` folders into a single same-origin static deployment.
- Every game links back to `/` ("All games") once the hub is live.
- Until that cutover, `apps/longidude`'s deployment stays untouched and `apps/orchard` runs standalone at `orchard-bruhs.localhost/orchard`.
