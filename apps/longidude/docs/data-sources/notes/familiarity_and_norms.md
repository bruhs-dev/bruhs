# Familiarity signals and category production norms

Researched and measured 2026-12-22. **[M]** = measured here on the game's own lists. **[R]** = read in the linked source. **[S]** = seen only in a search result summary, not opened. Nothing here is legal advice.

Test set [M]: 34 lists, 18,003 entries, 28,080 names, 4,185 entries starred (23%). 46% of primary names have more than one word (8,335).

## 1. Which signal is best, and how should they be combined?

### Takeaway
Use the Brysbaert, Martínez and Reviriego GPT-4 familiarity list as the main signal (CC BY 4.0, 417,118 words and phrases) and Wikidata QRank for named things (CC0). Neither can replace the stars unaided: the best automatic blend matches them 82% of the time. Use the signals to rank, fill and audit, and rate the entries nobody has scored with a new in-category model rating.

### Cited findings (all [M] unless marked)

Agreement with the stars, scored on each entry's primary name. AUC is the chance that a starred entry outranks an unstarred one (0.5 is a coin toss). "AUC all" and kappa treat a missing entry as unknown. The cut-offs were tuned on the same stars, so read them as best case.

| Signal | Covers all entries | Covers starred | AUC where covered | AUC all | Best single cut | Precision | Recall | Kappa |
|---|---|---|---|---|---|---|---|---|
| GPT-4 familiarity (1 to 7) | 58% | 87% | 0.80 | 0.81 | 4.3 | 0.57 | 0.66 | 0.49 |
| QRank, direct and redirect titles only | 78% | 84% | 0.77 | 0.71 | about 295,000 | 0.52 | 0.48 | 0.35 |
| QRank after fixing disambiguation pages | 84% | 89% | 0.78 | 0.73 | about 290,000 | 0.52 | 0.52 | 0.37 |
| Wikidata sitelinks (direct titles only) | 59% | 68% | 0.75 | 0.65 | 53 | 0.50 | 0.42 | 0.31 |
| Word prevalence (share who know it) | 23% | 44% | 0.72 | 0.65 | 0.83 | 0.56 | 0.38 | 0.33 |
| wordfreq Zipf, exact single word | 42% | 63% | 0.78 | 0.70 | 2.5 | 0.54 | 0.50 | 0.38 |
| wordfreq Zipf, any phrase | 100% | 100% | 0.69 | 0.69 | 2.9 | 0.34 | 0.70 | 0.21 |
| Mean of GPT and QRank percentile within list | 100% | 100% | 0.84 | 0.84 | 0.59 | 0.62 | 0.60 | 0.50 |
| Logistic model, tested on lists it had not seen | 100% | 100% | 0.86 | 0.86 | n/a | 0.60 | 0.70 | 0.53 |

