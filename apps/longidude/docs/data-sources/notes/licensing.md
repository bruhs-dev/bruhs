# Open-data licences and database law for a small commercial word game (as of 22 December 2026)

Research, not legal advice. Quotes were taken from the linked page's own text on 22 December 2026 unless a line says otherwise. "SGDR" means the EU/UK sui generis database right.

## 1. Which licences are safe, which bring obligations, which to avoid

### Takeaway
Safe by default: CC0, US federal works, CC BY 4.0, OGL v3, MIT/Apache/Unicode (each with a credit line or notice). Usable with care: CC BY-SA, whose obligations only bite where copyright or SGDR permission is actually needed, and which for bare facts from Wikipedia usually is not. Avoid for shipped lists: ODbL (it is a contract and does reach the JSON), CC BY-NC, IMDb, TMDB, BoardGameGeek, Sporcle, AKC, unless a written licence is obtained.

### Summary table (conclusions; evidence follows)

| Source terms | OK in a paid game? | Attribution | Does share-alike reach the lists? The code? |
|---|---|---|---|
| CC0 1.0 (Wikidata, USDA FoodData Central) | Yes | Not required; courteous | No / No |
| US federal public domain | Yes in the US; foreign copyright is not waived by s.105 | Not required; agencies ask for it | No / No |
| CC BY 4.0 (GeoNames, Glottolog, WoRMS text) | Yes | Yes, if you share protected material or a substantial part of the database | No / No |
| OGL v3 (UK government) | Yes | Yes, fixed wording if none is specified | No / No |
| MIT / Apache 2.0 / Unicode v3 on data | Yes | Keep the copyright and licence notice; Apache also needs change notices | No / No |
| CC BY-SA 4.0 | Yes | Yes, when triggered | Only a list that is Adapted Material / No |
| CC BY-SA 3.0 unported | Yes | Yes, when copyright is triggered | Only an Adaptation in copyright terms; SGDR is not licensed at all / No |
| ODbL 1.0 (OpenStreetMap, mledoze/countries) | Yes, but you must give the derived list away under ODbL | Yes | **Yes**, list plus a duty to offer it in machine-readable form / No |
| CC BY-NC (FishBase) | Treat as no | n/a | n/a |
| IMDb, TMDB (free tier), BGG, Sporcle, AKC, un.org | No without written permission | n/a | n/a |

### Cited Findings

