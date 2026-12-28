# Longidude: design

Status: approved, and rebuilt as a voyage in pixel art on 2026-12-22, in `apps/longidude`. Live at `bruhs.io/longidude`. The approved look and motion are in `sketches/7-voyage.html`. The first version, with bridges, metres and dither art, is `sketches/4-great-lengths.html`, and the sketches between show how one became the other.

## What it is

A daily browser game for phones. You are the Bruh on a raft, sailing round the world one word at a time. Going east the most letters win: "Name an animal that can fly". Every letter is a sail, and they fill one after another. Going west the fewest win: "Name a country in Africa". Every letter is weight, so a short word skips over the water like a stone and a long one plows.

The name is long, plus longitude, plus dude. It is the first of the bruhs games on `bruhs.io`, with "by bruhs" on its start screen.

## Why this one

The person wants a game in the genre of Krillion and Wonderhop that looks cool, is fun, and is a better experience than either. Along the way they ruled things out, and those rulings are the brief:

- Answers must be ranked, so that a better answer takes you farther.
- Questions must be general. Any everyday category should work, not only things that come with a number.
- The ranking must not depend on other players. A new game has none.
- The player is the Bruh, inside the world, not somebody watching it.
- The art is pixel art in the Bruhs theme's colors. The Bruh keeps the logo's face, and is small in a large world.
- The ranking has to be seen in the picture, and the letters have to do something in it.
- No target length, before or while answering. A number tells people what is good enough, so they stop trying.
- The scenery changes the farther you go.

## Rules it must keep

- Anyone can check a score by counting letters.
- A wrong guess costs nothing but a splash and the time it took.
- It plays fully with one player, no account and no backend. The one thing that needs a backend is telling us about a word we missed, and the game goes on without it.

Not in this version: payments, leaderboards, music, the hub. One paid pass for every bruhs.io game comes after launch, with the daily free forever and no ads.

## Approaches considered

| Approach | Trade-off |
|---|---|
| Name Three: three right answers to each question | Every answer is worth the same, so nothing can be ranked |
| Land on it: hit a target number, such as a population | Ranked by fact, but only works for things with numbers |
| Rarity: obscure answers go farther | Any category works, but it needs other players' answers or a stand-in that feels arbitrary |
| Longest words only, three answers to a question | Good, but one trick, and "hippopotamus" wins every animal question |
| Longest and shortest in one game, a metre a letter | The first version. Metres didn't show how good an answer was |
| **Two voyages, longest and shortest, scored by rank** | Chosen. Two ways to travel, and a fact or a letter keeps old answers from working twice |

## A day

Two voyages, the same for everyone: east is for the most letters and west for the fewest. Each has seven questions. Two are wide open, as in "Name an animal", and one of those comes first, so everyone starts with something. Four name a fact, as in "Name an animal that can fly". One names a first letter, as in "Name a fruit starting with P". The twist keeps "hippopotamus" from working every time. The order after the first varies.

A question never says longest or shortest, because a snake is a fair answer to "longest animal". The goal stands under it on its own, always in letters: "Most letters" or "Fewest letters". As a voyage is set out on, or gone on with, it is said once over the scene as a sentence: "The most letters win" or "The fewest letters win".

There are 30 seconds to a question. The clock waits while the page is hidden. When it runs out, an answer that is typed and not sent still counts. The first accepted answer is final. Skip ends the question and moves nothing.

A new day starts at the player's own midnight, and the jetty moves on to it by itself. A voyage still on the screen at midnight can be finished, and counts for the day it was started. After that the new day opens.

### Easier, everyday questions

Decided on 2026-12-24. The game went out two days before with six questions a voyage. Next to nobody was playing yet, so every day was made again from day 1, and voyages from before were left behind. Four questions in seven had a spelling twist, on top of a goal that is about letters already, and 40% had fewer than 20 well-known answers to find in 30 seconds. In a week of Krillion's questions, 8 of 49 were about spelling.

| Approach | Trade-off |
|---|---|
| Ask what Krillion asks, such as "something that has layers" | Broad and fun, but nobody can list every answer, so good ones would be refused and the ranking would be wrong |
| Keep the mix and add more lists | More of the same kind of hard |
| **More whole lists and facts, one first letter, and lists of everyday things** | Chosen. The feel is broad and every answer can still be checked. Questions come back sooner, after 21 days for a whole list and 48 for a fact |

