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
		east: ["long kitchen", "long buildings house", "long sauces T", "long toys brand+has-G", "long hairstyles short", "long cities S", "long insects end-G"],
		west: ["short films", "short rivers double", "short flowers state", "short names president", "short furniture S", "short restaurants T", "short music rock+has-H"],
	},
	{
		east: ["long sports", "long jobs has-J", "long shapes solid", "long vehicles rails", "long uscities G", "long dances C", "long birds britain+B"],
		west: ["short hobbies", "short islands med", "short colors no-E", "short gods egypt", "short tools S", "short animals fly+has-B", "short soups T"],
	},
	{
		east: ["long fish", "long breads seeds", "long spices S", "long music usa", "long drinks alcohol+S", "long games C", "long kitchen same"],
		west: ["short names", "short instruments strings", "short toys brand+B", "short body T", "short capitals no-A", "short restaurants C", "short elements nonmetal"],
	},
	{
		east: ["long jobs", "long clothes S", "long countries S", "long desserts cake+has-D", "long hobbies same", "long animals fly", "long fruits tree"],
		west: ["short furniture", "short vehicles double", "short cities D", "short colors food", "short languages S", "short soups meat+C", "short buildings live"],
	},
	{
		east: ["long games", "long hairstyles S", "long birds end-E", "long pasta tube", "long tools measure", "long uscities sea+end-H", "long trees S"],
		west: ["short body", "short sauces tomato", "short music rock+has-U", "short shapes curve", "short sports B", "short rivers has-C", "short insects C"],
	},
	{
		east: ["long fruits", "long countries has-G", "long gods A", "long restaurants chicken", "long instruments hit", "long kitchen P", "long toys brand+has-Y"],
		west: ["short animals", "short dances latin", "short films end-S", "short furniture C", "short cities P", "short flowers woody", "short drinks alcohol+has-Y"],
	},
	{
		east: ["long sauces", "long vegetables has-G", "long languages script", "long islands country", "long colors B", "long body B", "long fish fresh+end-H"],
		west: ["short clothes", "short capitals B", "short dogs end-E", "short cars usa", "short hobbies outdoor+has-K", "short desserts F", "short jobs animals"],
	},
	{
		east: ["long buildings", "long names has-Z", "long music old", "long breads F", "long animals horns", "long rivers europe+T", "long vehicles F"],
		west: ["short flowers", "short shapes no-E", "short hairstyles up", "short soups L", "short birds T", "short toys brand", "short cities sea+S"],
	},
	{
		east: ["long restaurants", "long insects B", "long uscities capital", "long trees P", "long drinks alcohol+B", "long furniture table", "long sports has-J"],
		west: ["short islands", "short colors red", "short sauces spicy", "short jobs same", "short spices C", "short tools P", "short hobbies outdoor+has-Y"],
	},
	{
		east: ["long soups", "long games has-B", "long animals A", "long instruments blow", "long names boys+L", "long gods greek", "long cities V"],
		west: ["short countries", "short desserts no-A", "short films sequel", "short vehicles T", "short birds britain+G", "short body arm", "short dances B"],
	},
	{
		east: ["long states", "long kitchen T", "long breads no-A", "long music old+B", "long clothes C", "long buildings shop", "long dogs britain"],
		west: ["short restaurants", "short cars person", "short drinks has-Q", "short shapes straight", "short sports S", "short fish C", "short rivers europe+has-S"],
	},
	{
		east: ["long films", "long names boys+G", "long cities end-K", "long colors blue", "long pasta like", "long hobbies M", "long tools C"],
		west: ["short trees", "short body head", "short birds P", "short dances pair", "short toys brand+S", "short islands double", "short hairstyles B"],
	},
	{
		east: ["long music", "long drinks alcohol+C", "long elements nonmetal", "long fish S", "long games board", "long flowers L", "long soups has-Q"],
		west: ["short insects", "short sauces dairy", "short rivers usa+S", "short vehicles end-E", "short jobs V", "short spices S", "short furniture child"],
	},
	{
		east: ["long tools", "long uscities P", "long hobbies has-Z", "long animals fly+has-C", "long buildings live", "long trees conifer", "long languages S"],
		west: ["short desserts", "short toys brand+has-C", "short hairstyles F", "short colors M", "short cities no-A", "short kitchen cut", "short vegetables leafy"],
	},
	{
		east: ["long capitals", "long drinks hot", "long shapes curve", "long names same", "long fish B", "long dances M", "long jobs arts+C"],
		west: ["short sauces", "short music old+S", "short countries S", "short films pixar", "short flowers S", "short clothes under", "short birds no-E"],
	},
	{
		east: ["long uscities", "long games word", "long instruments strings", "long gods H", "long animals sea+S", "long restaurants D", "long vehicles double"],
		west: ["short soups", "short sports summer", "short spices chili", "short body S", "short insects fly+end-E", "short tools M", "short islands has-J"],
	},
	{
		east: ["long vegetables", "long colors food", "long toys outdoor+has-G", "long cities N", "long music has-Z", "long breads place", "long furniture S"],
		west: ["short jobs", "short birds britain+B", "short desserts P", "short trees state", "short drinks double", "short languages europe", "short rivers M"],
	},
	{
		east: ["long names", "long hairstyles face", "long uscities L", "long hobbies outdoor+has-W", "long fruits end-E", "long clothes legs", "long sauces C"],
		west: ["short games", "short states sea", "short dances europe", "short flowers B", "short soups no-O", "short buildings C", "short animals bird+has-S"],
	},
	{
		east: ["long colors", "long sports B", "long cities sea+has-G", "long pasta short", "long instruments orchestra", "long drinks J", "long dogs end-R"],
		west: ["short birds", "short vehicles unpowered+end-E", "short jobs T", "short countries C", "short tools no-E", "short desserts cookie", "short gods norse"],
	},
	{
		east: ["long shapes", "long films late", "long names boys+end-K", "long games end-N", "long kitchen D", "long insects C", "long capitals dry"],
		west: ["short uscities", "short clothes head", "short restaurants has-F", "short toys brand+has-U", "short body leg", "short music H", "short fish G"],
	},
	{
		east: ["long rivers", "long hobbies outdoor+has-K", "long dances H", "long birds end-D", "long furniture sit", "long breads S", "long jobs law"],
		west: ["short colors", "short vegetables fruit", "short buildings shop", "short countries no-A", "short soups S", "short animals fly+end-E", "short hairstyles S"],
	},
	{
		east: ["long toys", "long sauces no-E", "long drinks alcohol+end-Y", "long body head", "long fish C", "long tools cut", "long flowers P"],
		west: ["short vehicles", "short films early", "short music C", "short islands B", "short names boys+F", "short trees end-T", "short shapes solid"],
	},
	{
		east: ["long hairstyles", "long sports water", "long capitals end-N", "long insects fly+end-H", "long spices C", "long restaurants mexican", "long clothes B"],
		west: ["short buildings", "short jobs has-J", "short colors food+end-E", "short uscities A", "short gods goddess", "short instruments hit", "short animals C"],
	},
	{
		east: ["long hobbies", "long trees britain", "long kitchen has-Z", "long drinks mixed", "long desserts T", "long cities R", "long birds britain+G"],
		west: ["short fish", "short furniture end-T", "short games S", "short sauces M", "short countries europe", "short dances ballroom", "short names boys+end-D"],
	},
	{
		east: ["long insects", "long tools S", "long breads C", "long body inside", "long shapes straight", "long jobs has-X", "long colors food+end-N"],
		west: ["short hairstyles", "short toys M", "short buildings house", "short pasta tube", "short music old+end-C", "short vehicles C", "short uscities double"],
	},
	{
		east: ["long furniture", "long islands C", "long gods roman", "long dogs has-B", "long flowers S", "long drinks alcohol+end-R", "long soups fish"],
		west: ["short kitchen", "short names D", "short games cards", "short spices mint", "short rivers B", "short animals fly+end-N", "short sauces no-A"],
	},
	{
		east: ["long desserts", "long films sequel", "long birds webbed+has-K", "long clothes sleeves", "long toys end-T", "long uscities S", "long body S"],
		west: ["short music", "short fish S", "short cities same", "short jobs health+P", "short trees crop", "short hobbies B", "short restaurants us"],
	},
	{
		east: ["long islands", "long insects fly+end-Y", "long colors no-E", "long vehicles R", "long sports ball", "long dances B", "long hairstyles braid"],
		west: ["short rivers", "short breads place", "short gods A", "short names double", "short drinks alcohol+M", "short games M", "short tools hit"],
	},
	{
		east: ["long cities", "long furniture child", "long soups no-O", "long buildings P", "long hobbies outdoor+S", "long animals insect", "long flowers M"],
		west: ["short dogs", "short countries americas", "short music old+M", "short restaurants R", "short toys figure", "short fruits has-G", "short jobs M"],
	},
	{
		east: ["long vehicles", "long body double", "long desserts france", "long fish M", "long uscities sea+has-B", "long hairstyles B", "long kitchen power"],
		west: ["short breads", "short birds R", "short dances S", "short names boys+K", "short drinks hot", "short trees conifer", "short capitals end-A"],
	},
	{
		east: ["long flowers", "long tools garden", "long insects fly+has-P", "long jobs has-Z", "long sauces tomato", "long toys T", "long islands M"],
		west: ["short instruments", "short shapes end-E", "short animals horns", "short gods H", "short clothes legs", "short hobbies outdoor+R", "short rivers D"],
	},
	{
		east: ["long countries", "long films pixar", "long music old+C", "long spices chili", "long furniture C", "long desserts end-R", "long buildings C"],
		west: ["short cities", "short games P", "short colors B", "short drinks milk", "short birds britain+S", "short breads roll", "short vegetables has-K"],
	},
	{
		east: ["long clothes", "long sports summer", "long names boys+end-O", "long states has-L", "long flowers C", "long restaurants coffee", "long jobs D"],
		west: ["short fruits", "short hobbies outdoor+B", "short vehicles end-K", "short dances C", "short body pair", "short fish B", "short soups noodle"],
	},
	{
		east: ["long breads", "long gods S", "long uscities texas", "long drinks end-A", "long trees state", "long insects fly+end-E", "long hairstyles F"],
		west: ["short shapes", "short toys W", "short pasta short", "short colors S", "short capitals americas", "short kitchen has-X", "short birds britain+end-N"],
	},
	{
		east: ["long dogs", "long jobs arts+S", "long rivers T", "long tools P", "long spices leaf", "long music britain", "long desserts no-A"],
		west: ["short states", "short films late", "short names same", "short soups meat+has-F", "short dances usa", "short games B", "short animals W"],
	},
	{
		east: ["long drinks", "long cities C", "long sauces H", "long hairstyles up", "long kitchen has-J", "long flowers animal", "long hobbies outdoor+has-Y"],
		west: ["short vegetables", "short colors food+end-N", "short body inside", "short breads C", "short fish flat", "short toys same", "short islands C"],
	},
	{
		east: ["long trees", "long insects S", "long restaurants burger", "long furniture no-E", "long names girls+D", "long rivers A", "long vehicles two"],
		west: ["short capitals", "short tools cut", "short buildings T", "short clothes S", "short desserts cake+has-D", "short birds webbed", "short sports has-F"],
	},
	{
		east: ["long animals", "long music double", "long cities sea+M", "long films early", "long soups C", "long jobs G", "long gods egypt"],
		west: ["short toys", "short uscities F", "short dances M", "short kitchen cook", "short colors gem", "short drinks caffeine+C", "short sauces no-E"],
	},
	{
		east: ["long instruments", "long spices mix", "long hobbies outdoor+F", "long desserts frozen", "long rivers same", "long vehicles T", "long names A"],
		west: ["short tools", "short trees P", "short body B", "short pasta like", "short fish fresh+end-H", "short islands uk", "short shapes has-M"],
	},
	{
		east: ["long jobs", "long countries end-S", "long games cards", "long music old+end-E", "long animals S", "long restaurants C", "long furniture keep"],
		west: ["short drinks", "short cities capital+B", "short clothes T", "short toys P", "short insects no-E", "short soups bean", "short hairstyles face"],
	},
	{
		east: ["long kitchen", "long rivers C", "long names double", "long flowers B", "long vehicles animal", "long dances europe", "long birds webbed+has-P"],
		west: ["short hobbies", "short capitals europe", "short fish P", "short breads sweet+end-N", "short colors C", "short spices seed", "short buildings has-F"],
	},
	{
		east: ["long sports", "long gods goddess", "long music end-O", "long tools power", "long jobs health+P", "long trees M", "long sauces B"],
		west: ["short body", "short desserts G", "short toys has-J", "short hairstyles short", "short cities L", "short animals sea+S", "short clothes sleeves"],
	},
	{
		east: ["long birds", "long uscities N", "long hobbies end-N", "long flowers woody", "long vehicles fly", "long drinks alcohol+M", "long soups P"],
		west: ["short films", "short kitchen same", "short games board", "short islands M", "short colors green", "short fish M", "short names girls+H"],
	},
	{
		east: ["long music", "long furniture sleep", "long jobs health+has-M", "long body arm", "long insects M", "long sauces M", "long countries end-N"],
		west: ["short sports", "short rivers britain+has-T", "short buildings H", "short tools garden", "short restaurants S", "short gods greek", "short clothes has-J"],
	},
	{
		east: ["long fruits", "long cities double", "long breads P", "long animals bird+end-N", "long dances S", "long hairstyles animal", "long toys build"],
		west: ["short flowers", "short drinks caffeine+has-H", "short vehicles S", "short hobbies no-I", "short birds prey", "short desserts S", "short uscities texas"],
	},
	{
		east: ["long sauces", "long spices mint", "long kitchen eat", "long shapes no-E", "long games S", "long names boys+end-R", "long islands S"],
		west: ["short furniture", "short insects B", "short trees C", "short soups asia", "short rivers asiafrica", "short music same", "short jobs health+end-R"],
	},
	{
		east: ["long capitals", "long body bone", "long restaurants P", "long birds britain+S", "long colors S", "long toys has-Z", "long clothes head"],
		west: ["short animals", "short countries asia", "short drinks alcohol+end-N", "short flowers bulb", "short buildings S", "short instruments end-E", "short breads F"],
	},
	{
		east: ["long films", "long uscities california", "long fish G", "long vehicles H", "long names boys+P", "long dances ballroom", "long kitchen has-F"],
		west: ["short islands", "short tools measure", "short desserts M", "short jobs arts+S", "short dogs end-R", "short gods roman", "short music P"],
	},
	{
		east: ["long buildings", "long animals bird", "long drinks alcohol+end-E", "long restaurants end-Y", "long hobbies W", "long trees crop", "long rivers B"],
		west: ["short sauces", "short colors blue", "short games has-W", "short insects fly+has-D", "short flowers C", "short hairstyles braid", "short cities C"],
	},
	{
		east: ["long shapes", "long capitals asia", "long toys brand+B", "long clothes feet", "long soups S", "long furniture has-K", "long birds W"],
		west: ["short uscities", "short fish shark", "short vehicles B", "short sports end-N", "short breads S", "short jobs arts+C", "short spices mix"],
	},
	{
		east: ["long body", "long countries europe", "long fruits has-G", "long music latin", "long kitchen K", "long sauces G", "long hobbies outdoor+B"],
		west: ["short trees", "short cities sea+M", "short insects S", "short drinks alcohol", "short games none", "short desserts B", "short hairstyles end-S"],
	},
	{
		east: ["long names", "long rivers D", "long tools hit", "long soups meat+C", "long dances usa", "long buildings B", "long toys same"],
		west: ["short restaurants", "short animals T", "short flowers P", "short jobs has-X", "short sports water", "short uscities sea+end-H", "short furniture table"],
	},
	{
		east: ["long states", "long fish word", "long colors C", "long vehicles water", "long drinks double", "long hobbies outdoor+R", "long sauces S"],
		west: ["short desserts", "short games C", "short birds britain+C", "short spices leaf", "short music rock", "short cities A", "short films end-E"],
	},
	{
		east: ["long tools", "long rivers double", "long breads B", "long names Z", "long toys wheels", "long body leg", "long insects fly+has-C"],
		west: ["short clothes", "short capitals has-B", "short trees M", "short animals fly", "short jobs health+end-N", "short soups meat", "short kitchen M"],
	},
	{
		east: ["long restaurants", "long buildings M", "long music rock+has-H", "long vehicles unpowered", "long furniture end-D", "long flowers state", "long islands B"],
		west: ["short colors", "short drinks alcohol+B", "short sports ball", "short sauces T", "short uscities P", "short vegetables has-G", "short hairstyles animal"],
	},
	{
		east: ["long rivers", "long trees end-T", "long desserts C", "long toys brand+has-M", "long dances pair", "long jobs health", "long fish P"],
		west: ["short soups", "short kitchen D", "short names plant", "short instruments has-M", "short birds M", "short cities sea+C", "short games solo"],
	},
	{
		east: ["long vegetables", "long countries no-A", "long music old+M", "long hobbies H", "long vehicles M", "long insects bite", "long colors red"],
		west: ["short hairstyles", "short animals M", "short flowers animal", "short shapes has-U", "short tools power", "short restaurants M", "short drinks alcohol+S"],
	},
	{
		east: ["long fish", "long soups T", "long uscities B", "long jobs food", "long body has-P", "long dances latin", "long names girls+J"],
		west: ["short rivers", "short fruits end-E", "short toys outdoor+has-G", "short sauces B", "short birds parrot", "short furniture sit", "short buildings P"],
	},
	{
		east: ["long games", "long kitchen cook", "long drinks A", "long music electronic", "long trees C", "long breads sweet+end-N", "long capitals has-C"],
		west: ["short countries", "short restaurants D", "short clothes end-E", "short hobbies M", "short flowers daisy", "short vehicles animal", "short insects fly+has-G"],
	},
	{
		east: ["long hairstyles", "long sports end-S", "long colors green", "long soups meat+has-F", "long cities B", "long animals sea", "long tools M"],
		west: ["short names", "short birds G", "short furniture sleep", "short islands S", "short desserts pie", "short jobs health+has-Y", "short toys has-X"],
	},
	{
		east: ["long flowers", "long films end-S", "long insects fly+has-K", "long hobbies collect", "long uscities C", "long restaurants R", "long kitchen bake"],
		west: ["short dogs", "short states has-L", "short drinks B", "short games dice", "short sauces C", "short music old+end-L", "short trees britain"],
	},
	{
		east: ["long colors", "long rivers S", "long names boys+J", "long breads roll", "long birds flightless", "long buildings T", "long toys has-J"],
		west: ["short jobs", "short desserts france", "short cities M", "short furniture keep", "short animals bird+end-N", "short body end-N", "short vehicles H"],
	},
	{
		east: ["long hobbies", "long drinks G", "long instruments has-G", "long flowers bulb", "long restaurants W", "long uscities sea+has-P", "long fish shark"],
		west: ["short games", "short islands country", "short soups B", "short music old", "short shapes end-N", "short trees S", "short insects fly+end-Y"],
	},
	{
		east: ["long clothes", "long toys brand+S", "long capitals end-A", "long names W", "long birds color", "long breads flat", "long kitchen B"],
		west: ["short buildings", "short jobs arts+end-T", "short sports snow", "short rivers same", "short sauces G", "short animals H", "short vehicles fly"],
	},
	{
		east: ["long uscities", "long tools has-F", "long hobbies K", "long music rock", "long soups L", "long fish fresh", "long colors food+end-E"],
		west: ["short instruments", "short games word", "short drinks alcohol+C", "short trees B", "short restaurants P", "short insects beetle", "short countries end-S"],
	},
	{
		east: ["long furniture", "long cities sea+S", "long vehicles B", "long desserts M", "long toys brand", "long buildings end-T", "long birds britain"],
		west: ["short shapes", "short animals fly+has-W", "short jobs N", "short sauces dessert", "short islands usa", "short kitchen has-J", "short names C"],
	},
	{
		east: ["long soups", "long drinks alcohol+end-A", "long colors M", "long games solo", "long rivers M", "long insects bee", "long hairstyles end-E"],
		west: ["short fruits", "short uscities S", "short music T", "short breads sweet", "short body has-D", "short fish animal", "short hobbies outdoor+end-S"],
	},
	{
		east: ["long countries", "long clothes has-J", "long jobs health+end-R", "long toys F", "long names J", "long sauces dressing", "long birds webbed"],
		west: ["short vehicles", "short animals S", "short sports end-L", "short desserts choc", "short buildings M", "short cities europe+B", "short kitchen power"],
	},
	{
		east: ["long breads", "long games B", "long capitals no-A", "long drinks W", "long flowers daisy", "long colors gem", "long insects fly+has-G"],
		west: ["short music", "short uscities L", "short tools end-E", "short hobbies outdoor+has-W", "short fruits tree", "short fish word", "short soups M"],
	},
	{
		east: ["long instruments", "long animals W", "long states sea", "long vegetables leafy", "long kitchen has-X", "long toys brand+end-R", "long restaurants B"],
		west: ["short birds", "short body end-R", "short jobs health+has-M", "short buildings B", "short languages script", "short rivers R", "short vehicles two"],
	},
	{
		east: ["long dogs", "long cities europe+has-C", "long games P", "long names boys", "long desserts S", "long cars usa", "long clothes has-U"],
		west: ["short insects", "short music old+B", "short drinks soda", "short sauces S", "short furniture end-R", "short hobbies collect", "short uscities N"],
	},
	{
		east: ["long islands", "long restaurants S", "long vegetables fruit", "long shapes end-E", "long kitchen S", "long animals bird+end-E", "long toys figure"],
		west: ["short tools", "short breads P", "short vehicles unpowered", "short jobs food", "short birds B", "short trees has-G", "short rivers usa+end-E"],
	},
	{
		east: ["long insects", "long uscities double", "long drinks caffeine+C", "long names R", "long games none", "long desserts F", "long cars person"],
		west: ["short capitals", "short music old+C", "short dogs britain", "short furniture no-E", "short clothes feet", "short hobbies A", "short soups C"],
	},
	{
		east: ["long jobs", "long buildings S", "long kitchen store", "long sauces P", "long cities capital+B", "long sports has-U", "long birds prey"],
		west: ["short breads", "short hairstyles end-T", "short animals sea+end-E", "short vehicles water", "short instruments orchestra", "short rivers C", "short toys S"],
	},
	{
		east: ["long trees", "long drinks B", "long insects fly+has-W", "long languages europe", "long countries has-Z", "long restaurants T", "long body pair"],
		west: ["short states", "short hobbies C", "short desserts C", "short fish fresh", "short names girls+A", "short music usa", "short flowers end-S"],
	},
	{
		east: ["long cities", "long clothes under", "long kitchen F", "long colors end-N", "long soups meat+has-G", "long birds parrot", "long jobs V"],
		west: ["short furniture", "short instruments blow", "short uscities B", "short toys brand+end-E", "short sauces H", "short animals double", "short vehicles rails"],
	},
	{
		east: ["long desserts", "long names girls+H", "long drinks H", "long islands has-B", "long games M", "long vegetables cabbage", "long fish flat"],
		west: ["short body", "short capitals dry", "short gods egypt", "short tools end-L", "short hobbies outdoor+S", "short breads B", "short music E"],
	},
	{
		east: ["long fruits", "long shapes has-U", "long vehicles unpowered+end-E", "long birds A", "long hairstyles short", "long cities M", "long buildings house"],
		west: ["short kitchen", "short rivers A", "short flowers state", "short elements nonmetal", "short insects fly+has-P", "short soups end-E", "short jobs R"],
	},
	{
		east: ["long music", "long animals H", "long furniture end-E", "long restaurants H", "long drinks caffeine", "long toys sound", "long countries asia+end-A"],
		west: ["short sauces", "short instruments strings", "short uscities sea+has-M", "short colors food", "short names S", "short hobbies T", "short dogs has-B"],
	},
	{
		east: ["long sports", "long soups B", "long tools measure", "long birds P", "long rivers usa+S", "long clothes end-E", "long fruits tree"],
		west: ["short vegetables", "short insects fly+has-K", "short jobs S", "short cities H", "short kitchen bake", "short breads has-H", "short buildings live"],
	},
	{
		east: ["long drinks", "long animals bird+has-U", "long desserts P", "long capitals europe", "long names B", "long hobbies no-I", "long shapes solid"],
		west: ["short flowers", "short dances latin", "short uscities sea+has-G", "short hairstyles end-E", "short restaurants pizza", "short toys R", "short vehicles F"],
	},
	{
		east: ["long buildings", "long cities europe+S", "long birds T", "long body has-D", "long pasta tube", "long games dice", "long music B"],
		west: ["short films", "short soups meat+has-M", "short rivers T", "short fish end-T", "short cars usa", "short jobs H", "short kitchen eat"],
	},
	{
		east: ["long sauces", "long vehicles S", "long languages script", "long hobbies outdoor+end-S", "long instruments hit", "long uscities M", "long drinks has-J"],
		west: ["short sports", "short shapes curve", "short animals R", "short islands caribbean", "short restaurants W", "short names girls+N", "short trees end-N"],
	},
	{
		east: ["long birds", "long cities L", "long colors has-H", "long music rock+has-U", "long toys M", "long breads fi", "long furniture table"],
		west: ["short fish", "short countries end-N", "short flowers woody", "short jobs W", "short clothes C", "short kitchen store", "short soups meat+has-W"],
	},
	{
		east: ["long vehicles", "long capitals B", "long names bible", "long insects fly+has-D", "long gods greek", "long hobbies has-Q", "long desserts B"],
		west: ["short animals", "short uscities H", "short drinks alcohol+end-R", "short films sequel", "short sports end-S", "short restaurants B", "short body arm"],
	},
	{
		east: ["long tools", "long rivers R", "long instruments blow", "long jobs M", "long sauces asia", "long toys brand+end-E", "long fish end-E"],
		west: ["short cities", "short birds webbed+has-K", "short music M", "short breads no-A", "short clothes B", "short cars person", "short hairstyles up"],
	},
	{
		east: ["long films", "long uscities same", "long soups M", "long colors blue", "long kitchen M", "long animals bird+has-P", "long buildings shop"],
		west: ["short hobbies", "short dances pair", "short names O", "short drinks S", "short desserts cake", "short countries has-Z", "short insects fly+has-C"],
	},
	{
		east: ["long rivers", "long restaurants has-J", "long music old+end-L", "long sports S", "long vehicles P", "long dogs britain", "long elements nonmetal"],
		west: ["short trees", "short jobs I", "short games end-S", "short birds prey+end-L", "short islands med", "short sauces P", "short shapes straight"],
	},
	{
		east: ["long kitchen", "long names boys+R", "long drinks alcohol", "long animals B", "long cities G", "long pasta like", "long body end-R"],
		west: ["short colors", "short toys C", "short vegetables C", "short soups fish", "short furniture has-F", "short uscities sea+has-P", "short insects bee"],
	},
	{
		east: ["long capitals", "long jobs R", "long tools no-E", "long birds britain+end-L", "long breads sweet", "long buildings live", "long vehicles C"],
		west: ["short desserts", "short films pixar", "short fish has-K", "short music F", "short rivers europe+has-I", "short clothes under", "short hobbies L"],
	},
	{
		east: ["long animals", "long trees conifer", "long toys brand+end-N", "long uscities A", "long restaurants M", "long instruments strings", "long names has-X"],
		west: ["short drinks", "short flowers end-A", "short soups meat+has-G", "short cities V", "short kitchen S", "short body head", "short insects fly"],
	},
	{
		east: ["long shapes", "long colors food", "long islands has-J", "long dances C", "long sauces T", "long jobs arts+end-T", "long games board"],
		west: ["short countries", "short music R", "short birds end-D", "short furniture S", "short spices chili", "short hobbies outdoor+F", "short desserts frozen"],
	},
	{
		east: ["long hairstyles", "long clothes legs", "long soups meat+has-M", "long uscities F", "long names has-Q", "long vehicles rails", "long toys P"],
		west: ["short restaurants", "short animals sea", "short drinks alcohol+end-Y", "short languages europe", "short cities N", "short body T", "short buildings end-L"],
	},
	{
		east: ["long vegetables", "long capitals has-L", "long kitchen E", "long hobbies outdoor", "long birds H", "long music usa", "long jobs health+end-N"],
		west: ["short games", "short gods norse", "short breads flat", "short tools S", "short insects fly+has-W", "short rivers S", "short colors end-Y"],
	},
	{
		east: ["long body", "long sports end-L", "long countries C", "long fish animal", "long films late", "long trees S", "long drinks alcohol+has-Y"],
		west: ["short soups", "short animals G", "short cities europe+S", "short clothes head", "short furniture child", "short names G", "short instruments has-D"],
	},
	{
		east: ["long games", "long hairstyles face", "long shapes curve", "long sauces no-A", "long birds britain+end-E", "long uscities G", "long spices S"],
		west: ["short islands", "short desserts end-R", "short hobbies S", "short kitchen cut", "short jobs C", "short colors red", "short music old+end-E"],
	},
	{
		east: ["long restaurants", "long gods A", "long tools cut", "long instruments orchestra", "long toys has-P", "long countries S", "long names boys+O"],
		west: ["short fruits", "short buildings end-N", "short vehicles M", "short dances europe", "short states sea", "short drinks caffeine+has-K", "short furniture C"],
	},
	{
		east: ["long fish", "long clothes S", "long soups meat+has-W", "long body B", "long music old", "long cities has-X", "long sports water"],
		west: ["short jobs", "short birds britain+end-R", "short desserts end-M", "short capitals asia", "short languages S", "short vegetables leafy", "short hobbies F"],
	},
	{
		east: ["long colors", "long rivers europe+has-T", "long breads F", "long drinks soda", "long games C", "long insects word", "long flowers end-E"],
		west: ["short shapes", "short kitchen F", "short animals P", "short trees state", "short films early", "short uscities sea+has-Y", "short names has-Z"],
	},
	{
		east: ["long instruments", "long cities same", "long toys L", "long pasta short", "long body inside", "long birds britain+end-N", "long hairstyles S"],
		west: ["short dogs", "short tools P", "short music old+end-G", "short spices C", "short countries island", "short soups has-K", "short hobbies make"],
	},
	{
		east: ["long clothes", "long kitchen C", "long islands uk", "long gods roman", "long jobs S", "long names boys+B", "long sports has-Y"],
		west: ["short rivers", "short buildings end-T", "short shapes solid", "short restaurants H", "short dances B", "short drinks alcohol+has-K", "short vegetables fruit"],
	},
	{
		east: ["long breads", "long trees britain", "long cities sea+C", "long insects no-E", "long furniture sit", "long music T", "long vehicles F"],
		west: ["short uscities", "short hairstyles B", "short toys end-G", "short animals fly+has-D", "short instruments hit", "short desserts F", "short body leg"],
	},
	{
		east: ["long names", "long drinks caffeine+end-E", "long sauces spicy", "long fish S", "long countries asia", "long flowers has-W", "long colors B"],
		west: ["short clothes", "short capitals B", "short jobs no-E", "short hobbies G", "short pasta tube", "short birds britain+end-K", "short tools hit"],
	},
	{
		east: ["long toys", "long shapes straight", "long kitchen W", "long films sequel", "long uscities P", "long animals fly+has-K", "long restaurants end-N"],
		west: ["short breads", "short rivers usa+has-H", "short buildings has-W", "short insects moth", "short music G", "short sports B", "short gods goddess"],
	},
	{
		east: ["long states", "long games word", "long trees P", "long names girls+E", "long drinks end-Y", "long soups asia", "long dances M"],
		west: ["short hairstyles", "short birds webbed+has-P", "short hobbies same", "short spices mint", "short colors M", "short cities G", "short desserts cookie"],
	},
	{
		east: ["long uscities", "long toys has-X", "long animals sea+end-E", "long furniture child", "long clothes C", "long restaurants D", "long body head"],
		west: ["short vehicles", "short flowers S", "short sauces dressing", "short islands end-I", "short music usa+end-K", "short jobs build", "short tools M"],
	},
	{
		east: ["long trees", "long desserts cake", "long names has-J", "long fish B", "long kitchen G", "long cities europe+B", "long sports ball"],
		west: ["short instruments", "short drinks L", "short countries S", "short breads end-T", "short games cards", "short buildings shop", "short birds britain+end-E"],
	},
	{
		east: ["long furniture", "long films pixar", "long languages S", "long jobs has-B", "long rivers usa+has-G", "long insects beetle", "long toys R"],
		west: ["short body", "short uscities C", "short clothes legs", "short soups veg", "short animals bird+has-U", "short music double", "short hobbies D"],
	},
	{
		east: ["long cities", "long tools C", "long restaurants has-Z", "long gods H", "long hairstyles braid", "long names boys+W", "long sports summer"],
		west: ["short buildings", "short capitals americas", "short colors end-N", "short sauces asia", "short drinks alcohol+end-E", "short spices S", "short vehicles P"],
	},
	{
		east: ["long countries", "long flowers L", "long instruments end-E", "long hobbies R", "long kitchen cut", "long desserts choc", "long animals fly+has-F"],
		west: ["short music", "short jobs arts", "short soups has-Q", "short toys F", "short uscities sea+has-U", "short fish C", "short trees crop"],
	},
	{
		east: ["long fruits", "long insects fly", "long clothes sleeves", "long dances H", "long breads S", "long rivers has-S", "long names boys+D"],
		west: ["short furniture", "short buildings C", "short cities double", "short birds britain+end-L", "short pasta short", "short body pair", "short drinks C"],
	},
	{
		east: ["long jobs", "long vehicles two", "long islands caribbean", "long toys brand+end-L", "long kitchen P", "long music same", "long flowers P"],
		west: ["short sauces", "short animals fly+has-P", "short films late", "short tools cut", "short trees end-M", "short countries C", "short sports S"],
	},
	{
		east: ["long dogs", "long soups meat", "long hobbies P", "long names girls+K", "long spices C", "long uscities end-S", "long hairstyles up"],
		west: ["short vegetables", "short drinks M", "short rivers M", "short body inside", "short restaurants chicken", "short colors has-D", "short birds britain+end-T"],
	},
	{
		east: ["long buildings", "long furniture S", "long fish has-B", "long gods egypt", "long trees state", "long cities asia+has-T", "long desserts T"],
		west: ["short capitals", "short dances ballroom", "short vehicles T", "short games S", "short sauces tomato", "short clothes end-S", "short animals fly+has-Y"],
	},
	{
		east: ["long insects", "long toys outdoor", "long music S", "long rivers usa+end-E", "long breads end-N", "long drinks S", "long tools garden"],
		west: ["short names", "short uscities california", "short kitchen has-Z", "short flowers B", "short birds webbed+end-N", "short jobs law", "short restaurants T"],
	},
	{
		east: ["long desserts", "long films early", "long hobbies L", "long animals bird+has-C", "long dances europe", "long islands C", "long shapes has-M"],
		west: ["short fish", "short buildings house", "short colors gem", "short trees end-R", "short cities asia+has-G", "short hairstyles F", "short soups T"],
	},
	{
		east: ["long drinks", "long countries americas", "long instruments has-P", "long flowers animal", "long names girls+B", "long sports B", "long clothes B"],
		west: ["short insects", "short capitals europe", "short jobs G", "short kitchen end-T", "short body S", "short toys brand+has-P", "short spices seed"],
	},
	{
		east: ["long music", "long hobbies has-X", "long breads C", "long gods goddess", "long vehicles animal", "long birds G", "long rivers usa+has-M"],
		west: ["short films", "short restaurants C", "short trees conifer", "short games board", "short uscities end-A", "short animals fly+has-H", "short hairstyles S"],
	},
	{
		east: ["long flowers", "long tools S", "long jobs build", "long cities has-J", "long sauces dairy", "long drinks R", "long names boys+H"],
		west: ["short colors", "short soups L", "short kitchen K", "short islands uk", "short toys brand+has-H", "short fish end-E", "short dances usa"],
	},
	{
		east: ["long hobbies", "long buildings P", "long desserts cookie", "long rivers usa+has-H", "long body arm", "long insects B", "long furniture end-K"],
		west: ["short states", "short games M", "short music has-Z", "short gods A", "short breads seeds", "short animals fly+has-F", "short hairstyles face"],
	},
	{
		east: ["long sauces", "long names girls+A", "long vehicles fly", "long tools power", "long jobs same", "long dances B", "long cities P"],
		west: ["short toys", "short colors green", "short clothes sleeves", "short soups S", "short birds C", "short uscities sea+has-B", "short drinks has-Z"],
	},
	{
		east: ["long kitchen", "long music old+end-C", "long games cards", "long islands M", "long animals double", "long buildings C", "long spices chili"],
		west: ["short flowers", "short rivers europe+has-T", "short hairstyles short", "short gods greek", "short insects C", "short restaurants R", "short hobbies end-N"],
	},
	{
		east: ["long soups", "long sports end-N", "long cities europe+end-E", "long jobs O", "long names plant", "long vehicles R", "long clothes head"],
		west: ["short trees", "short tools measure", "short drinks caffeine+end-E", "short pasta like", "short toys has-Z", "short fish G", "short uscities M"],
	},
	{
		east: ["long rivers", "long desserts pie", "long gods S", "long birds britain+end-T", "long hobbies same", "long body bone", "long furniture C"],
		west: ["short kitchen", "short music B", "short countries dry", "short flowers bulb", "short colors end-D", "short sauces M", "short animals fly+has-G"],
	},
	{
		east: ["long sports", "long drinks has-Q", "long hairstyles animal", "long names H", "long tools P", "long breads place", "long uscities sea+has-G"],
		west: ["short games", "short insects bite", "short islands B", "short jobs health", "short buildings end-Y", "short soups meat+C", "short dances S"],
	},
	{
		east: ["long shapes", "long spices leaf", "long kitchen T", "long birds britain+B", "long clothes feet", "long desserts no-E", "long cities H"],
		west: ["short restaurants", "short colors B", "short gods roman", "short music usa+end-P", "short rivers border", "short toys end-E", "short fish S"],
	},
	{
		east: ["long islands", "long hobbies stage", "long vegetables has-G", "long furniture keep", "long names boys+end-L", "long jobs N", "long animals T"],
		west: ["short tools", "short uscities florida", "short dogs end-E", "short drinks alcohol+end-A", "short sauces spicy", "short dances C", "short vehicles C"],
	},
	{
		east: ["long capitals", "long toys build", "long kitchen D", "long desserts cake+has-D", "long fish C", "long trees crop", "long music has-J"],
		west: ["short birds", "short colors blue", "short games P", "short buildings T", "short breads end-L", "short cities europe+end-A", "short hairstyles braid"],
	},
	{
		east: ["long vehicles", "long restaurants us", "long flowers woody", "long insects S", "long sports has-J", "long body S", "long rivers europe+T"],
		west: ["short islands", "short jobs animals", "short names boys+end-M", "short animals A", "short gods H", "short soups noodle", "short shapes no-E"],
	},
	{
		east: ["long fish", "long sauces C", "long spices mix", "long uscities sea+end-H", "long hobbies has-J", "long music F", "long furniture sleep"],
		west: ["short cities", "short drinks P", "short toys brand+has-B", "short trees P", "short breads fi", "short films end-S", "short tools garden"],
	},
	{
		east: ["long games", "long flowers S", "long birds M", "long dances ballroom", "long desserts france", "long islands no-A", "long names boys+end-Y"],
		west: ["short dogs", "short kitchen W", "short rivers asiafrica+has-L", "short sports summer", "short vehicles end-N", "short clothes S", "short restaurants coffee"],
	},
	{
		east: ["long films", "long breads no-A", "long jobs arts", "long countries africa", "long animals R", "long drinks alcohol+end-N", "long hairstyles B"],
		west: ["short soups", "short colors S", "short instruments has-G", "short furniture table", "short toys brand+B", "short insects word", "short body B"],
	},
	{
		east: ["long tools", "long cities europe+C", "long music C", "long fish word", "long sauces H", "long spices mint", "long games has-Y"],
		west: ["short rivers", "short kitchen C", "short restaurants burger", "short names W", "short hobbies outdoor+has-K", "short buildings end-R", "short birds color"],
	},
	{
		east: ["long instruments", "long vehicles T", "long drinks alcohol+S", "long desserts frozen", "long flowers M", "long uscities end-A", "long jobs law"],
		west: ["short fruits", "short furniture sit", "short colors no-E", "short dances M", "short islands C", "short toys brand+S", "short soups bean"],
	},
	{
		east: ["long clothes", "long music old+B", "long capitals americas", "long restaurants pizza", "long trees has-D", "long animals G", "long names E"],
		west: ["short hobbies", "short buildings end-P", "short hairstyles animal", "short cities sea+S", "short breads C", "short fish B", "short kitchen cook"],
	},
	{
		east: ["long colors", "long countries island", "long birds B", "long toys C", "long drinks alcohol+has-F", "long soups has-Q", "long body leg"],
		west: ["short sports", "short desserts no-E", "short vehicles S", "short spices leaf", "short insects B", "short uscities california+has-B", "short tools power"],
	},
	{
		east: ["long vegetables", "long games S", "long kitchen power", "long jobs health", "long islands double", "long animals fly+has-G", "long sauces B"],
		west: ["short shapes", "short restaurants S", "short flowers animal", "short music usa+end-L", "short rivers B", "short furniture keep", "short hobbies has-Z"],
	},
	{
		east: ["long birds", "long vehicles water", "long breads P", "long cities no-A", "long toys B", "long dances usa", "long names girls+P"],
		west: ["short uscities", "short desserts P", "short trees britain", "short sports water", "short buildings H", "short insects end-Y", "short drinks caffeine+has-U"],
	},
	{
		east: ["long restaurants", "long jobs W", "long flowers C", "long hobbies water", "long capitals dry", "long animals sea+S", "long colors end-D"],
		west: ["short body", "short islands has-J", "short fish P", "short sauces dairy", "short games none", "short clothes T", "short music old+S"],
	},
	{
		east: ["long names", "long kitchen same", "long birds webbed+end-N", "long soups noodle", "long cities A", "long hairstyles F", "long vehicles unpowered"],
		west: ["short desserts", "short insects beetle", "short drinks J", "short rivers D", "short toys brand+has-F", "short furniture has-G", "short spices mix"],
	},
	{
		east: ["long body", "long animals fly", "long tools has-B", "long jobs arts+C", "long countries dry", "long trees M", "long restaurants C"],
		west: ["short buildings", "short hobbies K", "short fish end-H", "short breads place", "short flowers daisy", "short islands M", "short music rock+has-H"],
	},
	{
		east: ["long states", "long fruits end-E", "long colors S", "long dances pair", "long drinks milk", "long toys wheels+has-D", "long sauces M"],
		west: ["short instruments", "short kitchen E", "short soups has-F", "short names bible", "short sports ball", "short vehicles unpowered+end-E", "short uscities A"],
	},
	{
		east: ["long breads", "long music rock+end-L", "long jobs has-J", "long flowers state", "long birds R", "long games solo", "long rivers T"],
		west: ["short clothes", "short buildings S", "short furniture sleep", "short desserts pie", "short hobbies outdoor+has-Y", "short capitals no-A", "short insects S"],
	},
	{
		east: ["long animals", "long colors red", "long restaurants chicken", "long names boys+E", "long cities K", "long drinks C", "long tools has-M"],
		west: ["short vehicles", "short trees C", "short body double", "short sauces dessert", "short fish M", "short islands country", "short toys brand+end-R"],
	},
	{
		east: ["long insects", "long dances S", "long hairstyles end-T", "long vegetables leafy", "long soups bean", "long hobbies T", "long rivers europe+end-E"],
		west: ["short jobs", "short sports snow", "short birds britain+G", "short uscities same", "short music S", "short languages script", "short desserts G"],
	},
	{
		east: ["long cities", "long names C", "long dogs end-R", "long breads seeds", "long cars usa", "long kitchen K", "long toys brand+has-P"],
		west: ["short fish", "short games B", "short islands usa", "short drinks alcohol+has-J", "short instruments has-B", "short colors C", "short restaurants mexican"],
	},
	{
		east: ["long buildings", "long countries europe", "long birds britain+end-K", "long dances latin", "long soups C", "long flowers B", "long vehicles double"],
		west: ["short animals", "short hobbies thread", "short music electronic", "short jobs health+P", "short sauces T", "short uscities F", "short trees has-F"],
	},
	{
		east: ["long fruits", "long colors food+end-N", "long islands S", "long drinks M", "long tools has-K", "long restaurants coffee", "long insects moth"],
		west: ["short hairstyles", "short dogs britain", "short furniture end-K", "short rivers europe+end-R", "short desserts S", "short toys L", "short clothes feet"],
	},
	{
		east: ["long jobs", "long cities asia+has-Y", "long vegetables fruit", "long kitchen eat", "long fish G", "long breads B", "long names same"],
		west: ["short countries", "short sauces B", "short vehicles animal", "short animals bird", "short buildings P", "short music old+end-C", "short games has-K"],
	},
	{
		east: ["long dogs", "long body has-K", "long languages europe", "long states sea", "long hobbies F", "long soups P", "long drinks alcohol+B"],
		west: ["short furniture", "short toys brand+has-Y", "short flowers C", "short capitals end-A", "short restaurants us", "short instruments orchestra", "short birds A"],
	},
	{
		east: ["long music", "long jobs E", "long insects bite", "long tools M", "long names girls+F", "long cars person", "long cities has-Z"],
		west: ["short colors", "short games dice", "short uscities P", "short fruits tree", "short animals fly+end-E", "short shapes end-E", "short sauces C"],
	},
	{
		east: ["long desserts", "long islands B", "long fish fresh+end-H", "long drinks hot", "long buildings B", "long hobbies has-Z", "long clothes under"],
		west: ["short breads", "short trees M", "short kitchen B", "short vehicles fly", "short toys end-T", "short gods egypt", "short rivers usa+S"],
	},
	{
		east: ["long furniture", "long names boys+N", "long birds C", "long sauces G", "long uscities florida", "long body pair", "long music has-Z"],
		west: ["short vegetables", "short soups B", "short colors food+end-E", "short animals L", "short cities end-N", "short instruments blow", "short elements nonmetal"],
	},
	{
		east: ["long hairstyles", "long buildings house", "long jobs F", "long flowers end-R", "long restaurants P", "long capitals asia", "long drinks alcohol+end-Y"],
		west: ["short films", "short vehicles B", "short fish flat", "short trees S", "short kitchen power", "short islands no-A", "short hobbies outdoor+R"],
	},
	{
		east: ["long uscities", "long tools hit", "long desserts C", "long music old+C", "long body double", "long games none", "long insects C"],
		west: ["short sauces", "short rivers usa+has-G", "short colors food", "short furniture end-D", "short toys B", "short names N", "short birds britain"],
	},
	{
		east: ["long sports", "long drinks alcohol+end-R", "long dogs has-B", "long shapes solid", "long cities D", "long soups S", "long hairstyles short"],
		west: ["short kitchen", "short countries no-A", "short hobbies outdoor+B", "short vehicles two", "short animals B", "short breads F", "short jobs food"],
	},
	{
		east: ["long toys", "long tools measure", "long fish M", "long flowers bulb", "long restaurants R", "long states has-L", "long names boys+T"],
		west: ["short insects", "short islands double", "short dances latin", "short games C", "short buildings live", "short desserts cake+has-D", "short trees B"],
	},
	{
		east: ["long shapes", "long languages script", "long furniture no-E", "long colors green", "long birds britain+G", "long rivers A", "long soups T"],
		west: ["short drinks", "short music latin", "short jobs same", "short cars usa", "short uscities S", "short animals fly+end-N", "short kitchen P"],
	},
	{
		east: ["long sauces", "long capitals europe", "long vegetables cabbage", "long buildings M", "long names has-Z", "long hobbies outdoor+has-W", "long fish P"],
		west: ["short flowers", "short islands S", "short vehicles unpowered", "short instruments strings", "short breads S", "short toys same", "short insects fly+end-E"],
	},
	{
		east: ["long countries", "long restaurants W", "long trees C", "long clothes has-G", "long gods greek", "long music britain", "long birds britain+end-R"],
		west: ["short games", "short desserts M", "short colors food+end-N", "short films sequel", "short rivers R", "short animals insect", "short drinks double"],
	},
	{
		east: ["long fish", "long cities S", "long hobbies outdoor+S", "long buildings T", "long jobs animals", "long pasta tube", "long kitchen has-Z"],
		west: ["short capitals", "short sauces S", "short names boys+end-E", "short toys T", "short hairstyles up", "short vehicles double", "short body arm"],
	},
	{
		east: ["long trees", "long soups L", "long uscities sea+has-U", "long instruments hit", "long furniture has-P", "long drinks P", "long insects bee"],
		west: ["short birds", "short music old+M", "short rivers double", "short shapes curve", "short breads P", "short flowers P", "short cars person"],
	},
	{
		east: ["long hobbies", "long fruits tree", "long animals C", "long cities sea+M", "long desserts S", "long elements nonmetal", "long names end-O"],
		west: ["short toys", "short fish fresh+end-H", "short islands caribbean", "short tools has-B", "short restaurants M", "short dances pair", "short jobs D"],
	},
	{
		east: ["long films", "long drinks alcohol+C", "long kitchen has-J", "long games B", "long dogs britain", "long colors gem", "long buildings S"],
		west: ["short music", "short vehicles H", "short shapes straight", "short soups M", "short rivers end-R", "short birds britain+end-N", "short flowers state"],
	},
	{
		east: ["long capitals", "long jobs health+has-M", "long furniture table", "long insects M", "long sauces P", "long instruments blow", "long body end-N"],
		west: ["short trees", "short toys M", "short names E", "short clothes has-J", "short countries africa", "short animals bird+has-B", "short breads roll"],
	},
	{
		east: ["long kitchen", "long uscities L", "long desserts F", "long hobbies outdoor+F", "long fish shark", "long flowers daisy", "long hairstyles end-S"],
		west: ["short islands", "short vehicles water", "short birds W", "short restaurants has-J", "short drinks alcohol+has-P", "short buildings B", "short music rock"],
	},
	{
		east: ["long soups", "long names boys+end-M", "long colors C", "long trees end-N", "long games dice", "long jobs food", "long rivers C"],
		west: ["short states", "short vegetables has-K", "short animals W", "short films pixar", "short toys W", "short breads sweet+end-N", "short clothes under"],
	},
	{
		east: ["long flowers", "long buildings shop", "long pasta like", "long hobbies B", "long cities V", "long tools has-W", "long insects fly+has-P"],
		west: ["short restaurants", "short birds britain+B", "short spices chili", "short music same", "short capitals dry", "short kitchen G", "short drinks G"],
	},
	{
		east: ["long islands", "long vehicles M", "long sauces end-Y", "long instruments strings", "long jobs arts+S", "long trees conifer", "long toys S"],
		west: ["short names", "short sports has-H", "short rivers A", "short body head", "short gods norse", "short breads B", "short animals bird+has-W"],
	},
	{
		east: ["long clothes", "long buildings live", "long birds S", "long hairstyles end-D", "long hobbies C", "long drinks alcohol+M", "long soups veg"],
		west: ["short dogs", "short languages europe", "short music rock+has-U", "short uscities N", "short games solo", "short kitchen has-X", "short desserts B"],
	},
	{
		east: ["long rivers", "long restaurants B", "long fish fresh", "long vehicles B", "long furniture end-T", "long films late", "long toys brand+has-H"],
		west: ["short body", "short cities no-A", "short flowers woody", "short colors red", "short animals T", "short names girls+I", "short jobs A"],
	},
	{
		east: ["long drinks", "long countries end-S", "long shapes curve", "long soups meat+C", "long music latin", "long birds A", "long games P"],
		west: ["short fruits", "short tools has-F", "short dances europe", "short insects fly+has-D", "short hobbies H", "short states sea", "short sauces G"],
	},
	{
		east: ["long instruments", "long colors M", "long names boys+end-S", "long breads flat", "long toys T", "long rivers same", "long kitchen cook"],
		west: ["short cities", "short clothes head", "short restaurants has-Z", "short buildings M", "short animals sea+S", "short jobs E", "short vegetables leafy"],
	},
	{
		east: ["long body", "long vehicles rails", "long hairstyles face", "long insects fly+end-H", "long uscities S", "long hobbies has-V", "long desserts M"],
		west: ["short tools", "short flowers end-R", "short soups C", "short drinks alcohol+has-F", "short music H", "short capitals asia", "short films early"],
	},
	{
		east: ["long games", "long jobs health+P", "long birds flightless", "long restaurants S", "long islands end-S", "long kitchen B", "long names top"],
		west: ["short rivers", "short clothes C", "short sauces H", "short furniture has-U", "short toys wheels", "short animals bird+has-G", "short trees state"],
	},
	{
		east: ["long vehicles", "long gods roman", "long fish flat", "long music old+end-G", "long soups B", "long countries end-N", "long hobbies D"],
		west: ["short shapes", "short sports has-U", "short uscities L", "short drinks alcohol+end-N", "short insects bee", "short desserts C", "short vegetables fruit"],
	},
	{
		east: ["long restaurants", "long colors blue", "long cities N", "long flowers end-Y", "long names M", "long instruments orchestra", "long birds britain+S"],
		west: ["short clothes", "short buildings has-Y", "short breads sweet", "short body leg", "short animals C", "short toys brand+has-G", "short rivers C"],
	},
	{
		east: ["long vegetables", "long jobs L", "long hobbies outdoor+B", "long pasta short", "long drinks J", "long music double", "long tools cut"],
		west: ["short desserts", "short vehicles F", "short shapes solid", "short uscities sea+end-H", "short games word", "short kitchen T", "short insects no-E"],
	},
	{
		east: ["long buildings", "long colors no-E", "long capitals B", "long furniture sit", "long sauces S", "long birds prey+end-L", "long trees britain"],
		west: ["short instruments", "short toys P", "short gods goddess", "short names has-J", "short restaurants pizza", "short animals M", "short rivers europe+has-M"],
	},
	{
		east: ["long tools", "long drinks double", "long vehicles H", "long cities R", "long shapes straight", "long films sequel", "long hobbies outdoor+R"],
		west: ["short uscities", "short jobs arts+S", "short insects fly", "short soups end-W", "short music britain", "short vegetables C", "short clothes B"],
	},
	{
		east: ["long states", "long desserts P", "long buildings end-L", "long sports S", "long birds webbed+has-K", "long colors food", "long body inside"],
		west: ["short fish", "short spices mint", "short restaurants D", "short kitchen M", "short countries europe", "short names double", "short toys brand+end-L"],
	},
	{
		east: ["long fruits", "long games M", "long animals fly+has-Y", "long furniture child", "long dances C", "long breads roll", "long rivers double"],
		west: ["short hobbies", "short drinks alcohol+has-G", "short instruments hit", "short islands med", "short sauces P", "short jobs P", "short tools no-E"],
	},
	{
		east: ["long colors", "long toys brand+has-F", "long music M", "long birds W", "long capitals end-N", "long soups fish", "long films pixar"],
		west: ["short sports", "short cities S", "short insects fly+has-G", "short kitchen bake", "short clothes legs", "short names has-X", "short restaurants P"],
	},
	{
		east: ["long desserts", "long uscities team", "long hobbies outdoor+has-K", "long animals F", "long vehicles S", "long hairstyles braid", "long shapes no-E"],
		west: ["short buildings", "short drinks has-J", "short fish shark", "short body T", "short rivers europe+end-E", "short pasta tube", "short tools S"],
	},
	{
		east: ["long breads", "long music old+end-A", "long countries no-A", "long games board", "long names O", "long birds color", "long trees S"],
		west: ["short films", "short jobs has-J", "short toys S", "short insects moth", "short sauces dressing", "short cities capital+B", "short furniture S"],
	},
	{
		east: ["long hairstyles", "long drinks mixed", "long islands has-Y", "long soups meat+has-F", "long kitchen S", "long clothes sleeves", "long spices S"],
		west: ["short vehicles", "short animals H", "short tools hit", "short rivers usa+has-K", "short restaurants W", "short buildings shop", "short hobbies no-I"],
	},
	{
		east: ["long music", "long names K", "long colors end-Y", "long fish animal", "long breads fi", "long cities europe+end-S", "long gods A"],
		west: ["short jobs", "short flowers has-V", "short films late", "short toys R", "short birds britain+S", "short uscities B", "short body pair"],
	},
	{
		east: ["long furniture", "long countries C", "long insects fly+has-C", "long games word", "long hairstyles up", "long clothes has-J", "long soups M"],
		west: ["short animals", "short drinks caffeine", "short kitchen D", "short hobbies outdoor+end-S", "short trees crop", "short languages S", "short rivers same"],
	},
	{
		east: ["long dogs", "long instruments has-G", "long islands usa", "long desserts B", "long vehicles two", "long toys wheels+has-B", "long names P"],
		west: ["short sauces", "short tools cut", "short birds flightless", "short uscities H", "short fruits end-E", "short jobs health+has-Y", "short music C"],
	},
	{
		east: ["long cities", "long sports has-H", "long kitchen F", "long gods egypt", "long restaurants mexican", "long hairstyles S", "long insects fly+has-K"],
		west: ["short colors", "short rivers usa+end-R", "short soups no-O", "short animals S", "short drinks hot", "short games cards", "short spices C"],
	},
	{
		east: ["long names", "long birds P", "long jobs has-X", "long breads sweet", "long dances europe", "long body B", "long toys brand+B"],
		west: ["short capitals", "short furniture C", "short buildings house", "short pasta short", "short shapes end-N", "short hobbies W", "short music old+B"],
	},
	{
		east: ["long sports", "long clothes S", "long flowers animal", "long sauces dessert", "long countries S", "long fish has-Y", "long drinks caffeine+has-S"],
		west: ["short kitchen", "short uscities double", "short animals bird+has-P", "short vehicles M", "short spices seed", "short desserts F", "short colors gem"],
	},
	{
		east: ["long jobs", "long music old+M", "long toys same", "long films early", "long soups asia", "long names L", "long rivers B"],
		west: ["short hairstyles", "short cities has-J", "short insects fly+end-Y", "short tools P", "short restaurants B", "short hobbies stage", "short trees conifer"],
	},
	{
		east: ["long birds", "long breads F", "long uscities N", "long fruits has-G", "long kitchen bake", "long sports water", "long colors food+end-E"],
		west: ["short games", "short desserts france", "short drinks alcohol+M", "short body end-N", "short dances B", "short furniture child", "short capitals B"],
	},
	{
		east: ["long animals", "long restaurants burger", "long hobbies S", "long islands has-C", "long trees P", "long jobs build", "long names girls+M"],
		west: ["short countries", "short music old+C", "short sauces asia", "short vehicles rails", "short flowers end-Y", "short hairstyles B", "short toys C"],
	},
	{
		east: ["long uscities", "long clothes legs", "long breads sweet+end-N", "long colors B", "long games has-M", "long fish S", "long gods goddess"],
		west: ["short soups", "short drinks mixed+has-P", "short birds H", "short tools M", "short body inside", "short dances ballroom", "short rivers end-S"],
	},
	{
		east: ["long insects", "long kitchen end-S", "long toys brand+S", "long desserts cake", "long cities C", "long spices chili", "long names F"],
		west: ["short trees", "short restaurants chicken", "short jobs B", "short capitals americas", "short animals bird+has-H", "short shapes has-M", "short sports B"],
	},
	{
		east: ["long hobbies", "long languages S", "long countries has-Z", "long sauces tomato", "long music H", "long body head", "long drinks caffeine+C"],
		west: ["short breads", "short instruments end-E", "short flowers S", "short hairstyles face", "short birds S", "short tools measure", "short rivers britain+end-E"],
	},
	{
		east: ["long films", "long soups meat", "long dances M", "long islands med", "long names boys+F", "long vehicles P", "long buildings has-Y"],
		west: ["short insects", "short games board", "short kitchen same", "short colors M", "short jobs arts+C", "short uscities C", "short pasta like"],
	},
	{
		east: ["long countries", "long flowers L", "long drinks mixed+has-H", "long sports end-S", "long hairstyles animal", "long clothes C", "long animals horns"],
		west: ["short vegetables", "short gods greek", "short hobbies outdoor+S", "short cities has-X", "short music old", "short restaurants H", "short birds T"],
	},
	{
		east: ["long soups", "long colors end-N", "long toys wheels", "long rivers D", "long names boys+M", "long spices leaf", "long fish B"],
		west: ["short islands", "short buildings C", "short dances usa", "short kitchen has-J", "short jobs O", "short insects fly+has-P", "short desserts choc"],
	},
	{
		east: ["long trees", "long vehicles C", "long birds webbed+has-P", "long furniture end-R", "long games cards", "long sauces T", "long uscities sea"],
		west: ["short drinks", "short clothes sleeves", "short cities sea+M", "short flowers has-F", "short animals R", "short breads flat", "short sports S"],
	},
	{
		east: ["long instruments", "long body arm", "long hobbies G", "long soups has-Y", "long rivers S", "long names girls+R", "long tools garden"],
		west: ["short states", "short kitchen end-N", "short hairstyles short", "short toys brand+end-N", "short jobs arts", "short fish C", "short music P"],
	},
	{
		east: ["long clothes", "long birds britain", "long gods H", "long vehicles animal", "long restaurants T", "long countries asia+end-A", "long shapes end-E"],
		west: ["short furniture", "short drinks H", "short flowers bulb", "short desserts no-A", "short colors green", "short animals G", "short cities sea+C"],
	},
	{
		east: ["long fish", "long games has-F", "long dances H", "long breads place", "long trees state", "long uscities B", "long names girls+G"],
		west: ["short body", "short dogs end-R", "short toys F", "short jobs health+end-R", "short sauces spicy", "short capitals europe", "short spices S"],
	},
	{
		east: ["long kitchen", "long hobbies A", "long drinks caffeine", "long islands C", "long vehicles fly", "long films end-S", "long insects fly+has-G"],
		west: ["short rivers", "short colors blue", "short birds webbed+has-K", "short hairstyles F", "short music has-J", "short sports summer", "short soups T"],
	},
	{
		east: ["long shapes", "long uscities capital", "long desserts T", "long tools C", "long trees crop", "long buildings end-Y", "long animals bird+end-N"],
		west: ["short toys", "short restaurants coffee", "short jobs health+has-M", "short gods roman", "short countries S", "short names H", "short fruits has-G"],
	},
	{
		east: ["long flowers", "long clothes B", "long cities sea+S", "long body bone", "long furniture keep", "long breads S", "long music end-K"],
		west: ["short birds", "short hairstyles braid", "short games S", "short drinks alcohol+end-R", "short kitchen eat", "short rivers T", "short sauces no-A"],
	},
	{
		east: ["long toys", "long buildings end-R", "long names boys+C", "long spices C", "long insects word", "long desserts cookie", "long uscities C"],
		west: ["short shapes", "short jobs build", "short hobbies outdoor+has-W", "short restaurants C", "short countries americas", "short animals double", "short vehicles P"],
	},
	{
		east: ["long rivers", "long sports B", "long dances ballroom", "long birds no-E", "long drinks alcohol+has-J", "long breads C", "long furniture sleep"],
		west: ["short dogs", "short cities sea+end-O", "short kitchen S", "short hairstyles animal", "short films end-E", "short music T", "short soups asia"],
	},
	{
		east: ["long games", "long vehicles F", "long body leg", "long animals bird+end-E", "long tools power", "long capitals no-A", "long buildings P"],
		west: ["short flowers", "short toys brand+end-E", "short islands end-N", "short jobs L", "short gods A", "short names top", "short fish animal"],
	},
	{
		east: ["long fruits", "long uscities M", "long clothes head", "long sports ball", "long sauces no-E", "long music E", "long insects fly+has-W"],
		west: ["short instruments", "short drinks mixed", "short birds prey+end-L", "short spices leaf", "short restaurants R", "short countries C", "short colors has-M"],
	},
	{
		east: ["long buildings", "long names N", "long cities B", "long fish word", "long dances usa", "long trees has-K", "long hobbies outdoor+has-Y"],
		west: ["short desserts", "short flowers end-E", "short jobs law", "short furniture table", "short rivers S", "short animals fly+has-U", "short hairstyles S"],
	},
	{
		east: ["long vegetables", "long capitals americas", "long toys brand+end-R", "long vehicles R", "long restaurants us", "long body has-Y", "long tools S"],
		west: ["short music", "short islands uk", "short insects fly+has-K", "short drinks milk", "short soups L", "short kitchen F", "short games end-E"],
	},
	{
		east: ["long colors", "long dances B", "long uscities has-U", "long clothes feet", "long names girls+I", "long animals M", "long sauces dressing"],
		west: ["short fish", "short furniture no-E", "short spices mix", "short cities R", "short breads seeds", "short jobs F", "short hobbies outdoor+F"],
	},
	{
		east: ["long capitals", "long drinks has-J", "long gods S", "long vehicles water", "long desserts choc", "long toys brand+end-N", "long birds T"],
		west: ["short restaurants", "short body S", "short music old+end-L", "short sports end-N", "short countries asia", "short insects C", "short flowers animal"],
	},
	{
		east: ["long sauces", "long names girls+S", "long rivers M", "long jobs arts", "long kitchen M", "long spices mint", "long buildings end-P"],
		west: ["short clothes", "short animals bird+end-N", "short trees britain", "short shapes has-U", "short islands B", "short furniture sit", "short hobbies P"],
	},
	{
		east: ["long vehicles", "long cities sea+has-H", "long insects beetle", "long games solo", "long music R", "long tools P", "long soups end-R"],
		west: ["short uscities", "short drinks has-Q", "short breads fi", "short toys brand+has-K", "short flowers daisy", "short colors B", "short fish G"],
	},
	{
		east: ["long furniture", "long dances pair", "long birds H", "long names end-L", "long restaurants pizza", "long hobbies M", "long rivers usa+S"],
		west: ["short fruits", "short buildings T", "short desserts cake", "short states has-L", "short jobs V", "short sports water", "short animals sea+end-E"],
	},
	{
		east: ["long dogs", "long hairstyles end-E", "long cities M", "long kitchen store", "long toys W", "long vegetables leafy", "long music usa+end-P"],
		west: ["short vehicles", "short languages script", "short soups S", "short islands country", "short body has-H", "short drinks alcohol+end-Y", "short games M"],
	},
	{
		east: ["long tools", "long names boys+S", "long sauces C", "long countries americas", "long cars usa", "long animals P", "long jobs has-Z"],
		west: ["short films", "short breads end-N", "short birds britain+C", "short hobbies outdoor", "short clothes S", "short uscities team", "short gods H"],
	},
	{
		east: ["long islands", "long flowers P", "long fish C", "long toys brand+has-B", "long drinks alcohol", "long dances latin", "long desserts no-A"],
		west: ["short colors", "short rivers usa+end-E", "short trees P", "short restaurants T", "short sports end-L", "short insects bite", "short kitchen cut"],
	},
	{
		east: ["long music", "long cities L", "long buildings C", "long names president", "long vehicles unpowered", "long soups meat+has-G", "long hobbies has-Q"],
		west: ["short tools", "short jobs health", "short games P", "short body B", "short birds end-W", "short uscities sea+has-M", "short breads place"],
	},
	{
		east: ["long states", "long hairstyles has-F", "long furniture S", "long sauces asia", "long animals bird+has-S", "long colors red", "long flowers S"],
		west: ["short sports", "short fish S", "short countries island", "short kitchen cook", "short dances S", "short desserts end-N", "short drinks caffeine+C"],
	},
	{
		east: ["long names", "long vegetables fruit", "long languages europe", "long cities capital+B", "long restaurants has-J", "long insects B", "long toys F"],
		west: ["short capitals", "short tools garden", "short jobs health+end-N", "short clothes end-E", "short music E", "short games none", "short birds P"],
	},
	{
		east: ["long sports", "long body S", "long flowers M", "long islands uk", "long animals bird+has-K", "long breads has-P", "long cars person"],
		west: ["short hobbies", "short vehicles T", "short drinks alcohol+B", "short instruments orchestra", "short dogs britain", "short uscities M", "short buildings end-L"],
	},
	{
		east: ["long restaurants", "long kitchen E", "long rivers R", "long names girls+L", "long fish end-T", "long spices mix", "long clothes under"],
		west: ["short countries", "short birds webbed+has-P", "short sauces M", "short furniture keep", "short toys has-J", "short colors S", "short fruits tree"],
	},
	{
		east: ["long hairstyles", "long music end-C", "long desserts pie", "long jobs law", "long insects S", "long games C", "long cities europe+has-U"],
		west: ["short buildings", "short tools power", "short vehicles animal", "short breads no-A", "short flowers B", "short drinks alcohol+has-M", "short dances C"],
	},
	{
		east: ["long hobbies", "long furniture C", "long body pair", "long animals sea+end-E", "long islands M", "long soups noodle", "long shapes has-U"],
		west: ["short names", "short fish B", "short sauces no-E", "short elements nonmetal", "short sports ball", "short uscities sea+has-G", "short clothes T"],
	},
	{
		east: ["long insects", "long cities has-X", "long flowers woody", "long kitchen power", "long toys M", "long drinks alcohol+has-B", "long restaurants H"],
		west: ["short hairstyles", "short countries dry", "short birds R", "short gods egypt", "short desserts P", "short jobs arts+end-T", "short music double"],
	},
	{
		east: ["long breads", "long vehicles unpowered+end-E", "long shapes solid", "long games S", "long trees M", "long rivers has-P", "long tools hit"],
		west: ["short islands", "short dances M", "short colors end-Y", "short soups meat+has-F", "short sports snow", "short names boys", "short buildings H"],
	},
	{
		east: ["long drinks", "long hairstyles short", "long toys P", "long cities europe+S", "long sauces H", "long animals insect", "long kitchen has-X"],
		west: ["short jobs", "short furniture sleep", "short restaurants S", "short instruments blow", "short uscities A", "short birds britain+end-R", "short hobbies same"],
	},
	{
		east: ["long trees", "long music G", "long insects fly+end-Y", "long capitals has-G", "long breads P", "long languages script", "long sports summer"],
		west: ["short games", "short soups meat", "short vehicles C", "short names same", "short rivers usa+has-C", "short fish P", "short clothes feet"],
	},
	{
		east: ["long films", "long states sea", "long flowers C", "long body has-M", "long hobbies W", "long desserts france", "long animals fly+has-B"],
		west: ["short kitchen", "short instruments strings", "short cities K", "short cars usa", "short birds britain+end-K", "short buildings S", "short drinks end-E"],
	},
	{
		east: ["long jobs", "long vegetables cabbage", "long toys brand+end-E", "long colors green", "long names has-X", "long dances S", "long rivers T"],
		west: ["short breads", "short games dice", "short tools end-E", "short vehicles fly", "short islands C", "short fish M", "short music old+end-E"],
	},
	{
		east: ["long clothes", "long animals fly+has-H", "long kitchen C", "long drinks soda", "long sauces B", "long uscities same", "long gods greek"],
		west: ["short furniture", "short trees C", "short hairstyles up", "short body arm", "short soups meat+has-M", "short countries end-S", "short hobbies R"],
	},
	{
		east: ["long desserts", "long names has-Q", "long cities sea+C", "long buildings house", "long flowers state", "long birds G", "long vehicles T"],
		west: ["short rivers", "short music old+end-G", "short toys end-Y", "short jobs T", "short insects B", "short restaurants burger", "short shapes curve"],
	},
	{
		east: ["long body", "long fruits tree", "long hairstyles B", "long pasta tube", "long hobbies H", "long uscities double", "long drinks alcohol+end-E"],
		west: ["short trees", "short colors C", "short kitchen has-Z", "short sauces T", "short cars person", "short films sequel", "short animals bird+has-C"],
	},
	{
		east: ["long birds", "long elements nonmetal", "long names S", "long flowers bulb", "long music rock+has-H", "long capitals end-A", "long breads B"],
		west: ["short cities", "short desserts G", "short dances latin", "short games B", "short jobs has-X", "short shapes straight", "short insects fly+has-C"],
	},
	{
		east: ["long fish", "long soups C", "long instruments hit", "long tools has-F", "long colors gem", "long rivers asiafrica+has-L", "long toys L"],
		west: ["short body", "short vehicles two", "short animals P", "short sports end-S", "short islands M", "short restaurants mexican", "short drinks alcohol+has-W"],
	},
	{
		east: ["long flowers", "long furniture table", "long uscities F", "long music same", "long desserts frozen", "long insects fly+has-D", "long hairstyles F"],
		west: ["short sauces", "short buildings P", "short cities europe+has-M", "short hobbies B", "short names girls", "short kitchen store", "short trees end-T"],
	},
	{
		east: ["long animals", "long jobs health", "long instruments blow", "long drinks alcohol+has-P", "long islands S", "long breads end-L", "long colors S"],
		west: ["short dogs", "short clothes under", "short vehicles S", "short toys brand+has-M", "short films pixar", "short rivers M", "short soups has-Q"],
	},
	{
		east: ["long uscities", "long birds M", "long hobbies K", "long buildings shop", "long tools no-E", "long restaurants chicken", "long names boys+end-D"],
		west: ["short insects", "short music usa+end-K", "short kitchen power", "short games has-G", "short trees M", "short cities B", "short sauces tomato"],
	},
	{
		east: ["long countries", "long soups P", "long drinks alcohol+end-A", "long vehicles has-W", "long fish G", "long toys brand", "long instruments strings"],
		west: ["short animals", "short desserts S", "short flowers C", "short jobs no-E", "short body head", "short gods norse", "short rivers usa+has-D"],
	},
	{
		east: ["long shapes", "long insects C", "long hobbies P", "long tools measure", "long names boys+K", "long pasta like", "long cities has-J"],
		west: ["short vegetables", "short languages europe", "short furniture end-E", "short colors food", "short uscities sea+has-P", "short birds B", "short breads C"],
	},
	{
		east: ["long kitchen", "long toys R", "long films late", "long capitals dry", "long drinks A", "long jobs health+end-R", "long sauces no-A"],
		west: ["short soups", "short animals bird+has-K", "short vehicles B", "short music has-Z", "short trees S", "short games solo", "short islands usa"],
	},
	{
		east: ["long rivers", "long flowers B", "long birds britain+B", "long names boys", "long buildings live", "long sports has-P", "long restaurants M"],
		west: ["short states", "short colors red", "short insects fly+has-W", "short breads F", "short hobbies M", "short tools end-L", "short spices chili"],
	},
	{
		east: ["long vehicles", "long jobs animals", "long dogs britain", "long desserts C", "long toys brand+end-L", "long clothes has-D", "long cities G"],
		west: ["short drinks", "short hairstyles end-S", "short animals A", "short uscities P", "short vegetables leafy", "short dances pair", "short soups meat+has-W"],
	},
	{
		east: ["long games", "long music has-J", "long shapes curve", "long names girls+end-T", "long restaurants D", "long fish M", "long countries asia"],
		west: ["short birds", "short breads roll", "short kitchen K", "short rivers usa+has-U", "short buildings end-N", "short films early", "short trees B"],
	},
	{
		east: ["long soups", "long body has-G", "long flowers daisy", "long insects fly", "long drinks caffeine+end-E", "long hobbies R", "long islands B"],
		west: ["short instruments", "short animals L", "short cities double", "short sauces dairy", "short vehicles unpowered", "short jobs M", "short toys brand+has-W"],
	},
	{
		east: ["long dogs", "long tools M", "long names boys+A", "long restaurants C", "long uscities end-D", "long games none", "long gods roman"],
		west: ["short clothes", "short music usa", "short countries has-Z", "short birds britain+end-E", "short desserts M", "short vegetables fruit", "short kitchen W"],
	},
	{
		east: ["long capitals", "long drinks mixed+has-K", "long hobbies same", "long sauces M", "long fish P", "long colors blue", "long hairstyles face"],
		west: ["short flowers", "short dances europe", "short animals B", "short toys outdoor", "short soups meat+C", "short cities D", "short buildings end-T"],
	},
	{
		east: ["long vegetables", "long jobs same", "long rivers A", "long pasta short", "long birds R", "long music rock+has-U", "long games dice"],
		west: ["short desserts", "short names boys+G", "short shapes solid", "short insects S", "short islands S", "short body leg", "short furniture has-K"],
	},
	{
		east: ["long toys", "long vehicles end-E", "long cities P", "long kitchen G", "long instruments orchestra", "long breads seeds", "long drinks alcohol+S"],
		west: ["short tools", "short soups meat+has-G", "short uscities F", "short hobbies A", "short fish word", "short colors no-E", "short trees state"],
	},
	{
		east: ["long furniture", "long buildings B", "long restaurants P", "long sports has-J", "long films sequel", "long animals fly+has-P", "long rivers capital"],
		west: ["short shapes", "short music usa+end-P", "short clothes head", "short birds no-E", "short sauces B", "short games C", "short states sea"],
	},
	{
		east: ["long colors", "long body inside", "long trees conifer", "long cities europe+B", "long soups S", "long insects no-E", "long drinks G"],
		west: ["short toys", "short flowers P", "short vehicles water", "short gods goddess", "short dogs end-E", "short names girls+V", "short jobs N"],
	},
	{
		east: ["long sports", "long shapes straight", "long birds britain+end-L", "long tools cut", "long islands no-A", "long desserts S", "long music P"],
		west: ["short uscities", "short sauces C", "short hobbies outdoor+has-K", "short animals horns", "short spices mint", "short hairstyles has-G", "short kitchen C"],
	},
	{
		east: ["long buildings", "long soups bean", "long names V", "long insects fly+end-E", "long cities same", "long games B", "long films pixar"],
		west: ["short countries", "short drinks mixed+has-Y", "short breads S", "short toys L", "short instruments hit", "short furniture has-P", "short fish fresh"],
	},
	{
		east: ["long sauces", "long trees C", "long rivers C", "long colors food", "long hobbies has-X", "long vehicles rails", "long music old+B"],
		west: ["short restaurants", "short animals fly+has-C", "short flowers end-S", "short kitchen E", "short capitals dry", "short clothes legs", "short jobs R"],
	},
	{
		east: ["long hairstyles", "long uscities A", "long insects moth", "long furniture sit", "long shapes has-M", "long toys brand+has-U", "long desserts F"],
		west: ["short fruits", "short drinks alcohol+end-E", "short buildings live", "short birds M", "short soups B", "short names end-K", "short cities europe"],
	},
	{
		east: ["long music", "long hobbies L", "long rivers europe+T", "long fish shark", "long breads flat", "long vegetables has-G", "long jobs T"],
		west: ["short colors", "short body end-R", "short flowers state", "short restaurants M", "short kitchen B", "short islands caribbean", "short animals fly+has-S"],
	},
	{
		east: ["long fruits", "long games board", "long furniture child", "long clothes end-S", "long names T", "long drinks alcohol+end-N", "long cities H"],
		west: ["short films", "short tools hit", "short countries has-Y", "short soups M", "short birds britain+end-T", "short vehicles H", "short toys sound"],
	},
	{
		east: ["long instruments", "long jobs arts+C", "long buildings M", "long insects M", "long sauces spicy", "long islands country", "long trees has-W"],
		west: ["short fish", "short music rock+has-H", "short body pair", "short shapes no-E", "short kitchen P", "short pasta tube", "short uscities S"],
	},
	{
		east: ["long restaurants", "long rivers usa+end-R", "long vehicles M", "long animals bird", "long colors C", "long sports end-L", "long hairstyles braid"],
		west: ["short names", "short birds webbed", "short breads P", "short drinks has-Z", "short cities europe+S", "short flowers woody", "short hobbies C"],
	},
	{
		east: ["long films", "long games P", "long gods egypt", "long clothes sleeves", "long desserts M", "long uscities sea+has-M", "long insects end-E"],
		west: ["short capitals", "short music old+S", "short soups C", "short fish flat", "short trees crop", "short toys B", "short body double"],
	},
	{
		east: ["long cities", "long birds B", "long dances europe", "long kitchen cut", "long buildings T", "long jobs arts+end-T", "long sports end-N"],
		west: ["short vehicles", "short islands has-J", "short names boys+T", "short drinks alcohol", "short animals fly", "short breads B", "short hobbies T"],
	},
	{
		east: ["long insects", "long rivers britain+end-E", "long furniture end-D", "long sauces G", "long flowers animal", "long music B", "long toys figure"],
		west: ["short games", "short uscities sea+has-Y", "short desserts B", "short spices seed", "short clothes C", "short hairstyles has-K", "short tools cut"],
	},
	{
		east: ["long jobs", "long restaurants R", "long countries has-D", "long films early", "long birds britain+end-E", "long colors M", "long trees britain"],
		west: ["short breads", "short vehicles F", "short cities same", "short names R", "short hobbies outdoor+has-Y", "short kitchen bake", "short drinks soda"],
	},
	{
		east: ["long body", "long hairstyles up", "long instruments has-P", "long animals sea+S", "long capitals B", "long sports water", "long soups T"],
		west: ["short islands", "short desserts C", "short furniture end-T", "short toys brand+B", "short insects word", "short buildings B", "short music electronic"],
	},
	{
		east: ["long fish", "long kitchen W", "long drinks milk", "long games word", "long vehicles B", "long fruits end-E", "long rivers europe+end-R"],
		west: ["short hobbies", "short jobs animals", "short tools has-W", "short uscities sea", "short sauces S", "short names boys+end-Y", "short vegetables C"],
	},
	{
		east: ["long flowers", "long cities sea+end-O", "long birds prey", "long gods goddess", "long music T", "long restaurants has-F", "long sports S"],
		west: ["short hairstyles", "short trees conifer", "short desserts no-E", "short animals W", "short clothes B", "short dances ballroom", "short toys brand+end-R"],
	},
	{
		east: ["long islands", "long breads no-A", "long insects bite", "long spices chili", "long names girls+N", "long jobs I", "long hobbies F"],
		west: ["short rivers", "short drinks W", "short body inside", "short shapes end-E", "short vehicles unpowered+end-E", "short sauces H", "short furniture child"],
	},
	{
		east: ["long tools", "long animals bird+has-G", "long clothes legs", "long capitals has-U", "long restaurants W", "long games M", "long music rock"],
		west: ["short kitchen", "short uscities N", "short birds G", "short pasta short", "short colors end-N", "short toys brand+S", "short films late"],
	},
	{
		east: ["long states", "long jobs has-J", "long soups L", "long buildings S", "long fish fresh", "long names girls+V", "long vehicles two"],
		west: ["short insects", "short cities P", "short hairstyles face", "short drinks caffeine+end-E", "short sauces dessert", "short hobbies L", "short flowers end-A"],
	},
	{
		east: ["long clothes", "long kitchen same", "long birds C", "long trees S", "long body head", "long rivers usa+end-E", "long desserts cake"],
		west: ["short sports", "short music latin", "short countries end-N", "short restaurants D", "short animals fly+end-E", "short gods greek", "short furniture S"],
	},
	{
		east: ["long hobbies", "long names same", "long fish flat", "long soups B", "long spices S", "long uscities sea+has-B", "long drinks hot"],
		west: ["short buildings", "short islands no-A", "short dances usa", "short tools S", "short jobs S", "short colors food+end-E", "short games cards"],
	},
	{
		east: ["long animals", "long flowers has-G", "long sauces dairy", "long toys C", "long cities europe+C", "long hairstyles animal", "long kitchen P"],
		west: ["short music", "short films end-S", "short rivers B", "short clothes sleeves", "short restaurants P", "short birds britain+end-L", "short vehicles rails"],
	},
	{
		east: ["long names", "long fish fresh+end-H", "long countries C", "long body arm", "long jobs food", "long dances C", "long soups has-Q"],
		west: ["short dogs", "short hobbies S", "short tools measure", "short capitals asia", "short breads end-T", "short drinks alcohol+S", "short languages S"],
	},
	{
		east: ["long kitchen", "long spices leaf", "long cities no-A", "long animals fly+has-U", "long vehicles H", "long toys sound", "long desserts P"],
		west: ["short furniture", "short games board", "short uscities L", "short trees end-N", "short insects fly+end-E", "short sauces G", "short buildings shop"],
	},
	{
		east: ["long rivers", "long birds S", "long restaurants coffee", "long tools garden", "long instruments end-E", "long drinks caffeine+has-U", "long gods A"],
		west: ["short jobs", "short hobbies G", "short pasta like", "short music M", "short colors food+end-N", "short capitals no-A", "short hairstyles short"],
	},
	{
		east: ["long breads", "long names girls", "long body B", "long fish animal", "long uscities sea+end-H", "long buildings has-G", "long toys B"],
		west: ["short states", "short kitchen G", "short spices C", "short sports summer", "short animals bird+has-D", "short soups fish", "short clothes end-S"],
	},
	{
		east: ["long desserts", "long trees state", "long music S", "long insects bee", "long vehicles double", "long cities A", "long hobbies outdoor+has-W"],
		west: ["short drinks", "short islands end-D", "short jobs health+P", "short flowers bulb", "short sauces P", "short furniture C", "short games word"],
	},
	{
		east: ["long vegetables", "long toys outdoor", "long kitchen T", "long soups no-O", "long hairstyles S", "long countries africa", "long birds britain+G"],
		west: ["short body", "short colors gem", "short rivers double", "short animals fly+has-K", "short restaurants W", "short tools P", "short gods roman"],
	},
	{
		east: ["long vehicles", "long dogs has-B", "long furniture keep", "long sauces dessert", "long drinks W", "long uscities G", "long names girls+T"],
		west: ["short clothes", "short dances B", "short fish shark", "short games end-N", "short desserts cake+has-D", "short buildings house", "short capitals B"],
	},
	{
		east: ["long birds", "long islands caribbean", "long kitchen end-P", "long jobs P", "long trees P", "long body bone", "long music usa+end-K"],
		west: ["short instruments", "short animals fly+end-N", "short cities L", "short colors green", "short breads sweet", "short hairstyles has-F", "short toys T"],
	},
	{
		east: ["long drinks", "long fish S", "long hobbies outdoor+S", "long restaurants B", "long flowers end-A", "long rivers europe", "long furniture sleep"],
		west: ["short vegetables", "short insects beetle", "short clothes has-J", "short uscities sea+has-U", "short soups veg", "short names I", "short tools M"],
	},
	{
		east: ["long sports", "long music old+C", "long countries S", "long desserts B", "long vehicles animal", "long jobs build", "long body end-R"],
		west: ["short trees", "short hairstyles braid", "short animals T", "short breads sweet+end-N", "short kitchen M", "short cities has-Z", "short toys build"],
	},
	{
		east: ["long uscities", "long clothes head", "long furniture no-E", "long hobbies T", "long names girls+C", "long sauces tomato", "long languages S"],
		west: ["short flowers", "short drinks alcohol+end-A", "short birds prey", "short rivers D", "short buildings M", "short games has-F", "short restaurants us"],
	},
	{
		east: ["long soups", "long dances M", "long animals fly+has-C", "long toys has-Z", "long kitchen eat", "long islands usa", "long colors B"],
		west: ["short tools", "short breads flat", "short countries no-A", "short fish fresh+end-H", "short music F", "short spices leaf", "short vehicles M"],
	},
	{
		east: ["long trees", "long jobs H", "long capitals asia", "long insects word", "long names has-J", "long restaurants S", "long hobbies outdoor+end-S"],
		west: ["short cities", "short birds webbed+end-N", "short sports B", "short hairstyles animal", "short drinks double", "short desserts frozen", "short body T"],
	},
	{
		east: ["long shapes", "long rivers B", "long clothes feet", "long sauces S", "long animals double", "long vehicles fly", "long toys brand+has-C"],
		west: ["short colors", "short kitchen end-K", "short flowers animal", "short soups noodle", "short buildings C", "short music usa+end-L", "short uscities B"],
	},
	{
		east: ["long capitals", "long body leg", "long breads F", "long drinks alcohol+end-Y", "long tools has-B", "long games cards", "long fish B"],
		west: ["short birds", "short restaurants pizza", "short cities europe+B", "short sports S", "short furniture end-R", "short spices mix", "short names V"],
	},
	{
		east: ["long countries", "long sauces P", "long vehicles S", "long animals sea", "long hobbies has-J", "long jobs arts+S", "long dances ballroom"],
		west: ["short uscities", "short hairstyles B", "short desserts F", "short music old+M", "short trees britain", "short colors end-D", "short toys brand"],
	},
	{
		east: ["long games", "long flowers L", "long insects fly+has-P", "long gods H", "long soups fish", "long islands has-J", "long tools power"],
		west: ["short fish", "short restaurants chicken", "short rivers R", "short sports water", "short drinks mixed+has-B", "short buildings end-Y", "short kitchen T"],
	},
	{
		east: ["long films", "long vegetables leafy", "long toys has-J", "long clothes S", "long birds webbed", "long cities capital+end-A", "long sauces T"],
		west: ["short fruits", "short breads seeds", "short languages script", "short hobbies F", "short jobs W", "short vehicles double", "short names boys+end-K"],
	},
	{
		east: ["long buildings", "long restaurants T", "long kitchen D", "long body double", "long colors food+end-N", "long cars usa", "long insects beetle"],
		west: ["short animals", "short furniture table", "short desserts cookie", "short spices S", "short music has-F", "short drinks alcohol+C", "short rivers A"],
	},
	{
		east: ["long cities", "long names double", "long birds parrot", "long trees crop", "long dances H", "long soups meat+has-M", "long toys S"],
		west: ["short sauces", "short fish animal", "short hobbies outdoor+R", "short uscities same", "short flowers S", "short jobs food", "short hairstyles F"],
	},
	{
		east: ["long instruments", "long clothes C", "long islands C", "long desserts no-E", "long kitchen cook", "long games solo", "long animals bird+has-U"],
		west: ["short restaurants", "short colors blue", "short insects bee", "short music R", "short drinks alcohol+end-N", "short countries S", "short vehicles end-P"],
	},
	{
		east: ["long dogs", "long names bible", "long uscities P", "long breads roll", "long spices C", "long hobbies outdoor+F", "long tools has-M"],
		west: ["short soups", "short birds britain+G", "short jobs same", "short furniture sit", "short rivers C", "short toys M", "short flowers daisy"],
	},
	{
		east: ["long colors", "long music has-Z", "long languages europe", "long sports B", "long vegetables fruit", "long cities sea+M", "long clothes B"],
		west: ["short desserts", "short kitchen eat", "short games none", "short drinks mixed+has-K", "short vehicles P", "short islands double", "short animals C"],
	},
	{
		east: ["long hairstyles", "long birds webbed+has-K", "long restaurants has-Z", "long jobs C", "long capitals europe", "long dances usa", "long buildings P"],
		west: ["short hobbies", "short instruments orchestra", "short fish C", "short gods A", "short tools garden", "short sauces end-P", "short names girls+T"],
	},
	{
		east: ["long toys", "long rivers D", "long vehicles water", "long breads S", "long insects fly+end-H", "long spices mint", "long music double"],
		west: ["short shapes", "short flowers end-R", "short animals sea+S", "short countries C", "short drinks caffeine", "short soups bean", "short kitchen S"],
	},
	{
		east: ["long furniture", "long clothes under", "long body end-N", "long cars person", "long desserts T", "long jobs health+has-M", "long uscities L"],
		west: ["short games", "short fruits tree", "short cities C", "short names girls+end-S", "short hairstyles S", "short dogs has-B", "short sauces dressing"],
	},
	{
		east: ["long restaurants", "long drinks alcohol+B", "long animals A", "long rivers same", "long dances pair", "long hobbies B", "long colors red"],
		west: ["short capitals", "short soups T", "short music G", "short birds britain+B", "short elements nonmetal", "short trees end-M", "short tools power"],
	},
	{
		east: ["long fruits", "long islands med", "long kitchen K", "long toys T", "long body pair", "long jobs health+P", "long shapes no-E"],
		west: ["short insects", "short gods egypt", "short names boys+O", "short buildings has-G", "short uscities H", "short games S", "short vehicles animal"],
	},
	{
		east: ["long sauces", "long hobbies C", "long drinks alcohol+C", "long fish has-G", "long flowers woody", "long tools hit", "long rivers S"],
		west: ["short countries", "short furniture keep", "short breads end-L", "short sports ball", "short colors M", "short birds britain+end-N", "short music B"],
	},
	{
		east: ["long animals", "long uscities S", "long jobs arts", "long soups M", "long vehicles has-G", "long spices mix", "long toys brand+has-K"],
		west: ["short films", "short cities A", "short restaurants B", "short names girls+end-L", "short kitchen cut", "short instruments blow", "short hairstyles end-T"],
	},
	{
		east: ["long music", "long hobbies D", "long desserts cake+has-D", "long shapes solid", "long gods S", "long drinks mixed", "long countries no-A"],
		west: ["short sports", "short birds britain+S", "short breads fi", "short body S", "short capitals end-A", "short colors B", "short clothes feet"],
	},
	{
		east: ["long insects", "long dances B", "long jobs no-E", "long states sea", "long soups meat+C", "long names I", "long kitchen bake"],
		west: ["short vehicles", "short dogs britain", "short toys wheels+has-B", "short trees end-R", "short buildings T", "short uscities C", "short furniture sleep"],
	},
	{
		east: ["long flowers", "long languages script", "long animals S", "long hobbies end-R", "long desserts cookie", "long drinks mixed+has-Y", "long rivers M"],
		west: ["short breads", "short cars usa", "short islands B", "short games M", "short music old+end-C", "short birds parrot", "short tools no-E"],
	},
	{
		east: ["long body", "long names boys+L", "long hairstyles short", "long colors no-E", "long cities K", "long sauces C", "long vegetables cabbage"],
		west: ["short kitchen", "short fruits end-E", "short instruments strings", "short jobs build", "short restaurants H", "short toys wheels+has-D", "short clothes S"],
	},
	{
		east: ["long fish", "long uscities N", "long hobbies no-I", "long flowers state", "long buildings house", "long vehicles P", "long music old+end-E"],
		west: ["short furniture", "short shapes end-N", "short rivers europe+end-R", "short breads place", "short sports snow", "short gods H", "short insects C"],
	},
	{
		east: ["long jobs", "long animals fly", "long drinks B", "long pasta tube", "long cities has-Z", "long names boys+G", "long kitchen B"],
		west: ["short hairstyles", "short trees P", "short birds color", "short toys brand+has-C", "short soups L", "short films sequel", "short islands end-A"],
	},
	{
		east: ["long desserts", "long capitals has-P", "long fish C", "long hobbies outdoor+B", "long tools C", "long dances latin", "long vehicles unpowered"],
		west: ["short music", "short uscities sea+end-H", "short body B", "short cars person", "short buildings end-R", "short games P", "short sauces asia"],
	},
	{
		east: ["long birds", "long furniture end-E", "long elements nonmetal", "long breads C", "long colors green", "long rivers europe+end-E", "long drinks H"],
		west: ["short names", "short insects fly+has-D", "short countries africa", "short shapes curve", "short kitchen has-X", "short toys W", "short restaurants C"],
	},
	{
		east: ["long states", "long flowers P", "long desserts choc", "long gods greek", "long animals W", "long hobbies outdoor+R", "long instruments has-G"],
		west: ["short jobs", "short vehicles fly", "short dances S", "short soups no-O", "short hairstyles up", "short fish G", "short cities sea+S"],
	},
	{
		east: ["long clothes", "long restaurants mexican", "long names girls+end-L", "long sports ball", "long uscities B", "long music F", "long fruits has-G"],
		west: ["short buildings", "short kitchen cook", "short toys brand+end-L", "short films pixar", "short rivers T", "short insects no-E", "short colors S"],
	},
	{
		east: ["long hobbies", "long drinks S", "long flowers bulb", "long islands uk", "long dogs end-R", "long soups meat+has-W", "long tools S"],
		west: ["short body", "short animals M", "short sauces M", "short vehicles two", "short games dice", "short capitals has-L", "short jobs arts+S"],
	},
	{
		east: ["long rivers", "long breads has-Y", "long kitchen S", "long names plant", "long buildings shop", "long birds A", "long music old+end-L"],
		west: ["short states", "short dances C", "short furniture end-K", "short insects fly+end-Y", "short shapes straight", "short desserts pie", "short toys P"],
	},
	{
		east: ["long vegetables", "long fish word", "long colors end-D", "long jobs health+end-N", "long drinks R", "long uscities C", "long instruments hit"],
		west: ["short islands", "short languages europe", "short hobbies outdoor+S", "short restaurants R", "short body arm", "short clothes T", "short trees has-Y"],
	},
	{
		east: ["long kitchen", "long vehicles C", "long toys same", "long buildings C", "long sauces dressing", "long films late", "long cities europe+end-N"],
		west: ["short dogs", "short gods norse", "short music rock", "short rivers usa+S", "short desserts P", "short flowers B", "short names has-Q"],
	},
	{
		east: ["long tools", "long birds W", "long instruments blow", "long states has-L", "long drinks alcohol+M", "long restaurants H", "long sports summer"],
		west: ["short vegetables", "short soups S", "short clothes under", "short animals H", "short hobbies no-I", "short jobs arts+C", "short capitals americas"],
	},
	{
		east: ["long uscities", "long insects fly+has-C", "long names has-Z", "long pasta like", "long colors gem", "long flowers S", "long body S"],
		west: ["short toys", "short rivers usa+has-B", "short fish S", "short dances M", "short kitchen store", "short hairstyles end-E", "short desserts france"],
	},
	{
		east: ["long games", "long jobs has-X", "long breads fi", "long birds britain+S", "long cities D", "long vehicles F", "long fruits tree"],
		west: ["short instruments", "short islands end-S", "short drinks B", "short restaurants T", "short spices chili", "short films early", "short hobbies outdoor+end-S"],
	},
	{
		east: ["long names", "long countries has-Z", "long dogs britain", "long furniture S", "long trees M", "long soups meat+has-F", "long music electronic"],
		west: ["short rivers", "short animals S", "short buildings H", "short sauces end-A", "short vegetables leafy", "short body head", "short toys brand+end-N"],
	},
	{
		east: ["long capitals", "long hobbies has-Z", "long drinks caffeine+C", "long breads P", "long gods roman", "long tools P", "long shapes curve"],
		west: ["short clothes", "short fish B", "short games solo", "short uscities end-S", "short jobs health+has-Y", "short kitchen D", "short desserts choc"],
	},
	{
		east: ["long buildings", "long cities S", "long films end-S", "long dances S", "long names girls+D", "long animals horns", "long flowers daisy"],
		west: ["short colors", "short vehicles T", "short sauces spicy", "short hairstyles has-P", "short music old+B", "short insects B", "short countries europe"],
	},
	{
		east: ["long sports", "long islands M", "long restaurants burger", "long drinks alcohol+has-U", "long birds P", "long kitchen has-M", "long instruments strings"],
		west: ["short uscities", "short toys S", "short vegetables fruit", "short body end-N", "short desserts cake", "short fish P", "short jobs health+has-M"],
	},
	{
		east: ["long soups", "long rivers R", "long animals insect", "long games none", "long names boys+P", "long furniture C", "long trees has-G"],
		west: ["short tools", "short breads roll", "short dogs end-R", "short vehicles unpowered", "short music S", "short hobbies D", "short cities capital+B"],
	},
	{
		east: ["long islands", "long toys has-X", "long insects S", "long pasta short", "long flowers M", "long hairstyles face", "long colors food+end-E"],
		west: ["short desserts", "short uscities sea+has-B", "short kitchen F", "short clothes head", "short buildings S", "short films end-E", "short shapes solid"],
	},
	{
		east: ["long drinks", "long names girls+J", "long body inside", "long birds flightless", "long cities V", "long music C", "long furniture end-K"],
		west: ["short restaurants", "short fish word", "short hobbies K", "short fruits has-G", "short rivers europe+end-E", "short gods goddess", "short jobs H"],
	},
	{
		east: ["long trees", "long vehicles R", "long kitchen power", "long animals bird+has-P", "long capitals has-D", "long instruments orchestra", "long sauces H"],
		west: ["short flowers", "short games B", "short dances latin", "short soups end-E", "short islands C", "short insects fly+has-G", "short colors food"],
	},
	{
		east: ["long films", "long music usa", "long birds no-E", "long uscities M", "long tools measure", "long toys brand+B", "long breads B"],
		west: ["short drinks", "short spices mint", "short names A", "short rivers usa+has-V", "short buildings P", "short hobbies end-E", "short jobs arts"],
	},
	{
		east: ["long instruments", "long restaurants us", "long countries has-B", "long kitchen M", "long animals fly+has-K", "long games C", "long shapes straight"],
		west: ["short fish", "short vehicles end-T", "short desserts G", "short colors red", "short cities sea+M", "short clothes legs", "short trees C"],
	},
	{
		east: ["long fruits", "long toys build", "long names girls+end-Y", "long hairstyles B", "long insects end-H", "long capitals americas", "long soups C"],
		west: ["short sauces", "short states sea", "short flowers C", "short hobbies outdoor+B", "short drinks S", "short body leg", "short jobs has-J"],
	},
	{
		east: ["long restaurants", "long trees conifer", "long games S", "long colors blue", "long islands S", "long music old+M", "long kitchen has-Z"],
		west: ["short animals", "short vehicles C", "short buildings live", "short sports end-N", "short dances pair", "short cities sea+C", "short breads C"],
	},
	{
		east: ["long shapes", "long furniture table", "long uscities F", "long birds T", "long drinks double", "long films sequel", "long toys brand+has-W"],
		west: ["short capitals", "short hobbies outdoor+has-W", "short vegetables has-G", "short tools hit", "short instruments hit", "short desserts S", "short fish M"],
	},
	{
		east: ["long vehicles", "long music old", "long flowers has-K", "long rivers T", "long jobs law", "long insects B", "long names girls+end-R"],
		west: ["short fruits", "short dances europe", "short sauces end-Y", "short colors C", "short animals fly+has-B", "short islands M", "short body pair"],
	},
	{
		east: ["long countries", "long drinks alcohol+end-R", "long hobbies S", "long hairstyles braid", "long clothes end-E", "long restaurants M", "long films pixar"],
		west: ["short shapes", "short cities sea+end-E", "short fish fresh", "short trees M", "short kitchen same", "short pasta tube", "short toys R"],
	},
	{
		east: ["long colors", "long soups veg", "long names boys+J", "long gods egypt", "long games end-S", "long islands B", "long flowers B"],
		west: ["short birds", "short rivers S", "short sauces tomato", "short jobs health+end-R", "short music H", "short furniture has-M", "short vehicles water"],
	},
	{
		east: ["long breads", "long animals H", "long clothes sleeves", "long drinks caffeine", "long tools M", "long capitals has-K", "long toys brand+S"],
		west: ["short kitchen", "short insects fly+has-P", "short desserts M", "short hobbies water", "short uscities A", "short trees state", "short buildings end-P"],
	},
	{
		east: ["long dogs", "long hairstyles F", "long jobs health", "long cities sea+S", "long restaurants D", "long sports has-M", "long names top"],
		west: ["short vehicles", "short spices seed", "short furniture no-E", "short music old+end-L", "short rivers M", "short birds C", "short sauces dairy"],
	},
	{
		east: ["long insects", "long islands double", "long toys W", "long flowers animal", "long films early", "long breads sweet+end-N", "long colors S"],
		west: ["short trees", "short soups asia", "short drinks L", "short uscities M", "short fish end-K", "short hobbies outdoor+F", "short kitchen power"],
	},
	{
		east: ["long body", "long names boys+end-E", "long games dice", "long animals B", "long tools cut", "long desserts no-A", "long cities N"],
		west: ["short furniture", "short restaurants coffee", "short jobs I", "short music old+C", "short buildings has-K", "short birds A", "short countries americas"],
	},
	{
		east: ["long toys", "long soups meat+has-G", "long rivers A", "long kitchen F", "long colors food", "long vehicles rails", "long fish end-H"],
		west: ["short sports", "short capitals europe", "short instruments has-P", "short drinks C", "short insects fly+has-K", "short flowers state", "short sauces T"],
	},
	{
		east: ["long animals", "long islands country", "long buildings B", "long gods goddess", "long clothes has-W", "long music old+end-C", "long restaurants C"],
		west: ["short games", "short names boys+W", "short birds W", "short uscities P", "short dances ballroom", "short trees crop", "short breads end-N"],
	},
	{
		east: ["long jobs", "long sauces B", "long cities sea+end-S", "long hairstyles up", "long spices chili", "long furniture end-T", "long hobbies G"],
		west: ["short countries", "short toys brand+end-E", "short drinks has-J", "short soups meat", "short insects S", "short body inside", "short kitchen K"],
	},
	{
		east: ["long desserts", "long rivers usa+S", "long clothes has-J", "long birds H", "long music britain", "long vehicles T", "long games board"],
		west: ["short films", "short names president", "short pasta short", "short uscities F", "short sports end-L", "short animals bird+has-S", "short flowers P"],
	},
	{
		east: ["long hairstyles", "long kitchen store", "long cities R", "long sauces no-E", "long fish shark", "long trees C", "long toys brand+end-R"],
		west: ["short insects", "short instruments end-E", "short jobs law", "short drinks mixed+has-U", "short hobbies collect", "short restaurants S", "short islands S"],
	},
	{
		east: ["long furniture", "long soups noodle", "long music M", "long body head", "long capitals end-N", "long flowers C", "long names girls+H"],
		west: ["short states", "short gods greek", "short birds britain+C", "short vegetables has-K", "short films late", "short vehicles S", "short breads F"],
	},
	{
		east: ["long sauces", "long games B", "long shapes has-U", "long jobs animals", "long cities capital+B", "long animals T", "long dances europe"],
		west: ["short hobbies", "short hairstyles face", "short kitchen W", "short drinks alcohol+has-U", "short trees conifer", "short restaurants M", "short uscities double"],
	},
	{
		east: ["long music", "long names G", "long tools end-L", "long sports water", "long desserts pie", "long countries asia+end-A", "long birds G"],
		west: ["short body", "short buildings has-B", "short fish flat", "short clothes sleeves", "short breads S", "short toys C", "short rivers usa+end-R"],
	},
	{
		east: ["long states", "long insects fly+has-G", "long kitchen has-J", "long hobbies A", "long hairstyles animal", "long soups P", "long vehicles two"],
		west: ["short cities", "short games C", "short colors end-Y", "short jobs health+end-N", "short flowers woody", "short restaurants burger", "short drinks M"],
	},
	{
		east: ["long uscities", "long music H", "long spices leaf", "long desserts C", "long animals bird", "long furniture end-R", "long names boys+R"],
		west: ["short breads", "short trees S", "short dances usa", "short birds S", "short buildings shop", "short rivers britain+end-E", "short toys has-X"],
	},
	{
		east: ["long clothes", "long tools garden", "long body arm", "long insects fly+has-K", "long capitals no-A", "long sauces M", "long drinks C"],
		west: ["short soups", "short hobbies has-X", "short jobs health", "short hairstyles short", "short kitchen C", "short vehicles B", "short cities sea+has-H"],
	},
	{
		east: ["long flowers", "long names boys+O", "long buildings M", "long fish fresh", "long desserts S", "long uscities same", "long games word"],
		west: ["short music", "short trees B", "short breads P", "short furniture child", "short birds britain", "short rivers usa+end-E", "short toys has-Z"],
	},
	{
		east: ["long cities", "long clothes legs", "long restaurants P", "long insects fly", "long colors C", "long drinks alcohol+has-W", "long jobs has-Z"],
		west: ["short hairstyles", "short sauces B", "short islands end-I", "short hobbies H", "short animals fly+has-W", "short vehicles rails", "short kitchen bake"],
	},
	{
		east: ["long sports", "long soups S", "long furniture sit", "long birds webbed+has-P", "long music latin", "long uscities A", "long names has-X"],
		west: ["short instruments", "short toys F", "short tools end-E", "short flowers bulb", "short breads B", "short rivers europe+has-L", "short gods roman"],
	},
];
