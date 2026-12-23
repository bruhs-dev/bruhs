import { v } from 'convex/values';

const way = v.union(v.literal('east'), v.literal('west'));
const rounds = v.array(v.object({ name: v.union(v.string(), v.null()), points: v.number() }));

/** One day of Longidude's voyages, as it's sent and as it's kept. */
export const day = { day: v.number(), east: rounds, west: rounds, late: v.optional(v.array(way)) };
