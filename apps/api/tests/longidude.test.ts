import rateLimiter from '@convex-dev/rate-limiter/test';
import { convexTest } from 'convex-test';
import { describe, expect, it, vi } from 'vitest';
import { internal } from '../convex/_generated/api';
import schema from '../convex/schema';

const modules = import.meta.glob('../convex/**/*.{ts,js}');
const miss = { question: 'long animals fly', word: 'Sugar Glider', day: '3' };

function create() {
  const t = convexTest(schema, modules);
  rateLimiter.register(t);
  return {
    t,
    post: (fields: Record<string, string> = {}, headers: Record<string, string> = {}) =>
      t.fetch('/longidude/misses', {
        method: 'POST',
        headers: {
          Origin: 'https://bruhs.io',
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          ...headers,
        },
        body: new URLSearchParams({ ...miss, ...fields }).toString(),
      }),
    rows: () => t.run((ctx) => ctx.db.query('longidudeMisses').collect()),
  };
}

describe('words Longidude refused', () => {
  it('saves the word, the question and the day, and nothing about the player', async () => {
    const { post, rows } = create();
    const response = await post();
    expect(response.status).toBe(200);
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe('https://bruhs.io');
    const [row, ...others] = await rows();
    expect(others).toEqual([]);
    const { _id, _creationTime, ...kept } = row ?? {};
    expect(kept).toEqual({ question: 'long animals fly', word: 'sugar glider', day: 3, count: 1 });
  });

  it('counts the same word again, however it was typed, and keeps the latest day', async () => {
    const { post, rows } = create();
    await Promise.all([post(), post({ word: '  sugar   GLIDER ' }), post({ day: '40' })]);
    await post({ day: '2' });
    expect(await rows()).toMatchObject([{ word: 'sugar glider', count: 4, day: 40 }]);
  });

  it('keeps one word apart for each question', async () => {
    const { post, rows } = create();
    await post();
    await post({ question: 'short animals fly+C' });
    expect(await rows()).toHaveLength(2);
  });

  it('refuses what the game would never send', async () => {
    const { post, rows } = create();
    const wrongs: Record<string, string>[] = [
      { word: '   ' },
      { word: 'x'.repeat(81) },
      { word: 'a\u0000b' },
      { question: 'animals' },
      { question: `long ${'x'.repeat(100)}` },
      { question: 'long <script>' },
      { day: '0' },
      { day: '1.5' },
      { day: 'today' },
    ];
    for (const wrong of wrongs) expect((await post(wrong)).status, JSON.stringify(wrong)).toBe(400);
    expect((await post({}, { 'Content-Type': 'text/plain' })).status).toBe(415);
    expect((await post({ word: 'x'.repeat(3000) })).status).toBe(413);
    expect(await rows()).toEqual([]);
  });

  it('only takes words from the game', async () => {
    const { post, rows } = create();
    for (const Origin of ['https://example.com', 'null', 'https://bruhs.io.example.com']) {
      const response = await post({}, { Origin });
      expect(response.status).toBe(403);
      expect(response.headers.has('Access-Control-Allow-Origin')).toBe(false);
    }
    expect(await rows()).toEqual([]);
    expect((await post({}, { Origin: 'https://longidude-bruhs.localhost' })).status).toBe(200);
  });

  it('slows a flood down', async () => {
    vi.useFakeTimers({ toFake: ['Date'] });
    try {
      const { post, rows } = create();
      for (let index = 0; index < 120; index++) expect((await post()).status).toBe(200);
      const limited = await post();
      expect(limited.status).toBe(429);
      expect(Number(limited.headers.get('Retry-After'))).toBeGreaterThan(0);
      expect(await rows()).toMatchObject([{ count: 120 }]);
    } finally {
      vi.useRealTimers();
    }
  });

  it('lists the most missed words first', async () => {
    const { t, post } = create();
    await post({ word: 'once' });
    await post({ word: 'twice' });
    await post({ word: 'twice' });
    expect(await t.query(internal.longidude.missed, {})).toEqual([
      { question: 'long animals fly', word: 'twice', day: 3, count: 2 },
      { question: 'long animals fly', word: 'once', day: 3, count: 1 },
    ]);
    expect(await t.query(internal.longidude.missed, { atLeast: 2 })).toHaveLength(1);
  });
});

