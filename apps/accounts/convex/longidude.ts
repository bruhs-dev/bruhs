import { ConvexError, type Infer, v } from 'convex/values';
import {
  BEST,
  type Days,
  EDITION,
  FIRST_DAY,
  join,
  LONGEST,
  QUESTIONS,
  type Round,
  unsaved,
} from '../src/longidude';
import { mutation, query } from './_generated/server';
import { rateLimiter } from './limits';
import { day, edition } from './longidudeDay';
import { me } from './users';

const vDay = v.object(day);
type Day = Infer<typeof vDay>;

const DAY_MS = 86_400_000;
// More than a year of days, which is more than the game has.
const MOST = 400;

const isRound = ({ name, points }: Round): boolean =>
  Number.isInteger(points) &&
  points >= 0 &&
  points <= BEST &&
  (name === null || (name.length > 0 && name.length <= LONGEST));

function isPlayable({ day: number, east, west }: Day): boolean {
  // It's already tomorrow for some players. The server's clock is on UTC, and nobody is a whole day ahead of that.
  const tomorrow = Math.floor((Date.now() - Date.parse(`${FIRST_DAY}T00:00:00Z`)) / DAY_MS) + 2;
  if (!Number.isInteger(number) || number < 1 || number > tomorrow) return false;
  if (east.length + west.length === 0) return false;
  return [east, west].every((rounds) => rounds.length <= QUESTIONS && rounds.every(isRound));
}

/** Every day the player has saved, or null without a session. */
export const days = query({
  args: {},
  returns: v.union(v.null(), v.array(vDay)),
  handler: async (ctx) => {
    const userId = await me(ctx);
    if (!userId) return null;
    const rows = await ctx.db
      .query('longidudeDays')
      .withIndex('by_user_day', (q) => q.eq('userId', userId))
      .collect();
    return rows
      .filter((row) => row.edition === EDITION)
      .map(({ _id, _creationTime, userId: _, edition: __, ...kept }) => kept);
  },
});

/** Joins a browser's days into the account's. Everything is checked before anything is written. A page from an earlier edition is refused. */
export const save = mutation({
  args: { days: v.array(vDay), edition },
  returns: v.null(),
  handler: async (ctx, { days: sent, edition: theirs }) => {
    const userId = await me(ctx);
    if (!userId) throw new ConvexError({ code: 'SIGNED_OUT' });
    const limit = await rateLimiter.limit(ctx, 'longidudeSave', { key: userId });
    if (!limit.ok) throw new ConvexError({ code: 'RATE_LIMITED' });
    const twice = new Set(sent.map((each) => each.day)).size < sent.length;
    if (theirs !== EDITION || sent.length > MOST || twice || !sent.every(isPlayable)) {
      throw new ConvexError({ code: 'INVALID' });
    }
    for (const { day: number, ...browser } of sent) {
      const row = await ctx.db
        .query('longidudeDays')
        .withIndex('by_user_day', (q) => q.eq('userId', userId).eq('day', number))
        .unique();
      const account: Days = row?.edition === EDITION ? { [number]: row } : {};
      const news = unsaved(account, { [number]: browser });
      const kept = join(account, news)[number];
      if (!news[number] || !kept) continue;
      if (row)
        await ctx.db.replace('longidudeDays', row._id, { userId, edition: EDITION, day: number, ...kept });
      else await ctx.db.insert('longidudeDays', { userId, edition: EDITION, day: number, ...kept });
    }
    return null;
  },
});
