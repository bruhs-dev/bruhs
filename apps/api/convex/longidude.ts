import { type Infer, v } from 'convex/values';
import { internal } from './_generated/api';
import { httpAction, internalMutation, internalQuery } from './_generated/server';
import { rateLimiter } from './limits';

// Percent-encoding makes a word of 80 characters 720 at most, plus the question and the day.
const MAX_BODY = 1024;
// Both of a day's voyages come to 20 counts. The game holds on to 40 at most.
const MAX_COUNTS = 40;
const MAX_COUNTS_BODY = 16_384;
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

const way = v.union(v.literal('east'), v.literal('west'));
const voyage = { day: v.number(), way, late: v.boolean() };
const count = v.union(
  v.object({ kind: v.literal('start'), ...voyage }),
  v.object({
    kind: v.literal('answer'),
    ...voyage,
    question: v.string(),
    // Which question of the voyage it was, from 0.
    at: v.number(),
    // Null when there was no answer: it was skipped, or the time ran out.
    points: v.union(v.number(), v.null()),
    ranOut: v.boolean(),
    // Only with a browser's first answer of the day: whether it's new, played yesterday, or has been away.
    player: v.union(v.literal('new'), v.literal('back'), v.literal('again'), v.null()),
  }),
  v.object({ kind: v.literal('finish'), ...voyage, percent: v.number() }),
  v.object({ kind: v.literal('share'), ...voyage }),
);
type Count = Infer<typeof count>;

const isPercent = (value: unknown): value is number =>
  Number.isInteger(value) && (value as number) >= 0 && (value as number) <= 100;

// One count as the game sends it, or null if it never would.
function counted(value: unknown): Count | null {
  if (typeof value !== 'object' || value === null) return null;
  const { kind, day, way, late, question, at, points, ranOut, player, percent } = value as Record<
    string,
    unknown
  >;
  if (!DAY.test(String(day)) || typeof day !== 'number') return null;
  if ((way !== 'east' && way !== 'west') || typeof late !== 'boolean') return null;
  const which = { day, way, late } as const;
  if (kind === 'start' || kind === 'share') return { kind, ...which };
  if (kind === 'finish') return isPercent(percent) ? { kind, ...which, percent } : null;
  if (kind !== 'answer' || typeof question !== 'string' || !QUESTION.test(question)) return null;
  if (typeof at !== 'number' || !Number.isInteger(at) || at < 0 || at > 9) return null;
  if (points !== null && !isPercent(points)) return null;
  if (typeof ranOut !== 'boolean') return null;
  if (player !== 'new' && player !== 'back' && player !== 'again' && player !== null) return null;
  return { kind, ...which, question, at, points, ranOut, player };
}

const none = () => Array.from({ length: 11 }, () => 0);
const add = (scores: number[], percent: number) =>
  scores.map((many, tens) => (tens === Math.floor(percent / 10) ? many + 1 : many));

export const addCounts = internalMutation({
  args: { counts: v.array(count) },
  returns: v.union(v.null(), v.object({ retryAfter: v.number() })),
  handler: async (ctx, { counts }) => {
    const limit = await rateLimiter.limit(ctx, 'longidudeCount');
    if (!limit.ok) return { retryAfter: limit.retryAfter };
    for (const each of counts) {
      const { day, way, late } = each;
      if (each.kind === 'answer') {
        const { question, at, points, ranOut } = each;
        const before = await ctx.db
          .query('longidudeQuestions')
          .withIndex('by_day', (q) => q.eq('day', day).eq('question', question))
          .unique();
        const row = before ?? { day, question, at, skipped: 0, ranOut: 0, points: 0, scores: none() };
        const after =
          points === null
            ? ranOut
              ? { ranOut: row.ranOut + 1 }
              : { skipped: row.skipped + 1 }
            : { points: row.points + points, scores: add(row.scores, points) };
        if (before) await ctx.db.patch(before._id, after);
        else await ctx.db.insert('longidudeQuestions', { ...row, ...after });
        if (!each.player) continue;
      }
      const before = await ctx.db
        .query('longidudeVoyages')
        .withIndex('by_day', (q) => q.eq('day', day).eq('way', way).eq('late', late))
        .unique();
      const row = before ?? {
        day,
        way,
        late,
        started: 0,
        finished: 0,
        shared: 0,
        players: 0,
        fresh: 0,
        back: 0,
        scores: none(),
      };
      const after =
        each.kind === 'start'
          ? { started: row.started + 1 }
          : each.kind === 'share'
            ? { shared: row.shared + 1 }
            : each.kind === 'finish'
              ? { finished: row.finished + 1, scores: add(row.scores, each.percent) }
              : {
                  players: row.players + 1,
                  fresh: row.fresh + Number(each.player === 'new'),
                  back: row.back + Number(each.player === 'back'),
                };
      if (before) await ctx.db.patch(before._id, after);
      else await ctx.db.insert('longidudeVoyages', { ...row, ...after });
    }
    return null;
  },
});

