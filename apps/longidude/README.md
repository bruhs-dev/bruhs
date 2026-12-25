# Longidude

A daily word game for `bruhs.io/longidude`. Sail a raft east on answers with the most letters, or west on ones with the fewest. Two voyages of seven questions a day, the same for everyone. It needs no account and no backend to play. `apps/api` takes the words players say we missed and adds up how voyages go, and [`apps/accounts`](../accounts/README.md) keeps the voyages of players who sign in.

The design and its reasons are in [`apps/longidude/docs/design.md`](docs/design.md).

## Run it

```bash
pnpm dev:longidude              # longidude-bruhs.localhost
PORTLESS=0 pnpm dev:longidude   # a plain port
pnpm check:longidude            # types, theme lint, icons, tests, build, what was built
```

In development, `?day=3` opens any day.

## Where things are

| Folder | What it holds |
|---|---|
| `src/data/lists` | One file for each list of things, with facts about each |
| `src/data/days.ts` | Each day's two voyages |
| `src/game` | Rules with no screen: reading an answer, scoring, saves, the lands on the way, share text |
| `src/world` | The scene, the picture to share and the sounds |
| `src/components` | The screens |

`src/world/voyage.ts` runs the scene. `art.ts`, `props.ts`, `lands.ts`, `west.ts`, `rigging.ts` and `sky.ts` draw what is in it, `trees.ts`, `shores.ts`, `clouds.ts` and `fruit.ts` have a kind for each land, `matter.ts` and `ripples.ts` move the loose pixels and the water, and `screen.ts` puts it all together under the lights. `ink.ts` needs the theme's colors before any art loads, so the page passes them in.

`life.ts` runs whatever moves by itself or answers a finger. `jumpers.ts` draws what jumps and the whale, `marks.ts` records what can be touched as a place draws itself, `pokes.ts` draws what it does then, and `secrets.ts` has the words that call an animal and the hats.

`src/game/holidays.ts` says which days are holidays, and which are a season in Pandan Bay. `trim.ts` lists what either can put on things, and each one's art is a file in `holidays/` that loads on its days only, drawn with the lights, wreaths and presents in `holidays/kit.ts`.

`planet.ts` draws the map from the small lands in `minis.ts`, `dock.ts` the jetty, the moored rafts and the jump onto one, `words.ts` the crate and the lantern under them, `crates.ts` a past day's crate, `boats.ts` an icon for each rating, and `picture.ts` the picture to share. A new land needs its look and places in `lands.ts` or `west.ts`, its fruit in `fruit.ts`, its tree in `trees.ts`, what jumps there in `jumpers.ts`, its small version in `minis.ts` and its sound in `ambience.ts`. The types say what is missing.

The lettering in `src/fonts` is made by `python3 scripts/font.py`.

`src/components/Waiting.tsx` is the loading screen, which is up until the scene has been drawn: the Bruh on its raft in the dark, putting up a sail for each letter of LOADING. It has to come with the page and move by CSS alone, because drawing the bay holds up every script on a phone for a second or more.

`pnpm run brand` draws the tab and home screen icons, the manifest and the loading screen's raft (`src/world/waiting.png`, laid out in `waiting.ts`), and the check fails if they fall behind the Bruh or its raft. `pnpm run card` draws the picture beside a shared link by running the real scene in Chrome. The check doesn't cover that one, so draw it again when Pandan Bay or the sails change. The card's address ends in a fingerprint of the picture, since Discord and others keep what they first saw at an address.

## Add a holiday

Add its days to `src/game/holidays.ts`, its art to `src/world/holidays` and that file to `ART` in `src/world/trim.ts`, its hat to `HATS` in `src/world/secrets.ts` if it has one, and its name to `OCCASIONS` in `test/trim.test.ts`, which holds it to decorating every place. A season goes the same way and only decorates the bay. A place that needs something nobody else has goes in `places`, or in `live` if it moves. In development, `?day=4` shows that day's decorations. To see many places at once:

```bash
cd docs/festive/sketches
node build.ts /tmp/scene.html christmas=Christmas plain="Any other day"   # a page with buttons
./sheet.sh /tmp/scene.html /tmp/sheet.png christmas 520x640 4 2 "bay,durian 1,coconut 1,end"
```

If its decorations would answer a list, add that to `givenAway` in `src/data/course.ts`. Then make the days again, since the holidays list isn't asked on a decorated day.

## Make the days

```bash
node scripts/days.ts 365       # days up to day 365
node scripts/days.ts 365 8     # the same, from another starting number
node scripts/days.ts 365 7 300 # the same, keeping the first 300 days
```

It rewrites `src/data/days.ts`. Days that are out, and the next three, are kept as they are. Every one after that is made again from the lists as they stand, so run it whenever a list is added or changed, and read some of the days over. If a day can't be made, try another number.

The days go round again after the last one, so nobody has to add any. `src/game/round.ts` says which day's questions a day asks. Voyages, streaks and counts always go by the real day. The last days are made to lead back into the first, which is why adding days makes the end of the year again. Once the days have gone round, the script writes out the rounds that have been asked before it adds any.

The rules are in `src/data/course.ts`, and the tests hold every day to them:

