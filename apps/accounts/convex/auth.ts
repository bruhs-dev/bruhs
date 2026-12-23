import { setupGoogle } from '@convex-dev/auth/methods/google/server';
import { setupConvexAuth } from '@convex-dev/auth/server';
import { components, internal } from './_generated/api';
import { env } from './_generated/server';

const DAY = 24 * 60 * 60;

const auth = setupConvexAuth({
  component: components.auth,
  // The library's own limit is 30 days however much it's used, which would sign a daily player out every month.
  sessionMaxLifetimeSeconds: 365 * DAY,
  refreshInactivityTimeoutSeconds: 90 * DAY,
  // Every call looks the session up, so one that has ended stops at once however long its token has left.
  accessTokenTtlSeconds: 30 * 60,
});

export const { signOut, refreshSession, isAuthenticated } = auth;

export const { startSignInWithGoogle, completeSignInWithGoogle } = setupGoogle(auth, {
  component: components.authGoogle,
  allowedRedirectOrigins: (env.ALLOWED_ORIGINS ?? 'https://bruhs.io').split(','),
}).attachUserCallbacks({ createUser: internal.users.createUser, onSignIn: internal.users.onSignIn });
