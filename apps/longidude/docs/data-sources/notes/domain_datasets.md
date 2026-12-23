# Domain-specific datasets for a "Name an X" word game (checked 2026-12-22)

How to read this.
- **Measured** = I downloaded the file or called the API on 2026-12-22 and counted it. **Read** = taken from a page, not tested.
- **Coverage** = share of the game's current list (all / "known", the starred names) whose name or alias equals a name in the dataset, after lowercasing, dropping hyphens and brackets, and crude de-pluralising. It is a rough lower bound: real matches with different spelling are missed. It measures *names*, not facts.
- "OK" means the licence allows commercial use. This is a reading of the licence text, not legal advice.

## 1. Best pick per category (summary table)

### Takeaway
No single source covers everything, but almost every category has a CC0, public-domain or CC BY pick. The strongest finds: ITIS (living things, CC0), Vertebrate Breed Ontology (dogs, cats, horses, CC BY), Paleobiology Database (dinosaurs, CC BY), MusicBrainz instruments (CC0), UBERON (body, CC BY), PubChem (elements) and Getty AAT (objects), which **changed from ODC-By to CC0 in December 2026**. The weak spots are food (desserts, cocktails, pasta), games, and tools facts: there Wikidata plus hand checking is still needed.

### Cited Findings

| Category | Best pick | Licence | Format, size | Coverage of current list, all / known (measured) | Facts it can check | Catch | Runner-up |
|---|---|---|---|---|---|---|---|
| Animals (all) | [ITIS](https://www.itis.gov/citation.html) | CC0 | MySQL dump, 58 MB; 118,473 English names | 77% / 80%; 86% / 92% if the last word also counts ("bald eagle" gives "eagle") | bird, insect, marsupial, shark, reptile, by hierarchy | No "can fly" or "has horns" | [Open English WordNet 2026](https://raw.githubusercontent.com/globalwordnet/english-wordnet/main/LICENSE.md), CC BY, 78% / 99%, best for plain words |
| Birds | [IOC World Bird List 15.2](https://www.worldbirdnames.org/new/) | CC BY 3.0 | XLSX, 2.1 MB; 11,227 species | Names present; list words are generic | order, family, breeding region, extinct | Final version; authors point users to AviList | [AviList v2025](https://avilist.org/), CC BY 4.0 (read via search; site blocked me) |
| Mammals | [Mammal Diversity Database](https://zenodo.org/api/records?q=conceptrecid:4139722&size=1&sort=mostrecent) | CC BY 4.0 | CSV, 9 MB; 6,904 species | Clean common names plus alternates | marsupial (433), continent, countries, extinct, domestic, IUCN status | Species names, not "cow" | ITIS |
| Fish | ITIS | CC0 | As above; about 11,000 fish names | 81% / 92% | shark, ray, skate, flatfish by taxonomy | No fresh/salt water field used | Wikidata. **Not FishBase: non-commercial** |
| Trees | [USDA PLANTS](https://api.gbif.org/v1/dataset/705922f7-5ba5-49ab-a75d-722e3090e690) | CC0 | One text file, 7 MB; 43,776 rows with a common name | 73% / 84% (ITIS 77% / 90%) | plant family, so conifer; US states (site) | US plants only; no "native to Britain" | ITIS for names; [WCVP, Kew](https://api.gbif.org/v1/dataset/f382f0ce-323a-4091-bb9f-add557f3a9a2), CC BY 4.0, for native range |
| Flowers | USDA PLANTS | CC0 | As above | 67% / 82% | daisy family, other families | Garden names missing (azalea, chrysanthemum) | ITIS 69% / 86% |
| Dinosaurs | [Paleobiology Database](https://creativecommons.org/2013/12/19/paleobiology-database-now-cc-by/) | CC BY 4.0 | CSV API; 1,778 valid non-bird genera | 97% / 100% | diet, first and last age, family, region by occurrences | Age ranges are over-wide (see below) | Wikidata |
| Dog breeds | [Vertebrate Breed Ontology](https://github.com/monarch-initiative/vertebrate-breed-ontology) | CC BY 4.0 | JSON/OBO, 41 MB; 1,582 dogs | 98% / 100%, with synonyms | Names, aliases, recognition status, FCI number | **No terrier/toy/herding groups; country on only 109 of 1,582** | Wikidata for country; the AKC group itself must be hand-checked |
| Cat breeds | Vertebrate Breed Ontology | CC BY 4.0 | 314 cats | Not a current list | Names, aliases | No country at all | Wikidata: 105 breeds, 82 with origin |
| Horse breeds | Vertebrate Breed Ontology | CC BY 4.0 | 2,031 horses | Not a current list | Country for 1,621 | Far more than people know | Wikidata: 377, 374 with origin |
| Fruits, vegetables | [Open Food Facts taxonomies](https://world.openfoodfacts.org/data) | ODbL (share-alike) | Text files on GitHub, 2 MB | Fruit 48% / 98%; veg 73% / 100% | Parent class only | Share-alike; plural and packaged forms. **Use it to check, do not copy it** | ITIS/USDA PLANTS for the plant family, CC0; [USDA FoodData Central](https://fdc.nal.usda.gov/api-guide/), CC0 |
| Herbs and spices | Wikidata + USDA PLANTS (mint family) | CC0 | API | Wikidata 27% / 47%; OFF 53% / 80% | Family | No clean list of spice mixes | Open Food Facts, ODbL |
| Cheeses | Wikidata | CC0 | 1,349 items | 58% / 75% | Country for 124 of 152 better-known ones | Milk type patchy | [EU eAmbrosia register](https://webgate.ec.europa.eu/eambrosia-api/api/v1/geographical-indications), CC BY 4.0: 273 registered cheeses with country, 20% / 22% |
| Pasta | Wikidata | CC0 | 304 items | 54% / 85% | Subclass (tube, ribbon, filled) partly | No authoritative open pasta source found | Open Food Facts 27% / 61% |
| Desserts | Wikidata | CC0 | 1,460 items | 31% / 43% | Ingredients for 212 of 293 | Weakest category | **USDA FNDDS** (CC0) for "contains chocolate": recipe ingredient lists, 12% / 30% |
| Drinks, cocktails | Wikidata | CC0 | About 30,600 items (noisy) | 79% / 91% | Cocktail ingredients: 124 of 158 | Class tree is loose | **USDA FNDDS** for caffeine and alcohol amounts |
| Countries, capitals | [GeoNames countryInfo](https://download.geonames.org/export/dump/readme.txt) + [CLDR names](https://www.unicode.org/license.txt) | CC BY 4.0; Unicode License v3 | 32 KB text; JSON | Capitals 99% / 100% (cities file) | Continent, capital, neighbours, population, currency, languages | Continent is GeoNames' choice, not UN | [mledoze/countries](https://github.com/mledoze/countries): landlocked and border fields, 100% / 100%, but **ODbL** and it wrongly flags Vatican City as a UN member |
| Islands | [GeoNames](https://www.geonames.org/export/), feature codes ISL/ISLS | CC BY 4.0 | One zip per country (Greece 1.7 MB) | Natural Earth 13% / 39%; GeoNames has 1,035 for Greece alone | Belongs to country X; population for some | Very long tail; some local-language names; no "Caribbean" flag | [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/), public domain, short clean list |
| Rivers, mountains | Natural Earth | Public domain | GeoJSON, 0.3 to 1.6 MB | Not current lists | Region; height for 711 elevation points; range or peak | Repeats and local names ("Al Furat") | GeoNames |
| US states | US government sources, or Wikidata | Public domain / CC0 | 50 rows | n/a | Borders, coast | Small enough to check by hand | GeoNames |
| Films (Disney/Pixar) | Wikidata | CC0 | 1,007 items | 83% / 98% | Year, studio, part of series | Studio values are inconsistent (see below) | None: **IMDb, TMDB and MovieLens all bar commercial use** |
| Instruments | [MusicBrainz instrument list](https://musicbrainz.org/doc/About/Data_License) | CC0 (core data) | JSON dump, 0.46 MB; 1,064 | 84% / 100% | String 352, wind 312, percussion 294, electronic 51, with aliases | "Brass" and "keyboard" need its subtype links | Wikidata; AAT is poor here (27 of 65 known) |
| Dances | Wikidata | CC0 | 3,452 items | 69% / 83% | Country for only 269 of 901 | Fad dances missing | OEWN 11% / 41% |
| Games | Wikidata | CC0 | 7,394 items | 62% / 68% | Class (board, card, dice) | Gaps: go, Scrabble, Yahtzee | None: **BoardGameGeek needs a commercial licence** |
| Sports | Wikidata | CC0 | 4,992 items | 78% / 92% | Olympic fact needs a hand check | Class tree is noisy | OEWN 16% / 45% |
| Gods | Wikidata | CC0 | 5,983 items | 85% / 97% | Pantheon for 584 of 1,125 better-known ones | "Sun god" facts patchy | None found |
| Languages | [Glottolog 5.4](https://glottolog.org/meta/downloads) | CC BY 4.0 | CSV zip, 0.6 MB | ISO 639-3: 83% / 93% | Family, countries, macro-area | "Official" and script not included | [ISO 639-3](https://iso639-3.sil.org/code_tables/download_tables): living/extinct flag, 7,928 rows; no re-publishing of the code set |
| Colors | [xkcd colour survey](https://xkcd.com/color/rgb.txt) | CC0 | 18 KB; about 950 names | 42% / 92% | Hex value, so "shade of red" can be computed | Some rude names to filter | [color-names](https://raw.githubusercontent.com/meodai/color-names/main/LICENSE), MIT, 32,007 names, 91% / 94%; too permissive as an answer list |
| Furniture, clothes, buildings, vehicles, tools | [Getty AAT](https://www.getty.edu/research-conservation/tools-databases/vocabularies/faqs/) | CC0 since Dec 2026 | SPARQL/JSON; bulk files promised | Furniture 60% / 88%; clothes 65% / 84%; buildings 65% / 93%; vehicles 50% / 70%; tools 68% / 88% | Hierarchy: seating, headgear, footwear, rail, watercraft, farm buildings | Modern words missing (hoodie, food truck); curatorial words to filter | [Nomenclature for Museum Cataloging](https://www.aaslh.org/publications/nomenclature/), CC BY 4.0, about 15,000 names (read); OEWN |
| Car makes | Wikidata | CC0 | 4,610 items | 67% / 98% | Country for 936 of 1,154 | Mixes parent companies and marques | [NHTSA vPIC](https://vpic.nhtsa.dot.gov/api/): US market only, 31% / 90% |
| Shapes | OEWN 2026 | CC BY 4.0 | 9 MB zip | 39% / 91% | Little; geometry is easier to hand-check | No side counts | AAT 37 of 272, too small |
| Body parts | [UBERON](https://obofoundry.org/ontology/uberon.html) | CC BY 3.0 | OBO, 12 MB; about 16,000 terms | 94% / 100% | Part of leg or arm, organ systems, bone classes | Covers all animals; filter to human | OEWN 85% / 96%. FMA licence is only "CUSTOM" |
| Elements | [PubChem periodic table](https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV) | US public domain | CSV, 6 KB; 118 | 100% / 100% | Gas (11, plus oganesson "expected"), symbol length, block, year found | "Named after" not included | Wikidata |

All size, count and coverage figures in the table are measured unless marked "read". Wikidata's licence: "All structured data ... is released into the public domain under Creative Commons Zero" — [Wikidata:Licensing](https://www.wikidata.org/wiki/Wikidata:Licensing)

### Inferences
- A workable stack is four CC0 or public-domain sources (Wikidata, ITIS, Getty AAT, USDA) plus about nine CC BY sources that need one credits page.
- Domain sets beat Wikidata clearly on: dinosaurs, dog breeds, instruments, body parts, elements, trees, fish. Wikidata stays the best open source for cars, gods, sports, dances, films, games, cheeses, pasta, desserts.
- Name coverage above 95% (dinosaurs, dogs, body, elements, capitals) means those sets can also *extend* the accepted-answer list, so fewer correct guesses get rejected.

### Gaps
- Wikidata figures depend on which classes I queried, so other queries would shift them.
- US states: I did not test a dedicated file.

## 2. Licence wording from primary pages

### Takeaway
The popular sources people reach for first (FishBase, IMDb, TMDB, BoardGameGeek, AKC, eBird, UN site) are the ones that block a paid game. The picks above do not.

### Cited Findings

**Safe to use commercially**
- ITIS: "is free of known copyright restrictions. Information presented on the ITIS website is considered public information and may be distributed or copied. Use of the appropriate citation is requested." Marked CC0. — [ITIS](https://www.itis.gov/citation.html)
- Getty AAT: "Licensing for the Getty Vocabularies has changed from Open Data Commons Attribution (ODC-By) to a CC0 designation"; users "may copy, modify, and distribute thesauri data, even for commercial purposes, without requesting permission." — [Getty FAQ](https://www.getty.edu/research-conservation/tools-databases/vocabularies/faqs/). Search results and older pages still say ODC-By; the live FAQ is newer and says CC0 "supersedes" it.
- MusicBrainz: "The core data of the database is licensed under the CC0". Tags, ratings and annotations are "Attribution-NonCommercial-ShareAlike 3.0". — [MusicBrainz data licence](https://musicbrainz.org/doc/About/Data_License). Instrument name, description, aliases, type and relationships are listed as core. — [MusicBrainz Database](https://musicbrainz.org/doc/MusicBrainz_Database)
- USDA FoodData Central: "in the public domain and they are not copyrighted. They are published under CC0 1.0 Universal". — [FDC API guide](https://fdc.nal.usda.gov/api-guide/)
- USDA PLANTS: licence field is CC0 in both the federal catalogue record and GBIF. — [data.gov record](https://catalog.data.gov/harvest_record/0af79148-cae3-43c3-8b3e-9d1f6ba1ec99/raw); [GBIF record](https://api.gbif.org/v1/dataset/705922f7-5ba5-49ab-a75d-722e3090e690). Photos on the site are separate.
- IOC World Bird List: "licensed under a Creative Commons Attribution 3.0 Unported License". The home page calls 15.2 "this last version" and says "We enthusiastically encourage you to adopt AviList". — [IOC](https://www.worldbirdnames.org/new/)
- Paleobiology Database: "now licensed under a CC-BY 4.0 International License". — [Creative Commons announcement](https://creativecommons.org/2013/12/19/paleobiology-database-now-cc-by/). The current ChecklistBank record (13 Dec 2026) also says CC BY. — [ChecklistBank](https://api.checklistbank.org/dataset?q=paleobiology&limit=5)
- Vertebrate Breed Ontology: "License CC-BY 4.0"; release dated 2026-11-17. — [VBO README](https://github.com/monarch-initiative/vertebrate-breed-ontology)
- Open English WordNet: "You may share and adapt this resource providing attribution is given to both Princeton WordNet and the Open English Wordnet team." 2026 edition published 2026-12-11. — [Licence](https://raw.githubusercontent.com/globalwordnet/english-wordnet/main/LICENSE.md)
- GeoNames: "You should give credit to GeoNames when using data ... with a link"; "commercial usage is allowed". — [GeoNames](https://www.geonames.org/export/)
- Natural Earth: "in the public domain"; "personal, educational, and commercial purposes. No permission is needed". — [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)
- Glottolog 5.4: "licensed under a Creative Commons Attribution 4.0 International License". — [Glottolog](https://glottolog.org/meta/downloads)
- UBERON: CC BY 3.0. — [OBO Foundry](https://obofoundry.org/ontology/uberon.html)
- NCBI (PubChem): government-created information "is within the public domain" and "may be freely distributed and copied". — [NCBI policies](https://www.ncbi.nlm.nih.gov/home/about/policies/)
- EU register (eAmbrosia): Commission-owned site content is "licensed under the Creative Commons Attribution 4.0 International (CC BY 4.0) licence" unless marked otherwise. — [Commission legal notice](https://commission.europa.eu/legal-notice_en)
- xkcd colours: the file's first line is "License: https://creativecommons.org/publicdomain/zero/1.0/". — [rgb.txt](https://xkcd.com/color/rgb.txt)
- Caffeine Informer: "we grant you a worldwide, perpetual, royalty-free license to publish, reproduce, adapt ... the caffeine amounts", but "you MUST link to caffeineinformer.com and reference the site". Amounts only, not other content. — [Terms](https://www.caffeineinformer.com/terms-of-use)

**Usable with conditions**
- Open Food Facts: ODbL. "If you publicly use any adapted version of this database ... you must also offer that adapted database under the ODbL." — [OFF data page](https://world.openfoodfacts.org/data)
- mledoze/countries: ODbL. — [README](https://raw.githubusercontent.com/mledoze/countries/master/README.md)
- ISO 639-3: may be used in products "either commercial or non-commercial" if credited, unmodified, and "the product, system, or device does not provide a means to redistribute the code set". — [SIL](https://iso639-3.sil.org/code_tables/download_tables)

**Do not use for a paid game**
- FishBase: "licensed under Attribution-NonCommercial 4.0 International". — [FishBase](https://www.fishbase.se/search.php). A copy in ChecklistBank, exported from WoRMS, is labelled [CC BY](https://api.checklistbank.org/dataset/1010), but WoRMS says "Re-distribution of the entire database is not permitted" without agreement. — [WoRMS](https://www.marinespecies.org/about.php). The signals conflict, so avoid it.
- FAO databases (ASFIS fish list, livestock breeds): CC BY 4.0, but the extra terms say datasets "shall not be used for or in conjunction with the promotion of a commercial enterprise and/or its product(s)". — [FAO database terms](https://www.fao.org/contact-us/terms/db-terms-of-use/en/)
- AKC: "personal, non-commercial use"; automated extraction "for commercial purposes ... is strictly prohibited". — [AKC terms](https://www.akc.org/terms-of-use/)
- CFA (cats): "No material may be reproduced in any manner" without written permission. — [CFA](https://cfa.org/terms-of-use/)
- eBird/Clements: API licence is non-commercial, and commercial purposes include any use by a for-profit entity (read from search summary; page returned 403). — [eBird API terms](https://www.birds.cornell.edu/home/ebird-api-terms-of-use/)
- IMDb datasets: "for personal and non-commercial use". — [IMDb](https://data.imdb.com/non-commercial-datasets/)
- TMDB: the licence "does not permit any commercial use" without a written agreement, and you may not "Cache, for longer than 6 months, any information". — [TMDB API terms](https://www.themoviedb.org/api-terms-of-use)
- MovieLens: no "commercial or revenue-bearing purposes" without permission. — [README](https://files.grouplens.org/datasets/movielens/ml-latest-small-README.html)
- BoardGameGeek: free licence is strictly non-commercial, commercial licences are case by case, and access now needs a token (read from search summary; page returned 403). — [BGG terms](https://boardgamegeek.com/wiki/page/XML_API_Terms_of_Use)
- UN website: "personal, non-commercial use, without any right to resell or redistribute". — [UN terms](https://www.un.org/en/about-us/terms-of-use). Look up the M49 regions there, but take the data from CLDR or GeoNames.
- TheCocktailDB: "You cannot publish apps to an appstore unless you are a paid subscriber". — [Terms](https://www.thecocktaildb.com/terms_of_use.php)
- Smithsonian volcano list: commercial use prohibited without permission (read from search summary; page returned 403). — [GVP terms](https://volcano.si.edu/gvp_termsofuse.cfm)

**Shut down or changed by 2026**
- CIA World Factbook: "has sunset", 4 February 2026. — [CIA](https://www.cia.gov/stories/story/spotlighting-the-world-factbook-as-we-bid-a-fond-farewell/). Old editions survive in a [community archive](https://github.com/MilkMp/CIA-World-Factbooks-Archive-1990-2025); they will go stale.
- REST Countries is now a keyed commercial-style API ("Get an API key"), not the old open one. — [REST Countries](https://restcountries.com/). mledoze/countries is a static alternative (ODbL).
- UNEP Islands Directory: islands.unep.ch did not respond (measured, connection failed).
- Getty: platform rebuilt 7 December 2026; bulk downloads due "a few weeks after" launch, so for now use SPARQL. — [Getty API docs](https://data.getty.edu/vocabularies/docs/)
- IOC bird list: ended at 15.2 (April 2026) in favour of AviList. — [IOC](https://www.worldbirdnames.org/new/)

### Inferences
- Looking up single facts on a restricted site to check a hand-written list is different from copying its data; the restrictions quoted are about extraction and reuse. A lawyer should confirm if this matters.
- With ODbL sources, publishing an adapted list could trigger the duty to share that list. Using them only to cross-check avoids most of that risk.
- The game's current lists cite mostly Wikipedia, whose text is CC BY-SA. Re-basing lists on the CC0 and CC BY sources above gives a cleaner footing.

### Gaps
- Pages that refused automated reading (HTTP 403), so I could not quote them directly: POWO, iNaturalist, AviList, eBird, BoardGameGeek, Ethnologue, Princeton WordNet, NHTSA web policy, Mindat. iNaturalist's taxonomy (313,842 English names, measured) is labelled [CC BY in ChecklistBank](https://api.checklistbank.org/dataset/139831); I could not confirm it on iNaturalist's own page.
- NHTSA vPIC: no explicit licence text found. The catalogue entry says the data is meant "to be freely used by the public". — [data.gov](https://catalog.data.gov/dataset/nhtsa-product-information-catalog-and-vehicle-listing-vpic-vehicle-api-json)
- No licence found for MIMO, IBA cocktails, RHS, THINGS or LVIS. The Royal Kennel Club footer says reproduction is "strictly prohibited". — [Kennel Club](https://www.royalkennelclub.com/terms-and-conditions/)

## 3. What the data really looks like (all measured, 2026-12-22)

### Takeaway
I tested over 25 files or APIs. Names are usually good; facts are uneven, and several obvious-looking fields are wrong for a yes/no twist unless filtered.

### Cited Findings
- **ITIS**: 169,064 common names, 118,473 English. Clean but mixed case ("Rosy Maple Moth", "hard maple budminer"); a search for "maple" returns mostly insects. — [ITIS downloads](https://www.itis.gov/downloads/)
- **USDA PLANTS**: 93,157 rows, 43,776 with a common name: "red maple", "white oak", "redwood". But *Tulipa gesneriana* is "Didier's tulip", and red maple is still filed under the old family Aceraceae, so plant families are out of date. — [plantlst.txt](https://plants.sc.egov.usda.gov/DocumentLibrary/Txt/plantlst.txt)
- **Paleobiology Database**: diet present for 1,691 of 1,778 genera. No common names, but genus names are what people say. Trap: Stegosaurus runs from Oxfordian to **Cenomanian** (so it looks Cretaceous) because of doubtful finds. Triceratops starts at 83.6 million years. "From the Jurassic" needs a hand check for famous names. — [PBDB API](https://paleobiodb.org/data1.2/taxa/list.csv?base_name=Dinosauria^Aves&rank=genus&taxon_status=valid&show=attr,app,ecospace,class&pres=regular)
- **Vertebrate Breed Ontology**: every tested breed has a "most common name" plus synonyms. Border Terrier's parent is only "Dog breed", so terrier cannot be read off; scenthound (77), pointing dog (39) and sighthound (13) can. — [vbo.json](https://raw.githubusercontent.com/monarch-initiative/vertebrate-breed-ontology/master/vbo.json)
- **MusicBrainz**: 1,064 instruments with type, aliases and 638 origin links. All 65 known names matched. — [JSON dumps](https://data.metabrainz.org/pub/musicbrainz/data/json-dumps/)
- **Getty AAT**: English terms include singular and plural. Concepts under furniture 1,303, costume 1,912, vehicles 1,058, buildings 2,646, tools and equipment 9,595, occupations 1,761. Gives odd words too ("footed drums", "gradines"). No cheeses. Plain "harps" and "trombones" could not be found by label. — [AAT SPARQL](https://data.getty.edu/vocab/sparql)
- **USDA FNDDS 2021-2023**: 5,432 foods, 403 with caffeine above zero. Per 100 g: brewed coffee 40 mg, black tea 20, cola 9, Red Bull 29, root beer 0, ginger ale 0, chamomile 0. Decaf coffee is 1, so set a threshold. Recipe ingredients work: Tiramisu lists cocoa powder; plain cheesecake lists none. — [FDC downloads](https://fdc.nal.usda.gov/download-datasets)
- **eAmbrosia**: 4,029 protected names; 273 registered cheeses (France 58, Italy 56, Spain 32). Names are official: "Camembert de Normandie", "Brie de Meaux". — [eAmbrosia API](https://webgate.ec.europa.eu/eambrosia-api/api/v1/geographical-indications)
- **Open Food Facts**: 366 cheeses, 123 pastas, 86 cakes, only 9 cocktails. Many entries are packaging ("mango imported by boat", "light compotes"). — [categories.txt](https://raw.githubusercontent.com/openfoodfacts/openfoodfacts-server/main/taxonomies/food/categories.txt)
- **GeoNames**: Greece has 1,035 islands, with Crete, Rhodes, Corfu and Mykonos in English; most of the rest are islets. World cities file: 34,304 places over 15,000 people, 571 over a million. — [GeoNames dump](https://download.geonames.org/export/dump/)
- **mledoze/countries**: 44 landlocked UN members, but 194 flagged as UN members because Vatican City is included; the UN has 193. — [countries.json](https://raw.githubusercontent.com/mledoze/countries/master/countries.json)
- **vPIC**: 195 passenger-car makes, 12,493 makes overall, mostly trailer firms. Missing Skoda, SEAT, Dacia, Citroen, Tata. — [vPIC API](https://vpic.nhtsa.dot.gov/api/vehicles/GetMakesForVehicleType/car?format=json)
- **Wikidata films**: querying only the modern Disney and Pixar studio items missed Snow White, Bambi and Cinderella; adding the older Disney company items raised known-name coverage from 71% to 98%. — [Wikidata query service](https://query.wikidata.org/)
- **Open English WordNet**: excellent for animals (99% of known), languages (90%), instruments (89%), vegetables (90%), shapes (91%); poor for games (1%), pasta (38%), desserts (24%). — [2026 release](https://github.com/globalwordnet/english-wordnet/releases/tag/2026-edition)
- **Open Images 601 classes** (CC BY 4.0 annotations): too coarse, 5 to 7% of furniture, tools and clothes. — [Open Images](https://storage.googleapis.com/openimages/web/factsfigures_v7.html)

### Inferences
- Behaviour and use facts ("can fly", "tool that cuts", "you hit it", "usually served hot") are not in any dataset I found. They stay hand-written, ideally checked by two independent methods.
- For taxonomy facts, use ITIS or MDD; for "belongs to country", GeoNames; for "contains caffeine or chocolate", FNDDS.

### Gaps
- FoodOn (CC BY 4.0), WCVP, AviList, Nomenclature and ESCO were read about, not downloaded.

## 4. New categories to add

### Takeaway
Best first additions: **first names, jobs, big cities, US national parks, constellations, US presidents, moons**. All have open data, checkable facts and enough spread in letter count. Six current lists I measured (animals, fish, capitals, states, countries, cars) span 2 to 28 letters with medians of 6 to 9, so categories with 8 or more distinct lengths suit the longest/shortest play.

### Cited Findings

| # | Category | Dataset | Licence | Twist facts | Letters: min / median / max, distinct lengths (measured) | Note |
|---|---|---|---|---|---|---|
| 1 | First names | [US baby names, SSA](https://catalog.data.gov/dataset/baby-names-from-social-security-card-applications-national-data) | CC0 | Top 10 in a given year or decade; given to boys and girls; popular before 1950 | 2 / 6 / 11, 10 lengths (top names of 2025) | 105,966 names since 1880; 701 given over 100,000 times. US only; rare names need a cut-off |
| 2 | Jobs | [O\*NET 31.1](https://www.onetcenter.org/license_db.html) | CC BY 4.0, credit line required | Needs a degree, works outdoors, healthcare, uses tools (work-context scores) | 2 / 8 / 22, 20 lengths (2,431 one-word titles) | 54,295 titles. Has plumber, nurse, baker; exact "Actor", "Firefighter", "Astronaut" absent |
| 3 | World cities | GeoNames cities15000 | CC BY 4.0 | Country, continent, over a million people, is a capital | 2 / 7 / 23, 21 lengths (1,200 over 500,000) | Remove districts and "Mianzhu, Deyang, Sichuan" style names |
| 4 | US cities | GeoNames | CC BY 4.0 | State, state capital, population | 4 / 8 / 16, 13 lengths (317 over 100,000) | Clean |
| 5 | US national parks | [NPS list](https://www.nps.gov/aboutus/national-park-system.htm) | US public domain | State, on an island, mountains | 4 / 10 / 24, 16 lengths | My scrape found 64 names; check against 63 official parks |
| 6 | Constellations | [d3-celestial](https://raw.githubusercontent.com/ofrohn/d3-celestial/master/LICENSE) | BSD | Zodiac, an animal, southern sky | 3 / 6 / 18, 14 lengths | 88 constellations (89 rows, Serpens is split). Only a dozen or so widely known |
| 7 | US presidents | [congress-legislators](https://raw.githubusercontent.com/unitedstates/congress-legislators/main/README.md) | CC0 | Party, two terms, century, was vice president | 4 / 6 / 10, 7 lengths (40 surnames) | Shared surnames (Adams, Bush, Roosevelt). Narrow spread |
| 8 | Moons and planets | [USGS/IAU gazetteer](https://planetarynames.wr.usgs.gov/Page/Planets) | US public domain ([USGS policy](https://www.usgs.gov/faqs/are-usgs-reportspublications-copyrighted)) | Orbits Saturn, Jupiter and so on; discovered before 1900 | 2 / 7 / 13, 10 lengths (169 named) | People know perhaps 15 |
| 9 | Currencies | CLDR, or [ISO 4217 list](https://www.six-group.com/en/products-services/financial-information/market-reference-data/data-standards.html) | Unicode License v3 | Used in Europe, no longer used, shared by countries | 2 / 5 / 11, 9 lengths (units: yen, lira, dollar) | Ask for the unit, not "Afghan Afghani" |
| 10 | Mountains and ranges, rivers | Natural Earth | Public domain | Continent, over 5,000 m, is a range | Not measured | 129 ranges, 359 river pieces, 711 elevation points |
| 11 | Reptiles and amphibians, or mammals only | ITIS; Mammal Diversity Database | CC0; CC BY 4.0 | Snake, turtle, lizard; carnivore, continent, endangered | Not measured | 9,686 reptile-branch names in ITIS |
| 12 | Phobias | Wikidata | CC0 | Fear of an animal | Not measured | 81 items. Fun but few people know many; mixes in "cabin fever" |
| 13 | Illnesses | [Human Disease Ontology](https://obofoundry.org/ontology/doid.html) | CC0 | Bacterial, viral, inherited | Not measured | About 15,000 terms; has measles, mumps, common cold. Tone risk |
| 14 | Nobel winners | [Nobel Prize API](https://www.nobelprize.org/about/terms-of-use-for-api-nobelprize-org-and-data-nobelprize-org/) | CC0 | Peace, literature, before 1950, woman | 2 / 7 / 23, 15 lengths (942 surnames) | Better as a hard or bonus day |
| 15 | Fast-food and shop chains | [name-suggestion-index](https://raw.githubusercontent.com/osmlab/name-suggestion-index/main/README.md) | BSD-3 | Sells burgers, pizza, chicken (cuisine tag); US or UK | 2 / 11 / 31, 26 lengths (349 US/UK/CA/world) | Best everyday recall of all, but these are trademarks. Names in plain text only |

- O\*NET licence: "licensed under a Creative Commons Attribution 4.0 International License", with a set credit line. — [O\*NET](https://www.onetcenter.org/license_db.html)
- ESCO (EU jobs list) is the runner-up for jobs: free "for any purpose", must show "This service uses the ESCO classification of the European Commission." — [ESCO FAQ](https://esco.ec.europa.eu/en/about-esco/faq)
- Rejected: **UNESCO World Heritage sites**, CC BY-SA 4.0 and names too long ([UNESCO data](https://data.unesco.org/api/explore/v2.1/catalog/datasets/whc001)); **volcanoes**, Smithsonian non-commercial; **airports**, public domain ([OurAirports](https://ourairports.com/data/)) but people name the city, and the file has junk rows; **Pokemon**, trademark notice ([PokeAPI](https://raw.githubusercontent.com/PokeAPI/pokeapi/master/LICENSE.md)).
- **Gemstones**: no good open list found. Open English WordNet has 10 entries and Wikidata's class has 28, including single famous stones; the wider mineral class has 846 mostly obscure names. A hand-made list of about 60 checked against Wikidata is the realistic route.

### Inferences
- "Can ordinary people name many?" is my judgement, not measured. Ranked by likely recall: first names, jobs, fast-food chains, cities, national parks, presidents, then the rest.
- Cat and horse breeds are also ready (section 1), though people know only 10 to 20 of each.

### Gaps
- School subjects: no clean open list tested. The US college programme list (CIP) exists but its wording is too formal.
- Not tested: football clubs ([openfootball](https://raw.githubusercontent.com/openfootball/clubs/master/LICENSE.md), CC0), which looks promising for UK players.

## 5. Suggested build order and credits

### Takeaway
Start with the picks that give the biggest gain for least work: ITIS, VBO, PBDB, MusicBrainz, UBERON, PubChem, then Getty AAT once its bulk files appear.

### Cited Findings
- Sources needing visible credit: GeoNames, Glottolog, IOC, MDD, PBDB, VBO, UBERON, Open English WordNet (plus Princeton WordNet), O\*NET, eAmbrosia, WCVP. Licence links are in section 2 and the table.
- Credit requested but not required: ITIS, USDA FoodData Central, Getty. — [ITIS](https://www.itis.gov/citation.html); [FDC](https://fdc.nal.usda.gov/api-guide/); [Getty](https://data.getty.edu/vocabularies/docs/)

### Inferences
- Ship static snapshots, not live API calls: it suits a static site, and none of the picks forbids caching.
- Record source name, version and date per list, since IOC, Getty and the Factbook all changed within 2026.

### Gaps
- None of the coverage numbers test whether the *facts* now in the game agree with these sources. That is the natural next step for dinosaurs, fish, instruments and caffeine.
