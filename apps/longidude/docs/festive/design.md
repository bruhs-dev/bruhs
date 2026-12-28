# Holidays and seasons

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
- Between holidays the game loads only the current season’s art.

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
- **Questions:** the holidays list isn't asked on a holiday. Day 3, December 24, does ask it, since it was out before the lands were decorated.

## Lunar New Year, Valentine's Day, Halloween and the bay's seasons

Drawn, approved and put live on 2026-12-24.

### Lunar New Year

From its eve to its third day. It goes by the moon, so each year's date is written out in `holidays.ts`, to 2100, from the [Hong Kong Observatory](https://www.hko.gov.hk/en/gts/time/conversion.htm). Every other day in the list is the same each year. In 2027 that's February 5 to 8.

- **Everywhere:** red lanterns and gold lights on trees, huts and houses, red envelopes on bare branches, red and gold masts, tangerines among what drifts past, and sky lanterns going up behind the lands. The Bruh balances a tangerine on its head.
- **In each land:** a lion dances on posts in Pandan Bay and a dragon winds round the pagoda in Dragonfruit Town. The pyramid has a red carpet down its steps, a lantern fills the hole in the rock arch, firecrackers go off at the volcano and its burnt trees are in blossom, candles burn in lanterns of ice, the stone Bruhs wear garlands and tangerines, and a goldfish kite flies from the floating island.
- **The sign on the doors** is 吉, for luck. It reads the same mirrored, and lands on the way west are drawn mirrored.

### Valentine's Day

February 14.

- **Everywhere:** strings of hearts, pink lights, pink and white masts, sealed letters among what drifts past, and heart balloons in the sky. The Bruh wears two hearts on springs.
- **In each land:** hearts are painted all the way up the lighthouse, the stone Bruhs blush, two snow Bruhs share a heart, a heart of roses hangs in the rock arch, the wreck's sail is mended with one, the volcano puffs them, and one is cut into the bark in Pandan Bay and Longan Woods.

### Halloween

October 29 to 31.

- **Everywhere:** jack-o'-lanterns with the Bruh's own face, orange, purple and green lights, orange and dark masts, and bats in the sky. The Bruh wears its witch hat, and so do the stone Bruhs, the cactus and the pagodas.
- **In each land:** ghosts with the Bruh's face float about, one of them the wreck's captain. A cauldron bubbles at the volcano, a web fills the rock arch, eyes look out of the pyramid, the igloo and the hollow log, the mushrooms turn green, and a broom with a cat on it waits by the hut in the sky.

### Pandan Bay's seasons

The bay follows Northern Hemisphere seasons on each player's local calendar. Only the bay changes. The Bruh wears no seasonal hat and the game can still ask about holidays.

- In **spring** (March through May), the sea almonds blossom. Butterflies circle the flowers on the hill and petals fall on the raft.
- In **summer** (June through August), the trees turn bright green. Fireflies drift over the grass and sunlight sparkles on the shallows.
- In **autumn** (September through November), the sea almonds turn red and gold. Their leaves fall and collect in heaps.
- In **winter** (December through February), light snow falls on the trees and shore. Frost rims the hut's roof and the water turns a cooler blue.

Holidays take priority. Halloween keeps the autumn leaves. Winter returns on December 27 after Christmas and again on January 2 after New Year.
