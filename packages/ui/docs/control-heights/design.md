# Control heights and one left edge

**Status:** Done · **Written:** 2026-12-26 · Release 0.15.0

The theme's spacing was already on one grid. The controls that stand in a row were not, and neither was the left edge of a page built from the guide. Bryant asked whether the system is mathematical, and approved the fix after seeing it before and after.

## What was off

| Where | Before | Now |
|---|---|---|
| A field or a select, a segmented control, a button, an icon button in one row | 41.6, 41, 37 and 32px | 40px |
| The small ones | 30 and 32px | 32px |
| A field and a segmented control under a finger | 44 and 52px | 44px |
| A filled button | Painted 1px larger on every side | Painted in its own box |
| A row or a button with a badge in it | 5px taller than the next | As tall as the next |
| A toast with a button and one without | 42 and 40px | 44px |
| The words of the header, a breadcrumb and a table against the page's | 8, 6 and 12px apart | On one line |
| A plain table in long text against the text | 14px in | On one line |
| A command palette's field and its keys against its rows | 4px apart | On one line |

The heights came from padding and a line height, and a line height is a ratio: 1.6 of 16px is 25.6. Three controls with sensible padding came to three heights, and an icon button to a fourth, since an icon is shorter than a line of words.

## Approaches

| | A. Two least heights | B. Padding and line heights that add up | C. Fixed heights |
|---|---|---|---|
| Trade-off | One declaration for each control, and words, an icon and a key cap all come out right | No new idea, but every icon, key cap and font size has to add up again | Exact, but cuts words off for a person who reads at a larger size |

**Chosen: A.** Padding and a line height still give each control its shape, and come to its least height or a little under. The browser sets the words in the middle of what is left.

## Calls made

- **40 and 32, and not 36 and 28.** A button grows by 3px and a field shrinks by under 2, so a page keeps its length. 36 would have taken nearly 6px off every field.
- **`btn-icon` is 40px, from 32.** It is the one large change. Beside a button it has to be as tall, and beside a small one it takes `btn-sm`, which keeps it at 32.
- **The least height is on `segmented` and not on its items,** so items that hold only an icon stretch to it.
- **Words that stand beside each other have one line height.** Chrome rounds the room over a line down to a whole pixel, so two lines of different heights can round apart. A first version gave a segmented control a line of 20px beside a button's 21, and its words stood 1px higher.
- **Under a finger a segmented control is as tall as a field, 44px.** It was 52, since each of its items was 44 inside 4px of padding. Now an item is 36 and takes that padding for its room, so a press anywhere in the 44 still meets one. Fields stay 44 and buttons 40 with room around them, so those two differ by 4px on a phone.
- **A badge gives back its 5px only where it is set straight in a row, a control or a cell.** Deeper down it may stand in a box that wraps, or in a name that is cut to its line. Two badges would lie over each other there, and one would lose its edge. A cell with a second badge, a second line or a button of words keeps the badge's height for the same reason. No rule can see bare words wrap after a badge, so there it takes `my-0` by hand. One that a page places itself, as a count on a button's corner, takes no room, and stays where it was put.
- **An icon beside words has 2px less padding outside it,** at both sizes. That is `pl-2.5` on a `btn` and `pl-2` on a `btn-sm`, by hand, since no rule can see whether bare words come before an icon or after it.
- **Setting back is written in the markup.** `-mx-3` on a list or a table's box, `-ml-1.5` on a breadcrumb's `nav`. A class that did it alone would hang out of a panel with no padding.

## Kept by

- `tests/styles.test.ts`: the two heights by name, and no edge drawn outside a control.
- `tests/guide.test.ts`: the guide's own markup starts on one left edge.
- `apps/design/tests/browser/classes.test.mjs` and `touch.test.mjs`: every kind of control, measured in Chrome with a mouse and a finger, and whether the words in two of them are level.
- `apps/design/tests/browser/edges.test.mjs`: the site's header, sidebar, bar of keys and pages start on one line. `built.test.mjs`: every table, list and breadcrumb on the site is set back, and every button has 2px less room beside an icon.

## Not doing

- **A small segmented control.** The site makes its own with `min-h-8`. It is a new class, and nobody has asked for one.
- **The apps' own controls.** In Pith's web app the padding beside a button's icon changed, and the row over the map starts where the map does. Nothing else did.
