import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import domain from '../domain/vercel.json' with { type: 'json' };

/**
 * Google sends people back to accounts.bruhs.dev, which forwards them to the live backend. The library
 * only knows the backend's own address, so `patches/@convex-dev__auth@2.1.0.patch` swaps it. These read
 * the installed file, because that is what gets deployed: an update that drops the patch fails here.
 */
const LIVE = 'https://rare-capybara-133.convex.site';

describe('the address Google sends people back to', () => {
  it('is accounts.bruhs.dev for the live backend, and its own for any other', async () => {
    const file = new URL('../node_modules/@convex-dev/auth/dist/lib/oauth/dbHelpers.js', import.meta.url);
    const line = (await readFile(file, 'utf8')).match(/const callbackUrl = (`.*`);/)?.[1];
    const callback = new Function('siteUrl', 'CALLBACK_PATH', `return ${line}`) as (
      site: string,
      path: string,
    ) => string;
    expect(callback(LIVE, '/oauth/google/callback')).toBe('https://accounts.bruhs.dev/oauth/google/callback');
    expect(callback('http://127.0.0.1:3213', '/oauth/google/callback')).toBe(
      'http://127.0.0.1:3213/oauth/google/callback',
    );
  });

  it('is forwarded to the live backend, and nothing else is', () => {
    expect(domain.rewrites).toEqual([
      { source: '/oauth/google/callback', destination: `${LIVE}/oauth/google/callback` },
    ]);
  });
});
