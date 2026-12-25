# Design system audit

**Date:** 2026-12-25 · **Audited at:** `ea4a444`, package 0.12.0 · **Status:** everything in the design system itself is fixed in 0.13.0, but for what is listed next

Covers the theme (CSS, script, linter, guide), the docs site, and how the apps use it. Three fresh reviewers read the code, the guide and the apps. The built site was measured in headless Chrome.

**Checked** means the finding was reproduced twice: by a reviewer and again on the built site or the repository. The rest were reproduced or read in the source by one reviewer.

| Severity | Count | Meaning |
|---|---|---|
| Critical | 1 | The system can't be used as documented |
| High | 11 | A person or an app gets something broken by following the guide |
| Medium | 23 | A real fault with a way round it, or a check that misses faults |
| Low | 21 | Small faults, upkeep and drift |

Paths are from the repository root. `AGENTS.md`, `components.css`, `lint.mjs` and `index.mjs` (the script) are the ones in `packages/ui`.

## What became of each

Fixed on 2026-12-25, in the package's 0.13.0 and on the site: H1 to H10, M1 to M11, M13, M14, M18 to M20, L1 to L5, L7, L10, L13, L15, L16, L18 to L21. The findings below are as they were written, so their line numbers and section numbers are the old ones.

| Not closed | Why |
|---|---|
| C1 | npm still has 0.3.0. Publishing needs Bryant's sign-in. Until then Get started and the plain-text guide say so. |
| L14 | Partly. One disabled opacity is left. The repeated font settings and the forced-colors focus rules stay: joining them saved little and risked a class losing its ring. |
| L17 | Left. The fonts are WOFF2 already, and each page loads only the families it shows. |
| M12 | Not a fault in the code: GitHub had no Mac runner. |
| H11, M15 to M17, M21 to M23, L6, L8, L9, L11, L12 | Each is in one app, and waits for that app. |

## Critical

**C1. What the site tells people to install isn't there.** *Checked.* npm has 0.3.0; the site, the guide and the README describe 0.12.0. The CDN's `bruhs.js` is a 404, and 0.3.0 has no `btn`, `badge`, icons, roles or `bruhs-theme-*` commands. Nothing on the site says so. Fix: publish. Until then, say so at the top of Get started.

## High

### Behavior

**H1. Tabs that share one panel hide it.** *Checked.* `index.mjs:290-302`. Choosing the second of three tabs leaves the panel hidden. In React, an arrow key hides it for good. Fix: hide the other panels first, skip the chosen tab's, then show it.

**H2. A copy button can copy nothing and say "Copied".** *Checked.* `index.mjs`, `onClick`. `data-copy-from` on an `input`, or naming an id that doesn't exist, writes an empty string over the person's clipboard. It also trims the first line's indent in a `pre` and joins lines split by `br`. Fix: read `.value` for fields and treat empty text as a failure.

**H3. In a dialog with a field, Enter means Cancel.** *Checked.* `AGENTS.md:690-698`. Cancel is the first submit button, so the browser presses it. Fix: make Cancel a plain button that closes the dialog, and add an example with a field.

**H4. A long menu runs off the window.** *Checked.* `components.css:573`. Sixty rows measured 1,988px in a 613px window, with no way to reach the end. Fix: a max height on `.popover`.

### Enforcement

**H5. The linter passes values the guide forbids.** *Checked, but for the list of utilities.* `lint.mjs`.
- Any line with `href=`, `id=` or `to=` skips the color rule, so `<a href="/x" class="bg-[#123456]">` passes.
- `/*` inside a string, such as `accept="image/*"`, hides everything up to the next `*/` from four rules.
- `border-t-red-500`, `shadow-red-500`, `rounded-[6px]`, `z-[999]`, `duration-[250ms]` and `text-[length:13px]` pass.
- `<style>` blocks in `.astro` and `.svelte` files are not read as CSS.

### Install

**H6. Seven exports fail in plain Node.** *Checked for logo, brand, oklch and icons.* `package.json`, `exports`. `./logo`, `./brand`, `./brand/card`, `./dither`, `./oklch`, `./semantic` and `./icons` point at `.ts` files, which Node won't load from `node_modules`. A default `tsc` also rejects `./brand` and `./dither`. Bundlers work. Fix: export the compiled files that already ship, with types.

