# Question banks, answer banks and comparable games (December 2026)

Conventions. **Measured** = I downloaded the file or page on 2026-12-22 and counted. **Read** = stated by the source. **Second-hand** = seen only through a search summary, not opened. Licence remarks are readings of licence text, not legal advice.

## 1. Which banks of category prompts and answers are usable, and under what licence?

### Takeaway
No public bank gives ready-made "Name an X with fact Y" prompts with complete answer sets under a commercial licence. The useful split is: ProtoQA (CC BY) for how to phrase prompts and which kinds people find natural; QUEST and QAMPARI for "X with fact Y" structures built from Wikipedia and Wikidata; `dariusk/corpora` (CC0) for starter lists; and Wikidata or Wikipedia themselves for the real answer sets. The archives with the best prompts (Sporcle, JetPunk, NYT Connections, J! Archive, Pointless, Krillion) are not licensed for reuse: use them to see what is popular, never as data.

### Ranking

| Rank | Bank | Size | Fit to closed "Name an X" lists | Licence | Paid game? |
|---|---|---|---|---|---|
| 1 | QUEST (Google) | 17,261 Wikipedia categories with members (measured); 8,357 set queries (read) | High for structure ("X and Y", "X not Y"). Only films, books, animals, plants, and mostly obscure | Repo states Apache 2.0 for "All code and models"; the data licence is not stated. Contents come from Wikipedia (CC BY-SA) | Use as an idea generator; rebuild answers from source |
| 2 | QAMPARI | 61,911 train, 1,000 dev, 1,000 test | High structure, many-answer questions; entity trivia, too obscure to use raw | CC0 1.0 | Yes |
| 3 | ProtoQA | 8,782 train rows (measured) | High for prompt wording, low for answers: opinion surveys, top 3 to 8 answers only | CC BY 4.0, but the prompts were scraped from Family Feud fan sites | Patterns only |
| 4 | dariusk/corpora | 350 JSON lists (measured) | Medium: many exact topics (fruits, dinosaurs, gems, knots, gods, cocktails) but not complete | CC0 | Yes, as a cross-check |
| 5 | WikiTableQuestions | size not confirmed | Low to medium: answers sit in single tables | CC BY-SA 4.0 | Yes, with share-alike |
| 6 | LC-QuAD 2.0 | 24,180 train questions (measured), ~30,000 total (read) | Low: Wikidata query templates, unnatural English | CC BY 3.0 per its dataset card | Query templates only |
| 7 | Open Trivia DB | 5,299 verified questions (measured) | Low: multiple choice and true or false | CC BY-SA 4.0 | Yes, with share-alike |
| 8 | The Trivia API | not measured | Low: multiple choice | CC BY-NC 4.0; paid plan for commercial use | Only with a subscription |
| 9 | ListQA (Amazon, Oct 2026) | 9,045 list questions, 3 to 10 answers | Medium: true closed lists, verified, but sports, politics, films | CC BY-NC 4.0 | No |
| 10 | RoMQA | not measured | Medium structure | "majority ... CC-BY-NC" | No |
| 11 | TriviaQA, QANTA | 95K; not measured | Low: single answer | Unknown; the university disclaims copyright ownership | No |
| 12 | TREC list questions | small | Low: 1999 to 2007 newswire facts | None stated on the page | No |
| n/a | J! Archive, jService, NYT Connections, Sporcle, JetPunk, Pointless, Scattergories, Krillion | large | High as evidence of taste | Proprietary or prohibited | No |

### Cited Findings

