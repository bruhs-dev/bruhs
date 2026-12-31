# Pixel art

Use one grid, hard edges and the fruit palette. Make the subject clear at the smallest size, even when nothing moves.

## The grid

Use 16 by 16 for an item. Fill the grid so it holds its own beside other items. For characters and scenes, try the smallest grid that can show the hardest detail. Can the bird wink without losing its eye?

Keep one pixel size throughout a scene. Draw curves in steps. Enlarge by whole multiples. On a smaller grid, redraw the outline and merge fine details.

Set `shape-rendering="crispEdges"` on SVGs and `image-rendering: pixelated` on images and canvases.

## A drawing

Each letter paints one pixel. A dot leaves it empty. Group runs of the same letter into one SVG path so each letter can change color independently.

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

Give small items a continuous one-pixel ink outline. Show the top when it helps identify the object. Light it from the upper left.

Start with the orange fruit and green leaves. Each connected patch of one color is a cluster. Check that the big clusters describe the fruit before adding the stem, shadows and highlights.

About nine colors including ink are enough for most items. This fruit uses eight. Shade each material with three or four tones. To change its color, swap the palette. To change the material, redraw the patches.

Use `bruhGeometry` for the Bruh. At 16 pixels, place the eyes and mouth by hand to match the logo.

## Pixel cleanup

Review the drawing at actual size. Zoom in to make one change, then shrink it again to judge the result.

- **Clusters.** Cover a lone pixel, sometimes called an orphan pixel. If nothing goes missing, merge it into the nearest patch. Keep a seed, an eye or a glint that helps identify the subject.
- **Curves.** Check a smooth edge for accidental corners, or jaggies. As it flattens, the runs get longer. If runs of 1, 3 and 2 pixels leave a bump, try 1, 2 and 3.
- **Banding.** Look for stripes that copy each step of the outline. Widen the shadow where the fruit turns away from the light. Let it taper out on the lit side.
- **Ink.** Check where lines meet. Trim a doubled corner. If the line inside a leaf competes with its edge, draw the vein in dark green.
- **Size.** Set the item beside its neighbors on light and dark backgrounds. Can you still tell what it is and where it ends?

Review a letter grid with `checkPixels` from `@bruhs/theme/pixel-art`. It flags a letter with no matching neighbor, even diagonally. It also marks fill exposed along a side and enclosed gaps of one or two pixels. Set `ink` to the outline letter or use `null` for a scene without outlines. Set `maxGap` to change the largest hole to flag.

```ts
import { checkPixels } from "@bruhs/theme/pixel-art";

const rows = ["kkkkk", "kaaak", "ka.ak", "kaaak", "kkkkk"];
const findings = checkPixels(rows); // One gap at (2, 2).
```

Count from zero at the top left, across first and then down. Check each finding before editing. The persimmon keeps a single dark green pixel at (14, 4) at the tip of a leaf.

Keep small sprites crisp. On a long curve inside a larger drawing, try a few pixels of an intermediate tone to soften a step by hand. Undo the anti-aliasing if the edge looks fuzzy at actual size.

For more practice, see Saint11's [cluster sketches](https://saint11.art/pixel_art_articles/article2/) and [examples of banding](https://saint11.art/pixel_art_articles/article5/).

## Silhouette and pose

Fill the subject with one color. A lantern needs a hole in its handle and a flat base to distinguish it from a pear. A wave needs a gap between hand and face.

Compare related drawings at their intended size. A broad fruit can outweigh a narrow one on the same grid. Adjust the contours if they should feel equal.

Check each pose against the lightest and darkest backgrounds it crosses. Keep the face legible and the planted foot still until it lifts.

## Materials

Keep the outline and the light source fixed. Draw the same bead five ways.

