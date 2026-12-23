# Build the lists on open data

2026-12-22. The detailed notes behind this are in `notes/`.

Done since, the same day: the three sources with unsuitable terms are replaced and their facts checked again, there is a credits page, underwater rugby is fixed, both star queues are reviewed, and a list can open a voyage again after 30 days. Later that day 16 lists were added, the first six in the order below among them, and questions were allowed to come back. The text below and `familiarity.csv` are as they were before that.

**Use Wikidata to identify every entry, Wikipedia list pages to find missing names, and one specialist dataset per category to check facts.** Use a GPT-4 familiarity list and Wikimedia page views to judge how well known a name is. Nothing in that stack bars a paid pass. No question bank is worth importing: none has "Name an X" prompts with complete answers under a licence a paid game can use. The lists themselves are in good shape. The first jobs are to replace three sources with unsuitable terms, add a credits page, and review a short queue of doubtful marks before launch, while edits are still free. The tightest limit is not data: all 68 opening questions are already used, so under today's rules day 35 needs a new list.

*How to read this.* **Measured** means counted on 22 or 23 December 2026 from a file or live service. **Read** means taken from a source's own page. **Checked here** means I ran it against the current files in `apps/longidude` while writing. Licence remarks are a reading of the terms, not legal advice.

## The stack: six jobs, few sources

