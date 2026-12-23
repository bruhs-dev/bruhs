/** Reports on lists, so mistakes stand out. Usage: node scripts/lists.ts [list id]... */
import { readdirSync } from "node:fs";
import { type List, fitting, initial, weakness } from "../src/data/list.ts";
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

	for (const [fact, { ask }] of Object.entries(list.facts)) {
		const fits = fitting(list, fact);
		const sure = fits.filter((entry) => !entry.maybe.has(fact)).flatMap((entry) => entry.names).filter((name) => name.known && !name.short);
		sure.sort((a, b) => size(a.name) - size(b.name));
		const weak = weakness(list, fact);
		if (weak) bad++;
		console.log(`  ${weak ? `ERROR ${weak}` : "ok"} ${fact}, "${ask}": ${fits.length} answers, best known ${show([...sure.slice(0, 1), ...sure.slice(-1)])}`);
	}
	const initials = [...new Set(every.map(({ name }) => initial(name)))].sort();
	console.log(`  letters that work: ${initials.filter((letter) => /[A-Z]/.test(letter) && !weakness(list, letter)).join(" ")}`);
}
if (bad > 0) {
	console.log(`\n${bad} to fix`);
	process.exitCode = 1;
}
