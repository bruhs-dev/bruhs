# Showing work

Classes for work that takes steps, needs its details in view or asks before it goes on. The Approvals pattern puts them together.

## Steps

Use `steps` for work in several parts, such as an import, a setup or a run of jobs. Each `step` says how it stands with `data-state`, and the class draws the mark.

```html
<ol role="list" class="steps" aria-label="Import orders">
  <li class="step" data-state="done"><span>Read the file<span class="sr-only">, done</span></span><span class="step-note">1,284 rows</span></li>
  <li class="step" data-state="running" aria-current="step"><span>Match customers<span class="sr-only">, running</span></span><span class="step-note">412 matched</span></li>
  <li class="step" data-state="waiting"><span>Save the orders<span class="sr-only">, waiting</span></span></li>
</ol>
```

| `data-state` | The mark | Use it when |
|---|---|---|
| `waiting` | A ring | It has not started |
| `running` | A spinner | It is under way now |
| `asking` | A shield | It needs the person before it can go on |
| `done` | A check | It finished |
| `failed` | A cross | It stopped and didn't finish |
| `skipped` | A dash | It won't run |

Say the state in words as well, in an `sr-only` span after the name. Put `aria-current="step"` on the step that is running.

End the row with what came of it, in `step-note`: "12 pages read" says more than "Done". On a failure say what went wrong, and put a small button such as "Try again" in place of the note.

Keep every step in view from the start, so people can see how much is left. Change a step's state where it stands and never reorder the list. Announce the end of the work, or a step that needs someone, in one `role="status"` line and not on every change.

For a length you can measure, use `progress`. For steps people go through themselves, see the Onboarding pattern.

## Split meter

Use `meter-split` for one whole made of a few parts, such as what fills a disk. Each part takes a `--part`, its percentage of the whole, and a tone. What is left over shows as the track.

```html
<div class="meter-split" aria-hidden="true">
  <span class="tone-persimmon" style="--part: 42%"></span>
  <span class="tone-blueberry" style="--part: 23%"></span>
  <span class="tone-pandan" style="--part: 11%"></span>
</div>
<ul role="list" class="mt-3 flex flex-col gap-2 text-body-sm">
  <li class="flex items-center gap-2"><span class="tone-persimmon size-2.5 rounded-seed bg-(--tone-ink)"></span><span class="flex-1">Photos</span><span class="text-fg-secondary tabular-nums">418 GB</span></li>
  <li class="flex items-center gap-2"><span class="tone-blueberry size-2.5 rounded-seed bg-(--tone-ink)"></span><span class="flex-1">Apps</span><span class="text-fg-secondary tabular-nums">229 GB</span></li>
  <li class="flex items-center gap-2"><span class="tone-pandan size-2.5 rounded-seed bg-(--tone-ink)"></span><span class="flex-1">Music</span><span class="text-fg-secondary tabular-nums">109 GB</span></li>
</ul>
```

The list holds the names and the numbers, so the bar is hidden from a screen reader. Never show the bar without it. Put both in the same order, largest first, and gather the small ones into "Other". A single value is a `meter`.

## Facts

Use `facts` on a `dl` for a few details of one thing: an order, a payment, what a button is about to do.

```html
<dl class="facts">
  <dt>Customer</dt>
  <dd>Mai Le</dd>
  <dt>Card</dt>
  <dd>Visa ending 4242</dd>
  <dt>Reason</dt>
  <dd>Charged twice for order 1284</dd>
</dl>
```

Put the detail people check first at the top. Leave out a row with nothing in it. Several things with the same details are a `table`.

## Confirm button

Use `confirm-button` beside `btn` for a small action that can't be taken back and needs no explaining, such as stopping an import. The first press asks in place and the second goes ahead.

```html
<button type="button" class="btn btn-ghost btn-sm confirm-button">
  <span class="confirm-idle">Stop import</span>
  <span class="confirm-ask">Stop import?</span>
</button>
```

The theme's script holds the first press back, so your click handler hears only the second. Both faces share one place, and the button never changes size. Escape, a press elsewhere, focus moving on or ten seconds take the question back. A keyboard's focus on the button keeps it. A double press or a held key never counts as the answer.

Without the script the first press goes ahead. Render the button once the script has loaded, or check again on the server.

| The action | Ask with |
|---|---|
| Can be undone | Nothing. Do it and offer Undo |
| Can't be undone, and its name says it all | `confirm-button` |
| Can't be undone, and people need to know what they lose | A `dialog` |

## Drop area

Put `drop-area` on a `label` around a file input. The input covers the whole area, so a press, the keyboard and a dropped file all work without a script.

```html
<label class="drop-area">
  <span class="icon-cloud-arrow-up/24 text-fg-secondary"></span>
  <span class="text-label">Choose a receipt or drop it here</span>
  <span class="field-help">PDF, PNG or JPEG up to 5 MB</span>
  <input type="file" name="receipt" accept="application/pdf,image/png,image/jpeg" />
</label>
```

Say the kinds and the size before someone chooses. The browser doesn't check `accept` on a dropped file, so check its type and size yourself and say what to choose instead. Set `aria-invalid` on the input for a file you refuse.

With the theme's script the area is marked `data-drag` while a file is over it. An area with buttons of its own is a `div`, and your code handles the drop. The File uploads pattern covers what comes next.
