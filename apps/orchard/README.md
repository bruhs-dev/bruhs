# Orchard

A daily fruit-patch logic game for `bruhs.io/orchard`. Place one Bruh in every row, column, and fruit patch, with no two Bruhs touching—not even diagonally. Weekdays are 7×7 (the 7 Bruhs fruit colors); weekends are 8×8 (adding Longan). It needs no account and no backend to play.

The design and its reasons are in [`apps/orchard/docs/design.md`](docs/design.md).

## Run it

```bash
pnpm dev:orchard              # orchard-bruhs.localhost/orchard
PORTLESS=0 pnpm dev:orchard   # a plain port
pnpm check:orchard            # types, theme lint, unit tests, production build
```

In development, `?day=3` opens any day.

## Deployment

The [bruhs.io hub](../io/README.md#deploying) publishes Orchard at `/orchard`. An Orchard-only push to `main` should start a Git deployment for the `bruhs-longidude` Vercel project, which serves the whole hub. To check the workspace link locally, run `pnpm --filter ...orchard list --depth -1` from the repository root and look for `io`.

## Where things are

| Folder | What it holds |
|---|---|
| `src/game` | Rules with no screen: biomes, calendar, deterministic generator & exact solver, pre-verified daily seeds, conflicts, hints, saves, share text |
| `src/world` | Pixel-art canvas terrain, Bruh mascot (`bruhGeometry`), fruit sprites, particles, and procedural Web Audio |
| `src/components` | The playable React island, past-days archive, and share panel |
| `scripts/seeds.ts` | Generates and verifies the pre-computed daily seed table in `src/game/seeds.ts` |

## Saves

Saves live in `localStorage` under `bruhs:orchard`. The address (`bruhs.io/orchard`), the save key, and `FIRST_DAY` (`2026-12-28`) must not change after launch so players keep their streaks.
