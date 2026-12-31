# Native apps

Keep native controls and system fonts for menus, dialogs and toolbars. Use Bruhs for surfaces, data, color and motion. See Pith in `apps/storage/native` for a Mac example.

## The Swift package

`packages/swift` is `BruhsTheme`, a Swift package with the tokens and the pieces every Mac app shares. Add it by path, with its product in the app's target:

```swift
dependencies: [.package(path: "../../packages/swift")],
// in the app's target
dependencies: [.product(name: "BruhsTheme", package: "swift")],
```

At launch, register the theme's Monaspace files from the folder the app ships them in. An app with its own Bigger and Smaller Text sets `BruhsType.scale` to it, and every type role follows.

```swift
import BruhsTheme

BruhsFonts.register(folder: Bundle.main.resourceURL?.appendingPathComponent("fonts"))
BruhsType.scale = { TextSize.shared.size($0) }
```

| Piece | Use for |
|---|---|
| `BruhsColor`, `BruhsNSColor`, `BruhsPalette`, `BruhsRadius`, `BruhsMotion`, `BruhsSymbol` | The tokens below |
| `BruhsFonts` | Registering Monaspace. Without the files, data falls back to the system's monospaced font |
| `BruhsType` | The type roles: Monaspace for data, the system font for words |
| `BruhsBadge` | A kind, a version or a count, in the web theme's soft neutral badge |
| `BruhsAvatar` | A circular avatar of initials in three sizes (`24`, `32` and `40 pt`), on the neutral fill with a hairline |
| `.bruhsSoft`, `.bruhsGhost`, `.bruhsSoftDanger` | Button tones for content. Toolbars and menus keep standard buttons |
| `bruhsWell()` | A recessed surface: one tone step and a hairline |
| `BruhsSidePanel` | A card of details beside the content, resized by dragging, with the arrow keys or with VoiceOver |
| `BruhsScroller`, `bruhsScrollers()` | Scroll bars in the web theme's style |
| `BruhsSkeleton` | A placeholder shaped like the content, for a wait of unknown length |

SwiftPM reads a package from a repository's root, so an app in another repository can't depend on this one by URL. Pith re-exports it from one file, so its other files need no import:

```swift
@_exported import BruhsTheme
```

## Tokens

The package holds the generated tokens. An app without the package generates its own file from the theme instead of copying values. Run the same command with `--check` in CI; it fails when the file has drifted from the CSS. The command runs the same from a checkout and from an installed package.

```sh
bruhs-theme-swift Sources/App/Theme/BruhsTokens.swift
bruhs-theme-swift Sources/App/Theme/BruhsTokens.swift --check
```

| Type | Holds |
|---|---|
| `BruhsColor` | The semantic roles in `src/lib/semantic.ts`, resolved for dark, light and Increase Contrast. They include raised surfaces, fills and control states |
| `BruhsNSColor` | The same roles as `NSColor`, for window backgrounds and AppKit drawing |
| `BruhsPalette` | Every color token as a Display P3 `NSColor` |
| `BruhsRadius` | The fruit radius scale in points |
| `BruhsMotion` | The duration scale, with standard, entrance and exit animations |
| `BruhsSymbol` | The SF Symbol for each core icon |

Use `BruhsColor` roles for surfaces, text, hairlines, wells, accents, selection and status. Use `BruhsPalette` only for data, such as chart series or file kinds.

Change a role in `semantic.ts`, not in Swift. `scripts/verify-tokens.mjs` checks that every token fits Display P3 and that every pair in `contrastChecks` keeps its contrast on every surface, in all four appearances.

## Rules

Follow the system appearance. The roles already resolve for light, dark and Increase Contrast, so don't force dark mode.

Paint windows and panels with `canvas`, under the toolbar too: set the window's `backgroundColor` to `BruhsNSColor.canvas`, set `titlebarAppearsTransparent` so macOS doesn't paint its gray band behind the toolbar, and keep content views transparent. Show a side panel of details only while something is selected. Make it a card on `surface`, with `lychee` corners and a hairline ring, inset 12 pt from the window's edges and from the toolbar so toolbar items never sit on it. Avoid SwiftUI's `.inspector`: macOS 26 draws it as a glass panel joined to the window's edge, with one rounded corner that shows as a notch against the canvas. `BruhsSidePanel` is a replacement that the user can resize and close. Focus the leading edge and use Left or Right to resize by 10 points. With VoiceOver, adjust Panel width. A menu bar popover takes the canvas edge to edge: turn on `hasFullSizeContent` so its arrow is part of the content, and size the popover to the panel plus the safe-area insets it reports.

