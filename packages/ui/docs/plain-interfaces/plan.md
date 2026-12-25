# Plain interfaces: plan

**Goal:** Write, enforce and show ten rules for plain interfaces, as `@bruhs/theme` 0.11.0.

**Spec:** [design.md](design.md) · **Written:** 2026-12-24

## Constraints

- Colors come from roles. No raw values, no drop shadows, no bullets or dashes in interface text.
- Browser floor: Safari 16.4, Chrome 111, Firefox 128.
- `packages/ui` and every app's `check` stay green.

## Most likely to bite

- A `row-link` covers more than its own row, in any engine.
- A checkbox or a button in a linked row can't be pressed.
- A linked table that scrolls sideways grows by the width of the stretched link.
- `edge` flags a neutral divider, or a side border on a different element of the same line.
- A keyboard user can't see which row has focus.

## Tasks

- [x] **1. `edge` lint rule.** `scripts/lint.mjs`, `tests/lint.test.ts`. Fails on classes, CSS, inline styles and inset shadows. Passes neutral dividers, corners and a color on another element.
- [x] **2. Neutral quote bar.** `src/styles/components.css`, `tests/styles.test.ts`.
- [x] **3. `list-row` and `row-link`.** `src/styles/components.css` with touch and forced colors, `tests/styles.test.ts`, `apps/design/tests/browser/classes.test.mjs`.
- [x] **4. The guide.** `AGENTS.md` sections 10.4, 10.11, 10.13, 10.21, 10.24, 10.28, 14, 17 and 22, `README.md`, `tests/guide.test.ts`.
- [x] **5. The site.** A `Pair` component for a "Don't" beside a "Do", used on Surfaces, Badges, Forms, Overlays and Feedback. List row on Navigation, rows that open on Tables, the kitchen sink.
- [x] **6. Pith's web page.** The engine badge shows only for the exception.
- [x] **7. Release.** Version, `CHANGELOG.md`, `docs/overview.md`, every check, pictures in dark, light and forced colors.
