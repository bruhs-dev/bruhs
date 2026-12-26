# Type details

What Monaspace draws, how it slants, which symbols it joins, and what shows before it loads.

## Characters

Monaspace draws Latin, Greek, Cyrillic and Vietnamese, with arrows, math signs, box lines and blocks.

The fonts come in two folders. The five files in `fonts/` hold the characters most pages use. The five in `fonts/extended/` hold the rest, and a page fetches one only when it shows a character from it. Serve both folders.

An extended file weighs 445 to 796 KB. The browser fetches it once and keeps it. Greek, Cyrillic and box lines are in it. So are some everyday marks: the check mark `✓`, the filled circle `●`, the star `★`, and the shift and return signs `⇧` `↵`. One of them on a page brings the whole file.

Emoji stay with the system's emoji font. A sign that can be written as an emoji stays with the system too, such as the warning sign, with a variation selector after it or without. Chinese, Japanese and Korean stay with the system's font.

## Italics

Write `<em>`, or add `italic`. The text takes Monaspace's own slant, 11 degrees, with the letter shapes drawn for it. Add `not-italic` to stand text upright inside emphasis.

`<i>`, `<cite>`, `<dfn>`, `<var>` and `<address>` slant the same way. Weight and width still come from `font-semibold` and the like.

Text a highlighter sets italic with an inline style takes the slant too.

The browser never fakes a slant. A font with no italic of its own stays upright. So does Monaspace under `font-style: italic` written in a stylesheet of your own: add `italic` to the element, or set `font-variation-settings: "slnt" -11` beside it.

Leave `font-variation-settings` to the theme anywhere else. The slant is set there, and a value of your own replaces it.

## Joined symbols

Monaspace can draw a run of symbols as one, for code. It has nine sets. All are off until a class asks.

| Class | Set | Joins |
|-------|-----|-------|
| `font-ss01` | Equal symbols | `!=` `===` `=~` |
| `font-ss02` | Comparisons | `>=` `<=` |
| `font-ss03` | Arrows | `->` `<-` `-->` |
| `font-ss04` | HTML tags | `</` `/>` |
| `font-ss05` | F# shapes | `\|>` `<\|` |
| `font-ss06` | Markdown strings | `###` `+++` |
| `font-ss07` | Centered colon | `::` `:=` |
| `font-ss08` | Centered period | `..=` `..<` |
| `font-ss09` | Double arrows | `=>` `<=>` |

Add `font-ligatures` for all nine. Add `font-ligatures-none` to turn them off inside an element that turned them on.

The classes add up. Two on one element give both sets, and a class on a child keeps what its parent set. A class on a block reaches the code inside it.

```html
<pre class="code-block font-ligatures"><code>const next = (a) => a !== b;</code></pre>
```

Leave `font-feature-settings` to the theme, as with the slant.

## Inside long text

A word too long for its line breaks, in a heading as in a paragraph.

A block inside a list item or a quote, such as a code block under a step, keeps half the space the text's own blocks do.

A utility on an element inside wins over `prose`, with one exception: a code block's ground is always the theme's, whatever a highlighter writes on it. Keep a highlighter's own stylesheet in a layer, or its rules outrank the spacing here.

## Before the font loads

Monaspace is wider than the monospace fonts systems carry. Until it loads, the theme shows a system font resized to Monaspace's width and line height. Text keeps its line breaks when Monaspace arrives. There is nothing to set: every text role ends in the stand-ins, and so does a family class such as `font-krypton`.

Safari resizes the width and not the height. There the lines hold and the text shifts by a pixel. Safari before 17 resizes neither and shows the system font as it is.

End a font stack of your own in the same stand-ins.

```css
font-family: var(--font-neon), var(--font-fallback);
```

A character no Monaspace file has, such as a key sign, is drawn by the stand-in at Monaspace's width.
