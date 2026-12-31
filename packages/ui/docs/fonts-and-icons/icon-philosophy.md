# Bruhs Icon Philosophy & Benchmark Specification

Bruhs draws its own icons so every glyph shares the same crisp, flat-cut, monospaced discipline as Monaspace typography and warm-dark surfaces. Every icon — whether a core UI control, a matched fill cut, a Bruh face, or a palette fruit — must pass **both** mathematical proofs and blind open-ended human/agent recognition before shipping.

---

## 1. Core Philosophy

1. **Literal over clever.** Depict the unmistakable physical or UI archetype first. Never trade instant recognition for minimalism or decorative stylization.
2. **One concept, one silhouette.** Every icon owns a distinct silhouette at `16px`. If two unrelated icons read similarly at toolbar size, one of them is wrong.
3. **Constant `1.5px` stroke across optical sizes.** Icons are drawn natively on `16`, `20`, and `24px` grids with a constant `1.5px` stroke weight. The picture grows with size; the stroke stays crisp and balanced next to Monaspace text.
4. **Monochrome first.** Every icon takes `currentColor` and must be unmistakable in pure monochrome without relying on fruit color, labels, or surrounding context.
5. **Curated completeness over sprawl.** Bruhs draws the icons its apps use. Every core UI glyph has a verified SF Symbol counterpart for macOS and iOS.

---

## 2. Mathematical Grammar

All drawings are authored in `packages/ui/scripts/icons/*.ts` via `Pen` (`pen.ts`) and exported as nonzero-fill SVG path data (`src/lib/icons/bruhs.json`).

### Grid & Stroke Rules
- **Optical grids:** `16×16`, `20×20`, and `24×24`. Never scale a single 24px vector down to 16px.
- **Safe margin:** Strict `1px` clear margin on all four edges (`[1, size - 1]`). Zero ink may touch row `0`, row `size - 1`, col `0`, or col `size - 1`.
- **Pixel-grid snapping:** Every visible horizontal or vertical straight edge `>= 1px` must sit on a whole or half pixel (`(coord * 2) % 1 === 0`).
- **Stroke & terminals:** `1.5px` constant stroke; flat square ends on axis-aligned strokes, grid-snapped corner cuts on `45°` slants, sharp miter joins.
- **Corners & circles:** `2px` outer radius (`0.5px` inner radius) on standard rounded boxes (`p.frame(..., 2)`). True circular arcs (`A`) for circles and rings — only `M`, `L`, `A`, `Z` path commands (no Bézier curves).
- **Slants & overlaps:** Prefer canonical `45°` diagonals. Where one part passes behind another, stop it `1px` clear using `after()` / `before()` so no gap smears into grey subpixels.
- **Clear gaps:** Every gap between two separate inked parts must contain at least one whole clear pixel (`smears(d, size) === []`).
- **Precision:** Emitted coordinates round to `0.01px` (`pen.ts`), keeping subpixel accuracy while keeping `dist/bruhs.css` compact.

### Symmetry, Topology & Optical Balance
- **Directional families:** `caret-{up,down,left,right}` must have exact 90° rotational and mirror symmetry; `arrow-{up,down,left,right}` must have exact reflection and transpose symmetry.
- **Scale-invariant topology:** Every icon must keep the exact same `[pieces, hollows]` count across `16`, `20`, and `24px` (`SHAPES` table in `tests/own-icons.test.ts`).
- **Optical ink density (`16px`):**
  - Core UI outlines: `6%–40%` (typical median ~`22%`)
  - Matched fill cuts: `20%–55%`, strictly heavier than their outline at `16px` and `> 1.20×` at `24px`
  - Bruh faces: `48%–60%` (solid disc with face cutouts)
  - Palette fruits: `16%–38%` (matching core UI outline weight)
- **Visual bounding-box centering:** Inked bounding-box center must stay within `max(1.0px, size * 0.06)` of `(size / 2, size / 2)` at every size.
- **Global `16px` discriminability:** Any two unrelated non-fill icons must maintain `apart(a, b) >= 0.20` at `16px` (deliberate state siblings like `lock` / `lock-open` or `info` / `warning-circle` must maintain `>= 0.05`; disk-map file-kind icons maintain `>= 0.40` at `14px`).

---

## 3. Fill Cuts, Brand Icons & Native Parity

