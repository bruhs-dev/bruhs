# Bruhs accounts implementation plan

2026-12-23. Approved, and built in one session with a review at the end.

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A Longidude player signs in with Google and has the same voyages on every device, on an account that belongs to all of Bruhs.

**Architecture:** `apps/accounts` is a new Convex project with Convex Auth 2. It holds people in one table and Longidude's days in another. The game keeps playing from `localStorage`. A lazily loaded component signs in, listens to the account's days and joins the two copies with one set of rules that both sides import.

**Tech stack:** Convex 1.52.0, `@convex-dev/auth` 2.1.0, `@convex-dev/rate-limiter` 0.5.0, `convex-test` 0.0.76, Vitest 5, Biome 2.6.11, Astro 7, React 19, Node 26's test runner in Longidude.

**Spec:** [`design.md`](design.md)

## Global constraints

- Playing never needs an account and never waits for the network. With the backend down, the game plays as it does now.
- `FIRST_DAY`, the game's address, the key `bruhs:longidude` and its `v: 2` format don't change. Nor do days that have been played. (All but the address, key and `FIRST_DAY` changed once, on 2026-12-24: see `EDITION` in `src/longidude.ts`.)
- A signed-out player's page never loads the sign-in code. The few lines that decide whether to load it are all that's added.
- Interface text has no bullets, arrows, middle dots or separator dashes, and says each fact once. Colors come from the theme, and `bruhs-theme-lint` must pass.
- `apps/api` isn't touched, and Outside's guests stay on it.
- We never store Google's name or picture.
- Secrets go into Convex or Vercel through the owner or `request_secret`, never into chat, the repo or a log.
- Work in a worktree on a branch, and commit by explicit path. Pushing to `main` deploys the live game, so nothing is pushed without the owner's yes.
- `CONVEX_AGENT_MODE=anonymous` for every local backend. `apps/api` uses ports 3210 and 3211, so this one takes the next pair, and `.env.local` records it. Delete the `AGENTS.md` and `CLAUDE.md` that `convex dev` writes in `apps/accounts`.

## Review focus

1. **A second tab.** Signing out in one tab must not let another tab put the voyages back. Pinned in Task 5.
2. **Another device moves the open voyage on.** The game reopens it where it has got to, and typing in any other voyage isn't disturbed. Pinned in Task 6.
3. **Midnight.** A player at UTC+14 is a day ahead of the server, and their day must be taken. Pinned in Task 3.
4. **Storage that is blocked or full.** The game and the panel still work, and nothing throws. Pinned in Task 5.
5. **An account deleted on another device.** This one is signed out and keeps its voyages. Pinned in Tasks 4 and 8.

## Files

| File | Does |
|---|---|
| `apps/accounts/src/longidude.ts` | The joining rules and the limits on a day. No imports from Convex or the game |
| `apps/accounts/convex/{convex.config,auth.config,auth,schema,limits}.ts` | Set up sign-in, tables and limits |
| `apps/accounts/convex/users.ts` | People: who is asking, their email, deleting an account |
| `apps/accounts/convex/longidude.ts` | Reading and saving a player's days |
| `apps/accounts/domain/vercel.json` | Forwards `accounts.bruhs.dev` to the backend |
| `patches/@convex-dev__auth@2.1.0.patch` | Gives Google our address |
| `apps/longidude/src/game/account.ts` | Whose voyages this browser has, and what a sign-in does with them. No React |
| `apps/longidude/src/components/Account.tsx` | Loaded only when needed: the session, the syncing and the panel |
| `apps/longidude/src/components/{Game,Planet}.tsx` | The button, and taking in days from outside |

---

### Task 1: A backend that signs people in

**Files:**
- Create: `apps/accounts/{package.json,biome.json,tsconfig.json,vitest.config.ts,convex.json,turbo.json,.gitignore}`, copied from `apps/api` and changed to fit
- Create: `apps/accounts/convex/{convex.config,auth.config,auth,schema,limits,users}.ts` and the generated `convex/_generated`
- Create: `apps/accounts/tests/{player.ts,users.test.ts}`
- Modify: root `package.json` (`dev:accounts`, `check:accounts`), `.github/workflows/ci.yml` (add `accounts` to the matrix)