Tint SwiftUI controls with `.tint(BruhsColor.accent)` at each window's root. The user's accent color still marks focus and menus.

Draw scroll bars as the web theme does: a thin, rounded thumb in the `scrollbar` role, on no track. `BruhsScroller` does this and keeps AppKit's overlay fading and paging. Install it on AppKit scroll views, and add `.bruhsScrollers()` to a SwiftUI `ScrollView`, to its content or to a `Form`.

Set data in Monaspace: readouts, figures, sizes, paths and times. Keep labels, buttons and sentences in the system font. Register the bundled fonts at launch with `BruhsFonts.register(folder:)` and check them in a smoke test.

Use the Bruhs accent for selection, the primary action and highlights in content, not the system accent color. Show status with `statusNormal`, `statusWarning` and `statusCritical`, always alongside a symbol or words.

Keep shadows, gradients and glows out of content. The system draws window and popover shadows; content uses flat color, tone and hairlines, as on the web.

Name what a button does: "Delete Snapshot", and "Close" where it only closes. Keep the ellipsis for a command that asks for more before it acts, such as "Choose Folder…", which is the Mac's own rule. A sentence about a wait needs none.

Draw an SF Symbol where an icon goes, never an emoji. A key's sign, such as ⌘, is type.

Don't animate live data. Values and charts update in place. Use `BruhsMotion` for changes of state, such as entering or leaving a selected range.

Put a window's title and subtitle in its title bar or toolbar. Mac windows don't use large titles inside their content.

Set text in `BruhsType` styles rather than system text styles or fixed sizes. Add a style to the scale when a view needs one.

Keep bullets, middle dots and dashes out of UI text, both between figures and in place of a missing value. Lay the parts out as elements instead. Pith's `LabeledFigure` names a figure, as in "Peak 40%", and `BruhsBadge` holds a process kind, version or count. Write ranges with "to". Leave a figure the app can't read empty and say why once per row; Pith puts a lock after the name of a process macOS protects.

Count storage in decimal units, as Finder does (995 GB), and memory in binary units, as Activity Monitor does. Pith's `formatBytes` and `formatMemory` hold the two rules.

Keep text at 4.5:1 or more on every surface role, tertiary text included: the HIG asks it of text under 18 pt, which is nearly all of a Mac app's text.

Use `BruhsPalette` hues for data only. The one exception is the disk map: its eight file kinds need eight hues that tell apart at a glance, so they use the whole fruit palette, the accent's and status colors' hues included. Where a kind shares the accent's hue, the selected block gets a ring of its label ink inside the accent.

`bruhs-theme-lint-native <folder>` fails on the system accent, system colors, large titles, text outside `BruhsType`, an indeterminate spinner, gradients, shadows, emoji, a button that says only "OK", and bullets, middle dots and dashes in UI text, whether written as characters or as escapes. Run it on the app's sources in its `check`. An app with rules of its own imports the theme's from `@bruhs/theme/lint-native` and adds them, as Pith's `scripts/lint-native.mjs` does for its System Settings opener and its disk model.

## Symbols

Use SF Symbols in native views. Each core icon has a symbol that matches it. The faces and the fruits have none. `bruhs-theme-swift` writes them into the same file as `BruhsSymbol`, under the name the class takes on the web.

```swift
Image(systemName: BruhsSymbol.magnifyingGlass)
```

