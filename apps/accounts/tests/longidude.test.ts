import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { api } from '../convex/_generated/api';
import type { Round, Way } from '../src/longidude';
import { create, signIn } from './player';

const r = (...points: number[]): Round[] => points.map((each) => ({ name: 'Lion', points: each }));
const day = (number: number, east: Round[], west: Round[] = [], late?: Way[]) =>
  late ? { day: number, east, west, late } : { day: number, east, west };

beforeEach(() => {
  vi.useFakeTimers({ toFake: ['Date'] });
  vi.setSystemTime(new Date('2026-12-30T12:00:00Z')); // Day 9
});
afterEach(() => vi.useRealTimers());

const players = async () => {
  const t = create();
  return { t, sam: await signIn(t, 'g1'), alex: await signIn(t, 'g2') };
};

describe('a player’s days', () => {
  it('gives back what was saved, and starts with none', async () => {
    const { sam } = await players();
    expect(await sam.as.query(api.longidude.days)).toEqual([]);
    const saved = [day(1, r(5, 6), r(7), ['west']), day(2, [], [{ name: null, points: 0 }])];
    await sam.as.mutation(api.longidude.save, { days: saved });
    expect(await sam.as.query(api.longidude.days)).toEqual(saved);
  });

  it('never goes back to a shorter voyage, and keeps one row for each day', async () => {
    const { t, sam } = await players();
    await sam.as.mutation(api.longidude.save, { days: [day(1, r(1, 2, 3))] });
    await sam.as.mutation(api.longidude.save, { days: [day(1, r(9), r(4))] });
    await sam.as.mutation(api.longidude.save, { days: [day(1, r(9), r(4))] });
    expect(await sam.as.query(api.longidude.days)).toEqual([day(1, r(1, 2, 3), r(4))]);
    expect(await t.run((ctx) => ctx.db.query('longidudeDays').collect())).toHaveLength(1);
  });

  it('takes a late mark off for a voyage that was played on its day', async () => {
    const { sam } = await players();
    await sam.as.mutation(api.longidude.save, { days: [day(1, r(1), [], ['east'])] });
    await sam.as.mutation(api.longidude.save, { days: [day(1, r(2))] });
    expect(await sam.as.query(api.longidude.days)).toEqual([day(1, r(2))]);
  });

  it('keeps players apart', async () => {
    const { sam, alex } = await players();
    await sam.as.mutation(api.longidude.save, { days: [day(1, r(1))] });
    expect(await alex.as.query(api.longidude.days)).toEqual([]);
    await alex.as.mutation(api.longidude.save, { days: [day(1, r(8, 9))] });
    expect(await sam.as.query(api.longidude.days)).toEqual([day(1, r(1))]);
  });

  it('gives and takes nothing without a session', async () => {
    const { t } = await players();
    expect(await t.query(api.longidude.days)).toBeNull();
    await expect(t.mutation(api.longidude.save, { days: [day(1, r(1))] })).rejects.toThrow('SIGNED_OUT');
  });

  it('takes tomorrow, which it already is east of here, and nothing after', async () => {
    vi.setSystemTime(new Date('2026-12-23T12:00:00Z')); // Day 2
    const { sam } = await players();
    await sam.as.mutation(api.longidude.save, { days: [day(3, r(1))] });
    for (const wrong of [4, 0, -1, 1.5, Number.NaN]) {
      await expect(
        sam.as.mutation(api.longidude.save, { days: [day(wrong, r(1))] }),
        `${wrong}`,
      ).rejects.toThrow('INVALID');
    }
  });

  it('takes as many answers as a day has questions', async () => {
    const { sam } = await players();
    const save = (number: number, many: number) =>
      sam.as.mutation(api.longidude.save, { days: [day(number, r(...Array(many).fill(1)))] });
    await save(7, 6);
    await save(8, 7);
    await expect(save(7, 7)).rejects.toThrow('INVALID');
    await expect(save(8, 8)).rejects.toThrow('INVALID');
  });

  it('refuses what the game would never send, and the good days with it', async () => {
    const { sam } = await players();
    const named = (name: string) => [{ name, points: 1 }];
    await sam.as.mutation(api.longidude.save, { days: [day(5, named('x'.repeat(100)))] });
    const wrongs = [
      [day(2, r(-1))],
      [day(2, r(101))],
      [day(2, r(1.5))],
      [day(2, [], named('x'.repeat(101)))],
      [day(2, named(''))],
      [day(2, [])],
      [day(2, r(1)), day(2, r(1, 2))],
      Array.from({ length: 401 }, () => day(2, r(1))),
    ];
    for (const wrong of wrongs) {
      await expect(sam.as.mutation(api.longidude.save, { days: [day(1, r(1)), ...wrong] })).rejects.toThrow(
        'INVALID',
      );
    }
    expect((await sam.as.query(api.longidude.days))?.map((each) => each.day)).toEqual([5]);
  });

  it('limits each player and not the others', async () => {
    const { sam, alex } = await players();
    const days = [day(1, r(1))];
    for (let each = 0; each < 60; each++) await sam.as.mutation(api.longidude.save, { days });
    await expect(sam.as.mutation(api.longidude.save, { days })).rejects.toThrow('RATE_LIMITED');
    await alex.as.mutation(api.longidude.save, { days });
  });
});
