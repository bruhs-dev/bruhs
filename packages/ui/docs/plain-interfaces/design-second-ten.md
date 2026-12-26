# Plain interfaces: ten more

**Status:** Done · **Written:** 2026-12-25 · Release 0.14.0

[design.md](design.md) wrote the first ten rules for an interface that doesn't look machine-made. These are ten more. The theme shipped two of the habits itself: a glow, and a small uppercase label to set above a heading.

## The rules and where each one lives

| Rule | Before | Now |
|---|---|---|
| No glows or gradients | `--shadow-bloom` was a glow, for focus. Nothing on gradients | Section 6: Flat color. The variable is gone. Lint rule `glow` |
| Emoji are not icons | Nothing | Section 11. Lint rule `emoji`, which names the icon to use |
| No fake live dots | "Loop nothing else" | Section 10.11: a dot is for what is happening now |
| No eyebrow labels | `text-eyebrow`, and the guide's own 404 used it | Section 5: Above a heading. The role is gone. Lint rule `eyebrow` |
| Fix the scroll bar | Drawn by the theme, and not in the guide | Section 12: Scroll bars, and `scrollbar-gutter-stable` in the compiled file. A palette's list holds its bar's room |
| Buttons name the action | One line | Section 10.1, with a table. Lint rule `button` |
| Fewer font sizes | Nothing | Section 5: Three sizes. `prose-sm` has three, from six. A test holds the guide's examples to it |
| No unusual characters | Bullets and dashes | Section 17: Plain characters, with what to write in their place. Lint rule `character` |
| Don't invent numbers | Nothing | Section 17: Numbers and dates |
| Reuse components | Said in four places | The opening of section 10, with a table |

## Approaches

| | A. The guide only | B. Guide, fixes, lint and the site | C. A page of its own |
|---|---|---|---|
| Trade-off | Quick, but the theme goes on shipping a glow and an eyebrow | More to build, and two names leave the theme | Easy to find once, then drifts from the components |

**Chosen: B**, as for the first ten.

## Calls made

- **The glow and the eyebrow are removed, not discouraged.** A class that exists gets used. The linter names each one and says what to do instead, since a name the theme lacks draws nothing and says nothing.
- **`duration-bloom` and `ease-bloom` stay.** They are a length and a curve, and no glow.
- **A neutral that fades to nothing passes `glow`.** It keeps words readable over a picture. So do hard-edged bands, dots and stripes, and any gradient in a mask.
- **`Continue` passes `button`.** It is the true name of a step that leads to the next one.
- **Curly quotes and apostrophes pass `character`.** They are correct type, and two apps use them.
- **An app with a voice of its own skips `character`.** The rule is for the interface text of an app in this theme.
- **The guide's examples are linted by a test.** Agents copy them, so they keep every rule the linter checks.
- **The guide may be 116,000 bytes,** from 112,000. The finer points of long text moved to `guide/type-details.md` first.
- **The Mac gets the same.** The native linter has four of the rules, and `.bruhsScrollers()` now works where people put it: on a `ScrollView` itself, or on a `Form`.
- **The card for a shared link keeps its place for a line above the name, empty.** Taking the field away would mark every app's card as out of date for no change anyone could see.

## Not doing

- Linting what needs judgment: whether a dot is live, whether a number is true, how many sizes one screen shows.
- Rewriting the apps. An app changes where a name it used is gone, or where a new lint rule fails.
