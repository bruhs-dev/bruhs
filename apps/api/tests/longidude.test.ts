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
