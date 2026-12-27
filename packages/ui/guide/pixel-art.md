# Pixel art

Use one grid, hard edges and the fruit palette. Make the subject clear at the smallest size, even when nothing moves.

## The grid

For a character or illustration, start with the smallest grid that can show the detail that matters. Try the hardest part first. A bird needs room for its beak and the gap under its tail. If it has to wink, check that you can close the eye without losing the face. Give it more pixels only when you can say what they buy.

- Draw an icon or an item on a grid of 16 by 16, and let it fill the grid. One with a wide margin looks small beside the others.
- Give a scene one grid, and draw everything in it on that grid. A pixel twice the size of the one beside it breaks the picture.
- Enlarge by a whole multiple. A 16px drawing can be 32, 48 or 64px wide. For a smaller grid, redraw the outline and merge details into larger patches.
- Keep the edges hard. Set `shape-rendering="crispEdges"` on an SVG, and `image-rendering: pixelated` on an image or a canvas.
- Draw curves as steps on the grid. Leave the corners of pixel frames square.

## A drawing

This 16 by 16 persimmon uses rows of letters, with a letter for each color and a dot for nothing. Edit the rows in a text editor and turn them into an SVG with one `<path>` for each color.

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
- **Light.** Light an item from the top left so it belongs beside the others.
- **Shade.** Three or four steps of one fruit, in clean patches. Never speckle a surface to shade it.
- **Glint.** A single bright pixel is for metal, gems, glass and wet things. Wood, cloth and fruit have none.
- **Colors.** For a small item, use about nine colors at most, ink included.
- **Angle.** Show a thing that has a top from the front and a little above, so its top is seen.
- **Tiers.** Things that differ only in what they are made of, such as bronze and iron axes, are one drawing in other colors.

Draw the Bruh from `bruhGeometry` where the grid is fine enough for its face. On 16 pixels, set its eyes and mouth by hand, as near to the logo's as the grid allows.

## Silhouette and pose

Fill the subject with one color. Can you tell a lantern from a pear? Keep the hole in the handle and the flat foot before you draw the glass. Open a gap between a hand and a face so a wave reads at a glance.

Line up related drawings at the size people will see. Rest them on the same ground line. A broad persimmon can look heavier than a slender pear on the same grid. Widen the pear or trim the persimmon if they should feel equal. Keep a difference that tells you something about the pair.

For a character, draw the poses that tell the story first. Keep the face and the points of contact easy to follow. A foot that bears weight stays put until it lifts. Check the outline against both the lightest and the darkest background it will cross.

## Color and light

Give each color a job. Start with a dark shape, a middle tone and a patch of light. Add a shade where it separates two surfaces or tells you what one is made of. A broad patch describes the curve of a fruit. A small, sharp glint catches the edge of glass.

Decide which colors to share and which to save. Give a set of items the same ink and light direction. When one subject needs attention, try quieting the colors around it before brightening the subject. Keep a shape or label that carries the same meaning when the colors are gone.

A scene can use several fruit ramps. Pick a light source and follow it through the picture. A lantern can put `durian-300` in the glass and `persimmon-400` on the water below it. Leave a dark gap between the light and its reflection.

To change the time of day, keep the shapes and swap the colors by their jobs. Check the picture in a few shades of one fruit. If the subject disappears, separate its light and dark shapes before adding another hue.

## Depth and composition

Block in the foreground, the middle distance and the far edge. Overlap them. A dark branch can frame a pale ridge. Draw the ridge closer in tone to the sky and leave its small trees out. Keep the opening between the two banks of a river as the grid gets smaller.

Leave a quiet patch behind the subject. A line that just touches a face can change its outline. Move the line clear or overlap it deliberately. Check the tightest crop with any lettering in place.

Vary the spacing of repeated details. If the same flower appears in every patch of grass, the eye follows the rows. Leave a stretch bare, put two flowers together and turn a third toward the light.

## Layering

Draw from back to front on one grid. Separate parts you need to hide, recolor or move independently. A still drawing can share the same plan.

- **Background.** Carry the sky and distant shapes behind the subject. Fill in anything a moving part can uncover.
- **Middle distance.** Set the ground or perch. Keep the contact shadow on the surface that receives it. When a foot lifts, check where the shadow belongs.
- **Subject.** Keep the features that tell the story clear. Draw a wing behind the body or in front of it according to the pose.
- **Foreground.** Let a nearby leaf cover part of the perch. Leave the face clear. Hide the leaf and check that the perch continues behind it.

Hide one layer at a time and check the overlaps at both ends of the movement. Keep parts that touch together as the view moves. For parallax, shift nearer scenery farther than distant scenery and check the exposed edges. Skip the shift when the camera stays still.

## Motion and loops

Block the action in solid shapes before drawing feathers or folds. Try a hop in three poses. Crouch to show the bird is about to spring, stretch as it lifts and bend the legs on landing. Let the tail settle just after the body. Play the rough poses at their intended size, then add detail where it helps the action read.

Name what moves and why. If a ripple catches the light, break the reflection into short horizontal runs. Let one grow, split and shrink while its neighbor holds. Keep the lantern, the shore and the gaps between the trees still. When a wave is the subject, give it more of the picture.

- Draw a clear still for the first frame and for reduced motion. Keep any essential meaning visible in it.
- Move a shape in whole grid steps. For a traveling light, draw its path once and cycle the colors along it.
- Set the timing by watching the action. Try holding a pose longer before adding drawings. A frame count alone says little about its pace.
- Watch the last frame return to the first. A repeated end frame adds a pause. A sudden jump can look like a second event.
- For a looping illustration, offer a pause and start still for reduced motion. The interface around the art follows the theme's motion rules in section 7.

## Frames

Keep ordinary controls and pages of text in the theme’s own style. Use a pixel frame when the control belongs to the drawing.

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

For a dark pixel panel, try `longan-800`, with `longan-600` for its light edges and `longan-950` for its dark ones.

The bevel belongs to pixel art. Everywhere else a surface is flat, with an inset ring, as section 6 has it.

## Lettering

Two fonts, and neither comes with the theme. Both are free under the Open Font License.

| Font | Use for |
|---|---|
| Pixelify Sans | Headings, buttons, names and sentences, at 14px or more |
| Silkscreen | A label or a number of a word or two. It has capitals only, so a sentence in it is hard to read |

- Check 2, 5 and S together before using Pixelify Sans for counts. They look alike in the standard font.
- Use Neon for a page of text, and wherever a person may type any letter there is. Neither pixel font has every accent.
- Keep to a short type scale. Three sizes are enough for a card.
- Give lettering that stands on a picture a line of ink around it. It has to be read over sky and over grass.
- Write "about", "fewer" and "to" for a tilde, a minus and an arrow. Neither font has an arrow, Silkscreen has no minus, and both draw a poor tilde. The rest of Plain characters holds too.