| Job | Use | Licence | Why this one |
|---|---|---|---|
| Identity, aliases, some facts | [Wikidata](https://www.wikidata.org/wiki/Wikidata:Licensing) | CC0 | Gives every entry a fixed ID, so later checks don't rely on matching text |
| Finding missing names | Wikipedia "List of" pages | [CC BY-SA text](https://en.wikipedia.org/wiki/Wikipedia:Reusing_Wikipedia_content) | Beat Wikidata on pasta (84% against 55%) and sports (89% against 73%). Measured, but partly circular |
| Checking names and facts | One specialist set per category (next table) | Mostly CC0 or CC BY | Cleaner than Wikidata's classes |
| "Is it a kind of X?" | [Open English WordNet 2026](https://github.com/globalwordnet/english-wordnet) | CC BY 4.0 | Matched 99% of well-known animals and 92% of well-known trees. Poor for games, pasta and desserts |
| How well known | [GPT-4 familiarity](https://osf.io/c2yef/) and [QRank page views](https://qrank.toolforge.org/) | CC BY 4.0, CC0 | They fail in opposite places, so use both |
| Question ideas | [ProtoQA](https://github.com/iesl/protoqa-data), [QAMPARI](https://github.com/samsam3232/qampari), [QUEST](https://github.com/google-research/language/tree/master/language/quest) | CC BY 4.0, CC0, data licence unstated | Patterns only. Write every prompt yourself |

**Familiarity.** Averaging a name's rank on both signals within its list worked best of the simple methods. The top ten by that average were starred 82% of the time (measured). GPT is better for everyday things such as furniture and body parts. QRank is better for named things such as films, islands and gods. GPT has no score for 42% of primary names, mostly phrases and proper names, so rate those with a model that is told the category. That fixes wrong-sense errors too: "Settle", the bench, scores 6.9 out of 7 because of the verb.

**What people actually type.** The best public set is [Banks and Connell](https://osf.io/jgcu6/) (CC BY 4.0), which covers 20 of the 34 lists with about 20 UK people per category. Of the entries named by a quarter of them or more, 97% are already starred (measured). Your own players' answers will soon be better evidence.

**Models.** Don't ask one to recall a list. In an [October 2026 test](https://arxiv.org/html/2610.19165), Claude Opus 4.6 scored 34.6 out of 100 from memory and 84.7 when handed the source page. Two models agreeing is weak proof, because [they agree 60% of the time when both are wrong](https://arxiv.org/abs/2506.07962).

## Best source for each of the 34 lists

Coverage is the share of all entries, then of starred entries, whose name was found (measured). It tests names, not facts.

| Lists | Best source and licence | Coverage | What it verifies | Catch |
|---|---|---|---|---|
| Animals | [ITIS](https://www.itis.gov/citation.html), CC0 | 77 / 80% | Bird, insect, marsupial | Not "can fly" or "has horns" |
| Fish | ITIS, CC0 | 81 / 92% | Shark, ray, flatfish | Fresh water needs a hand check |
| Dinosaurs | [Paleobiology Database](https://paleobiodb.org/), [CC BY 4.0](https://creativecommons.org/2013/12/19/paleobiology-database-now-cc-by/) | 97 / 100% | Diet, region, rough age | Doubtful finds stretch the ages: Stegosaurus runs into the Cretaceous |
| Dogs | [Vertebrate Breed Ontology](https://github.com/monarch-initiative/vertebrate-breed-ontology), CC BY 4.0 | 98 / 100% | Names, other names | No terrier, toy or herding groups. Use Wikidata for country |
| Trees | ITIS for names, Wikidata for conifers, both CC0 | 77 / 90% | Conifer: 126 of 127 agreed | "Native to Britain" and state trees by hand |
| Flowers | [USDA PLANTS](https://api.gbif.org/v1/dataset/705922f7-5ba5-49ab-a75d-722e3090e690), CC0 | 67 / 82% | Daisy family | Garden names missing, some families out of date |
| Fruits, vegetables | USDA PLANTS or ITIS, CC0 | Not measured | Plant family: citrus, cabbage, bean | "Grows underground" by hand |
| Herbs and spices | Wikidata and USDA PLANTS, CC0 | 27 / 47% | Mint family | No clean list of spice mixes |
| Cheeses | Wikidata, CC0, with the [EU register](https://webgate.ec.europa.eu/eambrosia-api/api/v1/geographical-indications), [CC BY 4.0](https://commission.europa.eu/legal-notice_en) | 58 / 75% | Country | Milk type is patchy |
| Pasta | Wikipedia list; names and facts only | 84 / 91% | Names | No authoritative open source found. Shape by hand |
| Desserts | [USDA food survey recipes](https://fdc.nal.usda.gov/download-datasets), CC0 | 12 / 30% | Contains chocolate | Weakest list. Wikidata found chocolate in 14 of 114 |
| Drinks | Same USDA data for caffeine and alcohol; Wikidata for names (79 / 91%) | See left | Caffeine, alcohol | Decaf shows 1 mg per 100 g, so set a cut-off |
| Countries, capitals | [GeoNames](https://download.geonames.org/export/dump/readme.txt), CC BY 4.0, and [CLDR](https://www.unicode.org/license.txt), Unicode License | Capitals 99 / 100% | Continent, capital, neighbours | Continents are GeoNames' own choice |
| Islands | [GeoNames](https://www.geonames.org/export/), CC BY 4.0 | Not measured | Which country owns it | Greece alone has 1,035. No Caribbean flag |
| US states | Wikidata or US government pages | Not tested | Coast, borders | Small enough to check by hand |
| Languages | [Glottolog](https://glottolog.org/meta/downloads), CC BY 4.0 | Not measured | Family, countries, area | "Official" and script are not in it |
| Elements | [PubChem](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV), US public domain | 100 / 100% | Gas, symbol | Not "named after" |
| Body parts | [UBERON](https://obofoundry.org/ontology/uberon.html), CC BY 3.0 | 94 / 100% | Bone, part of arm or leg | Covers all animals, so filter to human |
| Instruments | [MusicBrainz](https://musicbrainz.org/doc/About/Data_License) core data, CC0 | 84 / 100% | Strings, wind, percussion, aliases | Brass and keyboard need its subtype links |
| Furniture, clothes, buildings, vehicles, tools | [Getty AAT](https://www.getty.edu/research-conservation/tools-databases/vocabularies/faqs/), CC0 | Starred: 88, 84, 93, 70, 88% | Seating, headgear, footwear, rail, farm | Modern words missing (hoodie), museum words to filter |
| Sports | Wikipedia list; Wikidata as second check | 89 / 97% | Names | Olympic status by hand |
| Games, dances, gods | Wikidata, CC0 | Starred: 68, 83, 97% | Type of game, some pantheons | Dance origins nearly useless: 6 of 177 US dances |
| Films, car makes | Wikidata, CC0 | Starred: 98, 98% | Year, studio, country | Include the older Disney company items |
| Colors | [xkcd survey](https://xkcd.com/color/rgb.txt), CC0 | 42 / 92% | Shade, from the hex value | Rude names to filter |
| Shapes | Open English WordNet, CC BY 4.0 | 39 / 91% | Little | Check the geometry by hand |

No dataset found covers behaviour or use, such as "can fly", "tool that cuts" or "usually served hot". Those marks stay handmade.

### Where the research disagreed

- **Getty AAT works.** The old query address returns 404. The [new endpoint](https://data.getty.edu/vocab/sparql) answered, and counted 1,305 concepts under furniture (checked here). Getty's FAQ says CC0 now [supersedes the 2014 licence](https://www.getty.edu/research-conservation/tools-databases/vocabularies/faqs/). Bulk files are [promised but not out](https://data.getty.edu/vocabularies/docs/), so query it for now.
- **Wikidata finds more names; specialist sets are cleaner.** Wikidata matched 97% of instruments against 84% for MusicBrainz, and 86% of tools against 68% for Getty. But its tool query returned 96,405 names, and in the wider version the most-linked "tools" are tea, coffee and bread. Look names up in Wikidata, and use the specialist set to decide what belongs.
- **A missing Wikidata fact is not a "no".** Taxonomy, brass and wind instruments, and French cheeses agreed with the game 92% of the time or more. Ingredients, equipment and dance origins mostly weren't recorded.
- **Don't rebuild the lists to escape Wikipedia.** Wikimedia's terms say contributed facts "[may be reused freely without attribution](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use)". Take names and facts, never prose or a ranked selection, and credit the pages anyway.

## Sources to avoid

| Source | Why |
|---|---|
| [mledoze/countries](https://github.com/mledoze/countries), [Open Food Facts](https://world.openfoodfacts.org/data), OpenStreetMap | [ODbL](https://opendatacommons.org/licenses/odbl/1-0/) can oblige you to give away the list you build from them |
| [AKC](https://www.akc.org/terms-of-use/), [UN website](https://www.un.org/en/about-us/terms-of-use), [FishBase](https://www.fishbase.se/search.php) | Non-commercial terms |
| [IMDb](https://developer.imdb.com/non-commercial-datasets/), [TMDB](https://www.themoviedb.org/api-terms-of-use), [BoardGameGeek](https://web.archive.org/web/2026/https://boardgamegeek.com/wiki/page/XML_API_Terms_of_Use) | No commercial use without a deal |
| [Sporcle](https://www.sporcle.com/terms/), [J! Archive](https://j-archive.com/help.php), [NYT Connections](https://help.nytimes.com/hc/en-us/articles/115014893428-Terms-of-Service) | Look for ideas; never copy or scrape |
| [Word prevalence](https://osf.io/g4xrt/) | The best human measure of who knows a word, but [non-commercial](https://osf.io/download/z7fgj/). Don't set stars from it |
| [BabelNet](https://babelnet.org/full-license) | Research institutions only |
| ConceptNet, YAGO, DBpedia | Allowed, but they add almost nothing here. ConceptNet's API was down |
| [CIA World Factbook](https://www.cia.gov/stories/story/spotlighting-the-world-factbook-as-we-bid-a-fond-farewell/) | Closed in February 2026 |

Also skip lists of invented facts, such as Pokémon or Hogwarts teachers. A US court held that a Seinfeld quiz book [infringed](https://law.resource.org/pub/us/case/reporter/F3/150/150.F3d.132.97-7992.html) because its "facts" were the show's own fiction. Film titles and brand names as plain-text answers are low risk; logos and branded packs are not.

## Problems in the current lists

1. **Three sources have the wrong terms** (checked here). `countries.ts` cites mledoze, `dogs.ts` cites the AKC, and `countries.ts` and `capitals.ts` cite the UN. For countries, re-check the facts against the Wikipedia pages already cited, plus GeoNames and CLDR. For dogs, "in the hound group", "herding group" and "toy group" lean on kennel club groupings. Reword them, or source them from Wikipedia or Wikidata.
2. **There is no credits page or licence field** (checked here). About 170 of 180 source links are Wikipedia.
3. **Some starred names are obscure.** Of the starred names, 38 score under 2.5 for GPT familiarity and sit in the lower half of their list on QRank. They include Killifish, Dragonet, Toadflax, Hackberry and Kapok (checked here). Fish and flowers are the most generous. This matters because stars choose the example answers and decide which questions qualify.
4. **Some familiar names aren't starred.** 449 score 5 or more and are in the top quarter on QRank, such as Hornet, Snow leopard and Wolverine (checked here). Many others look deliberate, such as private body parts, so review the queue and don't bulk-apply it.
5. **At least one fact is wrong.** Underwater rugby lacks the ball mark, and it is [played with a ball](https://en.wikipedia.org/wiki/Underwater_rugby) (checked here). Comparing marks with Wikidata surfaced it. Most other disagreements I looked at favour the game.
6. **Some entries have no backing.** Four general sources (Wikidata, Wikipedia lists, Wiktionary, WordNet) held no match for 183 dances, 102 furniture entries, 56 tools, 30 pastas, 29 sports and 9 instruments (measured). They may be right, but review them first.
7. **Instruments may be short.** 320 names appear in three or more sources but not in the list. Add only names people would say. A long obscure entry lowers everyone's points, so completeness is not free.

The apparent gaps from the UK survey, such as spaniel, rug, television, nails and caravan, are already handled as explained wrong answers (checked here).

## New categories, in order

This order weighs open data, spread of letter counts and evidence that people enjoy the topic. "Can ordinary people name many?" is a judgement, not a measurement.

| # | List | Source and licence | Twists | Letters |
|---|---|---|---|---|
| 1 | Jobs | [O*NET](https://www.onetcenter.org/license_db.html), CC BY 4.0 | Healthcare, outdoors, needs a degree | 2 to 22 |
| 2 | World cities | GeoNames, CC BY 4.0 | Continent, capital, over a million people | 2 to 23 |
| 3 | First names | [US Social Security](https://catalog.data.gov/dataset/baby-names-from-social-security-card-applications-national-data), CC0 | Top 10 in a decade, given to boys and girls | 2 to 11 |
| 4 | Birds | Split from animals; check with ITIS or the [IOC list](https://www.worldbirdnames.org/new/), CC BY 3.0 | Can't fly, by family | Not measured |
| 5 | Restaurant and shop chains | [name-suggestion-index](https://github.com/osmlab/name-suggestion-index), BSD-3 | Burgers, pizza, US or UK | 2 to 31 |
| 6 | US cities | GeoNames, CC BY 4.0 | State, state capital | 4 to 16 |
| 7 | US national parks | [National Park Service](https://www.nps.gov/aboutus/national-park-system.htm), public domain | State, on an island | 4 to 24 |
| 8 | US presidents | [congress-legislators](https://github.com/unitedstates/congress-legislators), CC0 | Party, century, two terms | 4 to 10 |
| 9 | Gemstones | By hand, about 60, checked in Wikidata | Color | Not measured |
| 10 | Currencies, moons, constellations | CLDR; [USGS](https://planetarynames.wr.usgs.gov/Page/Planets); [d3-celestial](https://github.com/ofrohn/d3-celestial), BSD | In Europe; orbits Saturn; zodiac | 2 to 18 |

Presidents are far more popular than their place suggests, with [16.3 million Sporcle plays](https://www.sporcle.com/popular/alltime), but 40 surnames give only seven lengths. Treat row 10 as hard lists. NFL and NBA teams also draw millions of plays, but no source was tested. Leave out volcanoes (non-commercial data), UNESCO sites (share-alike, very long names) and airports.

**New lists alone won't fill a year.** Each day uses two openers, eight fact questions and two letter questions. Counting what passes the game's own test (checked here):

| Question type | Available | Used in 34 days | Left |
|---|---|---|---|
| Opener | 68 | 68 | 0 |
| Fact | 342 | 272 | 70, under nine days |
| First letter | 362 | 68 | 294 |

Each new list buys about one day. Two rule changes would do more: let an opener return after a set gap, and add twists about spelling, such as "ends in N" or "has a Q", which need no outside data. They also have proven appeal: "3 Letter Body Parts" has [5.7 million plays](https://www.sporcle.com/popular/alltime/science/1).

## What to do first

**Before launch, while no one has a score to protect**

1. Use [familiarity.csv](familiarity.csv) for the reviews below. It holds Wikidata IDs for 16,929 of 18,003 primary names, matched by title and not yet by meaning, and marks both star queues in its `review` column.
2. Replace the three sources. Add a licence to each list's sources, and publish a credits page naming each source, its licence and that you changed the data.
3. Fix underwater rugby. Then work the queues: 38 doubtful stars, 449 possible stars, the unbacked entries, and the fact disagreements.
4. Check by hand the longest and shortest few answers to every scheduled question. Those entries decide the scores.
5. Check 300 random marks. Finding [no errors in 300](https://en.wikipedia.org/wiki/Rule_of_three_(statistics)) supports a claim of under 1% wrong.
6. Decide the repeat rule for openers, since it sets how many lists the paid pass needs.

**Then, to grow**

7. Store a Wikidata ID on every entry. Write queries for [the new service](https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service/WDQS_backend_update), because the old one ends on 30 June 2027.
8. Run the specialist checks where names already match best: dinosaurs, dogs, body parts, elements, instruments, then fish and animals. Do Getty's five lists once its bulk files appear.
9. Add lists in the order above. For each: gather names from two sources, match IDs, let a model mark facts only with the page in front of it, then review disagreements yourself.

**From launch day**

10. Freeze the live day, and tie each day to the version of the list it was played with. The Times [left a wrong puzzle alone](https://www.yahoo.com/entertainment/articles/nyt-messes-beloved-game-players-170120941.html) to protect progress.
11. Count refused words by day, with no personal data, and review any typed by three or more people. Refused right answers are the main complaint about [Wonderhop](https://news.ycombinator.com/item?id=50080246). The game's "Did we miss one?" link is a start, but counting needs a small endpoint, which bends the no-backend rule.
12. Don't add a live AI judge or looser autocorrect. Krillion's autocorrect [turned "James" into valid answers](https://www.dexerto.com/twitch/krillion-creator-considers-scrapping-autocorrect-as-ludwig-gets-best-score-blindfolded-3431914/) more than a million times.

## Limits

- **The game was its own yardstick.** Coverage shows how well a source matches today's lists, not how complete they are. Matching was by text, so some hits are the wrong sense and some real matches were missed.
- **Stars are one person's judgement.** A signal that agrees with them 82% of the time may not be 18% wrong. I found no study tying page views to what people recognise.
- **Facts were only partly tested.** Wikidata was compared on trees, dogs, cheeses, instruments, furniture, sports, desserts, dances, birds and insects. No specialist set has been run against the game's marks.
- **The supply count is a ceiling.** It ignores spacing rules between days.
- **Some terms were read second-hand or from archive copies**, including BoardGameGeek's. Re-read the live page before relying on one.
- **Your country matters.** The EU and UK protect some factual databases that the US doesn't. See a lawyer before shipping an ODbL list, a list built mainly from one EU or UK database, or a branded pack.
