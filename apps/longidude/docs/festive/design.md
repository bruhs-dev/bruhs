# Holidays: Christmas first

2026-12-24. Approved in conversation the same day, from the working sketch in `sketches/christmas.html`.

## Why

The owner wants the game's background to feel festive, going by the holidays and the seasons. Each land keeps its own sky and weather. What changes is how it's decorated, and the details.

## What a player sees

From December 20 to 26, the days the Bruh already wears its Santa hat:

- **Everywhere:** lights on trees, palms and huts, greenery on fences and houses, candy cane masts and jetty posts. Some of what drifts past is presents. They float as low as the fruit does, with the same foam, and tilt as they bob.
- **In each land,** something only that land has:

| Land | Its own touch |
|---|---|
| Pandan Bay | The big tree has a star, and presents under it. The hut has a wreath |
| Durian Dunes | The pyramid is a giant Christmas tree, and the cactus wears a Santa hat |
| Dragonfruit Town | The hanging lanterns become glowing baubles and stars |
| Blueberry Ice | A snow Bruh in a hat and scarf, lit pines, and lights round the igloo |
| Persimmon Canyon | A giant wreath fills the hole in the rock arch |
| Lychee Volcano | Stockings hang over the lava, as over a fireplace |
| Rambutan Reef | The lighthouse is a candy cane |
| Longan Woods | Wreaths on the round doors, and lights along the rope walk |
| Jackfruit Ruins | The stone Bruhs wear hats and scarves |
| Coconut Storm | The wreck was carrying presents. They lie among the crates, and its mast is lit like a tree |
| Starfruit Sky | A sleigh hangs in the air by the floating island with the hut, tied to it |
| Mangosteen Night | The mushrooms are red and white, and the last shore's tree has a star |

## Rules it must keep

- Decorations are only for looks. They change no questions, points or distances, and no screen mentions them.
- They never cover the words, the raft's letters or a stone Bruh's face.
- Everything that answers a finger still does: fruit drops, and a door with a wreath opens.
- With reduced motion the lights stay on and still.
- The date is the player's own. A past day opened at Christmas is decorated too, as with the hat today. A page left open changes over at midnight with the new day.
- Any other day looks exactly as it does now, and downloads nothing extra.

## Approaches

1. **Dress the shared things only.** A tree or a hut is dressed once, for every land that has one. Cheap, but lands without them get little, and they all look alike.
2. **Decorate each land by hand.** The best looking, but twelve sets of drawings for each holiday.
3. **Both (picked).** The shared things, and one touch of its own for each land. Later, smaller holidays can have the shared things and a touch in the bay alone.

The art is drawn in code like the rest of the scene, not generated. That keeps it on one pixel grid and in theme colors, and lets the lights shine on what's near them.

## How it's built

- Each holiday is a file of its own that loads with the scene on its days only. Trees, huts and masts ask it for their decorations as they draw themselves, the way they already say what can be touched.
- One list says which days are which holiday. The hat goes by it too.
- The sketch's art is the starting point. Its switch between days and its shared state are thrown away.

## Decided by the builder, for the owner to check

- **The shared picture is decorated, and has the hat.** Until now it never had one. The card beside a link stays plain, since it's one picture for the whole year.
- **The map and the sounds stay as they are** this time.

## New Year

Approved on 2026-12-24.

December 31 and January 1, the days the Bruh already wears its party hat.

- **Everywhere:** gold lights on trees and palms, strings of pennants, blue and gold masts, and paper boats among what drifts past.
- **In the sky:** fireworks in the colors of each land's own fruit. They go up behind the land and stay clear of the words where there's room. With reduced motion they hang still.
- **In Pandan Bay:** the year on gold balloons, and a mirror ball on top of the big tree. Dragonfruit Town spells the year in lanterns, the stone Bruhs wear party hats, and the pyramid has a ball of its own.
- **Questions:** the holidays list isn't asked on any decorated day. Day 3, December 24, does ask it, since it was out before the lands were decorated.

## Later, each with its own look to approve

Lunar New Year, Valentine's Day and Halloween, and small seasonal details in Pandan Bay.
