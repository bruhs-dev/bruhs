---
name: bruhs-pixel-art
description: Draw, animate or review Bruhs 2D pixel sprites and layered scenes using fruit tokens, letter grids and contact checks. Use for pixel artwork and its design system examples. Use the separate icon or voxel guides for those assets.
---

# Bruhs pixel art

Start with [Pixel art](../../../packages/ui/guide/pixel-art.md) and the target app's existing renderer. Work from the repo root for the commands below.

## Draw

- Identify the smallest displayed size and the hardest detail to read there. For an item, start with the guide's 16 by 16 drawing. Block the silhouette in ink, then place broad clusters before highlights. Redraw for smaller grids.
- Keep the letter grid as the source. Use a dot for transparency and a separate letter for every part that changes independently, even if two parts share a token. Check the palette against `packages/ui/src/lib/tokens.json`. For SVG, follow `pixelPaths` in `apps/design/src/site/pixel-art.ts`.
- For moving light, order each material's shades from dark to light. Move reflections across the shape while grain, seams and the outline stay attached. For a working study see `apps/design/src/site/materials.ts`.

## Inspect and correct

Run `node .agents/skills/bruhs-pixel-art/scripts/review.mjs path/to/grid.txt` on one rectangular drawing. Use `--no-ink` for an open scene. For generated rows call `checkPixels` directly from `@bruhs/theme/pixel-art`.

Read coordinates from zero at the top left. Review single pixels at actual size. Keep a useful glint, seed or eye. Look at exposed fill and small holes against both backgrounds. Change the source letter or cluster and rerun the check. Assert meaningful exceptions by position in the target tests.

For a layered scene, inspect the top visible layer first. On the design site's Pixel art page, pin a pixel in Layering and hide the foreground or step the pose. Fix a shared source once and check every affected pose. If only an overlap is wrong, fix the overlap locally.

## Check motion

- Record planted feet, held props or knots in scene coordinates. Pass one object per pose to `checkContacts`. Omit a released point. Use `{ loop: true }` for a cycle. Derive contact positions from the rendered rows and offsets where possible.
- Compare adjacent frames and the loop seam for uncovered holes or flicker. Check the still pose, pause and reduced motion. Inspect at actual size and integer zoom.
- Run the target workspace checks. When changing the design system, keep the guide and examples together and run both checks in the root AGENTS.md. Report deliberate exceptions and any unverified views.
