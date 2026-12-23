import authGoogle from '@convex-dev/auth/components/google/convex.config.js';
import auth from '@convex-dev/auth/convex.config.js';
import rateLimiter from '@convex-dev/rate-limiter/convex.config.js';
import { defineApp } from 'convex/server';
import { v } from 'convex/values';

const app = defineApp({
  env: {
    AUTH_GOOGLE_CLIENT_ID: v.string(),
    AUTH_GOOGLE_CLIENT_SECRET: v.string(),
    // The sites Google may send people back to, split by commas. The default is in auth.ts.
    ALLOWED_ORIGINS: v.optional(v.string()),
  },
});
app.use(auth);
app.use(authGoogle, {
  // Google sends people to <this backend>/oauth/google/callback.
  httpPrefix: '/oauth/google',
  env: { CLIENT_ID: app.env.AUTH_GOOGLE_CLIENT_ID, CLIENT_SECRET: app.env.AUTH_GOOGLE_CLIENT_SECRET },
});
app.use(rateLimiter);

export default app;