**H7. The compiled stylesheet can't lay out a page.** *Checked.* `packages/ui/src/styles/bundle.css:29-96`. The README says all utilities are compiled in. `justify-between`, `mx-auto`, `p-8`, `border-t` and every breakpoint are missing, while the banned `rounded-full` and `animate-bounce` are in, because the build scans the guide's own words. It weighs 5.1 MB, 371 KB compressed. Fix: list a real layout set, stop scanning the guide, and cut the opacity variants.

### Guide

**H8. Two color instructions are wrong.** *Checked.* `AGENTS.md:76` and `:90` give blueberry to links and selection; the theme uses persimmon. `AGENTS.md:149` says roles are variables named `--role-*`, but `fg` is `--role-text`, so `var(--role-fg)` gives no color and no error.

**H9. The starting document breaks on phones.** *Checked.* `AGENTS.md:1585-1595`. It has no doctype, title or viewport tag. Copied as it is, a phone lays the page out at desktop width.

**H10. The guide is too long, and the quick path is last.** 116 KB, about 29,000 tokens. An agent whose reader stops near 25,000 loses the script section and both checklists. Fix: open with one page (install, page skeleton, ten rules, class index), and move Native apps, Dither and Brand assets to their own files.

### Apps

**H11. The bug report app is outside the system.** *Checked for the missing lint.* `apps/report/src/pages/[slug].astro:134-168`, `apps/report/src/styles/report.css`. It rebuilds the field, input, button, card and focus ring by hand, and its `check` runs neither the linter nor `astro check`.

## Medium

### Behavior and components

- **M1.** The page scrolls behind an open dialog. *Checked: 500px.* `components.css:491`, `:542`.
- **M2.** Only the primary button shows a press; the guide says all do. *Checked.* `components.css:108`, `AGENTS.md:1674`.
- **M3.** A press is lost when an app re-renders the pressed child, such as an icon that swaps. `index.mjs`, `from`. Search `event.composedPath()`.
- **M4.** A filtered palette opened empty stays blank when its rows arrive. `index.mjs`, `sift`.
- **M5.** A long tooltip inside a button spills out: it inherits `nowrap`. *Checked for the inherited style.* `components.css:880`. The recipe's icon button also has no `aria-label`, and Escape doesn't dismiss it.
- **M6.** Right-to-left is half done. The script's arrow keys handle it; the select's caret, the toggle and long text's bullets don't. `components.css:226`, `:371`, `:601`, `:669`, `:724`, `:1635`, `:1702`, `:1759`.
- **M7.** The file input and range slider have no styles. The guide has no complete form: errors on Save, focus on the first one, required marks.

### Guide

- **M8.** No page frame: header, sidebar, main region, phone menu and skip link are never shown together.
- **M9.** The busy button has two rules and no markup. `AGENTS.md:1698`, `:1256`.
- **M10.** The type rules tell people to write `text-base/6` and `text-sm`, which the linter rejects. `AGENTS.md:578`, `:1635`, `lint.mjs:225`.
- **M11.** The browser floor (Safari 16.4, Chrome 111, Firefox 128) is never stated, and native popovers need Safari 17 or Chrome 114.

### Checks

- **M12.** Pith's Mac checks last passed on 2026-12-23. *Checked.* The three runs since failed because GitHub had no Mac runner.
- **M13.** The linter raises false alarms on ordinary words: a `rounded` prop, "The corners are rounded", `querySelector("#add")`. *Checked for the sentence.*
- **M14.** Nothing tests the package as installed. That is how H6 got through.
- **M15.** Storage's `check` never type-checks its web app, and the full config already fails once, at `tests/mac-targets.test.ts:140`. *Checked.*

### Apps

- **M16.** bruhs.dev, Longidude, Outside's site and the report app have no 404 page, only the host's plain text. *Checked live.*
- **M17.** Storage announces scan progress to a screen reader about eight times a second. `apps/storage/src/components/scan-controls.tsx:17`.
- **M18.** Lists lose their role in Safari and in Pith: no `role="list"` in Storage, the disk map, www or Outside's site. The linter could hold this.
- **M19.** The root `CLAUDE.md` is out of date: Astro 5 (it is 7), TypeScript 5.8.3, `packages/ui/src/index.ts` (gone), shared components in `packages/ui` (it ships classes). `apps/report` and `packages/swift` are missing.
- **M20.** bruhs.dev and design.bruhs.dev are both titled "Bruhs", and title formats differ between sites. *Checked for the design site.*
- **M21.** The report app has the large Bruh as its favicon, no touch icon, and a `theme-color` that isn't the canvas.
- **M22.** Outside's site has only an SVG favicon, so a phone's home screen gets no icon.
- **M23.** Storage's 404 breaks the guide's recipe: title case, a giant 404, nothing saying what to do.

