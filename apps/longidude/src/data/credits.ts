import type { List } from "./list.ts";

/** Whose work a list may be built on, and what their terms ask of a game that people pay for. */
export interface Credit {
	name: string;
	/** The people to name, when it asks for that. */
	by?: string;
	/** The start of every address it covers. */
	at: string;
	licence: string;
	terms: string;
	/** What was taken, and that it was changed. */
	used: string;
	/** Words its licence asks to be shown. */
	notice?: string;
}

const CC_BY = { licence: "CC BY 4.0", terms: "https://creativecommons.org/licenses/by/4.0/" };

/**
 * Every source a list cites has to be here, and the tests hold the lists to it. Leave out anything that bars commercial
 * use, or that would have the lists given away under its own terms. `docs/data-sources/report.md` says which do.
 */
export const CREDITS: readonly Credit[] = [
	{
		name: "Wikipedia",
		at: "https://en.wikipedia.org/",
		licence: "CC BY-SA 4.0",
		terms: "https://creativecommons.org/licenses/by-sa/4.0/",
		used: "Names and facts for every list, by the people who wrote the articles below. We added, removed and corrected entries.",
	},
	{
		name: "Wikidata",
		at: "https://www.wikidata.org/",
		licence: "CC0 1.0",
		terms: "https://creativecommons.org/publicdomain/zero/1.0/",
		used: "Names and facts, checked against our own.",
	},
	{ name: "GeoNames", at: "https://www.geonames.org/", ...CC_BY, used: "Continents, borders and capitals. We chose which to use, and marked the ones people argue about." },
	{ name: "Glottolog", by: "Harald Hammarström, Robert Forkel, Martin Haspelmath and Sebastian Bank", at: "https://glottolog.org", ...CC_BY, used: "Names and facts about languages. We chose which to use, and shortened them." },
	{ name: "World Register of Marine Species", at: "https://www.marinespecies.org/", ...CC_BY, used: "Which animals live in the sea. We chose which to use." },
	{
		name: "ISO 639-3",
		by: "SIL International",
		at: "https://iso639-3.sil.org/",
		licence: "SIL’s terms of use",
		terms: "https://iso639-3.sil.org/code_tables/download_tables",
		used: "Names of languages. None of its codes are in the game.",
	},
	{
		name: "Unicode CLDR",
		at: "https://github.com/unicode-org/cldr-json",
		licence: "Unicode License v3",
		terms: "https://www.unicode.org/license.txt",
		used: "Names of languages and the scripts they are written in. We chose which to use.",
		notice: `UNICODE LICENSE V3. COPYRIGHT AND PERMISSION NOTICE. Copyright © 2015-2024 Unicode, Inc.

NOTICE TO USER: Carefully read the following legal agreement. BY DOWNLOADING, INSTALLING, COPYING OR OTHERWISE USING DATA FILES, AND/OR SOFTWARE, YOU UNEQUIVOCALLY ACCEPT, AND AGREE TO BE BOUND BY, ALL OF THE TERMS AND CONDITIONS OF THIS AGREEMENT. IF YOU DO NOT AGREE, DO NOT DOWNLOAD, INSTALL, COPY, DISTRIBUTE OR USE THE DATA FILES OR SOFTWARE.

Permission is hereby granted, free of charge, to any person obtaining a copy of data files and any associated documentation (the "Data Files") or software and any associated documentation (the "Software") to deal in the Data Files or Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, and/or sell copies of the Data Files or Software, and to permit persons to whom the Data Files or Software are furnished to do so, provided that either (a) this copyright and permission notice appear with all copies of the Data Files or Software, or (b) this copyright and permission notice appear in associated Documentation.

THE DATA FILES AND SOFTWARE ARE PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT OF THIRD PARTY RIGHTS.

IN NO EVENT SHALL THE COPYRIGHT HOLDER OR HOLDERS INCLUDED IN THIS NOTICE BE LIABLE FOR ANY CLAIM, OR ANY SPECIAL INDIRECT OR CONSEQUENTIAL DAMAGES, OR ANY DAMAGES WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THE DATA FILES OR SOFTWARE.

Except as contained in this notice, the name of a copyright holder shall not be used in advertising or otherwise to promote the sale, use or other dealings in these Data Files or Software without prior written authorization of the copyright holder.`,
	},
	{
		name: "CSS Color Module Level 4",
		by: "W3C",
		at: "https://www.w3.org/TR/css-color-4/",
		licence: "W3C Document License",
		terms: "https://www.w3.org/copyright/document-license-2023/",
		used: "Names of colors.",
		notice: "Copyright © 2026 W3C®. This software or document includes material copied from or derived from CSS Color Module Level 4, https://www.w3.org/TR/css-color-4/.",
	},
	{
		name: "Familiarity estimates",
		by: "Marc Brysbaert, Gonzalo Martínez and Pedro Reviriego",
		at: "https://osf.io/c2yef/",
		...CC_BY,
		used: "A check on which names most people know. The choices are ours.",
	},
	{
		name: "QRank",
		at: "https://qrank.toolforge.org/",
		licence: "CC0 1.0",
		terms: "https://creativecommons.org/publicdomain/zero/1.0/",
		used: "The same check, from how often pages are read.",
	},
];

export const creditFor = (url: string): Credit | undefined => CREDITS.find(({ at }) => url.startsWith(at));

/** "List of dog breeds" for a Wikipedia address. */
export const articleOf = (url: string): string => decodeURIComponent(new URL(url).pathname.replace(/^\/wiki\//, "")).replaceAll("_", " ").replace(/^Category:/, "");

/** The Wikipedia pages each list came from, in order of the lists' names. */
export const articles = (lists: Record<string, List>) =>
	Object.values(lists)
		.map(({ id, source }) => ({ id, pages: source.filter((url) => creditFor(url)?.name === "Wikipedia") }))
		.sort((a, b) => a.id.localeCompare(b.id));
