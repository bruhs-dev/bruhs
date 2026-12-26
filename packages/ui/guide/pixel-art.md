# Pixel art

Pixel art is the look of the Bruhs games: small drawings on a low grid, square frames, and lettering made of the same squares. Outside and the world of Longidude are drawn this way. Tools and pages of text keep the theme's own look.

## The grid

- Draw an icon or an item on a grid of 16 by 16, and let it fill the grid. One with a wide margin looks small beside the others.
- Give a scene one grid, and draw everything in it on that grid. A pixel twice the size of the one beside it breaks the picture.
- Show a drawing at a whole multiple of its grid: 16, 32, 48 or 64px. Anywhere between, some pixels come out wider than others.
- Keep the edges hard. Set `shape-rendering="crispEdges"` on an SVG, and `image-rendering: pixelated` on an image or a canvas.
- Round no corner. The radius tokens are for the theme's own look.

## A drawing

A drawing is rows of letters, with a letter for each color and a dot for nothing. It can be read and corrected in a text editor, and turned into an SVG with one `<path>` for each color.

```text
................
.......kk.......
......kgnk......
.kkk..kgnk..kkk.
kllgkkkggkkkggnk
.kklgglggggnnkk.
kcakklgggnnkkbek
kcaaekgggnkeabek
kcaaaekgnkeaabek
kcaaaaekkeaaabek
kaaaaaaaaaaabbek
kbaaaaaaaabbbeek
.kbaaaaabbbbeek.
.kbbbbbbbbeeeek.
..kkbbbeeeeekk..
....kkkkkkkk....
```

| Letter | Color | What it is |
|---|---|---|
| `k` | `bruh-eye` | The outline |
| `c`, `a`, `b`, `e` | `persimmon-300`, `-500`, `-600`, `-800` | The fruit, from light to dark |
| `l`, `g`, `n` | `pandan-300`, `-500`, `-700` | The leaves, from light to dark |

- **Outline.** One pixel of ink all the way round, with no gap in it. In the background of a scene, only the edges that face away from the light have a dark line.
- **Light.** It comes from the top left, in every drawing.
- **Shade.** Three or four steps of one fruit, in clean patches. Never speckle a surface to shade it.
- **Glint.** A single bright pixel is for metal, gems, glass and wet things. Wood, cloth and fruit have none.
- **Colors.** Nine or so at most, ink included, all of them from the palette.
- **Angle.** Show a thing that has a top from the front and a little above, so its top is seen.
- **Tiers.** Things that differ only in what they are made of, such as bronze and iron axes, are one drawing in other colors.

Draw the Bruh from `bruhGeometry` where the grid is fine enough for its face. On 16 pixels, set its eyes and mouth by hand, as near to the logo's as the grid allows.

## Frames

A panel or a button is a flat fill with a 2px bevel: light along the top and the left, dark along the bottom and the right. A line of ink goes round it. Pressing it swaps the light and the dark. The ink is a `box-shadow`, which leaves `outline` for the focus ring.

```css
.pixel-button {
  --light: var(--color-durian-400);
  --dark: var(--color-persimmon-800);
  min-height: 48px;
  padding: 0 20px;
  color: var(--color-bruh-eye);
  background: var(--color-persimmon-500);
  border: 2px solid;
  border-color: var(--light) var(--dark) var(--dark) var(--light);
  box-shadow: 0 0 0 2px var(--color-bruh-eye);
}
.pixel-button:active {
  --light: var(--color-persimmon-800);
  --dark: var(--color-durian-400);
}
```

A panel in Outside is `longan-800`, with `longan-600` for its light edges and `longan-950` for its dark ones.

The bevel belongs to pixel art. Everywhere else a surface is flat, with an inset ring, as section 6 has it.

## Lettering

Two fonts, and neither comes with the theme. Both are free under the Open Font License.

| Font | Use for |
|---|---|
| Pixelify Sans | Headings, buttons, names and sentences, at 14px or more |
| Silkscreen | A label or a number of a word or two. It has capitals only, so a sentence in it is hard to read |

- Take the files from `apps/outside/assets/fonts` in the bruhs repo. Pixelify Sans draws 2, 5 and S almost alike, and these have figures that can be told apart.
- Use Neon for a page of text, and wherever a person may type any letter there is. Neither pixel font has every accent.
- Keep to about five sizes in a game, and three on a card. Outside has 11, 14, 16, 19 and 26px.
- Give lettering that stands on a picture a line of ink around it. It has to be read over sky and over grass.
- Write "about", "fewer" and "to" for a tilde, a minus and an arrow. Neither font has an arrow, Silkscreen has no minus, and both draw a poor tilde. The rest of Plain characters holds too.