| Material | What to draw |
|---|---|
| Wood | Bend the grain around a knot. Break a dark line where the light hits it. |
| Iron | Set a bright band against a dark one. Curve both around the bead. |
| Gold | Give the bright band a sharp glint. Step from yellow into a warm brown shadow. |
| Glass | Keep the center pale. Catch the light on the near rim and again on the opposite edge. |
| Cloth | Use a broad, soft patch of color. Break a seam into short stitches that follow the curve. |

Move the light from left to right across the beads. Keep a ramp of five shades per material, from deep shadow to glint. Move the cross of light on gold as one shape. On cloth, move a broad patch of light across the stitches and leave each stitch in place.

Try one palette for all five. At actual size, look for the grain, the rim and the seam. If two items still look alike, change the shape of a highlight or give each a distinct detail.

## Color and light

Start with shadow, midtone and light. A broad patch rounds a fruit. Save a single bright glint for glass, metal, gems or wet surfaces.

The fruit darkens as it curves away from the light. This is its form shadow. The leaves cast a second shadow with a sharper edge. Lift the leaves and only that shadow moves. On a pale table, a little light bounces back onto the underside of the fruit. Keep it dimmer than the lit side.

Shift the hue as the light changes. On the gold bead, start with `durian-500`, catch the light with `durian-300` and turn toward `persimmon-700` in shadow. Compare the beads on a single gray ramp. The glint should still stand out.

Share ink and light direction across a set. To draw attention to one item, quiet the colors around it. Keep a shape or label that conveys the same meaning without color.

A scene can use several fruit ramps. Trace the light from `durian-300` in a lantern to `persimmon-400` on the water. For a different time of day, swap colors by role and check that the subject still stands out in a single hue.

Switch off the lantern. The underside of the branch cools, the reflection vanishes and the post loses its shadow on the boards. The moon stays bright. Give pixels that change together their own letter, even if they share a color with the moon at dusk.

Keep light inside the picture. Let the theme set the colors of labels, counts and focus rings over it.

## Depth and composition

Keep a quiet patch behind the subject. Move a line that grazes a face clear of it, or overlap it deliberately. Check the tightest crop with lettering in place.

Give distant hills a narrow range of tones. Save the deepest shadows and sharpest changes of tone for the subject. Squint at the scene at its smallest size. Can you still find the subject first?

Let distant edges fade toward the sky. Vary repeated details so the grid disappears. Leave a patch of grass bare, group two flowers and turn a third toward the light.

## Environment art

Stand a character in the doorway before drawing the shop. In this fruit shop the shopper measures 16 pixels from cap to soles. The opening is 20 pixels high. With both feet on the threshold, four rows of light show above the cap. Try the tallest walking pose and check the width with a bag in hand.

Sketch a front view on the scene grid. Mark the ground, the clear opening and the bottom of the awning. On this 96 by 60 grid, the pavement starts at row 50. Count back 20 rows to place the top of the opening at row 30. Measure inside the frame. If the street uses tiles, line up the parts that join the next building.

| Part | What to draw | What to check |
|---|---|---|
| Wall and door | Fill the wall behind the awning. Leave room for the shopper. | Hide the awning. Its shadow should go with it. |
| Windows | Draw one frame and place it twice at the same height. | Follow the sills across the shop. Both should sit on the same row. |
| Stock | Set a crate under each window. Vary the fruit and the height of each pile. | Hide the stock. Both windows should be complete. |
| Light | Give the panes and the light on the pavement their own letters. | Switch off the shop lights. The sign keeps its color. |

Look at a shop photo to see how the cloth hangs between supports and where the crates rest. Use a generated sketch the same way. Redraw those shapes on the final grid. Shrinking a picture can turn a row of folds into a fuzzy stripe.

Try Actual size. The big fruit on the sign has room for leaves and a highlight. In the crates, a few patches of orange and green describe a whole pile. On a smaller grid, keep the scalloped hem and merge stripes before sacrificing the gap above the cap.

