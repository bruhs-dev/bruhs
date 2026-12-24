import type { Day } from "./course.ts";

/**
 * Each day's two voyages, in order. `node scripts/days.ts` writes this file from the rules in `course.ts`, and
 * `test/data.test.ts` holds it to them. The first `SIXES` days went out under older rules and stay as they are.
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
		east: ["long packing", "long icecream nut", "long feelings sad", "long tools garden", "long shapes", "long hobbies D", "long classroom mark"],
		west: ["short music", "short restaurants us", "short rivers britain", "short games cards", "short insects moth", "short weather S", "short jobs"],
	},
	{
		east: ["long buildings", "long flowers bulb", "long beach alive", "long subjects language", "long holidays faith", "long candy", "long vehicles C"],
		west: ["short cities", "short shops S", "short birds prey", "short soups meat", "short colors", "short bathroom wash", "short dances europe"],
	},
	{
		east: ["long drinks", "long spices leaf", "long toys sound", "long jobs", "long names top", "long hairstyles up", "long fish S"],
		west: ["short insects", "short kitchen", "short trees C", "short uscities team", "short breads roll", "short gods roman", "short shapes curve"],
	},
	{
		east: ["long birds", "long clothes sleeves", "long furniture keep", "long vegetables", "long holidays S", "long islands country", "long breakfast egg"],
		west: ["short sauces", "short feelings E", "short vehicles", "short countries europe", "short body inside", "short films late", "short instruments strings"],
	},
	{
		east: ["long toys", "long subjects people", "long animals H", "long capitals europe", "long music electronic", "long trees", "long pasta like"],
		west: ["short beach", "short weather", "short shapes straight", "short desserts C", "short states sea", "short bathroom wear", "short dances pair"],
	},
	{
		east: ["long classroom", "long hobbies make", "long tools cut", "long hairstyles", "long fruits tree", "long birds G", "long breads sweet"],
		west: ["short fish", "short instruments", "short names president", "short colors food", "short flowers state", "short uscities A", "short sports ball"],
	},
	{
		east: ["long subjects", "long dogs britain", "long icecream fruit", "long furniture C", "long packing swim", "long shops", "long rivers border"],
		west: ["short breakfast", "short buildings P", "short games none", "short drinks", "short kitchen store", "short spices mix", "short jobs food"],
	},
	{
		east: ["long cities", "long classroom power", "long restaurants burger", "long weather", "long fish fresh", "long clothes B", "long languages script"],
		west: ["short trees", "short cars person", "short candy B", "short hairstyles", "short holidays date", "short insects word", "short colors green"],
	},
	{
		east: ["long sauces", "long vehicles", "long shops fun", "long feelings scared", "long hobbies A", "long beach wear", "long dances usa"],
		west: ["short films", "short pasta short", "short uscities florida", "short bathroom H", "short birds britain", "short music rock", "short subjects"],
	},
	{
		east: ["long flowers", "long colors blue", "long breakfast", "long packing B", "long countries dry", "long instruments orchestra", "long gods greek"],
		west: ["short tools", "short buildings S", "short toys figure", "short icecream", "short islands caribbean", "short body pair", "short names boys"],
	},
	{
		east: ["long uscities", "long jobs C", "long furniture sit", "long films", "long sports summer", "long soups veg", "long feelings happy"],
		west: ["short classroom", "short rivers", "short drinks mixed", "short games board", "short trees S", "short desserts choc", "short languages europe"],
	},
	{
		east: ["long bathroom", "long restaurants mexican", "long capitals asia", "long beach P", "long fruits", "long animals fly", "long weather wet"],
		west: ["short buildings", "short holidays day", "short insects bite", "short cities N", "short shapes", "short breads seeds", "short music latin"],
	},
	{
		east: ["long rivers", "long vehicles fly", "long clothes feet", "long kitchen power", "long hobbies collect", "long fish", "long sauces B"],
		west: ["short soups", "short shops wear", "short hairstyles up", "short countries asia", "short flowers", "short packing F", "short gods goddess"],
	},
	{
		east: ["long insects", "long subjects arts", "long icecream choc", "long furniture sleep", "long films early", "long feelings", "long spices C"],
		west: ["short holidays", "short animals bird", "short jobs health", "short candy nut", "short beach eat", "short classroom P", "short games"],
	},
	{
		east: ["long colors", "long birds webbed", "long dances pair", "long uscities texas", "long names V", "long buildings shop", "long kitchen"],
		west: ["short dogs", "short islands country", "short weather wind", "short hobbies stage", "short restaurants", "short tools S", "short drinks milk"],
	},
	{
		east: ["long music", "long gods roman", "long trees conifer", "long furniture table", "long games C", "long body head", "long desserts"],
		west: ["short animals", "short feelings sad", "short toys wheels", "short breakfast cereal", "short shops", "short subjects P", "short rivers usa"],
	},
	{
		east: ["long states", "long flowers C", "long fish animal", "long candy name", "long names", "long instruments blow", "long packing toiletry"],
		west: ["short countries", "short soups asia", "short vehicles unpowered", "short holidays faith", "short birds", "short bathroom S", "short spices leaf"],
	},
	{
		east: ["long sports", "long classroom paper", "long shapes straight", "long beach H", "long cities latin", "long breads", "long body inside"],
		west: ["short feelings", "short kitchen cook", "short insects bee", "short islands S", "short pasta like", "short toys", "short clothes sleeves"],
	},
	{
		east: ["long icecream", "long tools", "long films late", "long colors food", "long subjects C", "long hairstyles face", "long hobbies outdoor"],
		west: ["short names", "short drinks alcohol", "short sauces asia", "short uscities sea", "short packing", "short jobs H", "short dances usa"],
	},
	{
		east: ["long restaurants", "long flowers woody", "long weather cold", "long animals S", "long holidays date", "long capitals", "long music rock"],
		west: ["short body", "short clothes", "short fish shark", "short buildings C", "short breakfast bread", "short furniture keep", "short cities africa"],
	},
	{
		east: ["long islands", "long games board", "long instruments", "long drinks caffeine", "long desserts cookie", "long shops food", "long beach W"],
		west: ["short sports", "short breads", "short rivers asiafrica", "short jobs build", "short trees state", "short feelings happy", "short kitchen W"],
	},
	{
		east: ["long soups", "long vehicles S", "long packing power", "long films pixar", "long classroom case", "long furniture", "long shapes curve"],
		west: ["short candy", "short uscities", "short gods greek", "short subjects science", "short tools cut", "short toys brand", "short birds C"],
	},
	{
		east: ["long holidays", "long colors C", "long bathroom wear", "long hobbies water", "long beach", "long dances europe", "long breads flat"],
		west: ["short islands", "short insects beetle", "short sauces dairy", "short names K", "short vegetables", "short buildings live", "short weather wet"],
	},
	{
		east: ["long games", "long packing", "long icecream C", "long kitchen store", "long animals sea", "long countries americas", "long trees crop"],
		west: ["short furniture", "short subjects arts", "short sports summer", "short drinks hot", "short desserts", "short cities europe", "short spices C"],
	},
	{
		east: ["long hobbies", "long islands usa", "long body", "long restaurants us", "long feelings W", "long music britain", "long clothes head"],
		west: ["short bathroom", "short flowers daisy", "short uscities texas", "short names P", "short candy chewy", "short jobs", "short birds color"],
	},
	{
		east: ["long vegetables", "long tools S", "long shops wear", "long breakfast cereal", "long toys outdoor", "long animals", "long rivers usa"],
		west: ["short fruits", "short vehicles", "short classroom power", "short insects fly", "short desserts B", "short colors blue", "short capitals europe"],
	},
	{
		east: ["long jobs", "long pasta short", "long sports ball", "long weather S", "long instruments strings", "long fish word", "long shapes"],
		west: ["short hobbies", "short sauces", "short trees conifer", "short uscities capital", "short subjects language", "short packing toiletry", "short drinks P"],
	},
	{
		east: ["long candy", "long spices mix", "long cities asia", "long holidays day", "long buildings", "long games S", "long beach bring"],
		west: ["short music", "short animals fly", "short rivers border", "short breads sweet", "short toys M", "short kitchen", "short feelings angry"],
	},
	{
		east: ["long dogs", "long names boys", "long islands med", "long bathroom power", "long classroom", "long gods goddess", "long soups T"],
		west: ["short drinks", "short hairstyles face", "short states", "short restaurants chicken", "short body head", "short furniture table", "short birds B"],
	},
	{
		east: ["long toys", "long weather wind", "long flowers state", "long jobs D", "long vehicles unpowered", "long countries", "long desserts frozen"],
		west: ["short capitals", "short packing wear", "short insects", "short shops C", "short icecream fruit", "short kitchen power", "short hobbies outdoor"],
	},
	{
		east: ["long birds", "long colors B", "long feelings body", "long clothes", "long breakfast bread", "long uscities sea", "long trees state"],
		west: ["short tools", "short music electronic", "short sports S", "short fish", "short rivers europe", "short drinks soda", "short buildings shop"],
	},
	{
		east: ["long subjects", "long animals horns", "long names N", "long games none", "long sauces", "long countries europe", "long beach eat"],
		west: ["short hairstyles", "short holidays S", "short instruments", "short islands uk", "short films pixar", "short candy choc", "short hobbies make"],
	},
	{
		east: ["long cities", "long toys B", "long restaurants coffee", "long birds prey", "long bathroom hair", "long colors green", "long fruits"],
		west: ["short shapes", "short packing power", "short uscities california", "short breads B", "short fish fresh", "short buildings", "short furniture sit"],
	},
	{
		east: ["long drinks", "long kitchen cook", "long shops service", "long vehicles", "long trees C", "long music latin", "long desserts cake"],
		west: ["short films", "short animals S", "short flowers woody", "short jobs animals", "short weather cold", "short icecream", "short classroom case"],
	},
	{
		east: ["long rivers", "long subjects science", "long insects beetle", "long hobbies stage", "long names girls", "long clothes S", "long breakfast"],
		west: ["short games", "short soups noodle", "short beach wear", "short birds webbed", "short cities", "short bathroom T", "short feelings scared"],
	},
	{
		east: ["long kitchen", "long packing H", "long desserts pie", "long drinks milk", "long hairstyles", "long vehicles water", "long countries island"],
		west: ["short colors", "short restaurants burger", "short islands usa", "short holidays", "short flowers C", "short classroom mark", "short animals sea"],
	},
	{
		east: ["long weather", "long uscities team", "long trees", "long music usa", "long candy nut", "long shops P", "long toys build"],
		west: ["short soups", "short beach", "short subjects people", "short hobbies P", "short fish word", "short cities sea", "short bathroom fixed"],
	},
	{
		east: ["long films", "long birds britain", "long buildings P", "long names president", "long breads roll", "long feelings", "long jobs build"],
		west: ["short rivers", "short kitchen bake", "short classroom paper", "short clothes head", "short vehicles fly", "short animals P", "short restaurants"],
	},
	{
		east: ["long fish", "long games cards", "long bathroom M", "long sauces dressing", "long drinks mixed", "long uscities", "long flowers daisy"],
		west: ["short trees", "short colors C", "short toys outdoor", "short weather", "short packing swim", "short countries americas", "short breakfast sweet"],
	},
	{
		east: ["long names", "long jobs health", "long classroom F", "long music", "long desserts choc", "long feelings angry", "long insects fly"],
		west: ["short subjects", "short vehicles S", "short islands med", "short icecream choc", "short beach bring", "short hobbies water", "short animals"],
	},
	{
		east: ["long flowers", "long cities capital", "long packing wear", "long breads seeds", "long birds C", "long kitchen cut", "long shops"],
		west: ["short countries", "short trees crop", "short bathroom power", "short fish animal", "short toys R", "short breakfast", "short drinks caffeine"],
	},
	{
		east: ["long desserts", "long buildings C", "long music old", "long states", "long body pair", "long jobs food", "long insects bite"],
		west: ["short classroom", "short rivers capital", "short hobbies A", "short feelings body", "short candy name", "short dogs", "short fruits tree"],
	},
	{
		east: ["long islands", "long trees britain", "long bathroom", "long shops S", "long drinks alcohol", "long animals insect", "long soups fish"],
		west: ["short flowers", "short kitchen eat", "short languages script", "short names bible", "short cities P", "short packing", "short restaurants mexican"],
	},
	{
		east: ["long colors", "long toys wheels", "long buildings live", "long capitals", "long sauces dairy", "long subjects P", "long birds color"],
		west: ["short clothes", "short vegetables", "short hobbies collect", "short icecream nut", "short feelings W", "short countries dry", "short music britain"],
	},
	{
		east: ["long tools", "long drinks P", "long jobs animals", "long shops home", "long uscities florida", "long insects", "long candy choc"],
		west: ["short body", "short dogs britain", "short sports", "short bathroom hair", "short classroom S", "short beach alive", "short breakfast egg"],
	},
	{
		east: ["long breads", "long cars person", "long packing", "long kitchen T", "long names plant", "long islands uk", "long fish shark"],
		west: ["short feelings", "short desserts frozen", "short toys", "short instruments orchestra", "short animals H", "short clothes feet", "short vehicles water"],
	},
	{
		east: ["long holidays", "long restaurants", "long states sea", "long drinks B", "long bathroom wash", "long jobs law", "long languages europe"],
		west: ["short fruits", "short games C", "short capitals asia", "short music usa", "short shops fun", "short birds", "short soups bean"],
	},
	{
		east: ["long sports", "long beach", "long animals bird", "long buildings S", "long kitchen bake", "long cities africa", "long sauces dessert"],
		west: ["short vehicles", "short desserts cake", "short instruments blow", "short islands", "short names girls", "short toys sound", "short feelings P"],
	},
	{
		east: ["long vegetables", "long breakfast sweet", "long jobs arts", "long hobbies W", "long furniture", "long countries africa", "long classroom mark"],
		west: ["short breads", "short insects moth", "short music", "short games cards", "short shops service", "short subjects A", "short rivers britain"],
	},
	{
		east: ["long icecream", "long drinks soda", "long uscities capital", "long flowers bulb", "long packing S", "long shapes", "long tools garden"],
		west: ["short names", "short clothes S", "short states", "short toys build", "short desserts cookie", "short dances europe", "short birds prey"],
	},
	{
		east: ["long dogs", "long kitchen W", "long holidays faith", "long hairstyles up", "long spices leaf", "long candy", "long cities sea"],
		west: ["short furniture", "short gods roman", "short shops food", "short colors B", "short insects", "short countries island", "short soups veg"],
	},
	{
		east: ["long hobbies", "long restaurants chicken", "long feelings sad", "long body", "long bathroom fixed", "long drinks hot", "long animals C"],
		west: ["short sauces", "short shapes curve", "short films late", "short uscities", "short names top", "short instruments strings", "short fish S"],
	},
	{
		east: ["long buildings", "long music electronic", "long countries", "long beach R", "long pasta like", "long subjects language", "long toys figure"],
		west: ["short candy", "short classroom W", "short cities latin", "short kitchen cut", "short trees britain", "short dances pair", "short shops"],
	},
	{
		east: ["long clothes", "long insects word", "long soups", "long islands caribbean", "long fruits tree", "long names bible", "long jobs E"],
		west: ["short fish", "short packing T", "short desserts pie", "short colors food", "short flowers state", "short sports ball", "short tools"],
	},
	{
		east: ["long instruments", "long classroom", "long rivers capital", "long birds S", "long beach alive", "long furniture keep", "long breakfast egg"],
		west: ["short hobbies", "short animals horns", "short body inside", "short capitals", "short bathroom wear", "short vehicles C", "short breads flat"],
	},
	{
		east: ["long jobs", "long uscities california", "long dogs britain", "long packing P", "long toys", "long languages script", "long icecream nut"],
		west: ["short games", "short holidays date", "short hairstyles", "short feelings C", "short cars person", "short cities capital", "short restaurants coffee"],
	},
	{
		east: ["long subjects", "long kitchen eat", "long shops fun", "long animals", "long music C", "long islands country", "long sauces tomato"],
		west: ["short desserts", "short drinks", "short states sea", "short spices mix", "short shapes straight", "short names plant", "short bathroom P"],
	},
	{
		east: ["long games", "long insects bee", "long candy chewy", "long gods greek", "long colors blue", "long rivers", "long classroom C"],
		west: ["short jobs", "short buildings", "short countries europe", "short birds britain", "short soups fish", "short hobbies D", "short body pair"],
	},
	{
		east: ["long breakfast", "long films", "long sports summer", "long capitals europe", "long feelings S", "long packing swim", "long dances usa"],
		west: ["short beach", "short music S", "short kitchen", "short uscities team", "short desserts choc", "short shops home", "short languages europe"],
	},
	{
		east: ["long drinks", "long weather wet", "long sauces asia", "long instruments orchestra", "long clothes sleeves", "long animals B", "long cities"],
		west: ["short restaurants", "short insects bite", "short names president", "short bathroom wash", "short holidays day", "short trees", "short toys B"],
	},
	{
		east: ["long uscities", "long vehicles fly", "long tools cut", "long birds", "long classroom power", "long hobbies make", "long desserts S"],
		west: ["short soups", "short packing C", "short colors", "short countries africa", "short hairstyles up", "short gods goddess", "short jobs law"],
	},
	{
		east: ["long kitchen", "long names top", "long breads sweet", "long feelings", "long subjects people", "long insects moth", "long rivers M"],
		west: ["short cities", "short beach eat", "short music old", "short pasta short", "short animals C", "short games none", "short bathroom"],
	},
	{
		east: ["long hairstyles", "long furniture sit", "long icecream fruit", "long toys M", "long buildings shop", "long dances pair", "long vehicles"],
		west: ["short dogs", "short hobbies B", "short instruments", "short drinks mixed", "short shops wear", "short candy nut", "short countries asia"],
	},
	{
		east: ["long desserts", "long music R", "long weather", "long capitals asia", "long fish fresh", "long body head", "long feelings scared"],
		west: ["short packing", "short restaurants us", "short birds G", "short colors green", "short subjects", "short names boys", "short islands caribbean"],
	},
	{
		east: ["long trees", "long clothes feet", "long toys brand", "long sauces", "long films early", "long rivers asiafrica", "long classroom B"],
		west: ["short icecream", "short animals insect", "short countries", "short jobs arts", "short spices leaf", "short games S", "short kitchen store"],
	},
	{
		east: ["long fruits", "long uscities texas", "long music B", "long shops", "long beach wear", "long soups asia", "long furniture sleep"],
		west: ["short shapes", "short holidays faith", "short breakfast cereal", "short insects word", "short cities asia", "short flowers", "short drinks S"],
	},
	{
		east: ["long colors", "long candy C", "long feelings happy", "long bathroom", "long classroom paper", "long birds webbed", "long instruments blow"],
		west: ["short weather", "short breads roll", "short subjects C", "short toys figure", "short body", "short islands country", "short vehicles unpowered"],
	},
	{
		east: ["long fish", "long hobbies collect", "long gods roman", "long tools", "long trees conifer", "long jobs G", "long hairstyles face"],
		west: ["short holidays", "short insects bee", "short furniture keep", "short vegetables", "short packing S", "short rivers usa", "short pasta like"],
	},
	{
		east: ["long names", "long toys sound", "long restaurants burger", "long beach", "long drinks caffeine", "long animals fly", "long uscities S"],
		west: ["short films", "short breakfast", "short kitchen cook", "short games board", "short dances usa", "short cities M", "short weather wind"],
	},
	{
		east: ["long sports", "long breads", "long classroom case", "long flowers woody", "long packing toiletry", "long music rock", "long shops C"],
		west: ["short rivers", "short feelings sad", "short soups meat", "short subjects science", "short jobs B", "short vehicles", "short clothes sleeves"],
	},
	{
		east: ["long holidays", "long hobbies T", "long icecream choc", "long furniture table", "long countries dry", "long shapes", "long colors food"],
		west: ["short animals", "short buildings live", "short toys C", "short gods greek", "short fruits", "short sauces asia", "short tools cut"],
	},
	{
		east: ["long capitals", "long trees crop", "long films late", "long birds B", "long restaurants", "long bathroom wear", "long body inside"],
		west: ["short music", "short weather wet", "short jobs N", "short drinks milk", "short breakfast bread", "short islands", "short fish shark"],
	},
	{
		east: ["long dogs", "long packing", "long shops food", "long cities europe", "long desserts cookie", "long subjects S", "long kitchen power"],
		west: ["short clothes", "short candy chewy", "short insects beetle", "short classroom", "short uscities florida", "short flowers daisy", "short names F"],
	},
	{
		east: ["long islands", "long music", "long soups noodle", "long animals sea", "long beach C", "long holidays date", "long hobbies outdoor"],
		west: ["short feelings", "short trees state", "short colors blue", "short breads", "short drinks alcohol", "short rivers S", "short sports summer"],
	},
	{
		east: ["long icecream", "long shops wear", "long fish animal", "long classroom L", "long toys outdoor", "long dances europe", "long states"],
		west: ["short sauces", "short jobs food", "short subjects arts", "short capitals europe", "short insects fly", "short packing P", "short tools"],
	},
	{
		east: ["long flowers", "long clothes head", "long pasta short", "long hobbies", "long instruments strings", "long films pixar", "long bathroom C"],
		west: ["short birds", "short kitchen M", "short breads seeds", "short sports", "short music latin", "short rivers asiafrica", "short feelings angry"],
	},
	{
		east: ["long countries", "long weather cold", "long beach T", "long names boys", "long spices mix", "long restaurants mexican", "long insects"],
		west: ["short fish", "short uscities sea", "short packing H", "short toys wheels", "short classroom power", "short body head", "short candy"],
	},
	{
		east: ["long jobs", "long cities latin", "long animals G", "long vehicles unpowered", "long gods goddess", "long soups", "long shapes straight"],
		west: ["short shops", "short kitchen B", "short hairstyles face", "short drinks", "short subjects language", "short breads sweet", "short trees conifer"],
	},
	{
		east: ["long furniture", "long games board", "long music M", "long islands usa", "long vegetables", "long holidays day", "long breakfast cereal"],
		west: ["short toys", "short icecream fruit", "short feelings happy", "short buildings shop", "short states", "short packing B", "short birds color"],
	},
	{
		east: ["long subjects", "long hobbies C", "long weather wind", "long rivers", "long flowers state", "long bathroom power", "long desserts frozen"],
		west: ["short hairstyles", "short capitals", "short names O", "short soups asia", "short jobs health", "short drinks hot", "short animals bird"],
	},
	{
		east: ["long clothes", "long classroom P", "long colors green", "long fish word", "long games", "long restaurants us", "long countries asia"],
		west: ["short trees", "short birds S", "short sauces dairy", "short uscities", "short furniture table", "short packing toiletry", "short toys brand"],
	},
	{
		east: ["long animals", "long kitchen C", "long body", "long shapes curve", "long cities asia", "long beach bring", "long candy name"],
		west: ["short insects", "short music rock", "short islands uk", "short bathroom B", "short jobs build", "short hobbies stage", "short desserts"],
	},
	{
		east: ["long breakfast", "long names M", "long subjects science", "long instruments", "long sports ball", "long feelings body", "long shops service"],
		west: ["short buildings", "short colors", "short breads C", "short drinks soda", "short flowers woody", "short classroom case", "short fish fresh"],
	},
	{
		east: ["long toys", "long packing power", "long countries americas", "long vehicles water", "long birds", "long kitchen S", "long soups meat"],
		west: ["short furniture", "short hobbies outdoor", "short rivers border", "short candy choc", "short beach", "short animals M", "short jobs animals"],
	},
	{
		east: ["long hairstyles", "long games none", "long cities", "long bathroom hair", "long subjects arts", "long names L", "long breads flat"],
		west: ["short dogs", "short uscities texas", "short feelings scared", "short restaurants", "short music electronic", "short drinks M", "short classroom mark"],
	},
	{
		east: ["long films", "long kitchen P", "long desserts", "long hobbies water", "long insects beetle", "long trees state", "long countries europe"],
		west: ["short jobs", "short furniture sit", "short packing", "short birds webbed", "short soups noodle", "short rivers europe", "short toys P"],
	},
	{
		east: ["long candy", "long weather", "long flowers daisy", "long islands med", "long names girls", "long sports S", "long beach eat"],
		west: ["short bathroom", "short clothes head", "short shops P", "short breakfast sweet", "short shapes", "short subjects people", "short vehicles fly"],
	},
	{
		east: ["long buildings", "long uscities sea", "long animals horns", "long drinks milk", "long classroom W", "long feelings angry", "long sauces"],
		west: ["short hobbies", "short cities africa", "short kitchen power", "short films pixar", "short music C", "short packing wear", "short soups"],
	},
	{
		east: ["long trees", "long vehicles", "long games cards", "long birds prey", "long subjects A", "long restaurants coffee", "long rivers britain"],
		west: ["short names", "short jobs L", "short bathroom fixed", "short toys outdoor", "short countries", "short fish animal", "short icecream choc"],
	},
	{
		east: ["long drinks", "long uscities team", "long desserts cake", "long body pair", "long beach B", "long insects fly", "long classroom"],
		west: ["short flowers", "short hobbies make", "short weather cold", "short islands usa", "short films", "short animals fly", "short soups S"],
	},
	{
		east: ["long kitchen", "long cities capital", "long breads roll", "long music britain", "long names K", "long trees britain", "long shops"],
		west: ["short games", "short packing swim", "short sauces B", "short fruits tree", "short holidays", "short fish word", "short languages script"],
	},
	{
		east: ["long beach", "long countries island", "long feelings T", "long candy nut", "long tools", "long buildings live", "long birds britain"],
		west: ["short instruments", "short clothes B", "short bathroom power", "short restaurants chicken", "short rivers", "short hobbies collect", "short drinks caffeine"],
	},
	{
		east: ["long uscities", "long desserts pie", "long vehicles C", "long jobs build", "long insects bite", "long toys build", "long fruits"],
		west: ["short islands", "short animals", "short names bible", "short breakfast egg", "short classroom paper", "short trees crop", "short weather S"],
	},
	{
		east: ["long feelings", "long music latin", "long bathroom", "long cars person", "long sauces dressing", "long shops home", "long drinks C"],
		west: ["short kitchen", "short icecream nut", "short cities", "short instruments orchestra", "short dogs britain", "short subjects S", "short packing power"],
	},
	{
		east: ["long shapes", "long soups bean", "long holidays S", "long birds color", "long sports", "long states sea", "long languages europe"],
		west: ["short vehicles", "short beach wear", "short capitals asia", "short vegetables", "short desserts frozen", "short animals sea", "short names V"],
	},
	{
		east: ["long restaurants", "long hobbies stage", "long jobs health", "long kitchen M", "long colors", "long fish shark", "long uscities florida"],
		west: ["short body", "short candy name", "short drinks B", "short clothes feet", "short subjects", "short countries americas", "short toys sound"],
	},
	{
		east: ["long islands", "long classroom mark", "long names president", "long feelings P", "long dogs", "long bathroom wash", "long desserts choc"],
		west: ["short icecream", "short beach bring", "short insects moth", "short music", "short rivers capital", "short shops fun", "short trees C"],
	},
	{
		east: ["long states", "long tools garden", "long packing wear", "long flowers bulb", "long holidays", "long toys R", "long breads seeds"],
		west: ["short sports", "short breakfast C", "short dances europe", "short cities europe", "short kitchen bake", "short weather", "short vehicles water"],
	},
	{
		east: ["long hobbies", "long hairstyles up", "long furniture C", "long jobs", "long spices leaf", "long soups veg", "long animals insect"],
		west: ["short fruits", "short games cards", "short instruments blow", "short gods roman", "short names C", "short birds prey", "short feelings"],
	},
	{
		east: ["long flowers", "long music usa", "long sauces dairy", "long kitchen store", "long fish S", "long drinks mixed", "long capitals"],
		west: ["short candy", "short toys", "short countries dry", "short shapes curve", "short films late", "short bathroom hair", "short buildings P"],
	},
	{
		east: ["long furniture", "long animals bird", "long islands uk", "long jobs food", "long classroom M", "long vegetables", "long pasta like"],
		west: ["short breakfast", "short clothes", "short names J", "short trees britain", "short hobbies water", "short shops service", "short rivers britain"],
	},
	{
		east: ["long fish", "long cities africa", "long kitchen cook", "long soups fish", "long music", "long packing F", "long subjects language"],
		west: ["short breads", "short buildings S", "short uscities capital", "short beach alive", "short tools", "short sports ball", "short dances pair"],
	},
	{
		east: ["long names", "long candy choc", "long countries", "long toys wheels", "long feelings H", "long holidays faith", "long fruits tree"],
		west: ["short states", "short desserts", "short instruments strings", "short colors food", "short bathroom C", "short animals horns", "short body inside"],
	},
	{
		east: ["long subjects", "long languages script", "long drinks alcohol", "long jobs F", "long rivers europe", "long breads", "long dogs britain"],
		west: ["short classroom", "short capitals", "short flowers state", "short music britain", "short restaurants burger", "short beach C", "short cars person"],
	},
	{
		east: ["long animals", "long names plant", "long cities sea", "long kitchen cut", "long soups", "long feelings sad", "long spices C"],
		west: ["short sauces", "short hobbies C", "short shapes straight", "short birds", "short uscities california", "short holidays date", "short shops food"],
	},
	{
		east: ["long breakfast", "long jobs animals", "long insects word", "long rivers", "long games C", "long gods greek", "long furniture keep"],
		west: ["short fish", "short breads flat", "short hairstyles", "short toys build", "short body pair", "short islands med", "short trees S"],
	},
	{
		east: ["long desserts", "long instruments", "long sports summer", "long drinks soda", "long bathroom fixed", "long clothes B", "long capitals europe"],
		west: ["short dogs", "short names girls", "short uscities", "short restaurants mexican", "short classroom L", "short languages europe", "short kitchen eat"],
	},
	{
		east: ["long packing", "long flowers C", "long weather wet", "long shops fun", "long icecream nut", "long dances usa", "long films"],
		west: ["short buildings", "short tools S", "short countries island", "short insects", "short feelings body", "short spices mix", "short holidays day"],
	},
	{
		east: ["long hairstyles", "long music old", "long vehicles fly", "long sauces dessert", "long clothes", "long animals M", "long colors blue"],
		west: ["short trees", "short birds britain", "short gods goddess", "short soups bean", "short kitchen C", "short jobs", "short cities latin"],
	},
	{
		east: ["long insects", "long subjects people", "long body", "long toys figure", "long islands caribbean", "long breakfast bread", "long beach F"],
		west: ["short packing", "short pasta short", "short shops", "short feelings F", "short games none", "short names top", "short states sea"],
	},
	{
		east: ["long birds", "long hobbies make", "long drinks M", "long rivers border", "long candy chewy", "long classroom power", "long buildings"],
		west: ["short soups", "short uscities team", "short bathroom wear", "short colors", "short music usa", "short animals G", "short hairstyles up"],
	},
	{
		east: ["long games", "long kitchen bake", "long jobs L", "long countries africa", "long sauces", "long instruments orchestra", "long fish fresh"],
		west: ["short films", "short insects bite", "short restaurants coffee", "short beach", "short cities capital", "short names president", "short toys T"],
	},
	{
		east: ["long icecream", "long furniture sit", "long dances pair", "long body head", "long classroom", "long vehicles S", "long islands country"],
		west: ["short drinks", "short shapes", "short spices leaf", "short rivers M", "short shops home", "short desserts cake", "short colors green"],
	},
	{
		east: ["long toys", "long tools", "long names bible", "long breads sweet", "long subjects C", "long capitals asia", "long packing swim"],
		west: ["short restaurants", "short bathroom wash", "short beach eat", "short games", "short birds C", "short cities asia", "short holidays faith"],
	},
	{
		east: ["long feelings", "long hobbies S", "long buildings shop", "long icecream fruit", "long clothes sleeves", "long uscities", "long instruments blow"],
		west: ["short flowers", "short animals insect", "short jobs D", "short drinks mixed", "short islands", "short vehicles unpowered", "short breakfast cereal"],
	},
	{
		east: ["long kitchen", "long gods roman", "long cities", "long films early", "long music electronic", "long colors C", "long sauces tomato"],
		west: ["short holidays", "short shops wear", "short bathroom", "short insects word", "short pasta like", "short rivers usa", "short classroom F"],
	},
	{
		east: ["long beach", "long furniture sleep", "long toys S", "long soups asia", "long uscities capital", "long trees conifer", "long weather"],
		west: ["short vehicles", "short games board", "short countries europe", "short candy nut", "short names plant", "short feelings B", "short vegetables"],
	},
	{
		east: ["long dogs", "long flowers woody", "long drinks", "long restaurants chicken", "long jobs T", "long tools cut", "long hairstyles face"],
		west: ["short icecream", "short packing F", "short cities sea", "short hobbies", "short subjects science", "short dances usa", "short insects bee"],
	},
	{
		east: ["long holidays", "long classroom S", "long vehicles", "long countries dry", "long clothes feet", "long animals fly", "long furniture table"],
		west: ["short music", "short feelings sad", "short desserts cookie", "short spices C", "short rivers", "short kitchen cut", "short buildings live"],
	},
	{
		east: ["long trees", "long body inside", "long sauces asia", "long bathroom", "long colors food", "long jobs law", "long weather S"],
		west: ["short instruments", "short names", "short toys figure", "short fish shark", "short islands S", "short gods greek", "short breakfast bread"],
	},
	{
		east: ["long shops", "long films late", "long kitchen eat", "long packing toiletry", "long birds webbed", "long games S", "long shapes"],
		west: ["short furniture", "short candy chewy", "short sports S", "short drinks milk", "short uscities florida", "short flowers daisy", "short animals"],
	},
	{
		east: ["long states", "long insects moth", "long breakfast sweet", "long classroom T", "long feelings scared", "long jobs arts", "long fruits"],
		west: ["short cities", "short beach T", "short colors blue", "short body", "short trees state", "short music old", "short restaurants us"],
	},
	{
		east: ["long candy", "long holidays date", "long dances europe", "long toys brand", "long names top", "long capitals", "long tools S"],
		west: ["short subjects", "short animals B", "short countries", "short furniture keep", "short sports summer", "short soups veg", "short weather wind"],
	},
	{
		east: ["long vegetables", "long colors", "long rivers capital", "long icecream choc", "long drinks S", "long hobbies collect", "long music rock"],
		west: ["short breakfast", "short insects beetle", "short feelings", "short kitchen store", "short islands caribbean", "short jobs food", "short classroom C"],
	},
	{
		east: ["long restaurants", "long bathroom wear", "long films pixar", "long spices mix", "long clothes S", "long cities europe", "long names"],
		west: ["short states", "short weather wet", "short buildings C", "short toys", "short body head", "short subjects arts", "short breads roll"],
	},
	{
		east: ["long fish", "long pasta short", "long shapes straight", "long beach P", "long instruments strings", "long vehicles unpowered", "long hobbies"],
		west: ["short tools", "short feelings angry", "short music latin", "short holidays S", "short desserts pie", "short uscities sea", "short birds"],
	},
	{
		east: ["long breads", "long gods goddess", "long shops food", "long packing C", "long rivers", "long games board", "long trees crop"],
		west: ["short clothes", "short soups fish", "short capitals europe", "short drinks alcohol", "short kitchen", "short classroom power", "short flowers C"],
	},
	{
		east: ["long instruments", "long countries", "long insects bee", "long colors B", "long holidays day", "long bathroom power", "long restaurants burger"],
		west: ["short fruits", "short hairstyles face", "short dogs", "short islands country", "short toys wheels", "short names S", "short jobs health"],
	},
	{
		east: ["long sports", "long breakfast egg", "long weather cold", "long fish animal", "long buildings P", "long music", "long uscities california"],
		west: ["short breads", "short beach R", "short furniture table", "short animals bird", "short feelings happy", "short subjects language", "short capitals"],
	},
	{
		east: ["long soups", "long classroom paper", "long birds G", "long drinks hot", "long islands", "long hobbies outdoor", "long flowers state"],
		west: ["short jobs", "short tools cut", "short trees conifer", "short clothes sleeves", "short cities L", "short desserts", "short insects fly"],
	},
	{
		east: ["long subjects", "long shops wear", "long kitchen B", "long rivers usa", "long colors green", "long candy name", "long body"],
		west: ["short fish", "short countries africa", "short buildings shop", "short vehicles S", "short sauces", "short names boys", "short packing toiletry"],
	},
	{
		east: ["long insects", "long clothes", "long jobs M", "long shapes curve", "long soups noodle", "long toys sound", "long cities latin"],
		west: ["short weather", "short sports", "short islands uk", "short desserts choc", "short drinks soda", "short feelings D", "short flowers woody"],
	},
	{
		east: ["long furniture", "long classroom F", "long games none", "long uscities texas", "long beach alive", "long restaurants mexican", "long animals"],
		west: ["short buildings", "short hobbies stage", "short trees", "short bathroom H", "short music electronic", "short icecream fruit", "short rivers asiafrica"],
	},
	{
		east: ["long hairstyles", "long shops P", "long fish word", "long packing", "long breakfast cereal", "long toys outdoor", "long cities asia"],
		west: ["short shapes", "short kitchen cook", "short subjects P", "short colors", "short countries asia", "short soups meat", "short birds color"],
	},
	{
		east: ["long flowers", "long weather wind", "long beach wear", "long bathroom hair", "long uscities P", "long names girls", "long icecream"],
		west: ["short candy", "short feelings scared", "short jobs law", "short vehicles fly", "short games", "short clothes head", "short music B"],
	},
	{
		east: ["long sauces", "long films", "long shops S", "long insects beetle", "long classroom case", "long drinks caffeine", "long islands usa"],
		west: ["short hairstyles", "short packing wear", "short kitchen power", "short toys brand", "short soups", "short cities A", "short fish fresh"],
	},
	{
		east: ["long uscities", "long tools", "long jobs A", "long beach bring", "long breads flat", "long sports ball", "long animals sea"],
		west: ["short bathroom", "short rivers border", "short birds webbed", "short breakfast sweet", "short feelings T", "short subjects people", "short holidays"],
	},
	{
		east: ["long desserts", "long toys", "long countries americas", "long buildings C", "long drinks milk", "long trees state", "long body pair"],
		west: ["short insects", "short names D", "short hobbies make", "short furniture sit", "short islands", "short music rock", "short candy choc"],
	},
	{
		east: ["long dogs", "long jobs N", "long rivers britain", "long restaurants us", "long vehicles water", "long games cards", "long classroom"],
		west: ["short packing", "short soups asia", "short fruits tree", "short uscities", "short languages script", "short birds B", "short films pixar"],
	},
	{
		east: ["long buildings", "long beach eat", "long subjects science", "long desserts cookie", "long feelings happy", "long weather", "long kitchen T"],
		west: ["short vegetables", "short cities africa", "short colors C", "short hobbies outdoor", "short bathroom fixed", "short icecream", "short fish animal"],
	},
	{
		east: ["long breakfast", "long drinks", "long insects fly", "long flowers daisy", "long jobs build", "long islands S", "long shops service"],
		west: ["short classroom", "short animals fly", "short trees crop", "short names bible", "short packing swim", "short restaurants", "short uscities C"],
	},
	{
		east: ["long cities", "long music britain", "long cars person", "long candy nut", "long feelings I", "long kitchen", "long toys build"],
		west: ["short hobbies", "short rivers", "short dogs britain", "short clothes S", "short instruments orchestra", "short bathroom power", "short breads seeds"],
	},
	{
		east: ["long jobs", "long soups bean", "long vehicles", "long trees C", "long states sea", "long buildings live", "long birds prey"],
		west: ["short drinks", "short classroom mark", "short sauces asia", "short shops", "short capitals asia", "short fish S", "short packing power"],
	},
	{
		east: ["long shapes", "long games", "long names boys", "long countries asia", "long subjects P", "long restaurants coffee", "long animals horns"],
		west: ["short beach", "short weather cold", "short breakfast egg", "short kitchen S", "short hobbies collect", "short uscities texas", "short films"],
	},
	{
		east: ["long shops", "long languages europe", "long clothes head", "long birds", "long bathroom wash", "long desserts C", "long islands med"],
		west: ["short furniture", "short classroom B", "short candy name", "short toys outdoor", "short insects moth", "short rivers europe", "short flowers"],
	},
	{
		east: ["long fruits", "long drinks P", "long feelings", "long tools garden", "long music latin", "long countries europe", "long breads roll"],
		west: ["short subjects", "short cities europe", "short dances europe", "short colors B", "short icecream choc", "short animals", "short jobs arts"],
	},
	{
		east: ["long beach", "long fish shark", "long soups S", "long capitals", "long spices leaf", "long hairstyles up", "long kitchen power"],
		west: ["short instruments", "short sauces dairy", "short vehicles", "short islands usa", "short classroom case", "short games C", "short gods roman"],
	},
	{
		east: ["long states", "long flowers bulb", "long bathroom", "long hobbies water", "long names president", "long music P", "long desserts frozen"],
		west: ["short breakfast", "short drinks hot", "short cities B", "short shapes curve", "short body", "short films late", "short toys sound"],
	},
	{
		east: ["long candy", "long countries island", "long colors", "long shops home", "long kitchen W", "long trees britain", "long packing wear"],
		west: ["short fruits", "short tools", "short feelings A", "short vehicles water", "short breads sweet", "short clothes feet", "short rivers capital"],
	},
	{
		east: ["long holidays", "long buildings S", "long insects bite", "long pasta like", "long subjects arts", "long hobbies", "long uscities sea"],
		west: ["short names", "short beach wear", "short bathroom hair", "short sports ball", "short dogs", "short jobs C", "short soups noodle"],
	},
	{
		east: ["long trees", "long feelings body", "long classroom C", "long kitchen store", "long islands uk", "long breads", "long birds britain"],
		west: ["short toys", "short drinks caffeine", "short cities", "short packing T", "short restaurants chicken", "short instruments blow", "short body inside"],
	},
	{
		east: ["long soups", "long animals insect", "long jobs S", "long music usa", "long hobbies stage", "long subjects", "long languages script"],
		west: ["short countries", "short fish", "short icecream nut", "short cars person", "short names L", "short flowers state", "short games cards"],
	},
	{
		east: ["long rivers", "long classroom mark", "long fruits tree", "long instruments", "long breads seeds", "long birds color", "long bathroom T"],
		west: ["short kitchen", "short capitals", "short dances pair", "short colors food", "short shops fun", "short shapes straight", "short sauces T"],
	},
	{
		east: ["long restaurants", "long uscities team", "long toys wheels", "long beach H", "long gods greek", "long names", "long furniture keep"],
		west: ["short music", "short animals sea", "short body pair", "short holidays date", "short feelings", "short breakfast P", "short countries americas"],
	},
	{
		east: ["long clothes", "long desserts cake", "long sports summer", "long fish", "long cities capital", "long bathroom P", "long drinks mixed"],
		west: ["short birds", "short soups C", "short kitchen bake", "short islands med", "short jobs", "short shops service", "short languages europe"],
	},
	{
		east: ["long countries", "long holidays faith", "long breads P", "long weather wet", "long names plant", "long feelings angry", "long music"],
		west: ["short states", "short vehicles C", "short instruments strings", "short classroom paper", "short restaurants burger", "short spices mix", "short games"],
	},
	{
		east: ["long animals", "long flowers", "long jobs health", "long hobbies F", "long candy choc", "long rivers asiafrica", "long packing power"],
		west: ["short desserts", "short cities latin", "short birds prey", "short beach bring", "short kitchen eat", "short sports", "short shops S"],
	},
	{
		east: ["long vegetables", "long insects", "long breakfast bread", "long capitals europe", "long colors blue", "long subjects language", "long music S"],
		west: ["short trees", "short gods goddess", "short feelings H", "short breads", "short holidays day", "short countries dry", "short games none"],
	},
	{
		east: ["long packing", "long dogs britain", "long uscities florida", "long soups meat", "long dances usa", "long drinks B", "long films"],
		west: ["short weather", "short bathroom S", "short fish word", "short sauces", "short names girls", "short states sea", "short hairstyles up"],
	},
	{
		east: ["long islands", "long jobs food", "long classroom B", "long animals bird", "long vehicles fly", "long sports", "long desserts pie"],
		west: ["short clothes", "short pasta short", "short trees britain", "short rivers britain", "short toys build", "short shops C", "short insects"],
	},
	{
		east: ["long uscities", "long furniture sit", "long instruments orchestra", "long hobbies H", "long dogs", "long subjects people", "long candy chewy"],
		west: ["short soups", "short birds G", "short names top", "short spices leaf", "short holidays", "short music britain", "short feelings body"],
	},
	{
		east: ["long icecream", "long kitchen cook", "long animals P", "long countries africa", "long hairstyles", "long body head", "long packing swim"],
		west: ["short restaurants", "short colors", "short insects bite", "short drinks C", "short beach alive", "short cities asia", "short bathroom wear"],
	},
	{
		east: ["long furniture", "long toys", "long breads sweet", "long feelings D", "long islands caribbean", "long buildings shop", "long dances pair"],
		west: ["short vegetables", "short shops food", "short vehicles unpowered", "short hobbies water", "short jobs R", "short music usa", "short candy"],
	},
	{
		east: ["long kitchen", "long body", "long instruments blow", "long packing T", "long sauces dressing", "long gods roman", "long films early"],
		west: ["short uscities", "short games S", "short soups bean", "short birds britain", "short bathroom wash", "short beach eat", "short hairstyles"],
	},
	{
		east: ["long weather", "long insects word", "long drinks alcohol", "long classroom", "long trees conifer", "long capitals asia", "long breakfast B"],
		west: ["short shapes", "short islands", "short feelings R", "short colors green", "short names president", "short desserts frozen", "short animals horns"],
	},
	{
		east: ["long birds", "long candy S", "long cities africa", "long tools cut", "long buildings", "long flowers woody", "long clothes sleeves"],
		west: ["short icecream", "short holidays faith", "short games board", "short subjects science", "short shops", "short music M", "short countries island"],
	},
	{
		east: ["long fruits", "long rivers S", "long vehicles", "long restaurants chicken", "long fish fresh", "long furniture sleep", "long hobbies make"],
		west: ["short bathroom", "short toys S", "short drinks", "short jobs build", "short pasta like", "short uscities capital", "short insects bee"],
	},
	{
		east: ["long cities", "long tools", "long feelings sad", "long names bible", "long classroom power", "long icecream nut", "long beach W"],
		west: ["short packing", "short breads flat", "short gods greek", "short animals S", "short buildings", "short kitchen cut", "short countries europe"],
	},
	{
		east: ["long states", "long hairstyles face", "long hobbies M", "long films late", "long music old", "long clothes feet", "long sauces"],
		west: ["short breakfast", "short dances usa", "short vehicles", "short uscities california", "short flowers daisy", "short shops home", "short subjects A"],
	},
	{
		east: ["long desserts", "long body inside", "long feelings", "long birds webbed", "long islands country", "long jobs animals", "long bathroom H"],
		west: ["short animals", "short trees state", "short cities capital", "short furniture", "short candy nut", "short colors blue", "short toys M"],
	},
	{
		east: ["long drinks", "long shops fun", "long music electronic", "long rivers europe", "long insects moth", "long breakfast", "long classroom L"],
		west: ["short fruits", "short buildings live", "short beach H", "short weather wind", "short hobbies", "short soups veg", "short uscities team"],
	},
	{
		east: ["long colors", "long names top", "long dances europe", "long birds C", "long icecream fruit", "long jobs", "long bathroom fixed"],
		west: ["short films", "short sports summer", "short cities sea", "short subjects C", "short kitchen store", "short dogs", "short restaurants mexican"],
	},
	{
		east: ["long shops", "long holidays date", "long spices mix", "long drinks soda", "long feelings B", "long games", "long packing toiletry"],
		west: ["short beach", "short candy chewy", "short music S", "short furniture keep", "short body head", "short fish shark", "short countries"],
	},
	{
		east: ["long hobbies", "long rivers", "long pasta short", "long instruments strings", "long shapes straight", "long vehicles unpowered", "long bathroom S"],
		west: ["short flowers", "short classroom", "short islands caribbean", "short breads roll", "short animals insect", "short toys figure", "short jobs S"],
	},
	{
		east: ["long candy", "long gods goddess", "long trees crop", "long colors food", "long capitals", "long beach R", "long music rock"],
		west: ["short fish", "short subjects arts", "short cities", "short desserts cake", "short weather wet", "short kitchen P", "short names plant"],
	},
	{
		east: ["long clothes", "long sauces dairy", "long birds S", "long shops food", "long films pixar", "long countries dry", "long shapes"],
		west: ["short body", "short uscities florida", "short insects word", "short drinks P", "short feelings angry", "short toys", "short soups fish"],
	},
	{
		east: ["long music", "long holidays day", "long classroom P", "long furniture table", "long trees", "long restaurants burger", "long games board"],
		west: ["short subjects", "short breakfast cereal", "short capitals europe", "short kitchen T", "short jobs food", "short animals bird", "short instruments"],
	},
	{
		east: ["long soups", "long flowers state", "long rivers border", "long bathroom", "long fish animal", "long hobbies collect", "long names E"],
		west: ["short birds", "short shops wear", "short tools cut", "short packing C", "short drinks mixed", "short feelings", "short desserts cookie"],
	},
	{
		east: ["long subjects", "long sports S", "long uscities capital", "long icecream choc", "long colors green", "long animals", "long weather cold"],
		west: ["short music", "short jobs health", "short buildings shop", "short clothes sleeves", "short games", "short hairstyles face", "short cities C"],
	},
	{
		east: ["long countries", "long kitchen C", "long sauces dessert", "long toys brand", "long classroom paper", "long packing", "long insects bee"],
		west: ["short names", "short desserts pie", "short feelings sad", "short states", "short beach B", "short trees conifer", "short drinks milk"],
	},
	{
		east: ["long sports", "long shops C", "long candy name", "long bathroom wear", "long fish", "long rivers capital", "long shapes curve"],
		west: ["short weather", "short restaurants coffee", "short capitals", "short flowers woody", "short jobs animals", "short subjects language", "short music C"],
	},
	{
		east: ["long uscities", "long breakfast sweet", "long animals fly", "long names", "long feelings scared", "long classroom W", "long hobbies outdoor"],
		west: ["short desserts", "short toys wheels", "short islands country", "short birds color", "short drinks alcohol", "short packing S", "short kitchen"],
	},
	{
		east: ["long dogs", "long games none", "long instruments", "long bathroom power", "long vehicles C", "long soups veg", "long cities sea"],
		west: ["short rivers", "short icecream fruit", "short insects beetle", "short tools", "short clothes head", "short jobs law", "short weather S"],
	},
	{
		east: ["long hairstyles", "long islands", "long toys figure", "long restaurants mexican", "long kitchen cut", "long music R", "long beach alive"],
		west: ["short holidays", "short breakfast bread", "short vegetables", "short countries africa", "short fish fresh", "short packing toiletry", "short subjects S"],
	},
	{
		east: ["long films", "long furniture", "long breads flat", "long sports ball", "long classroom case", "long drinks C", "long names girls"],
		west: ["short colors", "short clothes", "short shops P", "short feelings happy", "short uscities sea", "short desserts choc", "short birds webbed"],
	},
	{
		east: ["long holidays", "long trees state", "long insects", "long soups fish", "long hobbies G", "long weather wind", "long body pair"],
		west: ["short candy", "short packing wear", "short animals P", "short jobs", "short rivers usa", "short vehicles fly", "short kitchen cook"],
	},
	{
		east: ["long icecream", "long birds B", "long bathroom hair", "long countries americas", "long beach", "long toys sound", "long drinks hot"],
		west: ["short breads", "short subjects people", "short music old", "short uscities", "short feelings I", "short fruits tree", "short languages script"],
	},
	{
		east: ["long restaurants", "long weather", "long kitchen bake", "long fish word", "long jobs H", "long games cards", "long islands usa"],
		west: ["short sauces", "short names boys", "short films pixar", "short cities africa", "short sports", "short classroom power", "short clothes B"],
	},
	{
		east: ["long toys", "long insects fly", "long shops wear", "long rivers britain", "long flowers daisy", "long breads", "long furniture C"],
		west: ["short soups", "short music latin", "short hobbies stage", "short trees", "short bathroom fixed", "short countries asia", "short animals H"],
	},
	{
		east: ["long cities", "long drinks caffeine", "long desserts cookie", "long jobs arts", "long packing B", "long cars person", "long buildings"],
		west: ["short icecream", "short hairstyles", "short feelings S", "short instruments orchestra", "short dogs britain", "short islands uk", "short names bible"],
	},
	{
		east: ["long flowers", "long subjects science", "long music britain", "long hobbies R", "long beach wear", "long breakfast egg", "long states"],
		west: ["short shops", "short candy choc", "short furniture", "short classroom mark", "short capitals asia", "short toys R", "short fish animal"],
	},
	{
		east: ["long kitchen", "long birds prey", "long sauces tomato", "long holidays S", "long uscities california", "long vehicles water", "long vegetables"],
		west: ["short bathroom", "short restaurants", "short rivers S", "short weather cold", "short animals fly", "short feelings scared", "short trees crop"],
	},
	{
		east: ["long fruits", "long jobs R", "long languages europe", "long clothes head", "long breakfast", "long buildings live", "long insects beetle"],
		west: ["short packing", "short music electronic", "short furniture table", "short toys brand", "short classroom M", "short soups meat", "short drinks"],
	},
	{
		east: ["long feelings", "long beach bring", "long tools garden", "long candy nut", "long countries europe", "long birds", "long hobbies B"],
		west: ["short dogs", "short names E", "short kitchen power", "short cities europe", "short icecream choc", "short dances europe", "short shapes"],
	},
	{
		east: ["long classroom", "long toys C", "long islands med", "long animals sea", "long spices leaf", "long breads roll", "long jobs"],
		west: ["short insects", "short gods roman", "short trees C", "short packing swim", "short rivers asiafrica", "short music rock", "short breakfast"],
	},
	{
		east: ["long games", "long shops service", "long fish S", "long drinks milk", "long flowers bulb", "long sauces", "long hairstyles up"],
		west: ["short fruits", "short restaurants us", "short uscities texas", "short vehicles", "short feelings E", "short films late", "short bathroom power"],
	},
	{
		east: ["long colors", "long desserts choc", "long names president", "long subjects S", "long tools", "long cities latin", "long beach eat"],
		west: ["short toys", "short clothes feet", "short birds S", "short shapes curve", "short rivers border", "short furniture sit", "short buildings"],
	},
	{
		east: ["long capitals", "long jobs B", "long pasta like", "long insects bite", "long vehicles", "long kitchen eat", "long shops home"],
		west: ["short hobbies", "short candy name", "short packing power", "short drinks soda", "short classroom case", "short trees S", "short islands"],
	},
	{
		east: ["long shapes", "long feelings happy", "long animals horns", "long clothes", "long sauces asia", "long countries asia", "long music C"],
		west: ["short fish", "short body inside", "short instruments", "short restaurants chicken", "short sports ball", "short bathroom hair", "short names R"],
	},
	{
		east: ["long drinks", "long candy", "long languages script", "long subjects arts", "long states sea", "long packing wear", "long flowers C"],
		west: ["short films", "short buildings P", "short soups asia", "short islands usa", "short toys outdoor", "short beach", "short cars person"],
	},
	{
		east: ["long desserts", "long fish shark", "long bathroom wash", "long fruits tree", "long jobs law", "long hobbies P", "long rivers"],
		west: ["short body", "short countries", "short insects fly", "short icecream nut", "short games cards", "short kitchen W", "short colors food"],
	},
	{
		east: ["long shops", "long uscities sea", "long gods greek", "long animals", "long furniture keep", "long clothes B", "long breads seeds"],
		west: ["short birds", "short holidays date", "short toys sound", "short feelings", "short cities S", "short dances pair", "short breakfast sweet"],
	},
	{
		east: ["long hobbies", "long names boys", "long jobs build", "long trees britain", "long subjects", "long restaurants coffee", "long drinks M"],
		west: ["short kitchen", "short sauces dairy", "short beach wear", "short classroom", "short instruments blow", "short buildings S", "short vehicles water"],
	},
	{
		east: ["long music", "long sports summer", "long rivers usa", "long body", "long spices C", "long weather wet", "long soups noodle"],
		west: ["short animals", "short tools S", "short shapes straight", "short languages europe", "short breakfast egg", "short capitals", "short flowers state"],
	},
	{
		east: ["long instruments", "long jobs health", "long candy choc", "long drinks mixed", "long uscities", "long bathroom B", "long birds britain"],
		west: ["short cities", "short packing P", "short classroom paper", "short shops fun", "short insects moth", "short breads sweet", "short names"],
	},
	{
		east: ["long soups", "long music latin", "long islands uk", "long hobbies water", "long colors C", "long trees", "long feelings body"],
		west: ["short states", "short body pair", "short games none", "short icecream C", "short tools", "short beach bring", "short holidays day"],
	},
	{
		east: ["long hairstyles", "long dances usa", "long countries island", "long kitchen S", "long desserts frozen", "long dogs britain", "long sports"],
		west: ["short jobs", "short rivers M", "short gods goddess", "short fish word", "short restaurants burger", "short instruments strings", "short flowers"],
	},
	{
		east: ["long islands", "long colors blue", "long animals insect", "long names plant", "long toys build", "long icecream B", "long packing"],
		west: ["short subjects", "short music", "short pasta short", "short cities latin", "short shops service", "short drinks hot", "short beach F"],
	},
	{
		east: ["long furniture", "long candy chewy", "long classroom mark", "long capitals europe", "long vehicles fly", "long hobbies D", "long fish"],
		west: ["short uscities", "short games", "short birds prey", "short kitchen bake", "short feelings W", "short sauces asia", "short spices mix"],
	},
	{
		east: ["long bathroom", "long holidays faith", "long breakfast cereal", "long weather S", "long dogs", "long jobs food", "long cities europe"],
		west: ["short colors", "short insects bite", "short music britain", "short breads P", "short hairstyles up", "short rivers", "short drinks caffeine"],
	},
	{
		east: ["long names", "long body head", "long subjects language", "long restaurants", "long hobbies stage", "long beach C", "long countries africa"],
		west: ["short icecream", "short vehicles unpowered", "short spices leaf", "short toys B", "short animals sea", "short states sea", "short clothes"],
	},
	{
		east: ["long buildings", "long soups asia", "long films early", "long flowers", "long packing H", "long gods roman", "long furniture sit"],
		west: ["short desserts", "short music usa", "short islands med", "short sports S", "short kitchen eat", "short weather", "short shops food"],
	},
	{
		east: ["long breads", "long bathroom M", "long trees conifer", "long toys", "long feelings angry", "long dances pair", "long capitals asia"],
		west: ["short holidays", "short animals horns", "short colors green", "short vegetables", "short hobbies make", "short classroom T", "short rivers europe"],
	},
	{
		east: ["long films", "long tools cut", "long instruments orchestra", "long cities", "long sauces dressing", "long subjects A", "long birds color"],
		west: ["short drinks", "short spices C", "short beach alive", "short countries americas", "short jobs arts", "short restaurants", "short games board"],
	},
	{
		east: ["long feelings", "long holidays", "long soups bean", "long furniture sleep", "long clothes S", "long uscities texas", "long animals bird"],
		west: ["short shapes", "short hairstyles", "short packing B", "short pasta like", "short insects bee", "short hobbies outdoor", "short names girls"],
	},
	{
		east: ["long icecream", "long islands caribbean", "long kitchen P", "long buildings shop", "long flowers woody", "long weather", "long fish fresh"],
		west: ["short sports", "short rivers capital", "short trees britain", "short breakfast S", "short gods greek", "short beach eat", "short bathroom"],
	},
	{
		east: ["long insects", "long drinks alcohol", "long breads sweet", "long clothes sleeves", "long classroom", "long tools S", "long music old"],
		west: ["short candy", "short cities asia", "short birds britain", "short shops home", "short furniture", "short dances usa", "short toys C"],
	},
	{
		east: ["long countries", "long feelings sad", "long kitchen", "long subjects people", "long hairstyles face", "long body inside", "long desserts P"],
		west: ["short breakfast", "short jobs build", "short hobbies collect", "short colors blue", "short uscities S", "short dogs", "short names top"],
	},
	{
		east: ["long states", "long films late", "long instruments blow", "long restaurants us", "long beach", "long insects word", "long vehicles S"],
		west: ["short islands", "short buildings live", "short weather wind", "short trees", "short animals C", "short bathroom wear", "short soups noodle"],
	},
	{
		east: ["long jobs", "long uscities team", "long icecream nut", "long clothes feet", "long games C", "long shapes", "long names bible"],
		west: ["short hobbies", "short cities capital", "short holidays faith", "short feelings body", "short flowers daisy", "short breads", "short packing F"],
	},
	{
		east: ["long fruits", "long capitals", "long shops fun", "long classroom power", "long birds webbed", "long sauces C", "long kitchen power"],
		west: ["short buildings", "short drinks S", "short fish shark", "short rivers britain", "short soups", "short sports summer", "short body head"],
	},
	{
		east: ["long breakfast", "long toys outdoor", "long subjects C", "long packing power", "long instruments strings", "long vegetables", "long vehicles unpowered"],
		west: ["short insects", "short furniture keep", "short candy nut", "short feelings P", "short films", "short countries dry", "short trees state"],
	},
	{
		east: ["long clothes", "long islands country", "long shapes straight", "long shops", "long colors B", "long pasta short", "long music usa"],
		west: ["short beach", "short cities sea", "short names M", "short kitchen cut", "short weather wet", "short sauces", "short animals insect"],
	},
	{
		east: ["long drinks", "long games", "long jobs P", "long spices mix", "long rivers asiafrica", "long soups meat", "long insects moth"],
		west: ["short fruits", "short bathroom wash", "short countries", "short restaurants mexican", "short hobbies water", "short birds C", "short subjects science"],
	},
	{
		east: ["long vehicles", "long animals", "long uscities C", "long dances europe", "long furniture table", "long films pixar", "long desserts cake"],
		west: ["short shops", "short capitals europe", "short breakfast cereal", "short kitchen store", "short feelings angry", "short instruments", "short holidays S"],
	},
	{
		east: ["long rivers", "long flowers state", "long hobbies A", "long packing swim", "long subjects", "long gods goddess", "long fish animal"],
		west: ["short body", "short breads seeds", "short jobs food", "short islands caribbean", "short buildings C", "short toys", "short tools cut"],
	},
	{
		east: ["long trees", "long weather cold", "long cities B", "long colors", "long bathroom fixed", "long icecream fruit", "long holidays date"],
		west: ["short feelings", "short names president", "short classroom P", "short countries island", "short candy chewy", "short clothes sleeves", "short kitchen"],
	},
	{
		east: ["long sports", "long uscities florida", "long beach T", "long sauces dairy", "long music electronic", "long birds", "long drinks soda"],
		west: ["short packing", "short jobs health", "short capitals", "short animals bird", "short soups bean", "short hairstyles face", "short subjects P"],
	},
	{
		east: ["long candy", "long tools", "long shapes curve", "long rivers M", "long insects bee", "long holidays day", "long shops food"],
		west: ["short classroom", "short restaurants coffee", "short cities D", "short feelings sad", "short fish", "short flowers woody", "short toys build"],
	},
	{
		east: ["long instruments", "long bathroom wear", "long names top", "long soups", "long games board", "long uscities A", "long trees crop"],
		west: ["short vehicles", "short countries europe", "short drinks mixed", "short hobbies M", "short breads flat", "short birds", "short jobs animals"],
	},
	{
		east: ["long music", "long feelings scared", "long animals fly", "long sauces", "long colors food", "long islands S", "long kitchen cook"],
		west: ["short cities", "short clothes head", "short flowers C", "short subjects", "short toys figure", "short desserts frozen", "short buildings shop"],
	},
	{
		east: ["long hairstyles", "long breakfast bread", "long hobbies W", "long classroom paper", "long fish", "long rivers europe", "long beach alive"],
		west: ["short tools", "short packing toiletry", "short drinks milk", "short jobs", "short candy S", "short birds color", "short trees conifer"],
	},
	{
		east: ["long islands", "long icecream choc", "long names girls", "long sports ball", "long shops P", "long kitchen cut", "long body"],
		west: ["short flowers", "short insects word", "short countries africa", "short subjects arts", "short weather", "short soups veg", "short clothes S"],
	},
	{
		east: ["long dogs", "long hobbies", "long uscities capital", "long restaurants chicken", "long music rock", "long drinks S", "long bathroom power"],
		west: ["short desserts", "short states", "short colors C", "short vehicles fly", "short toys wheels", "short jobs law", "short feelings happy"],
	},
	{
		east: ["long films", "long animals H", "long soups fish", "long games none", "long cities asia", "long names", "long classroom case"],
		west: ["short icecream", "short fish fresh", "short languages script", "short shops wear", "short fruits tree", "short packing H", "short holidays"],
	},
	{
		east: ["long toys", "long buildings P", "long trees state", "long uscities", "long sauces dessert", "long weather wind", "long colors green"],
		west: ["short rivers", "short breads roll", "short music", "short subjects language", "short drinks alcohol", "short birds webbed", "short kitchen M"],
	},
	{
		east: ["long furniture", "long candy name", "long insects fly", "long islands usa", "long hobbies T", "long packing", "long body pair"],
		west: ["short hairstyles", "short shapes", "short films pixar", "short beach P", "short countries asia", "short bathroom fixed", "short desserts cake"],
	},
	{
		east: ["long cities", "long jobs C", "long breakfast sweet", "long games cards", "long holidays", "long cars person", "long flowers daisy"],
		west: ["short animals", "short clothes", "short rivers usa", "short names plant", "short instruments orchestra", "short classroom power", "short feelings C"],
	},
	{
		east: ["long bathroom", "long buildings C", "long subjects science", "long desserts", "long fish word", "long toys brand", "long music britain"],
		west: ["short restaurants", "short vegetables", "short vehicles S", "short dogs britain", "short hobbies stage", "short capitals asia", "short packing wear"],
	},
	{
		east: ["long feelings", "long kitchen store", "long shops S", "long countries dry", "long breads", "long birds prey", "long beach wear"],
		west: ["short sports", "short colors B", "short trees crop", "short uscities", "short insects beetle", "short icecream fruit", "short weather cold"],
	},
	{
		east: ["long jobs", "long clothes head", "long buildings live", "long flowers", "long drinks hot", "long languages europe", "long classroom M"],
		west: ["short candy", "short names", "short animals fly", "short furniture table", "short music B", "short islands country", "short subjects people"],
	},
	{
		east: ["long restaurants", "long insects", "long rivers border", "long vehicles water", "long tools garden", "long hobbies make", "long packing S"],
		west: ["short colors", "short cities africa", "short bathroom T", "short feelings scared", "short games", "short dances europe", "short breakfast bread"],
	},
	{
		east: ["long kitchen", "long toys figure", "long animals S", "long states", "long sauces tomato", "long spices leaf", "long beach bring"],
		west: ["short buildings", "short gods roman", "short uscities california", "short desserts cookie", "short fish animal", "short classroom S", "short drinks"],
	},
	{
		east: ["long countries", "long shops service", "long music M", "long hairstyles up", "long soups veg", "long fruits", "long packing toiletry"],
		west: ["short breakfast", "short films late", "short islands uk", "short names boys", "short bathroom power", "short hobbies", "short birds B"],
	},
	{
		east: ["long classroom", "long games S", "long jobs animals", "long beach eat", "long breads flat", "long buildings", "long flowers bulb"],
		west: ["short furniture", "short cities europe", "short drinks M", "short trees", "short shapes curve", "short candy choc", "short clothes feet"],
	},
	{
		east: ["long animals", "long countries americas", "long shops wear", "long subjects P", "long icecream", "long kitchen bake", "long toys wheels"],
		west: ["short soups", "short vehicles C", "short music old", "short names bible", "short uscities capital", "short packing swim", "short insects"],
	},
	{
		east: ["long weather", "long hobbies collect", "long feelings happy", "long classroom T", "long rivers capital", "long pasta like", "long clothes"],
		west: ["short fruits", "short jobs P", "short restaurants us", "short sports ball", "short drinks soda", "short islands", "short body inside"],
	},
	{
		east: ["long subjects", "long breakfast", "long birds G", "long bathroom hair", "long states sea", "long languages script", "long names president"],
		west: ["short beach", "short toys outdoor", "short cars person", "short furniture sit", "short countries", "short desserts pie", "short fish S"],
	},
	{
		east: ["long capitals", "long kitchen eat", "long animals sea", "long trees C", "long shops", "long sauces asia", "long packing wear"],
		west: ["short dogs", "short games cards", "short colors food", "short uscities team", "short candy name", "short films", "short feelings F"],
	},
	{
		east: ["long sports", "long breads roll", "long vehicles", "long buildings S", "long drinks caffeine", "long gods greek", "long cities capital"],
		west: ["short bathroom", "short holidays date", "short hobbies T", "short rivers asiafrica", "short fish", "short soups fish", "short dances pair"],
	},
	{
		east: ["long vegetables", "long insects beetle", "long shapes", "long breakfast egg", "long toys sound", "long jobs arts", "long music B"],
		west: ["short shops", "short sauces", "short names B", "short beach wear", "short islands usa", "short instruments blow", "short classroom mark"],
	},
	{
		east: ["long drinks", "long rivers", "long weather wet", "long fruits tree", "long restaurants burger", "long animals C", "long furniture keep"],
		west: ["short breads", "short kitchen B", "short uscities florida", "short feelings", "short packing power", "short flowers state", "short languages europe"],
	},
	{
		east: ["long soups", "long sports summer", "long beach B", "long birds britain", "long colors", "long trees britain", "long countries europe"],
		west: ["short subjects", "short body", "short desserts choc", "short insects fly", "short cities N", "short toys brand", "short vehicles water"],
	},
	{
		east: ["long tools", "long shops home", "long hobbies outdoor", "long names boys", "long candy nut", "long feelings A", "long fish"],
		west: ["short packing", "short flowers", "short uscities sea", "short classroom W", "short games none", "short holidays day", "short icecream choc"],
	},
	{
		east: ["long music", "long subjects arts", "long beach", "long jobs law", "long islands med", "long breakfast S", "long bathroom wash"],
		west: ["short kitchen", "short cities", "short gods goddess", "short instruments strings", "short drinks B", "short body pair", "short sauces dairy"],
	},
	{
		east: ["long games", "long desserts cookie", "long dances usa", "long dogs britain", "long trees", "long feelings R", "long rivers britain"],
		west: ["short toys", "short pasta short", "short capitals", "short classroom L", "short shapes straight", "short insects moth", "short shops fun"],
	},
	{
		east: ["long candy", "long names plant", "long colors blue", "long music latin", "long animals horns", "long hairstyles", "long hobbies C"],
		west: ["short icecream", "short packing T", "short birds", "short spices mix", "short drinks hot", "short kitchen cook", "short cities latin"],
	},
	{
		east: ["long instruments", "long uscities california", "long breads seeds", "long vehicles fly", "long fish shark", "long beach F", "long toys"],
		west: ["short jobs", "short bathroom hair", "short desserts", "short classroom case", "short shops service", "short rivers border", "short feelings B"],
	},
	{
		east: ["long films", "long restaurants mexican", "long hobbies water", "long holidays", "long names T", "long subjects language", "long countries asia"],
		west: ["short animals", "short breakfast sweet", "short music electronic", "short spices leaf", "short tools", "short states sea", "short games C"],
	},
	{
		east: ["long sauces", "long drinks milk", "long capitals europe", "long classroom S", "long furniture", "long body head", "long gods roman"],
		west: ["short instruments", "short hairstyles up", "short beach bring", "short soups meat", "short cities P", "short insects bite", "short vegetables"],
	},
	{
		east: ["long islands", "long jobs build", "long desserts pie", "long trees conifer", "long feelings E", "long dances pair", "long dogs"],
		west: ["short vehicles", "short music rock", "short candy C", "short colors green", "short weather", "short shops food", "short hobbies make"],
	},
	{
		east: ["long body", "long birds color", "long kitchen M", "long drinks mixed", "long rivers usa", "long toys build", "long names"],
		west: ["short classroom", "short restaurants", "short fish word", "short games board", "short bathroom P", "short uscities texas", "short beach alive"],
	},
	{
		east: ["long cities", "long feelings", "long instruments orchestra", "long furniture sit", "long icecream C", "long animals insect", "long holidays faith"],
		west: ["short states", "short jobs arts", "short sauces asia", "short subjects A", "short insects bee", "short sports", "short music britain"],
	},
	{
		east: ["long birds", "long classroom mark", "long restaurants", "long packing P", "long films early", "long countries island", "long tools cut"],
		west: ["short games", "short vehicles unpowered", "short drinks caffeine", "short pasta like", "short kitchen C", "short trees britain", "short rivers"],
	},
	{
		east: ["long insects", "long buildings shop", "long clothes sleeves", "long breads B", "long capitals asia", "long jobs", "long flowers woody"],
		west: ["short shapes", "short names", "short bathroom B", "short beach eat", "short soups asia", "short shops home", "short hobbies outdoor"],
	},
	{
		east: ["long fruits", "long body inside", "long animals bird", "long desserts", "long feelings F", "long uscities sea", "long hairstyles face"],
		west: ["short holidays", "short dances usa", "short islands med", "short kitchen S", "short breakfast", "short birds prey", "short toys sound"],
	},
	{
		east: ["long buildings", "long instruments blow", "long subjects people", "long countries africa", "long icecream", "long fish fresh", "long packing F"],
		west: ["short soups", "short colors blue", "short gods greek", "short music M", "short cities asia", "short drinks", "short weather wind"],
	},
	{
		east: ["long hobbies", "long insects word", "long films late", "long breads", "long names bible", "long classroom F", "long furniture sleep"],
		west: ["short clothes", "short candy", "short feelings D", "short birds britain", "short rivers europe", "short bathroom wear", "short flowers daisy"],
	},
	{
		east: ["long packing", "long kitchen power", "long jobs health", "long uscities", "long shops fun", "long sauces dressing", "long sports S"],
		west: ["short buildings", "short hairstyles", "short beach C", "short music latin", "short countries americas", "short breakfast egg", "short animals sea"],
	},
	{
		east: ["long bathroom", "long islands uk", "long drinks P", "long instruments strings", "long weather", "long desserts choc", "long insects bite"],
		west: ["short dogs", "short names I", "short body head", "short feelings body", "short trees", "short restaurants chicken", "short cities capital"],
	},
	{
		east: ["long countries", "long candy choc", "long shops C", "long toys outdoor", "long shapes straight", "long birds webbed", "long vehicles"],
		west: ["short fruits", "short classroom paper", "short soups noodle", "short uscities P", "short fish", "short furniture keep", "short jobs build"],
	},
	{
		east: ["long vegetables", "long rivers S", "long clothes feet", "long subjects", "long feelings angry", "long hobbies stage", "long pasta short"],
		west: ["short sauces", "short buildings live", "short bathroom wash", "short music usa", "short beach", "short animals M", "short sports summer"],
	},
	{
		east: ["long classroom", "long icecream nut", "long flowers", "long dances europe", "long packing power", "long furniture table", "long jobs D"],
		west: ["short countries", "short kitchen bake", "short restaurants burger", "short names girls", "short holidays faith", "short games S", "short colors"],
	},
	{
		east: ["long animals", "long shops", "long drinks alcohol", "long films pixar", "long hobbies S", "long spices mix", "long breakfast cereal"],
		west: ["short bathroom", "short weather wet", "short music", "short breads sweet", "short capitals europe", "short beach T", "short trees state"],
	},
	{
		east: ["long states", "long vehicles unpowered", "long toys P", "long insects moth", "long gods goddess", "long desserts frozen", "long shapes"],
		west: ["short feelings", "short candy nut", "short subjects science", "short birds G", "short islands caribbean", "short furniture", "short clothes sleeves"],
	},
	{
		east: ["long rivers", "long fish animal", "long kitchen B", "long packing swim", "long drinks", "long soups asia", "long classroom power"],
		west: ["short shops", "short hairstyles face", "short tools cut", "short jobs A", "short animals horns", "short cities", "short names top"],
	},
	{
		east: ["long music", "long colors", "long weather cold", "long uscities texas", "long sauces dairy", "long flowers state", "long birds C"],
		west: ["short subjects", "short restaurants mexican", "short insects", "short beach R", "short feelings sad", "short hobbies collect", "short countries dry"],
	},
	{
		east: ["long candy", "long games board", "long kitchen", "long holidays date", "long rivers asiafrica", "long trees crop", "long vehicles C"],
		west: ["short films", "short toys build", "short drinks mixed", "short jobs food", "short icecream", "short bathroom C", "short fish shark"],
	},
	{
		east: ["long soups", "long tools", "long shapes curve", "long feelings scared", "long uscities team", "long music P", "long insects bee"],
		west: ["short packing", "short buildings shop", "short classroom F", "short breads seeds", "short flowers woody", "short countries island", "short body"],
	},
	{
		east: ["long trees", "long furniture C", "long islands country", "long beach alive", "long fish", "long shops food", "long breakfast bread"],
		west: ["short desserts", "short names president", "short subjects C", "short hobbies", "short clothes head", "short cities sea", "short animals insect"],
	},
	{
		east: ["long instruments", "long uscities florida", "long sports ball", "long hairstyles", "long kitchen cook", "long icecream fruit", "long drinks B"],
		west: ["short flowers", "short weather S", "short toys figure", "short jobs health", "short rivers capital", "short breads", "short birds color"],
	},
	{
		east: ["long islands", "long colors food", "long names P", "long feelings body", "long classroom paper", "long furniture", "long restaurants coffee"],
		west: ["short vehicles", "short animals", "short countries europe", "short subjects arts", "short candy chewy", "short music S", "short packing toiletry"],
	},
	{
		east: ["long sauces", "long cities africa", "long bathroom fixed", "long holidays day", "long jobs E", "long films", "long games none"],
		west: ["short birds", "short uscities", "short shops S", "short kitchen power", "short fruits tree", "short soups bean", "short languages script"],
	},
	{
		east: ["long dogs", "long trees state", "long weather wind", "long breakfast", "long classroom C", "long rivers europe", "long music old"],
		west: ["short tools", "short drinks milk", "short islands", "short breads flat", "short insects word", "short feelings angry", "short beach H"],
	},
	{
		east: ["long toys", "long colors green", "long restaurants us", "long clothes", "long body pair", "long animals fly", "long names D"],
		west: ["short vegetables", "short icecream B", "short fish fresh", "short countries africa", "short instruments", "short subjects language", "short hobbies water"],
	},
	{
		east: ["long cities", "long jobs G", "long candy name", "long flowers daisy", "long cars person", "long kitchen cut", "long birds"],
		west: ["short games", "short drinks alcohol", "short classroom", "short packing C", "short feelings happy", "short desserts frozen", "short vehicles fly"],
	},
	{
		east: ["long holidays", "long sauces dessert", "long islands caribbean", "long sports", "long names W", "long insects fly", "long music usa"],
		west: ["short toys", "short subjects S", "short animals bird", "short capitals asia", "short weather", "short breakfast cereal", "short shops wear"],
	},
	{
		east: ["long desserts", "long uscities capital", "long games", "long beach P", "long birds prey", "long feelings sad", "long bathroom wear"],
		west: ["short restaurants", "short instruments orchestra", "short clothes B", "short hobbies stage", "short jobs", "short films pixar", "short rivers britain"],
	},
	{
		east: ["long capitals", "long languages europe", "long fish S", "long kitchen store", "long buildings live", "long breads sweet", "long names"],
		west: ["short candy", "short furniture table", "short trees C", "short sports", "short dogs britain", "short packing wear", "short countries asia"],
	},
	{
		east: ["long insects", "long classroom case", "long tools garden", "long music electronic", "long toys T", "long icecream", "long cities sea"],
		west: ["short rivers", "short drinks", "short soups veg", "short shops C", "short weather cold", "short subjects people", "short dances europe"],
	},
	{
		east: ["long jobs", "long restaurants M", "long bathroom", "long vehicles water", "long clothes head", "long spices leaf", "long islands usa"],
		west: ["short names", "short gods roman", "short kitchen", "short birds webbed", "short beach B", "short breakfast bread", "short uscities california"],
	},
	{
		east: ["long body", "long desserts cake", "long countries dry", "long hobbies", "long hairstyles up", "long fish word", "long holidays S"],
		west: ["short fruits", "short insects beetle", "short films late", "short breads roll", "short buildings P", "short capitals", "short feelings scared"],
	},
	{
		east: ["long beach", "long cities latin", "long vegetables", "long animals B", "long shops service", "long games cards", "long sauces tomato"],
		west: ["short states", "short breakfast", "short shapes curve", "short classroom power", "short names plant", "short trees conifer", "short music C"],
	},
	{
		east: ["long restaurants", "long subjects science", "long flowers bulb", "long countries", "long toys brand", "long packing T", "long drinks soda"],
		west: ["short buildings", "short hobbies H", "short candy choc", "short clothes feet", "short islands country", "short holidays", "short kitchen eat"],
	},
	{
		east: ["long fruits", "long music rock", "long jobs food", "long rivers border", "long pasta like", "long vehicles", "long bathroom C"],
		west: ["short colors", "short body inside", "short dogs", "short icecream nut", "short feelings T", "short sports ball", "short trees crop"],
	},
	{
		east: ["long states", "long weather", "long toys figure", "long languages script", "long birds S", "long soups noodle", "long beach wear"],
		west: ["short countries", "short fish animal", "short desserts cookie", "short furniture sit", "short classroom C", "short cars person", "short clothes"],
	},
	{
		east: ["long buildings", "long subjects", "long flowers C", "long kitchen bake", "long animals sea", "long feelings happy", "long sauces asia"],
		west: ["short trees", "short uscities team", "short shapes", "short packing swim", "short restaurants coffee", "short tools S", "short names boys"],
	},
	{
		east: ["long breads", "long shops wear", "long drinks hot", "long jobs animals", "long bathroom T", "long gods greek", "long rivers"],
		west: ["short cities", "short colors food", "short dances pair", "short soups", "short classroom B", "short holidays date", "short toys wheels"],
	},
	{
		east: ["long candy", "long hobbies make", "long names top", "long packing", "long spices C", "long countries americas", "long music britain"],
		west: ["short sauces", "short islands uk", "short kitchen cut", "short beach F", "short instruments blow", "short hairstyles", "short animals fly"],
	},
	{
		east: ["long uscities", "long flowers", "long breakfast sweet", "long furniture keep", "long feelings C", "long weather wet", "long drinks caffeine"],
		west: ["short fish", "short soups fish", "short trees S", "short shops", "short rivers usa", "short classroom mark", "short languages europe"],
	},
	{
		east: ["long shapes", "long cities europe", "long icecream choc", "long sports summer", "long fruits tree", "long animals", "long clothes B"],
		west: ["short bathroom", "short subjects", "short vehicles water", "short islands S", "short insects fly", "short desserts pie", "short jobs law"],
	},
	{
		east: ["long feelings", "long hobbies collect", "long colors C", "long soups", "long states sea", "long beach bring", "long birds britain"],
		west: ["short furniture", "short restaurants us", "short names bible", "short holidays day", "short music", "short games none", "short packing S"],
	},
	{
		east: ["long tools", "long jobs arts", "long countries europe", "long toys sound", "long classroom", "long candy chewy", "long animals G"],
		west: ["short icecream", "short buildings S", "short rivers asiafrica", "short instruments strings", "short body pair", "short gods goddess", "short insects"],
	},
	{
		east: ["long fish", "long subjects S", "long dances usa", "long islands med", "long trees", "long breads flat", "long bathroom power"],
		west: ["short feelings", "short pasta short", "short kitchen store", "short uscities capital", "short shops P", "short drinks soda", "short beach"],
	},
	{
		east: ["long films", "long dogs britain", "long colors", "long packing toiletry", "long breakfast C", "long names girls", "long cities asia"],
		west: ["short animals", "short rivers S", "short shapes straight", "short toys outdoor", "short sauces dairy", "short flowers", "short music old"],
	},
	{
		east: ["long islands", "long insects beetle", "long hobbies outdoor", "long vehicles fly", "long desserts cookie", "long drinks", "long clothes S"],
		west: ["short vegetables", "short classroom case", "short games cards", "short kitchen cook", "short birds S", "short candy name", "short uscities"],
	},
	{
		east: ["long hairstyles", "long weather S", "long packing wear", "long soups bean", "long countries asia", "long trees britain", "long shops"],
		west: ["short instruments", "short jobs M", "short spices mix", "short bathroom fixed", "short breads", "short toys brand", "short beach wear"],
	},
	{
		east: ["long kitchen", "long rivers capital", "long subjects arts", "long names O", "long colors blue", "long restaurants chicken", "long sports"],
		west: ["short films", "short flowers state", "short music electronic", "short hobbies W", "short body", "short icecream fruit", "short cities africa"],
	},
	{
		east: ["long sauces", "long gods roman", "long capitals europe", "long trees conifer", "long birds", "long feelings W", "long beach eat"],
		west: ["short jobs", "short islands usa", "short insects moth", "short drinks hot", "short classroom M", "short games", "short desserts cake"],
	},
	{
		east: ["long music", "long hobbies F", "long candy nut", "long shops home", "long subjects language", "long bathroom hair", "long dogs"],
		west: ["short toys", "short packing", "short hairstyles up", "short kitchen P", "short spices leaf", "short breakfast sweet", "short fish word"],
	},
	{
		east: ["long names", "long vehicles S", "long dances pair", "long uscities california", "long furniture sit", "long holidays faith", "long icecream"],
		west: ["short tools", "short birds", "short rivers border", "short jobs animals", "short sports S", "short soups meat", "short colors green"],
	},
	{
		east: ["long breakfast", "long countries island", "long kitchen T", "long toys", "long animals horns", "long drinks milk", "long instruments orchestra"],
		west: ["short islands", "short pasta like", "short beach bring", "short feelings A", "short games board", "short weather", "short insects bite"],
	},
	{
		east: ["long furniture", "long clothes sleeves", "long films early", "long classroom B", "long buildings shop", "long breads roll", "long cities"],
		west: ["short sports", "short desserts", "short shops fun", "short bathroom H", "short states sea", "short vehicles unpowered", "short music rock"],
	},
	{
		east: ["long instruments", "long rivers britain", "long holidays", "long restaurants C", "long body head", "long animals insect", "long flowers woody"],
		west: ["short breakfast", "short jobs arts", "short dances usa", "short islands med", "short names A", "short hobbies", "short packing power"],
	},
	{
		east: ["long games", "long desserts", "long capitals asia", "long hairstyles face", "long subjects people", "long tools S", "long birds color"],
		west: ["short fruits", "short gods greek", "short uscities florida", "short weather wind", "short feelings H", "short buildings", "short soups asia"],
	},
	{
		east: ["long bathroom", "long toys wheels", "long candy B", "long music latin", "long films late", "long countries", "long fish shark"],
		west: ["short classroom", "short cities europe", "short sauces asia", "short drinks C", "short vehicles", "short beach alive", "short shops service"],
	},
	{
		east: ["long clothes", "long body inside", "long restaurants burger", "long insects word", "long jobs", "long kitchen W", "long rivers usa"],
		west: ["short colors", "short icecream choc", "short holidays S", "short names", "short hobbies make", "short animals sea", "short trees britain"],
	},
	{
		east: ["long vehicles", "long uscities sea", "long furniture sleep", "long fish fresh", "long buildings", "long breakfast egg", "long subjects A"],
		west: ["short dogs", "short cities latin", "short drinks", "short flowers daisy", "short toys sound", "short desserts P", "short shops food"],
	},
	{
		east: ["long capitals", "long breads seeds", "long feelings S", "long instruments blow", "long hobbies", "long tools cut", "long shapes straight"],
		west: ["short restaurants", "short beach eat", "short spices C", "short countries", "short bathroom power", "short birds prey", "short colors blue"],
	},
	{
		east: ["long insects", "long islands uk", "long pasta short", "long classroom mark", "long music S", "long body", "long jobs law"],
		west: ["short rivers", "short buildings live", "short soups noodle", "short packing P", "short kitchen", "short drinks caffeine", "short sports summer"],
	},
	{
		east: ["long subjects", "long restaurants", "long dances europe", "long toys B", "long cities capital", "long feelings angry", "long animals bird"],
		west: ["short candy", "short flowers C", "short names girls", "short uscities texas", "short shops", "short furniture keep", "short birds britain"],
	},
	{
		east: ["long states", "long jobs build", "long icecream nut", "long games C", "long films pixar", "long spices mix", "long packing"],
		west: ["short capitals", "short bathroom hair", "short trees state", "short drinks P", "short fish", "short breads sweet", "short holidays faith"],
	},
	{
		east: ["long rivers", "long vehicles unpowered", "long animals", "long desserts pie", "long instruments strings", "long feelings T", "long gods goddess"],
		west: ["short cities", "short weather wet", "short classroom paper", "short kitchen T", "short clothes sleeves", "short hobbies outdoor", "short sauces"],
	},
	{
		east: ["long flowers", "long islands S", "long furniture table", "long beach", "long names president", "long insects bite", "long breakfast cereal"],
		west: ["short holidays", "short shops home", "short body head", "short shapes", "short countries americas", "short colors C", "short candy nut"],
	},
	{
		east: ["long breads", "long clothes feet", "long classroom L", "long weather", "long birds webbed", "long drinks mixed", "long toys build"],
		west: ["short trees", "short rivers europe", "short jobs E", "short bathroom", "short music britain", "short restaurants chicken", "short hairstyles face"],
	},
	{
		east: ["long candy", "long buildings P", "long insects moth", "long shapes", "long kitchen eat", "long games board", "long packing power"],
		west: ["short soups", "short fish shark", "short subjects science", "short feelings R", "short names top", "short states", "short hobbies collect"],
	},
	{
		east: ["long fruits", "long animals M", "long desserts choc", "long bathroom wash", "long shops fun", "long films", "long uscities team"],
		west: ["short flowers", "short restaurants burger", "short drinks S", "short music latin", "short jobs food", "short beach", "short capitals europe"],
	},
	{
		east: ["long soups", "long vegetables", "long toys M", "long weather cold", "long fish animal", "long rivers asiafrica", "long holidays date"],
		west: ["short feelings", "short buildings shop", "short clothes head", "short insects bee", "short hairstyles", "short cities asia", "short icecream C"],
	},
	{
		east: ["long classroom", "long kitchen power", "long drinks", "long islands country", "long sports ball", "long colors B", "long sauces dressing"],
		west: ["short furniture", "short countries dry", "short music", "short jobs T", "short breakfast egg", "short birds color", "short flowers woody"],
	},
	{
		east: ["long trees", "long fish", "long beach alive", "long shapes curve", "long cities P", "long names boys", "long toys outdoor"],
		west: ["short subjects", "short clothes", "short uscities sea", "short hobbies F", "short breads seeds", "short animals horns", "short tools cut"],
	},
	{
		east: ["long dogs", "long packing swim", "long games none", "long flowers state", "long candy choc", "long rivers M", "long kitchen"],
		west: ["short vegetables", "short islands caribbean", "short restaurants mexican", "short bathroom wear", "short vehicles S", "short jobs", "short languages script"],
	},
	{
		east: ["long feelings", "long desserts frozen", "long colors", "long shops P", "long classroom power", "long weather wind", "long holidays day"],
		west: ["short films", "short drinks milk", "short tools", "short fruits tree", "short breakfast B", "short insects word", "short countries island"],
	},
	{
		east: ["long uscities", "long body pair", "long buildings C", "long music old", "long trees crop", "long icecream", "long animals fly"],
		west: ["short breads", "short fish fresh", "short jobs F", "short kitchen bake", "short subjects arts", "short games", "short cities capital"],
	},
	{
		east: ["long birds", "long cars person", "long bathroom fixed", "long islands", "long toys R", "long names plant", "long sauces dairy"],
		west: ["short packing", "short vehicles fly", "short feelings body", "short classroom T", "short rivers capital", "short desserts", "short hobbies water"],
	},
	{
		east: ["long breakfast", "long insects fly", "long flowers daisy", "long colors food", "long tools", "long shops food", "long beach H"],
		west: ["short animals", "short music B", "short capitals asia", "short subjects language", "short drinks mixed", "short icecream", "short jobs build"],
	},
	{
		east: ["long hairstyles", "long trees state", "long furniture", "long cities africa", "long candy name", "long toys S", "long classroom paper"],
		west: ["short islands", "short kitchen W", "short soups bean", "short names president", "short instruments orchestra", "short films pixar", "short body"],
	},
	{
		east: ["long sauces", "long feelings scared", "long uscities texas", "long hobbies H", "long languages europe", "long music", "long buildings live"],
		west: ["short sports", "short rivers britain", "short bathroom wash", "short dogs britain", "short clothes S", "short shops wear", "short breakfast"],
	},
	{
		east: ["long desserts", "long games S", "long insects bee", "long jobs health", "long countries africa", "long tools garden", "long names"],
		west: ["short toys", "short weather cold", "short subjects people", "short soups veg", "short packing B", "short instruments", "short drinks alcohol"],
	},
	{
		east: ["long cities", "long beach W", "long sports", "long breads sweet", "long birds prey", "long spices leaf", "long feelings sad"],
		west: ["short classroom", "short breakfast cereal", "short fish S", "short uscities california", "short furniture table", "short gods roman", "short fruits"],
	},
	{
		east: ["long buildings", "long desserts cake", "long clothes", "long hairstyles up", "long animals P", "long colors green", "long islands usa"],
		west: ["short names", "short films late", "short vehicles C", "short kitchen power", "short candy chewy", "short insects", "short dances europe"],
	},
	{
		east: ["long capitals", "long games cards", "long restaurants mexican", "long jobs L", "long body", "long bathroom wear", "long fish word"],
		west: ["short uscities", "short packing toiletry", "short shapes curve", "short music usa", "short birds", "short trees conifer", "short breads B"],
	},
	{
		east: ["long shops", "long rivers europe", "long beach R", "long holidays", "long flowers bulb", "long icecream fruit", "long hobbies stage"],
		west: ["short kitchen", "short subjects P", "short cities sea", "short feelings angry", "short toys build", "short breakfast bread", "short vehicles"],
	},
	{
		east: ["long jobs", "long countries dry", "long buildings S", "long games", "long classroom case", "long pasta like", "long drinks soda"],
		west: ["short colors", "short islands country", "short clothes feet", "short sports ball", "short candy choc", "short names N", "short dogs"],
	},
	{
		east: ["long toys", "long uscities florida", "long languages script", "long instruments", "long vehicles water", "long soups meat", "long animals H"],
		west: ["short hobbies", "short shops", "short packing wear", "short cars person", "short fish animal", "short desserts choc", "short feelings I"],
	},
	{
		east: ["long flowers", "long beach wear", "long rivers border", "long jobs food", "long kitchen C", "long restaurants", "long music electronic"],
		west: ["short countries", "short insects beetle", "short body inside", "short sauces S", "short trees crop", "short weather", "short furniture sit"],
	},
	{
		east: ["long bathroom", "long islands caribbean", "long hobbies", "long gods greek", "long breakfast P", "long drinks hot", "long animals sea"],
		west: ["short buildings", "short icecream nut", "short dances pair", "short birds webbed", "short holidays date", "short shapes", "short cities M"],
	},
	{
		east: ["long insects", "long subjects science", "long kitchen cook", "long breads C", "long shops service", "long music rock", "long vehicles"],
		west: ["short states", "short classroom P", "short colors food", "short feelings happy", "short names plant", "short instruments blow", "short soups"],
	},
	{
		east: ["long beach", "long uscities capital", "long fruits", "long drinks C", "long furniture keep", "long toys brand", "long restaurants coffee"],
		west: ["short sauces", "short jobs health", "short rivers", "short animals insect", "short packing swim", "short hobbies R", "short languages europe"],
	},
	{
		east: ["long shapes", "long soups", "long clothes head", "long weather wet", "long cities latin", "long sports summer", "long bathroom P"],
		west: ["short capitals", "short classroom power", "short insects fly", "short feelings", "short kitchen eat", "short games C", "short desserts frozen"],
	},
	{
		east: ["long candy", "long subjects", "long birds britain", "long countries americas", "long shops S", "long names bible", "long music britain"],
		west: ["short trees", "short animals bird", "short holidays day", "short beach", "short breads flat", "short jobs law", "short toys P"],
	},
	{
		east: ["long rivers", "long fruits tree", "long fish", "long breakfast sweet", "long packing C", "long hobbies water", "long drinks alcohol"],
		west: ["short restaurants", "short gods goddess", "short body pair", "short instruments strings", "short colors B", "short islands uk", "short flowers"],
	},
	{
		east: ["long states", "long shops wear", "long dances usa", "long feelings P", "long toys figure", "long breads", "long kitchen cut"],
		west: ["short subjects", "short holidays", "short buildings C", "short desserts cookie", "short names boys", "short uscities team", "short games none"],
	},
	{
		east: ["long weather", "long colors", "long icecream choc", "long dogs britain", "long packing toiletry", "long classroom W", "long countries europe"],
		west: ["short candy", "short music old", "short animals fly", "short drinks soda", "short furniture", "short shapes straight", "short cities L"],
	},
	{
		east: ["long vegetables", "long vehicles fly", "long jobs F", "long breakfast bread", "long films", "long hobbies make", "long beach bring"],
		west: ["short clothes", "short rivers usa", "short hairstyles", "short games cards", "short birds C", "short kitchen store", "short soups fish"],
	},
	{
		east: ["long packing", "long trees britain", "long insects beetle", "long sauces dessert", "long islands", "long toys sound", "long music R"],
		west: ["short bathroom", "short fish", "short drinks M", "short countries africa", "short pasta short", "short feelings sad", "short classroom mark"],
	},
	{
		east: ["long animals", "long beach C", "long subjects arts", "long names top", "long kitchen bake", "long uscities", "long restaurants us"],
		west: ["short cities", "short vehicles water", "short hobbies stage", "short tools", "short breads roll", "short spices mix", "short jobs G"],
	},
	{
		east: ["long countries", "long colors blue", "long hairstyles", "long packing wear", "long birds B", "long candy chewy", "long gods roman"],
		west: ["short music", "short rivers M", "short classroom case", "short flowers state", "short desserts pie", "short insects moth", "short drinks"],
	},
	{
		east: ["long dogs", "long feelings body", "long trees", "long capitals europe", "long shops home", "long soups veg", "long toys C"],
		west: ["short body", "short fish word", "short islands usa", "short beach P", "short games", "short icecream fruit", "short kitchen cook"],
	},
];