**Interfaces:**
- Produces: `me(ctx: QueryCtx | MutationCtx): Promise<Id<'users'> | null>` in `convex/users.ts`, the only way any other file learns who is asking
- Produces: `api.users.current` query, `{} => { id: Id<'users'>; email: string | null } | null`
- Produces: `api.auth.{startSignInWithGoogle,completeSignInWithGoogle,signOut,refreshSession,isAuthenticated}`
- Produces: `rateLimiter` in `convex/limits.ts`
- Produces: package name `bruhs-accounts`, exporting `./api` (`convex/_generated/api.js`) and `./longidude` (`src/longidude.ts`)
- Produces for tests: `create(): TestConvex` and `signIn(t, googleId: string, email?: string)`, which returns `{ id, as }`, where `as` is `t.withIdentity(...)`

- [ ] **Step 1: Set up the package.** Dependencies are the versions in the header. `convex.config.ts` mounts `auth`, `rateLimiter`, and `authGoogle` with `httpPrefix: '/oauth/google'`. It declares the env `AUTH_GOOGLE_CLIENT_ID` and `AUTH_GOOGLE_CLIENT_SECRET` as `v.string()`, and `ALLOWED_ORIGINS` as `v.optional(v.string())`. `auth.config.ts` returns `convexAuthProvider()`.
- [ ] **Step 2: Write the schema.** `users: { googleId: v.string(), email: v.optional(v.string()) }`, with index `by_google` on `googleId`.
- [ ] **Step 3: Start the local backend and generate the types.**

Run in `apps/accounts`: `CONVEX_AGENT_MODE=anonymous npx convex dev --once`. It stops and asks for the two Google values, so set both to `unset` with `npx convex env set` and run it again.
Expected: `Convex functions ready!`

- [ ] **Step 4: Write the test helper.** `create` registers `@convex-dev/auth/test`, `@convex-dev/auth/components/google/test`, `@convex-dev/rate-limiter/test`, and `@convex-dev/batch-worker/test` as `auth/batchWorker`. `signIn` mints a real session without Google, by running this in `t.run`, then links Google with `components.authGoogle.provider._internal_dangerous_createAccount({ providerAccountId: googleId, userId })`:

```ts
const tokens = await ctx.runMutation(components.auth.public._internal_dangerous_signUp, {
  claims: { method: 'google', profile: { id: googleId, email, emailVerified: true, name: 'Sam', picture: 'https://example.com/a.png' } },
  componentPath: 'authGoogle',
  createUserHandle: await createFunctionHandle(internal.users.createUser),
  onSignInHandle: await createFunctionHandle(internal.users.onSignIn),
  accessTokenTtlSeconds: 60, refreshInactivityTimeoutSeconds: 1000, sessionMaxLifetimeSeconds: 1000,
});
// then: t.withIdentity(sessionIdentity(tokens))
```

This was tried on 2026-12-23 and works. It needs `CONVEX_CLOUD_URL` set to any address in the test's environment.

- [ ] **Step 5: Write the failing tests** in `tests/users.test.ts`:

```ts
it('knows nobody without a session', async () => {
  expect(await create().query(api.users.current)).toBeNull();
});
it('keeps the Google ID and the email address, and not the name or picture', async () => {
  const t = create();
  const sam = await signIn(t, 'g1', 'sam@example.com');
  const row = await t.run((ctx) => ctx.db.get('users', sam.id));
  expect(Object.keys(row!).sort()).toEqual(['_creationTime', '_id', 'email', 'googleId']);
  expect(await sam.as.query(api.users.current)).toEqual({ id: sam.id, email: 'sam@example.com' });
});
it('works for a Google account that gives no email address', async () => {
  const sam = await signIn(create(), 'g1');
  expect(await sam.as.query(api.users.current)).toEqual({ id: sam.id, email: null });
});
it('takes the new email address at the next sign-in', async () => {
  const t = create();
  const sam = await signIn(t, 'g1', 'old@example.com');
  const profile = { id: 'g1', email: 'new@example.com', emailVerified: true };
  await t.mutation(internal.users.onSignIn, { userId: sam.id, method: { name: 'google', profile } });
  expect(await sam.as.query(api.users.current)).toMatchObject({ id: sam.id, email: 'new@example.com' });
});
it('sends people back only to addresses on the list', async () => {
  const start = (redirectTo: string) => create().mutation(api.auth.startSignInWithGoogle, { redirectTo });
  await expect(start('https://evil.example/longidude')).rejects.toThrow('allowedRedirectOrigins');
});
```

