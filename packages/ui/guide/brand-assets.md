# Brand assets

The Bruh is the brand: a yellow face with slit eyes and a flat mouth, in three expressions, `left`, `original` and `right`. `@bruhs/theme/brand` draws it from `bruhGeometry` and the tokens, and `bruhs-theme-brand` writes it into an app as files.

## Pieces

| Piece | Where it lives | Use for |
|---|---|---|
| `bruhSvg()` | `@bruhs/theme/brand` | The Bruh as an SVG, in an expression, a cut and a palette |
| `bruhFeatures()` | `@bruhs/theme/brand` | Its eyes and mouth at any centre and size, for art that draws its own body, as Pith's lemon slice does |
| `appIconSvg()`, `webManifest()`, `icoOf()` | `@bruhs/theme/brand` | An app icon, a web manifest and an ICO file |
| `cardSvg()`, `renderCard()` | `@bruhs/theme/brand/card` | A 1200 by 630 card for a shared link. Needs `satori` and `@resvg/resvg-js` |
| `bruhs-theme-brand` | command | Every file an app needs, written and checked |

The logo has two cuts. The large cut is the logo as drawn. At 64px and under, its eyes and mouth are under a pixel tall, so draw the small cut there: its features are twice as tall and its eyes a little wider.

```ts
import { bruhSvg } from "@bruhs/theme/brand";

const favicon = bruhSvg({ cut: "small" });
const glance = bruhSvg({ variant: "right" });
```

## Files for an app

Run `bruhs-theme-brand` with the app's public folder and its name. Keep it as a script, and run that script with `--check` in your `check` script, so the files can't drift from the tokens. Writing needs `@resvg/resvg-js`. Checking needs nothing.

```json
"brand": "bruhs-theme-brand public --name Storage",
"check": "biome check . && pnpm run brand --check"
```

| File | What it is |
|---|---|
| `favicon.svg` | The small cut, for a browser tab |
| `favicon.ico` | The small cut at 32px, for browsers and feed readers that take no SVG |
| `apple-touch-icon.png` | The app icon at 180px, for a phone's home screen |
| `icon-192.png`, `icon-512.png` | The app icon for the manifest, for any use and for a mask |
| `manifest.webmanifest` | The app's name, its icons and the ground around them |

The manifest names no start page and no display mode, so it gives a home-screen shortcut its icon and name, and no browser offers to install the app. An app that is meant to be installed adds `start_url` and `display` itself.

The app icon is the Bruh on the darkest longan, 62.5% of its width, so a phone that cuts it to a circle or a rounded square leaves the face whole. `--logos` adds each expression under `bruhs/`, as `original.svg` and `original-small.svg`. `--card "A line."` adds `card.png`, a card with the app's name and that line.

Link the files in this order. Give the ICO its size: without it, Chrome takes the ICO over the SVG.

```html
<link rel="icon" href="/favicon.ico" sizes="32x32" />
<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
<link rel="manifest" href="/manifest.webmanifest" />
```

Say what color a phone draws around the page: the canvas, as a hex value. `brandColors.ground` from `@bruhs/theme/brand` is the dark one. In an app that supports light, change it with the theme.

```html
<meta name="theme-color" content="#15110d" />
```

Pith's lemon slice and Outside's pixel Bruh are drawn by their apps' own scripts. Pith's draws its face with `bruhFeatures()`.

## Rules

Keep clear space around the Bruh of a quarter of its width, free of words and edges.

Draw it no smaller than 16px. At 64px and under, draw the small cut.

Use the Classic palette, or one of the eight on the Logo page, with the eyes and mouth that palette gives.

Never stretch, turn, crop, outline or shadow the Bruh. Never put its face on another body: Pith's lemon slice is the one exception.

On a photo or a busy background, set the Bruh on the darkest longan, as the app icon does.

Give a Bruh that is a link the name of where it goes. Hide one that is decoration from assistive technology.
