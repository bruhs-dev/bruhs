import type { Day } from "./course.ts";

/**
 * Each day's two voyages of six questions, in order. The first of a voyage is open, one names a first letter and the rest
 * name a fact. `node scripts/days.ts` writes more, and `test/data.test.ts` holds the rules.
 */
export const days: Day[] = [
	{
		east: ["long animals", "long sports ball", "long body pair", "long languages america", "long cars britain", "long capitals B"],
		west: ["short vegetables", "short states first", "short countries island", "short clothes C", "short dinosaurs cretaceous", "short fruits tree"],
	},
	{
		east: ["long instruments", "long dinosaurs plants", "long countries I", "long clothes sleeves", "long vegetables leafy", "long states sea"],
		west: ["short sports", "short elements gas", "short capitals dry", "short languages script", "short dogs herding", "short animals B"],
	},
	{
		east: ["long body", "long languages africa", "long sports S", "long capitals africa", "long animals bird", "long cars usa"],
		west: ["short states", "short vegetables bean", "short dinosaurs jurassic", "short countries dry", "short clothes B", "short cheeses britain"],
	},
	{
		east: ["long clothes", "long instruments keys", "long elements nonmetal", "long countries C", "long vegetables fruit", "long dinosaurs america"],
		west: ["short capitals", "short animals insect", "short body bone", "short dogs britain", "short languages india", "short sports T"],
	},
	{
		east: ["long dogs", "long capitals small", "long cars person", "long states canada", "long sports fight", "long animals P"],
		west: ["short fruits", "short elements letter", "short countries asia", "short vegetables C", "short instruments orchestra", "short clothes feet"],
	},
	{
		east: ["long countries", "long instruments T", "long clothes under", "long vegetables cabbage", "long languages europe", "long body leg"],
		west: ["short cheeses", "short sports racket", "short dogs terrier", "short cars japan", "short capitals asia", "short animals D"],
	},
	{
		east: ["long cars", "long states first", "long capitals americas", "long sports water", "long animals O", "long fruits citrus"],
		west: ["short dinosaurs", "short countries africa", "short clothes P", "short instruments blow", "short vegetables underground", "short body head"],
	},
	{
		east: ["long vegetables", "long instruments hit", "long clothes S", "long languages dead", "long elements gas", "long countries americas"],
		west: ["short animals", "short states sea", "short fruits stone", "short capitals europe", "short sports R", "short cars britain"],
	},
	{
		east: ["long states", "long dogs herding", "long sports F", "long cheeses britain", "long animals horns", "long capitals dry"],
		west: ["short body", "short instruments strings", "short languages america", "short clothes sleeves", "short vegetables leafy", "short countries M"],
	},
	{
		east: ["long languages", "long dinosaurs cretaceous", "long countries island", "long clothes head", "long fruits tree", "long body B"],
		west: ["short elements", "short dogs hound", "short sports S", "short cars usa", "short capitals africa", "short animals bird"],
	},
	{
		east: ["long capitals", "long instruments orchestra", "long animals T", "long elements letter", "long dogs britain", "long sports summer"],
		west: ["short clothes", "short dinosaurs america", "short countries europe", "short vegetables fruit", "short languages africa", "short body S"],
	},
	{
		east: ["long fruits", "long clothes feet", "long dinosaurs jurassic", "long languages A", "long body arm", "long countries dry"],
		west: ["short dogs", "short elements nonmetal", "short animals C", "short sports ball", "short capitals small", "short cars person"],
	},
	{
		east: ["long sports", "long vegetables B", "long dogs terrier", "long instruments blow", "long animals insect", "long capitals asia"],
		west: ["short countries", "short languages europe", "short body leg", "short fruits citrus", "short clothes H", "short dinosaurs plants"],
	},
	{
		east: ["long cheeses", "long fruits P", "long countries asia", "long languages script", "long clothes legs", "long body inside"],
		west: ["short instruments", "short capitals americas", "short sports H", "short animals fly", "short dogs germany", "short vegetables cabbage"],
	},
];
