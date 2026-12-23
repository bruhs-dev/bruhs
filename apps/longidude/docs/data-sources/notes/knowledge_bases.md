# General-purpose knowledge bases as sources for category lists

All "Measured" items were run on 22-23 December 2026 against live endpoints with a generic User-Agent. "Read" items come from the linked page. Scripts and raw output: `kb/` (`scripts/`, `out/`).

**How coverage was measured.** "Recall" is the share of entries in the game's existing list with at least one name found in the source. Matching ignores case, accents, spaces and punctuation, and allows a final "s". "Known" is recall over the names the game stars as widely known. Three biases to keep in mind:
- The game's lists were built mostly from Wikipedia "List of" pages, so recall against Wikipedia is partly circular and flatters it. It is a fair test for the other sources only as far as the game's lists are right.
- Facts were compared with the game's own marks, which are partly hand or LLM made. A mismatch is a disagreement, not proof of who is wrong.
- Matching is by name only, so a few hits are homonyms. This inflates recall for huge sets (Wikidata "tool" especially).

## Which sources are best, ranked?

### Takeaway
Use Wikidata as the ID, alias and fact spine, Wikipedia "List of" pages as the main candidate list, Wiktionary topical categories for everyday names, and Open English WordNet as a clean cross-check. No single source is near complete and clean for everyday things. The best result came from taking the union as candidates, then accepting on agreement between two sources plus human review.

### Cited Findings

