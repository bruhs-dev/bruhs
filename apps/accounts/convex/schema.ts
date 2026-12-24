import { defineSchema, defineTable } from 'convex/server';
import { v } from 'convex/values';
import { day, edition } from './longidudeDay';

export default defineSchema({
  // A person's Bruhs account. The row's own ID is their Bruhs ID, which everything a product keeps points at.
  users: defineTable({
    // Google's permanent ID for them. The library keeps it too. This copy recognizes them if the library is replaced.
    googleId: v.string(),
    // Shown to them, and never used to decide who somebody is. Not every Google account gives one.
    email: v.optional(v.string()),
  }).index('by_google', ['googleId']),
  // Longidude's voyages, a row for each day somebody has played. Each product keeps its own tables, and never adds to `users`.
  longidudeDays: defineTable({ userId: v.id('users'), edition, ...day }).index('by_user_day', [
    'userId',
    'day',
  ]),
});
