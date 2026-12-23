# Longidude: boats for ratings, and one way to share

2026-12-23. Status: approved and built the same day, and folded into [`../design.md`](../design.md).

## Why

The person asked for a better share experience, and for ratings worth revisiting, perhaps with an icon each as Krillion has. Looking into it found three things:

- Perfect, Excellent, Great, OK and Weak are Wonderhop's own five names. The game may mirror Wonderhop's system, and never its wording.
- Ratings going west say little. Simulated players who think of three well-known answers and give the best get one of the top two about 70% of the time, against 45% going east.
- What gets shared looks like any Wordle clone. It never names the land reached, the picture is small on a phone, and on a computer it only downloads.

Success is a result people want to post, that others can tell is Longidude before they read a word.

## Decided by the person

- Each rating is a boat, set A in [`../sketches/11-share.html`](../sketches/11-share.html), and not the Bruh's reactions.

Everything else here is proposed, and approving this approves it.

## Approaches considered

| Part | Options | Choice |
|---|---|---|
| Icons | Boats, which fit the voyage and whose order is clear. The Bruh's faces, which are funnier but alike in a row | Boats, picked by the person |
| West's ratings | Higher cut-offs. Or counting ties as half, which spreads them a little more but changes every score, distance and map | Higher cut-offs |
| Sharing | One button that opens a preview. The two buttons there are now, improved. A link of its own for each result, with its own card, which needs many more pages or a server | One button with a preview |

## 1. Ratings

| Points | Name | Color, as now | In text |
|---|---|---|---|
| 100 | Rocket | durian | 🚀 |
| 90 to 99 | Speedboat | dragonfruit | 🚤 |
| 70 to 89 | Sailboat | blueberry | ⛵ |
| 50 to 69 | Canoe | pandan | 🛶 |
| 1 to 49 | Driftwood | rambutan | 🪵 |
| No answer | Anchor | mangosteen | ⚓ |

- Points, distances, streaks and the map don't change. Only the name an answer gets does.
- In the same simulation the top two come to about 52% going west and 28% going east. That is an estimate. Real players may differ, so look again after the trial.
- A finished voyage that is opened again shows the new names, worked out from its saved points.
- The answer card still lists one known answer for each rating. About a fifth of the questions going east have no well-known Speedboat, and that row is left out, as happens now.
- "Skipped" and "Time's up" stay as the headings when there was no answer. The anchor stands beside them.

## 2. The icons

- 16 pixels square, in theme colors, drawn from rows of letters as the fruit is. The sketch has a first version of all six, and driftwood was drawn again.
- They are shown at whole multiples of 16.
- They stand on the answer card's heading and rows, on the end screen's list and in the picture. The pips at the top stay plain colors, being too small for them.
- The name is always beside the icon in the game, so nothing depends on telling the boats apart. Screen readers get the name and skip the icon.
- They show without WebGL.

## 3. The text

```
Longidude 12
102° east, Persimmon Canyon
🚤🚀⚓⛵🛶🪵⛵
bruhs.io/longidude
```

- One pair of lines for each voyage finished that day, as now.
- A voyage that went nowhere reads "0° west, Pandan Bay".
- It never gives a word away.

## 4. The picture

- 1080 by 1350, which fills a phone's chat or feed.
- The land's name is the title, over the bearing and the points. Below is the real scene where the voyage ended, with blank sails in the ratings' colors.
- Under the scene is a dark strip with the icons in order, the day, the address and the Bruh.
- It shows the voyage on the screen, not both. Six icons on days 1 to 7 are centered.
- Every land's name has to fit, both ways round.

## 5. Sharing it

The end screen has one Share button where Share and Picture are now. It opens a panel with the picture, the text under it, and the buttons:

| Where | Buttons |
|---|---|
| Phones and tablets | Share, which sends the picture and the text together. Copy text |
| Computers | Copy picture, Copy text, Save picture |

- The picture is made when the panel opens. A browser only lets a page share or copy straight after a press, so it has to be ready before then. Until it is, its space is held and the text can already be copied.
- A device that can't share files shares the text alone. A browser that can't copy pictures leaves that button out.
- A button says "Copied" once it has worked. If copying fails, the text can be selected by hand, as now.
- If the picture can't be made, as without WebGL, the panel says so and offers the text.
- Shutting the phone's share sheet without sending is not an error.

## Must not happen

- A played day's points, a streak or a distance changes.
- A shared result gives away an answer.
- The game stutters because the picture is being made. Nothing is made before Share is pressed.

## Not in this

- Stories and other shapes, answers in the picture, both voyages in one picture, a link with its own card, and challenges to a friend. Each can come later without undoing this.

## Left to the builder

- Where the files go, the panel's layout within the game's own style, and the drawing of the icons.

## Checks

- Tests for where the ratings meet, the ladder, and the share text for one voyage, two, none sailed and a six-question day.
- The picture for all twelve lands, both ways, looked at by eye.
- The panel at 320 by 300 pixels, on a computer, from a keyboard, and without WebGL.
- **On a real iPhone and an Android phone, by the person:** Share into the chat apps they use. Some apps may keep the picture and drop the text. If that happens, "Copy text" is still there, and the picture has the address in it.
