# Longidude: seven questions, a planet, and west's own lands

2026-12-22. Status: approved the same day, seven each way included. Once it is built, fold it into [`../design.md`](../design.md).

## Why

The start screen's controls and the map look like plain boxes under a pixel art game. The person asked for something more creative, picked the planet from two directions, and asked for two more things: west and east should be different places, and the daily should have 7 questions.

Success is a map worth opening when there's nothing on it yet, and two ways round that feel like two different trips.

## Decided by the person

- The map is a planet.
- West and east have different locations.
- Seven questions.

## Proposed, and approved

- Seven questions each way, so 14 a day.
- The start buttons are the WEST and EAST rafts from sketch 8, not the signpost.
- West's five lands and their order, from sketch 9.
- Everything marked "call" below.

## Approaches considered

| Part | Options | Choice |
|---|---|---|
| Map | A planet, where only the land at the top is named. A paper chart, where every name shows but gets crowded on a phone | Planet, picked by the person |
| Start | Rafts made of the game's own letters. A signpost, which is clearer to read but could be any game's | Rafts, recommended |
| Seventh question | A plain fact, a letter, another spelling twist, or a fact and a spelling at once | Settled with the new question rules, see part 1 |

## 1. Seven questions

- The question rules are being rewritten in another session, "Daily answer game concepts": easier questions, a fact and a spelling at once, repeats after a gap, and a year of days made together. Seven belongs in that work, because it changes the same files and every day would have to be made again after it. This part is its brief for that.
- Call: the seventh is a first letter. It's the easiest kind to think of an answer for, and it needs no new facts. Under the old rules a trial fitted a letter to all 112 voyages written so far. It has to be tried again under the new ones.
- An answer is still worth up to 100, so a voyage is out of 700. 700 points is 180 degrees.
- Lands keep their places in degrees: 18, 45, 72, 99, 126 and 153. In points that is 70, then every 105. Buoys stay every 30 degrees.
- **Days already open to players keep six questions**, out of 600. Seven starts on the first day after release, named by one constant. Without that, a voyage finished today would turn into an unfinished one, and lose its place in the streak.
- So the number of questions and the length of the course come from the day. The farthest voyage and the total sailed are worked out in degrees, not points.
- Two voyages of seven use 14 lists a day out of 34, up from 12, so a list comes back sooner until there are more lists.
- The share text gets a seventh square. The clock stays at 30 seconds, so a full day takes at most 7 minutes of answering, up from 6.

## 2. The planet

`../sketches/9-planet.html` is the reference.

- Lands stand round the rim at their real degrees, Pandan Bay at 0 and Mangosteen Night at 180. East goes clockwise.
- A land that has been reached is in full color under its own sky. One that hasn't is a dark shape. The far side counts as reached from either way.
- A dotted line on the sea shows the farthest voyage each way, in that way's button color. The raft sits at the farthest of the two. The middle says how many degrees have been sailed in all, with the times round the world under it once there is one.
- The land at the top is named below, with where it runs from and to. An unreached one says "Unknown land" and what to reach.
- It turns by dragging, by the West and East buttons, and with the arrow keys. Tapping a land brings it to the top.
- It fills the window instead of sitting in a box. Call: opening it pulls the picture back from the raft, and closing it goes back in. With reduced motion it just appears.
- What the canvas shows is also in the text below it, which is read out when it changes.
- It needs no WebGL. The angle and height of each pixel are worked out once for each size, and drawing stops when the map is shut.

## 3. The start screen

`../sketches/8-start-and-map.html`, direction 1, is the reference.

- WEST is four weights under one sail, and EAST is four sails. The caption is the goal, or "Question 3 of 7" part way through.
- Call: a finished voyage furls its sails, its caption is how far it got, and pressing it opens the result.
- They are real buttons, named "Sail west", "Continue east" and so on. Hover and focus fill the sails, and a press dips the raft.
- Map is a small planet showing the player's own progress. Past days is a crate of fruit, from day 2. The day and streak stand between them as plain lettering on the sea.
- It must still work in 320 by 300 pixels, and when a day fails to load.

## 4. West's own lands

| Degrees west | Land | What stands there | Sky | Afloat |
|---|---|---|---|---|
| 18 | Rambutan Reef | A striped lighthouse, coral, rambutan trees | Clear morning | Turtles |
| 45 | Longan Woods | Huge old trees with doors and windows in them | Gold, with falling leaves | Leaves |
| 72 | Jackfruit Ruins | Stone heads with the Bruh's face, overgrown | Green haze | Lotus |
| 99 | Coconut Storm | A wreck, bent palms | Rain and lightning | Planks |
| 126 | Starfruit Sky | Floating islands with falls coming off them | Dusk, first stars | Fallen stars |

- Each is built like the seven there are: a look, two far shores, three places to sail past, its own air, something afloat, and its fruit whole and cut open, with the plant that really bears it. Fruit is drawn first.
- The Bruh is 20 pixels, with trees about five of it and doors it just fits.
- The stone heads take their face from `bruhGeometry`.
- Lightning lights the scene softly and seldom, never more than once in three seconds, and not at all with reduced motion.
- East keeps its lands and their order. Past west voyages keep their points and degrees, and show the new land's name and fruit.
- The small versions on the planet come from `../sketches/8-minis.ts` and `9-west.ts`.

## Must not happen

- A played day, a streak or a saved distance changes.
- The map shows a land that can't be sailed to.
- A land other than Pandan Bay and Mangosteen Night is on both ways round.

## Order

1. Seven questions, in the session that is rewriting the question rules, before it makes the year of days.
2. The planet and the rafts.
3. West's five lands. Parts 2 and 3 are released together.

## Left to the builder

How the code is split up, the exact timing of the pull back, and the second and third place in each new land.