const start = { kind: 'start', day: 3, way: 'east', late: false };
const answered = {
  ...start,
  ...{ kind: 'answer', question: 'long animals fly', at: 0, points: 74, ranOut: false, player: 'new' },
};

function counting() {
  const t = convexTest(schema, modules);
  rateLimiter.register(t);
  return {
    t,
    post: (counts: unknown, headers: Record<string, string> = {}) =>
      t.fetch('/longidude/counts', {
        method: 'POST',
        headers: {
          Origin: 'https://bruhs.io',
          'Content-Type': 'application/x-www-form-urlencoded;charset=UTF-8',
          ...headers,
        },
        body: new URLSearchParams({
          counts: typeof counts === 'string' ? counts : JSON.stringify(counts),
        }).toString(),
      }),
    totals: () => t.query(internal.longidude.totals, { from: 1, to: 99 }),
  };
}

describe('how Longidude is going', () => {
  it('adds everyone up, and keeps no row for any one player', async () => {
    const { post, totals } = counting();
    const response = await post([start, answered, { ...start, kind: 'finish', percent: 100 }]);
    expect(response.status).toBe(200);
    expect(response.headers.get('Access-Control-Allow-Origin')).toBe('https://bruhs.io');
    await post([start, { ...answered, points: 70, player: 'back' }, { ...start, kind: 'share' }]);
    await post([{ ...answered, points: null, player: null }]);
    await post([{ ...answered, points: null, ranOut: true, player: 'again' }]);
    const { voyages, questions } = await totals();
    expect(voyages).toHaveLength(1);
    expect(voyages[0]).toMatchObject({
      ...{ day: 3, way: 'east', late: false, started: 2, finished: 1, shared: 1 },
      ...{ players: 3, fresh: 1, back: 1, scores: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1] },
    });
    expect(questions).toHaveLength(1);
    expect(questions[0]).toMatchObject({
      ...{ day: 3, question: 'long animals fly', at: 0, skipped: 1, ranOut: 1, points: 144 },
      scores: [0, 0, 0, 0, 0, 0, 0, 2, 0, 0, 0],
    });
  });

  it('keeps each day, each way and past days apart', async () => {
    const { post, totals } = counting();
    await post([start, { ...start, way: 'west' }, { ...start, late: true }, { ...start, day: 4 }]);
    expect((await totals()).voyages).toHaveLength(4);
  });

  it('refuses all of it when any of it is wrong', async () => {
    const { post, totals } = counting();
    const wrongs: unknown[] = [
      ...['', 'nope', '{}', '[]', '[null]'],
      Array.from({ length: 41 }, () => start),
      [start, { ...start, kind: 'other' }],
      [{ ...start, day: 0 }],
      [{ ...start, day: '3' }],
      [{ ...start, way: 'north' }],
      [{ ...start, late: 1 }],
      [{ ...start, kind: 'finish', percent: 101 }],
      [{ ...answered, points: 1.5 }],
      [{ ...answered, points: -1 }],
      [{ ...answered, at: 10 }],
      [{ ...answered, question: 'long <script>' }],
      [{ ...answered, player: 'bryan' }],
      [{ ...answered, ranOut: undefined }],
    ];
    for (const wrong of wrongs) expect((await post(wrong)).status, JSON.stringify(wrong)).toBe(400);
    expect((await post('x'.repeat(20_000))).status).toBe(413);
    expect((await post([start], { Origin: 'https://example.com' })).status).toBe(403);
    expect(await totals()).toEqual({ voyages: [], questions: [] });
  });

  it('takes as many at once as the game will send', async () => {
    const { post } = counting();
    const longest = {
      ...answered,
      question: `short ${'countries africa+'.repeat(4)}`,
      way: 'west',
      player: 'again',
    };
    expect((await post(Array.from({ length: 40 }, () => longest))).status).toBe(200);
  });
});
