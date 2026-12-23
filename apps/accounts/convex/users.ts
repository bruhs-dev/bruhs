import { vGoogleProfile } from '@convex-dev/auth/methods/google/server';
import { getAuthUserId } from '@convex-dev/auth/server';
import { ConvexError, v } from 'convex/values';
import { components } from './_generated/api';
import type { Id } from './_generated/dataModel';
import { internalMutation, type MutationCtx, mutation, type QueryCtx, query } from './_generated/server';
import { rateLimiter } from './limits';

/**
 * The Bruhs ID of whoever is asking, or null. Every function that needs to know gets it from here and never from
 * what it was sent, so how people sign in can change without any of them changing.
 */
export const me = (ctx: QueryCtx | MutationCtx): Promise<Id<'users'> | null> => getAuthUserId(ctx);

const method = v.object({ name: v.literal('google'), profile: vGoogleProfile });

// Google sends a name and a picture as well, because the library always asks for them. They aren't kept.
export const createUser = internalMutation({
  args: { method },
  returns: v.id('users'),
  handler: async (ctx, { method: { profile } }) => {
    const limit = await rateLimiter.limit(ctx, 'newAccount');
    if (!limit.ok) throw new ConvexError({ code: 'RATE_LIMITED' });
    return await ctx.db.insert('users', { googleId: profile.id, email: profile.email });
  },
});

export const onSignIn = internalMutation({
  args: { method, userId: v.id('users') },
  returns: v.null(),
  handler: async (ctx, { method: { profile }, userId }) => {
    await ctx.db.patch('users', userId, { email: profile.email });
    return null;
  },
});

export const current = query({
  args: {},
  returns: v.union(v.null(), v.object({ id: v.id('users'), email: v.union(v.string(), v.null()) })),
  handler: async (ctx) => {
    const id = await me(ctx);
    const user = id && (await ctx.db.get('users', id));
    return user ? { id: user._id, email: user.email ?? null } : null;
  },
});

/** Whether a Bruhs ID still has an account. A browser asks when it has voyages that belong to somebody else. */
export const exists = query({
  args: { id: v.string() },
  returns: v.boolean(),
  handler: async (ctx, args) => {
    const id = ctx.db.normalizeId('users', args.id);
    return id !== null && (await ctx.db.get('users', id)) !== null;
  },
});

/**
 * Deletes the account of whoever is asking, and everything in it. A product that keeps something for a person has to
 * have it deleted here too. The library lists every ID it has seen and can't take one off, so the bare ID stays there.
 */
export const remove = mutation({
  args: {},
  returns: v.null(),
  handler: async (ctx) => {
    const userId = await me(ctx);
    if (!userId) throw new ConvexError({ code: 'SIGNED_OUT' });
    const days = await ctx.db
      .query('longidudeDays')
      .withIndex('by_user_day', (q) => q.eq('userId', userId))
      .collect();
    for (const { _id } of days) await ctx.db.delete('longidudeDays', _id);
    await rateLimiter.reset(ctx, 'longidudeSave', { key: userId });
    await ctx.runMutation(components.authGoogle.provider.deleteUser, { userId });
    await ctx.db.delete('users', userId);
    const sessions = await ctx.runQuery(components.auth.public.listSessions, { userId });
    await ctx.runMutation(components.auth.public.revokeSessions, {
      sessionIds: sessions.map(({ sessionId }) => sessionId),
    });
    return null;
  },
});
