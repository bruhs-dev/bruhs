# App pieces: design

**Status:** Approved by Bryant · **Written:** 2026-12-24 · **Ships as:** `@bruhs/theme` 0.12.0

Linear, Vercel and Raycast were compared with Bruhs. This takes what they do well and our own apps already built by hand.

| Piece | Where Bruhs stands | What this adds |
|---|---|---|
| Sidebar | The design site draws its own, and marks the page with a colored bar down its side, which 0.11.0 rules out | `sidebar`, `sidebar-heading`, `sidebar-item` |
| Copy button | Three versions: the design site, Longidude and the bruhs-ai site | `copy-button`, and `copy()` in the script |
| Key hints | `palette-keys` in a palette, and a key bar of the site's own | `key-hints`, for any place |
| Every action of a row | A palette runs one action a row | `data-actions` on a row names a menu, opened with the Right arrow |
| When to show a wait | The guide says what to show and not when | `show-late`, and a rule |
| Changes and addresses | Nothing | Rules: show a likely change at once, and keep a view in the address |

## Not doing

- Settings rows, filter bars and a bar for many chosen rows. No web app of ours needs one yet.
- Longidude's share keys. They are pixel art, copy a picture as well as text, and select the words when a copy fails. The shared button would take that away.
- The bruhs-ai site. It is another repository and builds from the published package, so it can move once 0.12.0 is on npm.

## The pieces

**Sidebar.** It is quieter than what it leads to: secondary text on the canvas, with no fill of its own. The current page is marked by `aria-current` and takes a neutral fill, the full text color and medium weight. The mark is neutral, and not the selection tint, because it is on show the whole time. Monaspace is as wide in medium, so nothing moves. Forced colors draw a frame.

**Copy button.** Both of its faces, Copy and Copied, sit in one grid cell, so the button is as wide as the longer one and never changes size. The script copies `data-copy-text`, or the words of the element `data-copy-from` names. It marks the button `data-copied` for a moment and says "Copied" to a screen reader, inside the open dialog if there is one. When the browser refuses, it selects the words where they are on the page and says so in a toast. `bruhs:copy` tells the app, which can refuse the words and say its own. `copy()` takes text, or a promise of it: Safari refuses a write that waited for a fetch, and takes one that holds the promise.

**Key hints.** The palette's line of keys under a name that fits anywhere. It shows only where there is a fine pointer. Two caps side by side sit closer, so a combination needs no wrapper.

**Actions.** The Right arrow, with the caret at the end of the field, opens the marked row's menu under it. Left or Escape goes back. The Right arrow does nothing else there, and Command K already closes the palette. The menu may be one for every row: `bruhs:actions` fires first, so an app fills it.

**Waiting.** `show-late` keeps something out of sight for 200ms and holds its room. Most waits are over by then. What has appeared stays 300ms at least, which is the app's to do.

## Calls made

- The site's search uses the actions menu, so a token's row copies in any format without leaving the search.
- The script is held to 7 KB compressed, where it was 6. Copying and a row's actions did not fit, and the changelog says so. It is 6.1 KB.
- Longidude is left as it is.