**CC licences: when they apply at all**
- CC BY-SA 4.0 s.8(a): the licence "does not, and shall not be interpreted to, reduce, limit, restrict, or impose conditions on any use of the Licensed Material that could lawfully be made without permission under this Public License." — [CC BY-SA 4.0 legal code](https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt)
- Creative Commons: "CC licenses do not contractually impose restrictions on uses of a work where there is no underlying copyright. This feature (and others) distinguish CC licenses from some other open licenses like the ODbL and ODC-BY, both of which are intended to impose contractual conditions". — [CC FAQ](https://creativecommons.org/faq/)
- Creative Commons on data: "use of the facts and ideas embedded within the contents will not require attribution (or compliance with other applicable license conditions), unless doing so implicates copyright in the database structure". — [CC Data FAQ](https://wiki.creativecommons.org/wiki/Data)

**CC BY-SA 4.0: exact obligations when triggered**
- s.3(a)(1), if you Share the material "including in modified form", you must retain, if supplied: creator identification, copyright notice, licence notice, disclaimer notice, and a link to the material "to the extent reasonably practicable"; "indicate if You modified the Licensed Material"; and "indicate the Licensed Material is licensed under this Public License, and include the text of, or the URI or hyperlink to, this Public License." CC BY 4.0 has the same attribution conditions without share-alike. — [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode.txt)
- s.3(a)(2) allows a credits page: "it may be reasonable to satisfy the conditions by providing a URI or hyperlink to a resource that includes the required information." — [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt)
- s.3(b) share-alike applies only "if You Share Adapted Material You produce"; the licence must be the same elements, "this version or later, or a BY-SA Compatible License". s.3(b)(3) bars extra terms or "Effective Technological Measures" that restrict recipients' rights in that Adapted Material. — [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt)
- Breach ends the licence automatically, but it "reinstates ... automatically as of the date the violation is cured, provided it is cured within 30 days of Your discovery of the violation" (s.6). — [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt)
- Paid access is allowed: you "may post material under any CC license on a site restricted to ... paying customers, but you may not place effective technological measures (including DRM) on the files that prevents them from sharing the material elsewhere." — [CC FAQ](https://creativecommons.org/faq/)
- Mixing SA content into a larger collection does not relicense the collection: "CC licenses do not require the collection or the compilation itself to be made available under an SA license". — [CC FAQ](https://creativecommons.org/faq/)

**CC BY-SA 4.0 and sui generis rights (s.4)**
- s.4(a) grants "the right to extract, reuse, reproduce, and Share all or a substantial portion of the contents of the database".
- s.4(b): "if You include all or a substantial portion of the database contents in a database in which You have Sui Generis Database Rights, then the database in which You have Sui Generis Database Rights (but not its individual contents) is Adapted Material, including for purposes of Section 3(b)".
- s.4(c): attribution is due "if You Share all or a substantial portion of the contents of the database." All three: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt)
- Creative Commons adds that this "does not require you to ShareAlike any copyright or other rights you have in the individual contents of the database", and "if you are using a CC-licensed database in a location where those rights do not exist, you do not have to comply with license restrictions or conditions unless copyright (or some other licensed right) is implicated." — [CC Data FAQ](https://wiki.creativecommons.org/wiki/Data)

**CC BY-SA 3.0**
- An "Adaptation" is a work "recast, transformed, or adapted including in any form recognizably derived from the original"; Collections are excluded. Adaptations may be released under 3.0, a later version with the same elements, or a compatible licence. — [CC BY-SA 3.0 legal code](https://creativecommons.org/licenses/by-sa/3.0/legalcode.txt)
- For version 3.0, "compliance with the license restrictions and conditions is not required where sui generis database rights - but not copyright - are implicated." But the unported 3.0 licences do not license SGDR, so "a licensee may need separate permission to use the database in a way that implicates sui generis database rights". — [CC Data FAQ](https://wiki.creativecommons.org/wiki/Data)

**CC BY-NC**
- NonCommercial means "not primarily intended for or directed towards commercial advantage or monetary compensation"; it "turns on the use, not the identity of the reuser", and an NC work cannot go into a commercial collection "even if it is only a small portion". — [CC NonCommercial interpretation](https://wiki.creativecommons.org/wiki/NonCommercial_interpretation)
- FishBase is a live trap for a fish list: its GBIF dataset record gives the licence as CC BY-NC 4.0. — [GBIF dataset API](https://api.gbif.org/v1/dataset/search?q=fishbase&limit=1)

**CC0**
- CC0 waives copyright and related rights, but "No trademark or patent rights held by Affirmer are waived" and it gives no warranty of non-infringement (s.4). — [CC0 legal code](https://creativecommons.org/publicdomain/zero/1.0/legalcode.txt)
- Wikidata: "All structured data (i.e. the main, Property, Lexeme, and EntitySchema namespaces) is released into the public domain under Creative Commons Zero." Other namespaces are CC BY-SA 4.0. — [Wikidata:Licensing](https://www.wikidata.org/wiki/Wikidata:Licensing)
- Attribution "is not a legal obligation" for CC0 or public domain material, though CC recommends naming the source. — [CC attribution practices](https://wiki.creativecommons.org/wiki/Recommended_practices_for_attribution)
- USDA FoodData Central: "in the public domain and they are not copyrighted. They are published under CC0 1.0 ... we request that users list FoodData Central as the source". — [USDA](https://fdc.nal.usda.gov/)

**ODbL 1.0**
- It is "both a license of rights such as copyright and Database Rights and an agreement in contract", so it can bind even where US copyright would not. — [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)
- s.4.4(b): "Extraction or Re-utilisation of the whole or a Substantial part of the Contents into a new database is a Derivative Database and must comply with Section 4.4", that is, be released under ODbL. — [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)
- s.4.4(c): the duty is also triggered "if a Produced Work created from the Derivative Database is Publicly Used." s.4.6 then requires offering recipients the entire Derivative Database, or a file of all alterations, "in a machine readable form", free of charge online. — [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)
- s.4.7(c) allows a paywall or login only if you do not "alter or restrict the terms of this License". s.6.2 leaves insubstantial extraction free. — [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)
- Limits: s.4.5(a) says a Collective Database need not be licensed under ODbL as a whole. — [ODbL 1.0](https://opendatacommons.org/licenses/odbl/1-0/)
- OpenStreetMap Foundation guidance treats fewer than 100 features, one-off, as insubstantial, but calls "systematic extraction of ... all castles within an area" systematic. — [OSMF Substantial guideline](https://osmfoundation.org/wiki/Licence/Community_Guidelines/Substantial_-_Guideline)
- OSMF says that if you mix OSM and other data for the same feature type, "the share-alike condition would apply" to your additions; it does not reach feature types with no OSM data. — [OSMF Horizontal Layers guideline](https://osmfoundation.org/wiki/Licence/Community_Guidelines/Horizontal_Map_Layers_-_Guideline)
- For games, OSMF accepts attribution on "a splash screen on application startup, in the game view, during gameplay, on the credits page, in the menu, or in another suitable location." — [OSMF Attribution Guidelines](https://osmfoundation.org/wiki/Licence/Attribution_Guidelines)

**Open Government Licence v3.0**
- You may "exploit the Information commercially ... by including it in your own product or application". You must include the provider's attribution statement and, where possible, a link to the licence. Default wording: "Contains public sector information licensed under the Open Government Licence v3.0." With several providers you may link to a page holding the statements. It does not cover personal data, logos, trade marks or third-party rights, and is compatible with CC BY 4.0. — [OGL v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/)

**US public domain**
- 17 USC 105: copyright "is not available for any work of the United States Government". The House notes on the same page say this "is not intended to have any effect on protection of these works abroad." — [17 USC 105](https://www.law.cornell.edu/uscode/text/17/105)
- "Not everything that appears on a federal government website is a government work." — [USA.gov](https://www.usa.gov/government-copyright). USGS says its own data is public domain but some items on its site are not. — [USGS](https://www.usgs.gov/information-policies-and-instructions/copyrights-and-credits)

**MIT, Apache 2.0, Unicode on data**
- MIT: "The above copyright notice and this permission notice ... shall be included in all copies or substantial portions of the Software", where Software includes "associated documentation files". — [SPDX MIT](https://spdx.org/licenses/MIT.html)
- Apache 2.0 s.4: give recipients a copy of the licence, mark modified files, keep notices, and carry over any NOTICE file. — [Apache 2.0](https://www.apache.org/licenses/LICENSE-2.0.txt)
- Unicode License v3 (CLDR) covers "Data Files" expressly and permits sale if the notice appears with the copies or "in associated Documentation". — [CLDR licence](https://raw.githubusercontent.com/unicode-org/cldr-json/main/LICENSE)

**Custom terms**
- IMDb: datasets are "for personal and non-commercial use" ([IMDb datasets](https://developer.imdb.com/non-commercial-datasets/)). Conditions of Use: "You may not use data mining, robots, screen scraping, or similar data gathering and extraction tools on this site, except with our express written consent". — [IMDb Conditions](https://www.imdb.com/conditions)
- TMDB: the free licence "does not permit any commercial use of TMDB, the TMDB APIs, or TMDB Content". Listed commercial uses include "Operating a website that generates revenue through charging users for access to content". It also bars caching beyond 6 months and use "in connection with, including for training" an ML or AI application, and requires its logo and this notice: "This [website, program, service, application, product] uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB." — [TMDB API terms](https://www.themoviedb.org/api-terms-of-use)
- BoardGameGeek: licence "solely for strictly non-commercial purposes"; "You may not modify the data"; AI training "strictly prohibited"; must show the "Powered by BGG" logo linked back. — [BGG XML API terms, 2026 archive copy](https://web.archive.org/web/2026/https://boardgamegeek.com/wiki/page/XML_API_Terms_of_Use). BGG counts taking payments or showing ads as commercial and licenses case by case (search summary only, page refused a direct fetch). — [BGG commercial use](https://rpggeek.com/wiki/page/BGG_XML_API_Commercial_Use)
- Sporcle claims the content and its "selective organization" as a protected compilation; copying "in whole or in part" to another server "for further reproduction or redistribution is prohibited without the express written consent of Sporcle". — [Sporcle terms, 2026 archive copy](https://web.archive.org/web/2026/https://www.sporcle.com/terms/)
- AKC: site is for "private, non-commercial purposes"; "Use of any automated system or software ... to extract any data from this website for commercial purposes ('screen scraping') is strictly prohibited." — [AKC terms](https://www.akc.org/terms-of-use/)

**Sources already named in this project's list files (checked locally in `apps/longidude/src/data/lists/`)**
- About 170 of 180 source links are English Wikipedia. The others need separate handling:
  - `countries.ts` cites mledoze/countries, which is licensed under **ODbL** (flags excluded); its README says most data "comes from Wikipedia". — [mledoze/countries](https://github.com/mledoze/countries)
  - `dogs.ts` cites the **AKC** breed page (terms above).
  - `countries.ts` and `capitals.ts` cite UN M49. The general UN site terms allow only "personal, non-commercial use, without any right to resell or redistribute them or to compile or create derivative works". — [UN terms](https://www.un.org/en/about-us/terms-of-use)
  - `languages.ts` cites SIL ISO 639-3: commercial use allowed if attribution is given to iso639-3.sil.org, the identifiers are not modified, and the product "does not provide a means to redistribute the code set". — [SIL ISO 639-3](https://iso639-3.sil.org/code_tables/download_tables). It also cites Glottolog (CC BY 4.0, [Glottolog](https://glottolog.org/)) and CLDR (Unicode v3).
  - `animals.ts` cites WoRMS: text is CC BY, but "Re-distribution of the entire database is not permitted" and images default to CC BY-NC-SA. — [WoRMS](https://www.marinespecies.org/about.php)
  - `colors.ts` cites W3C CSS Color 4: portions may be used in software with a notice and link. — [W3C document licence](https://www.w3.org/copyright/document-license-2023/)
- GeoNames, a likely island source, is CC BY 4.0. — [GeoNames](https://www.geonames.org/about.html)

### Inferences
- No licence here reaches the game's code. Share-alike attaches to adapted data, not to a program that reads it, unless data and code are fused into one work.
- Shipping JSON to the browser counts as distributing the list. That matters most under ODbL: the player receives a copy of the Derivative Database, so the "Produced Work" route does not avoid share-alike.
- ODbL also taints additions: a hand-improved island list seeded from OSM would have to be offered under ODbL, including names from other sources. Keep ODbL data as a private cross-check of individual entries, or not at all.
- The simplest fix for `countries.ts` is to drop mledoze/countries and re-check the few facts against Wikidata or Wikipedia. For `dogs.ts`, re-source from Wikidata or Wikipedia and stop using the AKC page as the source of record.
- "Free with a paid pass" is commercial in substance. Do not rely on the free tier being NC-compatible.
- If any list is judged CC BY-SA Adapted Material, the cure is cheap: publish that list file under CC BY-SA 4.0 and say so. A paid pass can still charge for the game and archive access. It cannot forbid copying that list.

### Gaps
- BGG's and Sporcle's live pages refused automated fetches; archive copies were used. Re-read the live terms before any deal.
- Whether UN M49 has more specific terms than the general UN site terms was not established.
- No case was found testing BY-SA or ODbL share-alike against a game answer list.

## 2. Are lists of facts protected? US, EU and UK

### Takeaway
US: names and true/false facts are free to copy; only an original selection, arrangement or value judgement is protected. EU and UK: copyright is similarly narrow, but the separate database right can protect a purely factual list for 15 years if an EU (or, for the UK, UK) maker invested substantially in collecting it, and hand-copying counts as well as scraping.

### Cited Findings

**United States**
- Feist (1991): "the copyright in a factual compilation is thin. Notwithstanding a valid copyright, a subsequent compiler remains free to use the facts contained in another's publication to aid in preparing a competing work, so long as the competing work does not feature the same selection and arrangement." — [Feist v. Rural](https://www.law.cornell.edu/supremecourt/text/499/340)
- Closest on facts: Worth v. Selchow & Righter (9th Cir. 1987). The author of trivia encyclopedias sued over Trivial Pursuit, alleging 27.9% of one edition's questions came from his books. The court affirmed for the game: "facts, like ideas, are never protected by copyright law". — [827 F.2d 569, partial text](https://case-law.vlex.com/vid/worth-v-selchow-righter-889553618)
- Opposite result for invented facts: Castle Rock v. Carol Publishing (2d Cir. 1998). A 643-question Seinfeld quiz book infringed because each "'fact' tested by The SAT is in reality fictitious expression created by Seinfeld's authors", and it did "not quiz such true facts as the identity of the actors". Fair use failed. — [150 F.3d 132](https://law.resource.org/pub/us/case/reporter/F3/150/150.F3d.132.97-7992.html)
- Taxonomies can be protected: ADA v. Delta Dental (7th Cir. 1997). "Facts do not supply their own principles of organization. Classification is a creative endeavor." The dental code's numbers and descriptions were original; it was not treated as a mere compilation. — [126 F.3d 977](https://law.resource.org/pub/us/case/reporter/F3/126/126.F3d.977.96-4140.html)
- Names and mechanical identifiers are not: Southco v. Kanebridge (3d Cir. 2004, en banc) held part numbers excluded "because they are analogous to short phrases or the titles of works". — [390 F.3d 276](https://law.resource.org/pub/us/case/reporter/F3/390/390.F3d.276.02-1243.html)
- 37 CFR 202.1(a) lists "Words and short phrases such as names, titles, and slogans ... mere listing of ingredients or contents" as not subject to copyright. — [eCFR](https://www.ecfr.gov/current/title-37/chapter-II/part-202/section-202.1)
- Copyright Office Compendium s.312: the Office "generally will not register a compilation consisting of all the elements from a particular set of data, because the selection is standard or obvious." — [Compendium ch. 300](https://www.copyright.gov/comp3/chap300/ch300-copyrightable-authorship.pdf)
- Value-judgement lists are different: Wikipedia's own essay flags "Top 100" lists, "notable" selections and estimated values as risky, citing CCC v. Maclean Hunter and CDN v. Kapes. — [Wikipedia: Copyright in lists (essay, not policy)](https://en.wikipedia.org/wiki/Wikipedia:Copyright_in_lists)

**European Union: copyright**
- Database Directive art. 3: only databases that "by reason of the selection or arrangement of their contents, constitute the author's own intellectual creation" are protected, and protection "shall not extend to their contents". — [Directive 96/9/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:31996L0009)
- Football Dataco v. Yahoo (C-604/10, 2012): "significant labour and skill" cannot justify copyright if it does "not express any originality in the selection or arrangement". — [C-604/10](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62010CJ0604)

**European Union: sui generis right**
- Art. 7(1): protects "qualitatively and/or quantitatively a substantial investment in either the obtaining, verification or presentation of the contents" against extraction or re-utilisation "of the whole or of a substantial part". Art. 7(5) bars "repeated and systematic" taking of insubstantial parts that conflicts with normal exploitation. Art. 10: 15 years, renewed by substantial new investment. Art. 11: only EU nationals, residents and companies qualify. — [Directive 96/9/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:31996L0009)
- British Horseracing Board (C-203/02): investment means seeking out existing materials, not creating them. — [C-203/02](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62002CJ0203)
- Directmedia (C-304/07): moving material "following an on-screen consultation of the first database and an individual assessment of the material" can still be extraction. That case involved a list of poem titles. — [C-304/07](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62007CJ0304)
- CV-Online Latvia (C-762/19, 2021): taking may be prohibited where it "adversely affect[s] [the maker's] investment ... namely that they constitute a risk to the possibility of redeeming that investment". The "main criterion" is that risk, balanced against users' and competitors' interest in innovative products. — [C-762/19](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62019CJ0762)
- The Commission evaluated the directive in 2018, said it "could be revisited", and announced a review in 2021. — [European Commission](https://digital-strategy.ec.europa.eu/en/policies/protection-databases)

**United Kingdom after Brexit**
- The right survives in domestic law: reg. 13 (substantial investment), reg. 16 (extraction or re-utilisation of all or a substantial part, or repeated and systematic taking). — [reg. 13](https://www.legislation.gov.uk/uksi/1997/3032/regulation/13), [reg. 16](https://www.legislation.gov.uk/uksi/1997/3032/regulation/16)
- For new databases, UK or Isle of Man makers only. — [reg. 18](https://www.legislation.gov.uk/uksi/1997/3032/regulation/18)
- UK IPO: "Only UK citizens, residents, and businesses are eligible for database rights in the UK for databases created on or after 1 January 2021"; UK makers no longer get the right in the EEA for new databases; rights existing before then continue in both for their full term. — [UK IPO](https://www.gov.uk/guidance/sui-generis-database-rights)
- Database copyright still needs "the author's own intellectual creation". — [CDPA 1988 s.3A](https://www.legislation.gov.uk/ukpga/1988/48/section/3A)

### Inferences
- An exhaustive list ("all pasta shapes", "all islands") is the weakest case for copyright in the source and the strongest for the game. A curated list ("best", "most iconic", "notable") is the reverse.
- US-based makers (IMDb, TMDB, AKC, Sporcle, BGG) appear not to qualify for EU or UK database right, so their leverage is mainly contract, plus thin US copyright. EU and UK bodies (kennel clubs, museums, FishBase partners, Glottolog) may qualify.
- Building each list from several sources, adding and removing entries, and writing your own true/false columns lowers both the copyright and "substantial part" risk. It is not a complete defence, since Directmedia covers manual selection.
- A word game does not obviously threaten a reference database's income, which helps under CV-Online. A Sporcle-style competitor copying Sporcle's answers would be a much worse fact pattern.
- Practical rule from Castle Rock: quiz real-world facts about creative works (title, year, studio, "is a sequel"), not plot or character facts invented by the authors. Lists such as "all Pokémon" or "all Hogwarts teachers" need a lawyer or should be skipped. Myth and pre-modern folklore are not in that category.

### Gaps
- The full Worth opinion was not available from a free official host; quotes are from a partial copy.
- No 2026 change to the EU database right was found in the Digital Omnibus material searched. The package was still under negotiation, so this is "nothing found", not "nothing there".
- The UK's March 2026 copyright and AI report proposed no immediate reform, and searches found no specific proposal on database right. — [UK government report](https://www.gov.uk/government/publications/report-and-impact-assessment-on-copyright-and-artificial-intelligence/report-on-copyright-and-artificial-intelligence) (search summary, not read in full)

## 3. Is extracting names and facts from Wikipedia lists an adaptation? What attribution is accepted?

### Takeaway
Usually no, for bare names and facts. The strongest single authority is Wikimedia's own Terms of Use: contributors waive their database rights so that "facts you contribute to the projects may be reused freely without attribution." Copying prose, or a creative selection or arrangement, does trigger CC BY-SA. A link to each article is the accepted credit, and giving it anyway costs nothing.

### Cited Findings
- Wikimedia Terms of Use s.7(b): "Where you own Sui Generis Database Rights covered by CC BY-SA 4.0, you waive these rights. As an example, this means facts you contribute to the projects may be reused freely without attribution." The same clause notes the licences "do allow commercial uses". — [Wikimedia Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use)
- Wikimedia legal team, preliminary view and "not legal advice": "titles and short phrases, and lists or tables taken from public sources are generally not protected by copyright. It would not be a violation to extract and use this information, even if the database as a whole is a protected compilation." A list of "best poems published in 1973" would likely be protected; "all poems published in 1973" likely would not. — [Wikilegal: Database Rights](https://meta.wikimedia.org/wiki/Wikilegal/Database_Rights)
- The same note warns that copying an entire protected database likely would be a violation, and advises avoiding bots on EEA/UK databases. — [Wikilegal: Database Rights](https://meta.wikimedia.org/wiki/Wikilegal/Database_Rights)
- Creative Commons: a change is an adaptation "when the modified work is based on the prior work but manifests sufficient new creativity to be copyrightable"; under 4.0 "certain uses of databases restricted by sui generis database rights also constitute adaptations". — [CC FAQ](https://creativecommons.org/faq/)
- When you do reuse a text page, Wikimedia accepts any one of: a hyperlink or URL to the page; a link to a stable copy with equivalent credit; or a list of authors. — [Terms of Use s.7(h)](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use)
- For modified text you must license changes under "CC BY-SA 4.0 or later", "clearly indicate that the original work has been modified", and include a licence notice with a link to the licence. — [Terms of Use s.7(j)](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use)
- Wikipedia's sample notice: "This article uses material from the Wikipedia article 'Metasyntactic variable', which is released under the Creative Commons Attribution-Share-Alike License 4.0", with both parts linked. — [Wikipedia: Reusing Wikipedia content](https://en.wikipedia.org/wiki/Wikipedia:Reusing_Wikipedia_content)
- Automated access must not be "abusive or disruptive"; API users agree to the User-Agent Policy, Robot Policy and API etiquette. — [Terms of Use](https://foundation.wikimedia.org/wiki/Policy:Terms_of_Use)

### Inferences
- For this game: names, aliases and self-written true/false columns taken from exhaustive Wikipedia lists are probably outside CC BY-SA. Copied descriptions, footnotes, category schemes or image captions are inside it. Write hints and miss lines in your own words.
- The waiver binds contributors only for rights they own. It does not clear a third-party database that an editor pasted in, and it covers database rights rather than copyright in a creative selection.
- Section 4(b)'s share-alike needs the developer to hold SGDR in the game's own list. A US-only developer appears unable to, so that branch falls away. An EU- or UK-based developer who invests heavily in a list could hold it, though the contributor waiver still weakens the trigger.
- Credit anyway. It is cheap, fits the 30-day cure idea, and shows good faith. But word it as "sources", and do not declare the whole game CC BY-SA.

### Gaps
- No court ruling was found on whether a Wikipedia "List of" page is itself protected, or on extraction from one into a game.
- The Wikilegal page says it is preliminary and community-editable.

## 4. Trade marks and titles as answers

### Takeaway
Naming Disney films, car makes, board games or drink brands as accepted answers is normal referential use and low risk. The risk rises with logos, artwork, brand names in the game's title, marketing, icon or paid pack names, or anything that looks like endorsement.

### Cited Findings
- New Kids on the Block v. News America (9th Cir. 1992) gives the US test: the product is "not readily identifiable without use of the trademark"; use only as much of the mark "as is reasonably necessary"; and "do nothing that would, in conjunction with the mark, suggest sponsorship or endorsement". Profit does not defeat it: the use being "carried on for profit and in competition with the trademark holder's business is beside the point". The papers did not use the distinctive logo. — [971 F.2d 302](https://law.resource.org/pub/us/case/reporter/F2/971/971.F2d.302.90-56258.90-56219.html)
- AM General v. Activision (S.D.N.Y. 2020): Humvee's maker lost its trademark claim over Call of Duty; the court applied Rogers v. Grimaldi to an expressive work. — [NYU JIPEL summary](https://jipel.law.nyu.edu/activision-humvee-trademark-suit/)
- Jack Daniel's v. VIP Products (US 2023) narrowed that defence: Rogers does not apply when another's mark is used "as a trademark", meaning as a source identifier for the defendant's own goods. — [No. 22-148](https://www.law.cornell.edu/supremecourt/text/22-148)
- UK: a mark is not infringed by use "for the purpose of identifying or referring to goods or services as those of the proprietor", if "in accordance with honest practices". — [Trade Marks Act 1994 s.11(2)](https://www.legislation.gov.uk/ukpga/1994/26/section/11)
- Titles and names have no US copyright (37 CFR 202.1(a)). — [eCFR](https://www.ecfr.gov/current/title-37/chapter-II/part-202/section-202.1)
- CC licences grant no trade mark rights: "Patent and trademark rights are not licensed under this Public License." — [CC BY-SA 4.0 s.2(b)(2)](https://creativecommons.org/licenses/by-sa/4.0/legalcode.txt)

### Inferences
- The clue "Disney or Pixar animated movie" is descriptive reference in plain text. Selling a "Disney pack", or using Disney type or art in an advert, would weaken every factor.
- Dog breed names are mostly generic terms, not marks. "American Kennel Club" and "AKC" are marks, so a clue like "AKC breed" adds needless exposure.
- Suggested line: "Product names, film titles and brand names belong to their owners. They are used here only to name the things themselves. No owner sponsors or endorses this game."

### Gaps
- The EU trade mark regulation's equivalent (art. 14) could not be fetched for quotation.
- No reported case was found about a trivia or word game accepting brand names as answers. The absence is mildly reassuring, not proof.

## 5. Website terms, scraping and contract

### Takeaway
Even when the facts are free, a site's terms may not be. US courts are split on whether contract claims over public data are pre-empted by copyright, and the EU expressly lets owners of unprotected databases restrict use by contract. For this game the answer is to avoid such sites, since open sources cover the same facts.

### Cited Findings
- hiQ v. LinkedIn (9th Cir. 2022): when a network "generally permits public access to its data, a user's accessing that publicly available data will not constitute access without authorization under the CFAA." Trespass to chattels was left open. — [Ninth Circuit opinion](https://cdn.ca9.uscourts.gov/datastore/opinions/2022/04/18/17-16783.pdf). The scraper still lost on contract: a November 2022 ruling found breach of LinkedIn's User Agreement, and a consent judgment with a permanent injunction followed on 8 December 2022. — [Proskauer](https://newmedialaw.proskauer.com/2022/12/08/hiq-and-linkedin-reach-proposed-settlement-in-landmark-scraping-case/)
- Meta v. Bright Data (N.D. Cal. 23 Jan 2024): "the Terms do not apply to Bright Data's logged-off scraping of publicly viewable data"; summary judgment for the scraper on contract. — [Order](https://storage.courtlistener.com/recap/gov.uscourts.cand.406956/gov.uscourts.cand.406956.181.0.pdf)
- X v. Bright Data (N.D. Cal. 9 May 2024): scraping contract claims dismissed under conflict pre-emption; the court worried that such terms shrink "the public domain" of non-copyrightable material. — [Order](https://s3.documentcloud.org/documents/24658681/x-v-bright-data.pdf). Contract claims were later revived and the case settled on confidential terms in June 2025, so there is no appellate ruling. — [Bloomberg Law](https://news.bloomberglaw.com/ip-law/musks-x-settles-data-scraping-dispute-against-israeli-data-firm)
- The other way: Reddit v. Anthropic. In 2026 a federal judge held the contract and tort claims were not pre-empted and sent the case back to state court. — [Crowell](https://www.crowell.com/en/insights/client-alerts/northern-district-of-california-court-holds-state-tort-and-contract-claims-not-preempted-by-federal-copyright-act-remands-reddit-v-anthropic-to-state-court). In September 2026 contract, interference and unfair-competition claims survived a demurrer. — [National Law Review](https://natlawreview.com/article/terms-service-just-got-teeth-reddits-scraping-suit-against-anthropic-survives). That article calls the September ruling federal, but a demurrer and the earlier remand point to San Francisco Superior Court ([Daily Journal](https://dailyjournal.com/article/393619-reddit-anthropic-clash-over-copyright-preemption-at-demurrer-hearing)).
- EU: Ryanair v. PR Aviation (C-30/14, 2015): for a database protected by neither right, the directive does "not preclude the author of such a database from laying down contractual limitations on its use by third parties, without prejudice to the applicable national law." — [C-30/14](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:62014CJ0030)
- For databases that are protected, art. 8 guarantees lawful users insubstantial extraction "for any purposes whatsoever". — [Directive 96/9/EC](https://eur-lex.europa.eu/legal-content/EN/TXT/HTML/?uri=CELEX:31996L0009)

### Inferences
- Contract risk is highest where you hold an account or API key, tick a box, or run a bot after notice. It is lowest for a person reading a public page and checking whether an entry exists.
- A static game has no live scraping. The exposure is at list-building time, so record how each list was built.
- Do not feed a restricted site's page to an LLM as a workaround: the act of access and copying is the same.

### Gaps
- None of these cases concerns a small developer copying a list of names. Damages exposure at this scale was not researched.

## 6. LLM output as a data source

### Takeaway
The main providers assign you what rights they have and allow commercial use, so there is no licence bar. The real issues are accuracy, thin or no copyright in your own machine-made lists, and the fact that an LLM does not clean restricted source material.

### Cited Findings
- OpenAI (terms effective 1 January 2026): "you (a) retain your ownership rights in Input and (b) own the Output. We hereby assign to you all our right, title, and interest, if any, in and to Output"; output "may not be unique". Restrictions include using Output "to develop models that compete with OpenAI" and to "Represent that Output was human-generated when it was not." You warrant that you have the rights needed for your input. — [OpenAI Terms of Use](https://openai.com/policies/row-terms-of-use/)
- Anthropic commercial terms: the customer "owns its Outputs" and Anthropic assigns its interest "(if any)"; no use to build a competing product. There is a third-party IP defence for paid commercial use, but not where the claim arises from the customer's modifications or inputs, or from trademark use of an output. Factual claims "should not be relied upon without independently checking their accuracy". — [Anthropic Commercial Terms](https://www.anthropic.com/legal/commercial-terms)
- Anthropic consumer terms similarly assign outputs, and say not to rely on them "without independently confirming their accuracy". — [Anthropic Consumer Terms](https://www.anthropic.com/legal/consumer-terms)
- US Copyright Office (January 2025): "prompts alone do not provide sufficient human control to make users of an AI system the authors of the output", though humans can own "the creative selection, coordination, or arrangement of material in the outputs". — [Copyright and AI, Part 2](https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf)
- Some data sources restrict AI use themselves: TMDB bars use of its content "in connection with" an ML or AI application, and BGG bars using its data to train AI. — [TMDB](https://www.themoviedb.org/api-terms-of-use), [BGG](https://web.archive.org/web/2026/https://boardgamegeek.com/wiki/page/XML_API_Terms_of_Use)

### Inferences
- "If any" matters: providers assign only what they have. They do not promise the output is free of others' rights outside the paid indemnity.
- An LLM asked for "all cheeses" returns facts, which are free. One asked to reproduce a named site's list or ranking may return protected selection.
- Your own lists may have little US copyright. Protection for the game rests more on code, art, brand and speed than on the lists.
- A credits line such as "Lists were compiled and checked with the help of AI tools" is accurate and avoids any "human-made" claim.

### Gaps
- Google's Gemini terms could not be fetched and were not checked.

## 7. A practical workflow and a model credits page

### Takeaway
Start from Wikidata and Wikipedia, keep a source and licence record per list, and publish one credits page linked from the game. That meets every attribution duty in the safe set.

### Cited Findings
- CC recommends Title, Author, Source and Licence ("TASL") for each item, says it should be clear which credit belongs to which material, and supports publishing credits on a separate web page. — [CC attribution practices](https://wiki.creativecommons.org/wiki/Recommended_practices_for_attribution)
- CC BY and BY-SA 4.0 also require a statement that the material was modified. — [CC BY 4.0 s.3(a)(1)(B)](https://creativecommons.org/licenses/by/4.0/legalcode.txt)
- No licence permits implying endorsement: CC s.2(a)(6), OGL "Non-endorsement". — [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/legalcode.txt), [OGL v3](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/)

### Inferences

**Rules for each new list**
1. Prefer Wikidata, then exhaustive Wikipedia lists, then US federal data, OGL and CC BY data.
2. Take names and facts only. Write every clue, hint and miss line yourself.
3. Use at least two sources and make your own cut. Never copy a ranked or "best of" list.
4. Record source URL, licence, date and what was taken. The list files already hold `source` and `checked`; a `licence` field would complete it.
5. Do not ship ODbL or NC data. Do not log in to, call the API of, or run a bot on IMDb, TMDB, BGG, Sporcle or AKC for this.
6. Avoid lists of invented facts from modern fiction.
7. Link "Credits" from the game's menu or footer, for free and paid players alike.

**Model credits page (sample wording; replace the items in square brackets)**

> **Where the lists come from**
>
> The answer lists were put together from public sources, then edited, corrected and marked for this game. Mistakes are ours. None of the sources below sponsors or endorses the game.
>
> **Wikipedia.** Lists marked W were compiled with the help of these Wikipedia articles, by their contributors: [List of islands], [List of pasta], [List of sharks]. Wikipedia text is available under the [Creative Commons Attribution-ShareAlike 4.0 licence](https://creativecommons.org/licenses/by-sa/4.0/). We took names and facts, and changed, added and removed entries.
>
> **Wikidata.** Some names and facts come from [Wikidata](https://www.wikidata.org/), released under [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/).
>
> **GeoNames.** Island and place names include data from [GeoNames](https://www.geonames.org/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changed: we selected, renamed and combined entries.
>
> **Glottolog.** Language facts use [Glottolog 5.4](https://glottolog.org/), edited by Hammarström, Forkel, Haspelmath and Bank, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Changed: we selected and simplified entries.
>
> **US government data.** Some facts come from the [U.S. Geological Survey] and [USDA FoodData Central], which are in the public domain in the United States.
>
> **UK government data** (only if used). Contains public sector information licensed under the [Open Government Licence v3.0](https://www.nationalarchives.gov.uk/doc/open-government-licence/version/3/).
>
> **Names and brands.** Film titles, product names and brand names belong to their owners and are used only to name the things themselves.
>
> Found a mistake, or something of yours that should be credited differently? [Contact].

**Add only if a list is treated as adapted CC BY-SA material**

> The list "[Pasta shapes]" is adapted from the Wikipedia article [List of pasta] and is available under [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). Download: [pasta.json]. The rest of the game is not covered by this licence.

**Terms of service wording to include:** "Some lists include material under open licences, shown on the Credits page. Nothing in these terms limits the rights those licences give you." This avoids the bar on extra restrictions in BY-SA s.3(b)(3).

**Where a lawyer is needed**
- Before shipping any ODbL-derived or CC BY-SA-adapted list inside the paid pass.
- If the developer is based in, or sets up a company in, the EU or UK, since that changes the database-right analysis on both sides.
- Lists built mainly from one EU or UK commercial or institutional database.
- Any list about a modern fictional world, or any paid pack, title or advert built on a brand.
- On receiving a cease-and-desist letter. Stop using that source at once and get advice before replying.

### Gaps
- The developer's country is not known. It decides who can hold database rights in the game's lists and which contract law applies.
- Consumer, tax and privacy law for the paid pass were outside this brief.