| Class | SF Symbol |
|-------|-----------|
| `icon-archive` | `archivebox` |
| `icon-arrow-down` | `arrow.down` |
| `icon-arrow-elbow-left-up` | `arrow.turn.left.up` |
| `icon-arrow-left` | `arrow.left` |
| `icon-arrow-right` | `arrow.right` |
| `icon-arrow-u-up-left` | `arrow.uturn.backward` |
| `icon-arrow-u-up-right` | `arrow.uturn.forward` |
| `icon-arrow-up` | `arrow.up` |
| `icon-arrow-up-right` | `arrow.up.right` |
| `icon-arrows-clockwise` | `arrow.clockwise` |
| `icon-arrows-in` | `arrow.down.right.and.arrow.up.left` |
| `icon-arrows-left-right` | `arrow.left.arrow.right` |
| `icon-arrows-out` | `arrow.up.left.and.arrow.down.right` |
| `icon-at` | `at` |
| `icon-bell` | `bell` |
| `icon-binary` | `memorychip` |
| `icon-book-open` | `book` |
| `icon-bookmark` | `bookmark` |
| `icon-brain` | `brain` |
| `icon-calendar-blank` | `calendar` |
| `icon-camera` | `camera` |
| `icon-caret-down` | `chevron.down` |
| `icon-caret-left` | `chevron.left` |
| `icon-caret-right` | `chevron.right` |
| `icon-caret-up` | `chevron.up` |
| `icon-caret-up-down` | `chevron.up.chevron.down` |
| `icon-chart-bar` | `chart.bar` |
| `icon-chart-line` | `chart.xyaxis.line` |
| `icon-chat-circle` | `bubble.left` |
| `icon-chat-width-comfortable` | `arrow.right.and.line.vertical.and.arrow.left` |
| `icon-chat-width-full` | `arrow.left.and.right` |
| `icon-chat-width-wide` | `arrow.left.and.right.square` |
| `icon-check` | `checkmark` |
| `icon-check-circle` | `checkmark.circle` |
| `icon-circle-half` | `circle.lefthalf.filled` |
| `icon-clipboard` | `clipboard` |
| `icon-clock` | `clock` |
| `icon-clock-counter-clockwise` | `clock.arrow.circlepath` |
| `icon-cloud` | `cloud` |
| `icon-cloud-arrow-up` | `icloud.and.arrow.up` |
| `icon-code` | `chevron.left.forwardslash.chevron.right` |
| `icon-command` | `command` |
| `icon-copy` | `square.on.square` |
| `icon-credit-card` | `creditcard` |
| `icon-database` | `cylinder.split.1x2` |
| `icon-device-mobile` | `iphone` |
| `icon-dice` | `die.face.5` |
| `icon-dots-six-vertical` | `line.3.horizontal` |
| `icon-dots-three` | `ellipsis` |
| `icon-dots-three-vertical` | `ellipsis.circle` |
| `icon-download-simple` | `arrow.down.to.line` |
| `icon-envelope` | `envelope` |
| `icon-eraser` | `eraser` |
| `icon-eye` | `eye` |
| `icon-eye-slash` | `eye.slash` |
| `icon-file` | `doc` |
| `icon-file-code` | `chevron.left.slash.chevron.right` |
| `icon-file-diff` | `plus.forwardslash.minus` |
| `icon-file-plus` | `doc.badge.plus` |
| `icon-file-png` | `photo.artframe` |
| `icon-file-svg` | `beziercurve` |
| `icon-file-text` | `doc.text` |
| `icon-film-strip` | `film` |
| `icon-flag` | `flag` |
| `icon-floppy-disk` | `square.and.arrow.down` |
| `icon-folder` | `folder` |
| `icon-folder-open` | `folder.fill` |
| `icon-folder-plus` | `folder.badge.plus` |
| `icon-folder-tree` | `list.bullet.indent` |
| `icon-funnel-simple` | `line.3.horizontal.decrease` |
| `icon-gear` | `gearshape` |
| `icon-git-branch` | `arrow.triangle.branch` |
| `icon-git-pull-request` | `arrow.triangle.pull` |
| `icon-globe` | `globe` |
| `icon-hard-drive` | `internaldrive` |
| `icon-hash` | `number` |
| `icon-heart` | `heart` |
| `icon-house` | `house` |
| `icon-image` | `photo` |
| `icon-images` | `photo.on.rectangle` |
| `icon-info` | `info.circle` |
| `icon-key` | `key` |
| `icon-keyboard` | `keyboard` |
| `icon-leaf` | `leaf` |
| `icon-lightbulb` | `lightbulb` |
| `icon-link-simple` | `link` |
| `icon-list` | `list.bullet` |
| `icon-lock` | `lock` |
| `icon-lock-open` | `lock.open` |
| `icon-magnifying-glass` | `magnifyingglass` |
| `icon-microphone` | `mic` |
| `icon-microphone-slash` | `mic.slash` |
| `icon-minus` | `minus` |
| `icon-minus-circle` | `minus.circle` |
| `icon-monitor` | `display` |
| `icon-moon` | `moon` |
| `icon-music-notes` | `music.note` |
| `icon-paper-plane` | `paperplane` |
| `icon-paperclip` | `paperclip` |
| `icon-pause` | `pause` |
| `icon-pencil` | `pencil` |
| `icon-play` | `play` |
| `icon-plug` | `powerplug` |
| `icon-plus` | `plus` |
| `icon-plus-circle` | `plus.circle` |
| `icon-power` | `power` |
| `icon-pulse` | `waveform.path.ecg` |
| `icon-push-pin` | `pin` |
| `icon-question` | `questionmark` |
| `icon-rows` | `rectangle.grid.1x2` |
| `icon-scissors` | `scissors` |
| `icon-share` | `square.and.arrow.up` |
| `icon-shield-check` | `checkmark.shield` |
| `icon-shield-warning` | `exclamationmark.shield` |
| `icon-sidebar-simple` | `sidebar.left` |
| `icon-sign-in` | `arrow.right.to.line` |
| `icon-sign-out` | `rectangle.portrait.and.arrow.right` |
| `icon-skip-back` | `backward.end` |
| `icon-skip-forward` | `forward.end` |
| `icon-sliders-horizontal` | `slider.horizontal.3` |
| `icon-sort-ascending` | `text.line.first.and.arrowtriangle.forward` |
| `icon-sort-descending` | `text.line.last.and.arrowtriangle.forward` |
| `icon-sparkle` | `sparkle` |
| `icon-speaker-high` | `speaker.wave.2` |
| `icon-speaker-slash` | `speaker.slash` |
| `icon-squares-four` | `square.grid.2x2` |
| `icon-star` | `star` |
| `icon-stop` | `stop` |
| `icon-sun` | `sun.max` |
| `icon-tag` | `tag` |
| `icon-terminal` | `terminal` |
| `icon-text-aa` | `textformat.size` |
| `icon-timer` | `timer` |
| `icon-trash` | `trash` |
| `icon-trend-down` | `chart.line.downtrend.xyaxis` |
| `icon-trend-up` | `chart.line.uptrend.xyaxis` |
| `icon-upload-simple` | `arrow.up.to.line` |
| `icon-user` | `person` |
| `icon-user-plus` | `person.badge.plus` |
| `icon-users` | `person.2` |
| `icon-warning` | `exclamationmark.triangle` |
| `icon-warning-circle` | `exclamationmark.circle` |
| `icon-wifi-high` | `wifi` |
| `icon-wifi-slash` | `wifi.slash` |
| `icon-wrench` | `wrench` |
| `icon-x` | `xmark` |
| `icon-x-circle` | `xmark.circle` |