**ProtoQA (Family Feud style)**
- Read: 8,781 training instances "scraped from Family Feud fan sites", 979 scraped dev, 51 crowdsourced dev, 102 test questions (no answers). Scraped rows have cluster sizes but one string per cluster; crowdsourced rows have roughly 100 human answers each — [README](https://raw.githubusercontent.com/iesl/protoqa-data/master/README.md)
- Licence: "We use CC-BY-4.0; see LICENSE" and third-party restrictions: "Not at this time." The same statement names the scraped sites (familyfeudinfo.com and a fan site) and says the data comes from the show since 1976 — [Data statement](https://raw.githubusercontent.com/iesl/protoqa-data/master/DATASTATEMENT.md)
- Quality, in its own words: written "with US television audiences in mind"; "we expect there to be noise and redundancies"; fan transcriptions may be erroneous or incomplete — [Data statement](https://raw.githubusercontent.com/iesl/protoqa-data/master/DATASTATEMENT.md)
- Measured on the training file: 6,472 of 8,782 prompts start "Name a/an/some/something"; 3,588 are "Name something..."; only about 808 (9%) ask for a member of a real-world category such as animal, food, sport, country, fruit, city or movie. Most rows have 4 to 7 answer clusters. Most common head nouns: place 266, reason 195, animal 134, food 123, occupation 86, sport 67, job 55, country 47, movie 43, fruit 43 — [train.jsonl](https://raw.githubusercontent.com/iesl/protoqa-data/master/data/train/train.jsonl)
- Examples that would convert to closed lists: "Name a videogame company", "Name a power tool", "Name an astrological sign", "Name a London tube station", "Name a U.S. First Lady", "Name something that has flippers", "Name an animal that grazes", "Name a yellow fruit" (measured, same file).

**QUEST**
- Read: 6,307 train, 323 dev and 1,727 test queries, plus `all_categories_filtered.csv`, the atomic categories. "All code *and* models are released under the Apache 2.0 license"; data is not mentioned — [README](https://raw.githubusercontent.com/google-research/language/master/language/quest/README.md)
- Measured: the CSV holds 17,261 categories, median 6 members, maximum 20, and 304 sit exactly at 20. So the lists are filtered or capped and cannot serve as full answer sets — [CSV](https://storage.googleapis.com/gresearch/quest/all_categories_filtered.csv)
- Measured: the train file at the published URL has 1,307 rows, not the 6,307 stated (dev 323 and test 1,727 match). Queries cover only books, films, plants and animals, for example "Cetaceans that are also Prehistoric mammals excluding Miocene mammals" and "Films about owls" — [train.jsonl](https://storage.googleapis.com/gresearch/quest/train.jsonl)

**QAMPARI**
- Read: 61,911 train, 1,000 dev, 1,000 test, generated from Wikidata and Wikipedia tables. Dev and test answers were checked by crowd workers. For 200 test questions an expert added missing answers "under 12 minutes" each, so the authors knew the gold sets were incomplete — [README](https://raw.githubusercontent.com/samsam3232/qampari/master/README.md)
- Licence: CC0 1.0 in the repository — [GitHub licence record](https://api.github.com/repos/samsam3232/qampari), [LICENSE](https://raw.githubusercontent.com/samsam3232/qampari/master/LICENSE)
- The download is a 108 MB zip (measured from headers; not downloaded) — [site](https://samsam3232.github.io/qampari/)

**dariusk/corpora**
- Licence: "I have chosen to CC0 license this" — [README](https://github.com/dariusk/corpora/blob/master/README.md)
- It says it is "not meant to be an exhaustive source of anything" — [README](https://github.com/dariusk/corpora/blob/master/README.md)
- Measured: 350 files. Relevant ones: dinosaurs, dogs, cats, horses, fruits, vegetables, herbs and spices, sausages, teas, IBA cocktails, breads and pastries, condiments, gemstones, metals, fabrics, knots, occupations, body parts, instruments, music genres, Greek, Roman, Norse and Egyptian gods, board games, sports, oceans, rivers, elements, planets, clothing, containers, winds, US presidents, zodiac. Last push 2026-12-17 — [tree](https://github.com/dariusk/corpora/tree/master/data)

**Other QA sets**
- LC-QuAD 2.0: the GitHub repo has no licence file (measured); the dataset card says "licensed under a Creative Commons Attribution 3.0 Unported License" — [card](https://huggingface.co/datasets/mohnish/lc_quad/raw/main/README.md). Sampled questions are rough: "What is the pre-requisite of phase matter of Galinstan?" (measured) — [train.json](https://raw.githubusercontent.com/AskNowQA/LC-QuAD2.0/master/dataset/train.json)
- RoMQA: "The majority of RoMQA is licensed under CC-BY-NC"; repo archived — [README](https://github.com/facebookresearch/romqa)
- WikiTableQuestions: the LICENSE file is Attribution-ShareAlike 4.0 International — [LICENSE](https://raw.githubusercontent.com/ppasupat/WikiTableQuestions/master/LICENSE)
- ListQA: 9,045 human-curated questions from 3,765 Wikipedia tables with source links; "CC BY-NC 4.0" — [site](https://listqa.github.io/)
- TriviaQA: "The University of Washington does not own the copyright of the questions and documents included in TriviaQA"; 95K question-answer pairs — [site](https://nlp.cs.washington.edu/triviaqa/). Hugging Face tags it and the QANTA set as licence "unknown" — [TriviaQA](https://huggingface.co/datasets/mandarjoshi/trivia_qa), [QANTA](https://huggingface.co/datasets/community-datasets/qanta). The MIT licence on the QANTA repo covers a software project — [Pinafore/qb](https://github.com/Pinafore/qb)
- TREC QA: track began in 1999 for "fact-based, short-answer questions"; no reuse licence is stated in the part of the page I read — [NIST](https://trec.nist.gov/data/qa.html)

**Trivia APIs**
- Open Trivia DB: "All data provided by the API is available under the Creative Commons Attribution-ShareAlike 4.0 International License" — [API page](https://opentdb.com/api_config.php). Measured live counts: 21,781 submitted, 5,299 verified, 11,071 pending, 5,428 rejected; roughly half of the reviewed submissions were rejected — [count endpoint](https://opentdb.com/api_count_global.php)
- The Trivia API: "free for noncommercial use ... If you would like to use the API commercially ... this service is offered through a paid subscription"; CC BY-NC 4.0 — [Pricing and licence](https://the-trivia-api.com/pricing/)

**Closed archives: look, don't copy**
- J! Archive forbids scraping by you "or from an authorized or unauthorized mirror", republishing, and monetizing "e.g., by selling advertisements"; clue content is "the property of Jeopardy Productions, Inc." — [Terms](https://j-archive.com/help.php). jService is a server for "questions pulled from jArchive"; its MIT licence covers code — [repo](https://github.com/sottenad/jService). Jeopardy sets on Hugging Face tagged Apache 2.0 do not fix that (inference).
- NYT: content is for "personal, non-commercial use"; terms bar robots or scripts "designed to data mine or scrape the Content" — [Terms](https://help.nytimes.com/hc/en-us/articles/115014893428-Terms-of-Service). Third-party Connections sets carry CC BY 4.0 or Apache tags the publisher did not grant. Measured on one: 652 puzzles, 2,608 group labels; a random 40 were mostly fill-in-the-blank and wordplay ("___ HORSE", "Words spelled with Roman numerals"), with few usable categories ("Shoe parts", "Marine birds", "Golf course parts") — [dataset](https://huggingface.co/datasets/tm21cy/NYT-Connections)
- Sporcle (terms updated 5 September 2024): any "reproduction, modification, creation of derivative works from or redistribution of the Collective Content" needs written permission. Sporcle "does not claim ownership of Content that its users post", so quiz makers also hold rights — [Terms](https://www.sporcle.com/terms/)
- JetPunk: uploaders grant JetPunk a licence to use their content and it takes DMCA requests; no public reuse grant found (second-hand; the site refused both my fetchers with HTTP 403) — [Terms](https://www.jetpunk.com/terms-of-service)
- Pointless: the only archive found is a fan blog covering a handful of 2012 episodes, with no licence — [The Pointless Archive](https://pointlessarchive.blogspot.com/)
- Scattergories: 144 categories in the classic edition, 192 in newer ones — [Wikipedia](https://en.wikipedia.org/wiki/Scattergories). Free lists on party sites are imitations rather than the original cards; one describes itself as a mix of classic and new prompts (second-hand) — [teambuilding.com](https://teambuilding.com/blog/scattergories-lists)
- Wonderhop publishes 30 home-survey questions as "free to use for a family evening, a party or a classroom" — not a licence for a competing game — [page](https://wonderhop.io/en/survey-questions-for-game-night)

### Inferences
- Bare category ideas ("a cheese", "a Shakespeare play") are ideas and facts, and safe to arrive at independently. Copying a site's selection, wording or answer list in bulk is the risk. Write prompts fresh; keep a record of where each answer list came from.
- ProtoQA's CC BY tag is weaker than it looks: the authors licensed text that originated with a TV producer. Learn patterns from it; don't ship its prompts verbatim.
- CC BY-SA allows a paid game, but an adapted list you distribute must be offered under the same licence with credit. If the browser downloads the list, that is distribution. Prefer CC0 sources (Wikidata) for lists meant to stay private, and use Wikipedia for checking.
- With 12 questions a day and no repeats, a year is 4,380 prompts. No bank supplies that. It must come from lists multiplied by facts: about 100 lists with 20 facts each and both directions would yield 4,000.

### Gaps
- No statement found that settles the data (not code) licence of QUEST.
- TREC list questions were not downloaded; exact count not confirmed.
- WikiTableQuestions size was not confirmed.

## 2. Which categories have proven popularity?

### Takeaway
Geography dominates by an order of magnitude, then US presidents, sports teams, periodic table, body parts, logos and brands, alphabets and languages, Disney, Marvel, Harry Potter and Pokémon, and food (fast food, fruit, sandwiches, candy). Large play counts belong to short, closed, commonly known sets. Letter and length constraints ("3 Letter Body Parts", 5.7 million) are popular in their own right, which suits a letter-count game.

### Cited Findings

**Sporcle all-time plays (read from live pages on 2026-12-22)** — [overall](https://www.sporcle.com/popular/alltime), [science](https://www.sporcle.com/popular/alltime/science/1), [history](https://www.sporcle.com/popular/alltime/history), [language](https://www.sporcle.com/popular/alltime/language), [miscellaneous](https://www.sporcle.com/popular/alltime/miscellaneous), [just for fun](https://www.sporcle.com/popular/alltime/fun), [entertainment](https://www.sporcle.com/popular/alltime/entertainment)

| Theme | Quizzes and plays |
|---|---|
| US states | No Outlines Minefield 86.7M; Find the US States 43.4M; US States 40.5M; US Capitals 8.0M; Original 13 Colonies 1.2M |
| Countries | World 47.1M; Europe 31.4M; Africa 18.9M; Asia 16.0M; South America 10.8M; North America 10.3M; Oceania 7.6M; Flags 14.4M |
| Leaders | US Presidents 16.3M; Monarchs of England 1.2M; UK Prime Ministers 0.98M |
| Sport | NFL Teams 9.0M; NBA Teams 7.0M; Big 4 US teams 5.8M; Olympics Cities 0.90M |
| Fiction | 151 Original Pokémon 9.5M; Harry Potter Top 200 6.3M; Disney Bunker 2.3M; Cartoons 1.1M; Batman Villains 0.53M |
| Science | Periodic Table 6.2M; 3 Letter Body Parts 5.7M; Human Bones 1.5M; Planets 1.3M; Element Abbreviations 0.77M; Dog Breeds by Puppies 0.41M; Flowers 0.25M |
| Brands | Corporate Logos 7.5M; Car Logos 3.2M; Fast Food Restaurants 2.0M; Product Mascots 1.0M; Cereal Mascots 0.50M |
| Food | Name That Fruit! 1.2M; Carbonated Beverages 0.72M; Big Mac Ingredients 0.72M; Sandwich Time! 0.52M; Candy!!! 0.50M; Foods That Are Red 0.43M |
| Words | Commonest English Words 3.8M; Greek Alphabet 1.2M; Most Spoken Languages 1.0M; NATO Phonetic Alphabet 0.87M; US/UK Words 0.76M; Zodiac signs 0.59M |
| Animals | Animals A-Z 1.9M; Animals by Skeleton 0.46M |
| Letter constraints | 'A' Game 1.2M (and most other letters at 0.4M to 0.9M); 3 Letter Body Parts 5.7M; Fictional Characters Who Are Green 0.39M |

- Sporcle: more than two million user quizzes and 6 billion plays; "Geography and Sports are the most played of the categories" — [Wikipedia](https://en.wikipedia.org/wiki/Sporcle)

**JetPunk**
- Countries of the World is the most taken quiz, "over 49 million times" on the fan wiki — [JetPunk Wiki](https://jetpunk.miraheze.org/wiki/Countries_of_the_World_Quiz). JetPunk's own listing shows about 52.3M (second-hand). A user-made top 50 puts US States second at about 7.5M, World Map Without 20 Random Countries third at about 5.5M, with Fast Typing A to Z, Countries by First Two Letters and World Capitals also high (second-hand; undated snapshot) — [user list](https://www.jetpunk.com/user-quizzes/1843825/top-50-most-played-quizzes-on-jetpunk)

**Krillion (viral since mid-2026)**
- A fan archive of 144 daily dives tags prompts: General 404, Geography 166, Entertainment 124, Nature 84, Food 83, Sports 59, Science 41, Everyday Objects 21 — [archive](https://krillionguide.com/en/archive). The tags are unreliable (I saw "Name an app with at least 100,000 ratings" under Geography).
- Measured on the 154 prompts for 1 to 22 December 2026 (keyword match, groups overlap): objects with a property 26, countries or cities 24, films, TV, music or games 22, food and drink 19, letter, length or word rules 19, brands and apps 15, animals and plants 12, sport 9. 36 of 154 (23%) carry a clarification in brackets or an exclusion — [example day](https://krillionguide.com/en/answers/2026-12-21)
- Typical wording: "Name a living bird smaller than a chicken"; "Name a chemical element whose name ends in N, R, or E"; "Name a country entirely south of the equator"; "Name a one-word sport that ends in -ball"; "Name a movie with aliens in it (1,000+ IMDb votes)"; "Name a type of artwork"; "Name a country with a J, Q, X, or Z in its name" (same archive).

**Pointless**
- Rounds from seven 2012 episodes: melons, mythical creatures, types of DIY tool, ways to cook eggs, countries that border Turkey, European countries with a monarch, countries that have won Miss World, US states ending in A, UK cities beginning with B, gases with a single-letter symbol, days of the week in German, papal names used five or more times, best animated feature winners, Rugby World Cup winners, Helen Mirren films, words ending "eek" — [The Pointless Archive](https://pointlessarchive.blogspot.com/)

### Inferences
- Build order by proven demand and closedness: countries, US states, capitals, elements, body parts, bones, presidents, planets and moons, alphabets (Greek, NATO), zodiac, currencies, languages, team names, fruit, dog breeds, instruments, car makers, fast food chains, Disney films, gods, dinosaurs.
- Play counts mix popularity with age and homepage placement, and map or click quizzes with typed ones. "Classic" typed lists are the best guide for this game: US Presidents, Pokémon, NFL Teams, NBA Teams, 3 Letter Body Parts.
- Objects with a property are Krillion's largest group but have open answer sets. They suit an AI judge or a rarity score better than a letter-count score against a full list, where one missing long answer changes the ranking.
- Krillion's brackets are a pattern worth copying: settle the predictable argument inside the prompt.

### Gaps
- Sporcle's geography and sports pages below the overall top 40 were not read. No play data by category exists for Pointless or Scattergories. Reddit's robots.txt disallows all bots, so I did not read it.

## 3. How do comparable games source, match and correct their answers, and what do players complain about?

### Takeaway
Two models exist. Krillion merges public datasets into huge lists (up to thousands of entries) and leans on fuzzy matching; Wonderhop checks a fixed list first and then asks an AI judge. Both draw the same main complaint: a right answer refused, or a wrong one accepted. Games tied to one named authority (Sports Reference, NCBI, ISO 3166-1, Wikipedia page views) can settle disputes by pointing at it.

### Cited Findings

**Krillion**
- Answer sets: "By aggregating datasets (dictionaries, wiki pages, encyclopedias, whatever sources the question calls for), then merging and cleaning the result into one answer set." Rarity is scored against "a familiarity database", or by "a combination of LLM assistance and a manual pass" — [FAQ](https://krillion.io/faq)
- Missing answers: "Because I didn't find it, sorry. Sometimes I miss a source, which is usually why a fair answer is missing." — [FAQ](https://krillion.io/faq)
- Aliases backfire: "sea donkey" is an alias of Threebanded Sheephead, so "sea monkey" is corrected to it — [FAQ](https://krillion.io/faq)
- Exploit: "James" was typed 1,275,309 times in two days, because autocorrect turned it into obscure valid answers. The creator said autocorrect was "getting way out of hand" and considered removing it for Deep Cut answers of 5 to 10 letters (28 November 2026) — [Dexerto](https://www.dexerto.com/twitch/krillion-creator-considers-scrapping-autocorrect-as-ludwig-gets-best-score-blindfolded-3431914/). A streamer playing blindfolded scored 545, his best ever — [GameRant](https://gamerant.com/krillion-flaw-ludwig-clues/)
- One player's tests of the matcher: no typos allowed up to four letters, one for five to seven, two for eight or more; spaces and a leading "The" ignored; trailing "s" dropped. He also loaded 818 prompts and about 293,000 tiered answers from a fan archive; 20 prompts had 2,000 or more answers and 137 had under 50 — [blog](https://parv.bearblog.dev/krillion/)
- Junk from merged datasets (measured): the collected answers for "something you pick up by its handle" include "A Cultedda Pittuda", "Aali", "Abebe" and "Abschlagmesser" — [fan archive](https://krillionguide.com/en/answers/2026-12-21). The archive is unofficial, so some junk may be its own.
- Money: "Any unlock, for any pack, turns ads off across the whole site." — [FAQ](https://krillion.io/faq)
- About 52 Krillion-inspired games were counted by one directory by 19 December 2026 — [DLES.gg](https://dles.gg/blog/games-like-krillion)

**Wonderhop**
- "Each question has a long list of answers, and a judge checks the ones that are not on it"; percentages begin as "an estimate" — [How to play](https://wonderhop.io/en/how-to-play). Answers are never published; Hop Pass is 9.99 USD once or 3 USD a month — [Press kit](https://wonderhop.io/press)
- Developers, on launch: a missing good answer "gets added as soon as a few different players give it"; the judge uses Wikipedia; "about 1 to 1.5% of answers end up judged a bit unfairly" (their own figure, not audited) — [Hacker News](https://news.ycombinator.com/item?id=50080246)
- Complaints in the same thread: "Didn't accept half my answers even though they were valid"; HashiCorp and Li Xiang refused as brands named after founders; "Memphis Colosseum" refused over spelling; "Ocean's 11" matched to 2001 instead of 1960; Labubu dated 2015 when the prompt said "viral"; "Windy's" silently changed to "Wendy's"; a player talked the judge into 100 points with "CompuServe had file sharing"; another got a prompt-style answer accepted; "There's no noticeable feedback form on the site" — [Hacker News](https://news.ycombinator.com/item?id=50080246)
- One commenter's verdict: "especially when asking for rare answers, it's impossible to get the knowledge base right" — [Hacker News](https://news.ycombinator.com/item?id=50080246)

**Crowdict (formerly Noillirk)**
- "If an answer is not accepted, it is not on that question's list yet ... you can report a missed answer after the run"; boards are "rebuilt from players' own answers" — [site](https://crowdict.com/)

**Wormillion (geography)**
- 32,843 places, each "linked to an English Wikipedia article, checked against public Wikidata records"; obscurity is the average of 59 days of Wikipedia views; the full place list is public; a refused answer is told which condition it failed — [site](https://wormillion.com/)

**Harmillion (startups)**
- The maker's hardest part was "the answer datasets" and "dealing with all the aliases" — [Hacker News](https://news.ycombinator.com/item?id=51009074)

**Immaculate Grid**
- Uses Sports Reference data — [Wikipedia](https://en.wikipedia.org/wiki/Immaculate_Grid). Rules for each category open by clicking its header — [FAQ](https://faq.sports-reference.com/portal/en/kb/articles/rules-for-immaculate-grid)
- After a data source change in 2023, rate stats needed qualification; players disliked losing obscure valid answers and the rule was reversed publicly under the title "We're Listening". Comments there report a grid that showed the Yankees but was keyed to the Mets, and a valid player marked wrong — [Sports Reference blog](https://www.sports-reference.com/blog/2023/08/were-listening-immaculate-grid-no-longer-requires-qualification-for-rate-stats/)

**Metazooa and Metaflora**
- NCBI taxonomy. The FAQ entry is titled "The game is wrong! Wikipedia has different classifications" and answers that the two "disagree"; it explains why there is no Reptilia class. Animals were chosen for familiarity and breadth — [FAQ](https://metazooa.com/faq)

**Worldle**
- Uses ISO 3166-1, so Scotland, Puerto Rico and Hong Kong "won't be accepted"; names are simplified (Vatican City, not Holy See). For language data it lists sources per country and asks for corrections through a form. No country repeats within 100 days — [FAQ](https://worldle.teuteuf.fr/). The FAQ contradicts itself slightly: ISO 3166-1 does list Puerto Rico and Hong Kong as codes (my knowledge, not checked here).

**JetPunk**
- Its standard country list is 193 UN members plus Taiwan, Kosovo and Vatican City, reused across many quizzes — [JetPunk Wiki](https://jetpunk.miraheze.org/wiki/Countries_of_the_World_Quiz). Leaving out Palestine has caused lasting argument (second-hand).

**Sporcle**
- "Got a correction for a published quiz? Use the 'Report' flag"; for unpublished quizzes, comment to the maker — [Community guidelines](https://www.sporcle.com/community/). Alternates are entered after a "/" in the answer cell (second-hand) — [guide](https://www.sporcle.com/blog/2015/01/create-classic-quiz/)

**Pointless**
- 100 people answer a timed online survey; contestants are told what counts as valid before each round. An early format using a fixed board was added for "categories ... in which no commonly agreed definitive list of correct answers might exist". One episode where a synonym was refused was dropped from repeats, and viewers noticed — [Wikipedia](https://en.wikipedia.org/wiki/Pointless)
- A claim that every fact is checked against three independent sources, none of them Wikipedia, appears only on a poor-quality aggregator page; I could not confirm it.

**Cinematrix (Vulture)**
- Built with the Movie Grid team; for its TV version Vulture does more of its own data collection and checking (second-hand; database not named) — [Axios](https://www.axios.com/2025/02/26/vulture-telematrix-game-trivia-cinematrix). The producer was previously a fact-checker at the magazine — [Vulture](https://www.vulture.com/article/daily-movie-grid-trivia-game-cinematrix.html)

**NYT Games**
- 14 May 2025: Spelling Bee refused a valid pangram ("headpin") and Connections listed Dumbo as a talking animal. The Times left the live puzzle alone: "We've identified the issue, but a fix would erase your hard-earned progress." — [Yahoo](https://www.yahoo.com/entertainment/articles/nyt-messes-beloved-game-players-170120941.html)

**Stop (Fanatee) category app**
- Reviews over several years: "answers I've added have been marked as wrong when - in fact - they're right"; "the answer doesn't always get added to the database"; "the 'dictionary' is not updated as frequently as it should be!" The developer says a team updates the database daily and that tapping a refused word reports it — [App Store reviews](https://apps.apple.com/us/app/stop-categories-word-game/id687877464?see-all=reviews&platform=iphone)

**Others**
- Bandle recreates songs as instrument layers; the release year and YouTube view count are clues, and songs are hand-picked (second-hand) — [guide](https://bandleanswers.com/how-to-play-bandle/)

### Inferences
- For a letter-count game, wrongly accepting is worse than for a rarity game: a junk entry with a long name moves everyone's rank. A smaller clean list beats a merged giant one.
- Autocorrect should never pick an answer the player did not mean. Ask "Did you mean ...?", show the entry's usual name, and don't correct short inputs. Aliases should score as one agreed name, or players will hunt for the longest alias.
- An unattended AI judge is open to persuasion and cannot be replayed the same way. Better as a triage tool for reports than as a live referee.

### Gaps
- No public corrections policy found for Immaculate Grid, Cinematrix, Contexto or Globle. Globle's and Contexto's pages render by script and gave me no text. Britannica's Tightrope, CJR and Axios refused fetches.
- Reddit threads were not read (blocked by robots.txt), so complaint evidence leans on Hacker News, app reviews and press.

## 4. What is the best practice for reports, corrections, versions and regional variants?

### Takeaway
Name one authority for each list, print the rule in the prompt, let players report a refused word with one tap, fix future use without rewriting a finished day, and tell people what changed.

### Cited Findings
- One-tap report on the results screen: [Stop](https://apps.apple.com/us/app/stop-categories-word-game/id687877464?see-all=reviews&platform=iphone), [Crowdict](https://crowdict.com/), Sporcle's [Report flag](https://www.sporcle.com/community/). Its absence was criticised at [Wonderhop](https://news.ycombinator.com/item?id=50080246). Reports that vanish without a reply are the complaint at [Stop](https://apps.apple.com/us/app/stop-categories-word-game/id687877464?see-all=reviews&platform=iphone).
- Several independent players giving the same missing answer triggers a review or an addition — [Wonderhop](https://news.ycombinator.com/item?id=50080246)
- Freeze the live day: NYT chose not to patch mid-day so progress was kept — [Yahoo](https://www.yahoo.com/entertainment/articles/nyt-messes-beloved-game-players-170120941.html)
- Announce rule changes with the reason — [Sports Reference](https://www.sports-reference.com/blog/2023/08/were-listening-immaculate-grid-no-longer-requires-qualification-for-rate-stats/)
- Name the authority and explain where it surprises people — [Metazooa](https://metazooa.com/faq), [Worldle](https://worldle.teuteuf.fr/)
- Tell the player why an answer failed (wrong category, wrong region, wrong letter) — [Wormillion](https://wormillion.com/), [Wonderhop](https://wonderhop.io/en/rarest-answer-tips)
- J! Archive tells reporters when a suggestion has been reviewed and weighs a reporter's track record — [terms](https://j-archive.com/help.php)
- Prefer questions that don't age: ListQA uses explicit time limits or immutable facts so that truth "stays valid without periodic updates" — [paper](https://arxiv.org/abs/2610.19165)

### Inferences
- Suggested routine: (1) store refused words by day with counts, no personal data; (2) review those typed by three or more people; (3) add the answer, its aliases and a source; (4) give credit on that day only upward, never lowering a finished score; (5) keep a dated change log and a version number on every list, and pin each past day to the version it was played with so archive scores remain reproducible.
- For spelling variants (color/colour, donut/doughnut, eggplant/aubergine) accept all and score one agreed length for the entry, stated in the rules. No game I found documents this, though the issue is unavoidable when length is the score.
- Where words mean different things (football, biscuit, chips), accept both senses or put the sense in the prompt.

### Gaps
- No published example found of a daily game that versions its data openly, or of one that documents UK and US handling.

## 5. How accurate are AI-written facts, and which checks work?

### Takeaway
Models are poor at producing complete lists from memory (best score under 37%) and much better when handed the source page (up to about 85%). AI-written questions contain errors at roughly 5 to 7.5% in expert reviews. Agreement between models is weak proof because their mistakes overlap. Retrieve the list from a source, let the model sort and flag, and have a person check disagreements and a random sample.

### Cited Findings
- **Lists from memory:** 34 models on 9,045 list questions; the best standard run is under 37% F1. With the source Wikipedia page supplied: Claude Opus 4.6 34.6 to 84.7, Claude Sonnet 4.6 28.0 to 83.0, GPT-5.4 mini 27.0 to 75.8, Gemma 4 31B 16.0 to 80.5. "oracle RAG adds 34-65 points" (October 2026) — [ListQA abstract](https://arxiv.org/abs/2610.19165), [full text](https://arxiv.org/html/2610.19165)
- **Human lists have errors too:** ListQA's audit found 8 errors in 481 (1.7%, 95% interval 0.8 to 3.2%), mostly ambiguous wording. In cross-checking, 39% of annotations passed cleanly and 51% needed minor corrections. Completeness against outside sources was not audited — [full text](https://arxiv.org/html/2610.19165)
- **Generated questions, GPT-4o:** six emergency-medicine specialists found factual errors in 6 of 100 AI questions against 4 of 100 human ones; 11 against 1 had no or several correct answers; 14 against 7 were duplicates or near-duplicates. Reviewers were not blinded (2025) — [BMC Medical Education](https://pmc.ncbi.nlm.nih.gov/articles/PMC11806894/)
- **Generated questions, GPT-4:** 7.5% had factual errors; a critique-and-correct loop lowered it only to 5% (medical exam items, NAACL 2025) — [MCQG-SRefine](https://aclanthology.org/2025.naacl-long.538/)
- **Single facts without web access:** SimpleQA accuracy was 55% for GPT-5 thinking and 44% for GPT-4o. SimpleQA is deliberately hard, so this overstates errors on everyday facts — [GPT-5 system card, table 8](https://cdn.openai.com/gpt-5-system-card.pdf)
- **Browsing on or off:** claim error rate on FActScore fell from 3.7% to 1.0% for GPT-5 thinking, 24.2% to 5.7% for o3, and 37.7% to 5.1% for o4-mini. On ordinary ChatGPT traffic with browsing, 4.5% of claims were wrong for GPT-5 thinking. An AI graded these; humans agreed with the grader 75% of the time — [GPT-5 system card](https://cdn.openai.com/gpt-5-system-card.pdf)
- **SimpleQA Verified (September 2025):** the best model scored 55.6 F1 without tools; the benchmark exists because the first had "noisy and incorrect labels" — [paper](https://arxiv.org/abs/2509.07968). OpenAI put the original's error rate at about 3% (second-hand) — [OpenAI](https://openai.com/index/introducing-simpleqa/)
- **Agreement between models:** across more than 350 models, "models agree 60% of the time when both models err", and larger, more accurate models have highly correlated errors even across providers — [ICML 2025](https://arxiv.org/abs/2506.07962)
- **Citations are not proof:** 50 to 90% of responses were not fully supported by the sources they cited; even GPT-4 with retrieval left about 30% of statements unsupported (medical, 2024) — [SourceCheckup](https://arxiv.org/abs/2402.02008)
- **AI with search as a checker:** SAFE matched crowd annotators 72% of the time on about 16,000 facts and was right in 76% of 100 sampled disagreements, at under a twentieth of the cost (2024) — [paper](https://arxiv.org/abs/2403.18802)

### Inferences
- A practical pipeline: (1) pull members and facts from a named source (Wikidata query, official list), never from a model's memory; (2) take a second independent source and compare as sets; (3) have a model with the page text mark each item yes, no or arguable, quoting the supporting line, and check by script that the quote is on the page; (4) send every disagreement, every "arguable" and every answer in the top and bottom few by length to a person, since those decide the score; (5) audit a random sample; (6) treat players' refused words as the completeness test.
- Error arithmetic: at 5% wrong per item, a 60-answer list has about three errors. At 1% it has 0.6. The game needs well under 1% on the long and short ends, so targeted human checks there are the best use of time.
- To claim under 1% error with 95% confidence, a random sample of about 300 items must contain no errors (rule of three).

### Gaps
- No published study found that measures error rates for AI-written pub-trivia or category lists specifically. Medical exam items and Wikipedia tables are the nearest evidence.
