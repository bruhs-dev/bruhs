# Longidude Implementation Plan

Written 2026-12-22, for the first version. That one had bridges, metres and dither art. Tasks 1 and 5 still describe what is there; the scoring, days and world were rebuilt the same day as `design.md` now has them.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Turn `apps/name-three` into Longidude, playable for 14 days, with its scene, map, sound and sharing.

**Architecture:** Three layers that don't know about each other's insides. `src/data` holds checked lists and turns `"long animals fly"` into a question at build time. `src/game` is plain functions for reading answers, scoring, saves and dates. `src/world` draws and moves the scene on a canvas from plain state. `src/components` is one React island that joins them.

**Tech Stack:** Astro 7, React 19, Tailwind 4, `@bruhs/theme`, `node --test`.

**Spec:** `apps/longidude/docs/design.md`. Prototype: `apps/longidude/docs/sketches/4-great-lengths.*`.

**Method:** Native, in this session, because the owner said to start building. List writing goes to parallel agents. Nothing is committed: the owner hasn't asked for a commit.

## Global Constraints

- Address `bruhs.io/longidude`, dev name `longidude-bruhs`, save key `bruhs:longidude`.
- Longest scores one metre a letter. Shortest scores `max(2, 14 - letters)`. Stuck scores 0.
- Letters and digits count. Spaces, punctuation and a leading "the" don't.
- Six questions a day, three of each kind, taking turns; odd days start long, even days short. One open and first, four with a fact, one with a letter. No list twice in a day or two days running.
- A question needs 8 answers, 3 well known, 4 different lengths.
- Nine lands of 500 metres: pandan, blueberry, lychee, persimmon, mangosteen, durian, dragonfruit, rambutan, longan.
- UI copy has no bullets, dashes as separators, or arrows. Theme lint passes. Dark only.
- Works at 320 by 300. 30 frames a second on a mid-range phone.
- No commit, push or deploy without the owner's OK.

## Review Focus

- An answer typed while the Bruh is still moving: it counts at once and the scene catches up.
- A page left open over midnight, and a half-played day reopened later.
- An empty, huge or emoji answer: never a crash, never a score.
- Storage refused or damaged: the game still plays.
- The phone keyboard opening, closing and turning sideways: the box stays in view.

### Task 1: Rename and lists

**Files:** move `apps/name-three` to `apps/longidude`; root `package.json`, `CLAUDE.md`; create `src/data/list.ts`, `src/data/lists/*.ts`, `scripts/lists.ts`; test `test/data.test.ts`.

**Produces:**
- `list(source: { id, one, source: string[], checked, facts: Record<string, { ask, miss }>, names: string, wrong?, filler? }): List`
- `List.entries: { name, also: string[], short: string[], known: boolean, facts: Set<string>, maybe: Set<string> }[]`
- `question(spec: string): Question` for `"long animals"`, `"short countries africa"`, `"long fruits P"`

- [x] Test that a name line parses with other names, abbreviations, facts and disputed facts
- [x] Test that a fact question holds only names with the fact, and names of the disputed ones
- [x] Test every list: no name twice, every fact known, every fact question that is used passes the 8/3/4 rule
- [x] Write 16 lists, each read against its source

### Task 2: Rules, reading and saves

**Files:** `src/game/read.ts`, `rules.ts`, `save.ts`, `share.ts`, `calendar.ts`; test `test/game.test.ts`, `test/read.test.ts`.

**Produces:**
- `metres(long: boolean, name: string): number`, `letters(name: string): string[]`
- `read(question, typed): { kind: "lay", name, typo } | { kind: "say", text, sinks, missing } | { kind: "empty" }`
- `Round = { name: string | null, metres: number, long: boolean }`, `Play = { day, rounds: Round[] }`
- `Save = { v: 1, play: Play | null, days: Record<string, { metres: number[], done: boolean }>, sound: boolean }`
- `totalBefore(days, day)`, `best(days, except)`, `streak(days, today)`, `bestStreak(days)`, `landOf(total): { land, lap, into }`

- [x] Test scoring at its edges: 1, 3, 12, 13 and 28 letters, spaces and punctuation
- [x] Test plurals, wrong letter, wrong fact, abbreviation in both kinds, typo of a short other name, junk input
- [x] Test that an old half-played day keeps its metres and breaks no streak it shouldn't
- [x] Test the share text against the design's example

### Task 3: Days

**Files:** `src/data/days.ts`, `src/pages/days/[day].json.ts`; test `test/data.test.ts`.

- [x] Test the day rules in Global Constraints over all days, and that no fact or letter question repeats
- [x] Write 14 days

### Task 4: The world

**Files:** `src/world/print.ts`, `bruh.ts`, `lands.ts`, `crossing.ts`, `sea.ts`, `map.ts`, `sound.ts`, `picture.ts`; test `test/world.test.ts`.

**Produces:**
- `begin(long, land)`, `type(c, text)`, `lay(c, name)`, `drown(c, text)`, `turn(c, long)`, `finish(c)`, `step(c, dt, width)` on a plain `Crossing`
- `new Printer(canvas).print(width, height, scene)`, coarser dots when slow
- `resume(rounds, land)`: the crossing as it stood, for a reload

- [x] Test that the Bruh always ends at the day's metres, however fast the words come
- [x] Test that `resume` gives the same place as playing it
- [x] Measure a frame at 360 and 1100 wide

### Task 5: The game

**Files:** `src/components/Game.tsx`, `Stage.tsx`, `Start.tsx`, `End.tsx`, `MapSheet.tsx`; `src/layouts/Page.astro`, `src/pages/index.astro`, `src/styles/global.css`; brand files; `apps/report/src/lib/report-projects.ts` and its test.

- [x] Start, question, between, end and map screens, fitted to the space over the keyboard
- [x] `check` passes for the app and for report

### Task 6: Play it

- [x] Play a full day in a browser at 390 and 1280 wide, by typing
- [x] Check 320 by 300, reduced motion, midnight, a damaged save, a failed load and keyboard only
- [x] README and the design's status, then one fresh review of the whole app
