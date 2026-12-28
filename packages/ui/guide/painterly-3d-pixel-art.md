# Painterly 3D pixel art

Build the shapes in 3D. Paint the light in broad patches and let one small grid cut the edges of everything in the scene.

## The clearing

Start with a bend in an orchard path. Put a Bruh in a persimmon scarf on the bend and a mossy persimmon marker just outside it. Leave enough open ground for a sword swing. Follow the path with your eye. It should lead past the yellow face and persimmon scarf before it disappears between the trees.

Use this treatment when you want to move through a painted landscape. A flat sprite gives you control over every step of a tiny outline. A voxel model lets you count the cubes as it turns. Here the Bruh is a faceted sphere, the persimmons sit round in the foliage and the stone has a chipped corner. The steps appear when the camera draws them.

## Camera and grid

Look down 38 degrees through an orthographic camera. The Bruh stays the same size at both ends of the path. Lower the camera if the scarf hides the mouth. Raise it if you lose the gap between the boots and the marker.

The clearing fits 20 units across 384 pixels. That gives a round Bruh about 30 pixels across. A vertical unit takes about 15 pixels because the camera looks down. Size the eyes, the mouth, the knot and the blade in that view. Walk a few steps. If a thin blade keeps disappearing, widen it or turn its broad face toward the camera.

Render to 384 by 240 with antialiasing off. Use nearest sampling for painted maps and enlarge the picture with `image-rendering: pixelated`. At 768 by 480 each sample covers two pixels each way. Check the smaller, uneven steps at intermediate widths too. Keep the drawing buffer independent of device pixel ratio.

Try bigger pixels. At 192 by 120, count the steps across the same face. Can you still see both eyes and the red mouth? Check the sword against the path before you decide which grid to keep.

## Facets and silhouettes

Taper the trunk between the roots and the first fork. Cut one side off the top of the marker. Give each plane one dominant tone, from `bruh-base` on the lit cheek to warm shadow underneath. Keep the stone's long straight edge beside the broken contour of the moss.

Cover the colors and look at the outline. The round head, the trailing scarf and the point of the sword should each have a patch of ground behind them. Turn the Bruh and check the other side. Move a prop before you reach for an outline around everything.

## Grass and paths

Draw the two edges of the path separately. Let a tuft creep over the inside of a turn and scatter a few ochre chips beyond the outside. Leave the middle quiet enough to see the Bruh's boots.

Group blades into strokes with a common lean. Vary the height between groups and leave gaps of bare green. Put flower flecks in small families with a stretch of empty ground between them, and tuck fallen persimmons near the stones. Hide the grass. If the path loses its bend, repair the big patches underneath first.

## Dappled light

Paint a cool blue-green floor under the canopy. Open a few wide gaps for warm light from the upper left. Break their edges into smaller patches. Carry the same patch across the dirt, the grass roots and the stones. Keep a tight shadow where the boots meet the ground.

| Material | In shade | In sunlight |
|---|---|---|
| Grass | Mix pandan with blueberry | Tip the highest blades toward durian |
| Path | Cool the ochre toward slate | Use pale gold on the bare patches |
| Stone | Keep the side blue and dark | Pick out a warm plane under the moss |
| Scarf | Deepen the fold toward lychee | Keep the knot a clear persimmon |
| Bruh | Shade the underside toward durian and persimmon | Keep the lit cheek `bruh-base` and the crown pale durian |

Switch off the dappled light. Look for the cast shadow beside the marker and the dark contact under it. Bring back the canopy and check the scene in gray. The scarf needs a change in value against the yellow body even where their hues give them away.

## Wind and impact

Send a gust across neighboring clumps. Hold each root in place and bend the tip. Let the free end of the scarf move farther than the knot. Stop the wind and check that the flowers still sit on their stems.

Draw the attack at its widest first. Taper a pale durian crescent to a point at both ends. Leave a gap between the blade and the face. Pull the sword back briefly, sweep through the crescent and let a few square sparks travel beyond the tip. Clear the arc before the last spark goes out. Try it over both the path and the darkest grass.

For reduced motion, move straight to the chosen position and show the impact as a still pose. Keep the wind off until someone starts it.

## In an app

Use this style only when the scene calls for it. Keep the theme's text, controls and focus rings at screen resolution outside the picture. Give the scene a description, a keyboard alternative to pointing and a way to stop continuous motion.

Share geometry and batch the grass. Keep the light pattern fixed in world space so the ground stays still as the Bruh walks. Stop drawing when the scene leaves the screen. Offer a still of the same view if the renderer cannot start.
