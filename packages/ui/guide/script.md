# The script

`@bruhs/theme/script` is one file with no dependencies, and it is optional: nothing in the stylesheet needs it. A page loads it once. It listens on `document`, so it works on markup that arrives later and goes on working when a router swaps the page.

It acts on the markup the table below names, wherever that is on the page: any tab list, menu or list, by its role, and whatever carries one of its attributes. On a page with none of that, loading it changes nothing. To keep it off something another library runs, such as a menu of that library's own, put `data-bruhs="off"` on that element or on one around it.

## What it does

| It does | For |
|---|---|
| Chooses a tab on a press or an arrow key, and shows its panel | `[role="tablist"]` |
| Moves focus with Up, Down, Home and End, and jumps to a row by its first letter | `[role="menu"]` and `[role="listbox"]` |
| Places a popover menu under its button, where the browser can't | `[popover]` that carries `popover`, opened by `popovertarget` |
| Filters a palette's rows by what is typed, hides a group with nothing left, and says when nothing matches | `dialog.palette[data-filter]`. A row's own words and its `data-keywords` are searched. |
| Moves through a palette with Up and Down, presses the marked row on Enter, and marks the row under the pointer | `dialog.palette`. A row marked `data-keep-open` leaves it open. |
| Opens and closes a palette on Command K or Control K | `dialog.palette[data-hotkey="k"]` |
| Closes a dialog on a press outside it, where the browser doesn't | `dialog[closedby="any"]` |
| Shows a checkbox as partly chosen | `input[data-indeterminate]` |
| Makes a toast, and queues it | `toast()` |
| Waits for something to leave | `leave()` |
| Opens the menu of what else a palette's row can do | `[role="option"][data-actions]` in a `dialog.palette`. It names the menu's `id`. Add `aria-haspopup="menu"` to open it on tap and `data-run` to a menu item that runs the row. |
| Copies text, says "Copied" on the button, and says when it couldn't | `[data-copy-text]` and `[data-copy-from]` |
| Copies text the app has, or a promise of it | `copy()` |
| Asks on the first press of a button and lets the second through | `.confirm-button` |
| Marks a drop area while a file is over it | `.drop-area` |
| Puts away a tooltip on Escape | `.tooltip`, inside the element that shows it |

The three functions are an app's to call:

```js
import { copy, leave, toast } from "@bruhs/theme/script";

const sent = toast("Message deleted", { icon: "icon-trash", action: { label: "Undo", run: restore } });
sent.dismiss();

toast("Couldn't save the scan", { tone: "tone-critical", icon: "icon-warning-circle" });

await leave(row);
row.remove();

if (await copy(link)) note.textContent = "Copied";
```

`copy()` gives back whether it copied, and `false` when there is no text. Pass the button after the text, as in `copy(text, button)`, and it shows how it went as section 10.30 of the guide says. Text that has to be fetched goes in as a promise, inside the press: Safari refuses a copy that waited for something first.

`toast()` is section 10.26 of the guide. `leave()` sets `data-leaving` on an element and waits for its animations to end, and no longer than they last. With nothing to play, as for someone who asked for reduced motion, it is over at once.

The script keeps its state in the page. It reads and writes attributes: `aria-selected`, `aria-expanded`, `aria-activedescendant`, `tabindex`, `hidden`, `data-leaving`, `data-copied`, `data-asking`, `data-drag` and `data-tooltip-off`. It also gives a palette's row an `id` when it has none, makes a `toaster` a popover, writes inline styles on a popover it places and on a toast it moves, and adds a line to the page for a moment that only a screen reader reads. After it changes a choice it fires `bruhs:select` on the tab list or on the palette's list, with the chosen item as `detail.item`.

It works beside a framework, because it never renders. A framework that owns a choice handles the press itself and renders the same attributes the script would have written, which the script then leaves alone. To refuse a press, call `preventDefault()` on it. The script never draws a component, holds an app's data, fetches, or styles anything.

## How to load it

In an app with a bundler, import it once, anywhere that runs in the browser:

```js
import "@bruhs/theme/script";
```

For plain HTML, serve `dist/bruhs.js` at `/bruhs/bruhs.js`.

```html
<script type="module" src="/bruhs/bruhs.js"></script>
```

There is no global. A page with no build calls `toast()` from a module of its own that imports the same file:

```html
<script type="module">
  import { toast } from "/bruhs/bruhs.js";

  toast("Link copied");
</script>
```

It is plain JavaScript with its types beside it, so nothing has to compile it. Importing it on a server does nothing, and importing it twice adds its listeners once. `dist/bruhs.js` is held to 8 KB compressed.

## The keys

| In | Keys | What they do |
|---|---|---|
| Tabs | Left, Right, Home, End | Choose the tab before, the tab after, the first or the last, and move focus to it. Left and Right go round at each end, and change places in a list that reads right to left. A tab that can't be chosen is passed over. |
| A menu or a list | Down, Up, Home, End, a letter | Move focus among the rows that can be used. A letter goes to the next row that starts with it. Tab or Shift+Tab closes a popover menu. In a field, Down and Up go to the rows. |
| A command palette | Down, Up, Enter, Right, Command K or Control K | Down and Up move the mark and go round at each end. Enter in the field presses the marked row. Command K or Control K opens and closes a palette that carries `data-hotkey="k"`. Right opens the marked row's actions and Left goes back. Tap a row marked with a menu to open its actions. |
| Toasts | F8 | Moves focus to the newest toast's button, or to the toasts' corner when no toast has one. F8 again goes back. |

Escape closes a menu, a dialog and a palette, and gives focus back to what opened it. That is the browser's own doing, as Enter and Space on a button are. Escape also puts away a tooltip and takes back a confirm button's question, which is the script's doing.

## Without it

| Piece | Without the script |
|---|---|
| Every class that is not below | Whole. It never uses the script. |
| A partly chosen checkbox | Shows unchecked, unless the app sets `indeterminate` itself |
| Tabs | Every panel shows, if `hidden` was left off. Tabs that are pages are whole. |
| A menu on `[popover]` | Opens, closes on Escape or a press outside, and gives focus back. Tab moves through its rows, where the arrows would. Where the browser can't place it, it opens in the middle of the window. |
| A dialog with `closedby="any"` | Closes on a press outside it where the browser does that itself, and on Escape and its own buttons everywhere |
| Toast | None can be made. One written into the page shows, and stays. |
| Tooltip | Shows and hides with the pointer and focus. Escape doesn't put it away. |
| Copy button | Does nothing. Show it once the script has loaded. |
| Confirm button | Goes ahead on the first press. Render it once the script has loaded. |
| Drop area | Takes a file by a press, a key or a drop. It isn't marked while a file is over it. |
| Command palette | Opens when the app calls `showModal()`. The arrows and Enter do nothing, and nothing is filtered. Its rows are out of the keyboard's reach while they carry `tabindex="-1"`: leave that off and Tab moves through them. Every command must also be reachable some other way, which it should be anyway. |
