/** The guide as the site reads it: AGENTS.md and the files beside it, as one text. */
import { readFileSync } from "node:fs";
import { GUIDE_FILES, joinGuide } from "../src/site/guide.ts";

const read = (name) => readFileSync(new URL(`../../../packages/ui/${name}`, import.meta.url), "utf8");

export const agentsText = read("AGENTS.md");
export const guideText = joinGuide(agentsText, Object.fromEntries(Object.keys(GUIDE_FILES).map((name) => [name, read(`guide/${name}.md`)])));
