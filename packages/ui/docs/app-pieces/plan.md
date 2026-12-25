# App pieces: plan

**Goal:** Add the pieces an app's frame needs, as `@bruhs/theme` 0.12.0, and run the design site on them.

**Spec:** [design.md](design.md) · **Written:** 2026-12-24

## Constraints

- Colors come from roles. No raw values, no drop shadows, no bullets or dashes in interface text.
- Browser floor: Safari 16.4, Chrome 111, Firefox 128.
- Nothing needs the script but what the guide says needs it.

## Most likely to bite

- One press copies twice, by the theme's script and by an app that copies in its own way.
- A copy the browser refuses says "Copied", or says nothing.
- The Right arrow opens a menu while a person is moving through what they typed.
- A menu's action leaves focus nowhere once the palette has closed.
- A wait that shows late moves the page when it shows.

## Tasks

- [x] **1. The classes.** `src/styles/components.css` with touch and forced colors, `tests/styles.test.ts`.
- [x] **2. The script.** `copy()`, `data-copy-text`, `data-copy-from` and `data-actions` in `src/script/`, `tests/script.test.ts`, the limit in `scripts/verify-bundle.mjs`.
- [x] **3. The guide.** `AGENTS.md` sections 10.8, 10.9, 10.27, 10.29, 10.30, 16, 21 and 22, `README.md`, `tests/guide.test.ts`.
- [x] **4. The site uses them.** Its sidebar, its phone sheet, every copy button, its bar of keys, and a menu of actions in search.
- [x] **5. The site shows them.** Sidebar on Navigation, Copy button on Buttons, Key hints on Code, Waiting on Feedback, actions on Overlays, a Behavior page, the Script page and the kitchen sink. `tests/browser/pieces.test.mjs`.
- [x] **6. Release.** Version, `CHANGELOG.md`, `docs/overview.md`, every check, pictures in dark, light and on a phone.
