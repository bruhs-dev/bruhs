# Longidude

A daily word game for `bruhs.io/longidude`. Sail a raft east on answers with the most letters, or west on ones with the fewest. Two voyages of six questions a day, the same for everyone, with no account and no backend.

The design and its reasons are in [`apps/longidude/docs/design.md`](docs/design.md).

## Run it

```bash
pnpm dev:longidude              # longidude-bruhs.localhost
PORTLESS=0 pnpm dev:longidude   # a plain port
pnpm check:longidude            # types, theme lint, brand files, tests, build
```

In development, `?day=3` opens any day.

## Where things are

| Folder | What it holds |
|---|---|
| `src/data/lists` | One file for each list of things, with facts about each |
| `src/data/days.ts` | Each day's two voyages |
| `src/game` | Rules with no screen: reading an answer, scoring, saves, the lands on the way, share text |
| `src/world` | The scene, the picture to share and the sounds |
| `src/components` | The screens |

`src/world/voyage.ts` runs the scene. `art.ts`, `props.ts`, `lands.ts`, `rigging.ts` and `sky.ts` draw what is in it, `matter.ts` and `ripples.ts` move the loose pixels and the water, and `screen.ts` puts it all together under the lights. `ink.ts` needs the theme's colors before any art loads, so the page passes them in.

The lettering in `src/fonts` is made by `python3 scripts/font.py`.

## Add days

```bash
node scripts/days.ts 7 40      # seven more days, from starting number 40
```

It prints days that keep the rules, to read over and paste into `src/data/days.ts`. Every day opens with one whole list each way. A list can open the same way again after 30 days (`AGAIN` in `src/data/course.ts`), and every other question is asked once, so it is the facts that run out first. If it can't make as many as you asked for, try another number. An id is `long` or `short`, a list, and then nothing, a fact or a spelling twist: `long animals`, `short countries africa`, `long fruits D`. The spelling twists are in `src/data/spelling.ts` and work on any list: `D` starts with it, `end-N`, `has-Q`, `no-E`, `double` for a double letter, and `same` for the same first and last letter. The tests hold every day to the rules.

Add days at the end. Don't reorder days that have been played.

## Add a list

Copy the shape of `src/data/lists/states.ts` and add the list to `src/data/lists/index.ts`. The format is explained in `src/data/list.ts`. Every address in `source` needs an entry in `src/data/credits.ts`, which makes the credits page. Don't use a source that bars commercial use, or one that would have the list given away; [the report on data sources](docs/data-sources/report.md) says which do. Then run:

```bash
node scripts/lists.ts states
```

It prints the list's longest and shortest names, so mistakes stand out, and says which facts and spelling twists have enough answers to be a question. Pass no id to report on every list.

Mark a fact with `?` when people could argue about it. The name is then accepted and never shown or counted against another. When a fact is about the name and not the thing, such as "with berry in its name", give it a `named` pattern, so only the names that match it answer. Put names that must never be read as a slip for something else in `apart`.

## Deploying

Live at https://bruhs.io/longidude since 2026-12-22, which is day 1. Vercel project `bnle/bruhs-longidude` builds every push to `main` that changes this app, `packages/ui` or the lockfile, straight to production.

- The build goes to `dist/longidude`, so the site serves the game under its own path. `vercel.json` sends `bruhs.io` itself to the game until there is a games hub.
- It launched quietly: `vercel.json` sends `X-Robots-Tag: noindex`. Take that out when the game is announced.
- The address, the save key `bruhs:longidude` and `FIRST_DAY` must not change, or players lose their streaks. Days that have been played must not change either. Later ones can.
