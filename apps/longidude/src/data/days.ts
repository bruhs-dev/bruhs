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
	{
		east: ["long dinosaurs", "long buildings house", "long drinks caffeine", "long fish word", "long gods norse", "long trees H"],
		west: ["short colors", "short desserts pie", "short pasta S", "short furniture sleep", "short vehicles rails", "short dances britain"],
	},
	{
		east: ["long dances", "long vehicles A", "long tools measure", "long flowers woody", "long furniture keep", "long shapes straight"],
		west: ["short films", "short animals H", "short spices leaf", "short games word", "short drinks milk", "short clothes head"],
	},
	{
		east: ["long elements", "long colors blue", "long fish B", "long desserts frozen", "long drinks hot", "long languages india"],
		west: ["short furniture", "short vehicles P", "short shapes solid", "short tools cut", "short buildings shop", "short trees conifer"],
	},
	{
		east: ["long games", "long tools H", "long flowers daisy", "long trees britain", "long countries europe", "long islands country"],
		west: ["short pasta", "short films number", "short colors flower", "short sports M", "short dances usa", "short clothes under"],
	},
	{
		east: ["long gods", "long shapes curve", "long spices mint", "long vehicles fly", "long drinks R", "long desserts cookie"],
		west: ["short islands", "short games dice", "short buildings live", "short animals M", "short instruments hit", "short furniture table"],
	},
	{
		east: ["long tools", "long islands greece", "long games none", "long flowers climb", "long countries N", "long instruments strings"],
		west: ["short vehicles", "short films late", "short trees color", "short dances pair", "short body T", "short sports water"],
	},
	{
		east: ["long spices", "long drinks mixed", "long furniture child", "long dogs S", "long dances europe", "long vehicles animal"],
		west: ["short desserts", "short shapes more", "short buildings B", "short colors green", "short gods roman", "short flowers bulb"],
	},
	{
		east: ["long colors", "long fish fresh", "long pasta filled", "long trees crop", "long gods greek", "long flowers S"],
		west: ["short drinks", "short islands med", "short vehicles unpowered", "short tools hit", "short sports summer", "short dances S"],
	},
	{
		east: ["long furniture", "long animals sea", "long spices leaf", "long drinks H", "long games word", "long films sequel"],
		west: ["short shapes", "short desserts france", "short languages C", "short trees state", "short buildings worship", "short fish animal"],
	},
	{
		east: ["long flowers", "long buildings A", "long desserts cake", "long shapes smooth", "long tools garden", "long fish shark"],
		west: ["short games", "short spices chili", "short sports fight", "short pasta long", "short drinks G", "short films pixar"],
	},
	{
		east: ["long trees", "long films oneword", "long gods sky", "long furniture C", "long dances ballroom", "long games solo"],
		west: ["short cars", "short countries americas", "short body F", "short colors blue", "short desserts frozen", "short animals horns"],
	},
	{
		east: ["long buildings", "long desserts choc", "long vehicles C", "long tools power", "long pasta short", "long islands usa"],
		west: ["short gods", "short films early", "short trees R", "short languages dead", "short drinks soda", "short fish flat"],
	},
	{
		east: ["long films", "long body bone", "long furniture sit", "long trees conifer", "long drinks milk", "long fish T"],
		west: ["short dances", "short spices mint", "short tools turn", "short flowers animal", "short dogs B", "short islands uk"],
	},
	{
		east: ["long pasta", "long flowers state", "long colors red", "long animals R", "long gods egypt", "long vehicles two"],
		west: ["short fish", "short buildings house", "short trees crop", "short sports snow", "short desserts cookie", "short clothes T"],
	},
	{
		east: ["long shapes", "long drinks alcohol", "long spices P", "long dances latin", "long games cards", "long desserts pie"],
		west: ["short languages", "short fruits P", "short flowers woody", "short islands caribbean", "short animals sea", "short furniture keep"],
	},
	{
		east: ["long vehicles", "long colors B", "long films number", "long capitals europe", "long sports racket", "long flowers bulb"],
		west: ["short tools", "short countries B", "short fish shark", "short shapes curve", "short body pair", "short buildings stay"],
	},
	{
		east: ["long islands", "long furniture sleep", "long shapes four", "long desserts france", "long buildings M", "long countries africa"],
		west: ["short flowers", "short trees britain", "short pasta filled", "short drinks caffeine", "short games board", "short dances M"],
	},
	{
		east: ["long drinks", "long pasta tube", "long dances usa", "long colors green", "long games dice", "long flowers M"],
		west: ["short spices", "short films sequel", "short islands country", "short gods goddess", "short clothes legs", "short vehicles D"],
	},
	{
		east: ["long desserts", "long spices chili", "long shapes more", "long islands uk", "long trees color", "long animals K"],
		west: ["short buildings", "short furniture sit", "short flowers climb", "short fish word", "short colors P", "short pasta short"],
	},
	{
		east: ["long fish", "long colors food", "long pasta long", "long furniture table", "long tools hit", "long games C"],
		west: ["short trees", "short desserts cake", "short drinks mixed", "short shapes straight", "short vehicles fly", "short islands L"],
	},
];
