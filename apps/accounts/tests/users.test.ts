import { describe, expect, it } from 'vitest';
import { api, components } from '../convex/_generated/api';
import { EDITION } from '../src/longidude';
import { create, signIn, signInAgain } from './player';

describe('a Bruhs account', () => {
  it('knows nobody without a session', async () => {
    expect(await create().query(api.users.current)).toBeNull();
  });

  it('keeps the Google ID and the email address, and not the name or picture', async () => {
    const t = create();
    const sam = await signIn(t, 'g1', 'sam@example.com');
    const row = await t.run((ctx) => ctx.db.get('users', sam.id));
    expect(Object.keys(row ?? {}).sort()).toEqual(['_creationTime', '_id', 'email', 'googleId']);
    expect(await sam.as.query(api.users.current)).toEqual({ id: sam.id, email: 'sam@example.com' });
  });

  it('works for a Google account that gives no email address', async () => {
    const sam = await signIn(create(), 'g1');
    expect(await sam.as.query(api.users.current)).toEqual({ id: sam.id, email: null });
  });

  it('takes the new email address at the next sign-in', async () => {
    const t = create();
    const sam = await signIn(t, 'g1', 'old@example.com');
    const again = await signInAgain(t, sam.id, 'g1', 'new@example.com');
    expect(await again.query(api.users.current)).toEqual({ id: sam.id, email: 'new@example.com' });
    expect(await sam.as.query(api.users.current)).toEqual({ id: sam.id, email: 'new@example.com' });
  });

  it('sends people back only to addresses on the list', async () => {
    const start = (redirectTo: string) => create().mutation(api.auth.startSignInWithGoogle, { redirectTo });
    await expect(start('https://evil.example/longidude')).rejects.toThrow('allowedRedirectOrigins');
    await expect(start('https://bruhs.io.evil.example/')).rejects.toThrow('allowedRedirectOrigins');
  });

  it('stops a flood of new accounts, and lets people who have one in', async () => {
    const t = create();
    const sam = await signIn(t, 'g0');
    for (let each = 1; each < 120; each++) await signIn(t, `g${each}`);
    await expect(signIn(t, 'one too many')).rejects.toThrow('RATE_LIMITED');
    const again = await signInAgain(t, sam.id, 'g0');
    expect(await again.query(api.users.current)).toMatchObject({ id: sam.id });
  });
});

describe('deleting an account', () => {
  const day = { day: 1, east: [{ name: 'Lion', points: 5 }], west: [] };

  it('removes the person, their voyages, their link to Google and every session', async () => {
    const t = create();
    const sam = await signIn(t, 'g1', 'sam@example.com');
    const phone = await signInAgain(t, sam.id, 'g1', 'sam@example.com');
    await sam.as.mutation(api.longidude.save, { days: [day], edition: EDITION });
    await sam.as.mutation(api.users.remove);
    const left = await t.run(async (ctx) => ({
      users: await ctx.db.query('users').collect(),
      days: await ctx.db.query('longidudeDays').collect(),
      google: await ctx.runQuery(components.authGoogle.provider.getUserIdByAccount, {
        providerAccountId: 'g1',
      }),
      sessions: await ctx.runQuery(components.auth.public.listSessions, { userId: sam.id }),
    }));
    expect(left).toEqual({ users: [], days: [], google: null, sessions: [] });
    for (const device of [sam.as, phone]) {
      expect(await device.query(api.users.current)).toBeNull();
      expect(await device.query(api.longidude.days)).toBeNull();
      await expect(device.mutation(api.longidude.save, { days: [day], edition: EDITION })).rejects.toThrow(
        'SIGNED_OUT',
      );
    }
  });

  it('leaves everyone else as they were', async () => {
    const t = create();
    const [sam, alex] = [await signIn(t, 'g1'), await signIn(t, 'g2', 'alex@example.com')];
    await alex.as.mutation(api.longidude.save, { days: [day], edition: EDITION });
    await sam.as.mutation(api.users.remove);
    expect(await alex.as.query(api.users.current)).toEqual({ id: alex.id, email: 'alex@example.com' });
    expect(await alex.as.query(api.longidude.days)).toEqual([day]);
  });

  it('needs a session', async () => {
    await expect(create().mutation(api.users.remove)).rejects.toThrow('SIGNED_OUT');
  });

  it('lets the same person start again with nothing', async () => {
    const t = create();
    const sam = await signIn(t, 'g1');
    await sam.as.mutation(api.longidude.save, { days: [day], edition: EDITION });
    await sam.as.mutation(api.users.remove);
    const again = await signIn(t, 'g1');
    expect(again.id).not.toBe(sam.id);
    expect(await again.as.query(api.longidude.days)).toEqual([]);
  });

  it('says whether an account is still there, and nothing else about it', async () => {
    const t = create();
    const sam = await signIn(t, 'g1', 'sam@example.com');
    const alex = await signIn(t, 'g2');
    const there = (id: string) => alex.as.query(api.users.exists, { id });
    expect(await there(sam.id)).toBe(true);
    await sam.as.mutation(api.users.remove);
    expect(await there(sam.id)).toBe(false);
    expect(await there('nonsense')).toBe(false);
  });
});