- [ ] **Step 6: Run them.** `pnpm --filter bruhs-accounts test`. Expected: FAIL, because `users.current` doesn't exist.
- [ ] **Step 7: Write `limits.ts`, `users.ts` and `auth.ts`.**
  - `limits.ts`: `newAccount` is a token bucket of 60 a minute, capacity 120, for everyone together. `longidudeSave` is 30 a minute, capacity 60, and is used with a key.
  - `users.ts`: `createUser` and `onSignIn` are internal mutations taking `method: { name: v.literal('google'), profile: vGoogleProfile }`. `createUser` checks `newAccount` and throws `new ConvexError({ code: 'RATE_LIMITED' })` over it.
  - `auth.ts`: `setupConvexAuth` with `sessionMaxLifetimeSeconds` of 365 days, `refreshInactivityTimeoutSeconds` of 90 days and `accessTokenTtlSeconds` of 1,800. `allowedRedirectOrigins` is `ALLOWED_ORIGINS` split on commas, or `['https://bruhs.io']` when it isn't set.
- [ ] **Step 8: Run `pnpm check:accounts`.** Expected: Biome, types and 5 tests pass.
- [ ] **Step 9: Commit** `feat(accounts): sign people in with Google`.

---

### Task 2: The rules for joining two copies

**Files:**
- Create: `apps/accounts/src/longidude.ts`
- Test: `apps/accounts/tests/join.test.ts`

**Interfaces:**
- Produces:

```ts
export type Way = 'east' | 'west';
export interface Round { name: string | null; points: number }
export interface Voyages { east: Round[]; west: Round[]; late?: Way[] }
export type Days = Record<string, Voyages>;
export const FIRST_DAY = '2026-12-22';
export const LONGEST = 100;                                  // characters in a name
export const questionsOn: (day: number) => number;           // 6 up to day 7, then 7
export function join(account: Days, browser: Days): Days;
export function unsaved(account: Days, browser: Days): Days; // the browser's days that joining would change the account with
```

`Voyages` matches the game's own type, so a save's `days` can be passed as it is.

- [ ] **Step 1: Write the failing tests:**

```ts
const r = (...points: number[]) => points.map((each) => ({ name: null, points: each }));
const day = (east: Round[], west: Round[] = [], late?: Way[]) => (late ? { east, west, late } : { east, west });

it('keeps every day from both', () => {
  expect(join({ 1: day(r(5)) }, { 2: day(r(6)) })).toEqual({ 1: day(r(5)), 2: day(r(6)) });
});
it('takes each way from whichever got further', () => {
  expect(join({ 1: day(r(1, 2), r(3)) }, { 1: day(r(9), r(3, 4)) })).toEqual({ 1: day(r(1, 2), r(3, 4)) });
});
it('takes the longer one even when it was late, with its mark', () => {
  expect(join({ 1: day(r(1)) }, { 1: day(r(1, 2), [], ['east']) })).toEqual({ 1: day(r(1, 2), [], ['east']) });
});
it('prefers one played on its day when they are as long, whichever side has it', () => {
  const [onTime, late] = [{ 1: day(r(1)) }, { 1: day(r(9), [], ['east']) }];
  expect(join(late, onTime)).toEqual(onTime);
  expect(join(onTime, late)).toEqual(onTime);
});
it('keeps the account’s copy when nothing else tells them apart', () => {
  expect(join({ 1: day(r(1)) }, { 1: day(r(9)) })).toEqual({ 1: day(r(1)) });
});
it('settles, so doing it again changes nothing', () => {
  const [account, browser] = [{ 1: day(r(1), r(2, 3)) }, { 1: day(r(4, 5), r(6), ['east']), 2: day(r(7)) }];
  const joined = join(account, browser);
  expect(join(joined, browser)).toEqual(joined);
  expect(join(joined, joined)).toEqual(joined);
  expect(unsaved(joined, joined)).toEqual({});
});
it('sends only the days that would change the account', () => {
  const account = { 1: day(r(1)), 2: day(r(1, 2)) };
  expect(Object.keys(unsaved(account, { 1: day(r(9)), 2: day(r(1)), 3: day(r(5)) }))).toEqual(['3']);
});
it('leaves out a late mark for a way that was never sailed', () => {
  expect(join({}, { 1: day(r(1), [], ['west']) })).toEqual({ 1: day(r(1)) });
});
```

