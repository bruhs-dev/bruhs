import registerGoogle from '@convex-dev/auth/components/google/test';
import auth, { sessionIdentity } from '@convex-dev/auth/test';
import batchWorker from '@convex-dev/batch-worker/test';
import rateLimiter from '@convex-dev/rate-limiter/test';
import { createFunctionHandle } from 'convex/server';
import { convexTest } from 'convex-test';
import { components, internal } from '../convex/_generated/api';
import type { Id } from '../convex/_generated/dataModel';
import schema from '../convex/schema';

// The library signs its tokens as coming from here.
process.env.CONVEX_CLOUD_URL = 'https://accounts-test.convex.cloud';

const modules = import.meta.glob('../convex/**/*.{ts,js}');
const lifetimes = {
  accessTokenTtlSeconds: 60,
  refreshInactivityTimeoutSeconds: 1000,
  sessionMaxLifetimeSeconds: 1000,
};

export function create() {
  const t = convexTest(schema, modules);
  auth.registerCore(t);
  registerGoogle.registerGoogleOauth(t);
  batchWorker.register(t, 'auth/batchWorker');
  rateLimiter.register(t);
  return t;
}
export type Test = ReturnType<typeof create>;

const claims = (googleId: string, email?: string) => ({
  method: 'google',
  profile: { id: googleId, email, emailVerified: true, name: 'Sam', picture: 'https://example.com/sam.png' },
});

/** Makes an account the way the library does once Google has said who it is, and calls as that person. */
export async function signIn(t: Test, googleId: string, email?: string) {
  const tokens = await t.run(async (ctx) =>
    ctx.runMutation(components.auth.public._internal_dangerous_signUp, {
      claims: claims(googleId, email),
      componentPath: 'authGoogle',
      createUserHandle: await createFunctionHandle(internal.users.createUser),
      onSignInHandle: await createFunctionHandle(internal.users.onSignIn),
      ...lifetimes,
    }),
  );
  const id = tokens.userId as Id<'users'>;
  await t.run((ctx) =>
    ctx.runMutation(components.authGoogle.provider._internal_dangerous_createAccount, {
      providerAccountId: googleId,
      userId: id,
    }),
  );
  return { id, as: t.withIdentity(sessionIdentity(tokens)) };
}

/** Another device of somebody who has an account. */
export async function signInAgain(t: Test, id: Id<'users'>, googleId: string, email?: string) {
  const tokens = await t.run(async (ctx) =>
    ctx.runMutation(components.auth.public._internal_dangerous_signIn, {
      claims: claims(googleId, email),
      componentPath: 'authGoogle',
      userId: id,
      onSignInHandle: await createFunctionHandle(internal.users.onSignIn),
      ...lifetimes,
    }),
  );
  return t.withIdentity(sessionIdentity(tokens));
}
