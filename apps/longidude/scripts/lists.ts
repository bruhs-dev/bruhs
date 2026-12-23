/** Reports on lists, so mistakes stand out. Usage: node scripts/lists.ts [list id]... */
import { readdirSync } from "node:fs";
import { flaw } from "../src/data/course.ts";
import { type List, fitting, weakness } from "../src/data/list.ts";
import { SPELLINGS } from "../src/data/spelling.ts";
import { size } from "../src/game/letters.ts";
import { fold } from "../src/game/match.ts";

const folder = new URL("../src/data/lists/", import.meta.url);
const wanted = process.argv.slice(2);
let bad = 0;
for (const file of readdirSync(folder).filter((name) => name.endsWith(".ts") && name !== "index.ts").sort()) {
	const { default: list } = (await import(new URL(file, folder).href)) as { default: List };
	if (wanted.length > 0 && !wanted.includes(list.id)) continue;
	const every = list.entries.flatMap((entry) => entry.names);
	const known = every.filter((name) => name.known).length;
	console.log(`\n${list.id}: ${list.entries.length} things, ${every.length} names, ${known} well known`);

	const seen = new Map<string, string>();
	for (const [at, entry] of list.entries.entries()) {
		for (const { name } of entry.names) {
			const key = fold(name).replace(/ /g, "");
			const where = `${at}`;
			if (!name) (bad++, console.log(`  ERROR empty name in "${entry.names[0].name}"`));
			if (seen.has(key)) (bad++, console.log(`  ERROR "${name}" is there twice`));
			seen.set(key, where);
		}
	}
	const byLength = [...every].filter((name) => !name.short).sort((a, b) => size(a.name) - size(b.name));
	const show = (names: typeof every) => names.map(({ name, known: star }) => `${star ? "*" : ""}${name} ${size(name)}`).join(", ");
	console.log(`  shortest: ${show(byLength.slice(0, 8))}`);
	console.log(`  longest: ${show(byLength.slice(-8).reverse())}`);

	/** What keeps a question out of the days, each way. */
	const ways = (twist = "") =>
		["long", "short"].flatMap((way) => {
			const why = flaw(`${way} ${list.id} ${twist}`.trim(), { [list.id]: list });
			return why ? [`${way === "long" ? "most" : "fewest"} letters can't be asked: ${why}`] : [];
		}).map((why) => `\n    ${why}`).join("");
	console.log(`  the whole list${ways() || " works both ways"}`);
	for (const [fact, { ask, named }] of Object.entries(list.facts)) {
		for (const { names, facts } of list.entries) {
			if (named && facts.has(fact) && !names.some(({ name }) => named.test(name))) (bad++, console.log(`  ERROR ${names[0].name} is marked ${fact}, but its name isn't`));
		}
		const fits = fitting(list, fact);
		const sure = fits.filter((entry) => !entry.maybe.has(fact)).flatMap((entry) => entry.names).filter((name) => name.known && !name.short);
		sure.sort((a, b) => size(a.name) - size(b.name));
		const weak = weakness(list, fact);
		if (weak) bad++;
		console.log(`  ${weak ? `ERROR ${weak}` : "ok"} ${fact}, "${ask}": ${fits.length} answers, best known ${show([...sure.slice(0, 1), ...sure.slice(-1)])}${weak ? "" : ways(fact)}`);
	}
	console.log(`  spellings that work: ${SPELLINGS.filter((twist) => !ways(twist)).join(" ")}`);
	const works = (twist: string) => ["long", "short"].filter((way) => !flaw(`${way} ${list.id} ${twist}`, { [list.id]: list })).length;
	const both = Object.keys(list.facts).map((fact) => `${fact} ${SPELLINGS.reduce((sum, spelled) => sum + works(`${fact}+${spelled}`), 0)}`);
	console.log(`  questions with a fact and a spelling: ${both.join(", ")}`);
}
if (bad > 0) {
	console.log(`\n${bad} to fix`);
	process.exitCode = 1;
}
