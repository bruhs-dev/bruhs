import { list } from "../list.ts";

export default list({
	id: "vegetables",
	one: "vegetable",
	source: [
		"https://en.wikipedia.org/wiki/List_of_vegetables",
		"https://en.wikipedia.org/wiki/Cruciferous_vegetables",
	],
	checked: "2026-12-22",
	facts: {
		underground: { ask: "vegetable that grows underground", miss: "That one grows above the ground." },
		leafy: { ask: "vegetable eaten for its leaves", miss: "That one isn't eaten for its leaves." },
		cabbage: { ask: "vegetable in the cabbage family", miss: "That one isn't in the cabbage family." },
		bean: { ask: "vegetable that is a bean, pea or lentil", miss: "That one isn't a bean, pea or lentil." },
		fruit: { ask: "vegetable that is really a fruit", miss: "That one isn't a fruit." },
	},
	names: `
		Acorn squash | fruit
		Adzuki bean = Azuki bean, Aduki bean, Red bean | bean fruit?
		Agretti = Monk's beard | leafy
		Alfalfa = Alfalfa sprout | leafy? bean?
		Amaranth = Callaloo, Amaranth leaves, Chinese spinach, Red spinach | leafy
		Armenian cucumber | fruit
		Arracacha | underground
		Arrowroot | underground
		*Artichoke = Globe artichoke, French artichoke
		Arugula = *Rocket, Roquette, Rucola, Salad rocket | leafy cabbage
		*Asparagus = Asparagus spear
		Asparagus bean = Yardlong bean, Snake bean, Long bean, Chinese long bean | bean fruit?
		*Aubergine = *Eggplant, Brinjal, Melongene | fruit
		Avocado | fruit
		Baby aubergine = Baby eggplant | fruit
		Baby bok choy | leafy cabbage
		Baby carrot | underground
		Baby corn = Baby sweetcorn | fruit?
		Baby plum tomato = Grape tomato | fruit
		Baby potato | underground
		Baby spinach | leafy
		Baby turnip | underground cabbage
		*Baked bean | bean
		Bamboo shoot | underground?
		Banana flower = Banana blossom
		Banana pepper = Yellow wax pepper | fruit
		*Bean | bean fruit?
		Beansprout = *Bean sprouts, Mung bean sprout | bean?
		Beef tomato = Beefsteak tomato | fruit
		Beet greens = Beetroot leaves, Beet leaves | leafy
		*Beetroot = *Beet | underground
		Belgian endive = Witlof, Chicon | leafy
		Bell pepper = Sweet pepper, *Pepper, Capsicum | fruit
		Bird's eye chilli = Thai chili, Bird's eye chili, Bird eye chilli | fruit
		Bitter melon = Bitter gourd, Karela, Balsam pear | fruit
		Black bean = Turtle bean, Black turtle bean | bean
		Black lentil = Beluga lentil | bean
		Black radish | underground cabbage
		Black salsify = Scorzonera | underground
		Black-eyed pea = Black-eyed bean, Cowpea | bean
		*Bok choy = *Pak choi, Pak choy, Bok choi, Pok choi | leafy cabbage
		Borlotti bean = Cranberry bean, Borlotti, Roman bean | bean
		Bottle gourd = Calabash, Lauki, Opo squash | fruit
		Breadfruit | fruit
		Broad bean = Fava bean, Fava, Faba bean, Field bean | bean
		Broadleaf arrowhead = Arrowhead, Wapato | underground
		Broccoflower = Green cauliflower | cabbage
		*Broccoli = Calabrese | cabbage
		Broccolini = Tenderstem broccoli, Tenderstem, Baby broccoli | cabbage
		Brown lentil | bean
		Brown onion = Yellow onion | underground?
		*Brussels sprout = *Sprout, Brussel sprout | leafy? cabbage
		Burdock = Burdock root, Gobo | underground
		Butter bean = *Lima bean | bean
		Butterhead lettuce = Butter lettuce, Bibb lettuce, Boston lettuce, Butterhead | leafy
		*Butternut squash = Butternut, Butternut pumpkin | fruit
		Button mushroom = White mushroom
		*Cabbage | leafy cabbage
		Calabaza = West Indian pumpkin | fruit
		Camas | underground
		Cannellini bean = Cannellini | bean
		Caper
		Caper berry | fruit
		Cardoon | leafy?
		Carlin pea = Maple pea, Black pea | bean
		Carolina reaper | fruit
		*Carrot | underground
		Cassava = Yuca, Manioc, Tapioca root | underground
		*Cauliflower | cabbage
		Cavolo nero = Black kale, Tuscan kale, Lacinato kale, Dinosaur kale, Dino kale | leafy cabbage
		Cayenne pepper = Cayenne | fruit
		Celeriac = Celery root, Turnip-rooted celery | underground?
		*Celery | leafy?
		Celtuce = Stem lettuce | leafy?
		Chanterelle = Chanterelle mushroom
		*Chard = *Swiss chard, Silverbeet, Rainbow chard, Leaf beet | leafy
		Chaya = Tree spinach | leafy
		Chayote = Choko, Christophene, Cho cho, Mirliton | fruit
		*Cherry tomato | fruit
		Chestnut mushroom = Cremini mushroom, Cremini, Baby bella
		*Chickpea = Garbanzo bean, Garbanzo | bean
		Chickweed | leafy
		Chicory = Witloof | leafy
		Chicory root | underground
		*Chili pepper = *Chilli, Chili, Chile, Chile pepper, Hot pepper, Chilli pepper | fruit
		Chinese artichoke = Crosne | underground
		Chinese broccoli = Gai lan, Kai-lan, Chinese kale | leafy cabbage
		Chinese yam = Nagaimo | underground
		Chives = Chive | leafy
		Choy sum = Yu choy, Choi sum | leafy cabbage
		Collard greens = Collard | leafy cabbage
		Corn salad = Lamb's lettuce, Mâche | leafy
		*Courgette = *Zucchini, Baby marrow | fruit
		Courgette flower = Squash blossom, Zucchini flower
		Cress = Garden cress, Mustard cress | leafy cabbage
		Crookneck squash = Yellow squash | fruit
		Crown prince squash | fruit
		Cucamelon = Mouse melon | fruit
		*Cucumber | fruit
		*Curly kale | leafy cabbage
		Cush-cush yam | underground
		Daikon = Mooli, White radish, Japanese radish, Daikon radish | underground cabbage
		Dandelion = Dandelion greens, Dandelion leaves | leafy
		Daylily
		Delicata squash = Delicata | fruit
		Drumstick = Moringa pod | fruit
		Dulse | leafy?
		Edamame = Edamame bean | bean
		Elephant garlic | underground
		Endive = Frisée, Curly endive | leafy
		Enoki mushroom = Enoki
		Escarole | leafy
		Fat hen = Lamb's quarters | leafy
		*Fennel = Florence fennel, Fennel bulb, Finocchio
		Fiddlehead = Fiddlehead fern
		Field mushroom
		Flageolet bean = Flageolet | bean
		Galangal | underground
		Garland chrysanthemum = Chrysanthemum greens, Shungiku, Tong ho | leafy
		*Garlic | underground
		Garlic chives = Chinese chives | leafy
		Garlic scape
		Gem squash | fruit
		*Gherkin = Pickle, Cornichon, Pickled cucumber | fruit
		Ghost pepper = Bhut jolokia, Naga pepper | fruit
		*Ginger = Ginger root, Root ginger | underground
		Golden beetroot = Golden beet | underground
		Good King Henry | leafy
		Gourd | fruit
		Great northern bean | bean
		*Green bean = *French bean, String bean, Snap bean, Haricot vert, Dwarf bean | bean fruit?
		Green cabbage | leafy cabbage
		Green chilli = Green chili | fruit
		Green leaf lettuce = Leaf lettuce, Loose leaf lettuce | leafy
		Green lentil | bean
		Green papaya | fruit
		Green pepper = Green bell pepper, Green capsicum | fruit
		Green tomato | fruit
		Guar = Guar bean, Cluster bean | bean fruit?
		Habanero = Habanero pepper | fruit
		Hamburg parsley = Parsley root, Root parsley | underground
		Haricot bean = Navy bean, Haricot, Boston bean | bean
		Heart of palm = Palm heart, Hearts of palm
		Heirloom tomato | fruit
		Helda bean = Flat bean, Romano bean | bean fruit?
		Hop shoot
		Horse gram | bean
		Horseradish | underground cabbage
		Hubbard squash | fruit
		Hyacinth bean = Lablab bean, Dolichos bean | bean
		*Iceberg lettuce = *Iceberg, Crisphead lettuce | leafy
		Ivy gourd = Tindora | fruit
		Jackfruit | fruit
		*Jalapeño = Jalapeño pepper | fruit
		January King = January King cabbage | leafy cabbage
		*Jerusalem artichoke = Sunchoke, Sunroot | underground
		Jicama = Yam bean, Mexican turnip | underground
		Jumbie bean | bean
		Kabocha = Kabocha squash, Japanese pumpkin | fruit
		*Kale = Borecole | leafy cabbage
		Kalette = Flower sprout | leafy cabbage
		Kelp = Kombu | leafy?
		*Kidney bean = Red kidney bean | bean
		King oyster mushroom
		Kohlrabi = German turnip | cabbage
		Komatsuna = Mustard spinach, Japanese mustard spinach | leafy cabbage
		Konjac = Konjac root | underground
		Korean radish | underground cabbage
		Land cress = American cress | leafy cabbage
		*Leek | leafy? underground?
		Lemongrass
		*Lentil | bean
		*Lettuce | leafy
		Little gem = Little gem lettuce, Gem lettuce, Baby gem | leafy
		Lollo rosso = Lollo rossa, Lollo bionda | leafy
		Lotus root | underground?
		Luffa = Loofah, Ridge gourd, Sponge gourd | fruit
		Lupin bean = Lupin, Lupini bean | bean
		Maca = Maca root | underground cabbage
		Maitake = Hen of the woods
		Malabar spinach = Vine spinach | leafy
		Malanga = Yautia | underground
		Marrow = Vegetable marrow | fruit
		Marrowfat pea = Mushy pea | bean
		Mashua | underground
		Mesclun | leafy
		Mibuna | leafy cabbage
		Miner's lettuce = Winter purslane | leafy
		Mizuna | leafy cabbage
		Molokhia = Jute mallow, Jute leaves, Mulukhiyah | leafy
		Morel = Morel mushroom
		Moringa = Drumstick leaves | leafy
		Moth bean | bean
		Mung bean = Moong bean, Green gram, Moong dal | bean
		*Mushroom
		Mustard greens = Mustard leaf, Gai choy, Chinese mustard, Leaf mustard | leafy cabbage
		Napa cabbage = Chinese cabbage, Chinese leaf, Chinese leaves, Napa, Wombok | leafy cabbage
		Nettle = Stinging nettle | leafy
		New potato | underground
		New Zealand spinach = Warrigal greens | leafy
		Nopal = Cactus paddle, Cactus pad, Prickly pear pad
		Nori = Laver | leafy?
		Oak leaf lettuce = Oakleaf | leafy
		Oca = New Zealand yam | underground
		*Okra = Lady's finger, Ladyfinger, Bhindi, Gumbo | fruit
		Olive | fruit
		*Onion | underground?
		Orache | leafy
		Orange pepper = Orange bell pepper | fruit
		Oyster mushroom
		Padron pepper = Padrón | fruit
		*Parsnip | underground
		Pattypan squash = Pattypan | fruit
		*Pea = *Garden pea, Green pea, English pea | bean
		Pea shoot | leafy bean?
		Peanut = Groundnut, Monkey nut | bean? underground fruit?
		Pearl onion = Baby onion, Pickling onion, Silverskin onion | underground?
		Pepperoncini = Friggitello | fruit
		Perilla = Shiso | leafy
		Perpetual spinach = Spinach beet | leafy
		Persian cucumber | fruit
		Petit pois | bean
		Pigeon pea = Gungo pea, Toor dal, Red gram | bean
		Pignut | underground
		Pimento = Pimiento, Cherry pepper | fruit
		Pink bean | bean
		Pinto bean | bean
		Plantain | fruit
		Plum tomato = Roma tomato | fruit
		Poblano = Poblano pepper | fruit
		Pointed cabbage = Sweetheart cabbage, Hispi cabbage, Hispi, Conehead cabbage | leafy cabbage
		Pointed gourd = Parwal | fruit
		Porcini mushroom = Porcini, Cep, Penny bun
		Portobello mushroom = Portobello, Portabella
		Portuguese cabbage = Portuguese kale | leafy cabbage
		*Potato = Spud | underground
		Prairie turnip = Breadroot | underground
		*Pumpkin | fruit
		Puntarelle | leafy
		Purple carrot | underground
		Purple cauliflower | cabbage
		Purple potato | underground
		Purple sprouting broccoli = Sprouting broccoli | cabbage
		Purple sweet potato | underground
		Purslane | leafy
		Puy lentil = French lentil | bean
		Radicchio = Red chicory, Italian chicory | leafy
		*Radish | underground cabbage
		Ramps = Wild leek, Ramp | leafy underground?
		Rapini = Broccoli rabe, Broccoli raab, Cime di rapa | leafy cabbage
		*Red cabbage = Purple cabbage | leafy cabbage
		Red chilli = Red chili | fruit
		Red kale | leafy cabbage
		Red kuri squash = Onion squash, Uchiki kuri | fruit
		Red leaf lettuce | leafy
		Red lentil = Masoor dal, Masoor | bean
		Red onion | underground?
		Red pepper = Red bell pepper, Red capsicum | fruit
		Red potato | underground
		*Rhubarb
		Rice bean | bean
		Romaine lettuce = *Romaine, *Cos lettuce, Cos | leafy
		Romanesco = Romanesco broccoli, Romanesco cauliflower, Roman cauliflower | cabbage
		Romano pepper = Ramiro pepper, Pointed pepper | fruit
		Round lettuce | leafy
		Runner bean = Scarlet runner bean | bean fruit?
		Russian kale = Red Russian kale | leafy cabbage
		Salsify = Oyster plant | underground
		Samphire = Marsh samphire, Sea asparagus, Glasswort, Sea bean, Salicornia | leafy?
		Savoy cabbage = Savoy | leafy cabbage
		Scotch bonnet = Scotch bonnet pepper | fruit
		Sea beet | leafy
		Sea kale | leafy cabbage
		Sea lettuce | leafy?
		Seaweed | leafy?
		Serrano pepper = Serrano | fruit
		Shallot = Eschalot, Banana shallot | underground?
		Shiitake mushroom = Shiitake
		Shishito pepper = Shishito | fruit
		Skirret | underground
		Snake gourd | fruit
		Snow pea = *Mangetout | bean fruit?
		Sorrel | leafy
		*Soybean = Soya bean, Soya | bean
		Spaghetti squash | fruit
		*Spinach | leafy
		Split pea = Yellow split pea, Green split pea | bean
		Spring greens = Greens | leafy cabbage
		Spring onion = Scallion, Green onion, Salad onion, Welsh onion | underground? leafy?
		*Squash = Summer squash | fruit
		Sugar beet | underground
		Sugar snap pea = *Sugar snap, Snap pea, Sugar pea | bean fruit?
		Sun-dried tomato | fruit
		Swede = Rutabaga, Swedish turnip, Yellow turnip, Neep | underground cabbage
		Sweet onion = Vidalia onion, Vidalia | underground?
		*Sweet potato = Kumara | underground
		Sweet potato leaf = Sweet potato leaves | leafy
		*Sweetcorn = *Corn, *Corn on the cob, Maize | fruit?
		Taro = Dasheen, Eddo, Cocoyam, Taro root | underground
		Taro leaf = Taro leaves | leafy
		Tatsoi | leafy cabbage
		Tepary bean | bean
		Thai eggplant = Thai aubergine, Pea aubergine | fruit
		Tigernut = Chufa | underground
		Tinda = Apple gourd | fruit
		Tomatillo | fruit
		*Tomato | fruit
		Treviso | leafy
		Truffle | underground
		Turmeric = Turmeric root | underground
		*Turnip = White turnip | underground cabbage
		Turnip greens = Turnip tops | leafy cabbage
		Ube = Purple yam | underground
		Ulluco | underground
		Urad bean = Black gram, Urad dal, Urad | bean
		Velvet bean | bean
		Vine leaf = Grape leaf, Vine leaves, Grape leaves | leafy
		Vine tomato | fruit
		Wakame | leafy?
		Wasabi | underground? cabbage
		Water chestnut | underground
		Water spinach = Morning glory, Kangkong, Ong choy | leafy
		*Watercress | leafy cabbage
		Watermelon radish | underground cabbage
		Wax bean = Yellow bean, Yellow wax bean | bean fruit?
		White asparagus
		White bean | bean
		White cabbage | leafy cabbage
		White onion | underground?
		Wild garlic = Ramsons, Bear's garlic, Bear garlic | leafy underground?
		Wild rocket | leafy cabbage
		Winged bean | bean fruit?
		Winter melon = Ash gourd, Wax gourd, Winter gourd | fruit
		Winter squash | fruit
		Wood ear mushroom = Wood ear
		Yacon | underground
		*Yam | underground
		Yellow courgette = Yellow zucchini | fruit
		Yellow lentil | bean
		Yellow pepper = Yellow bell pepper, Yellow capsicum | fruit
	`,
	wrong: [
		{ say: ["Basil", "Parsley", "Coriander", "Cilantro", "Mint", "Thyme", "Rosemary", "Sage", "Oregano", "Dill", "Tarragon", "Bay leaf", "Marjoram"], why: "That one is a herb." },
		{ say: ["Maris Piper", "King Edward", "Russet", "Yukon Gold", "Jersey Royal", "Charlotte potato", "Desiree"], why: "That's a kind of potato." },
		{ say: ["Apple", "Banana", "Orange", "Strawberry", "Grape", "Watermelon", "Mango", "Lemon"], why: "That one is eaten as a fruit." },
		{ say: ["Rice", "Wheat", "Oats", "Barley", "Quinoa", "Rye"], why: "That one is a grain." },
		{ say: ["Tofu", "Chips", "French fries", "Crisps", "Coleslaw", "Kimchi", "Sauerkraut", "Hummus", "Ketchup", "Mashed potato"], why: "That one is made from vegetables." },
		{ say: ["Legume", "Pulse", "Root vegetable", "Salad", "Brassica", "Tuber"], why: "That's a whole group of vegetables. Name one." },
	],
});
