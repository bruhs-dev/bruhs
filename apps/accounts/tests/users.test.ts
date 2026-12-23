import { describe, expect, it } from 'vitest';
import { api } from '../convex/_generated/api';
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
