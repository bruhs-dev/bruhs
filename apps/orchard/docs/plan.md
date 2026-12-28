# Orchard: plan

2026-12-28. Build plan for `apps/orchard` following [design.md](design.md).

## Steps

1. **Workspace scaffold (`apps/orchard`)**
   - `package.json`, `tsconfig.json`, `astro.config.mjs` (`site: "https://bruhs.io"`, `base: "/orchard"`, `outDir: "./dist/orchard"`), `vercel.json`, `README.md`.
   - Root `package.json` scripts: `dev:orchard` and `check:orchard`.
   - Copy `pixelify-sans-bold.woff2` + `OFL-PixelifySans.txt` from `apps/longidude/src/fonts/` and generate SVG/PNG favicon + manifest in `public/`.
   - Stylesheet (`src/styles/global.css`) importing `@bruhs/theme/styles/base.css` and passing `bruhs-theme-lint src`.

2. **Pure game engine (`src/game/`) + unit tests (`test/`)**
   - `biomes.ts`: the 8 Bruhs fruit patches (names, token ramps, emojis, biome details).
   - `calendar.ts`: `FIRST_DAY = "2026-12-28"`, `dayNumber`, `dateOf`, `months`, `isWeekend`, `clock`, `untilTomorrow`.
   - `generator.ts`: deterministic PRNG, non-touching placement, connected region growth, exact backtracking uniqueness verifier (`countSolutions`), human logical solver (`humanSolveScore`), and verified seed lookup.
   - `seeds.ts`: pre-verified seed table (365 days generated via `scripts/seeds.ts`) for instant 0ms daily board construction, with deterministic fallback past day 365.
   - `rules.ts`: conflict analyzer (`analyzeBoard`), auto-peg computation, logical hint finder (`findHint`), and spoiler-free `shareText`.
   - `save.ts`: `bruhs:orchard` localStorage persistence, streak calculation, and preferences.
   - `test/*.test.ts`: unit tests verifying uniqueness, connectedness, human solvability, conflict detection, hint accuracy, calendar/weekend sizing, streak math, and share output.

3. **Pixel-art world & sound (`src/world/`)**
   - `ink.ts`: palette color lookup, midpoint blends, deterministic hash, Bayer dither.
   - `bruh.ts`: pixel Bruh drawn strictly from `@bruhs/theme/logo` (`bruhGeometry`) + `CUTS.small`.
   - `fruit.ts`: 8 pixel fruit sprites (Pandan, Durian, Dragonfruit, Blueberry, Persimmon, Lychee, Mangosteen, Longan).
   - `board.ts`: pre-rendered carved timber frame + continuous Bayer-dithered biome turf + ink borders/bevels, dynamic pegs, reactive Bruhs, win fruit bloom, particles, and reduced-motion handling.
   - `notes.ts`: procedural Web Audio sound effects (peg tick, climbing Bruh plucks, conflict bonk, win arpeggio).

4. **Screens & Astro pages (`src/components/`, `src/layouts/`, `src/pages/`)**
   - `Page.astro`, `index.astro`, `404.astro`.
   - `Orchard.tsx`: full playable React island with pointer drag-to-mark, right-click direct plant, keyboard navigation, fruit legend with patch highlighting, Undo/Hint/Clear, Cycle/Plant switch, Auto-peg toggle, Win bloom + Share panel (with Copy), Past Days drawer, and midnight rollover.

5. **Verification**
   - `pnpm install` to register `apps/orchard` in the pnpm workspace.
   - Generate and verify 365 days of seeds (`node scripts/seeds.ts`).
   - Run `pnpm check:orchard` (`astro check`, `bruhs-theme-lint src`, `node --test`, `astro build`).
   - Verify the rendered app cleanly with zero lint/type/test errors.