- Sources of the signals: [GPT familiarity](https://osf.io/c2yef/), [QRank](https://qrank.toolforge.org/), [word prevalence](https://osf.io/g4xrt/), [wordfreq](https://github.com/rspeer/wordfreq).
- **Multi-word names are the dividing line.** Word prevalence holds no entry with a space, so it covers 0 of 8,335 multi-word primary names. GPT familiarity covers 41% of all of them and 67% of the starred ones. wordfreq gives a number for any phrase by combining its words, but it is nearly useless there (AUC 0.61).
- **GPT familiarity tracks what people really know.** On 4,182 primary names that also have human prevalence, Spearman = 0.90, and it separates words at least 80% of people know from the rest with AUC 0.98 (93% accuracy at a cut of 3.15). Share of names that 80% or more of people know, by GPT score:

| GPT score | Names | Median share who know it | Known by 80%+ |
|---|---|---|---|
| under 2 | 250 | 21% | 0% |
| 2 to 2.5 | 426 | 40% | 1% |
| 2.5 to 3 | 398 | 59% | 13% |
| 3 to 3.5 | 371 | 82% | 56% |
| 3.5 to 4 | 171 | 89% | 75% |
| 4 to 5 | 453 | 93% | 91% |
| 5 to 6 | 802 | 98% | 99% |
| 6 to 7 | 1,311 | 99% | 100% |

- The authors' group uses the same line: words under 3.5 are unlikely to be known to 90% of student participants [R] — [German follow-up paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC12785658/).
- **The two main signals fail in opposite places.** QRank wins on films (AUC 0.86 against 0.67), islands (0.91 against 0.74), gods (0.91 against 0.84), capitals (0.88 against 0.81) and dog breeds (0.94 against 0.90). GPT wins on everyday things: furniture (0.84 against 0.62), body parts (0.89 against 0.62), clothes (0.87 against 0.67), colours (0.77 against 0.56).
- **One global cut does not work.** The best QRank cut runs from about 7,000 (furniture) to 2.8 million (countries); the best GPT cut runs from 2.0 (gods, pasta) to 6.3 (buildings). Rank within a list instead.
- **For picking fair example answers, the blend is usable.** The top 10 by mean rank are starred 82% of the time on average over the 34 lists (GPT alone 81%, QRank alone 65%). Weak lists: dances 3/10, colours, games and shapes 5/10, body 6/10. A stricter filter, GPT at least 5 and QRank at least 400,000, is 76% precise but finds only 28% of starred entries.

| List | Entries | Starred | GPT cover | GPT AUC | GPT cut | GPT kappa | QRank cover | QRank AUC | QRank cut | QRank kappa | Mean-rank AUC | Top 10 by mean rank starred |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| animals | 1477 | 337 | 0.90 | 0.93 | 5.0 | 0.66 | 0.88 | 0.80 | 491,000 | 0.47 | 0.92 | 8/10 |
| body | 377 | 131 | 0.90 | 0.89 | 6.0 | 0.61 | 0.85 | 0.62 | 221,000 | 0.23 | 0.82 | 6/10 |
| buildings | 678 | 167 | 0.81 | 0.86 | 6.3 | 0.49 | 0.85 | 0.72 | 109,000 | 0.32 | 0.86 | 10/10 |
| capitals | 209 | 93 | 0.77 | 0.81 | 3.2 | 0.71 | 0.97 | 0.88 | 855,000 | 0.67 | 0.90 | 10/10 |
| cars | 418 | 52 | 0.63 | 0.88 | 4.3 | 0.48 | 0.86 | 0.89 | 695,000 | 0.62 | 0.93 | 7/10 |
| cheeses | 495 | 44 | 0.30 | 0.91 | 3.0 | 0.60 | 0.84 | 0.86 | 185,000 | 0.45 | 0.93 | 8/10 |
| clothes | 572 | 139 | 0.79 | 0.87 | 6.1 | 0.57 | 0.83 | 0.67 | 110,000 | 0.24 | 0.85 | 9/10 |
| colors | 791 | 153 | 0.61 | 0.77 | 5.0 | 0.38 | 0.53 | 0.56 | 119,000 | 0.09 | 0.71 | 5/10 |
| countries | 197 | 142 | 0.83 | 0.85 | 4.8 | 0.59 | 0.99 | 0.78 | 2,793,000 | 0.41 | 0.86 | 10/10 |
| dances | 727 | 124 | 0.41 | 0.79 | 2.7 | 0.47 | 0.75 | 0.72 | 113,000 | 0.42 | 0.84 | 3/10 |
| desserts | 773 | 226 | 0.41 | 0.78 | 3.0 | 0.52 | 0.78 | 0.69 | 171,000 | 0.36 | 0.79 | 7/10 |
| dinosaurs | 387 | 17 | 0.17 | 0.96 | 2.1 | 0.84 | 0.99 | 1.00 | 316,000 | 0.82 | 0.99 | 10/10 |
| dogs | 393 | 60 | 0.30 | 0.90 | 3.5 | 0.71 | 0.98 | 0.94 | 451,000 | 0.62 | 0.97 | 10/10 |
| drinks | 936 | 283 | 0.53 | 0.76 | 4.4 | 0.51 | 0.81 | 0.69 | 205,000 | 0.32 | 0.78 | 7/10 |
| elements | 118 | 47 | 0.94 | 0.94 | 3.2 | 0.86 | 0.99 | 0.89 | 594,000 | 0.73 | 0.93 | 10/10 |
| films | 188 | 92 | 0.23 | 0.67 | 2.2 | 0.35 | 0.94 | 0.86 | 366,000 | 0.71 | 0.92 | 9/10 |
| fish | 668 | 194 | 0.56 | 0.84 | 2.6 | 0.54 | 0.82 | 0.71 | 145,000 | 0.41 | 0.85 | 9/10 |
| flowers | 714 | 164 | 0.74 | 0.82 | 3.0 | 0.49 | 0.71 | 0.66 | 200,000 | 0.36 | 0.81 | 7/10 |
| fruits | 320 | 53 | 0.54 | 0.95 | 4.8 | 0.73 | 0.80 | 0.86 | 597,000 | 0.49 | 0.95 | 9/10 |
| furniture | 352 | 96 | 0.58 | 0.84 | 6.0 | 0.59 | 0.63 | 0.62 | 7,000 | 0.19 | 0.81 | 7/10 |
| games | 750 | 144 | 0.49 | 0.68 | 2.7 | 0.27 | 0.86 | 0.71 | 92,000 | 0.25 | 0.74 | 5/10 |
| gods | 694 | 138 | 0.56 | 0.84 | 2.0 | 0.54 | 0.97 | 0.91 | 263,000 | 0.58 | 0.92 | 10/10 |
| instruments | 425 | 68 | 0.55 | 0.92 | 3.1 | 0.61 | 0.97 | 0.89 | 265,000 | 0.58 | 0.95 | 9/10 |
| islands | 1191 | 176 | 0.29 | 0.74 | 3.1 | 0.51 | 0.93 | 0.91 | 670,000 | 0.61 | 0.90 | 10/10 |
| languages | 616 | 118 | 0.62 | 0.94 | 3.0 | 0.69 | 0.99 | 0.92 | 367,000 | 0.65 | 0.96 | 10/10 |
| pasta | 246 | 53 | 0.21 | 0.79 | 2.0 | 0.65 | 0.58 | 0.81 | 58,000 | 0.48 | 0.87 | 8/10 |
| shapes | 272 | 57 | 0.61 | 0.78 | 5.0 | 0.37 | 0.81 | 0.71 | 220,000 | 0.34 | 0.79 | 5/10 |
| spices | 341 | 122 | 0.48 | 0.77 | 3.0 | 0.57 | 0.73 | 0.68 | 235,000 | 0.37 | 0.77 | 10/10 |
| sports | 571 | 122 | 0.59 | 0.90 | 5.8 | 0.62 | 0.93 | 0.81 | 305,000 | 0.44 | 0.92 | 8/10 |
| states | 50 | 41 | 0.86 | 0.89 | 6.2 | 0.65 | 0.94 | 0.84 | 1,288,000 | 0.58 | 0.95 | 10/10 |
| tools | 484 | 107 | 0.68 | 0.87 | 4.8 | 0.55 | 0.75 | 0.74 | 71,000 | 0.40 | 0.87 | 8/10 |
| trees | 612 | 168 | 0.65 | 0.89 | 3.0 | 0.61 | 0.87 | 0.72 | 256,000 | 0.42 | 0.86 | 9/10 |
| vegetables | 340 | 59 | 0.64 | 0.93 | 5.0 | 0.60 | 0.80 | 0.79 | 493,000 | 0.44 | 0.92 | 8/10 |
| vehicles | 621 | 198 | 0.74 | 0.87 | 5.0 | 0.60 | 0.82 | 0.70 | 158,000 | 0.34 | 0.85 | 9/10 |
- **Google Books Ngram fixes phrase coverage.** Tested through the public viewer on three lists (mean yearly share, 2015 to 2022, English, any case): 94% of desserts, 93% of furniture and 95% of tools have a non-zero value, and AUC on multi-word names is 0.81, 0.80 and 0.75. GPT on the same names covers 33%, 48% and 53%. A cut near 3 in 100 million (10^-7.5) agrees best for desserts and furniture — [Ngram Viewer](https://books.google.com/ngrams), [raw data](https://storage.googleapis.com/books/ngrams/books/datasetsv3.html).

**Instructive disagreements**
- Missing from GPT list though starred: Kuala Lumpur, Abu Dhabi, New Jersey, Costa Rica, Shiba Inu, Connect Four, Candy Land, 101 Dalmatians, Bananagrams, Pickleball. Proper names, brands and newer phrases are the hole.
- GPT score too low for names: Quetzalcoatl 1.97, Thoth 2.03, Hephaestus 2.05, Persephone 2.32. QRank puts Quetzalcoatl near 900,000.
- Right word, wrong sense (the biggest risk): Comma (a butterfly) 7.0, Son (a dance) 7.0, Settle (a bench) 6.9, Penguin (a dance, a biscuit) 6.98, Malé 7.0 (read as "male"). QRank has the same fault when the title goes to the common sense: Penguin the dance gets the bird's views.
- "Known" is not "in the category": Ant, Tomato (as a fruit), Bird and Fish score 7.0 and are unstarred.
- 14% of primary names land on a Wikipedia disambiguation page, 6% have no page and 2% redirect to a section. Languages are worst (62% ambiguous: "French" needs "French language"). Trying suffixes such as "(film)", "(mythology)" or " language" rescued 987 of 2,473.

**The stars are themselves uneven**
- Of starred primary names with prevalence data, 91% are known by at least 70% of people, but 77 are known by under half: Wrasse 16%, Killifish 21%, Toadflax 21%, Kapok 25%, Coreopsis 28%, Cichlid 30%, Hackberry 35%, Damson 37%, Durian 44%, Tagliatelle 49%. Fish and flowers are the most generous of the larger lists: 39% and 36% of starred entries that have data fall under 70% (taking each entry's best-known name).
- In the other direction, 1,021 unstarred entries have a name at least 97% of people know. Many are deliberate (wrong sense, or "is it really furniture?"), some look like slips: Ant, Shears, Croissant, Sweatshirt, Fiddle, Avocado.
- Prevalence is about recognising a spelled word, not the thing: Courgette scores 45% overall, so British and American columns should be read separately. The file has both.

### Inferences
Recommended method:
1. **Match on sense first.** Store a Wikidata ID per entry. Every wrong-sense error above comes from matching on text.
2. **Score each entry on three signals**, as a percentile within its list: GPT familiarity; QRank by Wikidata ID; Google Ngram share for phrases. Weight GPT and Ngram higher on everyday lists, QRank higher on named-thing lists (films, islands, gods, capitals, dogs, cars, dinosaurs).
3. **Rate the gaps yourself.** About 42% of primary names have no GPT score. Ask a current model a question with the category in it ("What share of US and UK adults would recognise 'Settle' as a piece of furniture?"). This fixes sense and coverage together. Check it first against the category norms below and roughly 300 entries judged by people.
4. **Split "known" in two.** *Recognised* ("most people have heard of it") is what GPT, prevalence and QRank measure. *Comes to mind* (what people type) is what production norms measure. Fair examples need the first; difficulty and scoring need the second.
5. **Keep stars as an override.** Auto-star when GPT is at least 5 and QRank agrees, auto-reject when GPT is under 2.5 and QRank is low, and send only the disagreements to a person.
6. **Start logging answers.** Within weeks the game's own answer counts will beat every dataset here for "comes to mind", with no licence question. Do not weight scores by an outside signal before then.
- Accuracy against the stars will not reach much above 85%, since the stars mix two ideas of "known" and vary by list. Judge a new signal against norms or player data, not the stars alone.

### Gaps
- The in-category model rating in step 3 was not run, so its accuracy is unmeasured.
- Ngram was tested on 3 lists only. The viewer's JSON address is unofficial; the supported route is the raw files, which are very large for 2 to 5 word phrases.
- No in-place check that every direct Wikipedia title is the right sense, so QRank's true agreement may be higher once senses are fixed.

## 2. Category production norms: what do people name?

### Takeaway
Banks and Connell (UK, 117 categories) is the best dataset to use: current, spoken 60-second answers, CC BY 4.0, direct CSV. Its weakness is size, about 20 people per category. The 2026 Australian norms are 50 times bigger per category but cover only 10 categories. No public set covers most of the 34 lists.

### Cited findings

| Dataset | Categories | People | Responses | Country | Licence | Get it |
|---|---|---|---|---|---|---|
| **Banks & Connell 2023** | 117 (67 concrete, 50 abstract) [R] | 60 in all; about 20 per category [M] | 17,707 answer rows; 5,475 category-member pairs, 2,445 named by 2 or more [M] | UK, one university, mean age 21.7 [R] | CC BY 4.0 on the OSF project [M] | [OSF jgcu6](https://osf.io/jgcu6/), [item CSV, 412 KB](https://osf.io/download/nz38s/), [answer CSV, 1.3 MB](https://osf.io/download/7rhy6/) |
| **Zheng et al. 2026, Australian** | 10 [R] | 1,011, aged 18 to 85; 779 to 988 per category [R] | 5.8 to 11.5 per person per category; 113 to 376 different answers each [R] | Australia [R] | Article CC BY 4.0 [R]; data licence not checked | [Paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC12798662/), [OSF 3s6ym](https://osf.io/3s6ym/overview?view_only=7a2df81bb5944406b161902d92b58b77) |
| Castro, Curley & Hertzog 2021 | 70 [R] | 246 in three age groups [R] | 30 seconds typed [R] | US [R] | No open licence found; not open access [R] | Paper gives [a Georgia Tech address](https://pmc.ncbi.nlm.nih.gov/articles/PMC7937767/) that now serves an unrelated site's block page [M]: do not use it |
| Van Overschelde, Rawson & Dunlosky 2004 | 70 [R] | 633 to 710 per category [R] | 30 seconds [R] | US [R] | No open licence found (journal article) | [doi 10.1016/j.jml.2003.10.002](https://doi.org/10.1016/j.jml.2003.10.002) |
| Battig & Montague 1969 | 56 [R] | 442 students [R] | 30 seconds [R] | US [R] | No open licence found | Journal article; summarised in [Castro et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC7937767/) |
| Kantner & Lindsay 2014 | 57 [R] | Undergraduates, count not extracted | First 4 answers only [R] | Canada [R] | Not stated | [Paper](https://onlineacademiccommunity.uvic.ca/lindsaylab/wp-content/uploads/sites/4861/2020/08/Kantner-and-Lindsay-2014-Canadian-Category-Norms.pdf) |
| SNAFU sample | 6 (animals, foods, fruits, supermarket items, tools, vegetables) [M] | 82; only 12 to 82 per category [M] | 24,572 [R], confirmed [M] | US lab data | **No licence file** on the repository [M] | [GitHub CSV](https://github.com/AusterweilLab/snafu-py/blob/master/fluency_data/snafu_sample.csv) |
| Semantigories | 6 (animals, occupations, beach, classroom, late excuses, burning home) [R] | "1200+" [R] | Not stated | Online [R] | Not checked | [About page](https://semantigories.research.bowdoin.edu/about), [OSF swcdm](https://osf.io/swcdm/overview) |

- Which of the game's lists each covers: Banks and Connell has animal (plus bird, insect, snake, farm animal and others), breed of dog, body part, building, clothing, colour, alcoholic drink, chemical element, fish, flower, fruit, furniture, musical instrument, shape, spice, herb, sport, tool, tree, vegetable, vehicle and boat: 20 of the 34 lists [M] — [category file](https://osf.io/download/tr9hz/).
- The Australian set has animal, bird, fruit, sport, clothing, flower, furniture, vehicle, musical instrument and precious stone [R] — [paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC12798662/).
- The 70 US categories add country, state, dance, type of car and non-alcoholic drink [R] — [Castro et al., Table 2](https://pmc.ncbi.nlm.nih.gov/articles/PMC7937767/).
- Not in any set found: capitals, cheeses, desserts, dinosaurs, films, games, gods, islands, languages, pasta.
- Norms move with place and time. Australian against UK rank correlations run from 0.43 (birds) and 0.55 (clothing) to 0.92 (precious stones) [R] — [Zheng et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC12798662/). UK people put football, rugby and tennis first for sport; US people put American football, baseball and basketball [R] — [Banks & Connell](https://pmc.ncbi.nlm.nih.gov/articles/PMC10126059/).

**Tested against the lists [M]**
- Stars agree well with what people name first. Of 406 entries named by 25% or more of UK participants, 97% are starred; at 10% or more, 91% of 805. Among US norms carried in Banks and Connell's comparison file, 97.5% of 319 entries named by 5% or more are starred, though that file holds only members the UK group also named.
- The reverse does not hold. Only 41% of starred entries in those lists were named by even one UK participant, and 27% by two or more. "Known" is a far wider set than "comes to mind".
- As a stand-in for production, GPT rank within a list predicts "named by 10% or more" with AUC 0.91 on 12 lists, against 0.78 for QRank and 0.90 for their mean. The star itself gets 0.85, but a yes/no flag is at a disadvantage on this measure.
- How *often* a member is named is only weakly predicted once it has been named at all: Spearman 0.47 for GPT, 0.37 for prevalence.
- Named by 10% or more in the UK but unstarred: Ant 50%, Tomato (fruit) 50%, Green pepper 50%, Blue tit 45%, Lamp 40%, Swede 30%, Shears 30%, Grass snake 25%, Boron 25%, Terrace 20%, Korfball 20%, Cornet 20%.
- **The lists are close to complete.** For most categories at least 90% of members named by two or more people are already accepted. After ignoring plurals my matcher missed, the real gaps are few: sheepdog and spaniel as bare words, caravan as a dwelling, rug, carpet, television, clock and vase as living room furniture, nails and screws as tools, lawnmower, conifer. Some may already be handled as explained wrong answers.

### Inferences
- Use Banks and Connell for two jobs: a sanity check that every member named by 3 or more people is accepted or explained, and a yardstick for choosing a familiarity signal.
- With 20 people per category, one person is 5%. Treat values under 15% as noise.
- Do not ship Van Overschelde numbers, even the copy inside the Banks and Connell files: that project's CC BY label may not cover another publisher's data.

### Gaps
- I found no open 2024 to 2026 set with many everyday categories and thousands of people. The nearest are the 2026 Australian set and Semantigories.
- The OSF interface failed for the rest of the session after my first queries, so the Australian and Semantigories data files and their licences were not opened.
- McEvoy & Nelson 1982 and Hampton & Gardiner 1983 appear in the literature but have no open download that I found.

## 3. Word prevalence, familiarity and frequency datasets

### Takeaway
Only the GPT familiarity list combines scale, phrases and a commercial-friendly licence. Word prevalence is the best human measure but its files carry a **non-commercial** licence.

### Cited findings

| Dataset | Size | Licence | Fit for a paid product | Link |
|---|---|---|---|---|
| **GPT-4 familiarity, English** (Brysbaert, Martínez & Reviriego) | 417,118 entries: 263,780 words, 112,870 phrases, 40,468 hyphenated [M]; cleaned list of 146,892 [M] | CC BY 4.0 on OSF [M] | **Yes, with credit** | [OSF c2yef](https://osf.io/c2yef/), [full xlsx, 20 MB](https://osf.io/download/qazjk/), [clean xlsx, 7 MB](https://osf.io/download/bafpv/) |
| **Word prevalence** (Brysbaert et al. 2019) | 61,855 words with share known, mean 388 answers each, separate UK and US columns [M] | **CC BY-NC-SA 4.0** in its licence file [M] | **No**, without permission | [OSF g4xrt](https://osf.io/g4xrt/), [xlsx](https://osf.io/download/nbu9e/), [licence](https://osf.io/download/z7fgj/) |
| wordfreq | English among many languages | Code Apache 2.0; data CC BY-SA 4.0; credit to SUBTLEX authors required [R] | Yes, but share-alike may reach shipped derived data | [NOTICE](https://github.com/rspeer/wordfreq/blob/master/NOTICE.md) |
| SUBTLEX-US and UK | Subtitle word counts | No licence found. wordfreq holds e-mail permission from Brysbaert for "any purpose, not just for academic use", with credit [R] | Use through wordfreq, or ask | [NOTICE](https://github.com/rspeer/wordfreq/blob/master/NOTICE.md) |
| Google Books Ngram (2020 release) | Words and phrases up to 5 words | CC BY 3.0 [R] | **Yes, with credit** | [Data page](https://storage.googleapis.com/books/ngrams/books/datasetsv3.html) |
| Glasgow Norms | 5,553 words, 9 scales, about 33 people per word [S] | Article CC BY 4.0; data is its supplement [R] | Likely yes; small | [Paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC6538586/) |
| Kuperman age of acquisition 2012 | 30,121 words [S] | No clear licence found | Unclear | See the extension below |
| 2025 extension of Kuperman | 790,024 new human estimates for 11,074 words, plus model estimates for all well-known words [R] | Article CC BY 4.0; data "used freely for research and education" [R] | Ask first | [Paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC12500800/) |
| Muraki et al. phrase concreteness | 62,889 phrases [S] | CC BY 4.0 on OSF [M] | Yes, but it rates concreteness, not familiarity | [OSF ksypa](https://osf.io/ksypa/) |
| THINGS and THINGSplus | 1,854 object concepts, 53 categories with typicality ratings [R] | OSF licence "Other" [M]; original images academic only, one free image per concept [R] | Unclear for the ratings | [OSF jum2f](https://osf.io/jum2f/), [site](https://things-initiative.org/) |
| German GPT norms 2026 | 928,000 word forms | Research only, "not for commercial purposes" [R] | No | [Paper](https://pmc.ncbi.nlm.nih.gov/articles/PMC12785658/) |

- The GPT paper reports strong correlation with human familiarity ratings, better prediction of word recognition than the best frequency counts, and that it also works for phrases [R, abstract] — [doi 10.3758/s13428-024-02561-7](https://doi.org/10.3758/s13428-024-02561-7).
- A 2025 guide from the same group puts numbers on it: against 2,545 shared words, model ratings correlate with human ones at Spearman 0.79 (MRC) and 0.82 (Glasgow). Fine-tuning on human ratings adds about 0.09, after which the model agrees with people better than the two human datasets agree with each other [R] — [arXiv 2509.14405](https://arxiv.org/pdf/2509.14405v1).
- Word prevalence comes from an online yes/no vocabulary test taken by over 220,000 people [S] — [paper](https://link.springer.com/article/10.3758/s13428-018-1077-9).
- wordfreq is frozen. Its author says it will not be updated, since the data is a snapshot up to 2021 and the web is now full of generated text [S] — [SUNSET note](https://github.com/rspeer/wordfreq/blob/master/SUNSET.md). For this game's vocabulary, frozen is fine.
- THINGS words are too easy to be a familiarity scale: the median share known is 100% and the lowest 85%. It covers 6% of primary names and 17% of starred ones [M] — [concept file](https://osf.io/download/5uvc2/).

### Inferences
- Prevalence can guide private research. Do not copy its values, or flags computed from them, into a paid game without written permission.
- Rating the missing names with a model avoids third-party data licences; check that model provider's own terms.

### Gaps
- No open dataset of human familiarity or share-known ratings for a large number of phrases was found. Human phrase norms cover hundreds of idioms, not tens of thousands of nouns.
- Muraki's files were not opened, so whether they hold a "don't know" count is unconfirmed.
- The exact correlations inside the main GPT familiarity paper were not read, only its abstract.

## 4. Popularity proxies for named things

### Takeaway
QRank is the practical choice: one CC0 file of page views per Wikidata ID, refreshed regularly. The evidence that page views track what people know is thin in the literature but clear in this test for named things, and poor for household objects.

### Cited findings
- **QRank**: 34,421,838 ranked items, 126 MB compressed, file dated 2026-12-20 [M]; CC0 [R] — [download](https://qrank.toolforge.org/download/qrank.csv.gz), [site](https://qrank.toolforge.org/). It sums views over all Wikimedia projects and languages for the 52 latest complete weeks [R] — [design document](https://github.com/brawer/wikidata-qrank/blob/main/doc/design.md).
- **Page views API**: data is CC0; a User-Agent is required and one request at a time is advised [R] — [access policy](https://doc.wikimedia.org/generated-data-platform/aqs/analytics-api/documentation/access-policy.html).
- **New 2026 limits**: 10 requests a minute for clients with no identity, 200 for bots whose User-Agent gives contact details, 2,000 for established signed-in editors [R] — [rate limits](https://www.mediawiki.org/wiki/Wikimedia_APIs/Rate_limits). My anonymous test hit the lower limit [M]. At 50 titles a request, all 18,003 entries still take about 36 minutes.
- **Sitelinks** (how many Wikipedias have the page) are weaker than views: AUC 0.75 against 0.77 where covered, on fewer entries [M]. Wikidata is CC0 — [licensing](https://www.wikidata.org/wiki/Wikidata:Licensing).
- **Google Trends**: the official interface is an invitation-only alpha with a five-year window, and the form asks whether use is commercial [S] — [announcement](https://developers.google.com/search/blog/2025/07/trends-api), [apply](https://developers.google.com/search/apis/trends). Not practical for 18,000 names.

**Evidence that views track human knowledge**
- Page views are the usual stand-in for popularity in language model research, and they predict what models recall: PopQA uses 14,000 questions built this way [S] — [Mallen et al.](https://arxiv.org/pdf/2212.10511v3). That is evidence about models, not people.
- Against: a 2026 study of multiple-choice questions found that how common an answer is in text does not predict how hard people find it, apart from a very weak link for Wikipedia [S] — [arXiv 2602.17377](https://arxiv.org/pdf/2602.17377).
- For, from this test [M]: AUC against the stars of 1.00 for dinosaurs, 0.94 for dogs, 0.92 for languages, 0.91 for islands and gods, 0.89 for cars, 0.86 for films. Those stars are one author's judgement, not a survey.

### Inferences
- QRank counts every language, so it lifts names famous outside the English-speaking world. If examples feel foreign to players, switch to English Wikipedia views for the resolved pages.
- Views spike with news and new films. Average over several yearly files before setting a flag.

### Gaps
- I found no study that directly correlates page views with surveyed recognition of names. This is the least proven link in the method.
- English-only page views were not tested.

## 5. Licence fitness for a paid pass

### Takeaway
Ship on CC0 and CC BY sources: QRank, Wikidata, GPT familiarity, Banks and Connell, Google Ngram. Keep word prevalence and the older US norms out of the product.

### Cited findings
- **Clear to use**: QRank and Wikidata (CC0, no credit needed) — [QRank](https://qrank.toolforge.org/).
- **Clear with a credit line**: [GPT familiarity](https://osf.io/c2yef/) (CC BY 4.0), [Banks & Connell](https://osf.io/jgcu6/) (CC BY 4.0), [Google Ngram](https://storage.googleapis.com/books/ngrams/books/datasetsv3.html) (CC BY 3.0).
- **Share-alike**: [wordfreq](https://github.com/rspeer/wordfreq/blob/master/NOTICE.md) data (CC BY-SA 4.0). It adds little here, so it can be left out.
- **Not for commercial use**: [word prevalence](https://osf.io/download/z7fgj/) (CC BY-NC-SA 4.0), [German GPT norms](https://pmc.ncbi.nlm.nih.gov/articles/PMC12785658/).
- **No licence, so no permission by default**: [SNAFU sample](https://github.com/AusterweilLab/snafu-py). Castro 2021, Van Overschelde 2004 and Battig & Montague 1969 had no open licence that I could find.
- **Check before use**: Australian data files, Semantigories, THINGSplus ratings, Kuperman and its extension.

### Inferences
- A credits page naming each CC BY source, with its link and a note that values were changed, should cover the shippable set.
- The sibling set [OSF k5a4x](https://osf.io/k5a4x/) holds the same clean familiarity file with no licence shown. Take it from c2yef, where CC BY 4.0 is stated.

### Gaps
- Whether a yes/no flag derived from a licensed number counts as adapted material is a legal question that was not resolved.

## 6. Test files kept
Under `norms/`:
- `out/signals_by_entry.csv`: all 18,003 entries with star, GPT score, prevalence, Zipf, log10 QRank, sitelinks, Wikipedia match type and mean rank
- `out/table.md`, `out/combine.txt`, `out/wikieval.txt`: results
- `scripts/`: the code that made them. The Python packages were deleted to stay within the size limit
- `dl/`: source files, 214 MB in total
