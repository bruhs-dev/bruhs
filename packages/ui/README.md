# @bruhs/theme

Bruhs uses Monaspace type, fruit palettes and warm neutrals. Use the theme with Tailwind v4 or serve the compiled CSS and fonts.

## Install

### Tailwind v4 project

From an app in the Bruhs workspace, link the local theme.

```sh
pnpm add '@bruhs/theme@workspace:*'
```

For a separate project, run these commands from the Bruhs repository root.

```sh
pnpm --filter @bruhs/theme build
pnpm --dir packages/ui pack --out bruhs-theme.tgz
```

Copy `packages/ui/bruhs-theme.tgz` into the project and run `pnpm add ./bruhs-theme.tgz`.

```css
/* your-app.css */
@import "tailwindcss";
@import "@bruhs/theme/styles/index.css";
```

The theme loads its fonts from `/fonts/`. Run `bruhs-theme-fonts` before your dev server and your build, with another folder after it if yours is not `public/fonts/`. Or copy `node_modules/@bruhs/theme/dist/fonts/` into `public/fonts/` yourself, with its `extended` folder.

A site with a look of its own imports `@bruhs/theme/styles/base.css` in place of `index.css`: the same theme without its component classes.

### Zero-build (any language, any framework)

```html
<link rel="stylesheet" href="/bruhs/bruhs.css">
<script type="module" src="/bruhs/bruhs.js"></script>
```

Copy the built theme’s `dist/bruhs.css`, `dist/bruhs.js` and `dist/fonts/` to your public `/bruhs/` folder. The theme's classes are compiled in, with the palette, the roles and a set of layout utilities. Anything else needs Tailwind. The fonts load from the same place. The second line is the optional script, and can be left out.

### What you get

Use roles like `bg-canvas`, `text-fg-secondary` and `border-hairline` to follow the appearance. The default is dark. Set `data-theme` to `light` or `system` to switch. The theme handles increased contrast, forced colors and keyboard focus.

- **Component classes:** `btn`, `input`, `field`, `select`, `checkbox`, `radio`, `toggle`, `choice`, `range`, `surface-*`, `dialog`, `sheet`, `popover`, `menu-item`, `list-row`, `sidebar`, `sidebar-heading`, `sidebar-item`, `tooltip`, `segmented`, `badge`, `link`, `tabs`, `tab`, `breadcrumb`, `disclosure`, `table`, `row-link`, `alert`, `toast`, `progress`, `meter`, `skeleton`, `show-late`, `palette`, `key-hints`, `copy-button`, `kbd`, `code-block`, `spinner`, `empty-state`. Each reads its state from native attributes and ARIA, and sizes itself for a finger on a touch screen.
- **Tones:** `tone-pandan` and `tone-critical` each set a fill, text, ink and ring.
- **Animations:** `animate-fade-in`, `animate-rise-in`, `animate-drop-in` and `animate-pop-in` have matching exits and respect reduced motion.
- **Script:** The optional `@bruhs/theme/script` handles keyboard controls, menus, filtering and copying. It exports `toast()`, `copy()` and `leave()`. For plain HTML use `dist/bruhs.js`.
- **Icons:** Use a class such as `icon-copy`, `icon-copy/20` or `icon-lock-fill`. The compiled `bruhs.css` holds the 47 core icons, the seven faces and the nine fruits in three sizes. These are Bruhs' own drawings. Tailwind projects can also use the full Phosphor set.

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

The guide is [`AGENTS.md`](./AGENTS.md). It opens with a Quick start, which is enough to build a page, and the rest is for looking things up. The files in [`guide/`](./guide/) cover the script, type details, native apps, dither, pixel art, [voxel art](./guide/voxel-art.md), [painterly 3D pixel art](./guide/painterly-3d-pixel-art.md) and brand assets. All of it ships with the package.

For coding agents, start with the [short UI rules and topic links](https://design.bruhs.dev/agents.md). The [documentation site](https://design.bruhs.dev) also hosts the [full guide](https://design.bruhs.dev/llms.txt).

## Publish

Publish with `pnpm publish`. npm ignores `publishConfig.exports`, which point at the built files, so `prepublishOnly` stops it.

## License

MIT © Bryant Le

The fonts in `dist/fonts/` are Monaspace, by GitHub Next, under the SIL Open Font License 1.1. They are the release's own files, unchanged. `dist/fonts/OFL.txt` holds the license, and `bruhs-theme-fonts` copies it beside the fonts.

The icon drawings in `src/lib/icons/phosphor.json` are Phosphor Icons 2.1.1, under the MIT License. `src/lib/icons/LICENSE-phosphor.txt` holds it.
