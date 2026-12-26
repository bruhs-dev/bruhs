# Dither

Dither is the brand texture: the Bruh and small indicators drawn in dots. The Bruh is a halftone on a hex grid: every dot is sized by the light on a sphere (dot area tracks brightness) and shrinks a little toward the rim, so the outline stays round and the face reads as a lit ball. Its eyes are holes and its mouth is one row of red. The level meter is one braille cell, two columns by four rows.

## Pieces

| Piece | Where it lives | Use for |
|---|---|---|
| `bruhDots()`, `drawDots()` | `@bruhs/theme/dither` | A dot Bruh on a canvas. It reads `bruhGeometry`, so it always matches the logo, and fits its dot grid to the size so the eye and mouth lines land exactly where the logo has them (`gridFor()`) |
| `lookX`, `lookY` | `bruhDots()` face options | Turning the head in 3D: the features ride the sphere and the ball leans the way it looks |
| `meterDots()` + `.braille-meter` | dither module + component class | A live level, such as microphone input, as one braille cell |
| `.dither-rule` | component class | A dotted divider between sections of a brand page |

```ts
import { bruhDots, drawDots } from "@bruhs/theme/dither";

const dots = bruhDots(width, height, { cx: width / 2, cy: height / 2, r: width * 0.42 });
drawDots(ctx, width, height, dots, { face: base, mouth }); // resolved bruh-base, bruh-mouth
```

```html
<span class="braille-meter" role="meter" aria-label="Microphone" aria-valuenow="0.4" aria-valuemin="0" aria-valuemax="1">
  <i></i><i></i><i data-lit></i><i data-lit></i>  <!-- left column, top to bottom -->
  <i></i><i></i><i></i><i data-lit></i>            <!-- right column -->
</span>
```

## Page transitions

Brand sites can dissolve between pages through a dot screen with cross-document view transitions. CSS only: the next page grows in through four interleaved dot layers in 2×2 Bayer order, about 300ms in all.

```css
@view-transition { navigation: auto; }
@property --dot-a { syntax: "<length>"; inherits: false; initial-value: 0px; }
/* …--dot-b, --dot-c and --dot-d the same */
::view-transition-old(root) { animation: none; }
::view-transition-new(root) {
  mask-image: radial-gradient(circle, #000 var(--dot-a), transparent calc(var(--dot-a) + .5px)) /* , …b, c, d */;
  mask-size: 16px 16px;
  mask-position: 0 0, 8px 8px, 8px 0, 0 8px;
  animation: dot-a 200ms var(--ease-entrance) both, dot-b 200ms var(--ease-entrance) 33ms both /* , … */;
}
@keyframes dot-a { to { --dot-a: 6px; } } /* 6px covers an 8px cell's corners */
@media (prefers-reduced-motion: reduce) { @view-transition { navigation: none; } }
```

bruhs.dev uses the same four layers inside one page, to bring each of its worlds in: `apps/www/src/components/Stage.astro` in the bruhs repo.

## Rules

Keep dither for brand moments: landing pages, about and update screens, onboarding, and live indicators such as a recording meter. Leave it out of dense app chrome, lists and anything typed or navigated by keyboard.

Never make an action wait for a dither effect. Show the new state at once and let the dots resolve over it, under 300ms, or skip the effect.

Draw a Bruh static by default. A reveal or a face that follows the pointer is for a page's first view, once.

Remove dither motion for `prefers-reduced-motion`: draw the finished dots and navigate without a transition.

Keep the mascot's own colors for a dot Bruh (`bruh-base` and `bruh-mouth`). Rules and unlit meter dots take the dot role, which the classes set: `longan-700` in dark and `longan-300` in light. Use the meter's fruit colors to tell its two inputs apart, and say what each column is in its label.

Treat a dot Bruh as decoration. Hide its canvas from assistive technology, and keep the words that matter in text.