- `MAKEUP` is what a voyage asks: two whole lists, four facts and one first letter. Counting letters is a puzzle about spelling already, so the other spelling twists aren't asked any more. They still work.
- `AGAIN` is how many days a question rests before it can come back: 21 for a whole list, 48 for a fact, 90 for a first letter and 120 for the rest. These are about as long as the lists we have allow, so raise them as lists are added. Whatever has waited longest goes first, so the game never runs out.
- `overTurn` is how much of a rest is kept from the last days to the first, which is a third.
- `givenAway` keeps a list off the days when the scene's decorations would answer it.
- `flaw` turns down questions that are too hard, too long or too easy to win. One needs 20 well-known answers besides the best.

An id is `long` or `short`, a list, and then nothing, a fact, a spelling twist, or a fact and a spelling: `long animals`, `short countries africa`, `long fruits D`, `short animals fly+C`. The spelling twists are in `src/data/spelling.ts` and work on any list: `D` starts with it, `end-N`, `has-Q`, `no-E`, `double` for a double letter, and `same` for the same first and last letter.

## Add a list

Copy the shape of `src/data/lists/states.ts` and add the list to `src/data/lists/index.ts`. The format is explained in `src/data/list.ts`. Everyday things people have around them make better lists than anything you'd have to study. When they have no name of their own as a kind, start `one` with "something", as in `bathroom.ts`. Every address in `source` needs an entry in `src/data/credits.ts`, which makes the credits page. Don't use a source that bars commercial use, or one that would have the list given away; [the report on data sources](docs/data-sources/report.md) says which do. Then run:

```bash
node scripts/lists.ts states
```

It prints the list's longest and shortest names, so mistakes stand out, and says which facts and spelling twists have enough answers to be a question. Pass no id to report on every list. If players could mix the new list up with another, add both to a row of `KIN` in `src/data/course.ts`, so a voyage never has the two.

Mark a fact with `?` when people could argue about it. The name is then accepted and never shown or counted against another. When a fact is about the name and not the thing, such as "with berry in its name", give it a `named` pattern, so only the names that match it answer. Put names that must never be read as a slip for something else in `apart`.

## Words players say we missed

"Did we miss one?" beside a refused word sends it to `POST /longidude/misses` in [`apps/api`](../api/README.md#words-longidude-refused). To see the ones sent three times or more, most first:

```bash
cd apps/api && CONVEX_DEPLOYMENT=prod:earnest-wren-707 npx convex run --prod longidude:missed '{"atLeast":3}'
```

Add the good ones to their lists as above, then delete their rows in the Convex dashboard. In development the button sends to the API on this computer, so run `CONVEX_AGENT_MODE=anonymous pnpm dev:api` to try it.

## How it's going

The game counts voyages started, finished and shared, how each question is answered, and how many players are new or came back. It has no address for a build that's tried out anywhere but `bruhs.io`, so those aren't counted. In development they go to the API on this computer. To read them:

```bash
node scripts/counts.ts            # the last 7 days, and today's questions
node scripts/counts.ts 12         # the 7 days up to day 12, and day 12's questions
node scripts/counts.ts --local    # from the API on this computer
```

A "player" is a browser, so one person on a phone and a laptop is two. Anyone can send made-up counts with curl, so they say how things are going and are never a basis for a leaderboard.

Visits are in [Vercel Web Analytics](https://vercel.com/bnle/bruhs-longidude/analytics): how many people open the page, whether or not they play, and the sites, countries and devices they come from. Vercel forgets who a visitor was after a day, so someone who visits on two days is two visitors over a week. `src/layouts/Page.astro` sends them, only from `bruhs.io` and without anything after the path. `https://bruhs.dev/privacy` and the credits page tell people what is counted, so they have to change whenever it does.

## Signing in

A player who signs in has their voyages on every device. The browser's own save is still the one the game plays from, and the account has a second copy. `src/game/account.ts` works out whose voyages a browser has, and `bruhs-accounts/longidude` how two copies are joined. [The design](../accounts/docs/design.md) has the rules and the reasons.

The button is there only when the page is built with `PUBLIC_ACCOUNTS_URL`. Without it, or for somebody who isn't signed in, none of the sign-in code loads. To see it in development, start the accounts backend and give the game its address, which is `CONVEX_URL` in `apps/accounts/.env.local`:

```bash
CONVEX_AGENT_MODE=anonymous pnpm dev:accounts
PUBLIC_ACCOUNTS_URL=http://127.0.0.1:3212 pnpm dev:longidude
```

## Deploying

Live at https://bruhs.io/longidude since 2026-12-22, which is day 1. Vercel project `bnle/bruhs-longidude` builds every push to `main` that changes this app, `apps/accounts`, `packages/ui` or the lockfile, straight to production. The build tests and deploys `apps/accounts` first (`scripts/vercel-build.sh`), which needs `CONVEX_DEPLOY_KEY` for Production.

- **Signing in** is on while the Vercel project has `PUBLIC_ACCOUNTS_URL` for Production, which is the backend's `.convex.cloud` address. To turn it off, take that out and redeploy. Voyages stay in players' browsers either way.
- The build goes to `dist/longidude`, so the site serves the game under its own path. `vercel.json` sends `bruhs.io` itself to the game until there is a games hub.
- It launched quietly: `vercel.json` sends `X-Robots-Tag: noindex`. Take that out when the game is announced.
- The address, the save key `bruhs:longidude` and `FIRST_DAY` must not change, or players lose their streaks. Days that have been played must not change either. Later ones can.
- Every day was made again once, on 2026-12-24, while next to nobody was playing. `EDITION` in `apps/accounts/src/longidude.ts` went up with it, so browsers and accounts leave behind any voyage from before. Raising it clears everybody's voyages and streaks, so it isn't for changing a day or two.
