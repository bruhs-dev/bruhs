# @bruhs/theme

A framework-agnostic design system. OKLCH fruit-named colors, Monaspace all-mono typography, warm-dark neutrals, elevation by tone and ring (no drop shadows, no gradients).

Works anywhere Tailwind CSS v4 runs (React, Vue, Svelte, Astro, Solid, Leptos, Go templates, Rails, raw HTML), and zero-build via a precompiled CSS bundle.

## Install

### Tailwind v4 project

```bash
pnpm add @bruhs/theme
```

```css
/* your-app.css */
@import "tailwindcss";
@import "@bruhs/theme/styles/index.css";
```

The theme loads its fonts from `/fonts/`. Run `bruhs-theme-fonts` before your dev server and your build, with another folder after it if yours is not `public/fonts/`. Or copy `node_modules/@bruhs/theme/dist/fonts/` into `public/fonts/` yourself, with its `extended` folder.

A site with a look of its own imports `@bruhs/theme/styles/base.css` in place of `index.css`: the same theme without its component classes.

### Zero-build (any language, any framework)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@bruhs/theme/dist/bruhs.css">
<script type="module" src="https://cdn.jsdelivr.net/npm/@bruhs/theme/dist/bruhs.js"></script>
```

Drop into any HTML document. The theme's classes are compiled in, with the palette, the roles and a set of layout utilities. Anything else needs Tailwind. The fonts load from the same place. The second line is the optional script, and can be left out.

### What you get

- **Tokens:** fruit-named OKLCH colors, the fruit radius scale, motion durations and easings, stacking layers.
- **Roles:** what a color is for (`bg-canvas`, `text-fg-secondary`, `border-hairline`), with a value for each appearance.
- **Appearances:** dark by default, light with `data-theme="light"` or `"system"`, increased contrast when the system asks for it, and forced colors.
- **Type roles:** `text-h1`, `text-body`, `text-label` and the rest, each bound to one Monaspace variant.
- **Document defaults:** canvas and text colors, Monaspace as the default family, and the focus ring, set in the base layer.
- **Component classes:** `btn`, `input`, `field`, `select`, `checkbox`, `radio`, `toggle`, `choice`, `range`, `surface-*`, `dialog`, `sheet`, `popover`, `menu-item`, `list-row`, `sidebar`, `sidebar-heading`, `sidebar-item`, `tooltip`, `segmented`, `badge`, `link`, `tabs`, `tab`, `breadcrumb`, `disclosure`, `table`, `row-link`, `alert`, `toast`, `progress`, `meter`, `skeleton`, `show-late`, `palette`, `key-hints`, `copy-button`, `kbd`, `code-block`, `spinner`, `empty-state`. Each reads its state from native attributes and ARIA, and sizes itself for a finger on a touch screen.
- **Tones:** a fruit as four colors that follow the appearance: a soft fill, its text, an ink and a ring. One class sets them, such as `tone-pandan`, or `tone-critical` for what a color means. `badge tone-pandan` is a status label. What is inside a toned element takes its tone, and `tone-none` takes it away.
- **Animations:** `animate-fade-in`, `animate-rise-in`, `animate-drop-in` and `animate-pop-in`, each with an `-out`. None of them runs for someone who asked for reduced motion.
- **Script:** `@bruhs/theme/script`, one optional file with no dependencies, under 7 KB compressed. It does what markup alone can't: the arrow keys in tabs, menus and a command palette, a palette's filtering, a palette row's menu of actions, a popover menu placed where the browser can't, copying, and three functions, `toast()`, `copy()` and `leave()`. A page on the compiled stylesheet loads it as `dist/bruhs.js`. Nothing in the stylesheet needs it.
- **Icons:** `icon-copy`, `icon-copy/20`, `icon-lock-fill`. An icon is one class, in the text's color. The 47 core icons are Bruhs' own drawings, and so are the Bruh's seven faces and the nine fruits, which no other set has. Every other Phosphor icon works too. The drawings of the core icons for a canvas, and the SF Symbol for each on the Mac. With no build, `bruhs.css` holds the 47 core icons, the seven faces and the nine fruits at the three sizes.

### Tokens in other forms

`bruhs-theme-tokens <target> [file]` writes the tokens for whatever can't read the stylesheet: `swift` for native Mac apps, `react-native` for a React Native app (the palette, the roles in each appearance, radii, motion and fonts), `palette-ts` for the palette alone, `json` for other tools. Add `--check` in CI to fail when a written file has drifted. The JSON is also exported as `@bruhs/theme/tokens.json`; its shape may change until 1.0.

The command runs the same from a checkout and from an installed package.

### Lint

`bruhs-theme-lint [paths]` fails on values outside the vocabulary: default Tailwind palettes, radii and type sizes, drop shadows, raw durations and z-indexes, and color literals. It also fails on an icon class that names no icon, and on Lucide or Heroicons however they are brought in. Its `recipe` rule finds a badge or a form control drawn from the guide's old recipes and names the class that replaced it, its `animation` rule reports one that does not stand still for reduced motion, its `edge` rule reports a colored bar down one side of a card or a row, and its `list` rule reports a list that Safari stops calling a list. Five more keep an interface plain: `glow` for colored gradients and glows, `emoji` for an emoji where an icon goes, `eyebrow` for a small label above a heading and for spaced capitals, `button` for a button that says only Submit or OK, and `character` for dashes, bullets and other marks in the words of a page. It reads one class list or one block of CSS at a time, so a bar put together from two of them gets past it. Put it in your `check` script. `--light` also fails a raw neutral, for an app that shows a light appearance. `--ignore <path,…>` leaves files out, and `--skip <rule,…>` turns rules off. A `bruhs-theme-ignore` comment exempts one line.

### Mac apps

`packages/swift` in this repository is `BruhsTheme`, a Swift package with the tokens, the type roles and the pieces every Mac app shares: a badge, button tones, a well, a side panel, scroll bars and a skeleton. Pith is its first user. `bruhs-theme-lint-native <folder>` holds an app's SwiftUI and AppKit views to the theme, and `@bruhs/theme/lint-native` exports its rules for an app that adds its own.

### Mascot geometry

`@bruhs/theme/logo` exports `bruhGeometry`: the viewBox, base circle, eye and mouth sizes, and the face position for each variant (`left`, `original`, `right`). It's plain TypeScript data, so draw the mascot with whatever renders SVG.

```ts
import { bruhGeometry } from "@bruhs/theme/logo";
```

### Brand files

`bruhs-theme-brand <public> --name <name>` writes an app's favicons, app icons and manifest from that geometry and the tokens. `--logos` adds each expression as an SVG, and `--card "A line."` a card for shared links. Add `--check` in CI to fail when a file has drifted. Writing needs `@resvg/resvg-js`, and a card `satori` too. `@bruhs/theme/brand` exports the drawings the command writes, as SVG strings. [`guide/brand-assets.md`](./guide/brand-assets.md) gives the lines to put in a page's head.

## Documentation

The guide is [`AGENTS.md`](./AGENTS.md). It opens with a Quick start, which is enough to build a page, and the rest is for looking things up. Six subjects have files of their own in [`guide/`](./guide/): the script, type details, native apps, dither, pixel art and brand assets. All of it ships with the package.

The live docs site is at [design.bruhs.dev](https://design.bruhs.dev). The guide as plain text is at [design.bruhs.dev/llms.txt](https://design.bruhs.dev/llms.txt).

## Publish

Publish with `pnpm publish`. npm ignores `publishConfig.exports`, which point at the built files, so `prepublishOnly` stops it.

## License

MIT © Bryant Le

The fonts in `dist/fonts/` are Monaspace, by GitHub Next, under the SIL Open Font License 1.1. They are the release's own files, unchanged. `dist/fonts/OFL.txt` holds the license, and `bruhs-theme-fonts` copies it beside the fonts.

The icon drawings in `src/lib/icons/phosphor.json` are Phosphor Icons 2.1.1, under the MIT License. `src/lib/icons/LICENSE-phosphor.txt` holds it.