- [ ] **Step 2: Run them.** Expected: FAIL, because the module doesn't exist.
- [ ] **Step 3: Write the module.** `late` is left out when it's empty and is otherwise in the order east, west. Neither argument is changed.
- [ ] **Step 4: Run them.** Expected: PASS.
- [ ] **Step 5: Commit** `feat(accounts): join two copies of a player's voyages`.

---

### Task 3: Saving and reading a player's days

**Files:**
- Modify: `apps/accounts/convex/schema.ts`
- Create: `apps/accounts/convex/longidude.ts`
- Test: `apps/accounts/tests/longidude.test.ts`

**Interfaces:**
- Consumes: `me`, `rateLimiter`, `join`, `questionsOn`, `FIRST_DAY`, `LONGEST`
- Produces: `api.longidude.days` query, `{} => Day[] | null`, null when signed out, where `Day = { day: number } & Voyages`
- Produces: `api.longidude.save` mutation, `{ days: Day[] } => null`, throwing `ConvexError<{ code: 'SIGNED_OUT' | 'INVALID' | 'RATE_LIMITED' }>`

- [ ] **Step 1: Add the table.** `longidudeDays: { userId: v.id('users'), day: v.number(), east, west: v.array(v.object({ name: v.union(v.string(), v.null()), points: v.number() })), late: v.optional(v.array(way)) }`, with index `by_user_day` on `['userId', 'day']`.
- [ ] **Step 2: Write the failing tests.** Time is fixed with `vi.setSystemTime`. Each line is one test:
  - What is saved comes back from `days`, and an empty account gives `[]`.
  - Saving a shorter voyage over a longer one leaves the longer one. Saving the same day twice leaves one row.
  - Sam's save never appears in Alex's `days`, and Alex saving the same day doesn't change Sam's.
  - Signed out, `days` is `null` and `save` throws `SIGNED_OUT`.
  - At `2026-12-23T12:00:00Z`, which is day 2, day 3 is taken and day 4 is refused. Days 0, 1.5 and -1 are refused.
  - Day 7 takes 6 rounds and refuses 7. Day 8 takes 7 and refuses 8. Set the time to 2026-12-30.
  - Points of -1, 101 and 1.5, a name of 101 characters, an empty name, a day with no rounds, the same day twice in one call, and 401 days in one call all throw `INVALID` and save nothing, including the good days sent with them.
  - After 60 saves at once, the next throws `RATE_LIMITED`, and another player can still save.
- [ ] **Step 3: Run them.** Expected: FAIL, because `api.longidude` doesn't exist.
- [ ] **Step 4: Write both functions.** `save` checks everything before it writes anything, and joins each day to the row that is there. The latest day allowed is the server's UTC day plus one.
- [ ] **Step 5: Run `pnpm check:accounts`.** Expected: PASS.
- [ ] **Step 6: Commit** `feat(accounts): keep a Longidude player's days`.

---

### Task 4: Deleting an account

**Files:**
- Modify: `apps/accounts/convex/users.ts`
- Test: `apps/accounts/tests/users.test.ts`

**Interfaces:**
- Produces: `api.users.remove` mutation, `{} => null`, throwing `SIGNED_OUT` like `save`

- [ ] **Step 1: Write the failing tests:**
  - After `remove`, Sam's `users` row and all of Sam's `longidudeDays` are gone, `components.authGoogle.provider.getUserIdByAccount({ providerAccountId: 'g1' })` is `null`, and `components.auth.public.listSessions({ userId })` is `[]`.
  - Sam's second session, made with `components.auth.public._internal_dangerous_signIn`, gets `null` from `current` and from `days` afterwards.
  - Alex's row, days and session are untouched.
- [ ] **Step 2: Run them.** Expected: FAIL, because `api.users.remove` doesn't exist.
- [ ] **Step 3: Write `remove`.** It uses the library's `authGoogle.provider.deleteUser`, `auth.public.listSessions` and `auth.public.revokeSessions`, all in one mutation.
- [ ] **Step 4: Run `pnpm check:accounts`.** Expected: PASS.
- [ ] **Step 5: Commit** `feat(accounts): delete an account and everything in it`.

---

### Task 5: Whose voyages this browser has

**Files:**
- Create: `apps/longidude/src/game/account.ts`
- Modify: `apps/longidude/package.json` (add `"bruhs-accounts": "workspace:*"`)
- Test: `apps/longidude/test/account.test.ts`

