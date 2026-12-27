# Pixel art

Use one grid, hard edges and the fruit palette. Make the subject clear at the smallest size, even when nothing moves.

## The grid

Use 16 by 16 for an item. Fill the grid so it holds its own beside other items. For characters and scenes, try the smallest grid that can show the hardest detail. Can the bird wink without losing its eye?

Keep one pixel size throughout a scene. Draw curves in steps. Enlarge by whole multiples. On a smaller grid, redraw the outline and merge fine details.

Set `shape-rendering="crispEdges"` on SVGs and `image-rendering: pixelated` on images and canvases.

## A drawing

Each letter paints one pixel. A dot leaves it empty. Group runs of the same color into one SVG path.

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

Use about nine colors including ink. Shade with three or four tones in connected patches. For another color of the same material, swap the palette. For another material, redraw the patches.

Use `bruhGeometry` for the Bruh. At 16 pixels, place the eyes and mouth by hand to match the logo.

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

Try one palette for all five. At actual size, look for the grain, the rim and the seam. If two items still look alike, change the shape of a highlight or give each a distinct detail.

## Color and light

Start with shadow, midtone and light. A broad patch rounds a fruit. Save a single bright glint for glass, metal, gems or wet surfaces.

Share ink and light direction across a set. To draw attention to one item, quiet the colors around it. Keep a shape or label that conveys the same meaning without color.

A scene can use several fruit ramps. Trace the light from `durian-300` in a lantern to `persimmon-400` on the water. For a different time of day, swap colors by role and check that the subject still stands out in a single hue.

Switch off the lantern. The underside of the branch cools, the reflection vanishes and the post loses its shadow on the boards. The moon stays bright. Give pixels that change together their own letter, even if they share a color with the moon at dusk.

Keep light inside the picture. Let the theme set the colors of labels, counts and focus rings over it.

## Depth and composition

Keep a quiet patch behind the subject. Move a line that grazes a face clear of it, or overlap it deliberately. Check the tightest crop with lettering in place.

Give distant hills a narrow range of tones. Save the deepest shadows and sharpest changes of tone for the subject. Squint at the scene at its smallest size. Can you still find the subject first?

Let distant edges fade toward the sky. Vary repeated details so the grid disappears. Leave a patch of grass bare, group two flowers and turn a third toward the light.

## Layering

Separate what moves, hides or changes color independently. Work from back to front on a shared grid.

| Layer | Check |
|---|---|
| Background | Fill what the subject can uncover. Keep dark lines on the shadow side of distant shapes. |
| Middle distance | Anchor the feet to the perch. Keep the contact shadow on the surface that receives it. |
| Subject | Place the wing in front of or behind the body as the pose requires. |
| Foreground | Let a leaf cover part of the perch. Keep the face clear. |

Check overlaps at both ends of the movement. For parallax, move nearby scenery farther than distant scenery. Keep touching parts together and check the edges for gaps.

Keep texture with its layer. Draw the weave on the cloth before bending it. When a hill scrolls, its dither moves with it. Step forward one pixel and check that the dots stay on the same part of the hill.

## Motion and loops

Block the action in solid shapes. Crouch before a hop, stretch on lift and bend the legs on landing. Let the tail settle last. Adjust the holds before drawing more poses.

Move in whole pixels. For a ripple, split a reflection into short horizontal strokes. Let one grow and shrink while the next holds. For traveling light, cycle colors along a fixed path.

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