- Every question needs 20 well-known answers besides the best.
- Twelve lists were added: things in a bathroom, a classroom, a suitcase and at the beach, school subjects, feelings, stores, ice cream, breakfast, candy, holidays and the weather. Lists of what you find somewhere are never quite complete, so "Did we miss one?" matters most for these.
- Cheeses, dinosaurs and elements have no question with that many well-known answers, so they aren't asked for now.
- Going east is harsher than going west: a typical well-known answer is worth about 45 points one way and 65 the other. That is left alone until people have played.

### Scoring

Points are the share of the list that the answer beats or matches, from 1 to 99. An answer that nothing on the list beats is worth 100. A voyage is out of 700.

| Points | Rating | Color |
|---|---|---|
| 100 | 🚀 Rocket | durian |
| 90 | 🚤 Speedboat | dragonfruit |
| 70 | ⛵ Sailboat | blueberry |
| 50 | 🛶 Canoe | pandan |
| Less | 🪵 Driftwood | rambutan |
| No answer | ⚓ Anchor | mangosteen |

Each rating is something that goes about as far as the word does. They replaced Perfect, Excellent, Great, OK and Weak, which are Wonderhop's names, and the cut-offs went up from 80, 60 and 40 because most fair answers going west were in the top two. The boats are drawn in `src/world/boats.ts`, and always stand beside the name.

- Letters and digits count. Spaces, hyphens, apostrophes and a leading "the" don't.
- The raft shows where words part, with one bare float that carries nothing and is worth nothing: `GREAT_WHITE_SHARK` is 15 letters. An apostrophe or a full stop closes up (`COOPERS_HAWK`, `WASHINGTON_DC`). A space or any other mark, or several in a row, is one bare float (`BAT_EARED_FOX`, `M_MS`), so "flip flops" and "flip-flops" are the same raft.
- You score the name you typed, spelled correctly. "USA" is 3 letters and "United States" is 12. A typo scores the name it was read as.
- Abbreviations don't count going west. The game says "Write it out."
- Names of several words count if the list has them. "Great white shark" is fine.
- A name people could argue about is accepted, and never counted against anyone else's.

## Reading an answer

The checker started as Name Three's (`match.ts`: spelling, accents, other names, names that fit two things, known wrong answers). Longidude adds:

- A plural is read as its singular when the plural isn't on the list.
- A real one that misses the twist is told so: "Crow doesn't start with B", "Cola has no J in it", or "A penguin can't fly."
- A name on the list is judged as typed. "Orkney Islands" isn't read as "Orkney" to make it fit "no A".
- An abbreviation going west gets "Write it out."
- The start of a longer name gets "Say the whole name.", so half a name never scores as all of it.
- After an answer that isn't on the list, "Did we miss one?" stands beside the refusal. One tap sends the word and it turns into "Noted, we'll check it." The clock keeps running, so nothing opens and the keyboard stays up.

### Misspellings

Decided on 2026-12-23. `src/game/slip.ts` prices each slip by how likely people are to make it, and `match.ts` decides what the total means.

- A wrong vowel, a doubled letter, two letters swapped and another spelling of the same sound ("ph" for "f") are cheap. A wrong consonant is dear, and a wrong first letter nearly twice as dear, unless it sounds the same.
- Longer words are forgiven more. Each word of a name has to be near on its own, so "red squirrel" isn't "grey squirrel".
- Between two answers as near, the well-known one is meant. If both are, the game says "So close. Check the spelling."
- A number is never a slip. A misspelled plural is read as its singular.

It replaced a flat count of wrong letters. The costs were fitted to half of a set of real misspellings, from Wikipedia's redirects and Birkbeck's and Norvig's collections, and measured on the other half:

| | Before | After |
|---|---|---|
| Misspellings read as the right answer, of 6,855 | 61.0% | 65.7% |
| Misspellings read as a wrong answer | 1.5% | 1.3% |
| Real things taken off a list and read as another, of 23,591 | 7.4% | 4.0% |

