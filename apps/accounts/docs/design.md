# Bruhs accounts

2026-12-23. Approved the same day, with sign-in on our own domain from the start.

## Why

Longidude keeps a player's voyages only in the browser they played in. A new phone, a second device or cleared browser data means starting again. Safari can also delete a site's saved data after seven days of browsing without a tap on that site.

The owner wants players to have their stats on every device, and wants the account to be one Bruhs account that bruhs.ai and later products can use too.

## Goals

- A player signs in with Google and sees the same map, streak and past days on every device they sign in on.
- Nobody loses a voyage by signing in.
- The account belongs to Bruhs, not to Longidude, so another product can use it without a second account.
- The way people sign in can be replaced later without touching anyone's stats.

## Not now

- The paid pass. It will attach to the account later.
- Accounts in bruhs.ai. It keeps everything on the person's computer and needs no account today.
- Moving Outside's guests over. They stay in `apps/api` as they are.
- Apple, email or any other way in.
- Profiles, names, pictures, friends and leaderboards.
- Stopping cheats. A player who sends made-up voyages changes only their own map.

## Never

- Playing never needs an account, and never waits for the network.
- Nothing asks a player to sign in during a voyage, and nothing nags.
- `FIRST_DAY`, the game's address, the `bruhs:longidude` key and its format don't change.
- The counts of how voyages go stay without names. They live in a different backend, so they can't be matched to an account.

## Approaches

**How people sign in across Bruhs**

| Approach | Trade-off |
|---|---|
| **One accounts API, with a button on each site** | Chosen. Small enough for one game. People sign in once per domain. |
| One "Sign in with Bruhs" page that every site sends people to | Best in the long run: one sign-in everywhere, and it suits desktop apps. It needs its own service and database, because neither sign-in library for Convex that we looked at can run it. Too much to run for one game. |
| No account, only a private link or QR code | Least to build, but losing the link and the devices loses the stats, and a pass can't rest on it. |

**The way in**

| Approach | Trade-off |
|---|---|
| **Google only** | Chosen. No password and no email to send. One way in means one account per person. Leaves out people without Google. |
| Google and Apple | Someone who uses each on a different device gets two accounts that don't sync. It can come later, with a way to join them. |
| An emailed link | It works only in the browser that asked for it, which goes wrong on phones, and we would send from a new domain with a daily limit. |

**When to move to the shared page:** when a second product needs accounts, most likely bruhs.ai, or the pass outside the games.

## The backend

A backend of its own, in `apps/accounts`. In Convex it is a second production deployment called `accounts` inside the `bruhs-api` project (team `left`), beside Outside's, so there is one project to look after. The two share no code and no data. It is separate from `apps/api` because Outside's guest sign-in there is on an older major version of the same library. It uses Convex Auth 2 (`@convex-dev/auth`, 2.1.0 today) with its Google method.

### What is stored

| Table | Holds |
|---|---|
| `users` | Google's permanent ID for the person (`sub`), and their email address |
| `longidudeDays` | The account, the day's number, the rounds each way, which ways were played late, and the edition of the days. One row for each day played. Rows from an earlier edition are left out, and replaced when that day is played again |

- **The Bruhs ID is the `users` row's own ID.** Everything a product keeps points at it, never at Google's ID, an email address or anything the library owns.
- **Google's ID is copied into our table on purpose**, although the library keeps it too. It is how the same person is recognized if the library or the whole sign-in is replaced.
- The email address is there to show which account is signed in, and to help someone who writes to us. It is updated at each sign-in. It never decides who somebody is.
- Google also sends a name and a picture, because the library always asks for them. We don't store either.
- Each product has its own tables and its own file. Nothing about a game goes in `users`. A product with its own backend, such as bruhs.ai, keeps its data there.

### Who is this?

One function answers with the Bruhs ID, or nothing. Every other function gets the person from it, and only the sign-in files import the library. A product with its own backend will need to ask over the network. That is designed when the first one does.

### Rules

- A player can read, change and delete only their own rows. The account always comes from the session, never from what the browser sends.
- What is sent is checked: a day from 1 to tomorrow, no more rounds than that day has questions, points from 0 to 100, and names no longer than the answer box takes. Anything else is refused.
- Saving is limited for each account, and new accounts are limited in all. The library has no place to limit the start of a sign-in, so that isn't limited. A script could fill its table of started sign-ins, which costs storage and reaches nobody's data. We watch for it, and update the library if it adds a limit.
- A session lasts up to a year, and ends after 90 days without use. The library's default is 30 days however much it is used, which would quietly stop a daily player's saving once a month.
- Sign-in returns only to `https://bruhs.io`, or to the game's own address on a development backend. Another site is added when it needs it.

## How a save syncs

The browser's save stays the one the game plays from. The account holds a second copy.

**Joining two copies.** It is done one voyage at a time, meaning one way on one day:

1. The copy with more rounds is kept, with its own late mark. This is how two tabs already work.
2. With the same number of rounds, one played on its day beats one played late, so a streak isn't lost.
3. If that is the same too, the account's copy is kept.

The server does the joining and answers with the result, and the browser takes that. Doing it twice changes nothing. The rules are written once and used by both sides. Sound on or off stays with the device.

**Whose voyages are in this browser.** A second key beside the save holds the Bruhs ID they belong to. It is written once they have joined an account, and `bruhs:longidude` itself doesn't change. Signing in then goes one of five ways:

| The browser's voyages | What happens |
|---|---|
| Belong to this account | They join without asking, such as after a session has ended |
| Belong to nobody, and the account is new | They join without asking |
| Belong to nobody, and would change an account that already has voyages | The player is asked first, because it might be a friend's computer |
| Belong to another account | They are put aside in this browser, and come back if that account signs in here again. They never join this one |
| Belong to an account that has been deleted, such as on another device | The player is asked first, whatever the new account has |