Turn on Grayscale. Can you still pick out the shopper against the doorway with the lights off? Bring back the color. Does a bright seam draw your eye away from the shopper?

Compare the shop with a neighboring building at the same size and time of day. If you measure chroma or the change in lightness between neighboring pixels, compare similar areas such as two walls. Check both dull and busy patches by eye before changing the palette.

## Layering

Separate what moves, hides or changes color independently. Work from back to front on a shared grid.

| Layer | Check |
|---|---|
| Background | Fill what the subject can uncover. Keep dark lines on the shadow side of distant shapes. |
| Middle distance | Anchor the feet to the perch. Keep the contact shadow on the surface that receives it. |
| Subject | Place the wing in front of or behind the body as the pose requires. |
| Foreground | Let a leaf cover part of the perch. Keep the face clear. |

Use the pixel inspector to trace a mark back to its drawing. Pin a feather on the robin, then step through the hop. The first pair of coordinates stays fixed in the scene. The second pair gives the letter's position in the visible layer. Hide the bird to see what the valley contributes there.

Check overlaps at both ends of the movement. For parallax, move nearby scenery farther than distant scenery. Keep touching parts together and check the edges for gaps.

Keep texture with its layer. Draw the weave on the cloth before bending it. When a hill scrolls, its dither moves with it. Step forward one pixel and check that the dots stay on the same part of the hill.

## Motion and loops

Block the action in solid shapes. Crouch before a hop, stretch on lift and bend the legs on landing. Let the tail settle last. Adjust the holds before drawing more poses.

Keep the same sense of volume through the squash and stretch. Spread the robin's breast and wing as it crouches. Draw them narrower as it rises. Compare the two silhouettes with the bird at rest. If it seems to shrink, give the body back some width.

Move in whole pixels. For a ripple, split a reflection into short horizontal strokes. Let one grow and shrink while the next holds. For traveling light, cycle colors along a fixed path.

Use `checkContacts` to find jitter. Give each pose the scene coordinates of points that should stay still. Leave a foot out while it is in the air. A shift tells you which point moved and where it went. Set `loop` to compare the last pose with the first too.

```ts
import { checkContacts } from "@bruhs/theme/pixel-art";

const poses = [
  { toe: [49, 38] },
  { toe: [50, 38] },
  {},
  { toe: [49, 38] },
] as const;
const shifts = checkContacts(poses, { loop: true }); // The toe slips in frame 1.
```

Check the last frame against the first. A duplicate adds a pause. A jump can suggest another action.

Provide a pause control. Start still for reduced motion and preserve the meaning in that frame. Interface controls follow section 7.

## Wind

Time the scene to one gust. Let the first leaves turn, then bend the pennant and send a ripple across the lake. The grass on the far bank responds last. Keep the knot and roots still. Move the loose hem farther than the leaves.

Compare two consecutive frames at actual size. Mark every pixel that changed, including the places a moving part uncovered. Look for stray marks on still surfaces and jumps at the join between the last frame and the first. When the loop repeats, the same step should give the same picture.

## Frames

Keep bevels inside pixel art. Use square corners, a flat fill and a 2px bevel. Pressing reverses the light and dark edges. Draw the ink with `box-shadow` so `outline` stays free for focus.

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

For a dark pixel panel, try `longan-800`, with `longan-600` for its light edges and `longan-950` for its dark ones.

## Lettering

Both fonts use the Open Font License. Supply them separately.

| Font | Use for |
|---|---|
| Pixelify Sans | Headings, buttons, names and sentences, at 14px or more |
| Silkscreen | A label or a number of a word or two. It has capitals only, so a sentence in it is hard to read |

Check 2, 5 and S before using Pixelify Sans for counts. Use Neon for long text and input. Neither pixel font covers every accent.

Limit a card to three type sizes. Outline text over a picture in ink. Write "about", "fewer" and "to" for symbols the fonts lack or draw poorly. Follow Plain characters in section 17.
