import { v } from 'convex/values';
import { internal } from './_generated/api';
import { httpAction, internalMutation, internalQuery } from './_generated/server';
import { rateLimiter } from './limits';

// Percent-encoding makes a word of 80 characters 720 at most, plus the question and the day.
const MAX_BODY = 1024;
// The game's answer box takes no more than this.
const MAX_WORD = 80;
// A question's id, such as "long animals fly" or "short fruits tree+P". The game's tests hold every one to this.
const QUESTION = /^(?:long|short) [a-z0-9+ -]{1,80}$/i;
const DAY = /^[1-9]\d{0,4}$/;
// The game, and the game in development. A deploy preview isn't on the list, so trying one out saves nothing.
const ORIGIN = /^(?:https:\/\/bruhs\.io|https?:\/\/(?:longidude-bruhs\.)?localhost(?::\d+)?)$/;

const miss = { question: v.string(), word: v.string(), day: v.number() };

// One spelling for each word, so "Sugar Glider" and "sugar  glider" are counted together.
function plain(typed: string): string | null {
  const word = typed.normalize('NFC').replace(/\s+/g, ' ').trim().toLowerCase();
  return word.length > 0 && word.length <= MAX_WORD && !/\p{Cc}/u.test(word) ? word : null;
}

export const note = internalMutation({
  args: miss,
  returns: v.union(v.null(), v.object({ retryAfter: v.number() })),
  handler: async (ctx, { question, word, day }) => {
    const limit = await rateLimiter.limit(ctx, 'longidudeMiss');
    if (!limit.ok) return { retryAfter: limit.retryAfter };
    const before = await ctx.db
      .query('longidudeMisses')
      .withIndex('by_question_word', (q) => q.eq('question', question).eq('word', word))
      .unique();
    if (before) await ctx.db.patch(before._id, { count: before.count + 1, day: Math.max(before.day, day) });
    else await ctx.db.insert('longidudeMisses', { question, word, day, count: 1 });
    return null;
  },
});

// The words to look over, most missed first:
//   npx convex run --prod longidude:missed '{"atLeast":3}'
// Delete a row in the dashboard once its word is on the list or turned down.
export const missed = internalQuery({
  args: { atLeast: v.optional(v.number()) },
  returns: v.array(v.object({ ...miss, count: v.number() })),
  handler: async (ctx, { atLeast = 1 }) => {
    const rows = await ctx.db
      .query('longidudeMisses')
      .withIndex('by_count', (q) => q.gte('count', atLeast))
      .order('desc')
      .take(200);
    return rows.map(({ question, word, day, count }) => ({ question, word, day, count }));
  },
});

// A plain form body, so browsers send it without asking first (no CORS preflight).
export const submit = httpAction(async (ctx, request) => {
  const origin = request.headers.get('Origin') ?? '';
  if (!ORIGIN.test(origin)) return Response.json({ error: 'origin_not_allowed' }, { status: 403 });
  const headers = { 'Access-Control-Allow-Origin': origin, 'Cache-Control': 'no-store', Vary: 'Origin' };
  const refuse = (status: number, error: string, extra: Record<string, string> = {}) =>
    Response.json({ error }, { status, headers: { ...headers, ...extra } });

  if (!(request.headers.get('Content-Type') ?? '').startsWith('application/x-www-form-urlencoded'))
    return refuse(415, 'unsupported_content_type');
  if (Number(request.headers.get('Content-Length') ?? 0) > MAX_BODY) return refuse(413, 'body_too_large');
  const body = await request.text();
  if (body.length > MAX_BODY) return refuse(413, 'body_too_large');

  const form = new URLSearchParams(body);
  const question = form.get('question') ?? '';
  const word = plain(form.get('word') ?? '');
  const day = form.get('day') ?? '';
  if (!QUESTION.test(question) || word === null || !DAY.test(day)) return refuse(400, 'invalid');

  const limited = await ctx.runMutation(internal.longidude.note, { question, word, day: Number(day) });
  if (limited)
    return refuse(429, 'rate_limited', {
      'Retry-After': String(Math.max(1, Math.ceil(limited.retryAfter / 1000))),
    });
  return Response.json({ status: 'noted' }, { headers });
});