Many of the misspellings are by young or struggling spellers and are past reading, such as "sumerk" for "stomach". First names aren't in the last row. So many are one letter from another that 39% are still read as a neighbor when they're missing, so that list has to be complete.

### Words we missed

Decided on 2026-12-23. A missing word isn't a bug, and the bug form took the player out of the game to type it again. Wonderhop does this with one tap beside the refusal. Krillion has nothing there.

| Approach | Trade-off |
|---|---|
| Fill in the bug form for them | No new backend, but it still leaves the game and mixes words with bugs |
| Save every refused word | Catches more, but most are typos, and nobody chose to send them |
| **One tap, saved and counted** | Chosen. It needs a table and a route in `apps/api` |

- What is sent is the word, the question's id and the day. Nothing about the player goes with it.
- The same word for the same question raises a count, so the words most people miss come first.
- We don't promise points. Days that have been played can't change, so a good word counts from later days on.
- The bug form is still where the credits page sends other mistakes.

### How it's going

Decided on 2026-12-23, before showing the game to anyone, because the question rules and the rating cut-offs came from simulations.

- What is counted is voyages started, finished and shared, how each question is answered, and whether a day's player is new, played the day before or has been away. The browser works that last one out from its own save.
- Only totals are kept. There is no id, no account and no answer text, so nothing says which counts came from the same person. The credits page says what is counted.
- The game holds on to what happens and sends it when a voyage ends or the page is put away. It never waits for it, and plays the same without it.
- Visits are Vercel Web Analytics, added on 2026-12-24. The game's own counts start with a first answer, so they miss anyone who opens the page and leaves, and can't say where people come from. It counts each page load at `bruhs.io` with nothing after the path, because a player back from Google has their sign-in code there. It is sent no events, since the game's own counts have those already.
- Signing in is separate. An account's voyages are in another backend, so these totals can't be matched to anyone. [`apps/accounts/docs/design.md`](../../accounts/docs/design.md) has that design.

## The world

`sketches/7-voyage.html` is the reference. A perfect voyage is 180 degrees, half way round. Seven lands stand along the way, each with its own shore, sky, light and weather. The first comes to an end after a tenth of the points, so everyone sees a second one.

| Way | Lands in order |
|---|---|
| East | Pandan Bay, Durian Dunes, Dragonfruit Town, Blueberry Ice, Persimmon Canyon, Lychee Volcano, Mangosteen Night |
| West | Pandan Bay, Rambutan Reef, Longan Woods, Jackfruit Ruins, Coconut Storm, Starfruit Sky, Mangosteen Night |

The two ways share only the bay they start from and the far side, where they meet. The lands begin at 18, 45, 72, 99, 126 and 153 degrees. The scene's length is in degrees too, so it stays the same however many questions a day has.

- **Rambutan Reef**: coral, clear shallows and a striped lighthouse
- **Longan Woods**: a forest so old that people live in its trees, with leaves coming down
- **Jackfruit Ruins**: great stone Bruhs, overgrown, with the logo's own face
- **Coconut Storm**: rain, bent palms and a wreck. Lightning strikes at least five seconds apart, softly, and never with reduced motion
- **Starfruit Sky**: islands that came loose and float over the sea at dusk

- **Pixels.** Everything is drawn on one low grid, in theme colors, and shown at whole multiples of it. Light falls in dithered steps. Shade is in clean patches and never grain.
- **Water** is a simulated surface. Whatever touches it makes rings, and it mirrors the sky, the shore and the raft. Highlights are few.
- **Loose pixels** are things. Letters form from them and crumble into them, and snow, petals and sand land and pile up.
- **East.** Each letter is a sail on its own float. The wind fills them in turn, each giving a shove, and they take the rating's color.
- **West.** Letters drop on as weight behind one big sail. A good short word skips. A long one throws spray.
- **How far** the raft goes is the answer's points, counted up on a sign over the Bruh. Buoys stand every 30 degrees.
- **A great answer** stops time for a moment, then sets off sparks. A perfect one rains gold.

The Bruh is always drawn from `bruhGeometry` in the theme, not from a copy of it.