## React Native

Generate the tokens into a React Native app as one module, and check it in CI. It imports nothing, so Metro has nothing to transform.

```sh
bruhs-theme-tokens react-native src/theme/bruhs.ts
bruhs-theme-tokens react-native src/theme/bruhs.ts --check
```

| Export | Holds |
|---|---|
| `palette` | Every color as sRGB hex |
| `roles` | The public roles in `dark`, `light`, `darkContrast` and `lightContrast`. A role drawn at an alpha is an `rgba()` color, over whatever is under it |
| `radius` | The fruit radii in points |
| `motion` | `duration` in milliseconds, and each `ease` as the four numbers of its cubic Bézier curve |
| `fonts` | A name for each Monaspace family. Load the family's font under that name and use the name as a `fontFamily` |

```tsx
import { useColorScheme, View } from "react-native";
import { radius, roles } from "./theme/bruhs";

const colors = roles[useColorScheme() === "light" ? "light" : "dark"];
<View style={{ backgroundColor: colors.surfaceCard, borderRadius: radius.lychee }} />
```

The package ships Monaspace as web fonts, which a native app can't load. Take Monaspace's own OTF or TTF files from its release and load them under the names in `fonts`. Load the static weights you use: React Native draws the weights of a variable font unreliably.

Take the `darkContrast` or `lightContrast` roles while the system's Increase Contrast setting is on. `bruhs-theme-tokens palette-ts <file>` writes the palette alone, for an app with a look of its own that takes only the colors, as Outside does.