// Every total from one day to another. `node scripts/counts.ts` in apps/longidude reads it out.
export const totals = internalQuery({
  args: { from: v.number(), to: v.number() },
  handler: async (ctx, { from, to }) => {
    const [voyages, questions] = await Promise.all([
      ctx.db
        .query('longidudeVoyages')
        .withIndex('by_day', (q) => q.gte('day', from).lte('day', to))
        .take(400),
      ctx.db
        .query('longidudeQuestions')
        .withIndex('by_day', (q) => q.gte('day', from).lte('day', to))
        .take(1400),
    ]);
    return { voyages, questions };
  },
});

type Answer = (status: number, body: Record<string, string>, extra?: Record<string, string>) => Response;

// Reads what the game sent, or says why not. It's a plain form body, so browsers send it without asking first (no
// CORS preflight).
async function formOf(
  request: Request,
  most: number,
): Promise<{ answer: Answer; form: URLSearchParams } | Response> {
  const origin = request.headers.get('Origin') ?? '';
  if (!ORIGIN.test(origin)) return Response.json({ error: 'origin_not_allowed' }, { status: 403 });
  const headers = { 'Access-Control-Allow-Origin': origin, 'Cache-Control': 'no-store', Vary: 'Origin' };
  const answer: Answer = (status, body, extra = {}) =>
    Response.json(body, { status, headers: { ...headers, ...extra } });

  if (!(request.headers.get('Content-Type') ?? '').startsWith('application/x-www-form-urlencoded'))
    return answer(415, { error: 'unsupported_content_type' });
  if (Number(request.headers.get('Content-Length') ?? 0) > most)
    return answer(413, { error: 'body_too_large' });
  const body = await request.text();
  if (body.length > most) return answer(413, { error: 'body_too_large' });
  return { answer, form: new URLSearchParams(body) };
}
const slowDown = (answer: Answer, { retryAfter }: { retryAfter: number }) =>
  answer(
    429,
    { error: 'rate_limited' },
    { 'Retry-After': String(Math.max(1, Math.ceil(retryAfter / 1000))) },
  );

export const submit = httpAction(async (ctx, request) => {
  const sent = await formOf(request, MAX_BODY);
  if (sent instanceof Response) return sent;
  const { answer, form } = sent;
  const question = form.get('question') ?? '';
  const word = plain(form.get('word') ?? '');
  const day = form.get('day') ?? '';
  if (!QUESTION.test(question) || word === null || !DAY.test(day)) return answer(400, { error: 'invalid' });

  const limited = await ctx.runMutation(internal.longidude.note, { question, word, day: Number(day) });
  return limited ? slowDown(answer, limited) : answer(200, { status: 'noted' });
});

export const tally = httpAction(async (ctx, request) => {
  const sent = await formOf(request, MAX_COUNTS_BODY);
  if (sent instanceof Response) return sent;
  const { answer, form } = sent;
  let values: unknown;
  try {
    values = JSON.parse(form.get('counts') ?? '');
  } catch {
    return answer(400, { error: 'invalid' });
  }
  if (!Array.isArray(values) || values.length === 0 || values.length > MAX_COUNTS)
    return answer(400, { error: 'invalid' });
  const counts = values.map(counted).filter((each) => each !== null);
  if (counts.length < values.length) return answer(400, { error: 'invalid' });

  const limited = await ctx.runMutation(internal.longidude.addCounts, { counts });
  return limited ? slowDown(answer, limited) : answer(200, { status: 'counted' });
});
