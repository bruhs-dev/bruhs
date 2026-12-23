import { list } from "../list.ts";

// "alcohol" is "?" for drinks poured both ways, such as punch and cider. "mixed" counts anything Wikipedia lists as
// a cocktail, tall mixed drinks among them. "caffeine" is "?" where only a trace, a splash of cola or some recipes have it.
// "milk" covers cream too, and is "?" where it is optional or made from a plant. "soda" is about soft drinks, so beer
// and sparkling wine have none, and plain sparkling water and energy drinks are "?".
export default list({
	id: "drinks",
	one: "drink",
	source: [
		"https://en.wikipedia.org/wiki/List_of_drinks",
		"https://en.wikipedia.org/wiki/List_of_IBA_official_cocktails",
		"https://en.wikipedia.org/wiki/List_of_cocktails",
		"https://en.wikipedia.org/wiki/List_of_hot_drinks",
		"https://en.wikipedia.org/wiki/List_of_liqueurs",
		"https://en.wikipedia.org/wiki/List_of_soft_drink_flavors",
		"https://en.wikipedia.org/wiki/Caffeinated_drink",
	],
	checked: "2026-12-22",
	facts: {
		alcohol: { ask: "drink with alcohol in it", miss: "That one has no alcohol in it." },
		hot: { ask: "drink that is usually served hot", miss: "That one isn't usually served hot." },
		soda: { ask: "drink that is a soda, or fizzy soft drink", miss: "That one isn't a soda." },
		mixed: { ask: "drink that is a cocktail", miss: "That one isn't a cocktail." },
		caffeine: { ask: "drink with caffeine in it", miss: "That one has no caffeine in it." },
		milk: { ask: "drink made with milk or cream", miss: "That one isn't made with milk or cream." },
	},
	names: `
		*7 Up = Seven Up | soda
		*A&W = *A&W Root Beer | soda caffeine?
		Aam panna
		*Absinthe | alcohol
		*Absolut = Absolut vodka | alcohol
		Acai smoothie | milk?
		Advocaat | alcohol milk?
		Agua fresca = Aguas frescas
		Aguapanela
		Airmail | alcohol mixed
		Alabama slammer | alcohol mixed
		Albariño | alcohol
		Alcohol-free wine = Non-alcoholic wine | alcohol?
		Alcopop = WKD, Bacardi Breezer, Breezer | alcohol
		*Ale | alcohol
		Almdudler | soda
		*Almond milk | milk?
		Aloe vera juice = Aloe vera drink
		Amaretto = Disaronno | alcohol
		*Amaretto sour | alcohol mixed
		Amaro | alcohol
		Amarula | alcohol milk
		Amber ale | alcohol
		*Americano = Long black, Caffè Americano | hot caffeine alcohol? mixed?
		Amstel | alcohol
		Angel face | alcohol mixed
		Angry Orchard | alcohol
		Anisette | alcohol
		*Aperol spritz | alcohol mixed
		Aperol | alcohol
		Apfelschorle = Apple spritzer | soda?
		Apple brandy = Applejack | alcohol
		*Apple juice
		Apple soda | soda
		*Appletini = *Apple martini | alcohol mixed
		Appletiser | soda
		Aquafina
		Aquavit = Akvavit | alcohol
		Arak = Arrack | alcohol
		Archers | alcohol
		AriZona = Arizona Iced Tea, Arizona tea | caffeine?
		Armagnac | alcohol
		*Arnold Palmer | caffeine
		Asahi | alcohol
		Assam = Assam tea | hot caffeine
		Asti = Asti Spumante | alcohol
		Atole | hot milk?
		Aviation | alcohol mixed
		Ayran = Doogh, Chaas | milk
		*B-52 | alcohol mixed milk caffeine?
		Baby formula = Formula | milk?
		Baby Guinness | alcohol mixed milk caffeine?
		Babyccino | hot milk
		Babycham | alcohol
		*Bacardi | alcohol mixed?
		Bahama mama | alcohol mixed
		Baijiu = Moutai, Maotai | alcohol
		*Baileys = *Irish cream, *Baileys Irish Cream | alcohol milk caffeine?
		Baileys coffee | hot alcohol mixed? caffeine milk
		Baileys hot chocolate | hot alcohol mixed? caffeine? milk
		Baja Blast = Mountain Dew Baja Blast | soda caffeine
		Banana milkshake = Banana shake | milk
		Bandung = Rose milk | milk
		Bang = Bang Energy | soda? caffeine
		Barbera | alcohol
		Barley tea = Mugicha | hot?
		Barley water = Lemon barley water, Robinsons Barley Water
		Barley wine | alcohol
		Barolo | alcohol
		Barq's = Barq's Root Beer | soda caffeine
		Batanga | alcohol mixed caffeine
		Bay breeze | alcohol mixed
		Beamish | alcohol
		Beaujolais = Beaujolais nouveau | alcohol
		Becherovka | alcohol
		*Beck's | alcohol
		Bee's knees | alcohol mixed
		Beefeater | alcohol
		*Beer = *Pint, Bier, Cerveza, Draft beer, Draught beer | alcohol
		Beet juice = Beetroot juice
		Bell's | alcohol
		*Bellini | alcohol mixed
		Belvedere | alcohol
		Between the sheets | alcohol mixed
		Bicerin | hot caffeine milk
		Big Red | soda caffeine
		Bijou | alcohol mixed
		Birch beer | soda
		Birch sap = Birch water
		*Bitter = Best bitter | alcohol
		Bitter lemon = Schweppes Bitter Lemon | soda
		Bitters = Angostura bitters | alcohol
		Black and tan | alcohol mixed
		*Black Russian | alcohol mixed caffeine
		*Black tea | hot caffeine
		Black velvet | alcohol mixed
		Blonde ale | alcohol
		Blood and Sand | alcohol mixed
		Bloody Maria | alcohol mixed
		*Bloody Mary | alcohol mixed
		Blue blazer | hot alcohol mixed
		Blue Hawaii | alcohol mixed
		Blue Hawaiian | alcohol mixed
		*Blue Lagoon | alcohol mixed
		*Blue Moon | alcohol
		Blueberry juice
		Bobby Burns | alcohol mixed
		Bock = Doppelbock | alcohol
		BodyArmor
		Boilermaker | alcohol mixed
		*Bombay Sapphire | alcohol
		*Bordeaux = Claret | alcohol
		Boulevardier | alcohol mixed
		*Bourbon = Bourbon whiskey, Tennessee whiskey | alcohol
		Bournvita | hot? milk?
		Bovril = Beef tea | hot
		Bramble | alcohol mixed
		*Brandy Alexander = Alexander | alcohol mixed milk
		Brandy crusta | alcohol mixed
		Brandy old fashioned | alcohol mixed
		Brandy sour | alcohol mixed
		*Brandy | alcohol
		Breakfast martini | alcohol mixed
		Breast milk = Mother's milk | milk
		Bronx | alcohol mixed
		Brooklyn | alcohol mixed
		*Broth = Bone broth, Bouillon | hot
		Brown ale = *Newcastle Brown Ale | alcohol
		Brown sugar milk tea = Brown sugar boba | caffeine milk
		*Bubble tea = *Boba, *Boba tea, Pearl milk tea, Boba milk tea, Tapioca tea | caffeine? milk?
		*Buck's fizz | alcohol mixed
		*Bud Light | alcohol
		*Budweiser = *Bud | alcohol
		Bulletproof coffee = Butter coffee | hot caffeine milk?
		Burgundy | alcohol
		Busch Light = Busch | alcohol
		Bushwacker | alcohol mixed milk caffeine?
		Butter tea = Tibetan butter tea, Po cha | hot caffeine milk?
		*Buttermilk | milk
		Buttery nipple | alcohol mixed milk
		Bénédictine | alcohol
		*Cabernet Sauvignon = *Cabernet, Cab Sauv | alcohol
		Cachaça | alcohol
		Cactus Cooler | soda
		Caesar = Bloody Caesar | alcohol mixed
		*Café au lait = Café con leche | hot caffeine milk
		Café crema | hot caffeine
		Caipirinha | alcohol mixed
		Caipiroska | alcohol mixed
		Calpico = Calpis | milk
		Calvados | alcohol
		Campari spritz | alcohol mixed
		Campari | alcohol
		Canadian Club | alcohol
		Canchánchara | alcohol mixed
		*Cappuccino | hot caffeine milk
		*Capri-Sun
		*Captain Morgan | alcohol
		Caramel latte | hot caffeine milk
		*Caramel macchiato | hot? caffeine milk
		Cardinale | alcohol mixed
		Carling | alcohol
		*Carlsberg | alcohol
		Carménère | alcohol
		Carolans | alcohol milk
		*Carrot juice
		Casamigos | alcohol
		Cashew milk = Hazelnut milk | milk?
		Casino | alcohol mixed
		Cava | alcohol
		Celsius | soda? caffeine
		Ceylon tea = Ceylon | hot caffeine
		Chablis | alcohol
		*Chai = *Masala chai, *Chai tea | hot caffeine milk
		*Chai latte = Chai tea latte, Dirty chai | hot caffeine milk
		Chambord | alcohol
		*Chamomile tea = Camomile tea, *Chamomile | hot
		*Champagne = Champers, Dom Pérignon, Moët, Veuve Clicquot | alcohol
		*Champagne cocktail | alcohol mixed
		Champagne cola = Kola Champagne | soda caffeine?
		Champurrado | hot milk? caffeine?
		Chang | alcohol
		*Chardonnay | alcohol
		Chartreuse = Green Chartreuse, Yellow Chartreuse | alcohol
		Chartreuse swizzle | alcohol mixed
		Cheeky Vimto | alcohol mixed
		Cheerwine | soda caffeine
		Chenin blanc | alcohol
		Cherry 7 Up | soda
		Cherry brandy = Cherry Heering | alcohol
		*Cherry Coke = Coca-Cola Cherry, *Cherry cola, Cherry Pepsi | soda caffeine
		*Cherry juice = Tart cherry juice
		Cherry soda | soda
		Cherryade | soda
		Chi-chi | alcohol mixed
		Chianti | alcohol
		Chicha = Chicha morada | alcohol?
		Chicory coffee | hot caffeine?
		Chimay | alcohol
		Chinotto | soda
		Chivas Regal | alcohol
		Chocolate martini | alcohol mixed milk?
		*Chocolate milk | milk caffeine?
		*Chocolate milkshake = *Chocolate shake | milk caffeine?
		Châteauneuf-du-Pape | alcohol
		*Cider = *Apple cider | alcohol?
		Cinnamon tea | hot
		Cinzano | alcohol
		Ciroc | alcohol
		Clamato
		Clover club | alcohol mixed
		Club-Mate | soda caffeine
		Cobra | alcohol
		Coca tea = Mate de coca | hot
		*Cocktail = Mixed drink | alcohol mixed
		*Coconut milk | milk?
		Coconut water
		*Coffee = *Black coffee, Joe, Java, *Filter coffee, Drip coffee | hot caffeine milk?
		Coffee milk | milk caffeine
		Coffee milkshake | milk caffeine
		*Cognac | alcohol
		Cointreau | alcohol
		*Coke = *Coca-Cola, Classic Coke, Coca-Cola Classic | soda caffeine
		*Coke Zero = Coca-Cola Zero, Coke Zero Sugar, Coca-Cola Zero Sugar | soda caffeine
		*Cola | soda caffeine
		*Cold brew = *Cold brew coffee, Nitro cold brew | caffeine
		*Coors Light = Coors | alcohol
		Coquito | alcohol milk?
		*Corona = Corona Extra | alcohol
		Corpse reviver | alcohol mixed
		Cortado = Gibraltar, Piccolo latte, Piccolo | hot caffeine milk
		*Cosmopolitan = *Cosmo | alcohol mixed
		Courvoisier | alcohol
		*Craft beer | alcohol
		*Cranberry juice
		*Cream soda = Vanilla soda | soda caffeine?
		Crown Royal | alcohol
		*Crush = Orange Crush | soda
		Crystal Light
		Crystal Pepsi | soda caffeine?
		Crème de banane = Banana liqueur | alcohol
		Crème de cacao | alcohol
		Crème de cassis | alcohol
		Crème de menthe | alcohol
		Crème de violette | alcohol
		Cuban coffee = Cafecito, Café cubano | hot caffeine
		Curaçao = Blue curaçao | alcohol
		Cynar | alcohol
		Côtes du Rhône | alcohol
		*Daiquiri = Banana daiquiri | alcohol mixed
		Dalgona coffee = Whipped coffee | caffeine milk
		Damson gin | alcohol
		Dandelion and burdock | soda
		Dandelion tea | hot
		Dandelion wine | alcohol
		Darjeeling = Darjeeling tea | hot caffeine
		*Dark 'n' stormy = Dark and stormy | alcohol mixed
		Dasani
		Death in the Afternoon | alcohol mixed
		*Decaf = *Decaf coffee, Decaffeinated coffee | hot caffeine? milk?
		Desperados | alcohol
		Dessert wine = Sauternes | alcohol
		Diet 7 Up | soda
		*Diet Coke = Coca-Cola Light, Coke Light | soda caffeine
		Diet Dr Pepper | soda caffeine
		Diet Mountain Dew | soda caffeine
		*Diet Pepsi | soda caffeine
		Diet soda = Diet cola, Diet pop | soda caffeine?
		Diet Sprite = Sprite Zero | soda
		*Dirty martini | alcohol mixed
		Dirty Shirley | alcohol mixed
		Dirty soda | soda caffeine? milk?
		Don Julio | alcohol
		Dos Equis | alcohol
		Dr Brown's = Cel-Ray | soda caffeine?
		*Dr Pepper = Doctor Pepper | soda caffeine
		Drambuie | alcohol
		Drinking yogurt = *Yogurt drink, Yoghurt drink, Yop | milk
		Dubonnet | alcohol
		Duvel | alcohol
		*Earl Grey = *Earl Grey tea | hot caffeine
		Echinacea tea | hot
		Egg coffee | hot? caffeine milk?
		Egg cream | soda? milk
		*Eggnog | alcohol? milk mixed?
		El Diablo | alcohol mixed
		El Presidente | alcohol mixed
		Elderberry wine | alcohol
		Elderflower cordial = Elderflower pressé, Elderflower
		Electric lemonade | alcohol mixed
		*Energy drink | soda? caffeine
		*English breakfast tea = *English breakfast, *Breakfast tea, Irish breakfast tea | hot caffeine milk?
		*Espresso = Espresso shot, Double espresso, Doppio | hot caffeine
		*Espresso martini = Vodka espresso | alcohol mixed caffeine
		Evian
		Falooda | milk
		Famous Grouse = The Famous Grouse | alcohol
		*Fanta Orange = Orange Fanta | soda
		Fanta Strawberry = Strawberry Fanta | soda
		*Fanta | soda
		Faygo | soda caffeine?
		Fennel tea | hot
		Fernandito = Fernet con Coca | alcohol mixed caffeine
		Fernet = Fernet-Branca | alcohol
		Fiji Water = Fiji
		Fireball = Fireball whisky | alcohol
		Fish house punch | alcohol mixed
		Five Alive
		Five-hour Energy = 5-hour Energy | caffeine
		Fizz | alcohol mixed
		Flaming Dr Pepper | alcohol mixed
		*Flat white | hot caffeine milk
		Flavored water = Flavoured water, Vitamin Water
		Flirtini | alcohol mixed
		Flor de Caña | alcohol
		*Foster's = Foster's Lager | alcohol
		Four Loko | alcohol caffeine?
		Frangelico | alcohol
		*Frappuccino = Starbucks Frappuccino | caffeine? milk
		Frappé = Coffee frappé | caffeine? milk?
		*French 75 | alcohol mixed
		French martini | alcohol mixed
		Fresca | soda
		Frozen hot chocolate | milk caffeine?
		Frozen lemonade
		Fruit punch = *Hawaiian Punch
		Fruit Shoot
		*Fuzzy navel | alcohol mixed
		Galliano | alcohol
		Garibaldi | alcohol mixed
		*Gatorade
		Gavi | alcohol
		Genmaicha = Brown rice tea | hot caffeine
		Gewürztraminer | alcohol
		Gibson | alcohol mixed
		Gimlet = Gin gimlet, Vodka gimlet | alcohol mixed
		*Gin = London dry gin | alcohol
		Gin and juice | alcohol mixed
		*Gin and tonic = ~G&T | alcohol mixed
		Gin basil smash = Basil smash | alcohol mixed
		*Gin fizz = Sloe gin fizz | alcohol mixed
		Gin rickey = Rickey | alcohol mixed
		Gin sour | alcohol mixed
		*Ginger ale = *Canada Dry, Schweppes Ginger Ale, Dry ginger, Vernors | soda
		*Ginger beer = Bundaberg, Bundaberg ginger beer | soda alcohol?
		Ginger shot
		*Ginger tea = Lemon and ginger tea | hot
		Ginger wine | alcohol
		Gingerbread latte | hot caffeine milk
		Ginseng tea | hot
		Glenfiddich | alcohol
		Glenlivet = The Glenlivet | alcohol
		Goat's milk = Goat milk | milk
		Godfather | alcohol mixed
		Godmother | alcohol mixed
		Golden ale | alcohol
		Golden dream | alcohol mixed milk
		Goldschläger | alcohol
		Gordon's = Gordon's gin | alcohol
		Grand Marnier | alcohol
		*Grape juice = White grape juice, Welch's
		*Grape soda = Grape Fanta, Fanta Grape, Grape pop | soda
		*Grapefruit juice
		Grappa | alcohol
		Grasshopper | alcohol mixed milk
		Green tea shot | alcohol mixed
		*Green tea | hot caffeine
		Grenache = Garnacha | alcohol
		*Grey Goose | alcohol
		Greyhound | alcohol mixed
		Grog | hot? alcohol mixed?
		Grüner Veltliner | alcohol
		Guaraná = Guaraná Antarctica | soda caffeine
		Guava juice
		*Guinness | alcohol
		Gunpowder tea | hot caffeine
		Hanky panky | alcohol mixed
		*Hard cider = Scrumpy | alcohol
		*Hard lemonade = Mike's Hard Lemonade, Hooch | alcohol
		*Hard seltzer = *White Claw, Truly | alcohol
		Harvey Wallbanger | alcohol mixed
		Havana Club | alcohol
		*Heineken | alcohol
		Hemingway special = Hemingway daiquiri | alcohol mixed
		Hemp milk | milk?
		Hendrick's | alcohol
		*Hennessy | alcohol
		*Herbal tea = Tisane, Fruit tea | hot
		Hibiscus tea = Hibiscus, Agua de Jamaica, Karkade, Sorrel | hot?
		Hobgoblin | alcohol
		Hoegaarden | alcohol
		Hojicha | hot caffeine
		Home brew | alcohol
		*Horchata = Orchata | milk?
		Horlicks = Malted milk, Malted | hot? milk
		Horse's neck | alcohol mixed
		*Hot apple cider = Mulled cider, *Hot cider, Spiced cider, Wassail | hot alcohol?
		Hot buttered rum | hot alcohol mixed
		*Hot chocolate = *Cocoa, *Hot cocoa, Drinking chocolate | hot caffeine? milk?
		Hot lemon = Hot lemonade, Honey and lemon, Lemsip | hot
		Hot milk = *Warm milk, Steamed milk | hot milk
		*Hot toddy = Toddy | hot alcohol mixed
		Hot Vimto | hot
		*Hot water = Hot water with lemon | hot
		Hpnotiq | alcohol
		Hugo spritz = Hugo | alcohol mixed
		*Hurricane | alcohol mixed
		IBA Tiki | alcohol mixed
		Ice wine = Eiswein | alcohol
		Iced Americano | caffeine
		Iced cappuccino = Iced capp | caffeine milk
		*Iced coffee = Cold coffee | caffeine milk?
		*Iced latte | caffeine milk
		Iced matcha latte | caffeine milk
		Iced mocha | caffeine milk
		*Iced tea = *Ice tea | caffeine
		Illegal | alcohol mixed
		Inca Kola | soda caffeine
		India pale ale = *~IPA, Hazy IPA | alcohol
		Innocent smoothie
		*Instant coffee = *Nescafé, Folgers | hot caffeine milk?
		*Irish coffee | hot alcohol mixed caffeine milk
		Irish mule | alcohol mixed
		Irish slammer = Irish car bomb | alcohol mixed milk
		Irish whiskey | alcohol
		Irn-Bru | soda caffeine
		Italian soda | soda
		J2O
		*Jack and Coke = *Whiskey and Coke, Bourbon and Coke | alcohol mixed caffeine
		*Jack Daniel's = Jack | alcohol
		Jack Rose | alcohol mixed
		Jaljeera
		*Jameson | alcohol
		Japanese slipper | alcohol mixed
		Jarritos = Mexican soda | soda caffeine?
		*Jasmine tea | hot caffeine
		*Jell-O shot = Jelly shot | alcohol mixed?
		Jenever = Genever | alcohol
		*Jim Beam | alcohol
		John Collins | alcohol mixed
		John Smith's | alcohol
		*Johnnie Walker | alcohol
		Jolt Cola = Jolt | soda caffeine
		Jones Soda | soda caffeine?
		*Jose Cuervo | alcohol
		*Juice = *Fruit juice
		*Juice box
		Jungle bird | alcohol mixed
		*Jägerbomb | alcohol mixed caffeine
		*Jägermeister = Jäger | alcohol
		*Kahlúa = *Coffee liqueur, Tia Maria | alcohol caffeine
		Kalimotxo = Calimocho | alcohol mixed caffeine
		*Kamikaze | alcohol mixed
		Kava
		Kefir | milk alcohol?
		Kingfisher | alcohol
		Kir royale = Kir royal | alcohol mixed
		Kir | alcohol mixed
		Kirin | alcohol
		Kirsch = Kirschwasser | alcohol
		*Kombucha | alcohol? caffeine? soda?
		*Kool-Aid
		Kopparberg | alcohol
		Kraken | alcohol
		Kronenbourg | alcohol
		Kumis = Koumiss | milk alcohol
		Kvass | alcohol?
		Kümmel | alcohol
		La Croix | soda?
		Labatt = Labatt Blue | alcohol
		Lactose-free milk = Lactaid | milk
		Lady Grey = Lady Grey tea | hot caffeine
		*Lager | alcohol
		Lambic = Kriek | alcohol
		Lambrini | alcohol
		Lambrusco | alcohol
		Laphroaig | alcohol
		Lapsang souchong | hot caffeine
		Lassi = Mango lassi, Sweet lassi | milk
		Last word | alcohol mixed
		*Latte = *Caffè latte, Café latte, Coffee latte | hot caffeine milk
		Latte macchiato | hot caffeine milk
		Lavender tea | hot
		Leffe | alcohol
		Lemon drop = Lemon drop martini | alcohol mixed
		*Lemon juice
		Lemon tea | hot? caffeine
		Lemon water = Water with lemon
		*Lemon-lime soda = Lemon and lime, Lemon-lime | soda
		*Lemonade | soda?
		Lemongrass tea | hot
		Licor 43 | alcohol
		Licorice tea | hot
		Licuado = Batido | milk?
		Liebfraumilch = Blue Nun | alcohol
		*Light beer = Lite beer | alcohol
		Lillet | alcohol
		Lilt | soda
		Limca | soda
		Lime cordial = Rose's lime cordial
		*Lime juice
		Lime rickey | alcohol? mixed? soda?
		*Limeade = Cherry limeade | soda?
		Limoncello spritz | alcohol mixed
		Limoncello | alcohol
		Lipton = Lipton Ice Tea | hot? caffeine
		*Liqueur | alcohol
		Liquid IV
		*Liquor = *Spirits, Hard liquor | alcohol
		London Pride | alcohol
		*Long Island iced tea = Long Island | alcohol mixed caffeine?
		*Lucozade = Lucozade Energy | soda? caffeine?
		Lungo | hot caffeine
		Lychee juice
		Lychee martini | alcohol mixed
		Lynchburg lemonade | alcohol mixed
		Macallan = The Macallan | alcohol
		*Macchiato = Espresso macchiato, Caffè macchiato | hot caffeine milk
		Madeira = Madeira wine | alcohol
		Madras | alcohol mixed
		Madri | alcohol
		Magners = Bulmers | alcohol
		*Mai Tai | alcohol mixed
		Maker's Mark | alcohol
		Makgeolli | alcohol
		*Malbec | alcohol
		*Malibu = *Coconut rum, Malibu rum | alcohol
		Malt liquor | alcohol
		Malta | soda
		Malört | alcohol
		Mango juice
		Mango smoothie | milk?
		*Manhattan | alcohol mixed
		Maraschino liqueur = Maraschino | alcohol
		*Margarita = Frozen margarita, Marg | alcohol mixed
		Marsala = Marsala wine | alcohol
		Martinez | alcohol mixed
		*Martini = *Dry martini, Gin martini, Vodka martini | alcohol mixed
		Mary Pickford | alcohol mixed
		*Matcha = Matcha tea | hot? caffeine
		*Matcha latte | hot? caffeine milk
		Mazagran | caffeine
		*Mead = Honey wine | alcohol
		Mello Yello | soda caffeine
		*Merlot | alcohol
		Metaxa | alcohol
		Mezcal | alcohol
		Michelada | alcohol mixed
		Michelob = Michelob Ultra | alcohol
		Midori sour | alcohol mixed
		Midori | alcohol
		Mild | alcohol
		*Milk = Cow's milk, *Whole milk, Skim milk, Skimmed milk, Semi-skimmed milk, 2% milk | milk
		Milk tea = Hong Kong milk tea | hot? caffeine milk
		*Milkshake = *Shake, Thick shake | milk
		*Miller Lite = Miller, Miller High Life | alcohol
		Milo | hot? milk? caffeine?
		*Mimosa | alcohol mixed
		*Mineral water = *Bottled water, Spring water
		Mint chocolate chip milkshake | milk caffeine?
		*Mint julep = Julep | alcohol mixed
		Mint lemonade = Limonana
		Mint milkshake = Shamrock Shake | milk
		Minute Maid
		Mio
		Mirto | alcohol
		Missionary's downfall | alcohol mixed
		*Mocha = *Caffè mocha, Mochaccino, Café mocha, White mocha | hot caffeine milk
		*Mocktail = Virgin cocktail | mixed?
		Modelo = Modelo Especial, Negra Modelo | alcohol
		*Mojito | alcohol mixed
		Molson = Molson Canadian | alcohol
		Monkey gland | alcohol mixed
		*Monster = *Monster Energy | soda? caffeine
		Montepulciano | alcohol
		*Moonshine = Poitín, Poteen, Everclear | alcohol
		Moretti = Birra Moretti | alcohol
		Moscato = Muscat | alcohol
		*Moscow mule | alcohol mixed
		*Mountain Dew = Mtn Dew, Dew, Mountain Dew Code Red, Code Red | soda caffeine
		Moxie | soda caffeine
		Mr. Pibb = Pibb Xtra | soda caffeine
		*Mudslide | alcohol mixed caffeine milk
		Mug Root Beer = Mug | soda
		*Mulled wine = Glühwein, Glogg, Vin chaud | hot alcohol mixed?
		Murphy's | alcohol
		Muscadet | alcohol
		Mushroom coffee | hot caffeine
		Naked and famous | alcohol mixed
		Natural Light = Natty Light | alcohol
		Nebbiolo | alcohol
		Negroni sbagliato = Sbagliato | alcohol mixed
		*Negroni | alcohol mixed
		Nestea | caffeine
		Nettle tea | hot
		New York sour | alcohol mixed
		Nimbu pani = Shikanjvi
		Nocino | alcohol
		*Non-alcoholic beer = Alcohol-free beer, Near beer | alcohol?
		Noni juice
		*Oat milk = Oatly | milk?
		*Oat milk latte = Oat latte | hot caffeine milk?
		Old Cuban | alcohol mixed
		*Old fashioned | alcohol mixed
		Old pal | alcohol mixed
		Olipop = Poppi, Prebiotic soda | soda caffeine?
		Oolong = Oolong tea | hot caffeine
		Orange drink = Orange squash
		*Orange juice = ~OJ
		Orange pekoe | hot caffeine
		*Orange soda = Orange pop | soda caffeine?
		Orange wine | alcohol
		*Orangeade | soda?
		Orangina | soda
		Oreo milkshake = Oreo shake | milk caffeine?
		Ouzo | alcohol
		Ovaltine | hot? milk?
		Pabst Blue Ribbon = ~PBR | alcohol
		Painkiller | alcohol mixed
		*Pale ale | alcohol
		Palm wine | alcohol
		Paloma | alcohol mixed
		Paper plane | alcohol mixed
		Paradise | alcohol mixed
		Passion fruit juice
		Passion fruit martini = Porn star martini | alcohol mixed
		Passoã | alcohol
		Pastis = Pernod, Ricard | alcohol
		*Patrón | alcohol
		Peach brandy | alcohol
		*Peach iced tea = Peach ice tea, Peach tea | caffeine
		Peach juice = Peach nectar
		Peach soda | soda
		Peanut butter milkshake | milk
		Peanut butter smoothie | milk?
		Peanut punch | milk
		Pear juice = Pear nectar
		Pedialyte = Electrolyte drink
		Pegu club | alcohol mixed
		Penicillin | alcohol mixed
		*Peppermint tea = *Mint tea | hot caffeine?
		*Pepsi = *Pepsi-Cola | soda caffeine
		*Pepsi Max = Pepsi Zero Sugar, Pepsi Zero | soda caffeine
		*Peroni | alcohol
		*Perrier | soda?
		Perry = Pear cider | alcohol
		Pickle juice
		Pickleback | alcohol mixed?
		Picpoul | alcohol
		Pilsner = Pils, Pilsner Urquell | alcohol
		*Pimm's cup = Pimm's and lemonade | alcohol mixed
		Pimm's | alcohol
		Pineapple Fanta = Fanta Pineapple | soda
		*Pineapple juice
		Pineapple soda | soda
		Pink gin | alcohol mixed?
		Pink lady | alcohol mixed
		*Pink lemonade | soda?
		Pink squirrel | alcohol mixed milk
		*Pinot grigio = Pinot gris | alcohol
		*Pinot noir | alcohol
		Pinotage | alcohol
		Pisco punch | alcohol mixed
		Pisco sour | alcohol mixed
		Pisco | alcohol
		Piscola | alcohol mixed caffeine
		*Piña colada | alcohol mixed milk?
		*Planter's punch | alcohol mixed
		Plum wine = Umeshu | alcohol
		Pocari Sweat
		Pomegranate juice = Pom Wonderful
		Ponche crema = Rompope | alcohol milk
		*Port = Port wine | alcohol
		Porter | alcohol
		Porto flip = Flip | alcohol mixed
		Posset | hot alcohol? milk
		Postum = Barley coffee | hot
		*Powerade
		Prime = Prime Hydration | caffeine?
		Primitivo | alcohol
		Propel
		*Prosecco | alcohol
		Protein shake | milk?
		Prune juice
		Pu-erh = Pu-erh tea, Pu'er | hot caffeine
		Pulque | alcohol
		*Pumpkin spice latte = ~PSL | hot caffeine milk
		*Punch | alcohol?
		Pálinka | alcohol
		Rabo de galo | alcohol mixed
		Rakija = Rakia, Raki, Rakı | alcohol
		Ramos gin fizz = Ramos fizz | alcohol mixed milk
		Ramune | soda
		Ranch water | alcohol mixed
		Raspberry leaf tea | hot
		Raw milk | milk
		RC Cola = Royal Crown Cola | soda caffeine
		Real ale | alcohol
		Red ale = Irish red ale | alcohol
		*Red Bull | soda? caffeine
		Red eye | hot caffeine
		Red Stripe | alcohol
		*Red wine | alcohol
		Relentless | soda? caffeine
		Remember the Maine | alcohol mixed
		Retsina | alcohol
		*Ribena = Blackcurrant squash, Blackcurrant juice, Blackcurrant cordial
		Rice milk | milk?
		Rice wine | alcohol
		*Riesling | alcohol
		*Rioja | alcohol
		Ristretto | hot caffeine
		Rivella | soda milk?
		Rob Roy | alcohol mixed
		*Rockstar = Rockstar Energy | soda? caffeine
		Rooibos = Rooibos tea, Red bush tea, Redbush | hot
		*Root beer float = *Coke float, *Ice cream float, Ice cream soda, Float | soda? milk caffeine?
		*Root beer | soda caffeine?
		Rose water
		Rosehip tea | hot
		Rossini | alcohol mixed
		*Rosé = *Rosé wine, Pink wine, Blush wine | alcohol
		Roy Rogers | mixed? soda? caffeine
		*Rum = White rum, Dark rum, Light rum, Golden rum | alcohol
		*Rum and Coke = *Cuba libre | alcohol mixed caffeine
		Rum old fashioned | alcohol mixed
		Rum punch | alcohol mixed
		Rum runner | alcohol mixed
		Rum swizzle | alcohol mixed
		RumChata | alcohol milk
		Rumple Minze | alcohol
		Russian spring punch | alcohol mixed
		*Rusty nail | alcohol mixed
		Rye whiskey = Rye | alcohol
		Rémy Martin | alcohol
		Saison = Farmhouse ale | alcohol
		*Sake = Nihonshu | alcohol hot?
		Sake bomb | alcohol mixed
		Saketini | alcohol mixed
		Salep = Sahlep, Sahlab | hot milk
		Salty dog | alcohol mixed
		Sambuca | alcohol
		*Samuel Adams = Sam Adams | alcohol
		San Miguel | alcohol
		San Pellegrino Limonata = Limonata | soda
		San Pellegrino | soda?
		Sancerre | alcohol
		Sangiovese | alcohol
		*Sangria | alcohol mixed?
		Sapporo | alcohol
		Sarsaparilla | soda
		*Sauvignon blanc | alcohol
		Sazerac | alcohol mixed
		Schnapps = Peach schnapps, Peppermint schnapps, Schnaps | alcohol
		*Schweppes | soda
		*Scotch = *Scotch whisky, Single malt, Single malt whisky, Malt whisky, Blended whisky | alcohol
		*Scotch and soda = Whiskey soda, *Highball, Whisky and soda, Whiskey highball | alcohol mixed
		*Screwdriver = *Vodka and orange, Vodka orange | alcohol mixed
		Sea breeze | alcohol mixed
		Sencha | hot caffeine
		Senna tea | hot
		Seven and Seven = 7 and 7 | alcohol mixed
		*Sex on the beach | alcohol mixed
		*Shandy = Radler, Lager shandy, Lager top | alcohol mixed?
		Sharbat = Sherbet
		Sheridan's | alcohol milk caffeine
		*Sherry = Fino, Cream sherry | alcohol
		Sherry cobbler = Cobbler | alcohol mixed
		*Shiraz = Syrah | alcohol
		*Shirley Temple | mixed? soda?
		Shochu | alcohol
		Shrub | alcohol?
		*Sidecar | alcohol mixed
		Sierra Mist = Starry | soda
		Sikhye
		*Singapore sling | alcohol mixed
		Singha | alcohol
		Slice | soda
		Slim-Fast | milk?
		Sling | alcohol mixed
		Slippery nipple | alcohol mixed milk
		Slivovitz = Plum brandy | alcohol
		Sloe gin | alcohol
		*Slushie = *Slush, Slushy, Slush Puppie, Slurpee, *Icee | soda?
		*Smirnoff Ice | alcohol
		*Smirnoff | alcohol
		Smoking bishop | hot alcohol mixed?
		*Smoothie = *Fruit smoothie, Green smoothie | milk?
		Snakebite = Snakebite and black | alcohol mixed
		*Snapple | caffeine?
		*Snowball | alcohol mixed milk?
		Soave | alcohol
		*Soda = *Pop, *Soft drink, *Fizzy drink, *Soda pop, Fizzy pop, Carbonated drink | soda caffeine?
		Soju | alcohol
		Sour beer = Gose | alcohol
		Sour | alcohol mixed
		Sourz | alcohol
		*Southern Comfort | alcohol
		Southside | alcohol mixed
		*Soy milk = Soya milk | milk?
		Sparkling grape juice = Sparkling cider, Martinelli's | soda?
		*Sparkling water = *Soda water, *Club soda, *Seltzer, Carbonated water, Fizzy water, Seltzer water | soda?
		*Sparkling wine = Sekt, Crémant, *Bubbly | alcohol
		*Spiced rum | alcohol
		Spicy Fifty | alcohol mixed
		Spicy margarita = Jalapeño margarita | alcohol mixed
		Spitfire | alcohol
		*Sports drink = Isotonic drink
		*Sprite | soda
		Spritz | alcohol mixed
		*Squash = *Cordial, Robinsons, Fruit squash
		Squirt | soda
		St-Germain = Elderflower liqueur | alcohol
		Steamer | hot milk
		*Stella Artois = *Stella | alcohol
		Stewart's | soda caffeine?
		Stinger | alcohol mixed
		Stolichnaya = Stoli | alcohol
		*Stout | alcohol
		*Strawberry daiquiri | alcohol mixed
		Strawberry juice
		Strawberry lemonade
		Strawberry margarita | alcohol mixed
		*Strawberry milk = Banana milk, Nesquik, Flavored milk | milk
		*Strawberry milkshake = Strawberry shake | milk
		Strawberry mojito | alcohol mixed
		*Strawberry smoothie = Strawberry banana smoothie | milk?
		Strawberry soda | soda
		Strega | alcohol
		*Strongbow | alcohol
		Suffering bastard | alcohol mixed
		Sugarcane juice
		Sujeonggwa
		Sun Drop | soda caffeine
		*Sunkist | soda caffeine?
		Sunny Delight = SunnyD
		Surge | soda caffeine
		*Sweet tea | caffeine
		Switchel
		Tab | soda caffeine
		Tamarind juice = Tamarindo
		Tang
		Tango = Tango Orange | soda
		Tanqueray | alcohol
		Taro milk tea | caffeine? milk
		*Tea = *Hot tea, Cuppa, Builder's tea | hot caffeine milk?
		Teh tarik = Pulled tea | hot caffeine milk
		Tempranillo | alcohol
		Tennent's | alcohol
		Tequila Rose | alcohol milk
		*Tequila slammer = *Tequila shot | alcohol mixed?
		Tequila sour | alcohol mixed
		*Tequila sunrise | alcohol mixed
		*Tequila | alcohol
		Tereré | caffeine
		Thai iced tea = Thai tea, Thai milk tea | caffeine milk
		Thums Up | soda caffeine
		Ti' punch | alcohol mixed
		Tiger = Tiger Beer | alcohol
		Ting | soda
		Tinto de verano | alcohol mixed
		Tipperary | alcohol mixed
		Tito's = Tito's Handmade Vodka | alcohol
		Tom and Jerry | hot alcohol mixed milk
		*Tom Collins | alcohol mixed
		*Tomato juice
		Tommy's margarita | alcohol mixed
		*Tonic water = *Tonic, Indian tonic water | soda
		Tonic wine = Buckfast, Buckfast Tonic Wine | alcohol caffeine?
		Transfusion | alcohol mixed
		Trappist beer = Trappist ale | alcohol
		Trinidad sour | alcohol mixed
		Triple sec | alcohol
		Tropicana
		Tsingtao | alcohol
		Tulsi tea | hot
		*Turkish coffee = Greek coffee, Arabic coffee | hot caffeine
		Turmeric latte = Golden milk, Turmeric tea | hot milk
		Tuxedo | alcohol mixed
		Um Bongo
		Vampiro | alcohol mixed
		Vanilla Coke = Coca-Cola Vanilla | soda caffeine
		*Vanilla latte | hot caffeine milk
		*Vanilla milkshake = Vanilla shake | milk
		Vault | soda caffeine
		Ve.n.to | alcohol mixed
		*Vegetable juice = *V8, Green juice, Celery juice
		*Vermouth = Dry vermouth, Sweet vermouth | alcohol
		Vesper = Vesper martini | alcohol mixed
		Victoria Bitter = ~VB | alcohol
		Vietnamese iced coffee = Vietnamese coffee, Cà phê sữa đá | hot? caffeine milk
		Vieux Carré | alcohol mixed
		Vimto | soda?
		Vinho verde | alcohol
		Viognier | alcohol
		Virgil's | soda caffeine?
		*Virgin Mary | mixed?
		Virgin mojito = Nojito | mixed?
		Virgin piña colada | mixed? milk?
		Vodka and Coke = Vodka Coke | alcohol mixed caffeine
		*Vodka cranberry = *Cape Codder, Vodka and cranberry | alcohol mixed
		Vodka lemonade | alcohol mixed
		*Vodka Red Bull | alcohol mixed caffeine
		*Vodka soda = Vodka and soda, Vodka lime soda | alcohol mixed
		Vodka Sprite | alcohol mixed
		*Vodka tonic = Vodka and tonic | alcohol mixed
		*Vodka | alcohol
		Volvic
		Ward 8 | alcohol mixed
		*Water = Tap water, Still water, ~H2O
		Watermelon juice
		*Wheat beer = Hefeweizen, Weissbier, Witbier | alcohol
		Wheatgrass juice = Wheatgrass shot
		*Whiskey = *Whisky | alcohol
		Whiskey ginger = Whiskey and ginger ale | alcohol mixed
		*Whiskey sour = Whisky sour | alcohol mixed
		Whisky Mac | alcohol mixed
		White coffee | hot caffeine milk
		White hot chocolate | hot milk
		White lady | alcohol mixed
		*White Russian | alcohol mixed caffeine milk
		White tea | hot caffeine
		*White wine | alcohol
		Wild Turkey | alcohol
		*Wine = House wine, Vino | alcohol
		Wine cooler | alcohol
		*Wine spritzer = Spritzer, White wine spritzer | alcohol mixed
		Woo woo | alcohol mixed
		Yakult | milk
		Yellow bird | alcohol mixed
		*Yerba mate = Mate, Mate tea | hot caffeine
		Yoo-hoo | milk? caffeine?
		Yuengling | alcohol
		Yukon Jack | alcohol
		*Zinfandel = White Zinfandel | alcohol
		*Zombie | alcohol mixed
	`,
	filler: ["glass", "cup", "bottle", "can", "cold"],
	wrong: [
		{ say: ["Beverage", "Drink", "Alcohol", "Hot drink", "Cold drink"], why: "That's a whole group of drinks. Name one." },
		{ say: ["Soup", "Gravy", "Tomato soup"], why: "That's a food, even if you can sip it." },
		{ say: ["Ice cream", "Yogurt", "Yoghurt", "Jello", "Jelly"], why: "You eat that one with a spoon." },
		{ say: ["Starbucks", "Costa", "Dunkin", "Tim Hortons", "McDonald's"], why: "That's a place that sells drinks. Name one of them." },
		{ say: ["Ice", "Ice cubes"], why: "That's what goes in a drink." },
		{ say: ["Vinegar", "Olive oil", "Maple syrup", "Soy sauce"], why: "That's for cooking, not for drinking." },
		{ say: ["Petrol", "Gasoline", "Bleach"], why: "Nobody should drink that." },
	],
});
