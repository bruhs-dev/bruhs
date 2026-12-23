import { describe, expect, it } from 'vitest';
import { join, questionsOn, type Round, unsaved, type Voyages, type Way } from '../src/longidude';

const r = (...points: number[]): Round[] => points.map((each) => ({ name: null, points: each }));
const day = (east: Round[], west: Round[] = [], late?: Way[]): Voyages =>
  late ? { east, west, late } : { east, west };

describe('joining two copies of a player’s voyages', () => {
  it('keeps every day from both', () => {
    expect(join({ 1: day(r(5)) }, { 2: day(r(6)) })).toEqual({ 1: day(r(5)), 2: day(r(6)) });
  });

  it('takes each way from whichever got further', () => {
    expect(join({ 1: day(r(1, 2), r(3)) }, { 1: day(r(9), r(3, 4)) })).toEqual({
      1: day(r(1, 2), r(3, 4)),
    });
  });

  it('takes the longer one even when it was late, with its mark', () => {
    expect(join({ 1: day(r(1)) }, { 1: day(r(1, 2), [], ['east']) })).toEqual({
      1: day(r(1, 2), [], ['east']),
    });
  });

  it('drops a late mark with the voyage it was on', () => {
    expect(join({ 1: day(r(1), [], ['east']) }, { 1: day(r(1, 2)) })).toEqual({ 1: day(r(1, 2)) });
  });

  it('prefers one played on its day when they are as long, whichever side has it', () => {
    const onTime = { 1: day(r(1)) };
    const late = { 1: day(r(9), [], ['east']) };
    expect(join(late, onTime)).toEqual(onTime);
    expect(join(onTime, late)).toEqual(onTime);
  });

  it('keeps the account’s copy when nothing else tells them apart', () => {
    expect(join({ 1: day(r(1)) }, { 1: day(r(9)) })).toEqual({ 1: day(r(1)) });
  });

  it('settles, so doing it again changes nothing', () => {
    const account = { 1: day(r(1), r(2, 3)) };
    const browser = { 1: day(r(4, 5), r(6), ['east']), 2: day(r(7)) };
    const joined = join(account, browser);
    expect(join(joined, browser)).toEqual(joined);
    expect(join(joined, joined)).toEqual(joined);
    expect(unsaved(joined, browser)).toEqual({});
    expect(unsaved(joined, joined)).toEqual({});
  });

  it('leaves both copies as they were', () => {
    const account = { 1: day(r(1)) };
    const browser = { 1: day(r(4, 5), [], ['east']) };
    join(account, browser);
    expect([account, browser]).toEqual([{ 1: day(r(1)) }, { 1: day(r(4, 5), [], ['east']) }]);
  });

  it('sends only the days that would change the account', () => {
    const account = { 1: day(r(1)), 2: day(r(1, 2)) };
    const browser = { 1: day(r(9)), 2: day(r(1)), 3: day(r(5)) };
    expect(unsaved(account, browser)).toEqual({ 3: day(r(5)) });
  });

  it('sends a day that takes a late mark off the account’s copy', () => {
    expect(unsaved({ 1: day(r(1), [], ['east']) }, { 1: day(r(1)) })).toEqual({ 1: day(r(1)) });
  });

  it('leaves out a late mark for a way that was never sailed', () => {
    expect(join({}, { 1: day(r(1), [], ['west']) })).toEqual({ 1: day(r(1)) });
  });

  it('has six questions up to day 7, and seven after', () => {
    expect([1, 7, 8, 365].map(questionsOn)).toEqual([6, 6, 7, 7]);
  });
});