## Low

- **L1.** A toast can land under the top dialog when two are open. `index.mjs`, `modal`.
- **L2.** A mistyped flag on `bruhs-theme-brand` writes files and exits 0, so `--chekc` in CI always passes.
- **L3.** The commands give stack traces for a missing folder, and `bruhs-theme-lint --help` says `"--help" does not exist`.
- **L4.** Script gaps: `data-hotkey` ignores `data-bruhs="off"`, an `aria-disabled` copy button still copies, and `duration: Infinity` removes a toast at once.
- **L5.** The package is 10.3 MB because the fonts ship twice.
- **L6.** Storage puts icons in tinted boxes, against sections 11 and 14.
- **L7.** The design site writes some links, badges and checkboxes by hand.
- **L8.** Pith's disk map follows light mode but is linted without `--light`.
- **L9.** Longidude ships every component class and uses none.
- **L10.** The root README, `docs/overview.md`, the package README and Storage's README have drifted.
- **L11.** Outside's map has 9 and 10px names and 28px pins.
- **L12.** `theme-color` is set on only some sites.
- **L13.** Slips in the guide's recipes: a textarea with no label, buttons with no `type`, two limits for motion (300 and 400ms), two disabled opacities.
- **L14.** CSS upkeep: repeated font settings and row styles, focus rings for things that never take focus.
- **L15.** The design site has no sitemap or `robots.txt`. *Checked live.*
- **L16.** The Logo page loads 212 KB of React for one demo, and its three expression buttons are 24px on touch. *Checked.*
- **L17.** Most pages of the design site load 519 KB of fonts, Overview 749 KB and Typography 1,247 KB. *Checked.*
- **L18.** With text alone enlarged, 7 pages scroll sideways at 390 or 1280px (at 200%) or at 320px (at 150%). Real browser zoom at 200% is clean on the four widest. *Checked.*
- **L19.** Four buttons on the Appearance page have names that don't match their words. *Checked.*
- **L20.** The Overview page is the plainest on the site: a grid of cards under a heading, with no Bruh or fruit beyond the logo and swatches. On Colors, the text on the Persimmon band nearly touches the shade labels at 1280px. *Seen.*
- **L21.** Smaller gaps in the guide: avatar, pagination, chart series, dates and numbers, a light and dark switch that is remembered.

## Does it look machine-made?

No. The dithered faces, fruit scales, Monaspace and warm neutrals belong to it alone, and there are no gradients, glass or drop shadows. Overview (L20) is the exception: it uses the card grid and arrows any template would. The small capital labels on Surfaces are the other tell.

## What holds up

- 518 of 518 theme tests pass, as do 1,704 contrast checks.
- 31 pages and the 404 were scanned in dark, light, increased contrast and forced colors. The only real violation is L19.
- No page scrolls sideways at seven widths from 320 to 1920. There were no console errors, and no broken links outside the demos.
- Nearly every control has a full touch target.
- Every class in the CSS is in the guide, and every class in the guide's examples compiles.
- The script loads safely on a server, loads twice without harm and leaves nothing behind.
- Every app that runs the linter passes, and each exception gives its reason.

## Order to fix in

1. **Bugs people hit:** H1 to H4, M1 to M5. One release.
2. **The linter:** H5, M13, and a rule for M18. Then lint every app again, since it will find more.
3. **The package:** H6, H7, M14, L5. Then publish, which closes C1.
4. **The guide:** H8 to H10, M8 to M11, L13. Do this before testing whether agents follow it.
5. **The apps:** H11, M15 to M23.
6. **The rest,** as each file is next open.

## Not checked

Safari, Firefox, real phones and screen readers. Pith's Mac app was not built. Outside's own screens got only a look at their colors.

False alarm, so nobody chases it: axe reports the primary button failing contrast in forced colors on five pages. The browser paints it white on gray, 5.3:1, which passes.