The game's own lettering is Pixelify Sans Bold with B, C, G and e redrawn, because those closed up under an outline. `scripts/font.py` makes it. Names, numbers and buttons are in it, down to the ratings and points in a card's rows. Anything to be read at length is in Neon, and so are the answers, since the game's lettering has no accents.

Each land grows the fruit it's named after, on the plant that really bears it: pandan on stilt-rooted screw pines, dragonfruit on a trailing cactus, persimmons on bare branches, blueberries on low bushes under snow. The same fruit lies on the ground, some of it cut open, and drifts past in the water. The last shore has one of each. The fruit is drawn in `src/world/fruit.ts`, and a new land needs its fruit there first.

Each land also has its own shape of tree, its own shoreline and its own clouds, so none of them is another land in new colors. The sky changes over in under a second once the raft crosses a border, and never rests half way between two lands.

### Things nobody is told about

They are there to be found, so no screen mentions them. None says anything about whether an answer is right.

- **Something jumps** in every land every 5 to 11 seconds, and each land has its own: a clownfish in Pandan Bay, a penguin at Blueberry Ice, a fish on fire at the volcano. It keeps clear of the raft. Touched in the air, it goes up again, higher each time.
- **The scenery answers a finger.** Fruit drops, bounces and floats off until the next voyage. Doors open and a Bruh in another color looks out. Stone heads open their eyes, the volcano erupts, the lighthouse turns its beam, mushrooms glow and let go of spores, crystals and buoys ring, birds scatter and clouds rain.
- **Animals come when they're typed.** "Turtle", "whale", "seagull" and others show up a moment after the typing stops, once each a question, whatever the question is.
- **A whale** comes up on about one voyage in 50.
- **The Bruh wears a hat** at Christmas, New Year, Lunar New Year, Valentine's Day and Halloween. The shared picture has it on those days too. The link card never does, since it's one picture for the whole year.
- **The lands are decorated for the holidays**: Christmas, New Year, Lunar New Year, Valentine's Day and Halloween, on the same days as the hat. Every land has some of each, and one thing that only it has. Pandan Bay follows the four seasons between holidays. The other lands keep their own skies and weather. [`festive/design.md`](festive/design.md) has what each one looks like, and `src/game/holidays.ts` the days.

## Sound

Everything is made in code, so there are no files to load or license. `src/world/notes.ts` has the sounds and `ambience.ts` the lands.

- **Letters** knock, each one note higher than the last.
- **Landing** says how good the answer was: a thud for a weak one, then one more note for each rating. A perfect one ends with gold ringing as it comes down.
- **The clock** ticks for the last 5 seconds, and a low note says time ran out.
- **Each land** has its own water, air and creatures, well under everything else. They fade into each other as the raft sails. Thunder follows its lightning.
- **The water** drips when it's touched: a slap, a bubble that shoots up in pitch, and a drop or two falling back in. Near water is deeper, and no two drops are the same size.
- **The scenery** has a sound for each thing that answers a finger. What jumps by itself is silent.
- **The end** is a tune that is longer the farther the voyage got.

There is no music, which would fight the letters, and buttons make no sound. A hidden page is silent.

Sound is on until the player turns it off, and the choice is remembered. Browsers keep a page quiet until it's pressed, so the first press starts it. Nothing in the game depends on hearing it.

## Icons and the card

The shared bruhs card and face say nothing about a game, so Longidude draws its own from its own art.

- **The tab** has the Bruh on its raft at 16 pixels, with nothing behind it.
- **The home screen** has the same with sea and sky.
- **The card** beside a shared link is the raft in Pandan Bay with the game's name on its sails. It has no other words, since the title and description are shown with it.

## Progress

**The map** is a planet, with every land standing on its rim where it really is: Pandan Bay at 0 degrees and Mangosteen Night at 180. A land the player has reached is in full color under its own sky, and any other is a dark shape. The far side counts as reached from either way. A dotted line shows the farthest voyage each way, with the raft at the farther of the two, and the middle says how many degrees have been sailed in all. Dragging, tapping a land, the West and East buttons and the arrow keys all turn it. The land at the top is named under it, or how far to go for one that hasn't been found.

**The streak** counts days in a row with at least one voyage finished. Missing a day resets it. The best streak and the map stay.

