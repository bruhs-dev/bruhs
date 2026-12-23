import { MINUTE, RateLimiter } from '@convex-dev/rate-limiter';
import { components } from './_generated/api';

export const rateLimiter = new RateLimiter(components.rateLimiter, {
  // One bucket for everyone, as Convex gives no visitor address. Each one still takes a Google account.
  // The library has no place to limit the start of a sign-in, so that isn't.
  newAccount: { kind: 'token bucket', rate: 60, period: MINUTE, capacity: 120 },
});
