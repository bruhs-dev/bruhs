# The dock and the streak

2026-12-23. Approved in conversation the same day.

## Why

The Bruh already sits on a raft when the game opens, and WEST and EAST are two more rafts lower down, so choosing one means nothing in the picture. The owner wants the Bruh to jump onto the raft that's picked, with both moved up. "Day 2, streak 1" also reads as two scores. The day is the puzzle's number, the same for everyone, and isn't the player's.

## The dock

- The start screen is always Pandan Bay. The Bruh waits on a small jetty in the middle, with WEST moored on its left and EAST on its right, on the line the raft sails on. Each has an empty seat next to the jetty.
- Pressing one makes the Bruh crouch, leap and land on that seat. The raft dips and splashes, and the voyage begins.
- It is the raft that's played on, in the same pixels and the same place on the screen. The letters of WEST or EAST go to pieces to clear the deck for the first word, as a finished word does.
- A new voyage's picture then only slides along, east or west: Pandan Bay is one place, and going west the scenery is only the other way round from the second land on. Wherever a voyage under way has got to, the new picture comes in behind the raft as it does today.
- The jump takes about half a second more than setting out does now. The keyboard comes up on the press, typing works at once and the clock waits.
- A voyage under way is continued with the same jump and has "Question 3 of 7" under its raft. A finished one has furled sails and how far it got, and opens its result with no jump.
- Hover and focus fill the sails, as now. The rafts stay real buttons with the same spoken names.
- With reduced motion there's no jump. Without WebGL the two ways are written out, as now.

## The streak

- Between Map and Past days stands a small lantern with the number of days beside it, and no words. Screen readers hear "3 day streak".
- The lantern is dark until a voyage is finished today, and then it's lit with a flame in it.
- With no streak there's nothing there. Once both voyages are done, "Next voyages in 5:12:33" stands under it.
- The day's number leaves the start screen. A past day is titled with its date, "December 22", in place of "Day 1".
- "Longidude 2" stays in the text and picture that are shared, where it shows friends played the same puzzle.

## Doesn't change

Points, distances, saves, how a streak is counted, the result card, and going straight from one voyage's result to the other.

## Approaches

1. **Draw the rafts in the sea scene (picked).** One size of pixel, real water and reflections, and no swap as the voyage begins. More work in `voyage.ts`.
2. Move today's buttons up and animate a Bruh over them. Quicker, but their pixels are bigger than the scene's, and the raft visibly changes for another one.

## Must hold

- It works at 320 by 300, on a phone with its keyboard coming up during the jump, and from a keyboard alone.
- Pixel art only, in theme colors by name. No separators or arrows in the words, and each fact once per screen.
- A push to main ships the game, so that waits for the owner's OK.