**Past days** are crates on shelves, newest first and a shelf or more to a month, back to day 1. Any of them can be sailed, once each way like any other day. A crate has two boxes, pink for west and orange for east like the rafts. A finished voyage leaves its land's fruit in its box and how far it got on the front, one under way has the questions done, and one not sailed is darker wood with its way's name. The date is on the edge of the shelf. It was a calendar until 2026-12-23, which was mostly days that couldn't be played, and its two bars were never explained. A voyage sailed as a past day counts on the map. It doesn't count for the streak, or missing a day would cost nothing. A voyage that was begun on its day and is finished from the past days is a past day too. The button appears on day 2.

## Screens

1. **Start.** The Bruh waits on a jetty in Pandan Bay with a raft moored either side, and there's a line on each of the two ways. WEST is four weights under one sail and EAST is a sail for each letter, drawn in the scene from what the game itself uses, with see-through buttons over them. A voyage under way has the question it has got to under it, and one that hasn't left has nothing. A finished voyage furls its sails, shows how far it got and opens its result again. The map is a small planet with the player's own progress, and the past days are a crate of fruit, from day 2. Between them a lantern stands beside the number of days in the streak, dark until a voyage is finished today. The day's number isn't shown, since next to the streak it read as a second score. [`dock/design.md`](dock/design.md) has the reasons.
2. **Question.** The question, the goal, the points, a pip for each question, the clock, the scene, the answer box and Skip.
3. **Under way.** The scene, and where the raft is. Enter or a tap gets there sooner.
4. **Result.** The rating, the points, how many on the list beat it, and one answer people know for each rating.
5. **End.** The points, how far it got, the player's answers, the streak, Share, Map, and the other voyage.
6. **Past days.** The crates. Picking a day opens its own start screen, with a button back to today.

**Setting out** takes 1.2 seconds. The Bruh jumps onto the raft that was pressed, which takes half a second, while the rest of the start screen slips away. It's the raft that's played on: it stays where it is on the screen, its name goes to pieces to clear the deck, and the old picture comes apart in pixels the way it's heading, with the new one behind it. The question and the answer box come in as the Bruh lands. From one voyage's result to the other there's no jump. Anything sent while the Bruh is in the air puts it down at once. The answer box has the focus from the press on, so a phone's keyboard comes up and typing works at once, and the clock waits until everything is in its place. Which way wins stands over the scene for 2.2 seconds, where a land's name goes later, and the goal under the question comes in as it leaves. Wonderhop says its rule this way on entry. A phone on its side has no room for it, so the goal is there from the start.

**The raft sits just above the controls**, with a strip of water between that's wide enough for a reflection. When a taller card opens, the picture slides up so the raft stays in view.

**On a phone** the keyboard takes about half the screen, so the game fits what is left above it, and the raft moves up with the controls. It must work in 320 by 300 pixels. The question and everything typed stay in view: the answer box grows by a line or two for a long answer, and a phone on its side, with about 130 pixels left, gets the question on top and one row of controls.

**On a desktop** the game fills the window, with the box centered at the bottom. A bigger window gets bigger pixels, not a bigger view, and the words and buttons grow with them, so the raft is never lost in it.

## Sharing

Share on the end screen opens a panel with a picture, the text, and the ways to send them. On a phone, Share sends both together. On a computer the picture can be copied or saved. The text can be copied anywhere, and is enough by itself where there's no WebGL to draw the picture with.

The text gives ratings and never words, with two lines for each voyage finished:

```
Longidude 12
102° east, Persimmon Canyon
🚤🚀⚓⛵🛶🪵⛵
bruhs.io/longidude
```

The picture is the scene where the voyage ended, tall enough to fill a phone's chat, under the land's name. The raft has a blank sail or block for each question in its rating's color, and the boats stand in a strip below. The design and what was left for later are in [`share/design.md`](share/design.md).

## Questions and lists

**A list, not a question, is the unit of work.** One checked list of animals gives "longest animal", "shortest animal", and both again for every fact and every spelling twist with enough answers. Facts are marks on the names: can fly, lives in the sea, has horns.

Each list is one file with: the word for one of its things, the names, other names for each, which of those are abbreviations, a link to the source, the date it was checked, common wrong answers and why, the facts that hold for each name, and which names most people would know. The well-known names choose the better answer shown after a question.