| Rank | Source | Use it for | Do not use it for | Licence | Freshness |
|---|---|---|---|---|---|
| 1 | Wikidata | IDs, aliases, taxonomy, country of origin for breeds and cheeses, instrument families | Ingredients, "uses", dances' origin, or taking a whole class unfiltered | [CC0](https://www.wikidata.org/wiki/Wikidata:Licensing) | Live; [weekly dumps](https://www.wikidata.org/wiki/Wikidata:Database_download) |
| 2 | Wikipedia "List of" pages | Candidate lists, especially pasta, sports, dances, tools | Category trees as lists | [CC BY-SA, most text also GFDL](https://en.wikipedia.org/wiki/Wikipedia:Reusing_Wikipedia_content) | Live |
| 3 | English Wiktionary topical categories (or wiktextract) | Everyday names, synonyms, spellings: trees, instruments, tools | Facts; multi-word modern items | [CC BY-SA 4.0 and GFDL](https://en.wiktionary.org/wiki/Wiktionary:Copyrights) | Live; wiktextract built 30 Oct 2026 from the [1 Oct 2026 dump](https://kaikki.org/dictionary/English/index.html) |
| 4 | Open English WordNet 2026 | Clean "is a kind of" check, common names, trees | Completeness; any twist beyond "kind of" | [CC BY 4.0](https://github.com/globalwordnet/english-wordnet) | [11 Dec 2026](https://github.com/globalwordnet/english-wordnet/releases) |
| 5 | DBpedia | Infobox ingredients as a second opinion | Lists | [CC BY-SA 3.0 and GFDL](https://www.dbpedia.org/about/) | Monthly by design, [can be skipped](https://www.dbpedia.org/resources/latest-core/); endpoint's data date not confirmed |
| 6 | YAGO 4.6 | Little here | Everyday lists | [CC BY 4.0](https://yago-knowledge.org/downloads/yago-4-6) | 2026 |
| 7 | ConceptNet 5.x | Little here | Anything depended on | [CC BY-SA 4.0](https://github.com/commonsense/conceptnet5/wiki/Copying-and-sharing-ConceptNet) | Main dump from 2019; API down |
| Out | BabelNet | Nothing: licence bars it | | [BabelNet Non-Commercial, research institutions only](https://babelnet.org/full-license) | |
| Out | GPTKB 2.0 | Nothing for checking: it is an LLM's beliefs | | Dataset licence not confirmed | 2026 |

**Measured recall against the game's lists** (all entries / starred names):

| Category (game size / starred) | Wikidata, label + alias + title | Wikipedia list pages | Wiktionary category tree | OEWN 2026 | ConceptNet | Union of first four |
|---|---|---|---|---|---|---|
| Pasta (246 / 53) | 55% / 45 | 84% / 48 | 24% / 32 | 9% / 19 | 9% / 19 | 88% / 51 |
| Tools (484 / 107) | 86% / 104 (from 96,405 labelled items) | 56% / 83 | 44%+ / 85 (capped) | 35% / 63 | 12% / 33 | 88% / 107 |
| Dances (727 / 124) | 59% / 98 | 65% / 107 | 30% / 84 | 11% / 53 | 1% / 6 | 75% / 114 |
| Furniture (352 / 96) | 67% / 87 | 45% / 59 | 36% / 61 | 34% / 59 | 8% / 22 | 71% / 86 |
| Instruments (425 / 68) | 97% / 68 | 77% / 50 (86% / 66 with every link on the page) | 81% / 66 | 30% / 62 | 10% / 30 | 98% / 68 |
| Sports (571 / 122) | 73% / 111 | 89% / 118 | 27%+ / 94 (capped) | 17% / 54 | 22% / 72 | 95% / 122 |
| Trees (612 / 168) | see conifers below | 5% / 15 (26% / 90 with every link; the lists are Latin genera) | 69%+ / 158 (capped) | 69% / 154 | 16% / 53 | not run |

Notes: Wikidata column uses `P279*` for tools, furniture and instruments, `P31?/P279*` for pasta and dances, "type of sport" for sports. The union column limits Wikidata to items with an English Wikipedia page or 5+ sitelinks, which is why furniture's 86 starred is below 87. "Capped" means only the first 2,500 search hits were read, so the true figure is higher.

- Union gaps are mostly modern or compound names: "Leather sofa", "King bed", "TV stand", "Shoe rack" (furniture); "Cha Cha Slide", "Hammer Time", "Carlton", "Zumba" (dances); "Spaghetti hoops", "Tubettoni" (pasta). 183 of 727 game dances and 102 of 352 furniture entries were in none of the four sources. (Measured)

### Inferences
- Agreement in two sources is a useful accept rule for a natural class, and a poor one for a loose class. Names absent from the game but in 2+ sources: instruments 1,238 (320 in 3+), tools 1,189 (50), sports 607 (20), dances 419 (9), furniture 121 (9), pasta 7 (0). (Measured counts.)
  - Good finds at 3+: gueridon, taboret, pier table, X-chair, cathedra (furniture); xalam, fujara, dutar, davul, timple, tsuzumi, semantron (instruments); cleaver, cheese slicer, marlin spike, bucksaw, parang, churchkey (tools).
  - Junk even at 2 to 3+: "A-bomb", "submachine gun", "iron lung" (tools); "doubles", "combined", "Fosbury flop" (sports); "Ukrainian dance", "partner dance" (dances).
- The game's instruments list (425) looks incomplete; its pasta list is close to what these sources hold.
- Entries found in no source are the best place to spend review time, since nothing here backs them.

### Gaps
- The game's lists were the yardstick, so true completeness is unknown.
- I did not hand-grade a random sample for precision; junk is shown by examples and counts.

## What do the tests on Wikidata show, by category?

### Takeaway
Wikidata has nearly every well-known item somewhere, but classes leak badly. Raw class queries range from usable (pasta) to hopeless (tools, where the best-known members are tea, coffee and bread). Always filter by English Wikipedia page or sitelinks, and prefer the "type of X" classes where they exist.

### Cited Findings
All Measured on [query-next.wikidata.org](https://query-next.wikidata.org/sparql). "Label" counts English or the language-neutral `mul` label.

| Class and path | Items | Label | Has English alias | English Wikipedia page | 0 sitelinks | 5+ sitelinks | 10+ | Median |
|---|---|---|---|---|---|---|---|---|
| Pasta Q178, `P31?/P279*` | 369 | 82% | 33% | 181 | 57 | 170 | 113 | 4 |
| Tool Q39546, `P31?/P279*` | 307,792 | 71% | 14% | 59,234 | 184,454 | 35,773 | 18,928 | 0 |
| Tool, `P279*` only | 106,528 | 90% | 31% | 47,361 | 26,387 | 29,718 | 16,342 | 2 |
| Dance Q11639, `P31?/P279*` | 3,567 | 89% | 26% | 1,326 | 638 | 746 | 366 | 1 |
| Furniture Q14745, `P31?/P279*` | 65,274 | 29% | 3% | 1,249 | 55,479 | 762 | 386 | 0 |
| Furniture, `P279*` only | 2,136 | 86% | 34% | 729 | 570 | 482 | 280 | 1 |
| Instrument Q34379, `P31?/P279*` | 30,554 | 48% | 10% | 3,712 | 21,851 | 1,816 | 938 | 0 |
| Instrument, `P279*` only | 5,950 | 93% | 39% | 3,105 | 1,456 | 1,600 | 866 | 2 |
| Tree Q10884, `P31?/P279*` | 25,729 | 46% | 7% | 729 | 14,229 | 362 | 255 | 0 |
| Type of sport Q31629, `P31?/P279*` | 7,334 | 90% | 25% | 4,439 | 731 | 3,232 | 2,343 | 3 |

**Junk seen**
- Pasta: samosa, dim sum, baozi, spring roll, empanada, egg tart. Dumplings are filed under pasta.
- Tools: the ten most-linked members are tea, coffee, bread, milk, food, maize, apple, beer, wine, rice. Also HTC One M9s, Eton mess, rugby shorts.
- Furniture (with instances): named church altars, baptismal fonts, sundials, lamp posts. With `P279*` only: saddle, sarcophagus, kitchen stove, impact attenuator.
- Instruments: microphone, loudspeaker, gramophone, Big Ben, "tenor altino", individual church organs.
- Trees: single famous trees such as the Llangernyw Yew. The species are not there.
- Sports: Minecraft, FIFA 22, "luge at the 2002 Winter Olympics".
- Dances: "dance in Quebec", "cheerleading in the United Kingdom".

**Missing although the item exists**
- Trees are filed as taxa with Latin labels. Douglas fir's English label is "Pseudotsuga menziesii"; pine's is "Pinus". Through class "tree" only 25% of the game's trees matched.
- Toolbox is a subclass of box, chest and "hardware accessory", and falls outside "tool". Moonwalk is a "dance move", not a dance.
- Some starred names sit only in aliases or not at all: "Penne rigate", "Israeli couscous", "Spaghettini" (pasta).

**Narrower classes help some categories.** Wikidata has 120+ classes named "type of X" (Measured):

| Class | Direct instances | Recall / starred |
|---|---|---|
| type of dance [Q107357104](https://www.wikidata.org/wiki/Q107357104) | 3,452 with English names, 1,607 on English Wikipedia | 70% / 103 of 124, better than "dance" itself |
| type of musical instrument [Q110295396](https://www.wikidata.org/wiki/Q110295396) | 786 | 54% / 55 of 68 |
| type of sport [Q31629](https://www.wikidata.org/wiki/Q31629) | 824 | 45% / 83 of 122 |
| type of pasta [Q2625877](https://www.wikidata.org/wiki/Q2625877) | 105 | 35% / 31 of 53 |
| type of tool [Q123588392](https://www.wikidata.org/wiki/Q123588392) | 77 | 2% / 5 of 107, not usable |

Hand tool (Q2578402), garden tool (Q1494647), power tool (Q1327701) and cutting tool (Q1760958) together, limited to English Wikipedia pages, give 860 items but only 40% recall, and miss hammer, rake and tape measure (matched by name). So "tools" cannot be drawn cleanly from Wikidata classes.

**Working query: any category with names, aliases and sitelinks** (304 rows; about 2 s on the new service, under 1 s on the old one):

```sparql
PREFIX wd: <http://www.wikidata.org/entity/> PREFIX wdt: <http://www.wikidata.org/prop/direct/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#> PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX wikibase: <http://wikiba.se/ontology#>
SELECT ?item ?name ?sitelinks (GROUP_CONCAT(DISTINCT ?alias; separator="|") AS ?aliases) WHERE {
  ?item wdt:P31?/wdt:P279* wd:Q178 ; wikibase:sitelinks ?sitelinks .
  OPTIONAL { ?item rdfs:label ?en FILTER(LANG(?en) = "en") }
  OPTIONAL { ?item rdfs:label ?mul FILTER(LANG(?mul) = "mul") }
  BIND(COALESCE(?en, ?mul) AS ?name) FILTER(BOUND(?name))
  OPTIONAL { ?item skos:altLabel ?alias FILTER(LANG(?alias) IN ("en", "mul")) }
} GROUP BY ?item ?name ?sitelinks ORDER BY DESC(?sitelinks)
```

Swap Q178 for the class. Use `wdt:P279*` alone for tools, furniture and instruments. To require an English Wikipedia page add `?w schema:about ?item ; schema:isPartOf <https://en.wikipedia.org/> .`

**Working query: living things with common names** (751 rows for conifers with 5+ sitelinks):

```sparql
PREFIX wd: <http://www.wikidata.org/entity/> PREFIX wdt: <http://www.wikidata.org/prop/direct/>
PREFIX rdfs: <http://www.w3.org/2000/01/rdf-schema#> PREFIX skos: <http://www.w3.org/2004/02/skos/core#>
PREFIX wikibase: <http://wikiba.se/ontology#>
SELECT ?item ?name (GROUP_CONCAT(DISTINCT ?n; separator="|") AS ?names) WHERE {
  ?item wdt:P171* wd:Q132825 ; wikibase:sitelinks ?s ; rdfs:label ?name FILTER(LANG(?name) = "en")
  ?item skos:altLabel|wdt:P1843 ?n FILTER(LANG(?n) = "en") FILTER(?s >= 5)
} GROUP BY ?item ?name
```

Conifer is Q132825. Q133712, an easy mistake, is all gymnosperms and pulls in cycads. (Measured)

### Inferences
- Sitelinks are a decent stand-in for how well known something is and could rank the starred names.
- Always read `mul` labels as well as `en`, or items will seem to be missing.

### Gaps
- The first run used one heavy aggregate query per class on the old service and gave no result within 500 s. Its output was buffered, so I cannot say which class stalled. Splitting the query into base, labels, aliases and sitelinks worked.

## How good are the other sources in practice?

### Takeaway
Wikipedia lists and Wiktionary categories add real coverage. WordNet is small and clean. DBpedia, YAGO and ConceptNet add little for these categories.

### Cited Findings

**Wikipedia**
- "List of" pages beat Wikidata for pasta (84% vs 55%), dances (65% vs 59%) and sports (89% vs 73%), with the circularity noted above. Parsing needs work per page: tables, nested bullets and alternative-name columns differ. The tree lists give Latin genera. (Measured)
- Category trees are poor lists. The top category alone matched 27% (pasta), 15% (furniture), 3% (tools), 1% (dances) and about 0% (instruments, sports, trees). (Measured)
- Going deeper explodes: a deep search under "Tools" returns 83,420 pages, "Musical instruments" 62,755, "Trees" 46,578, "Dances" 14,489, "Furniture" 5,519; "Sports by type" timed out. "Types of pasta" is the exception at 110 clean pages, 35% recall. (Measured with `srsearch=deepcat:"Types of pasta"`)
- Deep search is capped at [5 levels and 256 categories](https://www.mediawiki.org/wiki/Help:CirrusSearch).
- Bulk option: Wikimedia's [structured-wikipedia](https://huggingface.co/datasets/wikimedia/structured-wikipedia) has parsed infoboxes, sections and tables, 7.6 million English rows, 34.6 GiB, extracted 13 May 2026, CC BY-SA 4.0. Not tested.

Working calls:
```
https://en.wikipedia.org/w/api.php?action=parse&format=json&prop=text&redirects=1&page=List%20of%20pasta
https://en.wikipedia.org/w/api.php?action=query&format=json&list=search&srnamespace=0&srprop=&srlimit=500&srsearch=deepcat:"Types of pasta"
https://en.wiktionary.org/w/api.php?action=query&format=json&list=search&srnamespace=0&srprop=&srlimit=500&srsearch=deepcat:"en:Musical instruments"
```

**Wiktionary**
- Sizes including subcategories: pasta 79, dances 333, furniture 334, instruments 1,329, trees 4,542, tools 4,828, sports 9,885. Best for trees (158 of 168 starred, from just over half the hits) and instruments (81%). (Measured)
- These are topic categories, so "sports" holds words about sport ("swim", "bullet", "hoops"), not only sports. (Measured)
- [Wiktextract](https://github.com/tatuylonen/wiktextract) gives per-sense `categories`, `topics`, `synonyms` and `alt_of`, which suits alternative spellings. Its code is MIT. The site shows no licence for the data; the text it extracts is Wiktionary's, so treat it as CC BY-SA 4.0 / GFDL (my reading).
- Files: [2.9 GB compressed, 24.8 GB raw](https://kaikki.org/dictionary/rawdata.html). The easier English-only file (3.2 GB) is [marked deprecated, to be removed soon](https://kaikki.org/dictionary/English/index.html). Neither was downloaded (over the size limit).

**Open English WordNet 2026**
- [136,018 words and 107,535 synsets in the core edition; 161,925 words in "Plus"](https://github.com/globalwordnet/english-wordnet). The [JSON download is 9.4 MB](https://github.com/globalwordnet/english-wordnet/releases/tag/2026-edition).
- Lemmas under each concept: pasta 36 (27 synsets), dancing 165, sport 259, furniture 279, instruments 291, tools 575, trees 2,791. Good on trees (69%, 154 of 168 starred) and starred instruments (62 of 68). Misses office chair, agnolotti, salsa, snooker, table tennis. (Measured)
- Its "tool" and "sport" senses need choosing by hand, since each word has several.

**DBpedia** ([endpoint](https://dbpedia.org/sparql) works)
- Categories to depth 2: pasta 146 items, 35%; hand tools 938, 39%; dances 1,552, 29%; furniture 1,803, 50%. Junk includes "Spaghetti Junction, Birmingham", "Lawnchair Larry flight" and furniture designers. (Measured)
- `dbo:ingredient dbr:Chocolate` returns 98 foods, more than Wikidata, but matches only 12 of the game's 114 chocolate desserts and includes "Trail mix". Only 27 of 359 cheeses link to France. (Measured)

**YAGO 4.6**
- [About 39 million entities and 167 million facts](https://yago-knowledge.org/downloads/yago-4-6). The [endpoint](https://yago-knowledge.org/sparql) has a 1-minute limit.
- Common things such as guitar are classes, not entities. Pasta has 18 subclasses (including dango, baozi, empanada) and matched 9 of 246 names; furniture and dance have no subclasses at all; "Tool" covers 173,455 mostly unrelated things. It inherits Wikidata's pasta/dumpling mix-up. (Measured. My class lookups for instruments and sports used names YAGO does not have, so I have no figure for those.)

**ConceptNet**
- The API returned 502 on every request; only the website answered, showing version 5.8. Counts: pasta 30, dance 16, furniture 56, tool 118, instruments 64, sport 153, trees 301. (Measured from website pages)
- The site credits [DBpedia 2015, OpenCyc 2012, Open Mind Common Sense and Open Multilingual WordNet](https://conceptnet.io/c/en/pasta), so much of it is old or repeats WordNet.
- The public 5.7 dump is 498 MB, last modified July 2019. (Measured from file headers; not downloaded)

**BabelNet**
- The licence says you may not use it if ["You are not a research institution"](https://babelnet.org/full-license), nor for commercial advantage. That rules out a public game. Not tested: needs a key.

**Newer options**
- [WiCleanData](https://arxiv.org/abs/2609.20057) (CIKM, November 2026): Wikidata with an LLM-cleaned class tree and type-violating facts removed, offered through a [web interface](https://wicleandata.r2.enst.fr/). Worth watching. Not tested; no licence or bulk download found.
- [CaLiGraph](https://journals.sagepub.com/doi/10.1177/22104968251361349) is built from Wikipedia categories and list pages, which fits this need well on paper. Its site did not answer when tried, and the [repository](https://github.com/nheist/CaLiGraph) shows no releases.
- [GPTKB 2.0](https://arxiv.org/abs/2608.06992) is extracted from an LLM and has no per-fact references. An audit of [version 1.5 found 75% accuracy](https://arxiv.org/html/2510.07024v3) (from search summary). Using it to check LLM-made facts would be circular.
- [Getty Art & Architecture Thesaurus](https://www.getty.edu/research/tools/vocabularies/lod/index.html): curated names for furniture, tools and other objects, ODC-By 1.0. It looks the best bet for Wikidata's weakest categories, but the documented query addresses returned 404, so it is untested.

### Inferences
- For furniture and tools no general knowledge base is good enough. A curated thesaurus or retail category lists would help more.

### Gaps
- DBpedia's snapshot date could not be confirmed from the endpoint.
- BabelNet's current daily limit was not found on its own site; 1,000 queries a day appears only in 2016 slides and a third-party guide.

## How well do Wikidata facts cover the twists, and where do they fail?

### Takeaway
Facts are strong where they are part of the classification (taxonomy, instrument family, cheese and dog origin) and weak where they are loose attributes (ingredients, equipment used, origin of dances). When a fact is present it nearly always agrees with the game. The main failure is absence, so never read a missing fact as "no".

### Cited Findings

**Agreement with the game's marks** (Measured). "When present" counts only game items found in that Wikidata class.

| Twist | Path | Game "yes" | Wikidata agrees | When present | Wikidata yes, game no |
|---|---|---|---|---|---|
| Tree is a conifer | `P171*` Q132825, with P1843 names | 127 | 126 (99%) | | Balsam poplar, Sago palm (shared common names) |
| Dog from Britain | P495 | 65 | 61 (94%) | 97% | none |
| Dog from Germany | P495 | 34 | 28 (82%) | 88% | Plott Hound |
| Cheese from France | P495 or P17 | 95 | 91 (96%) | 97% | Tete de Moine, Vacherin Fribourgeois, Maredsous |
| Cheese from Italy | same | 60 | 50 (83%) | 96% | none |
| Cheese from Britain | same | 95 | 53 (56%) | 95% | none |
| Blue cheese | class Q746471 | 66 | 39 (59%) | 93% | none |
| Brass instrument | class Q180744 | 34 | 33 (97%) | 97% | Tres |
| Wind instrument | class Q173453 | 122 | 112 (92%) | 93% | pipe organ, harmonium, melodeon |
| String instrument | class Q1798603 | 147 | 114 (78%) | 81% | Jew's harp |
| Percussion | class Q133163 | 76 | 56 (74%) | 78% | sistrum, caxixi, ratchet |
| Keyboard | class Q52954 | 37 | 28 (76%) | 78% | harmonica, barrel organ, music box |
| Furniture for sitting | class Q2207370 | 123 | 93 (76%) | 96% | buffet, prie-dieu, patio umbrella |
| Sport is a ball game | class Q877517 | 140 | 103 (74%) | 81% | Underwater rugby |
| Sport uses a ball | P2283 to ball Q18545 | 140 | 39 (28%) | 36% | Badminton |
| Dessert from France | P495 | 61 | 14 (23%) | 93% | none |
| Dessert contains chocolate | P527 or P186 to Q195 | 114 | 14 (12%) | 34% | Girl Scout cookie |
| Dance from Britain or Ireland | P495 or P17 | 57 | 7 (12%) | 27% | none |
| Dance from the US | P495 or P17 | 177 | 6 (3%) | 8% | Clog dance |

**Bird and insect** by `P171*` with common names: 351 of 405 birds and 132 of 149 insects matched. Missing birds are everyday group names that are not one taxon: eagle, hawk, owl, goose, buzzard, rooster, hen. (Measured)

**How often a property is filled in at all**, for items with an English Wikipedia page (Measured):
- Origin (P495): pasta 87%, cheese 82%, dog breeds 79%, desserts 66%, dances 22%, types of sport 16%, instruments 11%, furniture 4%.
- Made from (P186): cheese 59%, desserts 52%, pasta 44%. Has part (P527): desserts 8%, pasta 5%.
- Uses (P2283): types of sport 10%. Has use (P366): furniture 12%, tools 6%.
- Shape (P1419): pasta 2%, so "is a tube" cannot come from Wikidata.
- Hornbostel-Sachs number (P1762): instruments 30%.

**Specific failures** (Measured)
- No chocolate recorded for brownie, Oreo, Black Forest cake, pain au chocolat, chocolate eclair or chocolate ice cream.
- No ball for netball, squash, polo, croquet, pickleball. The ball game class also misses field hockey, snooker, bowling and polo, and contains the "Angolan Handball Federation" and a 2025-26 football club season.
- No P495 match to Germany for Boxer or Pomeranian.
- Definitions differ from everyday use: piano is not under string instruments, and pipe organ counts as a wind instrument.

**Common names and aliases clash.** Taxon common names (P1843) make "Hammerhead shark" and "Monarch butterfly" match birds, and "Black panther", "Magpie" and "Platypus" match insects. Instrument aliases make "Harp" match keyboards. (Measured)

**Facts are thinly sourced** (Measured on items with English Wikipedia pages; a real source means "stated in" P248 or a reference URL P854):

| Statement | Statements | Any reference | With a real source or link |
|---|---|---|---|
| Cheese origin | 583 | 177 | 3 |
| Dog breed origin | 515 | 386 | 15 |
| Dessert origin | 692 | 472 | 24 |
| Dessert made from | 1,372 | 505 | 136 |
| Dessert has part | 191 | 38 | 1 |

### Inferences
- Most references without a source or link are likely "imported from Wikipedia". Agreement between Wikidata and Wikipedia is therefore weak evidence, not two independent checks.
- Good twists to build from Wikidata: taxonomic group, dog and cheese origin, instrument family, and probably other class-like facts. Poor ones: ingredients, equipment, material, purpose, shape, dance origin. Take those from article text or specialist sources.
- A disagreement list (last column plus the misses) is a cheap review queue. The game's `?` mark suits cases such as badminton, harmonium, music box and piano.
- "Unknown" must stay separate from "false", since several twists here have the fact for under 40% of true cases.

### Gaps
- Film, city and element facts, where Wikidata is known to be used heavily, were outside the everyday categories tested.

## What does published work say about completeness and accuracy?

### Takeaway
Papers agree that Wikidata's class tree is messy and its everyday knowledge thin. I found no study that measures how complete everyday category lists such as "furniture" are.

### Cited Findings
- [Commonsense Knowledge in Wikidata (2020)](https://arxiv.org/pdf/2008.08114): the everyday part of Wikidata was 71,243 nodes and 106,103 edges, "below 0.01% of the full Wikidata". It shares only 2,386 edges with ConceptNet and 1,613 with WordNet, "extremely little overlap". So the sources complement each other.
- [YAGO 4.5 (SIGIR 2024)](https://arxiv.org/pdf/2308.11884): Wikidata had more than 2.7 million classes, only 3% with instances, mixed classes and instances, and 47 pairs of classes that were subclasses of each other.
- [WiKC (CIKM 2024)](https://arxiv.org/html/2409.04056): 4.1 million classes and about 500,000 redundant links. Judged accuracy of the types an item inherits was 43% for Wikidata and 70% after cleaning, which matches the leaks measured here.
- [WiCleanData (2026)](https://arxiv.org/abs/2609.20057): about 6 million type-constraint violations in Wikidata, though many of those facts are valid.
- [UnCommonSense (2022)](https://arxiv.org/abs/2208.09292): commonsense knowledge bases store only positive statements, so absence means unknown.
- [Class completeness estimators (2019)](https://arxiv.org/abs/1909.01109): capture-recapture style statistics can estimate how complete a Wikidata class is.

### Inferences
- The estimator idea could be applied to a list built from several sources: the overlap between two independent sources gives a rough estimate of how many items are missing.

### Gaps
- No published recall figure for everyday categories was found in any of these knowledge bases.

## Is the Wikidata Query Service split or limited, and how should bulk data be fetched?

### Takeaway
Yes to both. Scholarly articles were split out in May 2025, which does not affect this game. The engine is now moving from Blazegraph to QLever: write new scripts for `query-next.wikidata.org`, as the old service ends after 30 June 2027. For a few dozen categories, SPARQL is right; the dumps are far too large to be worth it.

### Cited Findings
- The [graph split](https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service/WDQS_graph_split) went live on [9 May 2025, and the old full endpoint was switched off on 20 January 2026](https://gdotv.com/blog/wikidata-query-service-qlever-migration/) (dates from a third-party article citing Wikimedia tickets).
- The new QLever service [opened to everyone on 23 November 2026; the old one may degrade from February 2027 and runs until 30 June 2027](https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service/WDQS_backend_update). Provisional limits are about 18 queries at once and 240 requests a minute.
- [Addresses and changes](https://www.wikidata.org/wiki/Wikidata:SPARQL_query_service/WDQS_backend_update/Migrate): `query.wikidata.org` becomes `query-next.wikidata.org`. The label service still works. The MediaWiki API service (`wikibase:mwapi`) does not, and dates are parsed more strictly.
- Measured: old, new and the University of Freiburg's [qlever.dev](https://qlever.dev/wikidata) all returned the same pasta count (369) in 0.2 s, 1.4 s and 10.2 s. The largest class query (307,792 tools) took about half a minute on the new one.
- Wikidata's [data access page](https://www.wikidata.org/wiki/Wikidata:Data_access) advises SPARQL when you know the shape of the data you want, dumps for very large results, and the Action API for small batches (up to 50 items a request).
- [JSON is the recommended dump format](https://www.wikidata.org/wiki/Wikidata:Database_download), made weekly. [Current sizes](https://dumps.wikimedia.org/wikidatawiki/entities/) (Measured, December 2026): 157.9 GB gzip or 104.4 GB bzip2 for JSON; 43.9 GB bzip2 for the simplified "truthy" set. WDumper can make smaller custom dumps.
- Wikipedia and Wiktionary APIs have [new limits in 2026](https://www.mediawiki.org/wiki/Wikimedia_APIs/Rate_limits): 10 requests a minute for unidentified clients, 200 with a compliant User-Agent. Measured: my generic User-Agent met repeated 429 replies even at one request every 6.5 seconds, with waits of 11 to 45 seconds. A real build script should identify itself as the policy asks.

### Inferences
- Save each query result with its date and the Wikidata IDs. Lists can then be re-checked later, and aliases refreshed, without matching names again.
- Wikidata's CC0 is the simplest licence to ship. Text or lists copied from Wikipedia, Wiktionary, DBpedia or ConceptNet carry share-alike terms. Whether single names and plain facts fall under them is a legal question I did not resolve; keep a source per entry and add a credits page.

### Gaps
- The query timeout for the new service was not stated on the pages read.

## Recommended way to build and verify lists

### Takeaway
Gather widely, match to Wikidata IDs, accept on agreement, and send the rest to review.

### Cited Findings
- The figures behind each step are in the sections above.

### Inferences
1. Candidates: parse the Wikipedia "List of" page, add the Wiktionary category tree, WordNet kinds, and the Wikidata class limited to English Wikipedia pages.
2. Match every name to a Wikidata ID, which merges spellings and brings aliases. Look existing names up directly rather than relying on class membership, since Toolbox and Moonwalk exist but sit outside the expected class.
3. Accept names in two or more sources for natural classes (instruments, dances, breeds, taxa). For loose classes (tools, furniture, sports) treat agreement only as a ranking.
4. Drop aliases that also name another item in the same list or a clashing item elsewhere.
5. Take facts from Wikidata only for the strong twists above. Treat absence as unknown, and mark contested ones with `?`.
6. First jobs for the existing 34 lists: the entries found in no source (furniture 102, dances 183, tools 56, pasta 30, sports 29, instruments 9), then the disagreements in the facts table.

### Gaps
- The other 27 lists were not cross-checked in full; only cheeses, desserts, dogs and animals had facts tested.
