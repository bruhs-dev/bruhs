import type { APIRoute } from "astro";
import type { Day } from "../../data/course.ts";
import { days } from "../../data/days.ts";
import { lists } from "../../data/lists/index.ts";
import { question } from "../../data/question.ts";
import type { Questions } from "../../game/question.ts";

/** One file for each day, so a day's questions never ship with the page. */
export const getStaticPaths = () => days.map((day, index) => ({ params: { day: String(index + 1) }, props: { day } }));

export const GET: APIRoute<{ day: Day }> = ({ props: { day } }) => {
	const all = (ids: string[]) => ids.map((id) => question(id, lists));
	return Response.json({ east: all(day.east), west: all(day.west) } satisfies Questions);
};
