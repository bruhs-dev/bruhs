# Roll Call

A daily photo puzzle at `bruhs.io/rollcall`. Look through 12 moments and get all 12 Bruhs in three photos. Each guest has a fixed window and appears twice during the loop. A green check marks someone already in a kept photo.

Your first three shots earn a score and count as a day played. Select a thumbnail to replace it. Checks now show who stays in the other two shots. The shutter previews the new total. A photo must add someone to the two you're keeping. Find everyone to unlock a group portrait for your album. Save the portrait as a PNG or share a text result without giving away the moments.

## Run and verify

From the repo root, run `pnpm dev:rollcall` and open `rollcall-bruhs.localhost/rollcall`. In development, `?day=7` opens the first Sunday with six past days. Use `pnpm check:rollcall` for types, theme lint, tests and a production build. The [hub](../io/README.md) composes this app with the other games for deployment.

## Daily puzzles

Day one is December 28, 2026. Each device changes days at local midnight. After midnight the previous game stays open with a link to today. Finishing an old day can add a portrait but can't extend a streak. The browser holds the roll and the first score for each day in `bruhs:rollcall`. No photos, timestamps or accounts leave the device through the game. Sharing and downloading are player actions.

- `src/game/schedule.ts` generates 12 window masks from one seed. The low bit is the upper left window.
- `scripts/seeds.ts` picks 365 schedules. `scripts/quality.ts` checks all 220 trios and rejects schedules equivalent under reversal, rotation or window shuffling. The first year has four to six solutions Monday through Wednesday, two or three Thursday through Saturday and one on Sundays.
- `src/game/roll.ts` holds scoring, hints, saves and the daily calendar. The 365 puzzles repeat in order. Scores, portraits and streaks follow the actual day number.
- `src/world/hotel.ts` draws the scene and the finished portrait. The hub uses the same drawing code. Keep window positions, already published seeds and their generator stable so saved moments always mean the same thing. Running `pnpm --filter rollcall seeds` reproduces the table.
