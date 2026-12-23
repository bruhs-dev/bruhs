import { list } from "../list.ts";

// "seed" goes by how the kitchen sees it: cumin and fennel seeds are strictly dried fruits, but everyone calls them seeds.
// "mint" is the family Lamiaceae. "under" covers roots, rhizomes and bulbs. A plant used in more than one part, such as
// fennel or coriander, has "?" for each part and its seeds or leaves on a line of their own.
export default list({
	id: "spices",
	one: "herb or spice",
	source: [
		"https://en.wikipedia.org/wiki/List_of_culinary_herbs_and_spices",
		"https://en.wikipedia.org/wiki/Spice_mix",
		"https://en.wikipedia.org/wiki/Lamiaceae",
	],
	checked: "2026-12-22",
	facts: {
		seed: { ask: "herb or spice that comes from seeds", miss: "That one doesn't come from seeds." },
		leaf: { ask: "herb or spice that is a leaf", miss: "That one isn't a leaf." },
		mint: { ask: "herb or spice in the mint family", miss: "That one isn't in the mint family." },
		under: { ask: "herb or spice that grows underground, as a root or a bulb", miss: "That one doesn't grow underground." },
		mix: { ask: "herb or spice that is a mix of several", miss: "That one isn't a mix." },
		chili: { ask: "herb or spice made from chili peppers", miss: "That one isn't made from chili peppers." },
	},
	names: `
		Achiote = Annatto, Annatto seed | seed
		*Adobo seasoning = Adobo, Adobo powder | mix chili?
		Advieh | mix
		Ajwain = Carom, Carom seed, Ajowan, Bishop's weed, Omum | seed
		Aleppo pepper = Halaby pepper | chili
		Alexanders | leaf?
		All-purpose seasoning | mix chili?
		Alligator pepper | seed
		*Allspice = Jamaica pepper, Pimento, Myrtle pepper, Jamaican pepper
		Amchur = Mango powder, Amchoor
		Anardana = Pomegranate seed | seed
		Ancho chili = Ancho, Ancho chile powder, Ancho chili powder, Poblano | chili
		Angelica | leaf? seed? under?
		*Anise = *Aniseed, Anise seed | seed
		Anise hyssop = Licorice mint | leaf mint
		Aniseed myrtle | leaf
		Apple mint | leaf mint
		Apple pie spice | mix
		Aromat | mix
		Arrowroot | under
		Asafoetida = Hing, Asafetida | under?
		Avocado leaf | leaf
		Baharat = Seven spice, Lebanese seven spice, Arabic seven spice | mix
		Banana pepper | chili
		Barbecue seasoning = *Barbecue rub, BBQ rub, BBQ seasoning, Barbecue spice | mix chili?
		Barberry = Zereshk
		*Basil = *Sweet basil, Genovese basil | leaf mint
		*Bay leaf = *Bay, *Bay leaves, Bay laurel, Laurel leaf, Sweet bay | leaf
		Beau Monde seasoning | mix
		Bee balm = Bergamot, Monarda, Oswego tea | leaf mint
		Berbere | mix chili
		Bird's eye chili = Bird's eye chilli, *Thai chili, Bird eye chili, Thai chile | chili
		Biryani masala = Biryani spice | mix chili?
		Black cardamom | seed
		Black cumin = Shahi jeera, Kala jeera | seed
		Black garlic | under
		Black lime = Dried lime, Loomi
		Black mint = Huacatay | leaf
		Black mustard seed = Black mustard | seed
		*Black pepper = *Pepper, *Peppercorn, *Black peppercorn, *Cracked black pepper | seed?
		Black salt = Kala namak, Himalayan black salt
		Black sesame seed = Black sesame | seed
		Blackened seasoning = Blackening seasoning | mix chili?
		Boldo | leaf
		Bolivian coriander = Papalo, Quilquina | leaf
		Borage = Starflower | leaf
		*Bouillon powder = Stock powder, *Bouillon, Chicken bouillon, Bouillon cube, Stock cube | mix
		*Bouquet garni | mix leaf?
		Brown mustard seed = Brown mustard | seed
		Bumbu | mix chili?
		Burger seasoning | mix
		Bush tomato = Akudjura, Kutjera
		Butter chicken seasoning = Butter chicken masala | mix chili?
		*Cajun seasoning = *Cajun spice, *Cajun, Cajun spice mix, Cajun powder | mix chili?
		Calabrian chili = Calabrian chile, Peperoncino | chili
		California bay leaf = California bay laurel | leaf
		Caper
		*Caraway = *Caraway seed, Persian cumin | seed
		*Cardamom = Cardamon, Cardamom pod, Cardamom seed, Elaichi, Cardamum | seed
		Caribbean seasoning = Green seasoning | mix
		Carolina reaper | chili
		Cassia = Cassia bark, Chinese cinnamon
		Catnip | leaf mint
		*Cayenne pepper = *Cayenne, Red pepper, Cayenne powder | chili
		Celery leaf = Celery | leaf
		Celery powder
		*Celery salt | seed? mix?
		*Celery seed | seed
		Ceylon cinnamon = True cinnamon
		Chaat masala | mix chili?
		Chai spice = *Chai masala, Masala chai | mix
		*Chamomile = Camomile
		Chana masala = Chole masala | mix chili?
		*Chervil = French parsley | leaf
		Chicken salt | mix
		Chicken seasoning = Rotisserie seasoning, Roast chicken seasoning, Chicken spice | mix chili?
		Chicory = Chicory root | under? leaf?
		Chile de árbol = Arbol chili, Arbol | chili
		*Chili flakes = *Red pepper flakes, *Crushed red pepper, *Chilli flakes, *Crushed red pepper flakes, Crushed chillies, Chile flakes | chili
		Chili lime seasoning = Chili and lime | mix chili
		*Chili pepper = *Chili, *Chilli, Chile, Chilli pepper, *Red chili, Chile pepper, Chillies, Chilies, Red chilli, Hot pepper | chili
		*Chili powder = *Chilli powder, Chile powder, Mild chilli powder, Hot chilli powder | mix? chili
		Chimichurri = Chimichurri seasoning | mix chili?
		Chinese chive = *Garlic chive, Nira, Kuchai | leaf
		*Chipotle = *Chipotle powder, Chipotle chili, Chipotle chili powder, Chipotle pepper, Chipotle flakes | chili
		*Chive | leaf
		Chocolate mint | leaf mint
		*Cilantro = *Coriander leaf, Coriander leaves, Chinese parsley, Dhania | leaf
		*Cinnamon = *Cinnamon stick, Cinnamon powder, Cinnamon bark
		Cinnamon basil | leaf mint
		Cinnamon sugar | mix
		Clary sage = Clary | leaf mint
		*Clove
		*Coriander seed = Coriander powder | seed
		*Coriander | seed? leaf?
		Costmary | leaf
		Creole seasoning = Creole spice | mix chili?
		Cuban oregano = Indian borage, Mexican mint, Ajwain leaf, Spanish thyme, Broadleaf thyme | leaf mint
		Cubeb = Tailed pepper, Java pepper
		Culantro = Sawtooth coriander, Long coriander, Recao, Shado beni, Sawtooth herb | leaf
		*Cumin = *Cumin seed, Jeera, Comino | seed
		Curly parsley = Curly leaf parsley | leaf
		*Curry leaf = *Curry leaves, Kadi patta | leaf
		Curry plant | leaf
		*Curry powder = *Curry, Madras curry powder, Curry spice, Mild curry powder, Hot curry powder | mix chili?
		Dandelion | leaf? under?
		Dashi powder = Dashi, Hondashi | mix?
		Deggi mirch = Kashmiri chili, Kashmiri red chili, Kashmiri chili powder, Kashmiri mirch | chili
		*Dill = *Dill weed, Dill leaf | leaf seed?
		Dill seed | seed
		Dorrigo pepper | leaf?
		Dukkah = Duqqa, Dukka | mix
		Elderflower
		Elephant garlic | under
		Epazote = Mexican tea, Skunkweed | leaf
		Espelette pepper = Piment d'Espelette | chili
		*Everything bagel seasoning = Everything seasoning, Everything but the bagel seasoning, Bagel seasoning | mix
		*Fajita seasoning = Fajita mix, Fajita spice | mix chili?
		Fennel frond = Fennel leaf | leaf
		Fennel pollen
		*Fennel seed = Saunf | seed
		*Fennel | leaf? seed? under?
		*Fenugreek = Methi | seed? leaf?
		Fenugreek leaf = Kasuri methi, Methi leaf | leaf
		Fenugreek seed | seed
		Filé powder = Filé, Gumbo filé | leaf
		Fines herbes | mix leaf?
		Fingerroot = Krachai, Chinese keys | under
		Fish mint = Vietnamese fish mint | leaf
		Fish seasoning | mix chili?
		*Five-spice powder = *Five-spice, *Chinese five-spice, Chinese five-spice powder | mix
		*Flat-leaf parsley = *Italian parsley | leaf
		Fleur de sel
		French four spice = Quatre épices | mix
		*Fries seasoning = French fry seasoning, Fry seasoning, Chip seasoning, Chip spice | mix chili?
		Furikake | mix
		Galangal = Thai ginger, Galanga, Blue ginger | under
		*Garam masala | mix chili?
		*Garlic = Garlic flakes | under
		Garlic and herb seasoning = Garlic and herb | mix
		*Garlic pepper | mix under?
		*Garlic powder = *Garlic granules, Granulated garlic | under
		*Garlic salt | mix? under?
		Ghost pepper = Bhut jolokia, Ghost chili | chili
		*Ginger = Ginger powder, Root ginger, Ginger root | under
		*Gingerbread spice | mix
		Ginseng | under
		Gochugaru = Korean chili flakes, Korean chili powder, Korean red pepper flakes, Korean red pepper powder | chili
		Goda masala = Kaala masala | mix chili?
		Golpar = Persian hogweed | seed
		Grains of paradise = Melegueta pepper, Guinea pepper, Guinea grains | seed
		Grains of Selim = Uda, Kani pepper | seed?
		Greek seasoning = Gyro seasoning, Souvlaki seasoning | mix
		Green cardamom | seed
		*Green peppercorn = Green pepper
		Guajillo = Guajillo chili, Guajillo pepper | chili
		*Habanero = Habanero pepper, Habanero chili, Habanero powder | chili
		*Harissa = Harissa powder, Harissa spice | mix chili
		Hawaij | mix
		Herb salt = Herbamare | mix
		*Herbes de Provence | mix leaf?
		Hibiscus = Roselle
		*Himalayan salt = *Pink salt, *Himalayan pink salt, Pink Himalayan salt
		Hoja santa | leaf
		Holy basil = Tulsi, Tulasi | leaf mint
		Hops = Hop
		*Horseradish = Horseradish root, Horseradish powder | under
		Hungarian paprika = Sweet Hungarian paprika | chili
		Hyssop | leaf mint
		Indian bay leaf = Tej patta, Malabathrum, Tejpat | leaf
		*Italian seasoning = *Italian herbs, Italian herb mix, Tuscan seasoning, Italian mixed herbs | mix leaf?
		*Jalapeño = Jalapeño pepper, Jalapeño powder, Jalapeño chili | chili
		Jasmine
		*Jerk seasoning = *Jerk, *Jerk spice, Jamaican jerk seasoning, Caribbean jerk seasoning, Jamaican jerk | mix chili
		Jimbu | leaf
		*Juniper berry = *Juniper
		Kebab seasoning = Kebab spice, Shish kebab seasoning | mix chili?
		Khmeli suneli | mix
		Kokum
		*Kosher salt
		*Lavender = Culinary lavender, English lavender | mint leaf?
		*Lemon balm = Melissa | leaf mint
		Lemon basil | leaf mint
		*Lemon mint | leaf mint
		Lemon myrtle | leaf
		*Lemon pepper = Lemon and pepper, Lemon pepper seasoning | mix
		Lemon salt = Sour salt
		*Lemon thyme | leaf mint
		Lemon verbena = Vervain, Verbena | leaf
		*Lemon zest = Lemon peel
		*Lemongrass = Citronella | leaf?
		Lesser galangal = Kencur, Sand ginger, Aromatic ginger | under
		*Licorice = *Liquorice, Licorice root, Liquorice root | under
		Lime leaf = *Kaffir lime leaf, Kaffir lime leaves, Lime leaves, Makrut lime leaf, Kaffir lime, Makrut lime | leaf
		Long pepper = Pippali, Indian long pepper | seed?
		Lovage | leaf
		*Mace | seed?
		Mahleb = Mahlab, Mahlepi | seed
		Marigold
		*Marjoram = *Sweet marjoram, Knotted marjoram | leaf mint
		Masala | mix
		Mastic = Mastiha
		Meat masala = Kitchen king masala | mix chili?
		Merquén = Merken | mix chili
		Mexican oregano | leaf
		*Mint = Garden mint, Mint leaves, Mint leaf | leaf mint
		Mitmita | mix chili
		Mitsuba = Japanese parsley | leaf
		*Mixed herbs | mix leaf?
		*Mixed spice = Pudding spice | mix
		*Montreal steak seasoning = Montreal steak spice, *Steak seasoning, Steak spice, Montreal seasoning, Steak rub | mix chili?
		Moroccan seasoning = Moroccan spice | mix chili?
		Mrs. Dash = Dash seasoning | mix
		*~MSG = Ajinomoto, *Monosodium glutamate, Accent
		Mugwort | leaf
		*Mulling spice = *Mulled wine spice | mix
		*Mustard powder = *Dry mustard, English mustard powder, Mustard flour | seed
		*Mustard seed | seed
		*Mustard | seed leaf?
		Nasturtium | leaf?
		New Mexico chile = Hatch chile, Anaheim pepper, Hatch chili | chili
		Nigella seed = Nigella, Black seed, Kalonji, Onion seed, Black caraway, Charnushka | seed
		*Nutmeg | seed
		Nutritional yeast
		*Old Bay = *Old Bay seasoning, Crab seasoning, Seafood seasoning, Chesapeake Bay seasoning | mix chili?
		*Onion powder = Onion granules, *Onion, Onion flakes | under
		*Onion salt | mix? under?
		Orange peel = Orange zest
		*Oregano = Greek oregano, Wild marjoram | leaf mint
		Orris root = Orris | under
		Panch phoron = Bengali five spice, Panch phoran, Panch puran, Indian five spice | mix seed?
		Pandan = Pandan leaf, Screwpine leaf | leaf
		*Paprika = *Sweet paprika, Paprika powder, Hot paprika | chili
		Paracress = Toothache plant | leaf
		Parsley root | under
		*Parsley | leaf
		Pasilla = Pasilla chili | chili
		Pasta seasoning = Spaghetti seasoning | mix
		Pennyroyal | leaf mint
		*Peppermint | leaf mint
		*Pickling spice | mix
		Pineapple mint | leaf mint
		Pineapple sage | leaf mint
		*Pink peppercorn = Pink pepper, Peruvian pepper, Brazilian pepper
		*Piri piri = *Peri peri, Peri peri seasoning, Piri piri seasoning, African bird's eye chili, Peri peri salt | mix? chili
		Pizza seasoning = Pizza herbs | mix
		Podi = Gunpowder spice, Idli podi | mix chili
		*Poppy seed = Poppy, Khus khus | seed
		Pork seasoning = Pork rub, Rib rub | mix chili?
		Poultry seasoning | mix
		Pul biber = Turkish chili flakes, Turkish red pepper, Marash pepper, Maras pepper | chili
		*Pumpkin spice = *Pumpkin pie spice, Pumpkin pie seasoning | mix
		Purple basil = Red basil | leaf mint
		Purslane | leaf
		Radhuni = Wild celery seed | seed
		*Ranch seasoning = Ranch powder, Ranch | mix
		Ras el hanout | mix
		Red yeast rice = Red rice powder
		Rice paddy herb = Rau om | leaf
		*Rock salt
		*Rose petal = Rose
		*Rosemary | leaf mint
		Rue | leaf
		Safflower = Mexican saffron, Bastard saffron
		*Saffron = Saffron thread, Zafran, Kesar
		*Sage = Common sage, Garden sage, Rubbed sage | leaf mint
		Sage and onion | mix
		Saigon cinnamon = Vietnamese cinnamon
		Salad burnet = Burnet | leaf
		Salad seasoning = Salad herbs | mix
		*Salt = *Table salt, Iodized salt
		*Salt and pepper = Salt and pepper seasoning | mix
		Sambar powder = Sambar masala, Rasam powder | mix chili
		Sansho = Japanese pepper
		Sassafras | leaf? under?
		*Savory | leaf mint
		Sazón = Sazón seasoning, Sazón Goya | mix
		Scotch bonnet = Scotch bonnet pepper | chili
		*Sea salt = Maldon salt, Flaky sea salt
		*Seasoned salt = *Lawry's, Season salt, Seasoning salt, Lawry's seasoned salt, Season-All | mix chili?
		Serrano pepper = Serrano, Serrano chili | chili
		*Sesame seed = *Sesame, White sesame seed, Toasted sesame seed, Benne seed | seed
		*Shallot | under
		Shawarma seasoning = Shawarma spice | mix chili?
		Shichimi togarashi = Seven spice powder, Shichimi, Japanese seven spice, Togarashi, Nanami togarashi | mix chili
		Shiso = Perilla, Beefsteak plant, Korean perilla, Perilla leaf, Kkaennip | leaf mint
		Sichuan pepper = *Szechuan pepper, Sichuan peppercorn, Szechuan peppercorn, Szechwan pepper
		*Smoked paprika = *Spanish paprika, Pimentón, Smoked sweet paprika | chili
		*Smoked salt
		Society garlic
		*Sorrel = Common sorrel | leaf
		Southernwood | leaf
		*Spearmint = Common mint, Moroccan mint | leaf mint
		Speculaas spice | mix
		Spikenard | under
		Spring onion = Scallion, Green onion | leaf? under?
		*Star anise = Chinese star anise, Badian | seed?
		Strawberry gum | leaf
		Sumac = Sumach
		Summer savory | leaf mint
		Suya spice = Yaji, Suya pepper, Suya seasoning | mix chili
		Sweet cicely = Cicely | leaf seed?
		Sweet woodruff = Woodruff | leaf
		Tabil | mix
		*Taco seasoning = Taco mix, Taco spice, Mexican seasoning, Mexican spice mix, Tex-Mex seasoning, Burrito seasoning | mix chili
		*Tajín = Tajín seasoning | mix chili
		Tamarind
		*Tandoori masala = Tandoori spice, *Tandoori, Tandoori powder | mix chili
		*Tarragon = Estragon, French tarragon | leaf
		Tasmanian pepper = Mountain pepper, Tasmanian pepperberry, Pepperberry, Mountain pepperberry
		*Thai basil | leaf mint
		Thai seasoning = Thai seven spice, Thai spice | mix chili?
		*Thyme = Common thyme, Garden thyme, English thyme | leaf mint
		Tikka masala = Tikka spice, Tikka seasoning, Tikka | mix chili
		Tonka bean = Tonka | seed
		Tony Chachere's = Tony Chachere's Creole seasoning | mix chili
		Truffle salt
		*Turmeric = Haldi, Turmeric root | under
		Urfa biber = Urfa pepper, Isot pepper | chili
		Vadouvan | mix
		*Vanilla = *Vanilla bean, *Vanilla pod, Vanilla extract, Vanilla essence, Vanilla powder | seed?
		Vegeta = Vegetable seasoning, Vegetable bouillon powder | mix
		Vietnamese coriander = Rau ram, Vietnamese mint, Laksa leaf, Hot mint | leaf
		Vindaloo = Vindaloo paste, Vindaloo spice | mix chili
		Voatsiperifery
		*Wasabi = Wasabi powder, Japanese horseradish | under
		Water pepper | leaf
		Watercress | leaf
		Wattleseed | seed
		White mustard seed = Yellow mustard seed, White mustard, Yellow mustard | seed
		*White pepper = White peppercorn | seed?
		Wild garlic = Ramsons, Bear garlic, Bear's garlic | leaf
		Wild thyme = Creeping thyme | leaf mint
		Winter savory | leaf mint
		Wintergreen | leaf
		Wood avens = Avens | under
		Wormwood = Absinthe, Artemisia | leaf
		Yarrow | leaf
		Yerba buena | leaf mint
		Za'atar = Zatar | mix
		Zedoary = White turmeric | under
	`,
	filler: ["dried", "fresh", "ground", "whole", "minced", "freshly"],
	wrong: [
		{ say: ["Ketchup", "Mayonnaise", "Soy sauce", "Hot sauce", "Tabasco", "Sriracha", "Vinegar", "Barbecue sauce", "Worcestershire sauce", "Salsa", "Pesto", "Fish sauce", "Marmite"], why: "That's a sauce or a condiment." },
		{ say: ["Sugar", "Brown sugar", "Honey", "Stevia", "Maple syrup"], why: "That one is a sweetener." },
		{ say: ["Baking powder", "Baking soda", "Bicarbonate of soda", "Yeast", "Flour", "Cream of tartar", "Cornstarch", "Cornflour"], why: "That one is for baking, not for flavor." },
		{ say: ["Lettuce", "Spinach", "Cabbage", "Kale", "Carrot", "Tomato", "Bell pepper"], why: "That one is a vegetable." },
		{ say: ["Cocoa", "Cocoa powder", "Chocolate", "Coffee"], why: "That one isn't sold as a spice." },
		{ say: ["Olive oil", "Sesame oil", "Butter"], why: "That one is a fat for cooking." },
		{ say: ["McCormick", "Schwartz", "Goya"], why: "That's a brand. Name one of its spices." },
	],
});
