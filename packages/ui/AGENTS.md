# Bruhs design system guide

Bruhs is a personal design system by [bnle.me](https://bnle.me). Use Bruhs with Tailwind v4 or plain HTML. Start with the [short agent guide](https://design.bruhs.dev/agents.md) and follow only the topics you need.

| Section | Topics |
|---|---|
| 1 to 3 | Adoption, principles and color |
| 4 to 9 | Radius, type, elevation, motion, spacing and breakpoints |
| 10 and 11 | Components and icons |
| 12 to 16 | Document setup, accessibility, rules, opacity and states |
| 17 and 18 | Writing and verification |

**Patterns**

[Authentication](guide/authentication.md), [Onboarding](guide/onboarding.md), [Settings](guide/settings.md), [Search](guide/search.md), [Data management](guide/data-management.md), [File uploads](guide/file-uploads.md), [Destructive actions](guide/destructive-actions.md), [Approvals](guide/approvals.md)

**Implementation**

[Showing work](guide/work.md), [The script](guide/script.md), [Sound and haptics](guide/feedback.md), [Type details](guide/type-details.md), [Native apps](guide/native-apps.md)

**Brand**

[Brand assets](guide/brand-assets.md), [Dither](guide/dither.md), [Pixel art](guide/pixel-art.md), [Voxel art](guide/voxel-art.md), [Painterly 3D pixel art](guide/painterly-3d-pixel-art.md) (on request)

---

## Quick start

From an app in the Bruhs workspace, link the local theme.

```sh
pnpm add '@bruhs/theme@workspace:*'
```

For a separate project, run these commands from the Bruhs repository root.

```sh
pnpm --filter @bruhs/theme build
pnpm --dir packages/ui pack --out bruhs-theme.tgz
```

Copy `packages/ui/bruhs-theme.tgz` into the project and run `pnpm add ./bruhs-theme.tgz`.

```css
@import "tailwindcss";
@import "@bruhs/theme/styles/index.css";
```

```json
"scripts": {
  "dev": "bruhs-theme-fonts && vite",
  "build": "bruhs-theme-fonts && vite build",
  "check": "tsc && bruhs-theme-lint src"
}
```

`bruhs-theme-fonts` puts the fonts in `public/fonts/`. `bruhs-theme-lint` finds the values this guide doesn't allow, so run it after every change. Import `@bruhs/theme/script` once for the keys in tabs and menus, for toasts and for copying.

### A whole page

This template includes a sticky header, a mobile sidebar and a skip link.

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Orders</title>
    <link rel="preload" href="/fonts/MonaspaceNeonVariable.woff2" as="font" type="font/woff2" crossorigin />
    <link rel="stylesheet" href="/app.css" />
    <script type="module" src="/app.js"></script>
  </head>
  <body>
    <a href="#content" class="btn btn-primary sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-tooltip focus:px-3">Skip to the content</a>
    <div class="isolate flex min-h-dvh flex-col">
      <header class="sticky top-0 z-sticky flex h-14 items-center gap-2 border-b border-hairline bg-canvas px-3 md:px-5 lg:px-6">
        <button type="button" class="btn btn-ghost btn-icon lg:hidden" aria-label="Menu" aria-haspopup="dialog" onclick="places.showModal()"><span class="icon-list"></span></button>
        <a href="/" class="text-label text-fg">Shop</a>
      </header>
      <div class="flex flex-1">
        <nav class="sidebar hidden w-56 shrink-0 border-r border-hairline p-3 lg:flex" aria-label="Shop">
          <ul role="list">
            <li><a href="/orders" class="sidebar-item" aria-current="page">Orders</a></li>
            <li><a href="/products" class="sidebar-item">Products</a></li>
          </ul>
        </nav>
        <main id="content" tabindex="-1" class="flex min-w-0 flex-1 flex-col gap-6 p-6 outline-none md:p-8">
          <div class="flex items-center justify-between gap-4">
            <h1 class="text-h1">Orders</h1>
            <button type="button" class="btn btn-primary">Create order</button>
          </div>
          <ul role="list" class="-mx-3 flex flex-col">
            <li><a href="/orders/1284" class="list-row"><span class="min-w-0 flex-1 truncate">Antwerp to Bergen</span><span class="icon-caret-right text-fg-secondary"></span></a></li>
          </ul>
        </main>
      </div>
    </div>
    <dialog id="places" class="sheet" aria-label="Menu" closedby="any">
      <div class="flex flex-col gap-2 p-3">
        <nav class="sidebar" aria-label="Shop">
          <ul role="list">
            <li><a href="/orders" class="sidebar-item" aria-current="page">Orders</a></li>
            <li><a href="/products" class="sidebar-item">Products</a></li>
          </ul>
        </nav>
        <button type="button" class="btn btn-soft" onclick="places.close()">Close</button>
      </div>
    </dialog>
  </body>
</html>
```

See Page frame in section 12 for why each part is there.

### Ten rules

| Do | Not |
|---|---|
| Color by role: `bg-canvas`, `text-fg-secondary`, `border-hairline` | A hex value, or `gray-500` |
| Show depth with `surface-card` and the other surface classes | A drop shadow, a glow or a gradient |
| Set type with one role, such as `text-body-sm` or `text-h2`, and at most three sizes on a card | `text-sm`, `font-bold`, or a small label above a heading |
| Round with a fruit: `rounded-grape`, `rounded-lychee`, `rounded-orb` | `rounded-md`, `rounded-full` |
| Give a page or a dialog one `btn-primary` | Two filled buttons |
| Draw an icon with a class: `icon-copy`. Name its button with `aria-label` | An emoji, another icon set, or an icon in a tinted box |
| Make a whole row the target, with `list-row` or `row-link` | A "View" button on every row |
| Put a `badge` on the exception, and say every state in words | A badge on every row, a colored bar down one side, or a dot that is always live |
| Hold the room for what loads late, with `skeleton` and `show-late` | A page that jumps, or a spinner that flashes |
| Write short sentences in sentence case. Name the action on a button: "Send invite" | "Submit", a greeting, a dash or a bullet, or a number nobody measured |

### Every class

| For | Classes | See |
|---|---|---|
| Buttons | `btn`, with `btn-primary`, `btn-soft`, `btn-outline`, `btn-ghost`, `btn-danger` or `btn-soft-danger`, and `btn-sm` or `btn-icon` | 10.1 |
| Asking | `confirm-button`, `confirm-idle`, `confirm-ask` | [Showing work](guide/work.md) |
| Copying | `copy-button`, `copy-idle`, `copy-done` | 10.30 |
| Fields | `field`, `field-help`, `field-error`, `input`, `input-sm`, `input-group`, `input-group-sm`, `select`, `select-sm`, `range`, `drop-area` | 10.2, 10.13, 10.14, 10.32, [Showing work](guide/work.md) |
| Choices | `choice` around `checkbox`, `radio` or `toggle`. `segmented`, `segmented-item` | 10.7, 10.15 to 10.17 |
| Surfaces | `surface-panel`, `surface-card`, `surface-floating`, `surface-modal`, `surface-well`, `surface-interactive` | 6, 10.3 |
| Over the page | `dialog`, `sheet`, `popover`, `tooltip` | 10.4 to 10.6, 10.25 |
| Menus | `menu-item`, `menu-item-danger` | 10.5 |
| Command palette | `palette`, `palette-field`, `palette-list`, `palette-heading`, `palette-status`, `palette-keys` | 10.27 |
| Getting about | `sidebar`, `sidebar-heading`, `sidebar-item`, `tabs`, `tab`, `breadcrumb`, `link`, `link-quiet` | 10.12, 10.18, 10.19, 10.29 |
| Lists and tables | `list-row`, `table`, `table-hover`, `table-compact`, `row-link`, `disclosure`, `disclosure-group`, `facts` | 10.20, 10.21, 10.28, [Showing work](guide/work.md) |
| Status | `badge`, `badge-outline`, `avatar`, `avatar-sm`, `avatar-lg`, `alert`, `alert-title`, `toast`, `toaster`, `empty-state` | 10.10, 10.11, 10.22, 10.26, 10.34 |
| Waiting | `skeleton`, `spinner`, `show-late`, `progress`, `meter`, `steps`, `step`, `step-note`, `meter-split` | 10.9, 10.23, 10.24, 16, [Showing work](guide/work.md) |
| Code and keys | `code-block`, `code-inline`, `kbd`, `key-hints` | 10.8 |
| Long text | `prose`, `prose-sm` | 5 |
| Brand | `dither-rule`, `braille-meter` | [Dither](guide/dither.md) |

---

## 1. Adoption

### Option A: Tailwind v4 (preferred)

```css
/* your-app.css */
@import "tailwindcss";
@import "@bruhs/theme/styles/index.css";
```

Serve the fonts at `/fonts/`, where the theme loads them from. Run `bruhs-theme-fonts` before your dev server and your build. It copies the package's `dist/fonts/` into `public/fonts/`, with its `extended` folder, and replaces any file whose contents differ. See [Type details](guide/type-details.md).

The import sets the page colors and Monaspace Neon as the default font. It also sets the `font-mono` family and persimmon focus ring. See section 12 for document defaults.

Leave Tailwind's `prefix()` off. The roles read the palette as `--color-*`, which a prefix renames.

### Tokens without the components

A site with a look of its own imports `base.css` in place of `index.css`.

```css
@import "tailwindcss";
@import "@bruhs/theme/styles/base.css";
```

It gets the colors, the roles, the type, the utilities and the icons, and none of the classes in section 10. `index.css` is `base.css` and then those classes.

### Keep it in the vocabulary

Add `bruhs-theme-lint` to your `check` script. It checks the rules in section 14 and rejects raw values that bypass the tokens.

The linter reads classes, strings, `style` attributes, stylesheets and `<style>` blocks. A number written out in brackets, such as `rounded-[6px]` or `z-[999]`, fails as its class would. One that follows a variable, as in `rounded-[calc(var(--radius)-var(--padding))]`, passes. It doesn't read comments, and it leaves plain CSS such as `border-radius: 8px` to you. `bruhs-theme-lint --help` lists the flags and the rules.

Mark a local exception with a `bruhs-theme-ignore` comment, and explain in it why it is needed. At the end of a line of code it silences that line alone. On a line of its own it silences the next line of code. Use `--skip type,weight` when a project deliberately uses different type rules.

In an app that supports light, add `--light`. It adds the `neutral` rule, which sends raw `longan`, `rambutan` and `white` to a role, since a raw neutral is one tone in every appearance and so is wrong in one of them. Use `--ignore` with part of a path to leave out files that are dark on purpose.

### Option B: Compiled CSS

```html
<link rel="stylesheet" href="/bruhs/bruhs.css">
```

Copy `dist/bruhs.css`, `dist/fonts/` including `extended/`, and optionally `dist/bruhs.js` from the built theme into your public `/bruhs/` folder.

The stylesheet includes every theme class, the palette, the roles and a set of layout utilities. Display, flex, grid, gap, padding, width, order and text alignment also come with `sm:`, `md:`, `lg:` and `xl:`. Tints come at 5, 10, 15, 20, 30, 50 and 80. It has no arbitrary values beyond this guide's examples, and only two group variants, `group-hover:opacity-100` and `group-focus-visible:opacity-100`. For anything else, use Tailwind. It is 1.7 MB, about 150 KB compressed.

### The other commands

| Command | Writes |
|---|---|
| `bruhs-theme-fonts` | The fonts, into `public/fonts/` |
| `bruhs-theme-brand` | Favicons, app icons and the manifest |
| `bruhs-theme-tokens` | The tokens as Swift, React Native, TypeScript or JSON |
| `bruhs-theme-lint-native` | Nothing: it checks a Mac app's views |

Each answers `--help`. A flag it doesn't have ends it with exit code 2, and it writes nothing. An output's folder is made if it is missing.

### The script

`@bruhs/theme/script` is one optional file, under 8 KB compressed, with no dependencies. Nothing in the stylesheet needs it. It gives tabs, menus and a command palette their arrow keys, filters a palette, places a menu where the browser can't, and copies. It has three functions: `toast()`, `copy()` and `leave()`.

```js
import "@bruhs/theme/script";
```

Import it once, anywhere that runs in the browser. It works beside a framework, on markup that arrives later too. To keep it off something, put `data-bruhs="off"` on it. [The script](guide/script.md) has every key, attribute and event, and what each piece does without it.

### Browsers

Bruhs is whole from Chrome 111, Firefox 128 and Safari 16.4, which is where Tailwind v4 starts. A menu on `[popover]` needs Chrome 114, Firefox 125 or Safari 17. Before those the menu stays hidden, so offer its actions some other way if you support Safari 16.

What a newer browser adds, such as a tab's line that slides, is missing in an older one and nothing else changes.

---

## 2. Core philosophy

Give the main task the most space. Start with the working control or example. Keep the next action visible and let people open the details when they need them.

Use the theme's roles and classes. Give one action visual priority. Cut repeated headings, instructions that restate a control and decorative labels. Use bullets for real choices and badges for exceptions. Keep accessible names, useful limits and recovery steps.

Use Monaspace, warm surfaces and flat color. Reserve persimmon for actions, links, focus and selection. The same roles work in dark, light and increased contrast.

---

## 3. Color vocabulary

The palette has seven accent scales and two neutral scales, plus mascot colors. Each scale has 11 OKLCH shades from `50` to `950`. Use token names for colors.

| Token | Role | Tint |
|-------|------|------|
| `lychee` | Errors, destructive actions, critical alerts | Red |
| `persimmon` | Primary actions, brand, focus, links, selection | Orange |
| `durian` | Warnings, attention highlights | Yellow |
| `pandan` | Success, positive states, something running now | Green |
| `blueberry` | Information, a series in a chart | Blue |
| `mangosteen` | Decorative, secondary accents | Purple |
| `dragonfruit` | Decorative, tertiary accents | Pink |
| `rambutan` | Foreground text, UI surfaces | Warm gray |
| `longan` | Background canvas, panels, cards | Warm dark brown |
| `bruh-{base,eye,mouth}` | The mascot. `bruh-eye` is also the ink of pixel art | Custom |

### Utilities

Use these names with any Tailwind color utility.

| Purpose | Examples |
|---------|----------|
| Background and text | `bg-persimmon-500`, `text-rambutan-100` |
| Borders and focus | `border-pandan-400`, `ring-persimmon-500`, `outline-persimmon-400` |
| Inset rings | `inset-ring-white/10` |
| Icons | `fill-lychee-400`, `stroke-durian-300` |
| Decoration and accents | `decoration-blueberry-500`, `divide-rambutan-100/10`, `accent-persimmon-500` |

Use opacity for softer tints, as in `bg-persimmon-500/15`. Keep the existing shades.

### Roles

A role says what a color is for. It holds a value for each appearance, so one class renders in dark, light and increased contrast. Add a role's name to any color utility.

```html
<div class="bg-canvas text-fg">
  <p class="text-fg-secondary">Checked a minute ago</p>
  <hr class="border-hairline" />
</div>
```

| Role | Dark | Light | Use for |
|------|------|-------|---------|
| `canvas` | `longan-950` | `longan-50` | The page |
| `surface` | `longan-900` | `longan-100` | Panels, sidebars, code blocks |
| `surface-card` | `longan-800` | `rambutan-50` | Cards |
| `surface-floating` | Between `longan-800` and `longan-700` | `rambutan-50` | Menus, popovers, tooltips |
| `surface-modal` | `longan-800` | `rambutan-50` | Dialogs |
| `well` | `longan-900` at 60% | `longan-100` at 55% | Recessed areas |
| `scrim` | `longan-950` at 70% | `longan-950` at 40% | Behind a dialog |
| `fg` | `rambutan-100` | `longan-950` | Text |
| `fg-secondary` | `rambutan-400` | `longan-800` | Supporting text |
| `fg-tertiary` | `rambutan-500` | `longan-700` | Captions and placeholders |
| `hairline` | `rambutan-100` at 10% | `longan-950` at 10% | Dividers and borders |
| `fill` | `rambutan-100` at 5% | `longan-950` at 4% | Fields, tracks, inline code |
| `fill-hover` | `rambutan-100` at 10% | `longan-950` at 10% | Hovered and highlighted rows |
| `accent` | `persimmon-400` | `persimmon-700` | Focus, links, marks |
| `accent-fill`, `on-accent-fill` | `persimmon-500`, `longan-950` | The same | Primary controls and their labels |
| `accent-soft`, `accent-soft-text` | `persimmon-500` at 16%, `persimmon-200` | `persimmon-500` at 14%, `persimmon-800` | Soft fills and their text |
| `selection` | `persimmon-500` at 24% | `persimmon-500` at 18% | Selected rows and ranges |
| `chart-fill` | `persimmon-500` at 16% | `persimmon-500` at 14% | The area under a chart line |
| `danger-fill`, `on-danger-fill` | `lychee-600`, `lychee-50` | The same | Destructive controls and their labels |
| `danger-soft`, `danger-soft-text` | `lychee-500` at 16%, `lychee-200` | `lychee-500` at 12%, `lychee-800` | Soft destructive fills and their text |
| `status-normal`, `status-warning`, `status-critical` | `pandan-400`, `durian-400`, `lychee-400` | `pandan-700`, `durian-800`, `lychee-700` | Status, beside a symbol or words |
| `scrollbar`, `scrollbar-hover` | `longan-600`, `longan-500` | `longan-600`, `longan-700` | Scroll thumbs |

Use role utilities in any app that supports light. Raw longan and rambutan utilities and white rings are dark-only. Fruit accents stay for data and decoration.

Roles are defined in `src/lib/semantic.ts`. `bruhs-theme-tokens` writes them as CSS variables, as Swift and as JSON. The component classes in section 10 use them already.

In CSS of your own, a role is `var(--role-<name>)`, such as `var(--role-surface-card)`. The three text roles have longer names there: `--role-text`, `--role-text-secondary` and `--role-text-tertiary`. There is no `--role-fg`, and a variable that doesn't exist gives no color and no error.

### Tones

A tone is a fruit as four colors, each with a value for every appearance. A class sets them, and a component that takes a tone reads them: `badge` and `link`.

| Variable | What it is |
|----------|------------|
| `--tone-soft` | A soft fill, see-through, so it sits on any surface |
| `--tone-soft-text` | Text on that fill |
| `--tone-ink` | Marks, links and outlines on a plain surface |
| `--tone-ring` | The ink at a ring's strength, for the edge of the fill |

The classes are `tone-lychee`, `tone-persimmon`, `tone-durian`, `tone-pandan`, `tone-blueberry`, `tone-mangosteen` and `tone-dragonfruit`. Four more are named for what they mean, and are the same colors under another name.

| Class | Is | Use for |
|-------|----|---------|
| `tone-accent` | `tone-persimmon` | Something new, or the brand's own mark |
| `tone-normal` | `tone-pandan` | Something went well, or is running |
| `tone-warning` | `tone-durian` | Something needs a look |
| `tone-critical` | `tone-lychee` | Something failed, or will be lost |

Write the meaning where there is one. Write the fruit for a kind of thing that has none, such as a kind of file.

Read the variables for a shape the theme has no class for, such as a day in a calendar. For a word on a soft fill use `badge`, and for a panel `alert`.

```html
<a href="/day/12" class="tone-blueberry flex size-11 items-center justify-center rounded-grape bg-(--tone-soft) text-label text-(--tone-soft-text) inset-ring inset-ring-(--tone-ring)">12</a>
```

Put words on a soft fill in the soft text. The ink is for a plain surface. On its own fill it is held to the 3:1 of a mark, so an icon there may take it and words may not.

Everything inside a toned element takes its tone: the icon of a toned panel, and a badge or a link inside it. Put `tone-none` on a part that should be neutral again.

```html
<div class="alert tone-warning" role="alert">
  <span class="icon-warning"></span>
  <p>Two folders could not be read. <span class="badge tone-none">2 of 40</span></p>
</div>
```

A tone takes the appearance of the island it is drawn in, wherever its class sits: on the island, inside it or around it.

A tone costs nothing until a page names it: a stylesheet carries only the tones in its source. A browser without `color-mix()` gets none, and a component then shows in its neutral look.

Tones are defined in `src/lib/semantic.ts`, beside the roles. The token check holds each to its floors on every surface, in every appearance. Persimmon's values are the accent roles' and lychee's the danger roles', which a test holds equal, so a soft button and a badge of one fruit match. A tone reads the palette and not a role: giving a role another color in an app does not move a tone.

### Appearance

Dark is the default and needs nothing. Light is opt-in. Increased contrast follows the system setting.

| Attribute | Result |
|-----------|--------|
| `data-theme="dark"`, or nothing | Dark |
| `data-theme="light"` | Light |
| `data-theme="system"` | Follows the system |
| `data-contrast="more"` | Increased contrast, for previews and manual switches |
| `data-contrast="standard"` | Standard contrast, even when the system asks for more |

Set the attribute on `<html>` for the whole page, or on any element for an island. Put `data-contrast` on `<html>` or beside `data-theme`.

An island switches every role and the text color inside it. It paints no background, so give it `bg-canvas` or a surface class. Islands nest, and the nearest `data-theme` decides. Contrast follows the first of these that is set: `data-contrast` on the element that set the theme, `data-contrast` on `<html>`, then the system.

A shadow root that loads the theme starts again: dark, at the system's contrast. The attributes on `<html>` don't reach into it, so set them on an element inside.

```html
<html lang="en" data-theme="system">
```

The theme's classes and the role utilities follow the appearance. Raw fruit utilities stay as written.

To let a person choose, offer System, Light and Dark, and keep the choice. Set it in the head, before anything is drawn, or the page flashes the other way first.

```html
<script>
  try {
    document.documentElement.dataset.theme = localStorage.getItem("theme") ?? "system";
  } catch {}
</script>
```

```html
<div class="segmented" role="group" aria-label="Appearance">
  <button type="button" class="segmented-item" aria-pressed="true" data-choice="system">System</button>
  <button type="button" class="segmented-item" aria-pressed="false" data-choice="light">Light</button>
  <button type="button" class="segmented-item" aria-pressed="false" data-choice="dark">Dark</button>
</div>
```

On a press, write the choice to `localStorage` and to `data-theme` on `<html>`, and move `aria-pressed`. When the page loads, set `aria-pressed` from what was kept.

### Paper

A page or an island that follows the system prints in light. A page that is dark by default or by choice prints as it is, because its raw dark utilities would not follow the roles. To print one in light, set `data-theme="light"` on `<html>` in a `beforeprint` listener and put it back in `afterprint`.

### Forced colors

In forced colors, such as a Windows contrast theme, the browser paints its own palette and drops every box shadow. Tones and rings disappear.

The component classes handle it. An outline stands in for each ring. A highlighted row and the selected segment get a frame in the system's highlight color. Disabled controls are grayed at full opacity. Focus rings stay. A checkbox, a radio and a toggle are the system's own controls there.

A surface you build from utilities needs its own outline there.

```html
<div class="tone-blueberry rounded-mango bg-(--tone-soft) p-6 forced-colors:outline forced-colors:-outline-offset-1">
```

A mark drawn with a background alone, such as a status dot, takes the canvas color and vanishes. Give it a system color.

```html
<span class="size-2 rounded-orb bg-status-critical forced-colors:bg-[CanvasText]"></span>
```

### Charts

Draw one series in `accent`, with `chart-fill` under a line. Give each further series a tone and draw it in `--tone-ink`, which stays at 3:1 on every surface in dark and in light.

| Series | Tone |
|---|---|
| First | `tone-persimmon` |
| Second | `tone-blueberry` |
| Third | `tone-pandan` |
| Fourth | `tone-mangosteen` |

```html
<svg viewBox="0 0 320 120" class="w-full" role="img" aria-label="Orders rose from 40 to 96 while returns stayed near 12">
  <polyline points="0,90 160,60 320,20" fill="none" stroke-width="2" class="tone-persimmon stroke-(--tone-ink)" />
  <polyline points="0,108 160,106 320,108" fill="none" stroke-width="2" stroke-dasharray="4 4" class="tone-blueberry stroke-(--tone-ink)" />
</svg>
```

Write each series' name at the end of its line, and tell them apart by a dash or a shape as well as by color. Past four, draw small charts side by side. Keep lychee and durian for a value that failed or needs a look. Say what the chart shows in its `aria-label`, and give the numbers in a table where they matter.

### Canvas / panel / card tones

| Surface | Class | Role | Ring |
|---------|-------|------|------|
| Page canvas | Theme default on `<body>` | `canvas` | None |
| Panel / sidebar / nav | `surface-panel` | `surface` | 5% |
| Card | `surface-card` | `surface-card` | 10% |
| Floating (popover, menu) | `surface-floating` | `surface-floating` | 15% |
| Modal | `surface-modal` | `surface-modal` on a `scrim` | 20% |
| Well (recessed) | `surface-well` | `well` | 5% |

---

## 4. Radius vocabulary

Use the fruit radius classes below. Tailwind's default radius classes, from `rounded-sm` through `rounded-full`, aren't part of Bruhs.

| Class | Value | Use for |
|-------|-------|---------|
| `rounded-seed` | 4px | Tags and compact controls |
| `rounded-grape` | 8px | Buttons, inputs, badges, rows |
| `rounded-lychee` | 14px | Cards, panels |
| `rounded-mango` | 22px | Hero tiles, media containers |
| `rounded-pomelo` | 36px | Marketing blocks and pull quotes |
| `rounded-orb` | full | Avatars, pills, toggles, dots |

Use directional variants for individual corners or edges, such as `rounded-l-grape`.

### Concentric nesting

Subtract the padding from the outer radius to get the inner radius. Use CSS variables to keep nested curves parallel.

```html
<div class="rounded-mango p-4 [--radius:var(--radius-mango)] [--padding:--spacing(4)]">
  <div class="rounded-[calc(var(--radius)-var(--padding))] p-4">inner</div>
</div>
```

---

## 5. Typography

Each text role class sets its Monaspace family. Keep that family by omitting `font-*` overrides on `.text-*` roles.

| Class | Font | Size | Weight | Use for |
|-------|------|------|--------|---------|
| `text-display-lg` | Krypton | 40 to 72px | 300 | Hero headlines |
| `text-display-md` | Krypton | 32 to 56px | 400 | Section heroes |
| `text-display-sm` | Krypton | 28 to 44px | 400 | Page headers |
| `text-h1` | Xenon | 24 to 32px | 500 | Primary headings |
| `text-h2` | Xenon | 24px | 500 | Section headings |
| `text-h3` | Xenon | 20px | 500 | Subsections |
| `text-h4` | Xenon | 18px | 500 | Component headings |
| `text-body-lg` | Neon | 18px | 400 | Lead paragraphs |
| `text-body` | Neon | 16px | 400 | Default prose |
| `text-body-sm` | Neon | 14px | 400 | Dense / secondary prose |
| `text-label-lg` | Argon | 16px | 500 | Form labels |
| `text-label` | Argon | 14px | 500 | UI labels, metadata |
| `text-label-sm` | Argon | 12px | 500 | Captions, annotations |
| `text-code-lg` | Neon | 16px | 400 | Code blocks |
| `text-code` | Neon | 14px | 400 | Code snippets |
| `text-code-sm` | Neon | 12px | 400 | Small code annotations |
| `text-button-lg` | Argon | 16px | 500 | Primary action buttons |
| `text-button` | Argon | 14px | 500 | Standard buttons |
| `text-button-sm` | Argon | 12px | 500 | Compact buttons, chips |
| `text-callout` | Radon | 18px | 400 | Pull quotes, asides |

### Rules

Use `font-semibold` or `font-medium` for emphasis. Bruhs omits `font-bold`.

Keep the heading role's line height. Add `text-balance` to headings and `text-pretty` to body paragraphs.

Limit prose width with `max-w-[65ch]` or `max-w-[72ch]`. Use `tabular-nums` for changing numbers.

Let inline elements inherit their parent's text role. A color class such as `text-fg` is fine on inline code. Reserve `text-code-*` roles for block code.

### Three sizes

Use three sizes at most on one card, dialog or panel. Two often do. Let weight and color carry the rest: `text-fg` for what is read first, and `text-fg-secondary` for what supports it.

```html
<div class="surface-card flex flex-col items-start gap-4 p-6">
  <div>
    <h3 class="text-h3">Wheel throwing</h3>
    <p class="text-body-sm text-fg-secondary">Tuesdays at 7 PM</p>
  </div>
  <p class="text-body-sm"><strong class="font-semibold">$45</strong> a class, with clay and firing</p>
  <button type="button" class="btn btn-primary">Book a class</button>
</div>
```

### Above a heading

Start with the heading. Put no small label, badge or line in capitals over it: it is read first and says least. Say it in the heading, in a line under it, or not at all.

A breadcrumb is navigation and may stand there. A label that names a list on its own is `text-label-sm text-fg-tertiary`, in sentence case. The linter's `eyebrow` rule checks this.

### Long text

Put `prose` on the element that holds a guide, an article or a chat answer. Write plain HTML inside it.

```html
<article class="prose">
  <h2>Roles, not shades</h2>
  <p>Write the <em>job</em> a color does and let the theme pick the shade.</p>
</article>
```

`prose` sets headings, paragraphs, lists, links, emphasis, inline code, code blocks, quotes, rules, tables and pictures. `h1` to `h4` take the sizes of `text-h1` to `text-h4`. Start at the level the page needs.

Add `prose-sm` beside it for chat answers and dense panels. It sets everything in three sizes, and tells the smaller headings from the text by weight.

Wrap a table in an element with `data-scroll`. A wide table then scrolls sideways inside its box. Give the box `tabindex="0"`, `role="region"` and an `aria-label`, so the keyboard reaches it and a screen reader can name it.

`prose` styles plain elements. A link or a list with a class of its own is left as it is, so a `btn` or a `segmented` inside long text looks as it does anywhere. A `pre` inside a `code-block` takes the code block's frame and no second one. [Type details](guide/type-details.md) has what a utility and a highlighter change.

### More about the font

Monaspace draws Latin, Greek, Cyrillic and Vietnamese. Some everyday marks, such as the check mark and the filled circle, sit in a second file of 445 to 796 KB, so draw them with an icon. Write `<em>` or `italic` for a slant. `font-ligatures` joins symbols in code, and `font-ss01` to `font-ss09` join one kind each. End a font stack of your own in `var(--font-fallback)`, which holds the lines while Monaspace loads. [Type details](guide/type-details.md) has the rest.

---

## 6. Elevation

Use background tones and inset rings to show depth.

| Step | Class | Dark | Light | Ring |
|------|-------|------|-------|------|
| Canvas | Theme default | `longan-950` | `longan-50` | None |
| Panel | `surface-panel` | `longan-900` | `longan-100` | 5% |
| Card | `surface-card` | `longan-800` | `rambutan-50` | 10% |
| Floating | `surface-floating` | Between `longan-800` and `longan-700` | `rambutan-50` | 15% |
| Modal | `surface-modal` | `longan-800` | `rambutan-50` | 20% |

In dark the steps lighten up to floating. A modal shares the card's tone: it sits over the scrim, with the strongest ring. In light the raised steps share the lightest tone, and the ring tells them apart.

Each `surface-*` class sets the tone and ring with `rounded-lychee` corners. Override the radius with a fruit radius class. Add `surface-interactive` to strengthen a clickable surface's ring on hover.

A ring is the ring ink at a strength: 5, 10, 15 or 20%. The ink is `rambutan-100` in dark and `longan-950` in light. Increased contrast multiplies each strength by 2.5. The strengths are `--ring-5` to `--ring-20`. Set a surface's own with `--surface-ring`, as in `hover:[--surface-ring:var(--ring-10)]`.

### Stacking layers

Prefer native `<dialog>` and `[popover]` elements. They use the browser's top layer. For other overlays, use a named stacking layer.

| Class | Value | Use for |
|-------|-------|---------|
| `z-raised` | 10 | Lifted above siblings |
| `z-sticky` | 20 | Sticky headers and toolbars |
| `z-overlay` | 40 | Backdrops behind overlays |
| `z-modal` | 50 | Custom drawers and modals |
| `z-popover` | 60 | Menus and command palettes (above a modal) |
| `z-toast` | 70 | Toasts |
| `z-tooltip` | 80 | Tooltips |

The values set the stacking order. Variables from `--z-raised` through `--z-tooltip` are available on `:root` for plain CSS.

### Flat color

Fill a surface, a button or a word with one flat color. Bruhs has no colored gradients, no glows and no blurred shapes behind a page. Focus has its ring, the choice made has `bg-selection`, and one `btn-primary` is all the pull a page needs.

One gradient is fine: a neutral that fades to nothing, where words sit on a picture or a list runs on under an edge. Dots and stripes with hard edges are drawings: see [Dither](guide/dither.md). The linter's `glow` rule checks this.

---

## 7. Motion

Use the motion tokens to keep transitions consistent. Five durations and four easing curves are available as CSS variables and Tailwind utilities. Four named pairs enter and leave.

### Durations

| Token | Value | Use for |
|-------|-------|---------|
| `duration-blink` | 80ms | Brief selection feedback |
| `duration-fast` | 150ms | Hover, button press, small state changes (default) |
| `duration-standard` | 250ms | Expand, fade, slide |
| `duration-slow` | 400ms | Page transitions and large panels |
| `duration-bloom` | 600ms | Brand moments, such as a reveal on a landing page |

The default `transition` uses `duration-fast` at 150ms.

### Easings

| Token | Curve | Use for |
|-------|-------|---------|
| `ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` | Default for most UI transitions |
| `ease-entrance` | `cubic-bezier(0, 0, 0, 1)` | Content entering view |
| `ease-exit` | `cubic-bezier(0.23, 1, 0.32, 1)` | Content leaving view |
| `ease-bloom` | `cubic-bezier(0.34, 1.56, 0.64, 1)` | Playful overshoot for brand accents |

### Enter and leave

A named animation is one class. Each way of entering has a way of leaving, and leaving is entering in reverse, sooner.

| Pair | What moves | Use for |
|------|------------|---------|
| `animate-fade-in`, `animate-fade-out` | Opacity alone | Something that appears in place: a tooltip, a row that has loaded, a page |
| `animate-rise-in`, `animate-rise-out` | Opacity, and 8px up from below | Something that comes from the bottom edge: a toast |
| `animate-drop-in`, `animate-drop-out` | Opacity, and 8px down from above | Something that opens under its button: a menu, a banner |
| `animate-pop-in`, `animate-pop-out` | Opacity, and a scale from 0.96 | Something that opens over the page: a dialog |

Entering takes `duration-standard` on `ease-entrance`. Leaving takes `duration-fast` on `ease-exit`. A leaving keeps its last frame, so something that has left stays out of sight until it is removed. An entrance leaves nothing behind once it has ended.

A fade moves nothing. While an element rises, drops or pops, anything fixed inside it is placed against the element and not the window, as with any element that moves. Put a fixed bar outside what moves, or fade the page that holds it.

```html
<div class="surface-panel animate-drop-in p-4">Prices change on Jan 1</div>
```

A named animation takes `duration-*` and `ease-*` as a transition does. `animate-fade-in duration-bloom` fades in over 600ms. An element has one duration, so a transition on the same element takes it too. Give the leaving its own with a variant, as in `data-leaving:duration-fast`.

Entering needs nothing more: the class is on the element when it appears. Leaving needs the element to stay until its animation ends. A native `<dialog>` does that itself, with the transition its class has. For an element your code removes, write `data-leaving:animate-fade-out` on it, set `data-leaving`, and remove it when the animation ends.

With reduced motion no named animation runs. The new state lands at once, as the dialog's does, and nothing needs wrapping.

`--motion-distance` is how far a rise or a drop travels. `--motion-pop` is the size a pop starts from. Set either on an element to change it there.

### Rules

Use `transition` for the default duration. Name the changing property when possible, as in `transition-colors`.

Use an ease-out curve for anything entering or leaving view, `ease-entrance` or `ease-exit`. An ease-in curve starts slowly, which reads as lag at the moment someone is watching. Keep routine motion at 250ms or less, which is `duration-standard`. `duration-slow` and `duration-bloom` are for page transitions and brand moments.

Pair each duration with a suitable easing. Use `duration-standard ease-standard` for expanding content. Reserve `duration-bloom ease-bloom` for brand accents.

Respect `prefers-reduced-motion`. A named animation already does. Wrap a transition of your own that travels in `motion-safe:`.

Use a named animation for anything that enters or leaves. `bruhs-theme-lint` reports Tailwind's stock animations and a bracketed one.

Three things loop, and each says work is under way: a `spinner` turns, a `skeleton` breathes, and a `progress` with no value has a part that crosses its track. With reduced motion a skeleton and a progress hold still, and a spinner slows. Loop nothing else, a live dot least of all: see section 10.11.

Keep anything over a second for a splash screen or onboarding.

---

## 8. Spacing

Use Tailwind's spacing scale, based on `--spacing: 0.25rem`.

### Common patterns

| Context | Value | Why |
|---------|-------|-----|
| Icon to text | `gap-1.5` (6px) | Tight without touching |
| Form label to field | `gap-2` (8px) | Closely related content |
| Form field to field | `gap-6` (24px) | Clear separation |
| Card padding (compact) | `p-4` (16px) | Dense apps |
| Card padding (default) | `p-6` (24px) | Standard |
| Section to section | `gap-12 md:gap-16` (48/64px) | Room between sections |
| Page padding | `p-6 md:p-8` (24/32px) | More space on larger screens |

### Two control heights

With a mouse a row of controls is 40px tall: `btn`, `btn-icon`, `input`, `select` and `segmented`. The small size is 32px: `btn-sm`, `btn-sm btn-icon`, `input-sm` and `select-sm`. Keep to one size in a row.

Each is a least height: it grows for larger text, and `h-8` does not shorten it.

### One left edge

Words down a page start on one line. What lights up under the pointer holds its words in, so set it back by as much. Not in a panel with no padding.

| What | Set it back with |
|---|---|
| A list of `list-row`, or the box around a `table` | `-mx-3` |
| A `breadcrumb` | `-ml-1.5` on its `nav` |
| A bar that starts with a `btn-icon` | 12px less padding than the page: `px-3` over `p-6`. 8px less for a small one |

### Rules

Use `gap-*` on the parent to space flex or grid children, and no margins.

Use shorthand such as `p-4`. Split axes when a variant overrides one, as in `p-6 md:px-8`.

Use `--spacing(<n>)` for custom spacing values. It replaces raw pixels, `calc(var(--spacing)*<n>)` and `theme(spacing.<n>)`.

---

## 9. Responsive breakpoints

Start with the mobile layout. Use Tailwind's default breakpoints to adapt it for larger screens.

| Breakpoint | Minimum width |
|------------|---------------|
| `sm:` | 640px |
| `md:` | 768px |
| `lg:` | 1024px |
| `xl:` | 1280px |
| `2xl:` | 1536px |

### Layout shifts

| Shift | At breakpoint |
|-------|---------------|
| One to two columns | `md:` (768px) |
| Two to three columns | `lg:` (1024px) |
| Three to four columns | `xl:` (1280px) |
| Hidden navigation to visible sidebar | `lg:` (1024px) |

### Typography

Display roles and `text-h1` use `clamp()` to scale with the viewport. Other heading roles use fixed sizes. Keep the size set by each role instead of giving it another at a breakpoint.

Body text uses a fixed size. A dense layout that uses `text-body-sm` for text people read at length takes `text-body` on a phone, as in `text-body-sm max-sm:text-body`.

### Under a finger

With a coarse pointer the theme sizes its own controls. A touch screen is known by its pointer, not its width: a tablet on its side is as wide as a laptop.

| Kind | What happens | Which |
|------|--------------|-------|
| A control that stands alone | Keeps its look. Room 44px tall sits around it and draws nothing. | `btn`, with `btn-sm`, and the button in a heading of a `table`. `btn-icon` takes 48px both ways. |
| A row in a stack | Grows to 44px | `menu-item`, `list-row`, `sidebar-item`, `tab`, the summary of a `disclosure`, the links of a `breadcrumb`, `choice` |
| A field | 44px tall | `input`, `select`, `range`, `segmented`. `input-sm` and `select-sm` are set in 16px type, which a phone does not zoom the page for. |
| A choice control | 20px, from 16. A toggle is 44 by 24. | `checkbox`, `radio`, `toggle` |

A checkbox, a radio or a toggle takes no room it does not draw. Set it in a `choice`, whose row is the room and is as wide as its column under a finger. Outside one, give it a row 44px tall of your own.

A small button's room reaches 6px above and below it, and a small icon button's 8px on every side. Leave 8px or more between one and the next control, so a press on either stays on it.

Size a control of your own by the pointer: `pointer-coarse:min-h-11`.

### Rules

Use `min-h-dvh` for full viewport height.

Keep touch targets at least 44px square at every breakpoint.

---

## 10. Component patterns

Use the component classes in `@bruhs/theme`. They live in `src/styles/components.css`.

Utilities on the same element override component defaults. Use `btn btn-primary w-full` for a full width button or `surface-card rounded-mango` for a different radius.

Give one job one control on every screen. Four settings of one kind are four toggles, and not a toggle, a checkbox, a select and a pair of buttons.

| The job | The control |
|---|---|
| On or off, at once | `toggle` |
| On or off, kept with a form's Save | `checkbox` |
| One of two to four, in view | `segmented` |
| One of a few, kept with a form's Save | `radio` |
| One of many | `select` |

Look for a class here before you draw a control, a label or a panel of your own.

### 10.1 Buttons

Use `btn` with a tone class. Add `btn-sm` for a small button, `btn-icon` for a square one that shows only an icon, or both.

```html
<button type="button" class="btn btn-primary">Save</button>
<button type="button" class="btn btn-soft">Cancel</button>
<button type="button" class="btn btn-outline">Show details</button>
<button type="button" class="btn btn-ghost">Skip</button>
<button type="button" class="btn btn-soft-danger">Remove member</button>
<button type="button" class="btn btn-danger">Delete account</button>
<button type="button" class="btn btn-soft btn-sm">Resend code</button>
```

Name what a button does, in a verb and the thing it acts on. Someone who reads only the buttons should know what each will do.

| Don't write | Write |
|---|---|
| Submit | Send invite |
| OK | Create term |
| Confirm | Archive class |
| Yes | Delete 3 files |

Save, Cancel, Close, Back and Continue say enough where the page is plain. The linter's `button` rule reports the ones on the left.

Use one `btn-primary` per page or dialog. Give Save the primary fill, Preview an outline and Cancel a ghost button.

Use `btn-soft-danger` for destructive actions. Choose `btn-danger` when deletion is the main action.

A button is 40px tall, and `btn-sm` is 32px. Use at most two sizes per surface.

Set `disabled` on a button to prevent activation and show disabled styles. With `aria-disabled="true"`, the styles apply but your code must prevent activation. This also applies to links with `class="btn"`.

A button that is working carries `aria-busy="true"` and `aria-disabled="true"`. A spinner stands where its words were. Its size stays the same, and so does its name for a screen reader.

```html
<button type="button" class="btn btn-primary" aria-busy="true" aria-disabled="true">Save</button>
```

Set both when the work starts, take both off when it ends, and ignore a press between the two. Don't use `disabled` here: it drops keyboard focus. Say how it went beside the button or in a toast. Write no spinner inside, and don't change the words to "Saving".

Beside an icon the padding is 2px less than beside words: `pl-2.5` or `pr-2.5`, and `pl-2` or `pr-2` on a `btn-sm`.

Give icon buttons an `aria-label`.

```html
<button type="button" class="btn btn-primary pl-2.5">
  <span class="icon-magnifying-glass"></span>
  Search
</button>
<button type="button" class="btn btn-outline pr-2.5">
  Choose a plan
  <span class="icon-caret-right"></span>
</button>
<button type="button" class="btn btn-ghost btn-icon" aria-label="Close">
  <span class="icon-x"></span>
</button>
```

### 10.2 Text input and textarea

Put `input` on a text field or a textarea. Set it in a `field` with its label: see section 10.13.

```html
<div class="field">
  <label for="email">Email</label>
  <input id="email" name="email" type="email" placeholder="you@bruhs.dev" class="input" />
</div>
<div class="field">
  <label for="bio">Bio</label>
  <textarea id="bio" name="bio" rows="3" class="input"></textarea>
</div>
```

Set `aria-invalid="true"` for the lychee error state. Point `aria-describedby` to the error message. The focus ring stays inside the field.

Add `input-sm` for a small field beside a small button.

```html
<input name="filter" placeholder="Filter" aria-label="Filter" class="input input-sm" />
```

Pair an input with a leading icon or trailing key inside `input-group` (or `input-group-sm`).

```html
<div class="input-group">
  <span class="icon-magnifying-glass"></span>
  <input type="search" name="search" aria-label="Search orders" placeholder="Search orders" />
  <kbd class="kbd" aria-hidden="true">/</kbd>
</div>
```

A file field takes the same class. Say which files work and how large they may be under it.

```html
<div class="field">
  <label for="picture">Picture</label>
  <input type="file" id="picture" name="picture" accept="image/png, image/jpeg" class="input" aria-describedby="picture-help" />
  <p id="picture-help" class="field-help">A PNG or a JPEG, up to 5 MB.</p>
</div>
```

A date, a time and a number keep the browser's own controls inside the same class.

### 10.3 Surfaces

Choose a surface class from section 6 to set its background and ring.

```html
<div class="surface-card flex flex-col gap-2 p-6">
  <h3 class="text-h3 text-fg">Card title</h3>
  <p class="text-body text-fg-secondary">Card body.</p>
</div>
<a href="/settings" class="surface-panel surface-interactive block p-5">Settings</a>
```

### 10.4 Dialog

Add `dialog` to a native `<dialog>` and open it with `showModal()`. It has a modal surface, `rounded-mango` corners and a longan backdrop. Reduced motion skips the 250ms entrance.

```html
<dialog id="trash" class="dialog" aria-labelledby="trash-title">
  <form method="dialog" class="flex flex-col gap-4">
    <h2 id="trash-title" class="text-h3">Empty the Trash?</h2>
    <p class="text-body-sm text-fg-secondary">This deletes 3 files for good.</p>
    <div class="flex flex-wrap justify-end gap-3">
      <button type="button" class="btn btn-ghost" onclick="trash.close()">Cancel</button>
      <button type="submit" value="confirm" class="btn btn-danger">Empty Trash</button>
    </div>
  </form>
</dialog>
```

Let actions wrap. Cancel closes without submitting. Enter in a field presses the first submit button.

The form closes the dialog without sending anything, and leaves the button's `value` in the dialog's `returnValue`. Cancel and Escape leave there what was there before, so empty it as you open.

```js
trash.returnValue = "";
trash.showModal();
trash.addEventListener("close", () => {
  if (trash.returnValue === "confirm") emptyTrash();
}, { once: true });
```

In a dialog with a field, put `autofocus` on the field. The form keeps the dialog open while a `required` field is empty.

```html
<dialog id="rename" class="dialog" aria-labelledby="rename-title">
  <form method="dialog" class="flex flex-col gap-4">
    <h2 id="rename-title" class="text-h3">Rename the folder</h2>
    <div class="field">
      <label for="folder-name">Name</label>
      <input id="folder-name" name="name" value="Caches" class="input" required autofocus />
    </div>
    <div class="flex flex-wrap justify-end gap-3">
      <button type="button" class="btn btn-ghost" onclick="rename.close()">Cancel</button>
      <button type="submit" value="confirm" class="btn btn-primary">Rename</button>
    </div>
  </form>
</dialog>
```

The page behind an open dialog or sheet doesn't scroll. The class sees to that.

Open one dialog at a time. A second dialog hides the first task. Keep the file name visible while picking people and the recipient visible while choosing access.

| Instead of a second dialog for | Do this |
|---|---|
| Picking from a list | A field in the dialog, with a `popover` of `menu-item` rows under it |
| Making something new | Swap what the dialog holds, with a Back button |
| "Discard changes?" | Keep what was typed, so there is nothing to ask |
| Confirming a delete | Do it and offer Undo in a toast. For what can't be undone, ask in the same dialog |

For a dialog that a press outside should close, add `closedby="any"`. Newer browsers close it themselves, and the theme's script closes it where they don't. A press on the dialog's own padding is a press inside it.

### 10.5 Menu, listbox and command palette

Use `popover` for a floating menu surface and `menu-item` for each row. The surface works on a `[popover]` element or a positioned div. A positioned div uses `z-popover`.

The row under the pointer takes the plain fill. So does the row the arrow keys are on: mark it with `data-highlighted`.

```html
<div class="popover w-64" role="menu" aria-label="File">
  <button type="button" class="menu-item" role="menuitem">Rename</button>
  <button type="button" class="menu-item" role="menuitem" data-highlighted>Duplicate</button>
  <button type="button" class="menu-item" role="menuitem" aria-disabled="true">Share</button>
  <button type="button" class="menu-item menu-item-danger" role="menuitem">Move to Trash</button>
</div>
```

A selected row keeps its selection tint under the pointer. Use the state its role supports, `aria-checked`, `aria-selected`, `aria-pressed` or `aria-current`. Otherwise use `data-selected`. A value of `"false"` marks nothing.

```html
<div id="format-menu" class="popover w-64" role="menu" aria-label="Copy format">
  <button type="button" class="menu-item" role="menuitemradio" aria-checked="true">Class<span class="icon-check ml-auto"></span></button>
  <button type="button" class="menu-item" role="menuitemradio" aria-checked="false">Variable</button>
  <button type="button" class="menu-item" role="menuitemradio" aria-checked="false">Hex</button>
</div>
```

Keep a check or word for forced colors. Move it with the choice in your app.

```js
const menu = document.querySelector("#format-menu");
for (const row of menu.querySelectorAll('[role="menuitemradio"]')) {
  row.onclick = () => {
    menu.querySelector('[aria-checked="true"]').setAttribute("aria-checked", "false");
    row.setAttribute("aria-checked", "true");
    row.append(menu.querySelector(".icon-check"));
  };
}
```

In a list whose focus stays in a field, such as a command palette, the row the arrow keys are on is the choice: it carries `aria-selected="true"` and takes the tint. See section 10.27.

A menu on a native popover opens from a button with `popovertarget`. The browser closes it on Escape or a press outside, and gives focus back. A row that should close the menu when it is pressed names it too, with `popovertargetaction="hide"`.

```html
<button type="button" class="btn btn-soft" popovertarget="file-menu" aria-haspopup="menu">File</button>
<div id="file-menu" popover class="popover w-64" role="menu" aria-label="File">
  <button type="button" class="menu-item" role="menuitem" popovertarget="file-menu" popovertargetaction="hide">Rename</button>
  <button type="button" class="menu-item" role="menuitem" popovertarget="file-menu" popovertargetaction="hide">Duplicate</button>
</div>
```

With the theme's script, focus starts on the checked, selected or first enabled row. Up, Down, Home and End navigate menus and listboxes and a letter jumps to the next match. Tab or Shift+Tab closes a popover menu. Without the script, Tab moves through its rows.

The menu opens 4px under the button and flips near an edge. The script handles placement in browsers without anchor positioning. Without either, it opens in the middle of the window.

A popover shown by a script without an anchor can land in the top left corner of the window. Use `position-area: none` for custom placement. Add `inset: 0` and `margin: auto` to center it.

A menu scrolls beyond 24rem or the window height, whichever is less.

A row that can't be used takes `aria-disabled="true"`, or `disabled` when it is a button.

Add `menu-item-danger` to a destructive row. It rests in the critical color and takes the soft danger fill when highlighted. Don't color a row with a text utility instead: the critical color alone is 3.50:1 on a highlighted row in dark.

### 10.6 Tooltip

Use `tooltip` for the bubble. Show it on hover and keyboard focus. Name the button itself with `aria-label`, and hide a bubble that says the same from a screen reader.

```html
<button type="button" class="group relative btn btn-ghost btn-icon" aria-label="Copy link">
  <span class="icon-link-simple"></span>
  <span aria-hidden="true" class="tooltip absolute bottom-full left-1/2 mb-2 -translate-x-1/2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">Copy link</span>
</button>
```

A bubble that says more than the name is not hidden. Give it an `id` and `role="tooltip"`, and point the button's `aria-describedby` at it. Long words break over several lines.

With the theme's script, Escape puts away a tooltip that is showing. It sets `data-tooltip-off` on the element around the bubble, and takes it off when the pointer and focus have left.

Keep the gap at `mb-2` so the pointer can cross it. Show essential information outside the tooltip.

### 10.7 Segmented control

Use a segmented control to choose one of two to four views. Mark the active item with the ARIA state that matches its role. The class reads `aria-pressed`, `aria-selected` and `aria-checked`.

```html
<div class="segmented" role="group" aria-label="View" id="views">
  <button type="button" class="segmented-item" aria-pressed="true">Preview</button>
  <button type="button" class="segmented-item" aria-pressed="false">Code</button>
</div>
```

Your app sets `aria-pressed` on click. The mark slides where supported and moves at once for reduced motion.

```js
const views = document.querySelector("#views");
for (const button of views.querySelectorAll("button")) {
  button.onclick = () => {
    views.querySelector('[aria-pressed="true"]').setAttribute("aria-pressed", "false");
    button.setAttribute("aria-pressed", "true");
  };
}
```

### 10.8 Code and keys

```html
<pre class="code-block"><code>pnpm add ./bruhs-theme.tgz</code></pre>
<p class="text-body">Run <code class="code-inline">pnpm check</code> first.</p>
<kbd class="kbd">⌘</kbd><kbd class="kbd">K</kbd>
```

For wide code, add `tabindex="0"` and let arrows scroll. Remove it when the line fits. For wrapping, add `whitespace-pre-wrap wrap-anywhere`.

Give each key its own `kbd`. Adjacent caps show a combination. `key-hints` lists shortcuts and their actions only on devices with a fine pointer.

```html
<div class="key-hints" aria-hidden="true">
  <span><kbd class="kbd">⌘</kbd><kbd class="kbd">K</kbd>Search</span>
  <span><kbd class="kbd">?</kbd>Keys</span>
</div>
```

Name the keys that work here and now, five at most, and put the whole list behind `?`. A hint repeats what can be done some other way, so it is hidden from a screen reader. In a palette the line is `palette-keys`.

### 10.9 Spinner

```html
<span class="spinner size-4 text-fg-secondary" aria-hidden="true"></span>
```

Set the spinner's size with `size-*` or the font size. Set its color with a text color class. Use `--spinner-width` to change the default 2px stroke.

Pair it with visible text or label its button. The spinner slows down for reduced motion.

Put `show-late` on the box around it, so a short wait never shows one: see Waiting in section 16.

### 10.10 Empty, error and 404 states

```html
<main class="empty-state min-h-dvh">
  <h1 class="text-h1">This page doesn't exist</h1>
  <p class="text-body-sm">Go to the home page to find what you need.</p>
  <a href="/" class="btn btn-primary mt-4">Go home</a>
</main>
```

Give each empty state one action. Say what's missing and what to do next.

### 10.11 Badge

Use `badge` for the exception: the one shipment that is delayed, the one scan that failed. It is soft, in the neutral tone. A tone class beside it gives it a fruit: see Tones in section 3.

When every shipment is on time, show just the dates. A badge on every row marks none of them. If most rows need a status, use a text column or a filter.

```html
<span class="badge">Draft</span>
<span class="badge tone-pandan">Synced</span>
<span class="badge tone-critical">Failed</span>
```

Add `badge-outline` for a quieter one, with an edge and no fill.

```html
<span class="badge badge-outline tone-persimmon">Beta</span>
```

Put an icon inside it at `size-3.5`. Match the padding beside it to that above it: `pl-1` or `pr-1`.

```html
<span class="badge tone-warning pl-1">
  <span class="icon-warning size-3.5"></span>
  Delayed
</span>
```

Write the meaning where there is one: `tone-normal`, `tone-warning`, `tone-critical`, `tone-accent`. Say the state in the badge's words too, since a color alone says nothing in forced colors.

Mark a thing as live only while it is. Take the mark from data, put it on the one row it is true of, and take it away when it ends. The dot holds still, and words beside it say what is going on.

```html
<p class="flex items-center gap-2 text-body-sm"><span class="size-2 rounded-orb bg-status-normal forced-colors:bg-[CanvasText]"></span>On a call since 2:10 PM</p>
```

In a `menu-item`, which can be highlighted or chosen, a badge takes the stronger of its colors by itself: a neutral one the row's text color, and an outline one its soft text. Its usual colors fall under 4.5:1 on a row's fill.

A badge set straight in a row, a control or a cell of one line adds no height.

A badge is a label. Use a button for something that can be pressed.

### 10.12 Link

Use `link` for a text link outside long text. Inside `prose` a plain link already looks the same.

```html
<a href="/icons" class="link">See every icon</a>
```

Add `link-quiet` for one in the color of the words around it, as in a footer or a note under a field. A tone gives a link a fruit.

```html
<p class="text-body-sm text-fg-secondary">Read the <a href="/privacy" class="link link-quiet">privacy note</a>.</p>
<a href="https://bruhs.dev" class="link tone-durian">bruhs.dev</a>
```

An icon inside a link takes `ml-1` after the words or `mr-1` before them.

```html
<a href="/start" class="link"><span class="icon-arrow-left mr-1"></span>Back</a>
```

Its line is at 40% of its color and whole under the pointer. Keep a line on a link in running text: color alone doesn't mark it.

### 10.13 Field

Use `field` for a control with its label above it and the words under it. It sets them 8px apart. A plain `label` inside it takes the label type. Keep labels visible. Placeholders disappear as people type.

```html
<div class="field">
  <label for="handle">Handle</label>
  <input id="handle" name="handle" class="input" aria-describedby="handle-help" />
  <p id="handle-help" class="field-help">Letters, numbers and dashes.</p>
</div>
```

Leave `field-help` out unless it says something the label and the control don't: a format, a limit, or what happens next. "Choose the account to export from" under a label that says Account is one to delete.

Use `field-help` for a hint and `field-error` for what went wrong. Point `aria-describedby` at whichever one shows, and set `aria-invalid="true"` on a control with an error. An error says what is wrong and how to fix it in words, so it needs no icon.

```html
<div class="field">
  <label for="taken">Handle</label>
  <input id="taken" name="handle" value="bruh" class="input" aria-invalid="true" aria-describedby="taken-error" />
  <p id="taken-error" class="field-error">That handle is taken. Choose another.</p>
</div>
```

A group of choices is a `fieldset` with the same class. Its `legend` is the label.

```html
<fieldset class="field">
  <legend>Tell me</legend>
  <label class="choice"><input type="checkbox" name="finished" class="checkbox" /><span>When a scan finishes</span></label>
  <label class="choice"><input type="checkbox" name="full" class="checkbox" /><span>When the disk is nearly full</span></label>
</fieldset>
```

A label with a class keeps its own type, so `sr-only` still hides one.

For a form with a Save button and its errors, see section 10.33.

### 10.14 Select

Put `select` on an element around a native `<select>`. The wrapper draws the field and the caret. The control inside keeps its own menu, its keyboard and its place in a form.

```html
<div class="field">
  <label for="fruit">Favorite fruit</label>
  <span class="select">
    <select id="fruit" name="fruit">
      <option>Lychee</option>
      <option>Persimmon</option>
      <option>Durian</option>
    </select>
  </span>
</div>
```

The wrapper shows focus, an error and a disabled control by looking at the select inside it. Set `aria-invalid="true"` or `disabled` on the `<select>`, as on an `input`.

Alone, it is as wide as its longest option. In a `field` it fills the width, and `w-full` does the same anywhere else.

Add `select-sm` for the small size.

```html
<span class="select select-sm">
  <select name="sort" aria-label="Sort">
    <option>By size</option>
    <option>By name</option>
  </select>
</span>
```

For a leading icon, put it in the wrapper before the select and move the select's text clear of it.

```html
<span class="select">
  <span class="icon-leaf col-start-1 row-start-1 ml-3 text-accent"></span>
  <select name="season" aria-label="In season" class="pl-9">
    <option>Lychee</option>
    <option>Persimmon</option>
  </select>
</span>
```

Use it for a select that drops a menu. A list that shows several rows at once, with `multiple` or `size`, has no caret to draw.

### 10.15 Checkbox

Put `checkbox` on a native checkbox. Its mark is the theme's `check` icon, in the color of a primary button's label.

Use `choice` to set it beside its words. A press on the words reaches the control. With a mouse the row ends at its words. Under a finger it is the whole row. A second line goes in `field-help`.

```html
<label class="choice">
  <input type="checkbox" name="finished" class="checkbox" />
  <span>When a scan finishes</span>
</label>
<label class="choice">
  <input type="checkbox" name="full" class="checkbox" checked />
  <span>When the disk is nearly full<span class="field-help">Under 10% free.</span></span>
</label>
```

The theme's script sets the mixed state on insertion or a change to `data-indeterminate`. A click clears the native state. On change, update the children and call `all.toggleAttribute("data-indeterminate", some && !every)`. Without the script set `input.indeterminate = true` yourself.

```html
<input type="checkbox" name="all" aria-label="Every folder" class="checkbox" data-indeterminate />
```

Set `aria-invalid="true"` on one that must be chosen and is not. It takes a critical edge. Say what is wrong in a `field-error` too.

It is 16px. A size utility beside the class changes that, and the mark follows.

### 10.16 Radio

Put `radio` on a native radio. Give a group one `name`, and set it in a `fieldset` with a `legend`.

```html
<fieldset class="field">
  <legend>Empty the Trash</legend>
  <label class="choice"><input type="radio" name="empty" value="month" class="radio" checked /><span>After 30 days</span></label>
  <label class="choice"><input type="radio" name="empty" value="never" class="radio" /><span>Never</span></label>
</fieldset>
```

A group that must be chosen and is not is wrong as a group. Mark the group, which is where ARIA puts it: `role="radiogroup"` and `aria-invalid="true"` on the fieldset. Each radio takes a critical edge until one is chosen. Say what is wrong in a `field-error` too.

```html
<fieldset class="field" role="radiogroup" aria-invalid="true" aria-describedby="plan-error">
  <legend>Plan</legend>
  <label class="choice"><input type="radio" name="plan" value="month" class="radio" /><span>By the month</span></label>
  <label class="choice"><input type="radio" name="plan" value="year" class="radio" /><span>By the year</span></label>
  <p id="plan-error" class="field-error">Choose a plan to continue.</p>
</fieldset>
```

Use radios for two to five choices that should all be seen. Use a select for more.

### 10.17 Toggle

A toggle is a checkbox with `role="switch"`. Put `toggle` on it.

```html
<label class="choice">
  <input type="checkbox" role="switch" name="background" class="toggle" />
  <span>Scan in the background</span>
</label>
```

Its knob is a quiet gray when it is off, and the color of a primary button's label when it is on.

Use a toggle for a setting that takes effect at once. Use a checkbox for one that waits for a Save. On one screen they are all of one kind: if one waits for a Save, all do. With no words beside it, give it an `aria-label`.

### 10.18 Tabs

Put `tabs` on the list and `tab` on each tab. The chosen tab takes the text color and a line under it in the accent. A list that does not fit scrolls sideways.

Tabs that swap a panel are buttons with `role="tab"`. The chosen one carries `aria-selected="true"`. Every other one carries `tabindex="-1"`, so Tab reaches the list once and the arrow keys move inside it. Each names its panel with `aria-controls`, and a panel that is not shown is `hidden`.

```html
<div class="tabs" role="tablist" aria-label="Scan">
  <button type="button" class="tab" role="tab" id="tab-size" aria-controls="panel-size" aria-selected="true">By size</button>
  <button type="button" class="tab" role="tab" id="tab-kind" aria-controls="panel-kind" aria-selected="false" tabindex="-1">By kind</button>
</div>
<div role="tabpanel" id="panel-size" aria-labelledby="tab-size" tabindex="0"><!-- the list --></div>
<div role="tabpanel" id="panel-kind" aria-labelledby="tab-kind" tabindex="0" hidden><!-- the list --></div>
```

The theme's script, `@bruhs/theme/script`, chooses a tab on a press, and on Left, Right, Home and End, which also move focus. It sets `aria-selected`, `tabindex` and `hidden`, and passes over a tab that can't be chosen. Then it fires `bruhs:select` on the list, with the tab as `detail.item`. Without the script, leave `hidden` off and every panel shows.

An app that owns the choice changes nothing: it handles the press and renders the same attributes, and an arrow key reaches it as a press. To refuse a choice, call `preventDefault()` on the click.

Tabs can share one panel: name the same `id` in each `aria-controls`. Where the chosen tab's panel isn't on the page, the script hides nothing, so an app can draw one panel whose `id` changes.

Tabs that are pages are links in a `nav`, and need no script. Mark the page with `aria-current="page"`.

```html
<nav class="tabs" aria-label="Settings">
  <a href="/settings" class="tab" aria-current="page">General</a>
  <a href="/settings/scans" class="tab">Scans</a>
</nav>
```

A count inside a tab is plain text in the tertiary color, as in `<span class="text-fg-tertiary">12</span>`. A tab that can't be chosen takes `disabled`, or `aria-disabled="true"` when it is a link.

Where the browser can tie one thing to another, the line slides from the tab that was chosen to the one that is. Elsewhere, and for reduced motion, it moves at once.

Use tabs for views that each fill the space under them. For two to four views of the same thing in one place, `segmented` stays the choice.

### 10.19 Breadcrumb

Put `breadcrumb` on the list, inside a `nav` named "Breadcrumb". The class draws the carets between the items, so none is written and none is read out. The current place carries `aria-current="page"` and is no link.

```html
<nav aria-label="Breadcrumb" class="-ml-1.5">
  <ol role="list" class="breadcrumb">
    <li><a href="/">Macintosh HD</a></li>
    <li><a href="/library">Library</a></li>
    <li><span aria-current="page">Caches</span></li>
  </ol>
</nav>
```

A long name is cut at 15rem with an ellipsis. A screen reader still reads all of it. A place that script opens is a `button` in place of a link.

### 10.20 Disclosure

Put `disclosure` on a native `details`. The class draws a caret before the summary's words, which turns when it opens. The keyboard, the state and the browser's search within the page are the element's own, so it needs no script.

```html
<details class="disclosure">
  <summary>What counts as a cache?</summary>
  <p>Files an app can make again. Clearing them is safe.</p>
</details>
```

Several in a `disclosure-group` sit on hairlines. Give them one `name` and the browser keeps one open at a time, where it knows the attribute. Elsewhere each opens by itself.

```html
<div class="disclosure-group">
  <details class="disclosure" name="about" open>
    <summary>What counts as a cache?</summary>
    <p>Files an app can make again. Clearing them is safe.</p>
  </details>
  <details class="disclosure" name="about">
    <summary>Where do deleted files go?</summary>
    <p>To the Trash, until you empty it.</p>
  </details>
</div>
```

Where the browser can size a box to its contents over time, a disclosure eases open and shut. Elsewhere, and for reduced motion, it opens at once.

What a disclosure holds is set in the small body type, in the secondary color, and starts under the summary's words. Don't put in one anything a person must read to go on.

### 10.21 Table

Put `table` on a native `table`. Rows sit on hairlines, with no stripes. Numbers sit right, with `text-right tabular-nums` on their cells. This aligns the digits by place value. On a div the name is Tailwind's own utility, and draws nothing of this.

```html
<div class="-mx-3 overflow-x-auto">
  <table class="table table-hover">
    <thead>
      <tr>
        <th scope="col" aria-sort="none"><button type="button">Name</button></th>
        <th scope="col">Kind</th>
        <th scope="col" aria-sort="descending" class="text-right"><button type="button">Size</button></th>
      </tr>
    </thead>
    <tbody>
      <tr aria-selected="true">
        <td>Xcode</td>
        <td>Apps</td>
        <td class="text-right tabular-nums">38.7 GB</td>
      </tr>
      <tr>
        <td>node_modules</td>
        <td>Code</td>
        <td class="text-right tabular-nums">12.4 GB</td>
      </tr>
    </tbody>
  </table>
</div>
```

`table-hover` lights the row under the pointer. Use it where a row opens something, with `row-link` on the link. `table-compact` is the dense one. A `caption` names the table, and a `tfoot` holds its totals.

A column that sorts has a button in its heading and `aria-sort` on the heading. The class draws the arrow from that: both ways for `none`, up for `ascending` and down for `descending`. In a heading set right, the arrow comes before the words, so the words end where the numbers do. Sorting the rows is the app's. On a press it reorders them and sets `aria-sort` on each heading.

A row with `aria-selected="true"` takes the selection tint. Say the choice some other way as well, such as a checked box in the row. The tint alone is gone in forced colors, where the row takes a frame. A box that chooses a row goes in a `choice`, which is its 44px under a finger.

Where a row opens something, make the whole row the target. Put `row-link` on the link in its first cell. It stretches over the row, lights with it, and puts the focus ring around it.

```html
<div class="-mx-3 overflow-x-auto">
  <table class="table table-hover">
    <thead>
      <tr>
        <th scope="col">Name</th>
        <th scope="col">Arrives</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td><a href="/shipments/1284" class="row-link">Antwerp to Bergen</a></td>
        <td>Dec 29 <span class="badge tone-critical ml-2">Delayed</span></td>
      </tr>
    </tbody>
  </table>
</div>
```

Give a row one `row-link`. A checkbox or a button elsewhere in the row stays above it and can still be pressed. Leave out a "View" column: the row already does that.

`row-link` works in a `table` alone. The table clips what is in it, so three things need care there:

- A menu that opens from a row needs the native `popover` attribute, which puts it above the page. One placed with `absolute` is cut off at the table's edge.
- A heading row that sticks needs `z-sticky`, or the rows pass over it.
- A cell that sticks can't hold the `row-link` of a row with other controls, since the link would cover them. Leave `row-link` off there, and the name is a plain link.

A badge in a row that can be lit or chosen takes the stronger of its colors, as it does in a `menu-item`. Other text in such a row is secondary at most.

The box scrolls a wide table sideways. With something in it to focus, such as a checkbox, it needs no `tabindex`, role or name. Otherwise it takes all three, for the keyboard:

```html
<div class="-mx-3 overflow-x-auto" role="region" aria-label="Largest files" tabindex="0">
  <table class="table"><!-- the rows --></table>
</div>
```

A number keeps its unit beside it with `whitespace-nowrap` on its cell.

A table in long text keeps the look `prose` gives it. One that carries `table` keeps the class's look there.

### 10.22 Alert

Use `alert` for a message that stays on the page, and `alert-title` for its first line. For errors, name the problem and the next step. Give a size limit for oversized files. The default tone is neutral. Other choices include `tone-critical`, `tone-warning` or `tone-normal`, or any fruit.

```html
<div class="alert tone-critical" role="alert">
  <span class="icon-warning-circle"></span>
  <div>
    <p class="alert-title">Couldn't move 3 files</p>
    <p>They are in use. Close the apps that have them open and try again.</p>
  </div>
  <button type="button" class="btn btn-soft-danger btn-sm">Try again</button>
</div>
```

With an icon first, an alert has two columns, and everything after the icon lines up with the words, so an action sits under them. The icon takes the tone's ink and the words its soft text. Say what the alert is with the icon and the words as well: color alone is not read by everyone.

Give it `role="alert"` when it appears because something failed, and `role="status"` when it reports something that went well.

Everything inside a toned alert takes its tone. A `link` there takes the alert's own color and keeps its line. A badge or a meter that should stay neutral takes `tone-none`.

### 10.23 Progress and meter

Put `progress` on a native `progress` and `meter` on a native `meter`. They share one look: a 6px track, filled in the accent. A tone class beside either, such as `tone-pandan`, fills it in that tone's ink.

```html
<label for="scan">Scanning</label>
<progress id="scan" class="progress" value="40" max="100">40%</progress>
```

A `progress` shows how far work has got. With no `value` it has a part that crosses the track, for work whose length is not known. The part holds still for reduced motion.

```html
<label for="used">Disk space</label>
<meter class="meter" id="used" min="0" max="995" low="700" high="900" optimum="0" value="983">983 GB of 995 GB</meter>
<p class="field-help">983 GB of 995 GB used. Almost full.</p>
```

A `meter` shows a measure, such as how full a disk is. Given `low`, `high` or `optimum`, it takes the status colors as the browser judges its value: normal, warning or critical. The words beside it must say the same, since its color is all the bar itself says. A meter with none of the three is a plain share, in the accent or a tone.

Give each a name with a `label` or an `aria-label`. Put the value in words between its tags, for a browser that draws neither element.

### 10.24 Skeleton

Use `skeleton` to hold a place while something loads. Size it with utilities.

```html
<section aria-label="Largest files" aria-busy="true">
  <p class="sr-only">Loading</p>
  <div class="flex flex-col gap-3" aria-hidden="true">
    <div class="skeleton h-3 w-2/3"></div>
    <div class="skeleton h-3 w-1/2"></div>
  </div>
</section>
```

A skeleton is decoration. Hide it from a screen reader, and say "Loading" once in the region it sits in, with `aria-busy="true"` on the region. It breathes, and holds still for reduced motion.

Show a skeleton where the shape of what is coming is known. Use a `spinner` where it is not.

Use one skeleton for one wait, in the shape of what replaces it: as many rows, as tall, in the same places. Don't show cards, then lines, then the list. If the data comes in steps, keep the same skeleton until each row can be filled in place.

Nothing on the page moves because something arrived. Hold its room from the start:

| What arrives late | Hold its room with |
|---|---|
| A picture or a video | `width` and `height` on the element, or an `aspect-*` utility on its box |
| A list or a card | A skeleton as tall as it will be |
| A button's spinner | `aria-busy` on the button, which keeps its size: see section 10.1 |
| A label that changes, such as Follow to Following | A `min-w-*` on the button that fits the longer one |
| A banner | A `toast`, which sits over the page and pushes nothing |
| A scroll bar | `scrollbar-gutter-stable` on what scrolls: see Scroll bars in section 12 |

### 10.25 Sheet

Put `sheet` on a native `dialog` in place of `dialog`. It sits at the foot of the window, as wide as it, and rises into place. Open it with `showModal()`. Escape or a form with `method="dialog"` closes it.

```html
<dialog id="share" class="sheet" aria-labelledby="share-title">
  <form method="dialog" class="flex flex-col gap-1 p-2">
    <h2 id="share-title" class="px-3 pt-3 pb-1 text-label text-fg-secondary">Final cut of the trip</h2>
    <button type="submit" value="link" class="menu-item"><span class="icon-link-simple"></span>Copy link</button>
    <button type="submit" value="trash" class="menu-item menu-item-danger"><span class="icon-trash"></span>Move to Trash</button>
    <button type="button" class="btn btn-soft" onclick="share.close()">Cancel</button>
  </form>
</dialog>
```

Use a sheet on a phone, for a short list of actions or a few settings that belong to what is under it. It is never taller than the window, and what it holds scrolls. It keeps clear of the home indicator by itself.

One way out on show is enough: a Cancel row, or a handle at the top that closes the sheet on a tap and on a swipe down. A handle that does nothing is a picture, so leave it out.

On a wide window a sheet as wide as the window is too much. Give it a width and center it, as in `sheet sm:mx-auto sm:max-w-md`, or use `dialog` there.

### 10.26 Toast

A toast is a message that leaves by itself: "Link copied", or "Message deleted" with an Undo. Put `toast` on each, and stack them in a `toaster`, which is the bottom right corner of the window and the foot of a phone.

```html
<div class="toaster" role="region" aria-label="Notifications">
  <div class="toast" role="status">
    <span class="icon-trash"></span>
    <p>Message deleted</p>
    <button type="button" class="btn btn-ghost btn-sm">Undo</button>
  </div>
  <div class="toast tone-critical" role="alert">
    <span class="icon-warning-circle"></span>
    <p>Couldn't save the scan</p>
  </div>
</div>
```

A toast floats over the page, so it is a floating surface and stays whole: the page would show through a tint. Only its icon takes the tone. One that reports a failure is `role="alert"`, and any other is `role="status"`.

A toast rises in when it is added. Set `data-leaving` on it and it sinks out. Remove it when that animation ends. Neither runs for reduced motion.

With the theme's script, `toast()` makes a toast and takes it away:

```js
import { toast } from "@bruhs/theme/script";

toast("Link copied");
toast("Message deleted", { icon: "icon-trash", action: { label: "Undo", run: restore } });
toast("Couldn't save the scan", { tone: "tone-critical", icon: "icon-warning-circle", duration: 0 });
```

`tone` and `icon` are classes, written whole: Tailwind writes a tone's rule and an icon's only where it reads the class in your own source. A toast with `tone-critical` is an alert, and any other is a status.

Three show at once and the rest wait their turn. A toast stays 5 seconds, or 10 with an action, and `duration` sets another length in milliseconds. At `duration: 0` or `Infinity` it stays until it is dismissed, and has a close button named "Dismiss", or what the toaster's `data-dismiss` says. The clock stops while the pointer or focus is on a toast and while the page is hidden. `toast()` gives back a handle, and its `dismiss()` takes the toast away.

The script uses the page's `toaster` where it is fixed to the window, and makes one at the end of `body` when there is none. While a dialog is open over the page, everything outside it is out of reach of a press and of a screen reader. So a toast then goes into a corner inside the dialog: the dialog's own `toaster`, or one the script makes there, which stands where the page's does and is gone when it empties. With two dialogs open, a toast goes in the last one opened. When the dialog closes, a toast still on show comes back to the page's corner. A toast also comes along when a router swaps the page.

F8 moves focus to the newest toast's button, or to the corner when no toast has one. While the corner has focus, the clock of every toast in it stops. F8 again, or the last toast leaving, gives focus back to where it was.

Write one short sentence, and one action at most. A toast is never the only place for something a person must act on: that is an alert, which stays.

A `toaster` written in the page can be moved with utilities, as in `toaster right-auto left-4`. A press between two toasts reaches the page under them.

### 10.27 Command palette

Put `palette` beside `dialog` for a list of commands or results that a person searches. `palette-field` holds an icon, the field and the close button. `palette-list` holds the rows, which are `menu-item`. `palette-heading` names a group. `palette-status` is the line for when nothing matches. `palette-keys` shows the keys that work, where there is a keyboard to press.

```html
<dialog class="dialog palette" aria-label="Commands">
  <div class="palette-field">
    <span class="icon-magnifying-glass"></span>
    <input type="text" name="command" role="combobox" aria-expanded="true" aria-controls="commands" aria-autocomplete="list" aria-activedescendant="command-scan" aria-label="Search commands" placeholder="Search commands" />
    <form method="dialog">
      <button type="submit" class="btn btn-ghost btn-sm" aria-label="Esc, close"><kbd class="kbd pointer-coarse:hidden">Esc</kbd><span class="icon-x hidden pointer-coarse:block"></span></button>
    </form>
  </div>
  <div class="palette-list" id="commands" role="listbox" aria-label="Commands">
    <p class="palette-heading" role="presentation">Scan</p>
    <button type="button" class="menu-item" role="option" id="command-scan" tabindex="-1" aria-selected="true"><span class="icon-play"></span>Scan this Mac</button>
    <button type="button" class="menu-item" role="option" id="command-last" tabindex="-1" aria-selected="false"><span class="icon-clock-counter-clockwise"></span>Show the last scan</button>
  </div>
  <p class="palette-status" role="status"></p>
  <div class="palette-keys" aria-hidden="true">
    <span><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd>Move</span>
    <span><kbd class="kbd">Enter</kbd>Run</span>
  </div>
</dialog>
```

Focus stays in the field. The row the arrow keys are on carries `aria-selected="true"` and takes the selection tint, and the field names it with `aria-activedescendant`. A row is any element with `role="option"`. One that acts by itself is a button or a link with `tabindex="-1"`, so Tab passes the list by.

With the theme's script, Down and Up move that mark through the rows on show and go round at each end. Enter in the field presses the marked row, and a press on a row closes the palette, unless the row is marked `data-keep-open`. The pointer marks the row it moves over. After the mark moves, the script fires `bruhs:select` on the `palette-list`, with the row as `detail.item`. `data-hotkey="k"` on the palette opens and closes it on Command K or Control K. Held down, the keys toggle it once. On a keyboard that types another script, the key in that letter's place works. A palette inside `data-bruhs="off"` opens on no key.

Add `data-filter` to the palette and the script filters it. Typing leaves the rows that hold every word typed, in their own words or in their `data-keywords`. A heading with no row left under it is hidden, and when no row is left, `palette-status` says "Nothing matches" and what was typed. Opening the palette empties the field and marks the first row. Rows that arrive while it is open are filtered too. With nothing typed, the script writes nothing in `palette-status`. Without `data-filter` the rows are yours to draw: the script keeps one marked as they change, and leaves the field to you.

Without the script, leave `tabindex="-1"` off the rows, so that Tab reaches them.

Say what a row is with words, such as "Current" at its end, and not with a second tint: the tint is where the keys are.

The palette opens near the top of the window and is 34rem tall at most. Its list scrolls. On a phone it sits clear of the keyboard and its rows are 44px. The close button says Esc where there is a key for it and shows a cross under a finger, by the two utilities on what it holds.

Enter runs the main thing a row does. Where a row can do more, such as copy as well as open, name a menu with `data-actions` on the row, inside the palette:

```html
<button type="button" class="menu-item" role="option" id="file-report" tabindex="-1" aria-selected="true" data-actions="file-actions" aria-haspopup="menu"><span class="icon-file-text"></span>Report.pdf<span class="icon-dots-three ml-auto hidden pointer-coarse:block" aria-hidden="true"></span></button>

<div class="popover w-56" id="file-actions" popover role="menu" aria-label="Actions">
  <button type="button" class="menu-item hidden pointer-coarse:flex" role="menuitem" data-run>Open file</button>
  <button type="button" class="menu-item" role="menuitem">Copy the path</button>
  <button type="button" class="menu-item menu-item-danger" role="menuitem">Move to Trash</button>
</div>
```

The Right arrow at the end of the query opens actions. Left or Escape returns. With `aria-haspopup="menu"`, tapping the option opens its menu too. Include the primary action there with `data-run`. Actions close both unless marked `data-keep-open`. To fill a shared menu listen for `bruhs:actions` on the row with `detail.item` and `detail.menu`. Show Actions in `palette-keys`. Safari before 17 lacks `popover`.

Everything a palette offers must be reachable some other way as well.

### 10.28 List row

Use `list-row` for a row of a list that opens something. Put it on the link or the button itself, so the whole row is what a person presses.

```html
<ul role="list" class="-mx-3 flex flex-col">
  <li>
    <a href="/patients/felix-brandt" class="list-row">
      <span class="min-w-0 flex-1">
        <span class="block truncate font-medium">Felix Brandt</span>
        <span class="block truncate text-body-sm text-fg-secondary">Next visit Jan 7</span>
      </span>
      <span class="icon-caret-right text-fg-secondary"></span>
    </a>
  </li>
</ul>
```

The caret says that the row opens. Don't add a "View" link beside it.

It takes the plain fill under the pointer. The row that is open now takes the selection tint: mark a link with `aria-current="true"` and a button with `aria-pressed="true"`. A row that can't be used takes `aria-disabled="true"`, or `disabled` when it is a button.

A link can't hold a button. A row with an action of its own as well, such as a menu, is a `table` row with a `row-link`: see section 10.21. In a floating menu, use `menu-item`.

### 10.29 Sidebar

Put `sidebar` on the `nav`, `sidebar-heading` on the name of a group and `sidebar-item` on each link. Move `aria-current="page"` to the current link on each page change.

```html
<nav class="sidebar w-56" aria-label="Shop">
  <ul role="list">
    <li><a href="/" class="sidebar-item">Activity</a></li>
    <li><a href="/orders" class="sidebar-item" aria-current="page">Orders<span class="ml-auto text-label-sm text-fg-secondary tabular-nums">12</span></a></li>
  </ul>
  <div>
    <p class="sidebar-heading" id="stock">Stock</p>
    <ul role="list" aria-labelledby="stock">
      <li><a href="/products" class="sidebar-item">Products</a></li>
      <li><a href="/suppliers" class="sidebar-item">Suppliers</a></li>
    </ul>
  </div>
</nav>
```

A sidebar is quieter than the page it leads to. It sits on the canvas in secondary text, with a `border-hairline` between the two and no fill of its own. The current place takes a neutral fill, the full text color and medium weight. It doesn't take the selection tint, since it is on show the whole time, and it has no colored bar.

Give every item an icon or none. Put a count at the end only where the person acts on it, such as orders to pack. Cut a long name with `min-w-0 truncate` on a span around it.

Below `lg:` the sidebar goes away. Put the same links in a `sheet` that a button opens. Under a finger each is 44px tall.

### 10.30 Copy button

Put `copy-button` beside `btn`. `copy-idle` holds what it says at rest and `copy-done` what it says once it has copied.

```html
<button type="button" class="btn btn-ghost btn-sm copy-button pl-2" data-copy-text="pnpm add ./bruhs-theme.tgz">
  <span class="copy-idle"><span class="icon-copy"></span>Copy</span>
  <span class="copy-done"><span class="icon-check"></span>Copied</span>
</button>
```

Both sit in the same place, so the button is as wide as the longer one and never changes size.

With the theme's script a press copies `data-copy-text`. `data-copy-from="install"` names an element by its `id` instead, and is the better one where the text is on the page. It copies what is in a field, or an element's words as a person sees them: with their lines and first indent, and without what is hidden or can't be selected. The script marks the button `data-copied` for a moment and tells a screen reader what `copy-done` says.

With no text, or an `id` that isn't on the page, nothing is copied and the clipboard is left as it was. `bruhs:copy` then says `ok: false`. When the browser refuses, a toast says so, and the text `data-copy-from` names is selected for the person to copy. A button with `aria-disabled="true"` copies nothing.

A button with only an icon has an `aria-label` and a word for a screen reader in `copy-done`:

```html
<button type="button" class="btn btn-ghost btn-icon copy-button" aria-label="Copy link" data-copy-text="https://design.bruhs.dev">
  <span class="copy-idle"><span class="icon-link-simple"></span></span>
  <span class="copy-done"><span class="icon-check"></span><span class="sr-only">Copied</span></span>
</button>
```

The script fires `bruhs:copy` on the button after each try, with `detail.ok` and `detail.text`. Call `preventDefault()` on it to say how it went in your own words. An app that works out the text at the press calls `copy()`: see [The script](guide/script.md).

Say "Copied" on the button and nowhere else. Without the script the button does nothing, so show it only once the script has loaded.

### 10.31 Divided grid

```html
<ul role="list" class="grid grid-cols-3">
  <li class="p-6"><!-- first item: no left border --></li>
  <li class="p-6 [&:not(:nth-child(3n+1))]:border-l [&:not(:nth-child(3n+1))]:border-hairline"></li>
  <li class="p-6 [&:not(:nth-child(3n+1))]:border-l [&:not(:nth-child(3n+1))]:border-hairline"></li>
</ul>
```

Adjust dividers when the column count changes at a breakpoint.

### 10.32 Slider

Put `range` on a native slider. It is the browser's own, in the accent, so its keys and its touch are the system's. It fills the width it is given.

```html
<div class="field">
  <div class="flex justify-between">
    <label for="volume" class="text-label">Volume</label>
    <output for="volume" class="text-label text-fg-secondary tabular-nums">60%</output>
  </div>
  <input type="range" id="volume" name="volume" min="0" max="100" step="5" value="60" class="range" />
</div>
```

Use one where the feel of a value matters more than the exact number, and show the number beside the label. Update the `output` on the slider's `input` event. For an exact number, use a field.

### 10.33 A whole form

Validate on submit. Focus the first error and clear each as soon as it’s fixed. Keep Save pressable until the request starts. Use `autocomplete` and mark optional fields.

```html
<form id="account" class="flex flex-col gap-6" novalidate>
  <div class="field">
    <label for="account-name">Name</label>
    <input id="account-name" name="name" autocomplete="name" required class="input" />
    <p id="account-name-error" class="field-error" hidden>Enter your name.</p>
  </div>
  <div class="alert tone-critical" role="alert" hidden>
    <span class="icon-warning-circle"></span>
    <p>Couldn’t create your account. Your entries are still here.</p>
  </div>
  <button type="submit" class="btn btn-primary self-start">Create account</button>
</form>
```

Have `save` reject on failure. Show the alert above the button and keep the values for retry.

```js
import { toast } from "@bruhs/theme/script";

const form = document.querySelector("#account");
const button = form.querySelector("button");
const failure = form.querySelector(".alert");

function check(field) {
  const error = document.getElementById(`${field.id}-error`);
  error.hidden = field.checkValidity();
  if (error.hidden) {
    field.removeAttribute("aria-invalid");
    field.removeAttribute("aria-describedby");
  } else {
    field.setAttribute("aria-invalid", "true");
    field.setAttribute("aria-describedby", error.id);
  }
  return error.hidden;
}

form.oninput = ({ target }) => {
  if (target.hasAttribute("aria-invalid")) check(target);
};
form.onsubmit = async (event) => {
  event.preventDefault();
  if (button.ariaBusy === "true") return;
  const wrong = [...form.querySelectorAll("[required]")].filter(field => !check(field));
  if (wrong.length) return wrong[0].focus();

  failure.hidden = true;
  button.ariaBusy = button.ariaDisabled = "true";
  try {
    await save(new FormData(form));
    button.textContent = "Create account";
    form.reset();
    toast("Account created");
  } catch {
    failure.hidden = false;
    button.textContent = "Try again";
  } finally {
    button.removeAttribute("aria-busy");
    button.removeAttribute("aria-disabled");
  }
};
```

### 10.34 Avatar

Put `avatar` on a person's picture or initials (32px, `avatar-sm` 24px, `avatar-lg` 40px). The name is beside it, so the picture has an empty `alt`.

```html
<span class="flex items-center gap-2 text-body-sm">
  <img src="/people/felix.jpg" alt="" width="32" height="32" class="avatar" />Felix Brandt
</span>
<span class="flex items-center gap-2 text-body-sm">
  <span aria-hidden="true" class="avatar">FB</span>Felix Brandt
</span>
```

With no picture, show one or two initials on the neutral fill. Don't pick a color from the name: a color here means something. Where a picture stands with no name beside it, the name is its `alt`.

### 10.35 Pagination

Say which rows are on show and how many there are. Two links move through them.

```html
<nav class="flex flex-wrap items-center justify-between gap-4" aria-label="Pages of orders">
  <p class="text-body-sm text-fg-secondary tabular-nums">21 to 40 of 1,284</p>
  <div class="flex flex-wrap gap-2">
    <a href="?page=1" rel="prev" class="btn btn-outline btn-sm">Previous</a>
    <a href="?page=3" rel="next" class="btn btn-outline btn-sm">Next</a>
  </div>
</nav>
```

On the first and last page the link that goes nowhere loses its `href` and takes `aria-disabled="true"`, so the other keeps its place. Keep the page in the address. A list people search needs a good search more than page numbers.

---

## 11. Icons

Write an icon as one class on an empty element.

```html
<span class="icon-copy"></span>
```

The class comes with the theme. There is nothing to install and nothing to import. Find an icon at [design.bruhs.dev/icons](https://design.bruhs.dev/icons).

### Whose drawing

All 163 icons (147 core UI icons, 7 Bruh faces and 9 palette fruits) are Bruhs' own drawings. [Native apps](guide/native-apps.md) lists the 147 core icons with their SF Symbols. Each is drawn at 16, 20 and 24 in one 1.5px stroke, with straight edges on the pixel grid and flat ends, so it stays sharp on a standard screen. A gap between two parts holds a whole pixel there.

### Sizes

| Class | Size | Use |
|-------|------|-----|
| `icon-<name>` | 16px | App interfaces and beside `text-body-sm` |
| `icon-<name>/20` | 20px | Navigation and marketing pages |
| `icon-<name>/24` | 24px | Feature rows and empty states |

The standard outline stays 1.5px wide at all three sizes. Fruit stems, leaves and rind textures taper to keep their silhouettes clear.

A size utility on the same element wins. `icon-copy size-3.5` is the 16px drawing at 14px.

### Fill

Add `-fill` for the solid cut, at any size: `icon-lock-fill`, `icon-lock-fill/24`. Use it for a selected state, beside the outline for the unselected one.

46 core icons (including `bell`, `bookmark`, `check-circle`, `clock`, `cloud`, `copy`, `envelope`, `eye`, `folder`, `gear`, `heart`, `house`, `info`, `lock`, `shield-check`, `sidebar-simple`, `squares-four`, `star`, `trash`, `user`, `warning` and `x-circle`) have matched fill cuts on the same grid. Pure stroke icons, faces and fruits have no fill cut.

### Faces and fruits

Sixteen icons are Bruhs' alone. No other set has them.

| Icons | Classes |
|-------|---------|
| The Bruh's faces | `icon-bruh`, `icon-bruh-happy`, `icon-bruh-sad`, `icon-bruh-surprised`, `icon-bruh-wink`, `icon-bruh-asleep`, `icon-bruh-dead` |
| The fruits the colors are named for | `icon-lychee`, `icon-persimmon`, `icon-durian`, `icon-pandan`, `icon-blueberry`, `icon-mangosteen`, `icon-dragonfruit`, `icon-rambutan`, `icon-longan` |

They come in all three standard sizes and take the text's color, like any icon. They have no fill cut and no SF Symbol, and `@bruhs/theme/icons` does not carry them.

For a palette heading at 32–48px, use the fruit’s detailed 40px drawing. Only the nine fruits have a `/40` class. Keep the fruit name beside the drawing.

```html
<span class="icon-dragonfruit/40" aria-hidden="true"></span>
```

A face is a solid with the face cut out of it, so it holds at any size. For an empty state, write its largest drawing and give it a size.

```html
<span class="icon-bruh-asleep/24 size-10 text-fg-tertiary"></span>
```

### On a pseudo-element

An icon needs no element of its own. `before:icon-check` draws a check before an element's content. It takes a size and a color as any icon does, as in `before:size-3.5`.

### Color and alignment

An icon takes the color of the text around it. Set it with a text color, such as `text-fg-secondary` or `text-accent`.

Put an icon and its label in a flex row with `items-center`. An icon never shrinks there. In running text it sits on the middle of the line.

### Naming

An icon is an empty element, so a screen reader passes over it. The control around it carries the name: its visible label, or an `aria-label` when the icon stands alone.

### Buttons with only an icon

Use `btn btn-icon` with an `aria-label`: see section 10.1.

### Rules

Write the class out whole. Tailwind reads your source as text, so a class put together in code from a name draws nothing. Choose between whole classes instead.

```tsx
<span className={locked ? "icon-lock" : "icon-lock-open"} />
```

Place icons directly in the layout. Skip decorative boxes and circles behind them.

Never put an emoji where an icon goes. Every system draws it its own way, it takes no color from the text, and a screen reader says its name. An emoji belongs in what people write themselves. The linter's `emoji` rule names the icon to use.

Use no other icon set. `bruhs-theme-lint` reports an import of one. It also reports an icon class that names no icon, and a fill cut asked of a face or a fruit. Either would otherwise draw nothing and say nothing.

`icon-` is the theme's prefix. Give a class of your own another name: one called `icon-list` would draw the list, and one called `icon-bruh` the Bruh's face.

In forced colors an icon takes the color the system gives the text around it, whatever color class it carries. It prints in its own color.

### On a canvas

`@bruhs/theme/icons` exports the drawings of the 147 core icons, the ones [Native apps](guide/native-apps.md) lists. Use it for a canvas, or for an SVG you build yourself.

```ts
import { icon, lock } from "@bruhs/theme/icons";

const { box, paths } = icon(lock, { fill: true });
context.scale(size / box, size / box);
for (const d of paths) context.fill(new Path2D(d));
```

`icon()` takes `size` (16, 20 or 24) and `fill`. `box` is the width of the grid the paths are drawn on. Import each icon by name, and a bundler carries those and no others.

### Compiled CSS

`dist/bruhs.css` holds the core icons, the faces and the fruits at 16, 20 and 24, without the fill cut. It also includes the nine fruits at 40px. For a fill cut or any other icon, use the Tailwind setup.

---

## 12. Global document setup

The theme sets font smoothing on `<html>` and turns off faked italics there. It sets the `canvas` and `fg` roles on `<body>`. The roles set `color-scheme`: dark unless the page opts in to light. See Appearance in section 3.

Monaspace Neon is the default `font-sans` and `font-mono` family. Every `:focus-visible` element gets a 2px outline in the `accent` role at a 2px offset.

Start from the whole page in the Quick start. Without its `doctype` a browser lays the page out by old rules. Without its `viewport` line a phone shows it at a desktop's width.

Keep the default body colors and focus ring. Override the focus color when it carries meaning, as `btn-danger` does with the critical status color.

### Page frame

| Part | Why |
|---|---|
| The skip link | The first thing Tab reaches. It takes the keyboard past the places to `main`, which carries `tabindex="-1"` so focus can land there. |
| `isolate min-h-dvh` around the app | Keeps the app's layers under a dialog or a menu put at the end of `body`, and fills a phone's window as its bars come and go. |
| `header` with `sticky top-0 z-sticky bg-canvas` | Stays, and hides what scrolls under it. |
| `sidebar hidden lg:flex` | The places, from 1,024px up. |
| `sheet` with the same links | The places below that, behind a button named "Menu". `closedby="any"` closes it on a press outside. |
| `main` with `min-w-0 flex-1` | Takes the room there is. Without `min-w-0` a wide table pushes the page sideways. |

Use one `header`, one `main` and one `h1`. Mark the current place in both lists of links. Where a router swaps the page without loading it, close the sheet and move focus to `main` when a link is followed.

An app with two or three places needs no sidebar. Put them in the header, as links in a `nav`.

### Scroll bars

The theme draws every scroll bar: thin, rounded and neutral, on no track. Write no style for one, and don't hide one where nothing else says there is more.

On many systems a bar takes room, and everything beside it moves when it appears. Hold the room with `scrollbar-gutter-stable` on what scrolls: on a list that grows, or on `<html>` for a site with short pages and long ones.

```html
<ul role="list" class="flex max-h-80 flex-col overflow-y-auto scrollbar-gutter-stable">
```

Scroll one thing at a time. A list that scrolls inside a page that scrolls stops the wheel halfway.

---

## 13. Accessibility

Give every form control a `name` and an accessible label. Connect a `<label>` with `for` and `id`, or use `aria-label`. Set each button's `type` to `submit` for submission or `button` for other actions.

Safari can drop list semantics when markers are hidden. Add `role="list"` to unmarked lists outside `<nav>`. Lists with `list-disc`, `list-decimal` or visible markers in `prose` already qualify. The linter checks this.

Keep touch targets at least 44px square. Separate a field and its button with a gap or put the button inside the field. Keep focus visible. Use `-outline-offset-1` to keep the ring inside a text field.

Use primary or secondary text on hoverable or selectable rows. Tertiary text meets 4.5:1 on resting surfaces and in fields. Include words or a symbol for each state so it survives forced colors.

---

## 14. Required design rules

Use tone and `inset-ring` for depth. Bruhs omits Tailwind's drop shadows from `shadow-xs` through `shadow-2xl`.

Use fruit radius names. Default classes such as `rounded-sm` and `rounded-full` aren't part of Bruhs.

Use `longan-950` for the canvas and rambutan for foreground details. Keep pure black and the gray, slate, zinc and neutral scales out of the palette. In an app that supports light, reach them through roles.

Let `.text-*` roles set their fonts. Use `font-semibold` or `font-medium` for emphasis instead of `font-bold`.

Use icons at 16, 20 or 24 and place them directly in the layout. A size between those goes on the 16px drawing, as in `icon-copy size-3.5`.

Set text people read in `text-body`, or in `text-body-sm` where a layout is dense. Keep `text-label-sm` for labels and notes. Use three sizes at most on one card, dialog or panel, and put no small label above a heading.

Leave colored bars off the side of a card, a row or an alert. Say a state with words, and with a `badge` where the item is an exception. A neutral `border-hairline` between columns is a divider, and is fine. The linter's `edge` rule checks this.

Give each task one control. Keep the main action visible when examples, code or advanced options are closed.

---

## 15. Opacity conventions

A tone is the soft tint of a fruit, with its text and its ring, in every appearance. Reach for one first: `tone-pandan` with `bg-(--tone-soft)`, or a `badge`. See Tones in section 3.

In a dark-only app, the same tint can be written with opacity modifiers on the scale:

| Pattern | Use for |
|---------|---------|
| `-500/15` | A soft background for a shape of your own, such as a tinted panel |
| `-400/20` | Soft ring pairing for `-500/15` backgrounds |
| `-400/30` | Outline ring on a transparent background |
| `--ring-5`, `--ring-10`, `--ring-15`, `--ring-20` | Ring strengths on surfaces, in any appearance |
| `white/5`, `white/10`, `white/15`, `white/20` | Elevation rings in a dark-only app |
| `bg-scrim` | Modal / drawer scrim |

---

## 16. Focus and states

Keep the theme's keyboard focus ring. Change its color or offset when needed, as in `focus-visible:outline-lychee-400`.

The `input` class keeps focus inside the field, and `select` does on its wrapper. For a custom field, add `focus-visible:-outline-offset-1`.

Add `surface-interactive` to a surface that can be pressed. Its ring grows stronger under the pointer. For a shape of your own, go one step up, as from `--ring-5` to `--ring-10`.

A row has two fills. `bg-fill-hover` is where the pointer or the arrow keys are. `bg-selection` is the choice made. `menu-item` draws both from its attributes: see section 10.5.

The `btn` classes carry their own pressed state, in every tone. It is what a finger sees, since a finger has no hover. For a custom filled control, darken the fill by less than a full step: the accent's label on `bg-persimmon-600` is 4.22:1. Use `active:scale-[0.98]` for subtle size feedback.

Use `opacity-60` and `cursor-not-allowed` for disabled styles. Apply the `disabled:` variant to interactive children.

### Waiting

Most waits are over before a person notices them. A spinner that shows for a tenth of a second makes the app feel slower than showing nothing.

| The wait | Show |
|---|---|
| Under 200ms | Nothing |
| Longer | A `skeleton` where the shape is known, a `spinner` where it is not |
| Longer than ten seconds, or of a known length | A `progress` with what is being done, and a way to stop it |

`show-late` does the first row. Put it on the box around the spinner or the skeleton. It holds the room from the start and shows what is inside after 200ms.

```html
<p class="show-late flex items-center gap-2 text-body-sm text-fg-secondary" role="status">
  <span class="spinner size-4" aria-hidden="true"></span>Loading orders
</p>
```

Once it shows, keep it for 300ms, even if the data arrives sooner. Something that appears and goes at once reads as a fault.

A button that is working keeps its size and its name, and shows a spinner in place of its words. It can't be pressed twice. See section 10.1.

### Changes

Show a change at once when it nearly always succeeds, such as a star, a rename or a new order of rows. Send it behind the scenes. If it fails, put back what was there and say so in a toast with "Try again".

Wait for the answer when a wrong one would cost something: a payment, a message to someone else, a name that must be free.

Offer Undo for what can be undone, and ask first only for what can't.

### The address

Someone who reloads the page, goes back or sends the link should see what they were looking at. Keep in the address whatever changes what the page shows:

| Keep in the address | Leave out |
|---|---|
| A search, a filter and a sort | What is typed and not sent |
| The open tab or panel | An open menu or tooltip |
| The page of a long list | Where the pointer or focus is |
| The thing that is open beside a list | Anything private, such as an email address |

Add a step to the history for what a person would go back from, such as opening a panel. Replace the address for what they adjust, such as each letter of a search.

Going back also brings back the scroll position and what was typed in a form.

---

## 17. Writing

Help people predict what happens next. Check the handler and state changes. Write the controls first. Hide the description. What could someone still misunderstand? Restore only those facts at the point of choice. Flag any missing fact that could change the decision. Leave clear copy alone.

Name the thing in a heading. Start there, without a welcome, slogan or label. Use a verb and object for actions, such as "Send invite". Show an example in place of a feature list. Cut repeated instructions. The linter catches exact repeats (`repeated-copy`). Read for paraphrases too.

Use sentence case, one idea per paragraph, lists for choices, numbered steps for sequences and tables for comparisons. Preserve product names and code identifiers. Use lowercase for conversational replies outside the product.

### Scope

Name the immediate action. Use "Request access" if approval is needed, "Join workspace" for immediate access.

Check whether the action covers the selection, page or all matches. "Export 4 selected rows" and "Export all 280 matches" can appear over the same table. Disclose unexpected fields or recipients.

Before cancellation, say when access ends, what renews, what's refunded and what's due. Verify amounts and dates.

### State

Report only confirmed progress. Use "Sending to Lee" while waiting, "Sent to Lee" after the server accepts it and "Delivered to Lee" after a delivery receipt. Distinguish first use, loading, no matches and failure.

### Recovery

Say what failed, what survived and how to continue. Use "Resume upload" for saved progress, "Retry upload" to restart with the same file and "Choose file" with the limit for an oversized file. Never guess a cause, guarantee or undo window.

### Plain characters

Use letters, numbers, commas and full stops.

| Leave out | Write |
|---|---|
| A dash between clauses | A comma or two sentences |
| A bullet or middle dot between facts | A gap, labels or a list |
| An ellipsis after a wait | "Scanning your disk". Use `truncate` for long names |
| An arrow, check or star | An icon |
| `¶`, `§`, `†` | Nothing |
| Quotes around button names | Press Return next to your order |

Keep signs in `kbd`, code and addresses. Apps with their own voice can use `--skip character` for the linter's `character` rule.

### Numbers and dates

Show a number only if it is true and useful. Until there's data, show an empty state without sample figures. Use `Intl.NumberFormat`, `Intl.DateTimeFormat` and `<time datetime="2025-12-29">`.

| Kind | Write |
|---|---|
| Count | `1,284`. Use `tabular-nums` in columns and for changing values |
| Size | `38.7 GB`, one decimal at most |
| Share | `62%` |
| Date | `Dec 29`. Use `Dec 29, 2025` for other years |
| Recent time | `3 minutes ago`. After a day, the date |
| Range | `21 to 40` |
| Nothing | `None` or a count of `0`. Never a blank cell |

---

## 18. When in doubt

Start with whitespace. Add a divider or surface only when the content needs more separation.

Build new patterns from the existing tokens. Use the classes in section 10 across frameworks.

### Before you start

Look at how three real apps solve the same screen. Note what all three do, such as the total beside the button that pays it, and start from that. People know it already. Differ where Bruhs has a reason to.

### Before you ship

Change one fact at a time. Check that the words still fit the result, including singular and plural counts.

Read the screen at phone width. Hide each badge, icon, line of help and secondary action in turn. What decision gets harder? Restore only what helps. Keep labels, focus, warnings and error recovery available to everyone.

| Look for | Then |
|---|---|
| A greeting or a repeated instruction | Delete it |
| Figures nobody acts on, or nobody measured | Delete them |
| A filter over a list that fits on one screen | Delete it until the list is long |
| A third line in every row | Keep the one a person chooses by |
| A badge on every row | Keep it on the exception |
| A "View" button on every row | Make the row the target |
| Two filled buttons | Keep the main one filled |
| A button that says OK or Submit | Name what it does |
| A label over a heading, or a dot that is always live | Delete it |
| A fourth size of type, or a second control for one job | Use what is there |
| A gradient, a glow or an emoji | Use a flat color, or an icon |
| A spinner that flashes | Put `show-late` around it |
| Something that jumps as the page loads | Hold its room |

### Verify the interface

Run the project's checks and its installed `bruhs-theme-lint` for web UI. Inspect the rendered screen on desktop and a narrow touch viewport. Try the main task, error recovery and keyboard navigation. Check visible focus, contrast, reduced motion and 200% text.

Scroll with a field focused and the software keyboard open. Keep essential actions reachable. Check that sticky controls clear anchor targets and the last row. Show when tables or code scroll sideways. Keep touch targets at least 44px square.

Report the views and interactions you tested, the results and any gaps. Distinguish emulation from device testing. Leave visual verification open if you could not inspect the result.