**Interfaces:**
- Consumes: `join`, `unsaved`, `Days`, `FIRST_DAY`, `LONGEST`, `questionsOn` from `bruhs-accounts/longidude`
- Produces:

```ts
export type Store = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;
export const OWNER = 'bruhs:longidude:account';
export const SESSION = '__convexAuthRefreshToken_bruhs';  // where the library keeps a session, with storageNamespace "bruhs"
export function ownerOf(store: Store): string | null;
export function setOwner(store: Store, account: string | null): void;
/** Whether the account code is worth loading: a session, an owner, or a return from Google in the address. */
export function wanted(store: Store, search: string): boolean;
/** What signing in does with this browser's voyages. */
export function meet(owner: string | null, account: string, browser: Days, saved: Days): 'join' | 'ask' | 'aside';
/** Only voyages that have joined this account are ever synced. */
export const syncs = (owner: string | null, account: string | null): boolean => account !== null && owner === account;
export function putAside(store: Store, owner: string, days: Days): void;  // under `bruhs:longidude:aside:<id>`
export function bringBack(store: Store, account: string): Days;           // and removes them from there
export function inApp(agent: string): boolean;                            // a browser inside another app
```

- [ ] **Step 1: Write the failing tests**, with a `Map` as the store:

```ts
test('signing in joins, asks or puts aside', () => {
  assert.equal(meet('sam', 'sam', mine, theirs), 'join');
  assert.equal(meet(null, 'sam', mine, {}), 'join');
  assert.equal(meet(null, 'sam', {}, theirs), 'join');
  assert.equal(meet(null, 'sam', theirs, theirs), 'join', 'nothing new to add');
  assert.equal(meet(null, 'sam', mine, theirs), 'ask');
  assert.equal(meet('alex', 'sam', mine, theirs), 'aside');
  assert.equal(meet('alex', 'sam', {}, theirs), 'join', 'nothing to put aside');
});
test('a tab that is still signed in stops once another has signed out', () => {
  assert.equal(syncs('sam', 'sam'), true);
  assert.equal(syncs(null, 'sam'), false);
  assert.equal(syncs('alex', 'sam'), false);
  assert.equal(syncs('sam', null), false);
});
test('the game and the accounts API agree', () => {
  assert.equal(api.FIRST_DAY, game.FIRST_DAY);
  for (let day = 1; day <= 20; day++) assert.equal(api.questionsOn(day), game.questionsOn(day));
});
```

  And one test for each of these:
  - `putAside` twice for the same owner joins the two, and `bringBack` gives them once and then `{}`.
  - Damaged text put aside reads as `{}`. Use `readSave` to read it.
  - A store whose every method throws makes `ownerOf` null, `wanted` false, `bringBack` `{}`, and nothing throws.
  - `wanted` is true for a session, an owner, `?convexAuthCode=x` or `?convexAuthError=x`, and false for `''` and `?day=3`.
  - `SESSION` equals `REFRESH_TOKEN_STORAGE_KEY` from `@convex-dev/auth/browser` followed by `_bruhs`, so an update to the library can't move it unseen. Add `@convex-dev/auth` 2.1.0 to this package too.
  - `inApp` is true for Instagram, Facebook (`FBAN`, `FBAV`), TikTok, Snapchat, LINE and an Android web view (`; wv)`), and false for Safari on iPhone and Chrome on Android.
  - No name in any list is longer than `LONGEST`. If one is, raise `LONGEST` and the test in Task 3 with it.

- [ ] **Step 2: Run `pnpm --filter longidude test`.** Expected: FAIL, because the module doesn't exist.
- [ ] **Step 3: Write the module.**
- [ ] **Step 4: Run the tests again.** Expected: PASS.
- [ ] **Step 5: Commit** `feat(longidude): work out whose voyages a browser has`.

---

### Task 6: Taking in voyages from outside

Today only another tab's `storage` event can change the save under a game that is open.

**Files:**
- Modify: `apps/longidude/src/components/Game.tsx:159-170,238-255`
- Modify: `apps/longidude/src/game/save.ts`
- Test: `apps/longidude/test/game.test.ts`

**Interfaces:**
- Produces in `save.ts`: `movedOn(before: Save, after: Save, day: number, way: Way): boolean`, true when `after` has more rounds of that voyage
- Produces in `Game.tsx`: `take(days: Days): void`, which joins days into the save, and `clear(): void`, which removes every voyage, keeps `muted` and opens today

