import { list } from "../list.ts";

export default list({
	id: "states",
	one: "US state",
	source: [
		"https://en.wikipedia.org/wiki/List_of_states_and_territories_of_the_United_States",
		"https://en.wikipedia.org/wiki/List_of_U.S._states_and_territories_by_coastline",
		"https://en.wikipedia.org/wiki/Canada%E2%80%93United_States_border",
		"https://en.wikipedia.org/wiki/Thirteen_Colonies",
		"https://en.wikipedia.org/wiki/Great_Lakes_region",
		"https://en.wikipedia.org/wiki/Mississippi_River",
	],
	checked: "2026-12-22",
	facts: {
		sea: { ask: "US state that touches the sea", miss: "That one doesn't touch the sea." },
		canada: { ask: "US state that borders Canada", miss: "That one doesn't border Canada." },
		first: { ask: "US state that was one of the first 13", miss: "That one wasn't one of the first 13." },
		lakes: { ask: "US state that touches a Great Lake", miss: "That one doesn't touch a Great Lake." },
		river: { ask: "US state that touches the Mississippi River", miss: "That one doesn't touch the Mississippi River." },
	},
	names: `
		*Alabama | sea
		*Alaska | sea canada
		*Arizona
		Arkansas | river
		*California | sea
		*Colorado
		*Connecticut | sea first
		Delaware | sea first
		*Florida | sea
		*Georgia | sea first
		*Hawaii | sea
		Idaho | canada
		*Illinois | lakes river
		*Indiana | lakes
		*Iowa | river
		*Kansas
		*Kentucky | river
		*Louisiana | sea river
		*Maine | sea canada
		*Maryland | sea first
		*Massachusetts | sea first
		*Michigan | canada lakes
		*Minnesota | canada lakes river
		*Mississippi | sea river
		Missouri | river
		*Montana | canada
		Nebraska
		*Nevada
		New Hampshire | sea canada first
		*New Jersey | sea first
		*New Mexico
		*New York | sea canada first lakes
		*North Carolina | sea first
		*North Dakota | canada
		*Ohio | canada? lakes
		*Oklahoma
		*Oregon | sea
		*Pennsylvania | canada? first lakes
		*Rhode Island | sea first
		*South Carolina | sea first
		South Dakota
		*Tennessee | river
		*Texas | sea
		*Utah
		Vermont | canada
		*Virginia | sea first
		*Washington | sea canada
		West Virginia
		*Wisconsin | lakes river
		*Wyoming
	`,
	wrong: [
		{ say: ["Washington DC", "DC", "District of Columbia", "Columbia"], why: "Washington, D.C. is a district and not a state." },
		{ say: ["Puerto Rico", "Guam", "American Samoa", "US Virgin Islands", "Virgin Islands", "Northern Mariana Islands"], why: "That is a US territory and not a state." },
		{ say: ["Dakota"], why: "There are two, North Dakota and South Dakota." },
		{ say: ["Carolina"], why: "There are two, North Carolina and South Carolina." },
		{ say: ["East Virginia"], why: "There is a West Virginia, but no East Virginia." },
		{ say: ["New England", "Midwest", "Deep South", "Appalachia"], why: "That is a region of several states." },
		{ say: ["Long Island", "Manhattan", "Brooklyn", "New York City", "NYC", "Buffalo"], why: "That is part of the state of New York." },
		{ say: ["Los Angeles", "LA", "San Francisco", "San Diego", "Hollywood", "Sacramento"], why: "That is a city in California." },
		{ say: ["Chicago"], why: "That is a city in Illinois." },
		{ say: ["Las Vegas", "Vegas", "Reno"], why: "That is a city in Nevada." },
		{ say: ["Miami", "Orlando", "Tampa"], why: "That is a city in Florida." },
		{ say: ["Boston"], why: "That is the capital of Massachusetts." },
		{ say: ["Houston", "Dallas", "Austin", "San Antonio"], why: "That is a city in Texas." },
		{ say: ["Philadelphia", "Pittsburgh"], why: "That is a city in Pennsylvania." },
		{ say: ["Detroit"], why: "That is a city in Michigan." },
		{ say: ["Seattle"], why: "That is a city in Washington." },
		{ say: ["Atlanta"], why: "That is the capital of Georgia." },
		{ say: ["New Orleans"], why: "That is a city in Louisiana." },
		{ say: ["Nashville", "Memphis"], why: "That is a city in Tennessee." },
		{ say: ["Denver"], why: "That is the capital of Colorado." },
		{ say: ["Phoenix"], why: "That is the capital of Arizona." },
		{ say: ["Baltimore"], why: "That is a city in Maryland." },
		{ say: ["Ontario", "Quebec", "Alberta", "British Columbia", "Manitoba", "Nova Scotia", "Saskatchewan", "Toronto"], why: "That is in Canada." },
		{ say: ["Mexico", "Canada", "Cuba"], why: "That is a country." },
	],
	filler: ["state"],
});
