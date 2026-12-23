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
	{ name: "GeoNames", at: "https://www.geonames.org/", ...CC_BY, used: "Names of cities, continents, borders and capitals. We chose which to use, and marked the ones people argue about." },
	{ name: "Glottolog", by: "Harald Hammarström, Robert Forkel, Martin Haspelmath and Sebastian Bank", at: "https://glottolog.org", ...CC_BY, used: "Names and facts about languages. We chose which to use, and shortened them." },
	{ name: "World Register of Marine Species", at: "https://www.marinespecies.org/", ...CC_BY, used: "Which animals live in the sea. We chose which to use." },
	{
		name: "O*NET 31.1 Database",
		by: "the U.S. Department of Labor, Employment and Training Administration (USDOL/ETA)",
		at: "https://www.onetcenter.org/",
		...CC_BY,
		used: "Names of jobs. Bruhs has modified some of this information. USDOL/ETA has not approved, endorsed, or tested these modifications. O*NET® is a trademark of USDOL/ETA.",
	},
	{
		name: "Baby names from Social Security card applications",
		by: "the U.S. Social Security Administration",
		at: "https://www.ssa.gov/",
		licence: "CC0 1.0",
		terms: "https://creativecommons.org/publicdomain/zero/1.0/",
		used: "First names, and how often each has been given to girls and to boys. We chose which to use.",
	},
	{
		name: "IOC World Bird List 15.2",
		by: "Frank Gill, David Donsker and Pamela Rasmussen",
		at: "https://www.worldbirdnames.org/",
		licence: "CC BY 3.0",
		terms: "https://creativecommons.org/licenses/by/3.0/",
		used: "Names of birds and the families they belong to. We chose which to use, and shortened them.",
	},
	{
		name: "Name Suggestion Index",
		by: "its contributors",
		at: "https://github.com/osmlab/name-suggestion-index",
		licence: "BSD 3-Clause",
		terms: "https://github.com/osmlab/name-suggestion-index/blob/main/LICENSE.md",
		used: "Names of restaurant chains. We chose which to use.",
		notice: `Copyright 2026, name-suggestion-index contributors

Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:

1. Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.

2. Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.

3. Neither the name of the copyright holder nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT HOLDER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.`,
	},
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
