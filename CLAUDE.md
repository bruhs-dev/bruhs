# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

For design system work, follow [the repository instructions](AGENTS.md).

## Project Overview

This is a personal design system monorepo called "Bruhs" featuring a unique fruit-themed color palette and customizable emoji-like logo system. The project uses modern web technologies with a focus on performance and developer experience.

## Development Commands

**Start development server:**
```bash
pnpm dev:design
```
Starts the design system documentation site. Dev servers run through
[portless](https://github.com/vercel-labs/portless), so each app is served at a stable
named URL instead of a port: `design-bruhs.localhost`, `www-bruhs.localhost`,
`storage-bruhs.localhost`, `outside-bruhs.localhost`, `longidude-bruhs.localhost`. The first run
starts an HTTPS proxy (may prompt for sudo to bind port 443). Set `PORTLESS=0` before any
`pnpm dev:*` command to bypass the proxy and use the plain port.


**Type checking and linting:**
```bash
pnpm check:design
pnpm check:www
pnpm check:storage
```
Type checking for individual apps. The design and www apps use Astro's TypeScript checker, while storage uses Biome for linting.

**Build all packages:**
```bash
pnpm build
```
Builds both the UI package and design system app using Turborepo.

**Start landing page:**
```bash
pnpm dev:www
```
Starts the simple landing page on default port.

**Package management:**
Always use `pnpm` for installing dependencies. This is a pnpm workspace with strict dependency management.

## Architecture

### Monorepo Structure
- **`apps/design/`** - Astro 7 static site for design system documentation
- **`apps/www/`** - Simple landing page/portfolio site (Astro 7)
- **`apps/outside/`** - Outside, the Expo pixel step MMO. Follow `apps/outside/AGENTS.md`, including its standing goal: keep polishing the game every session
- **`apps/outside-site/`** - Outside's landing page and waitlist for `outside.bruhs.app` (static Astro 7). Renders the game's own sprites, scenes and data from `apps/outside` at build time
- **`apps/longidude/`** - Longidude, the daily word game for `bruhs.io/longidude` (static Astro 7 with one React island; `apps/accounts` keeps the voyages of players who sign in). See its `README.md` before adding lists or days
- **`apps/api/`** - `bruhs-api`, the shared Convex backend
- **`apps/accounts/`** - `bruhs-accounts`, the Convex backend for Bruhs accounts: signing in with Google, and what each product saves for a person. See its `README.md`
- **`apps/storage/`** - Pith, the Mac disk space app, and its TanStack Start web app
- **`apps/report/`** - The bug report form that the apps link to (Astro 7)
- **`packages/ui/`** - `@bruhs/theme`: the tokens, component classes, script, linter and commands. It ships classes and no components. `AGENTS.md` there is the guide to it, with six subjects in `guide/`
- **`packages/swift/`** - `BruhsTheme`, the theme's Swift package for Mac apps

### Docs
Docs sit beside what they describe: `apps/<app>/docs/` or `packages/<package>/docs/`. This overrides any skill's default, so nothing goes in `docs/superpowers/` or a top-level `docs/`.
- One subject: `design.md`, `plan.md`, `rulings.md`, with mockups and prototypes in `sketches/`
- Several subjects: a folder for each, such as `packages/ui/docs/colour-roles/`. `packages/ui/docs/overview.md` is the design system's whole direction
- Several plans for one design: `plan-<part>.md`
- No dates in file names. The date goes at the top of the document

### Technology Stack
- **Astro 7** - Static site generator, with React islands where an app needs them
- **TanStack Start** - Full-stack React framework with SSR (storage app)
- **React 19** - The storage app and Longidude
- **TailwindCSS 4** - Utility-first CSS with custom design tokens
- **TypeScript 6 and 7** - Strict mode enabled. Each app names its own
- **Turborepo** - Build orchestration
- **pnpm workspaces** - Package management
- **Shiki** - Code syntax highlighting
- **Biome v2** - Fast linting and code checking (storage, outside, api and accounts)
- **Vite** - Fast build tool for TanStack Start application

### Design System Architecture

**Color Palette:**
The design system uses a unique fruit-themed color naming convention:
- **Lychee** (red), **Persimmon** (orange), **Durian** (yellow)
- **Pandan** (green), **Blueberry** (blue), **Mangosteen** (purple), **Dragonfruit** (pink)
- **Rambutan** (warm gray/foreground), **Longan** (brown/background)

These names must match the tokens in `packages/ui/src/styles/base.css` (`--color-<name>-<step>`); a name that isn't defined there renders as no color at all.
- **Bruh colors** (special branding colors)

All colors use OKLCH color space with 11-step scales (50-950) defined in CSS custom properties at `packages/ui/src/styles/base.css`.

**Typography:**
- **Monaspace** variable font family (Argon, Krypton, Neon, Radon, Xenon)
- Responsive type scale: Display → Headings → Body → Labels → Code → Interactive
- Self-hosted fonts for performance and privacy
- Research-based line heights and letter spacing

**Component Strategy:**
- Static content uses Astro components (`.astro` files)
- What two apps share is a class in `packages/ui/src/styles/components.css`, on native HTML. The package has no React components
- What markup can't do is in the theme's optional script, `packages/ui/src/script/`
- App-specific components stay in `apps/design/src/components/`

### Logo System
The "Bruhs" logo is a customizable SVG system with:
- Three variants: `left`, `original`, `right` (different eye positions)
- Dynamic color variations using the fruit color palette
- One geometry, `bruhGeometry` from `@bruhs/theme/logo`, that every drawing of it is made from

## Development Guidelines

**When working with colors:**
- Use the established fruit-themed naming convention
- Define new colors in OKLCH color space
- Add to `packages/ui/src/styles/base.css` with 11-step scales
- Use semantic names when possible

**When adding components:**
- Shared → a class in `packages/ui/`, with its section in `AGENTS.md`, a demo in `apps/design` and a changelog entry
- Design system specific → `apps/design/src/components/`
- Use TypeScript interfaces for props
- Follow existing naming patterns

**Performance considerations:**
- Favor static generation over client-side rendering
- Use React components only when interactivity is needed
- Add `client:visible` or similar directives appropriately
- Keep bundle size minimal

**Styling approach:**
- Use TailwindCSS utilities first
- Custom CSS should use design tokens (CSS custom properties)
- Responsive design is mobile-first
- Dark theme is the default (longan backgrounds, rambutan text)

## Code Examples and Documentation

The site builds its pages from the guide's own sections and its demos from one string each, so code and demo can't drift. The Logo page (`LogoPicker.astro`) also prints a React component to copy, from `apps/design/src/utils/logo-code.ts`. Keep that code free of dependencies.

After publishing `@bruhs/theme`, set `PUBLISHED` in `apps/design/src/site/published.ts`. Until it matches, Get started says that npm is behind.

## Key File Locations

**Design Tokens:**
- `packages/ui/src/styles/base.css` - All color definitions and CSS custom properties
- `packages/ui/src/styles/roles.css` - What each color is for in dark, light and increased contrast. Generated, as `src/lib/tokens.json` is
- `packages/ui/fonts/` - Self-hosted Monaspace font files

**Configuration:**
- `turbo.json` - Build pipeline configuration with dependency management
- `pnpm-workspace.yaml` - Workspace definition for apps and packages
- `astro.config.mjs` in each Astro app - Astro configuration with the Vercel adapter
- `biome.json` or `biome.jsonc` in each app that uses it - Biome linting configuration

**Data:**
- `apps/design/src/site/` - The page list, the tokens and the guide as data, which every page reads
- `apps/design/src/data/branding.ts` - The logo's expressions and palettes

## Deployment

The design system is deployed to Vercel automatically. The build process is optimized for static generation with minimal JavaScript output.