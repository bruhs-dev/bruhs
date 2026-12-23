import type { Day } from "./course.ts";

/**
 * Each day's two voyages of six questions, in order. The first of a voyage is open. Then come one first letter, one
 * other spelling twist and three facts, in any order. `node scripts/days.ts` writes more, and `test/data.test.ts` holds the rules.
 */
export const days: Day[] = [
	{
		east: ["long animals", "long islands same", "long body pair", "long languages america", "long cars britain", "long capitals B"],
		west: ["short vegetables", "short drinks has-J", "short countries island", "short clothes C", "short dinosaurs cretaceous", "short fruits tree"],
	},
	{
		east: ["long instruments", "long dinosaurs plants", "long countries I", "long clothes has-M", "long vegetables leafy", "long states sea"],
		west: ["short sports", "short islands no-A", "short capitals dry", "short languages script", "short dogs herding", "short animals B"],
	},
	{
		east: ["long body", "long languages africa", "long sports S", "long capitals africa", "long animals double", "long cars usa"],
		west: ["short states", "short desserts same", "short dinosaurs jurassic", "short countries dry", "short clothes B", "short cheeses britain"],
	},
	{
		east: ["long clothes", "long instruments keys", "long islands double", "long countries C", "long vegetables fruit", "long dinosaurs america"],
		west: ["short capitals", "short animals insect", "short films has-F", "short dogs britain", "short languages india", "short sports T"],
	},
	{
		east: ["long dogs", "long capitals small", "long cars person", "long trees end-N", "long sports fight", "long animals P"],
		west: ["short fruits", "short elements letter", "short desserts no-E", "short vegetables C", "short instruments orchestra", "short clothes feet"],
	},
	{
		east: ["long countries", "long instruments T", "long clothes under", "long vegetables cabbage", "long languages europe", "long drinks has-Q"],
		west: ["short cheeses", "short sports racket", "short dogs terrier", "short colors end-D", "short capitals asia", "short animals D"],
	},
	{
		east: ["long cars", "long states first", "long capitals americas", "long trees has-H", "long animals O", "long fruits citrus"],
		west: ["short dinosaurs", "short countries africa", "short clothes P", "short instruments blow", "short vegetables underground", "short body double"],
	},
	{
		east: ["long vegetables", "long instruments hit", "long clothes S", "long languages dead", "long shapes no-E", "long countries americas"],
		west: ["short animals", "short vehicles double", "short fruits stone", "short capitals europe", "short sports R", "short cars britain"],
	},
	{
		east: ["long states", "long dogs herding", "long sports F", "long vehicles same", "long animals horns", "long capitals dry"],
		west: ["short body", "short instruments strings", "short languages america", "short clothes end-S", "short vegetables leafy", "short countries M"],
	},
	{
		east: ["long languages", "long islands has-Y", "long countries island", "long clothes head", "long fruits tree", "long body B"],
		west: ["short elements", "short dogs hound", "short sports S", "short cars usa", "short fish end-H", "short animals bird"],
	},
	{
		east: ["long capitals", "long instruments orchestra", "long animals T", "long elements letter", "long dogs britain", "long drinks end-H"],
		west: ["short clothes", "short dinosaurs america", "short countries europe", "short furniture no-E", "short languages africa", "short body S"],
	},
	{
		east: ["long fruits", "long clothes feet", "long shapes double", "long languages A", "long body arm", "long countries dry"],
		west: ["short dogs", "short elements nonmetal", "short animals C", "short sports has-J", "short capitals small", "short cars person"],
	},
	{
		east: ["long sports", "long vegetables B", "long dogs terrier", "long instruments blow", "long animals insect", "long capitals has-J"],
		west: ["short countries", "short languages europe", "short body end-T", "short fruits citrus", "short clothes H", "short dinosaurs plants"],
	},
	{
		east: ["long cheeses", "long fruits P", "long countries has-Z", "long languages script", "long clothes legs", "long body inside"],
		west: ["short instruments", "short capitals americas", "short sports H", "short animals double", "short dogs germany", "short vegetables cabbage"],
	},
	{
		east: ["long dinosaurs", "long buildings house", "long drinks has-J", "long fish word", "long gods norse", "long trees H"],
		west: ["short colors", "short desserts pie", "short pasta S", "short furniture sleep", "short shapes no-E", "short dances britain"],
	},
	{
		east: ["long dances", "long vehicles A", "long tools measure", "long capitals no-A", "long furniture keep", "long shapes straight"],
		west: ["short films", "short animals H", "short spices leaf", "short games word", "short drinks milk", "short countries has-G"],
	},
	{
		east: ["long elements", "long colors blue", "long fish B", "long desserts frozen", "long instruments double", "long languages india"],
		west: ["short furniture", "short vehicles P", "short shapes solid", "short tools cut", "short buildings shop", "short trees has-B"],
	},
	{
		east: ["long games", "long tools H", "long flowers daisy", "long trees britain", "long countries same", "long islands country"],
		west: ["short pasta", "short films number", "short colors flower", "short sports M", "short capitals double", "short clothes under"],
	},
	{
		east: ["long gods", "long shapes curve", "long spices mint", "long vehicles fly", "long drinks R", "long desserts no-A"],
		west: ["short islands", "short countries has-H", "short buildings live", "short animals M", "short instruments hit", "short furniture table"],
	},
	{
		east: ["long tools", "long capitals has-D", "long games none", "long flowers climb", "long countries N", "long instruments strings"],
		west: ["short vehicles", "short films late", "short trees end-A", "short dances pair", "short body T", "short sports water"],
	},
	{
		east: ["long spices", "long drinks mixed", "long furniture child", "long dogs S", "long dances europe", "long islands no-A"],
		west: ["short desserts", "short shapes more", "short buildings B", "short colors green", "short gods roman", "short fish has-K"],
	},
	{
		east: ["long colors", "long fish fresh", "long pasta filled", "long trees crop", "long body double", "long flowers S"],
		west: ["short drinks", "short islands med", "short vehicles unpowered", "short tools hit", "short animals has-Z", "short dances S"],
	},
	{
		east: ["long furniture", "long clothes same", "long spices leaf", "long drinks H", "long games word", "long films sequel"],
		west: ["short shapes", "short desserts france", "short languages C", "short trees state", "short fruits end-T", "short fish animal"],
	},
	{
		east: ["long flowers", "long buildings A", "long countries end-S", "long shapes smooth", "long tools garden", "long fish shark"],
		west: ["short games", "short spices chili", "short islands same", "short pasta long", "short drinks G", "short films pixar"],
	},
	{
		east: ["long trees", "long films oneword", "long states has-L", "long furniture C", "long dances ballroom", "long games solo"],
		west: ["short cars", "short countries americas", "short body F", "short colors blue", "short desserts frozen", "short instruments double"],
	},
	{
		east: ["long buildings", "long desserts choc", "long vehicles C", "long tools no-E", "long pasta short", "long islands usa"],
		west: ["short gods", "short films early", "short trees R", "short fruits end-E", "short drinks soda", "short fish flat"],
	},
	{
		east: ["long films", "long body bone", "long clothes has-J", "long trees conifer", "long drinks milk", "long fish T"],
		west: ["short dances", "short spices mint", "short tools turn", "short flowers animal", "short dogs B", "short capitals no-A"],
	},
	{
		east: ["long pasta", "long tools end-S", "long colors red", "long animals R", "long gods egypt", "long vehicles two"],
		west: ["short fish", "short buildings house", "short trees crop", "short sports snow", "short desserts has-W", "short clothes T"],
	},
	{
		east: ["long shapes", "long drinks alcohol", "long spices P", "long dances latin", "long games cards", "long fish end-Y"],
		west: ["short languages", "short fruits P", "short flowers woody", "short islands caribbean", "short animals sea", "short films has-K"],
	},
	{
		east: ["long vehicles", "long colors B", "long films number", "long capitals double", "long sports racket", "long flowers bulb"],
		west: ["short tools", "short countries B", "short dogs end-R", "short shapes curve", "short body pair", "short buildings stay"],
	},
	{
		east: ["long islands", "long furniture sleep", "long shapes four", "long desserts no-E", "long buildings M", "long countries africa"],
		west: ["short flowers", "short trees britain", "short fish has-D", "short drinks caffeine", "short games board", "short dances M"],
	},
	{
		east: ["long drinks", "long pasta tube", "long dances usa", "long sports has-J", "long games dice", "long flowers M"],
		west: ["short spices", "short films sequel", "short islands country", "short gods goddess", "short desserts end-T", "short vehicles D"],
	},
	{
		east: ["long desserts", "long spices chili", "long shapes more", "long islands has-J", "long trees color", "long animals K"],
		west: ["short buildings", "short instruments end-N", "short flowers climb", "short fish word", "short colors P", "short pasta short"],
	},
	{
		east: ["long fish", "long colors food", "long buildings end-Y", "long furniture table", "long tools hit", "long games C"],
		west: ["short trees", "short desserts cake", "short drinks mixed", "short shapes straight", "short body has-V", "short islands L"],
	},
	{
		east: ["long animals", "long dances S", "long states no-A", "long shapes solid", "long countries europe", "long clothes sleeves"],
		west: ["short fruits", "short pasta like", "short flowers state", "short games end-O", "short vehicles F", "short sports ball"],
	},
	{
		east: ["long instruments", "long languages T", "long drinks double", "long buildings live", "long islands med", "long fish animal"],
		west: ["short vegetables", "short desserts B", "short gods sky", "short animals end-E", "short cheeses italy", "short colors gem"],
	},
	{
		east: ["long clothes", "long sports summer", "long vehicles has-G", "long tools power", "long elements gas", "long trees M"],
		west: ["short capitals", "short flowers C", "short spices mix", "short dances europe", "short islands double", "short films oneword"],
	},
	{
		east: ["long dogs", "long fish end-E", "long dinosaurs jurassic", "long countries M", "long desserts pie", "long films early"],
		west: ["short sports", "short trees conifer", "short vegetables bean", "short body leg", "short vehicles has-W", "short animals E"],
	},
	{
		east: ["long states", "long furniture no-E", "long gods roman", "long drinks P", "long buildings stay", "long animals fly"],
		west: ["short dinosaurs", "short clothes has-M", "short shapes smooth", "short flowers daisy", "short fish fresh", "short desserts L"],
	},
	{
		east: ["long countries", "long fish flat", "long cheeses britain", "long languages M", "long vehicles double", "long desserts france"],
		west: ["short body", "short capitals africa", "short sports fight", "short gods greek", "short drinks V", "short trees same"],
	},
	{
		east: ["long cars", "long sports ball", "long buildings farm", "long films pixar", "long colors no-E", "long clothes H"],
		west: ["short animals", "short dances ballroom", "short states sea", "short spices G", "short flowers end-R", "short vegetables fruit"],
	},
	{
		east: ["long vegetables", "long states canada", "long capitals europe", "long drinks L", "long desserts same", "long trees state"],
		west: ["short elements", "short tools garden", "short pasta filled", "short games solo", "short colors has-V", "short countries C"],
	},
	{
		east: ["long languages", "long animals bird", "long body end-M", "long furniture sit", "long tools cut", "long colors P"],
		west: ["short clothes", "short dances H", "short islands has-J", "short cars japan", "short sports summer", "short vehicles water"],
	},
	{
		east: ["long fruits", "long desserts cake", "long drinks soda", "long games has-Y", "long buildings S", "long dances britain"],
		west: ["short instruments", "short flowers D", "short body inside", "short shapes four", "short countries same", "short spices seed"],
	},
	{
		east: ["long sports", "long vehicles rails", "long pasta S", "long tools end-W", "long islands greece", "long films late"],
		west: ["short states", "short fish L", "short clothes sleeves", "short drinks double", "short desserts cookie", "short buildings worship"],
	},
	{
		east: ["long dinosaurs", "long colors green", "long animals sea", "long drinks hot", "long body F", "long countries no-A"],
		west: ["short films", "short tools power", "short trees color", "short elements gas", "short spices C", "short vehicles has-J"],
	},
	{
		east: ["long dances", "long flowers woody", "long desserts end-G", "long sports water", "long tools turn", "long buildings D"],
		west: ["short colors", "short gods egypt", "short islands usa", "short animals A", "short body arm", "short states has-C"],
	},
	{
		east: ["long capitals", "long trees has-B", "long animals F", "long islands uk", "long gods goddess", "long games board"],
		west: ["short countries", "short vegetables S", "short instruments keys", "short vehicles animal", "short dances usa", "short tools no-E"],
	},
	{
		east: ["long elements", "long dances pair", "long furniture has-P", "long flowers P", "long vehicles unpowered", "long drinks caffeine"],
		west: ["short dogs", "short games cards", "short clothes head", "short gods A", "short colors food", "short animals end-K"],
	},
	{
		east: ["long tools", "long body head", "long colors gem", "long animals has-C", "long buildings T", "long dinosaurs cretaceous"],
		west: ["short cheeses", "short flowers bulb", "short islands I", "short capitals end-A", "short spices under", "short vehicles fly"],
	},
	{
		east: ["long spices", "long flowers B", "long fruits end-E", "long countries asia", "long islands caribbean", "long desserts cookie"],
		west: ["short furniture", "short animals horns", "short instruments T", "short states first", "short clothes has-Y", "short body bone"],
	},
	{
		east: ["long games", "long capitals asia", "long gods sky", "long trees has-K", "long cheeses italy", "long colors S"],
		west: ["short islands", "short languages dead", "short fish T", "short drinks alcohol", "short vehicles same", "short dances latin"],
	},
	{
		east: ["long body", "long flowers state", "long fish M", "long furniture has-G", "long elements nonmetal", "long pasta like"],
		west: ["short shapes", "short buildings M", "short clothes legs", "short desserts end-N", "short colors red", "short gods norse"],
	},
	{
		east: ["long gods", "long colors flower", "long dances M", "long buildings shop", "long sports has-U", "long vehicles water"],
		west: ["short drinks", "short spices L", "short tools measure", "short animals end-N", "short games dice", "short furniture child"],
	},
	{
		east: ["long trees", "long spices mix", "long body leg", "long tools P", "long pasta long", "long games end-T"],
		west: ["short desserts", "short clothes same", "short fish shark", "short islands greece", "short vehicles two", "short languages T"],
	},
	{
		east: ["long colors", "long gods greek", "long countries B", "long vehicles animal", "long shapes end-E", "long flowers animal"],
		west: ["short pasta", "short animals W", "short body head", "short furniture sit", "short buildings farm", "short games has-M"],
	},
];
