# Drawing pixel art for Bruhs

27 December 2026 · Design notes for the [pixel art guide](../../guide/pixel-art.md)

**Decide what someone should notice first. Make it clear at the smallest size.** In a still illustration, shape and contrast carry that decision. In an animation, motion can reinforce it or deliberately shift attention to a second subject.

These principles apply wherever a Bruhs project calls for pixel art, from a single object to a character, a landscape or a loop. Each project chooses its subject, canvas, composition, interaction and timing. The [theme’s motion rules](../../AGENTS.md#7-motion) still govern interface controls and indicators.

## What makes it Bruhs

Start with the existing guide’s square grid, hard edges, fruit palette and connected patches of color. Give each drawing a consistent pixel size. Check it at its intended scale and enlarge by whole multiples. If the drawing needs a smaller version, redraw the shapes that lose their identity.

| Drawing | What to keep consistent | What to decide for this piece |
|---|---|---|
| Icon or item | Use the guide’s 16 by 16 grid, continuous ink outline, upper-left light and short fruit ramps. | Which contour identifies it? Which patch describes the material? |
| Character | Keep the distinguishing features legible across poses. When drawing the Bruh, follow the guide’s face geometry. | Which pose tells the story? What space does the gesture need? |
| Illustration or scene | Use one grid across the picture. Group light and shadow into readable shapes. Let distant edges recede. | What belongs in the foreground? Where should the eye rest? What can the crop lose? |
| Animation | Keep the grid, light direction and material consistent as the subject moves. | What changes, what stays put, and what should a viewer see when playback stops? |

The item grid and color count belong to small drawings. A whole landscape can use several fruit ramps. Give each one a role. For example, a distant ridge and its reflection might share a blueberry shade, while a small patch of durian catches the light. If the ridge and reflection merge, break the reflected edge before adding another color.

## Review a piece at its intended size

1. **Start with the silhouette.** Fill the subject with one color. Can you tell a bell from a pear, or a hand waving from a hand at rest? Open the gap or change the contour where the two readings collide.
2. **Check the light.** Group the picture into dark, middle and light shapes. A bright edge should explain a material, separate two shapes or draw the eye to something important. Remove a highlight and see what information disappears.
3. **Try the hardest version.** Use the smallest size, tightest crop or least contrasting palette the piece will actually encounter. If the subject disappears, change the large shapes first. A still piece can finish here.
4. **For movement, name the event.** A lantern sways, a shadow crosses a wall, or a wave breaks. Keep a nearby shape still enough to show the change. If a second movement competes with the first, stagger them or lower the contrast of the secondary one.
5. **Check the pause and the join.** Pick a clear still for a poster or reduced-motion view. For a loop, watch the last frame return to the first. An accidental jump can read as a second event.

### One subject, three uses

Consider a pear-shaped glass lantern. As an item, its handle opening and flat base distinguish it from fruit. A single glint suggests glass. In a still night scene, repeat its warm color on the sill below it. The pool of light can describe the lantern even when the glass is too small for a glint. In a loop, hold the frame and sill steady while the edge of the light contracts and expands. If the story is a gust of wind, let the lantern swing instead and move its pool of light with it.

The identity comes from the shape, material and relationship between light and surface. Each use can have its own dimensions and timing.

## How much motion is enough?

Play the loop at its intended size and watch where your eye goes. If a background shimmer pulls attention away from a gesture, reduce its contrast or give it a longer pause. When the shimmer is the subject, leave room for it to spread. A single firefly can cross a whole forest while changing very few pixels at once.

Try holding a pose longer before adding drawings. Check the transition from the last frame back to the first. Pause on the frame that will appear with reduced motion and make sure the subject still reads.

The [site example](../../../../apps/design/src/components/Lantern.astro) uses an original [drawing](../../../../apps/design/src/data/lantern.txt) and [six reflection frames](../../../../apps/design/src/site/lantern.ts). The palette, grid and timing of that illustration are examples. Each project chooses its own.

## What to check in the exercises

The [size and color comparisons](../../../../apps/design/src/components/PixelStudies.astro) hold one part of the drawing steady so a change is easier to see.

- **Resolution.** The three robins occupy the same 96px square at six, four and three times their native sizes. Switch to actual size and pick the smallest drawing that keeps the detail the piece needs.
- **Visual weight.** The pear, persimmon and strawberry share a baseline. Look at the space around each silhouette. A tall stem needs room even though it adds little weight.
- **Color.** In the featured view, the middle fruit keeps every pixel and shade. The neighboring fruit give up their strong colors. Decide whether that emphasis serves the piece. A row of equal choices can stay colorful.

The [layered scene](../../../../apps/design/src/components/Robin.astro) keeps the valley, perch, robin and flowers on one grid. Hide the bird to check that the lake has no gap. Hide the flowers to trace the branch. The two feet land on the same pixels where they began. In a new scene, check similar points of contact by stepping through the motion.

The [hop](../../../../apps/design/src/site/robin.ts) gives the crouch more time than the lift. With even timing the whole loop lasts just as long, so any difference in the feel of the jump comes from the holds. Use the solid shape to judge whether the pose alone tells you which way the bird is moving.
