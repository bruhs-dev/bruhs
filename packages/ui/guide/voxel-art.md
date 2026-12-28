# Voxel art

Build a small world from cubes. Keep the hard edges, fruit colors and upper-left light of Bruhs pixel art. Turn the model to check what the first view hides.

## The orchard

Pick the smallest detail someone needs to recognize. In the orchard it is the gap between the eyes. At 16 cubes across, the Bruh has room for two eyes, each two cubes wide, with four cubes of yellow between them. Use that cube size throughout the scene.

Set down the Bruh, a block for the tree and a strip of blue for the stream. Leave a clearing around the face. Check the view before you spend time on the branches or the planks of the bridge.

Look through an orthographic camera. Two trees of the same height stay the same size across the field. Start 30 degrees above the ground and turn 30 degrees from the front. For an isometric view, turn 45 degrees and look down about 35 degrees. A cube now shows three faces of equal area.

Lower the camera to check the gaps under branches. Raise it to see where the path leads. If a branch crosses an eye, move the tree or prune the branch. Check again at the smallest size the scene will appear.

For a first scene, try [MadMaraca's advice on starting small](https://x.com/MadMaraca/status/2064022676566364316). Build one fruit, then a tree, then the orchard. See how [Gabriel de Laubier chooses a scale](https://80.lv/articles/using-voxels-for-simple-dioramas) for a tiny scene.

## A fruit tree

Keep the camera still so you can see what each pass adds.

1. **Branches.** Start with a trunk five cubes across. Narrow it to three above the fork and one at the tip. Send one branch toward the viewer. Check from above that the branches spread out in depth.
2. **Leaves.** Fit a clump of leaves over each branch tip. Make a second clump by shortening the first and raising it a step. Leave a notch between the crowns so you can see where one ends.
3. **Fruit.** Hang a few persimmons below the leaves. Let one break the outside edge and tuck another against the green. Check that each fruit touches the tree.

Fill each tree with one color. Can you still see the fork on the bare tree and the low fruit on the last one? If the fruit vanishes, move it down a cube and extend its stem to meet the branch.

[DimasVoxel builds a tree](https://www.dimasvoxel.com/tutorials/trees) from a bare trunk, branches and reusable groups of leaves.

## From pixels to voxels

A pixel gives a square its color. A voxel fills a cube in a grid. Giving every square of a sprite the same depth makes a cutout. Turn a persimmon sideways and look for its full shoulders and narrow base.

Build the fruit in horizontal layers. Try these widths from bottom to top, in cubes.

```text
6 10 12 14 14 14 14 12 10 6
```

Fill a circle that wide in each layer, keeping the centers aligned. Lay two pairs of leaves across the top and set the stem between them. Look straight down to check the leaves. Keep the ink outline for the small sprite. Let the edges of the lit faces describe the solid fruit.

Put the fruit back on the tree. At three cubes across, the leaf on top and the orange shape below it do most of the work. Drop the stem and the extra steps around the sides. Keep the colors that helped you recognize the sprite.

[The pixel art workflow from bkvoxel](https://x.com/bkvoxel/status/2134362441169457253) starts with a small palette and a drawing before the model.

## The Bruh

Start with a ball. Use the original face in `bruhGeometry` to place the eyes and mouth on the front. Count from the top of the ball. The eyes sit a little over a third of the way down, the mouth a little under two thirds.

On a ball 24 cubes across, try eyes three cubes wide and a mouth ten across. Make each one cube high. Color the surface itself with `bruh-eye` and `bruh-mouth` so the features follow the curve as the head turns. Keep `bruh-base` on the lit cheek.

Check the face straight on and a quarter turn to either side. If the far eye floats clear of the cheek, move it back onto the surface. If the expression disappears in a small picture, redraw the features at that size.

## Light and materials

Give each material a light, a middle tone and a shadow. On the persimmon, try `persimmon-300` on top, `persimmon-500` toward the light and `persimmon-700` on the far side. Keep a broad face one color. A dark line around every cube can make even smooth fruit look tiled.

Carve three blocks to the same shape. Change the marks that catch the light.

| Material | What to look for |
|---|---|
| Wood | Run a few warm lines along the grain. Break one around a knot. |
| Iron | Put a cool, pale band beside a dark one. Carry it over the edge. |
| Gold | Take a narrow glint from pale yellow into a warm brown shadow. |

Decide which marks belong to the model and which belong to the light. A knot turns with the wood. A glint on metal moves as the block turns under a fixed lamp. For a still, paint the glint once the camera is set. For a turn, check it in every view.

Darken the grass under the Bruh and the water under the bridge. Move the bridge one plank upstream. If a dark stripe stays behind, move its painted shadow too. [Thibault Simar explains why he paints light last](https://80.lv/articles/voxel-dioramas-tips-and-tricks).

## In an app

Use voxels for characters, objects and places. Keep labels, buttons and focus rings flat and in the theme's colors. Give an important object a name or a distinct shape that survives a change of palette.

For a fixed view, export a still with room around the silhouette. For a turn, keep the pivot and scale fixed and check the join from the last view to the first. Offer a keyboard control for a drag. Start still for reduced motion and give any loop a pause control.

Check the picture on light and dark surfaces. If a small object loses its shape, simplify it or draw a pixel sprite for that size.
