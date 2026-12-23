import { authTables } from '@convex-dev/auth/server';
import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';
import { day, skin } from './validators';

export default defineSchema({
  ...authTables,
  authVerifiers: authTables.authVerifiers.index('by_session', ['sessionId']),
  outsideProfiles: defineTable({
    userId: v.id('users'),
    name: v.string(),
    skin,
    partyId: v.optional(v.id('outsideParties')),
    joinedAt: v.optional(v.number()),
    syncedAt: v.optional(v.number()),
  })
    .index('by_user', ['userId'])
    .index('by_party', ['partyId'])
    .index('by_synced', ['syncedAt']),
  // Outside's launch waitlist: one row per normalised email, written only by the HTTP routes.
  // A signup is pending until its owner confirms from the emailed link (double opt-in). Rows
  // without a status joined before confirmation existed and count as confirmed.
  waitlist: defineTable({
    email: v.string(),
    status: v.optional(v.union(v.literal('pending'), v.literal('confirmed'))),
    // SHA-256 of the emailed token; the token itself is never stored.
    tokenHash: v.optional(v.string()),
    sentAt: v.optional(v.number()),
    confirmedAt: v.optional(v.number()),
    // When the early-testing invite went out (see inviteWave in waitlist.ts).
    invitedAt: v.optional(v.number()),
  })
    .index('by_email', ['email'])
    .index('by_token', ['tokenHash'])
    .index('by_status', ['status'])
    .index('by_status_invited', ['status', 'invitedAt']),
  bugReports: defineTable({
    project: v.string(),
    attempt: v.string(),
    title: v.string(),
    happened: v.string(),
    steps: v.optional(v.string()),
    email: v.optional(v.string()),
    version: v.optional(v.string()),
    platform: v.optional(v.string()),
  }).index('by_project_attempt', ['project', 'attempt']),
  // Words Longidude refused that players say are fair, counted for each question. Nothing about the player.
  longidudeMisses: defineTable({
    question: v.string(),
    word: v.string(),
    // The latest day it was missed on.
    day: v.number(),
    count: v.number(),
  })
    .index('by_question_word', ['question', 'word'])
    .index('by_count', ['count']),
  // How each Longidude voyage goes, all players added up. Past days that are played later are kept apart.
  longidudeVoyages: defineTable({
    day: v.number(),
    way: v.union(v.literal('east'), v.literal('west')),
    late: v.boolean(),
    started: v.number(),
    finished: v.number(),
    shared: v.number(),
    // Browsers that answered here first that day, how many had never played, and how many also played the day before.
    players: v.number(),
    fresh: v.number(),
    back: v.number(),
    // Finished voyages by tenths of a perfect one: 0 to 9%, 10 to 19% and so on, with 100% on its own at the end.
    scores: v.array(v.number()),
  }).index('by_day', ['day', 'way', 'late']),
  // How each Longidude question goes. `scores` has the answers by their points, in tens like a voyage's.
  longidudeQuestions: defineTable({
    day: v.number(),
    question: v.string(),
    at: v.number(),
    skipped: v.number(),
    ranOut: v.number(),
    points: v.number(),
    scores: v.array(v.number()),
  }).index('by_day', ['day', 'question']),
  outsideParties: defineTable({ invite: v.string(), members: v.number() }).index('by_invite', ['invite']),
  // Seven daily buckets per weekly row, instead of a query per member or day.
  outsideScores: defineTable({
    userId: v.id('users'),
    partyId: v.id('outsideParties'),
    week: v.string(),
    days: v.array(day),
  })
    .index('by_party_week', ['partyId', 'week'])
    .index('by_user_party_week', ['userId', 'partyId', 'week']),
});