- Lists start from a public source such as Wikipedia or Wikidata. The builder reads each one against its source, adds what is missing, removes junk and marks the well-known names. The owner looks over the lists before launch, not before the first version is done.
- Only names people would say. "Johnstone River satinash fruit" goes.
- Choose categories people know by heart and whose lists can be close to complete: animals, fruits, vegetables, countries, capital cities, dog breeds, birds, sports, instruments, flowers, feelings, ice cream, school subjects, what's in a bathroom. Everyday things come before anything you'd have to study.
- Facts must be clear-cut, with a source, and marked for every name on the list. If people could argue about it, as with whether a chicken can fly, that fact isn't used, or both answers are accepted. Each fact has its own short line for a name that misses it.
- A question needs 20 answers that people know besides the best, four different lengths, and a known answer worth at least 75 points. It was eight at first, then 12. It's also 56 characters or fewer, so it fits a phone.
- Cars, cheeses, dances, dinosaurs, elements, gods, languages, pasta and spices are harder. A voyage has at most one of them, and never opens on one.
- Lists that share answers, such as birds and animals, are never in one voyage. No list is asked two days running.
- **Questions come back.** A year without repeats would take about 215 lists. A whole list rests 21 days, a fact 48 and a first letter 90, and what has waited longest goes first. Worldle does the same, with 100 days between repeats of a country. A twist asked one way isn't asked the other way for ten days.
- A fact and a spelling go together only for first letters, last letters and a letter in the name. An answer that misses is told which of the two it missed.
- Spelling twists other than a first letter aren't asked for now, and still work. They need no marks on a list: ending in a letter, having one, having none of a vowel, a double letter, or the same first and last letter. One is left out when a third of the list or more fits it, or when it hangs on counting "the" or reading "&" as "and". Harder lists don't get one.
- A fact about the name, such as having "fish" in it, holds only for the name that's typed. Names of people's own faiths, such as Jesus and Allah, are neither answers nor read as a slip for one.
- There are 62 lists and a year of days, picked by chance within these rules and the same for everyone. They are made ahead so they can be read over. When lists are added, only days that aren't out yet are made again.
- **After the last day, they go round again from the first**, so there's a game every day with nobody adding any. At the turn a question may come back after a third of its usual rest, since there aren't enough for all of it. A day that asks the holidays list and comes round on a holiday has another day's questions instead.

A script prints each list's size, its longest and shortest names and any odd lengths, so mistakes stand out. Days are written out in a file, so a person can read and change them.

## Build

- One static Astro site with one React island. It needs no backend to play. Two routes in `apps/api` take words we missed and count how voyages go, and `apps/accounts` keeps the voyages of players who sign in. The address is `bruhs.io/longidude`, and `longidude-bruhs.localhost` in development. It must not move after launch, or streaks are lost.
- One file per day, so tomorrow isn't in the page.
- A save keeps the rounds of every voyage, finished or not, under `bruhs:longidude`. The map, the streak and the farthest are all worked out from those. An answer is saved before the raft moves.
- The game is dark only.

**The scene and the theme's rules.** The theme says nothing loops but progress. The scene is the game itself, so it is a deliberate exception. Everything around it follows the theme. The scene slows down when nothing is going on, and stops when the tab is hidden.

**Reduced motion.** The water holds still, letters are there at once, and the raft slides without skips, sparks or shakes. Setting out goes straight to the question. Nothing jumps, flies or falls. Doors, stone heads, mushrooms and crystals still answer a finger, because they stay where they are.

**Speed.** 60 frames a second on a mid-range phone. Nothing is read back from the graphics chip while the raft is moving.

**Without WebGL** the questions, points and results all still work, with a line saying why there is no sea.

**Without seeing the scene.** The canvas is hidden from screen readers. The question, points and results are text and are announced. The whole game works from a keyboard.

**Credits.** Every source is on a page of its own, linked from the start screen, with its licence and what was taken. Nothing in the lists comes from a source that bars commercial use or that would have the lists given away.

## Before launch

- A trial with a few real people, and a real phone.
- The launch date, serving under `bruhs.io/longidude`, and the person's OK to deploy.