- [ ] **Step 1: Write the failing test** for `movedOn`: true for more rounds of the same day and way, and false for the other way, for another day, for the same number and for fewer.
- [ ] **Step 2: Run it.** Expected: FAIL.
- [ ] **Step 3: Write `movedOn`,** and move the body of `follow` into `catchUp(changed: Save)`, so that a `storage` event and `take` do the same thing. `take` calls `join(days, now.days)` inside `store`. If the save comes out the same, nothing is stored or drawn.
- [ ] **Step 4: Run `pnpm check:longidude`.** Expected: PASS.
- [ ] **Step 5: Try it.** In development, open the game in two tabs and answer a question of the east voyage in one, with east open in the other. The second moves on. With west open in the second and a word half typed, nothing in it changes.
- [ ] **Step 6: Commit** `refactor(longidude): take in voyages from anywhere, not only another tab`.

---

### Task 7: The panel as a picture

- [ ] **Step 1: Draw every state** in `apps/longidude/docs/accounts/sketches/panel.html`, with the game's own styles, at 390 by 844, 844 by 390 and 1280 by 800. The states are signed out, inside an app's browser, signed in, asked before joining, about to sign out, about to delete, session ended and failed. Show the map's header with its new button too. The words are these:

| State | Words |
|---|---|
| Signed out | Keep your map and streak on every device. / **Continue with Google** / We keep your email address and your voyages. / Privacy |
| Inside an app | Google won't open inside this app. Open the game in Safari or Chrome to sign in. |
| Signed in | Signed in as sam@example.com / Your voyages are saved to your account. / **Sign out** / Delete account |
| Asked first | This browser has voyages from 12 days that aren't in your account. / **Add them** / Don't sign in |
| Signing out | This takes your voyages off this browser. They stay in your account. / **Sign out** / Stay signed in |
| Signing out with some unsaved | Some voyages haven't reached your account. Signing out now loses them. / **Sign out anyway** / Stay signed in |
| Deleting | This deletes your account and the voyages saved in it. It can't be undone. / **Delete account** / Keep it |
| Session ended | Sign in again to keep saving. / **Continue with Google** |
| Failed | Couldn't sign in. Try again. |

- [ ] **Step 2: Show the owner and wait for a yes.** Tasks 1 to 6 and 9 don't depend on it. Task 8 does.

---

### Task 8: The account in the game

**Files:**
- Create: `apps/longidude/src/components/Account.tsx`
- Modify: `apps/longidude/src/components/{Game,Planet}.tsx`, `src/styles/global.css`
- Modify: `apps/longidude/package.json` (add `convex` 1.52.0)

**Interfaces:**
- Consumes: everything Task 5 produces, `take` and `clear` from Task 6, and `api` from `bruhs-accounts/api`
- Produces: a default export taking `{ address: string; open: boolean; onClose(): void; onReturn(): void; save: Save; onTake(days: Days): void; onClear(): void; onSigned(signedIn: boolean): void }`
- Produces on `Planet`: `account?: { signedIn: boolean; onOpen(): void }`. Without it there is no button

- [ ] **Step 1: Load it only when it's wanted.** `PUBLIC_ACCOUNTS_URL` is the backend's address. Without it `Planet` gets no `account`, and `Account` is never imported. With it, `lazy(() => import('./Account.tsx'))` is rendered once the scene is no longer `loading` and either `wanted(...)` is true or the panel has been opened. A failed import shows the panel's failed state and leaves the game alone.
- [ ] **Step 2: Set up the session.** One `ConvexReactClient` for the page, in `ConvexAuthProvider` with `storageNamespace="bruhs"`. Sign-in passes `redirectTo` as the game's address without a query. Back from Google, `onReturn` opens the map with the panel over it. `ACCESS_DENIED` shows the signed-out panel, and any other `flowError` the failed one.
- [ ] **Step 3: Meet once for each sign-in.** When `users.current` and `longidude.days` have both answered, call `meet`:
  - `aside`: `putAside`, `onClear`, then go on as `join`.
  - `join`: `setOwner`, then `onTake` with the account's days joined with `bringBack`.
  - `ask`: wait for the player. The number is how many days `unsaved` has, and one is "1 day". "Add them" goes on as `join`. "Don't sign in" ends the session and touches nothing else.