- **Matched `-fill` cuts (`scripts/icons/fills.ts`):** Only stateful, toggleable, or emphasis icons earn a fill cut (e.g., `star`, `bell`, `lock`, `bookmark`, `heart`, `eye`, `warning`). A fill cut must share the exact outer bounding box (`±1px`) and proportions of its outline so toggling `icon-<name>` ↔ `icon-<name>-fill` never shifts a pixel.
- **Bruh faces (`scripts/icons/faces.ts`):** Solid `14px` disc (`c(7)` radius) with expression cutouts shifted slightly right of center to match the Bruhs mascot mark. Every pair of faces must differ by more than one eye's worth of ink at `16px`.
- **Palette fruits (`scripts/icons/fruits.ts`):** Recognizable botanical silhouettes drawn as hollow outlines (except `pandan`'s tied leaves), matching Core UI ink weight so they sit cleanly beside text and swatches. Allow organic contours and tapered stems. Keep the same pieces and hollows across 16, 20 and 24px. For palette headings at 32–48px, use the dedicated 40px drawing with a 2.25px base outline. Extra seeds, thorns and highlights have their own topology checks at that size.
- **SF Symbols (`src/lib/icons/core.json`):** Every core UI icon must map to a valid SF Symbol name verified live against AppKit (`packages/ui/tests/emit-swift.test.ts`).

---

## 4. The Two-Gate Shipping Bar

No new or edited Bruhs icon ships until it clears both gates:

### Gate 1 — Mathematical Proofs (`pnpm --filter @bruhs/theme check`)
Automated unit tests in `packages/ui/tests/own-icons.test.ts` verify:
- Valid `M/L/A/Z` geometry and zero degenerate segments
- `0.5px` pixel-grid snapping on all visible H/V edges
- `1px` safe margin on all sides
- Winding integrity (no backwards cuts or cancellations)
- Zero smeared gaps (`smears()`)
- Invariant `[pieces, hollows]` across `16 / 20 / 24px`
- Directional family symmetry
- Optical ink-density bands, bounding-box centering, fill-cut alignment, and global `16px` pairwise separation
- Bundle gzip budget (`dist/bruhs.css <= 200 KB` compressed across all 160 Bruhs icons / 480 classes) and Swift SF Symbol validity

Inspect live metrics for any icon at any time:
```sh
pnpm --filter @bruhs/theme benchmark:icons metrics --icons hard-drive,keyboard,lock-open
```

### Gate 2 — Blind Open-Ended Recognition (`pnpm --filter @bruhs/theme benchmark:icons`)
Generate shuffled, unlabeled monochrome contact sheets and pass **only** the PNG(s) (never the codebase or `manifest.json`) to fresh blind reviewers with zero candidate list:

```sh
# Standard sheet (72 / 24 / 16px)
pnpm --filter @bruhs/theme benchmark:icons generate --set core --seed 101 --out /tmp/icon-bench

# Toolbar-scale stress test (16 / 20px only — no 72px safety net)
pnpm --filter @bruhs/theme benchmark:icons generate --set core --mode tiny --seed 202 --out /tmp/icon-bench-tiny

# Score responses against the strict gate
pnpm --filter @bruhs/theme benchmark:icons grade /tmp/responses.json --manifest /tmp/icon-bench/manifest.json --strict --min-hit 0.95
```

**Acceptance target:**
- Every core UI icon, fill cut, and Bruh face achieves **#1 open-ended hit** with **confidence `>= 4/5`**.
- Any icon that misses `#1` or scores `<= 3/5` (or fails the `tiny` `16px` stress test) must be refined and re-tested blind before merging.

---

## 5. Phosphor Retired — 100% Bespoke Library

The first five expansion batches are shipped, mathematically proven, and cross-model blind-tested (`131` core icons + `43` matched fill cuts + `16` brand faces & fruits = `147` Bruhs icons / `190` drawings total). Phosphor (`@phosphor-icons/core`, `phosphor.json`, and all Phosphor fallbacks) has been completely removed from `@bruhs/theme` and `apps/design`, saving `1.7 MB` of package weight and making the icon catalog 100% native Bruhs.

1. **Batch 1 — Editing & CRUD (shipped, `scripts/icons/editing.ts`):** `plus`, `minus`, `pencil`, `check-circle`, `x-circle`, `plus-circle`, `minus-circle`, `floppy-disk`, `scissors`, `clipboard`, `upload-simple`, `paper-plane`, `arrow-u-up-right`, `sliders-horizontal`, `dots-six-vertical` (+ 5 fills)
2. **Batch 2 — Navigation & Layout (shipped, `scripts/icons/navigation.ts`):** `house`, `sidebar-simple`, `squares-four`, `rows`, `arrows-out`, `arrows-in`, `arrows-left-right`, `sort-ascending`, `sort-descending`, `dots-three-vertical`, `sign-in`, `sign-out` (+ 3 fills)
3. **Batch 3 — Files & Data (shipped, `scripts/icons/files.ts`):** `folder`, `folder-open`, `folder-plus`, `file`, `file-plus`, `file-code`, `paperclip`, `cloud`, `cloud-arrow-up`, `database`, `chart-bar`, `chart-line`, `trend-up`, `trend-down` (+ 4 fills)
4. **Batch 4 — People & Communication (shipped, `scripts/icons/comms.ts`):** `user`, `users`, `envelope`, `chat-circle`, `at`, `globe`, `bookmark`, `heart`, `push-pin`, `flag`, `tag` (+ 8 fills)
5. **Batch 5 — Visibility, Security & Media (shipped, `scripts/icons/media.ts`):** `eye`, `eye-slash`, `shield-check`, `power`, `wifi-high`, `wifi-slash`, `microphone`, `microphone-slash`, `stop`, `skip-back`, `skip-forward`, `clock`, `credit-card`, `sparkle`, `wrench` (+ 8 fills)
6. **Development and collaboration** (`scripts/icons/workspace.ts` and `scripts/icons/comms.ts`) adds `device-mobile`, `git-branch`, `git-pull-request`, `file-diff`, `brain`, `command`, `plug`, `folder-tree`, `user-plus` and `book-open`. The selected device, connected plug and open book have matched fills.
