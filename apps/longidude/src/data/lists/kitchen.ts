import { list } from "../list.ts";

// In: tools, cookware, bakeware, tableware, cutlery, small and large appliances, and the things kept by the sink. The
// sink, tap and washing machine are accepted, since people could argue. Out: food, furniture, brands and whole groups.
// "power" is "?" where hand-powered, gas and electric ones are all common. "cook" covers baking tins as well as pans.
// "eat" is "?" for what food is served from, and "store" is "?" for what holds food for a meal but not for keeping.
export default list({
	id: "kitchen",
	one: "kitchen item",
	source: [
		"https://en.wikipedia.org/wiki/List_of_food_preparation_utensils",
		"https://en.wikipedia.org/wiki/List_of_cooking_appliances",
		"https://en.wikipedia.org/wiki/List_of_cooking_vessels",
		"https://en.wikipedia.org/wiki/List_of_types_of_spoons",
		"https://en.wikipedia.org/wiki/List_of_glassware",
		"https://en.wikipedia.org/wiki/Category:Kitchenware",
	],
	checked: "2026-12-22",
	facts: {
		power: { ask: "kitchen item that runs on electricity", miss: "That one doesn't run on electricity." },
		cut: { ask: "kitchen item that cuts, grates or peels", miss: "That one doesn't cut, grate or peel." },
		cook: { ask: "kitchen item you cook food in or on", miss: "You don't cook food in or on that one." },
		eat: { ask: "kitchen item you eat or drink from or with", miss: "You don't eat or drink from or with that one." },
		bake: { ask: "kitchen item used for baking", miss: "That one isn't used for baking." },
		store: { ask: "kitchen item for storing food or drink", miss: "That one isn't for storing food or drink." },
	},
	names: `
		Absinthe spoon
		Aebleskiver pan | cook
		Aeropress
		*Air fryer | power cook bake?
		Angel food cake pan = Angel cake tin, Tube pan | cook bake
		*Apple corer = Corer | cut bake?
		Apple slicer = Apple cutter | cut
		*Apron | bake?
		Asparagus steamer = Asparagus kettle | cook
		Avocado slicer | cut
		*Baby bottle = Feeding bottle | eat store?
		Baby cup = *Sippy cup, Toddler cup | eat
		Baby spoon = Weaning spoon | eat
		Bag clip = Chip clip | store?
		Bain-marie = Double boiler | cook
		Baking dish = *Oven dish, Ovenproof dish, Pyrex dish, Lasagne dish, Lasagna pan, *Pyrex | cook bake
		*Baking paper = *Parchment paper, *Greaseproof paper, Baking parchment | cook? bake
		*Baking sheet = *Baking tray, *Cookie sheet, Oven tray, Sheet pan, Baking pan, Cookie tray | cook bake
		Baking stone | cook bake
		Balti dish = Karahi, Kadai | cook eat?
		Bamboo steamer | cook
		Banana hanger = Banana stand, Banana tree | store?
		Banneton = Proving basket, Proofing basket | bake
		Bar spoon = Cocktail spoon
		*Barbecue = *Barbecue grill, *~BBQ | power? cook
		Barbecue brush = Grill brush
		Barbecue tongs
		Baster = *Turkey baster | bake?
		Basting brush | bake?
		Basting spoon
		Beaker | eat
		*Beer bottle | eat store
		Beer fridge = Drinks fridge | power store
		*Beer glass = *Pint glass | eat
		*Beer mug = Beer stein, Stein, Tankard | eat
		Bento box | eat store
		Billy = Billycan | cook
		*Bin = *Trash can, *Rubbish bin, *Garbage can, *Dustbin, Waste bin, Pedal bin, Kitchen bin, *Garbage bin
		*Bin bag = *Trash bag, *Garbage bag, Bin liner
		*Biscuit cutter | cut bake
		Bistro glass | eat
		*Blender = Liquidiser, Liquidizer | power cut? bake?
		Blini pan | cook
		Boiling water tap = Hot tap, Instant hot water tap | power?
		*Boning knife | cut
		*Bottle | eat store
		Bottle brush
		*Bottle opener
		Bottle steriliser = Bottle sterilizer, Steriliser, Sterilizer | power?
		Bottle stopper = Wine stopper | store?
		Bottle warmer = Baby bottle warmer | power
		Bouillon spoon | eat
		*Bowl | eat bake? store?
		Bowl scraper | bake
		Box grater | cut
		Brandy glass = Snifter, Brandy snifter, Balloon glass | eat
		*Bread basket | store?
		*Bread bin = *Bread box | store
		*Bread knife | cut bake?
		*Bread maker = *Bread machine | power cook bake
		*Bread pan = *Loaf tin, *Loaf pan, Bread tin | cook bake
		Bread plate = *Side plate | eat
		Bread slicer | power? cut
		*Brownie pan = Brownie tin | cook bake
		*Bundt pan = Bundt tin, Bundt cake pan | cook bake
		Butcher block = Butcher's block
		*Butcher knife = Butcher's knife | cut
		Butcher's twine = Kitchen string, Kitchen twine, Cooking twine, String, Twine
		Butter churn = Churn
		Butter curler | cut?
		*Butter dish | store
		*Butter knife = *Butter spreader | cut? eat? bake?
		*Cafetière = *French press, Coffee press, Coffee plunger
		Cake board | bake?
		Cake box = Cake carrier, Cake container | store
		Cake fork = Pastry fork, Dessert fork | eat
		*Cake knife | cut bake?
		Cake leveler = Cake leveller | cut bake
		Cake plate = Cake platter | eat? bake?
		Cake pop maker | power cook bake
		Cake slice = Cake server, Pie server, Cake lifter | cut? bake?
		*Cake stand | bake?
		Cake tester | bake
		*Cake tin = *Cake pan, Baking tin | cook bake store?
		Cake turntable = Icing turntable | bake
		Camping stove = Camp stove, Portable stove, Gas burner | cook
		*Can opener = *Tin opener | cut?
		*Candy thermometer = Sugar thermometer, Jam thermometer | power?
		*Canister | store
		Canning funnel = Jam funnel
		Canning jar = *Mason jar, Kilner jar, Preserving jar, Ball jar | eat? store
		*Carafe | store? eat?
		Carving fork = Meat fork
		*Carving knife = Slicing knife, Carver | cut
		*Casserole dish = *Casserole | cook eat? bake? store?
		Cast iron pan = *Cast iron skillet, Cast-iron frying pan | cook bake?
		Cataplana | cook
		*Cauldron = Caldron | cook
		Caviar spoon | eat
		Cazuela | cook
		Centrifugal juicer | power cut?
		Ceramic knife | cut
		*Cereal bowl | eat
		Cereal dispenser = Cereal container | store
		Cezve = Ibrik, Turkish coffee pot
		Chafing dish | cook?
		Champagne bucket = Wine bucket | store?
		*Champagne flute = *Champagne glass, Flute glass | eat
		Chapati maker = Roti maker | power cook
		*Charcoal grill | cook
		Charcuterie board = Grazing board | eat?
		Charger plate = Charger | eat?
		*Cheese board | eat?
		Cheese dome = Cheese cloche, Cloche | store?
		*Cheese grater | cut
		*Cheese knife | cut eat?
		*Cheese slicer = Cheese plane, Cheese cutter, Cheese wire | cut
		Cheesecake pan | cook bake
		Cheesecloth = Muslin, Muslin cloth
		*Chef's knife = Cook's knife, French knife, Gyuto | cut
		Cherry pitter = Olive pitter, Cherry stoner, Olive stoner
		Chestnut knife | cut
		Chilli grinder
		*China = Bone china, Fine china, Porcelain | eat
		Chinese cleaver = Cai dao, Chinese chef's knife | cut
		Chinois = Conical sieve | bake?
		Chip pan = Chip fryer | cook
		Chocolate fountain | power eat?
		Chocolate mould = Chocolate mold, Candy mold, Candy mould | bake?
		Chopper = Vegetable chopper, Food chopper, Onion chopper | power? cut
		*Chopping board = *Cutting board, Breadboard, Carving board
		Chopping mat
		Chopstick rest
		*Chopsticks | eat
		Citrus press = *Lemon squeezer, *Citrus squeezer, Lime squeezer, Orange squeezer, Lemon press, *Lemon juicer, *Citrus juicer | power? bake?
		Clay pot | cook
		*Cleaver = Meat cleaver | cut
		*Cling film = *Plastic wrap, *Saran wrap, Cling wrap, Food wrap | store bake?
		Cloth napkin
		*Coaster = Beer mat
		*Cocktail shaker = Shaker
		*Cocktail stick = *Toothpick | eat?
		Cocktail strainer
		Coffee canister = *Coffee jar, Coffee tin | store
		*Coffee cup = Espresso cup, Demitasse, Cappuccino cup | eat
		Coffee dripper = Pour-over coffee maker, Chemex, Coffee cone
		*Coffee filter = Filter paper, Coffee filter paper
		*Coffee grinder = Coffee mill, Burr grinder | power?
		*Coffee machine = *Coffee maker, Filter coffee machine, Drip coffee maker, Coffee brewer | power
		*Coffee mug | eat
		*Coffee pot
		Coffee scoop
		Coffee spoon = Demitasse spoon | eat
		Coffee tamper = Tamper
		*Colander = Pasta strainer
		Comal | cook
		Combi oven = Combination oven, Steam oven, Combination microwave | power cook bake
		Compost bin = Compost caddy, Food caddy, Food waste bin
		*Cookbook = *Recipe book, Cookery book | bake?
		*Cookie cutter = *Pastry cutter | cut bake
		*Cookie jar = *Biscuit tin, Biscuit barrel, *Cookie tin, Biscuit jar | store
		Cookie press = Biscuit press, Cookie gun | bake
		Cookie scoop | bake
		*Cooking pot | cook
		*Cooler = *Cool box, Ice chest, Esky | store
		*Cooling rack = *Wire rack, Cake rack, Baking rack | bake
		Copper pan | cook
		Corn holder = Corn cob holder, Corn skewer | eat
		Corn stripper = Corn zipper | cut
		Coupe glass = Champagne coupe, Champagne saucer | eat
		Couscoussier | cook
		Crab cracker = Lobster cracker, Claw cracker, Seafood cracker
		Crab fork = Lobster pick, Lobster fork, Seafood fork, Crab pick | eat
		Crab mallet
		Cream jug = Creamer | store?
		Crepe maker | power cook
		Crepe pan = Pancake pan | cook
		Crinkle cutter | cut
		Crock | cook? store
		*Crockery = *Dishes, Dinnerware, Dinner set, Dinner service | eat
		Cruet = Cruet set | store?
		*Cup | eat bake?
		*Cupcake case = *Cupcake liner, Muffin case, *Baking cup, Bun case, Muffin liner, Cake case, Cupcake wrapper | cook? bake
		Cupcake stand | bake?
		Custard cup | cook? eat?
		*Cutlery = *Silverware, Flatware, Cutlery set | cut? eat
		Cutlery tray = Silverware tray, Cutlery drawer, Cutlery holder
		Dallah
		Deba | cut
		*Decanter = Wine decanter, Whisky decanter | store? eat?
		*Deep fryer = Deep fat fryer, Fryer | power cook
		Dehydrator = Food dehydrator | power cook?
		*Dessert bowl = *Pudding bowl, *Ice cream bowl, Sundae dish, Sundae glass | eat
		*Dessert plate | eat
		*Dessert spoon | eat
		*Digital scales = Electronic scale | power bake
		*Dinner fork = Table fork | eat
		*Dinner plate | eat
		Dish | eat?
		Dish brush = Washing-up brush
		*Dish cloth = *Cloth, J-cloth, Dish rag, Cleaning cloth, Washcloth
		*Dish rack = *Drying rack, *Dish drainer, Draining rack, Plate rack, *Draining board
		*Dish soap = *Washing-up liquid, Dishwashing liquid, Dish detergent, Soap
		*Dishwasher | power
		Dishwasher tablet = Dishwasher pod, Dishwasher detergent
		Donabe | cook
		Dough hook | bake
		Dough scraper = Bench scraper, Pastry scraper, Bench knife | cut? bake
		Doughnut pan = Donut pan, Donut maker, Doughnut maker | power? cook bake
		Drinks dispenser = Beverage dispenser, Drink dispenser | store?
		Dumpling maker = Dumpling press
		*Dutch oven = Cocotte, French oven | cook bake?
		*Egg beater = Rotary whisk | bake?
		Egg box = *Egg carton, Egg tray, Egg rack | store
		Egg coddler | cook
		Egg cooker = Egg boiler | power cook
		*Egg cup | eat
		Egg piercer = Egg pricker
		*Egg poacher = Poaching pan, Egg poaching pan | cook
		Egg ring | cook?
		Egg separator | bake?
		*Egg slicer | cut
		Egg spoon | eat
		*Egg timer | power?
		Egg topper = Egg cracker, Egg scissors | cut
		*Electric can opener = Electric tin opener | power cut?
		*Electric grill = Electric griddle, *George Foreman grill, Health grill, Indoor grill, George Foreman, Contact grill | power cook
		Electric hob = Electric cooktop | power cook
		*Electric kettle | power cook?
		*Electric knife = Electric carving knife | power cut
		*Electric oven | power cook bake
		Electric pressure cooker = *Instant Pot | power cook
		Electric skillet = Electric frying pan | power cook
		Electric steamer | power cook
		Electric stove = Electric cooker, Electric range | power cook bake?
		*Espresso machine = Espresso maker, Cappuccino machine | power
		*Extractor fan = Extractor hood, Extractor, *Range hood, *Cooker hood, Exhaust hood, Vent hood, Stove hood, Hood | power
		Fan oven = Convection oven | power cook bake
		Fat separator = Gravy separator
		Fermentation crock = Pickle crock | store
		Filleting knife = Fillet knife, Fish filleting knife | cut
		Fire blanket
		*Fire extinguisher
		Fish kettle = Fish poacher | cook
		Fish knife | cut eat
		Fish scaler
		*Fish slice = Slotted spatula, Slotted turner, Fish spatula
		Flan tin = Tart tin, Tart pan, Quiche dish, Flan dish, Quiche pan, Quiche tin | cook bake
		Flour shaker = Sugar shaker, Flour dredger | bake store?
		Flour sifter = *Sifter | bake
		Fondue fork | eat
		Fondue set = Fondue pot | power? cook eat?
		*Food container = Storage container, Airtight container, *Plastic container | store eat?
		Food mill = Mouli
		*Food processor = Magimix, Cuisinart | power cut bake?
		Food warmer = Warming tray, Heat lamp, Hostess trolley | power
		*Fork | eat bake?
		*Freezer = Chest freezer | power store
		*Freezer bag = Food bag, Zip-lock bag, *Ziploc bag, Ziploc | store
		*Fruit basket | store
		*Fruit bowl | store eat?
		Fruit knife | cut
		Frying basket = Fryer basket, Chip basket | cook?
		*Frying pan = *Skillet, Frypan | cook
		*Funnel
		*Garlic crusher = *Garlic press | cut?
		Garlic peeler | cut?
		*Gas grill = Gas barbecue | cook
		Gas hob = Gas cooktop | cook
		*Gas oven | cook bake
		*Gas stove = *Gas cooker, Gas range | cook bake?
		Ginger grater | cut
		*Glass = *Drinking glass, *Water glass | eat
		Glassware | eat
		Goblet = Chalice | eat
		Grain mill = Flour mill, Quern | power? bake?
		Grape scissors | cut
		Grapefruit knife | cut
		Grapefruit spoon | cut? eat
		*Grater | cut bake?
		*Gravy boat = Sauce boat, *Gravy jug | store?
		Gravy ladle
		Griddle pan = *Griddle, Grill pan | power? cook
		*Grill = *Broiler, Oven grill | power? cook
		Grill pan rack = Broiler pan | cook?
		Grill press = Bacon press
		Grill rack = Broiler rack | cook?
		Halogen oven | power cook bake?
		*Hand mixer = *Electric whisk, Handheld mixer | power bake
		Hand towel
		Handi | cook
		Hangiri = Sushi oke
		Herb chopper = Mezzaluna, Hachoir | cut
		Herb scissors | cut
		Highball glass = Collins glass, Tall glass | eat
		*Hob = *Cooktop, Burner | power? cook
		Honey dipper = Honey spoon
		Honing steel = Sharpening steel, Honing rod, Knife steel
		Hot dog roller | power cook
		*Hot plate | power cook
		Hot water dispenser = Water boiler, Water heater | power
		Hurricane glass | eat
		*Ice bucket | store?
		Ice cream machine | power
		*Ice cream maker | power?
		*Ice cream scoop = Ice cream scooper
		Ice cream spoon = Sundae spoon, Parfait spoon | eat
		Ice crusher = Ice shaver, Snow cone machine | power?
		*Ice cube tray = *Ice tray, Ice cube mould, Ice cube mold | store?
		*Ice machine = *Ice maker | power
		*Ice pack = Ice block
		Ice pick
		Icebox | store
		Iced tea spoon = Soda spoon | eat
		Icing nozzle = Piping nozzle, Piping tip, Icing tip | bake
		Idli steamer = Idli maker | cook
		Immersion circulator = Sous vide machine, Sous vide cooker | power cook?
		Induction hob = Induction cooktop, Induction cooker, Induction stove | power cook
		*Jam jar = Jelly jar | eat? store
		Jam pan = Preserving pan, Maslin pan | cook
		*Jar = *Glass jar | eat? store
		Jar opener
		Jelly bag = Nut milk bag
		Jelly mould = Jello mold, Jelly mold, Jello mould | bake?
		Jigger = Spirit measure, Shot measure
		*Jug = *Pitcher, *Water jug, Water pitcher, Ewer, Juice jug | eat? store? bake?
		*Juice glass | eat
		*Juicer = Juice extractor, Juice maker, Juice machine | power?
		Julienne peeler | cut
		*Keg = Beer keg | store
		*Kettle = *Tea kettle | power? cook?
		*Kitchen roll = *Paper towel, *Kitchen towel
		*Kitchen roll holder = *Paper towel holder
		*Kitchen scales = *Kitchen scale, *Scales, *Weighing scales, *Food scale, *Scale, Cooking scale, Balance scale | power? bake
		*Kitchen shears = Poultry shears, Shears | cut bake?
		*Kitchen timer = *Timer, Cooking timer | power? bake?
		Kitchen torch = Cook's torch, Chef's torch, *Blowtorch, Butane torch | bake?
		*Knife = *Kitchen knife, Sharp knife, Cooking knife, Knives | cut eat? bake?
		*Knife block = Knife rack, Knife holder, Magnetic knife strip, Knife stand
		Knife rest = Cutlery rest
		*Knife set | cut eat?
		*Knife sharpener = Electric knife sharpener | power?
		*Ladle = *Soup ladle
		Lame = Bread lame, Bread scorer | cut bake
		*Lazy Susan
		Lemon reamer = Reamer, Citrus reamer | bake?
		*Lid = Pot lid, Pan lid, Saucepan lid
		*Lighter = Gas lighter, Kitchen lighter, Stove lighter
		Liqueur glass = Cordial glass, Sherry glass, Port glass | eat
		*Lunch box = Packed lunch box, Lunch bag, *Lunch pail | eat? store
		Madeleine pan = Madeleine tin | cook bake
		*Mandoline = Mandoline slicer, Mandolin slicer, Mandolin | cut
		Margarita glass | eat
		*Martini glass = *Cocktail glass | eat
		*Match = Matchstick
		*Measuring cup = Dry measuring cup | bake
		*Measuring jug = Measuring beaker, Pyrex jug | bake
		*Measuring spoon | bake
		Meat grinder = *Mincer, Meat mincer | power? cut?
		Meat slicer = Deli slicer, Food slicer, Bacon slicer | power? cut
		*Meat tenderizer = Meat mallet, Meat tenderiser, Steak hammer, Meat pounder, Tenderizer, Meat hammer
		*Meat thermometer | power?
		Melamine plate | eat
		*Melon baller = Melon scoop, Baller, Parisian scoop | cut?
		Mess kit = Mess tin | cook eat
		Metal spoon | eat
		Microplane | cut
		*Microwave = *Microwave oven | power cook bake?
		*Milk bottle | store eat?
		*Milk carton = Juice carton, Carton | store eat?
		Milk churn | store?
		Milk frother = Frother, Milk foamer | power?
		*Milk jug = Milk pitcher | store? eat?
		Milk pan = Milk pot | cook
		Milkshake maker = Milkshake machine | power
		*Mini fridge | power store
		*Mixer = *Electric mixer, Food mixer, Cake mixer | power bake
		*Mixing bowl | bake
		*Mixing spoon | bake?
		Moka pot = Bialetti
		Molcajete
		*Mortar and pestle = *Pestle and mortar, Pestle, Mortar
		*Mould = *Mold | cook? bake?
		Muddler = Cocktail muddler
		*Muffin tin = *Muffin pan, *Muffin tray, *Cupcake tin, *Cupcake pan, Cupcake tray, Bun tin | cook bake
		*Mug | eat bake?
		Mug tree = Mug rack, Mug holder
		Mug warmer = Cup warmer, Coffee warmer | power
		Multicooker | power cook
		Nakiri | cut
		*Napkin = *Serviette, Paper napkin
		*Napkin holder = Napkin dispenser
		Napkin ring
		*Non-stick pan | cook
		*Nutcracker
		Nutmeg grater | cut
		Oil bottle = Oil dispenser, Olive oil bottle, Oil pourer | store
		Oil sprayer = Oil mister | store?
		Omelette maker = Omelet maker | power cook
		Omelette pan = Omelet pan | cook
		*Oven = Wall oven, Built-in oven | power? cook bake
		*Oven glove = *Oven mitt, Oven mitten | bake
		*Oven rack = *Oven shelf | cook? bake?
		Oven thermometer | bake?
		Oyster knife = Shucker, Oyster shucker | cut
		Paella pan = Paellera | cook
		Palette knife = Offset spatula, Icing spatula, Cake spatula | bake
		*Pan | cook bake?
		Pan set = Set of pans | cook
		Pancake maker | power cook
		Panini press = *Sandwich press, Panini maker, Panini grill | power cook
		*Paper bag | store?
		*Paper cup = Disposable cup | eat
		Paper doily = Doily
		*Paper plate = Disposable plate | eat
		*Paring knife = Turning knife | cut
		*Pasta bowl | eat
		Pasta drying rack
		*Pasta fork = *Spaghetti spoon, Spaghetti server, Pasta spoon, Pasta server
		Pasta machine = *Pasta maker, Pasta roller | power? cut?
		Pasta measurer = Spaghetti measure
		Pasta pot = Pasta pan | cook
		Pastry blender | cut? bake
		*Pastry brush | bake
		Pastry mat = Silicone mat, Silicone baking mat, Baking mat, Silpat | cook? bake
		Pastry wheel = Pastry crimper, Ravioli cutter, Pie crimper, Pasta wheel | cut bake
		*Peeler = *Vegetable peeler, *Potato peeler, Swivel peeler, Y peeler, Carrot peeler | cut
		*Pepper mill = *Pepper grinder, Salt and pepper grinder | power?
		Pepper pot = *Pepper shaker | store?
		*Percolator = Coffee percolator | power?
		Pickle fork = Olive fork, Cornichon fork
		Pickle jar | store
		*Picnic basket = Picnic hamper, Hamper | store
		Pie bird = Pie funnel, Pie vent | bake
		*Pie dish = *Pie pan, *Pie tin, Pie plate, Pie tray | cook bake
		Pie iron = Jaffle iron | cook
		Pie maker | power cook bake
		Pie weights = Baking beans | bake
		Pilsner glass | eat
		Pineapple corer = Pineapple cutter, Pineapple slicer | cut
		*Piping bag = *Icing bag, *Pastry bag, Decorating bag, Icing gun, Icing syringe | bake
		*Pizza cutter = *Pizza wheel, *Pizza slicer | cut
		*Pizza oven | power? cook bake?
		Pizza peel = Pizza paddle, Pizza shovel | bake?
		*Pizza stone | cook bake
		Pizza tray = *Pizza pan | cook bake
		*Placemat = Table mat | eat?
		*Plastic bag = Carrier bag | store?
		*Plastic cup = Solo cup | eat
		Plastic fork | eat
		*Plastic knife | cut eat
		Plastic spoon | eat
		*Plate | eat
		*Platter = Serving platter, Meat plate | eat?
		Pod coffee machine = Coffee pod machine, *Nespresso machine, Nespresso, *Keurig | power
		*Popcorn maker = *Popcorn machine, Popcorn popper, Air popper | power cook
		Popsicle mold = Ice lolly mould, Popsicle mould, Ice pop mold, Ice lolly maker, Popsicle maker, Ice lolly mold
		*Pot | cook
		Pot filler
		*Pot holder = Pan holder, Pot grab
		Pot rack = Pan rack, Hanging pot rack
		Potato chipper = Chip cutter, French fry cutter, Chipper | cut
		*Potato masher = *Masher
		*Potato ricer = Ricer
		Potjie | cook
		Powder shaker = Chocolate shaker, Cocoa shaker | bake?
		*Pressure cooker | power? cook
		Protein shaker = Shaker bottle, Blender bottle | eat
		Pudding basin = Pudding mould, Pudding mold | cook bake?
		*Punch bowl | eat?
		Punch ladle
		Quesadilla maker = Taco maker | power cook
		Raclette grill | power cook
		*Ramekin = Souffle dish | cook eat? bake?
		Ravioli mould = Ravioli mold, Ravioli maker, Ravioli tray
		Recipe holder = Cookbook stand, Cookbook holder, Recipe box, Recipe stand
		Red wine glass | eat
		*Refrigerator = *Fridge, *Fridge freezer | power store
		Rice bowl | eat
		*Rice cooker | power cook
		Rice paddle = Rice spoon, Shamoji
		Ricotta basket = Cheese mould, Cheese mold
		Roasting rack | cook?
		*Roasting tin = *Roasting pan, Roasting tray, Roaster, Roasting dish, Roasting pot | cook bake?
		*Rolling pin | bake
		Rotisserie = Rotisserie oven, Spit, Rotisserie grill | power? cook
		*Rubber glove = Washing-up glove, Marigold, Dish glove, Glove
		*Rubber spatula = *Silicone spatula, Scraper, Spatula scraper | bake?
		*Salad bowl | eat?
		*Salad fork | eat
		Salad plate | eat
		Salad servers = Salad spoons
		*Salad spinner
		*Salad tongs
		Salamander = Salamander grill | power? cook
		Salt cellar = Salt pig, Salt box | store
		Salt mill = *Salt grinder | power?
		*Salt shaker = Salt pot, *Salt and pepper shaker | store?
		Samovar | power?
		*Sandwich bag | store
		*Sandwich maker = *Sandwich toaster, *Toastie maker, Breville, Jaffle maker, Toasted sandwich maker | power cook
		Santoku = Santoku knife | cut
		Sauce dish = Dipping bowl, Dip bowl, Soy sauce dish | eat?
		*Saucepan | cook
		*Saucer | eat?
		Saucier = Saucier pan, Chef's pan | cook
		*Sauté pan | cook
		*Scissors = *Kitchen scissors | cut
		*Scoop | bake?
		*Scourer = *Scouring pad, Scrubber, Pot scrubber, Pan scourer
		*Scrubbing brush = Scrub brush
		Serrated knife | cut
		*Serving bowl | eat?
		*Serving dish = *Serving plate | eat?
		Serving fork
		*Serving spoon | eat?
		Serving tongs
		*Serving tray = *Tray, *Tea tray, Dinner tray, Breakfast tray | eat? bake?
		Sharpening stone = Whetstone
		*Shot glass | eat
		*Sieve = *Strainer, Fine mesh sieve, Mesh strainer | bake
		Silicone mould = Silicone mold | cook? bake
		*Sink = *Kitchen sink
		Sink strainer = Plughole strainer
		Sizzle platter = Sizzler plate, Sizzler | cook? eat?
		*Skewer = Kebab skewer, Kebab stick | cook? eat? bake?
		Skimmer = Slotted ladle
		*Slotted spoon
		*Slow cooker = *Crock-Pot | power cook
		Slush machine = Slushie machine, Slushy machine, Slushie maker, Slushy maker | power
		Smoker = Food smoker, Meat smoker | power? cook
		Smoothie maker = *NutriBullet, Personal blender | power cut?
		Snail tongs = Escargot tongs
		*Soap dispenser | power?
		*SodaStream = Soda maker, Seltzer maker | power?
		*Soup bowl | eat
		Soup kettle | power? cook
		Soup maker | power cook
		Soup plate | eat
		*Soup pot = *Stockpot, *Stew pot | cook
		*Soup spoon = Chinese spoon | eat
		Soy milk maker | power
		*Spatula = *Turner, Pancake turner, Flipper, *Metal spatula, Burger flipper, Egg flipper | bake?
		*Spice grinder = Spice mill, Herb grinder | power?
		*Spice jar = Spice pot | store
		*Spice rack | store
		Spider = Spider strainer, Wire skimmer
		Spiralizer = Spiraliser, Vegetable spiralizer, Spiral slicer | power? cut
		Splatter guard = Splatter screen, Splash guard, Spatter guard
		Splayd | cut? eat
		*Sponge = Dish sponge, Washing-up sponge
		*Spoon | eat bake?
		Spoon rest = Spoon holder
		*Spork | cut? eat
		*Springform pan = *Springform tin, Springform cake tin | cook bake
		Squeeze bottle = Sauce bottle, Ketchup bottle | store
		*Stand mixer = *KitchenAid, KitchenAid mixer, Tabletop mixer, Standing mixer | power bake
		*Steak knife | cut eat
		*Steamer = *Food steamer, *Vegetable steamer, Steamer basket, *Steam cooker | power? cook
		*Steel wool = Wire wool, Brillo pad
		*Stick blender = *Hand blender, *Immersion blender, Handheld blender | power cut? bake?
		*Stove = *Cooker, Stovetop, *Range, Aga, Kitchen stove, Range cooker, Cooking range | power? cook bake?
		*Straw = *Drinking straw, Paper straw, *Plastic straw, Bendy straw | eat
		Strawberry huller = Tomato corer, Huller | cut
		*Sugar bowl = Sugar pot, Sugar jar | store
		Sugar spoon
		Sugar tongs = Ice tongs
		Sundae cup | eat
		Suribachi
		Sushi knife = Yanagiba, Sashimi knife | cut
		*Sushi mat = Sushi rolling mat, Bamboo mat, Makisu
		Swiss roll tin = Jelly roll pan | cook bake
		*Table knife = *Dinner knife | cut eat
		*Tablecloth
		*Tablespoon | eat bake?
		*Tagine = Tajine | cook eat?
		*Takeaway container = *Takeout box, Takeaway box, Doggy bag | eat? store
		Tamagoyaki pan = Makiyakinabe | cook
		Tandoor = Tandoori oven | cook
		*Tap = *Faucet, Kitchen tap, Kitchen faucet, *Mixer tap
		Tawa = Tava, Chapati pan | cook
		Tea bag squeezer
		*Tea caddy = Tea tin, Tea canister, Tea chest | store
		*Tea cosy = Tea cozy
		*Tea infuser = Tea ball, Tea egg, Infuser
		Tea maker | power?
		*Tea set = Tea service | eat
		*Tea strainer
		*Tea towel = *Dish towel, *Towel, Drying cloth
		Tea urn = Urn | power?
		*Teacup | eat
		*Teapot
		Teasmade | power
		*Teaspoon | eat bake?
		Teppanyaki grill = Teppan, Hibachi | power? cook
		Terrine = Terrine dish | cook
		*Thermometer = Food thermometer, Probe thermometer, Kitchen thermometer, Cooking thermometer | power? bake?
		Thermomix | power cut? cook
		*Thermos = *Flask, *Thermos flask, *Vacuum flask, Insulated bottle | eat? store
		*Tin can = *Tin, *Can | eat? store
		*Tin foil = *Aluminum foil, *Aluminium foil, Foil, Kitchen foil, Silver foil | cook? bake? store?
		*Toast rack | store?
		*Toaster | power cook
		*Toaster oven = Mini oven, Countertop oven | power cook bake
		Toasting fork | cook?
		Tofu press
		Tomato knife | cut
		*Tongs = Kitchen tongs, *Cooking tongs
		Tortilla maker | power cook
		Tortilla press
		Tortilla warmer
		Trash compactor = Garbage compactor | power
		*Travel mug = Travel cup, Thermos cup, Insulated mug, Reusable cup, Keep cup | eat store?
		*Trivet = Pot stand, Hot pad
		Trussing needle = Larding needle
		*Tupperware = Tupperware box, Tupperware container | store eat?
		Tureen = Soup tureen
		Turkey fryer | power? cook
		Utility knife | cut
		Vacuum sealer = Vacuum packer | power store?
		Vegetable brush = Potato brush, Mushroom brush
		*Vegetable knife = Usuba | cut
		Vegetable rack = Potato bin | store
		*Waffle maker = *Waffle iron, Electric waffle iron | power cook
		Warming drawer = Plate warmer | power
		Warming plate | power
		*Washing machine = Washer | power
		Washing-up bowl = Dishpan
		Waste disposal = *Garbage disposal, Garbage disposal unit, Waste disposal unit | power
		*Water bottle = Drinks bottle, Drinking bottle, Sports bottle | eat store
		*Water dispenser = *Water cooler | power? store?
		*Water filter = Brita filter, Water filter jug, Water purifier | store?
		*Wax paper = Waxed paper | bake? store?
		*Whisk = Hand whisk, Balloon whisk, Wire whisk, Egg whisk | bake
		*Whisky glass = *Whiskey glass, Rocks glass, Old fashioned glass, Lowball glass, *Tumbler | eat
		Whistling kettle = Stovetop kettle | cook?
		White wine glass | eat
		Wine aerator
		*Wine bottle | eat? store
		*Wine fridge = *Wine cooler, Wine refrigerator | power store
		*Wine glass | eat
		*Wine opener = *Corkscrew, Waiter's friend | power?
		Wine pourer
		*Wine rack | store
		*Wok | cook
		Wok spatula
		*Wooden spatula
		*Wooden spoon | bake?
		Yogurt maker = Yoghurt maker | power
		Yorkshire pudding tin = Yorkshire pudding tray, Popover pan | cook bake
		*Zester = *Lemon zester, Citrus zester | cut bake?
	`,
	wrong: [
		{ say: ["Table", "Chair", "Chairs", "Dining table", "Tables", "Dining chair", "Stool", "Stools", "Bar stool", "High chair", "Island", "Cupboard", "Cupboards", "Cabinet", "Cabinets", "Counter", "Countertop", "Worktop", "Drawer", "Drawers", "Shelf", "Shelves", "Pantry", "Larder", "Kitchen", "Dining room", "Window", "Door", "Floor", "Wall", "Breakfast bar", "Backsplash", "Splashback"], why: "That's furniture or part of the room." },
		{ say: ["Food", "Salt", "Pepper", "Salt and pepper", "Sugar", "Flour", "Butter", "Oil", "Olive oil", "Cooking oil", "Milk", "Egg", "Eggs", "Bread", "Water", "Spice", "Spices", "Herb", "Herbs", "Cheese", "Ketchup", "Sauce", "Coffee", "Tea", "Tea bag", "Soup", "Baking soda", "Baking powder", "Yeast", "Ice", "Juice", "Wine", "Beer", "Cake", "Pizza", "Fruit", "Vegetable", "Vegetables", "Meat", "Rice", "Pasta", "Vinegar", "Honey"], why: "That's food or an ingredient, not something you cook with." },
		{ say: ["Utensil", "Utensils", "Cooking utensil", "Cooking utensils", "Appliance", "Appliances", "Gadget", "Gadgets", "Cookware", "Bakeware", "Tableware", "Kitchenware", "Drinkware", "Equipment", "Pots and pans", "Tool", "Tools", "Cooking equipment", "Electrical appliance", "White goods", "Container", "Containers"], why: "That's a whole group of things. Name one." },
		{ say: ["Broom", "Mop", "Vacuum", "Vacuum cleaner", "Hoover", "Dustpan", "Dustpan and brush", "Duster", "Bucket", "Bleach", "Iron", "Ironing board", "Dryer", "Tumble dryer", "Cleaning spray", "Laundry basket"], why: "That's for housework, not for cooking or eating." },
		{ say: ["Le Creuset", "Tefal", "Smeg", "Bosch", "Dyson", "Ninja", "IKEA", "Samsung", "Philips", "OXO", "Whirlpool", "Kenwood", "Joseph Joseph", "Vitamix", "Hotpoint", "Delonghi", "Lodge", "Corelle"], why: "That's a brand. Name the thing." },
		{ say: ["Plastic", "Stainless steel", "Steel", "Cast iron", "Copper", "Wood", "Metal", "Silicone", "Ceramic"], why: "That's a material, not a thing." },
		{ say: ["Chef", "Cook", "Baker", "Waiter", "Waitress"], why: "That's a person." },
		{ say: ["Cooking", "Baking", "Frying", "Boiling", "Washing up", "Washing dishes", "Eating", "Roasting", "Grilling", "Cutting", "Mixing"], why: "That's something you do, not something you use." },
		{ say: ["Television", "TV", "Radio", "Clock", "Candle", "Vase", "Light", "Lamp", "Fan", "Radiator", "Boiler", "Curtain", "Curtains", "Rug", "Phone", "Smoke alarm", "Smoke detector", "Air conditioner", "Heater"], why: "That could be in any room, so it isn't a kitchen thing." },
		{ say: ["Hammer", "Pliers", "Drill", "Screwdriver", "Saw", "Wrench", "Spanner", "Axe"], why: "That's from the toolbox, not the kitchen." },
		{ say: ["Recipe", "Meal", "Dinner", "Lunch", "Breakfast"], why: "That's a recipe step or a dish, not a thing you use." },
	],
	apart: ["Place", "Stone", "Stole", "Tape", "Plaster", "Grape", "Glue", "Screw", "Toast", "Book", "Bed", "Sofa", "Shower", "Bath", "Toilet"],
	filler: ["kitchen"],
});