- [ ] **Step 4: Sync while `syncs(ownerOf(...), id)` is true,** reading the owner from storage each time and never from memory. Subscribing to `longidude.days` covers opening the game, coming back to it, the network returning and other devices. When either side changes, send `unsaved(account, browser)` in calls of up to 400 days, one call at a time, and `onTake` the account's days. If a call fails, try again after 30 seconds or at the next change, and say nothing.
- [ ] **Step 5: Sign out in this order:** send what is unsaved, waiting 5 seconds at most; end the session; `setOwner(null)`; `onClear`. If something is still unsaved, show that state first.
- [ ] **Step 6: Delete in this order:** `users.remove`, end the session, `setOwner(null)`. The voyages stay in the browser.
- [ ] **Step 7: A session that is gone,** whether it ran out or the account was deleted elsewhere, leaves the save and the owner alone and shows "Session ended".
- [ ] **Step 8: Check the size.** After `pnpm --filter longidude build`, nothing that `index.html` loads imports the chunk with `Account` in it. That chunk is about 30 KB zipped, and the `Game` chunk grows by less than 1.5 KB from 16,776 bytes.
- [ ] **Step 9: Try it in two real browsers** against the local backend. Without Google keys, mint a session with `npx convex run users:createUser` and `npx convex run --component auth public:_internal_dangerous_signIn`, and put its tokens in `localStorage` as `__convexAuthJWT_bruhs` and `__convexAuthRefreshToken_bruhs`. Check each of these:
  - A voyage finished in one is on the other's map and in its streak without a reload.
  - Different days on each end up on both.
  - With the backend stopped, a whole voyage plays, and it arrives once the backend is back.
  - Two tabs in one browser: signing out in one empties both, and neither fills up again.
  - A second account in a browser whose first session ran out doesn't get the first one's voyages, and the first gets them back.
  - Deleting the account in one signs the other out, and both keep their voyages.
  - The panel works with only a keyboard, puts the focus back on the map's button when it closes, and is read out by VoiceOver.
- [ ] **Step 10: Run `pnpm check:longidude`, then commit** `feat(longidude): keep voyages in a Bruhs account`.

---

### Task 9: What we tell people

**Files:**
- Create: `apps/www/src/pages/privacy.astro`
- Modify: `apps/www/src/pages/index.astro`, `apps/longidude/src/pages/credits.astro`
- Create: `apps/accounts/README.md`
- Modify: `apps/longidude/README.md`, `apps/longidude/docs/design.md` ("How it's going" and "Build"), `apps/api/README.md` (shared accounts are now in `apps/accounts`), root `CLAUDE.md` (the list of apps)

- [ ] **Step 1: Write `bruhs.dev/privacy`,** in the site's own layout. It says:
  - A Bruhs account is optional. It keeps Google's ID for the person, their email address, and what they save in a Bruhs product, which today is Longidude's voyages with the answers in them.
  - Google also sends a name and a picture, and we don't store either.
  - It is there to give people their progress on every device. Nothing is sold, and there are no ads or tracking.
  - It is stored with Convex, and Vercel serves the sites and passes the sign-in on.
  - An account is deleted from its panel in the game, at once. A random ID that points at nothing stays in the sign-in system.
  - Outside has its own policy, with a link to `https://outside.bruhs.app/privacy`.
  - Questions go to `contact@bruhs.dev`, the address Outside's policy uses.
- [ ] **Step 2: Add one line to `bruhs.dev`:** "One Bruhs account keeps your progress in Bruhs games." with a link to the privacy page.
- [ ] **Step 3: Change the credits page.** "Your voyages are saved only in this browser." becomes "Your voyages are saved in this browser, and in your Bruhs account if you sign in.", with a link to the privacy page. The paragraph on what we count otherwise stays.
- [ ] **Step 4: Write the README** for running it, deploying it, the domain and its patch, reading an account's rows, and what to do when the library is updated.
- [ ] **Step 5: Run `pnpm check:www` and `pnpm check:longidude`.** Expected: PASS.
- [ ] **Step 6: The owner reads the privacy page and the line on `bruhs.dev`.** Then commit `docs: say what a Bruhs account keeps`.

---

### Task 10: The real services

The owner does the steps marked **Owner**, with help. It can start as soon as Task 1 is done.