**When it happens.** On opening the game, on coming back to the tab, after every answer, and when the network returns. What to send is worked out by comparing the two copies, so there is no list of waiting changes to lose. A failure is silent and is tried again at the next of those moments.

**If another device has got further** in the voyage that is open, the game does what it does today when another tab has.

**Speed.** The sign-in and sync code isn't in the page's first load. It is fetched after the scene, and only if someone is signed in, has just come back from Google, or opens the account panel.

## What the player sees

The map's header gets one more button, "Sign in", or "Account" once signed in. It opens a panel like the past days'.

```
Account                                 Close

Keep your map and streak on every device.

[ G  Continue with Google ]

We keep your email address and your voyages.
Privacy
```

Coming back from Google opens the map again with the panel on it:

```
Account                                 Close

Signed in as sam@example.com
Your voyages are saved to your account.

[ Sign out ]        Delete account
```

**Being asked before joining** looks like this:

```
This browser has voyages from 12 days that
aren't in your account.

[ Add them ]        Don't sign in
```

"Don't sign in" leaves both copies as they were. Shutting the panel isn't an answer: nothing is saved to the account, the map's button still says "Sign in", and the question is there when it's opened again.

**Signing out** sends anything that is left, then removes the voyages from that browser, so the next person doesn't get them. The panel says so before it happens. If something couldn't be sent, it says that and asks again. Storage is shared across `bruhs.io`, so signing in or out counts for every game there.

**A session that has ended** by itself removes nothing. The panel says "Sign in again to keep saving", and the game carries on in the browser.

**After Safari has cleared the site**, the player is signed out too. The map is empty until they sign in, and then everything is back.

**Deleting an account** asks once, then removes the voyages, the email address, Google's ID, the link to Google and every session at once. Every browser is signed out and keeps the voyages it has. In the one it was deleted from, they belong to nobody again.

The library keeps the deleted account's Bruhs ID in a list of its own and has no way to remove it. By then it points at nothing and says nothing about the person. The privacy page mentions it.

**If it goes wrong.** Canceling at Google comes back to the panel with nothing said. Anything else says "Couldn't sign in. Try again." Google refuses to open inside some apps' own browsers, and the player sees that on Google's page, so where the game can tell it is in one, the panel says to open it in Safari or Chrome first. A browser that blocks storage can't keep anybody signed in, and the panel says that too. If the account's code doesn't load, or breaks, only the panel is lost: the game and the voyages carry on.

The words follow the game's rules: no bullets, arrows or separator dashes, and each fact once. The Google button follows Google's own rules for its look. Everything works from a keyboard and with a screen reader, like the rest of the game.

## Privacy

- A page at `bruhs.dev/privacy` says what a Bruhs account keeps, why, where, and how to delete it. Google asks for one. The owner reads it before it goes live.
- Longidude's credits page now says voyages are "saved only in this browser". It will say they are also saved to the account of anyone who signs in.
- The privacy page also covers what Longidude counts for everybody, signed in or not. None of that is linked to an account.

## The name on Google's screen

People should see "Bruhs" when Google asks them to continue. Google shows that only once it has checked the brand, which needs a homepage (`bruhs.dev`), the privacy page, and proof that we own every domain involved. The sign-in returns through the backend's address. That is a `convex.site` one by default, which we don't own, so people would probably see that address instead.

So Google sends people back through `accounts.bruhs.dev`, from the first day. There are two ways to do that:

| Way | Trade-off |
|---|---|
| **Our own forwarding, free** | Starts here. Vercel passes `accounts.bruhs.dev` on to the backend, and a one-line patch has the library give Google that address. Tried against a local backend on 2026-12-23, and both halves of the sign-in used it. The patch is looked at again whenever the library is updated. |
| Convex's custom domain | Supported by Convex and needs no patch, but needs its Professional plan, listed at $25 a month for each developer. |

The address is the same either way, so changing from one to the other later is invisible to players and to Google.

Until Google has checked the brand, its screen shows `bruhs.dev` or `accounts.bruhs.dev` rather than "Bruhs". The trial with friends doesn't wait for the check, and the public launch does. `bruhs.dev` gets a line saying what a Bruhs account is and a link to the privacy page, because Google compares the homepage with what was registered.

## Going live

- Longidude's production build tests and deploys `apps/accounts` before it builds the page, the way `apps/outside-site` does with `apps/api`. Previews never deploy it and don't show the button.
- Development uses the Convex backend that runs on the computer itself, and its own Google client.
- The owner creates the Google project and its two clients, with step-by-step help. The secrets go straight into Convex, never into chat or the repo.
- The button appears only when the page is built with the backend's address, so the code can land before it is switched on.

## Done when

- A voyage finished on a phone is on a laptop's map the next time the laptop opens the game, and the streak is right on both.
- Two devices with different days end up with all of them. The same voyage on both follows the three rules above.
- A signed-out player's game never loads the sign-in code.
- With the backend unreachable, the game plays exactly as it does now.
- One account can't read or change another's rows.
- Deleting an account leaves nothing in the backend but the bare Bruhs ID the library keeps.
- Voyages that belong to one account never join another.

The joining rules, the checks on what is sent and who can reach which rows have tests. The rest is tried in real browsers, with two of them signed in to one account.

## Left to the builder

How the sync code is split and loaded, whether it listens or asks, the exact limits, and the panel's spacing. The panel is shown to the owner as a picture before it is built.
