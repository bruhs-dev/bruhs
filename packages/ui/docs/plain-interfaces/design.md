# Plain interfaces

**Status:** Approved by Bryant on 2026-12-24 ("Address all") · **Updated:** 2026-12-24 · Release 0.11.0

Ten habits make an interface look machine-made. The guide was silent on some and broke two itself. This release writes a rule for each, fixes the theme's own examples, and ships what a rule needs before anyone can keep it.

## The rules and where each one lives

| Rule | Before | Now |
|---|---|---|
| No colored left borders | `prose` drew a persimmon bar beside a quote, and the linter passed one on a card | Section 14, a neutral bar on quotes, and a lint rule named `edge` |
| Delete extra text | "Use the fewest words" | Section 10.13: no help text that repeats its label |
| Never nest modals | Nothing | Section 10.4: one dialog at a time, and what to do instead |
| Write plain copy | Buttons and errors only | Section 17: a heading names the thing, with a table of examples |
| Critique it, then delete more | Nothing | Section 22: Before you ship |
| Badges are for exceptions | The guide's own tables put a badge on every row | Section 10.11, and the tables redrawn |
| No layout shift | Fonts only | Section 10.24: hold the room for a picture and for late content |
| Make the full row clickable | `table-hover` lit a row that opened nothing | `list-row` and `row-link` |
| Study real apps | Nothing | Section 22: Before you ship |
| Use one skeleton | "Where the shape is known" | Section 10.24: one skeleton, in the shape of what comes |

## Not doing

- Linting the rules that need judgment, such as whether a badge is an exception.
- A page of its own for the ten rules. Each sits beside the component it is about, where someone building that component reads it.
- Restyling an app. A `prose` quote is the one thing that changes in an app that updates.

## Approaches

| | A. The guide only | B. Guide, fixes, lint and classes | C. A separate page |
|---|---|---|---|
| Trade-off | Quick, but the theme's own examples still break the rules | More to build | Easy to find once, then drifts from the components |

**Chosen: B.**

## The two classes

**`list-row`** is one row of a list that opens something. It goes on the link or the button itself, so the whole row is the target. It is `menu-item` at the size of a list: 12px of padding at the sides and 10px above and below, 44px tall at least under a finger. It takes the plain fill under the pointer. `aria-current` or `aria-pressed="true"` gives it the selection tint.

**`row-link`** goes on the link inside a table row and stretches it over the whole row. A `tr` can't be a link, and Safari ignored `position: relative` on a `tr` for years, so the usual recipe there made one link cover the page. This one stretches sideways from its own cell, and `contain: paint` clips it to the table. Checked in Chrome, Firefox and the system's WebKit on 2026-12-24. Other controls in the row stay above it by themselves.

## The lint rule

`edge` fails a side border in a fruit, the accent, danger, a status or a tone, written as classes, as CSS or as an inline style, and an inset shadow that draws the same bar. A neutral divider passes. So does a corner, which has a top or a bottom border too, and a border as wide all round. The rule reads one class list, one call that joins classes, or one block of CSS at a time. A bar whose width is in one and whose color is in another gets past it.

## Calls made while building

- The quote keeps a bar, in the neutral ring at its strongest step. A quote needs a mark, and a neutral one doesn't compete with the accent.
- Pith's web page showed a "Bulk" badge on every scan. It now shows a badge only for the slower engine.