**Files:**
- Create: `apps/accounts/domain/vercel.json`, `patches/@convex-dev__auth@2.1.0.patch`, `apps/longidude/scripts/vercel-build.sh`
- Modify: `pnpm-workspace.yaml` (`patchedDependencies`), `apps/longidude/vercel.json` (`buildCommand`), `apps/longidude/scripts/vercel-ignore.sh` (add `../accounts` and `../../patches`)

- [x] **Step 1: Make the backend.** The owner chose a second production deployment in the existing `bruhs-api` project over a project of its own (2026-12-23): `npx convex deployment create left:bruhs-api:accounts --type prod --region us`. NAME below is `rare-capybara-133`. It must not be the project's default, which is Outside's.
- [ ] **Step 2: Patch the library** with `pnpm patch @convex-dev/auth@2.1.0`. In `dist/lib/oauth/dbHelpers.js`, the only change is:

```js
const callbackUrl = `${siteUrl.replace("https://NAME.convex.site", "https://accounts.bruhs.dev")}${CALLBACK_PATH}`;
```

Other backends keep their own address, so development isn't affected. Add a test to `apps/accounts/tests/users.test.ts` that reads that installed file and expects `https://accounts.bruhs.dev` in it, so an update that drops the patch fails. It has to read the file, because the library's test helpers run its `src` and what is deployed is its `dist`. Then run `pnpm check:api`, which uses the older version and must be untouched.
- [ ] **Step 3: Forward the domain.** `apps/accounts/domain/vercel.json` rewrites only `/oauth/google/callback` to `https://NAME.convex.site/oauth/google/callback`, and sends `/` to `https://bruhs.dev/privacy` with a 307. It is a Vercel project of its own, `bruhs-accounts`, with that folder as its root, no build, and `accounts.bruhs.dev` as its domain.

Run: `curl -i 'https://accounts.bruhs.dev/oauth/google/callback?state=x&code=x'`
Expected: a 400 that starts "This sign-in link has expired or was already used", which is the backend's own answer.

- [ ] **Step 4: Owner sets up Google.** One project with the name "Bruhs", the homepage `https://bruhs.dev`, the privacy page, and `bruhs.dev` proved in Search Console with a DNS record. The audience is external, and the app is published, not left in testing. It has two web clients:

| Client | Where Google sends people back |
|---|---|
| Live | `https://accounts.bruhs.dev/oauth/google/callback` |
| Development | `http://127.0.0.1:PORT/oauth/google/callback`, with the local backend's second port |

- [ ] **Step 5: Owner enters the live client's ID and secret** through `request_secret` with `delivery: "file"`, straight into the production deployment. `ALLOWED_ORIGINS` isn't set there, so only `https://bruhs.io` is taken. The development pair goes into the local backend, with `ALLOWED_ORIGINS=https://longidude-bruhs.localhost`.
- [ ] **Step 6: Deploy the backend with the game.** `scripts/vercel-build.sh` follows `apps/outside-site`'s. In production it needs `CONVEX_DEPLOY_KEY`, runs `pnpm --filter bruhs-accounts check`, deploys, then builds the page. A preview only builds the page. The key goes into Vercel's `bruhs-longidude` project for Production alone.
- [ ] **Step 7: Commit** `feat(accounts): sign in through accounts.bruhs.dev`.

---

### Task 11: Switching it on

- [ ] **Step 1: Run every check that changed:** `pnpm check:accounts`, `check:longidude`, `check:www`, `check:api`. Expected: PASS.
- [ ] **Step 2: Have the whole branch reviewed** by a fresh reviewer, against the design and the review focus above.
- [ ] **Step 3: Ask the owner before pushing.** `PUBLIC_ACCOUNTS_URL` isn't set in Vercel yet, so the live game gets the code and shows no button.
- [ ] **Step 4: Check the live game** loads as before, has no button, and has the new line on its credits page.
- [ ] **Step 5: Owner says yes to switching it on.** Set `PUBLIC_ACCOUNTS_URL=https://NAME.convex.cloud` for Production alone and redeploy.
- [ ] **Step 6: The owner signs in** on a phone and on a computer, finishes a voyage on one, and sees it on the other. They sign out and in again, then cancel at Google once. Only the owner can do this, because it needs their Google account.
- [ ] **Step 7: Owner asks Google to check the brand.** The public launch waits for it, and the trial doesn't.

To switch it off again, remove `PUBLIC_ACCOUNTS_URL` and redeploy. Voyages stay in browsers and in accounts.
