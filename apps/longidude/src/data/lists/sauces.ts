import { list } from "../list.ts";

// Anything spooned, poured, squeezed, shaken or dipped into to flavour other food: table sauces, cooking sauces that go by
// their own name, gravies, dips, dressings, mustards, relishes, chutneys, dessert sauces, and the salt, pepper and vinegar
// a dictionary calls condiments. Spreads for bread, soups, single vegetables and dry spice mixes are out. "tomato", "spicy"
// and "dairy" are "?" where recipes differ, or where butter is the only dairy. "asia" is "?" for the Middle East, which is
// in Asia though few would say so, and for sauces made up elsewhere in an Asian style. There is no filler: with "sauce" as
// one, "Bread" and "Pizza" would be taken for bread sauce and pizza sauce.
export default list({
	id: "sauces",
	one: "sauce, dip or condiment",
	source: [
		"https://en.wikipedia.org/wiki/List_of_sauces",
		"https://en.wikipedia.org/wiki/List_of_condiments",
		"https://en.wikipedia.org/wiki/Salad_dressing",
		"https://en.wikipedia.org/wiki/List_of_dessert_sauces",
		"https://en.wikipedia.org/wiki/Category:Sauces",
		"https://en.wikipedia.org/wiki/Category:Dips_(food)",
	],
	checked: "2026-12-22",
	facts: {
		tomato: { ask: "sauce or dip made with tomatoes", miss: "That one isn't made with tomatoes." },
		spicy: { ask: "sauce or dip that is usually spicy", miss: "That one isn't usually spicy." },
		dessert: { ask: "sauce or syrup for desserts", miss: "That one isn't for desserts." },
		dairy: { ask: "sauce or dip with milk, cream, yogurt or cheese", miss: "That one isn't made with milk, cream, yogurt or cheese." },
		asia: { ask: "sauce or condiment that comes from Asia", miss: "That one doesn't come from Asia." },
		dressing: { ask: "salad dressing", miss: "That one isn't a salad dressing." },
	},
	names: `
		*A1 Sauce = *A1 Steak Sauce, *A1 | tomato?
		Adobo = Adobo sauce | tomato? spicy?
		*Agave syrup = *Agave, Agave nectar | dessert?
		Agrodolce
		*Aioli = Alioli, Garlic aioli
		Ají = Ají sauce, Ají picante, Ají amarillo sauce | spicy
		Ajika = Adjika | tomato? spicy asia?
		Ajvar | tomato? spicy?
		Alabama white sauce = White barbecue sauce, White BBQ sauce
		Albert sauce | dairy
		*Alfredo = *Alfredo sauce | dairy
		Algerian sauce = Algérienne sauce | spicy
		Allemande sauce = Allemande, Sauce allemande | dairy?
		Amatriciana = Amatriciana sauce | tomato
		Amba | spicy? asia?
		Américaine = Sauce américaine | tomato
		Anchoïade
		Andalouse sauce = Sauce andalouse, Andalouse | tomato
		Apple chutney | asia?
		Apple cider vinaigrette = Cider vinaigrette | dressing
		*Applesauce | dessert?
		Apricot chutney | asia?
		Apricot sauce | dessert?
		Arby's sauce | tomato?
		*Arrabbiata = *Arrabbiata sauce | tomato spicy
		*Artichoke dip | dairy
		*Au jus = *Jus
		Aurore sauce = Sauce aurore | tomato dairy
		Avocado crema = Avocado sauce, Avocado lime crema | dairy?
		Avocado dressing = Avocado ranch, Avocado lime dressing | dairy? dressing
		Awaze | spicy
		*Baba ghanoush = *Baba ganoush, *Eggplant dip, Aubergine dip, Moutabal, Mutabal | asia?
		Bacon dip = Bacon and cheese dip, Crack dip | dairy
		Baconnaise = Bacon mayo, Bacon mayonnaise
		Bagna cauda | dairy?
		Bajan pepper sauce | spicy
		*Balsamic glaze = Balsamic reduction, Balsamic syrup | dressing?
		*Balsamic vinaigrette = Balsamic dressing | dressing
		*Balsamic vinegar = *Balsamic | dressing?
		Balti = Balti sauce | tomato? spicy? asia?
		Banana Foster sauce = Bananas Foster sauce | dessert dairy?
		Banana ketchup = Banana sauce | tomato? asia
		Bang bang sauce = Bang bang shrimp sauce, Boom boom sauce | spicy? asia?
		*Barbecue sauce = *~BBQ sauce, *~BBQ, ~Barbecue, Barbeque sauce, ~Barbeque, Bar-B-Q sauce | tomato? spicy?
		*Bean dip = Refried bean dip | spicy? dairy?
		*Béarnaise = *Béarnaise sauce | dairy?
		*Béchamel = *Béchamel sauce, *White sauce | dairy
		Beer cheese = Beer cheese sauce, Beer cheese dip | dairy
		Beer mustard
		Beetroot dip = Beet dip | dairy?
		Beetroot relish = Beet relish
		Bercy = Bercy sauce
		Beurre blanc = White butter sauce | dairy?
		Beurre noir = Black butter | dairy?
		Beurre noisette = Brown butter, Brown butter sauce | dairy?
		Bibimbap sauce | spicy asia
		Bigarade = Bigarade sauce, Orange sauce, À l'orange
		*Big Mac sauce = *Special sauce, *Secret sauce, McDonald's special sauce | dressing?
		Biscoff sauce = Cookie butter sauce, Speculoos sauce | dessert
		Black bean salsa = Black bean dip | spicy?
		*Black bean sauce | asia
		Blackberry sauce | dessert
		Black garlic sauce | asia?
		Black pepper sauce | spicy? asia
		Black vinegar = Chinkiang vinegar, Zhenjiang vinegar | asia
		*Blueberry sauce = *Blueberry syrup, Blueberry compote | dessert
		*Blue cheese dressing = *Blue cheese dip, *Blue cheese sauce, Roquefort dressing, *~Blue cheese | dairy dressing
		Boiled dressing | dressing
		*Bolognese = *Bolognese sauce, *Meat sauce | tomato dairy?
		Bordelaise = Bordelaise sauce
		Boscaiola = Boscaiola sauce | tomato? dairy?
		Brandy butter = *Hard sauce, Rum butter | dessert dairy?
		*Brandy sauce | dessert dairy
		*Branston Pickle = *Pickle, Branston, Sweet pickle, Sandwich pickle, Ploughman's pickle
		*Bread sauce | dairy
		*Brown sauce | tomato?
		*Buffalo chicken dip = Buffalo dip | spicy dairy
		*Buffalo sauce = *~Buffalo, Wing sauce, Hot wing sauce | spicy dairy?
		Bulgogi sauce = Korean BBQ sauce, Korean barbecue sauce, Kalbi marinade, Galbi sauce | asia
		Burger sauce = *Hamburger sauce, In-N-Out spread | tomato?
		Butter chicken sauce = Makhani, Makhani sauce, Murgh makhani | tomato spicy? dairy asia
		Buttermilk dressing | dairy dressing
		Butter sauce = Drawn butter, Melted butter | dairy?
		*Butterscotch = *Butterscotch sauce | dessert dairy?
		Cacciatore sauce = Cacciatore | tomato
		Cacik | dairy asia?
		Cacio e pepe | dairy
		*Caesar dressing = *Caesar, Caesar salad dressing | dairy? dressing
		Café de Paris = Café de Paris butter, Café de Paris sauce | dairy?
		Cajeta | dessert dairy
		Cajun sauce | spicy
		Cane's sauce = Raising Cane's sauce | tomato?
		Caper sauce | dairy?
		Caramel dip | dessert dairy?
		*Caramel sauce = *Caramel, *Caramel syrup | dessert dairy?
		*Carbonara = *Carbonara sauce | dairy
		Carolina barbecue sauce = Carolina mustard sauce, Carolina Gold, Carolina Gold sauce
		Carolina Reaper sauce = Reaper sauce | spicy
		Carrot ginger dressing = *Ginger dressing, Japanese ginger dressing | asia? dressing
		Catalina dressing = *Catalina | tomato? dressing
		Chakalaka | tomato spicy
		Chamoy | spicy?
		Champagne vinaigrette = Champagne dressing | dressing
		Char siu sauce = Char siu | asia
		Chasseur = Chasseur sauce, Hunter's sauce, Sauce chasseur | tomato?
		*Cheese sauce = *Cheese dip, *Cheddar sauce, *Cheddar cheese sauce, Cauliflower cheese sauce | dairy
		Cheez Whiz = *Spray cheese, Easy Cheese | dairy
		Chermoula = Charmoula | spicy?
		*Cherry sauce = Cherry syrup, Cherry compote | dessert?
		Chicago relish = Neon relish
		*Chicken gravy
		Chick-fil-A sauce
		Chili crisp = Chilli crisp, Crispy chili oil, Crispy chilli oil, Lao Gan Ma | spicy asia
		Chili garlic sauce = Chilli garlic sauce, Garlic chili sauce, Garlic chilli sauce | spicy asia
		Chili jam = Chilli jam | spicy?
		*Chili oil = *Chilli oil, Hot oil | spicy asia
		Chili paste = Chilli paste | spicy asia?
		*Chili sauce = *Chilli sauce, Chile sauce | tomato? spicy asia?
		*Chimichurri = Chimichurri sauce | spicy?
		Chipotle dressing = Southwest dressing, Chipotle vinaigrette | spicy dressing
		Chipotle mayo = Chipotle aioli, Chipotle mayonnaise | spicy
		Chipotle ranch = Southwest ranch | spicy dairy dressing
		Chipotle sauce = Chipotle salsa | spicy
		Chocolate fondue | dessert dairy?
		Chocolate gravy | dessert
		*Chocolate sauce = Dark chocolate sauce, Melted chocolate | dessert dairy?
		*Chocolate syrup = Hershey's syrup, Hershey's chocolate syrup | dessert
		*Cholula = Cholula Hot Sauce | spicy
		Choron = Choron sauce, Sauce Choron | tomato dairy?
		Chow-chow
		Chrain = Khren | spicy?
		*Chutney | spicy? asia
		Cider vinegar = *Apple cider vinegar | dressing?
		Cilantro lime dressing = Cilantro lime vinaigrette, Coriander lime dressing, Cilantro dressing | dressing
		Cinnamon sauce | dessert dairy?
		Clam dip | dairy
		Clam sauce = White clam sauce, Vongole
		*Cocktail sauce | tomato spicy?
		Coconut aminos = Liquid aminos | asia?
		Coconut chutney | spicy? asia
		Coconut sauce = Coconut caramel, Coconut cream sauce | dessert dairy? asia?
		Coffee sauce = Coffee syrup, Espresso sauce | dessert
		*Coleslaw dressing = Slaw dressing | dairy? dressing
		Comeback sauce | tomato? spicy?
		Compote = Fruit compote, Berry compote | dessert?
		Coney sauce = Coney Island sauce, Hot dog sauce, Hot dog chili sauce | tomato? spicy?
		Cookie dough dip | dessert dairy
		Coriander chutney = Cilantro chutney | spicy? asia
		Corn dip = Street corn dip, Elote dip, Mexican street corn dip | spicy? dairy
		Corn relish = Sweetcorn relish
		Corn salsa | tomato? spicy?
		*Corn syrup = Karo syrup | dessert?
		Cowboy caviar = Texas caviar | tomato?
		Crab dip = Maryland crab dip | dairy
		Cranberry chutney | asia?
		Cranberry relish
		*Cranberry sauce = Cranberry jelly
		*Cream = Pouring cream, Single cream | dessert? dairy
		Cream cheese dip | dairy
		*Cream sauce = Creamy sauce | dairy
		Crème anglaise = English cream | dessert dairy
		Crème fraîche = Creme fraiche sauce | dairy
		Creole mustard | spicy?
		*Creole sauce | tomato
		Crystal = Crystal Hot Sauce | spicy
		Cumberland sauce
		Curry dip | spicy? asia?
		Curry ketchup | tomato
		Curry mayo = Curry mayonnaise | asia?
		*Curry sauce = Chinese curry sauce, Chip shop curry sauce | spicy? asia?
		*Custard = Bird's Custard, Vanilla custard | dessert dairy
		Da Bomb = Da Bomb Beyond Insanity | spicy
		Daddies = Daddies Sauce, Daddies Brown Sauce | tomato
		Dahi chutney | dairy asia
		Dark soy sauce | asia
		Date chutney = Date and tamarind chutney | asia
		Date syrup = Silan | dessert? asia?
		Dave's Insanity Sauce = Dave's Insanity | spicy
		Demi-glace = Demi-glaze, Demi-glace sauce | tomato?
		Diablo sauce | spicy
		Diane sauce = Steak Diane sauce | dairy
		*Dijon mustard = *Dijon
		Dijonnaise = Mustard mayonnaise, Mustard mayo
		Dijon vinaigrette = Mustard vinaigrette, Mustard dressing | dressing
		Dill dip = Dill pickle dip | dairy
		Dill mustard sauce = Hovmästarsås, Gravlax sauce, Mustard dill sauce
		Dill sauce | dairy?
		Doenjang | asia
		Donair sauce = Halifax donair sauce | dairy
		Dorothy Lynch = Dorothy Lynch dressing | tomato dressing
		Doubanjiang = Chili bean paste, Chili bean sauce, Toban djan | spicy asia
		*Duck sauce | asia?
		Duke's = Duke's Mayonnaise
		Dukkah = Duqqa
		Dulce de leche = Arequipe, Manjar | dessert dairy
		Dumpling sauce = Potsticker sauce, Gyoza sauce | spicy? asia
		Dynamite sauce | spicy asia?
		Edamame dip = Edamame hummus | asia?
		Eel sauce = Unagi sauce, Nitsume, Unagi no tare | asia
		Egg sauce | dairy?
		El Yucateco | spicy
		*Enchilada sauce | tomato? spicy?
		Encona = Encona hot sauce | spicy
		*English mustard = Colman's, Colman's mustard | spicy?
		Espagnole = Espagnole sauce | tomato?
		Fava = Fava dip
		Fig chutney | asia?
		Fire sauce | spicy
		*Fish sauce = Nam pla, Nuoc mam, Patis | asia
		Fondue = *Cheese fondue | dairy
		Four cheese sauce = Quattro formaggi, Three cheese sauce | dairy
		Fra diavolo = Diavolo, Fra diavolo sauce, Diavola | tomato spicy
		*Frank's RedHot = *Frank's, Frank's Hot Sauce | spicy
		*French dressing = *~French | tomato? dressing
		*French onion dip = *Onion dip, Sour cream and onion dip, California dip | dairy
		French's = French's mustard
		Fritessaus = Frietsaus
		Fruit coulis = *Coulis | dessert
		Fruit dip | dessert dairy
		Fruit salsa
		Fry sauce | tomato?
		Ganache = Chocolate ganache | dessert dairy
		*Garlic butter = Garlic butter sauce | dairy?
		Garlic chili oil | spicy asia
		Garlic chutney | spicy asia
		Garlic mayo = *Garlic mayonnaise
		*Garlic sauce = Garlic dip, *Garlic and herb dip, Garlic and herb, Garlic and herb sauce, Creamy garlic sauce | dairy?
		Garlic vinaigrette = Garlic dressing | dairy? dressing
		Garum
		Gastrique
		General Tso's sauce = General Tso | spicy? asia?
		Genovese sauce
		German mustard = Bavarian mustard, Sweet mustard
		Ghost pepper sauce | spicy
		Giardiniera
		Giblet gravy
		Ginger scallion sauce = Ginger spring onion sauce | asia
		*Gochujang = Gochujang sauce, Korean chili paste, Korean chilli paste | spicy asia
		Gochujang mayo | spicy asia?
		*Golden syrup = Lyle's Golden Syrup | dessert
		Goma dressing = *Sesame dressing, Goma dare, Roasted sesame dressing | asia dressing
		Gooseberry sauce
		Gorgonzola sauce | dairy
		*Gravy = *Brown gravy, *Beef gravy, Bisto
		*Greek dressing = ~Greek, Greek vinaigrette | dairy? dressing
		Green chili sauce = Green chile sauce, Green chilli sauce, Hatch chile sauce | spicy
		Green curry sauce = Thai green curry sauce, Green curry paste | spicy asia
		*Green goddess dressing = *Green goddess | dairy? dressing
		Green sauce = Grüne Soße, Frankfurt green sauce | dairy?
		Green tomato chutney | tomato asia?
		Gremolata
		Grenadine = Grenadine syrup | dessert?
		Grey Poupon
		Gribiche = Sauce gribiche
		*Guacamole = *Guac, Avocado dip | tomato? spicy?
		Guasacaca
		Gyro sauce = Gyros sauce | dairy
		Habanero sauce | spicy
		Halal white sauce = Halal cart white sauce | dairy
		*Harissa = Harissa paste, Harissa sauce | tomato? spicy
		Haydari | dairy asia?
		Heinz 57 = Heinz 57 Sauce | tomato
		Hellmann's = Hellmann's Mayonnaise, Best Foods, Best Foods Mayonnaise
		Henderson's Relish = Hendo's
		Herb vinaigrette | dressing
		Hickory sauce = Hickory barbecue sauce | tomato?
		Hogao | tomato
		*Hoisin sauce = *Hoisin | asia
		*Hollandaise = *Hollandaise sauce | dairy?
		*Honey | dessert?
		Honey barbecue sauce = Honey BBQ, Honey BBQ sauce | tomato?
		Honey dill = Honey dill sauce
		Honey garlic sauce = Honey garlic | asia?
		*Honey mustard = *Honey mustard sauce, *Honey mustard dressing | dressing
		Honey soy sauce | asia
		Honey sriracha sauce = Honey sriracha | spicy asia?
		Honey vinaigrette | dressing
		*Horseradish = *Horseradish sauce, Creamed horseradish, Horseradish cream | spicy? dairy?
		Horseradish mayo = Horseradish mayonnaise, Horseradish aioli | spicy?
		Horsey sauce
		Hot and sour sauce | spicy asia
		Hot bacon dressing = Bacon dressing, Bacon vinaigrette, Warm bacon dressing | dressing
		*Hot fudge = *Hot fudge sauce, *Fudge sauce, ~Fudge | dessert dairy?
		Hot honey | spicy
		Hot honey mustard | spicy?
		Hot mustard = Chinese mustard, Chinese hot mustard | spicy? asia?
		Hot pot sauce = Hotpot dipping sauce | spicy? asia
		*Hot sauce = *Pepper sauce, *Hot pepper sauce | spicy
		*HP Sauce | tomato
		Huancaína sauce = Huancaína | spicy? dairy
		*Hummus = Houmous, Hommus | asia?
		*Italian dressing = *~Italian, *Creamy Italian, *Zesty Italian dressing | dressing
		Jalapeño dip | spicy dairy
		Jalapeño popper dip | spicy dairy
		Jalapeño sauce | spicy
		Jalfrezi = Jalfrezi sauce | tomato spicy asia
		*Jerk sauce = Jamaican jerk sauce | spicy
		Joppiesaus = Joppie sauce
		Kansas City barbecue sauce | tomato
		Karashi | spicy? asia
		Kasundi | tomato? spicy? asia
		Katsu curry sauce = Japanese curry sauce | spicy? asia
		Kebab sauce = Doner sauce | spicy? dairy?
		*Ketchup = *Catsup, *Tomato ketchup | tomato asia?
		Kewpie = *Kewpie mayo, Kewpie mayonnaise, Japanese mayonnaise, Japanese mayo | asia
		Khrenovina | tomato spicy
		Kimchi mayo | spicy asia?
		Kimchi sauce | spicy asia
		Kiwi dip = Kiwi onion dip | dairy
		*Korma = Korma sauce | dairy asia
		Kung pao sauce = Kung pao | spicy asia
		Labneh = Labne, Lebneh | dairy asia?
		Last Dab | spicy
		Lechon sauce = Liver sauce, Mang Tomas | asia
		*Lemon butter sauce = Lemon butter | dairy?
		Lemon chicken sauce | asia?
		Lemon curd | dessert dairy?
		Lemon mayo = Lemon mayonnaise, Lemon aioli
		Lemon sauce | dessert?
		*Lemon vinaigrette = *Lemon dressing | dressing
		Light soy sauce | asia
		Lime chutney | spicy asia
		Lime dressing = Lime vinaigrette, Honey lime dressing | dressing
		Lime pickle | spicy asia
		Lingonberry sauce = Lingonberry jam
		Llajwa = Llajua | tomato spicy
		Lobster dip | dairy
		Lobster sauce | asia?
		Louis dressing = Louie dressing, Crab Louie dressing | tomato? dressing
		Louisiana hot sauce = Louisiana, Louisiana-style hot sauce | spicy
		Lutenitsa = Ljutenica | tomato
		Lyonnaise = Lyonnaise sauce
		Mac and cheese sauce | dairy
		Madeira sauce
		Madras = Madras sauce | tomato? spicy asia?
		Maggi = Maggi sauce, Maggi seasoning
		Magic Shell = Ice Magic | dessert
		Mala sauce | spicy asia
		*Mango chutney = Major Grey's chutney | spicy? asia
		Mango dressing = Mango vinaigrette | dressing
		Mango habanero sauce = Mango habanero | spicy
		Mango pickle = Achar, Indian pickle | spicy asia
		Mango salsa | spicy?
		Mango sauce = Mango coulis | dessert?
		*Maple syrup | dessert
		Maple vinaigrette = Maple dressing | dressing
		*Marie Rose = *Marie Rose sauce, *Seafood sauce, Prawn cocktail sauce | tomato dressing?
		Marie Sharp's | spicy
		*Marinara = *Marinara sauce | tomato
		Marsala sauce = Marsala | dairy?
		*Marshmallow sauce = Marshmallow Fluff, Marshmallow creme | dessert
		Mast-o-khiar = Mast o musir | dairy asia?
		Matbucha | tomato spicy? asia?
		Mayochup = Mayoketchup | tomato
		*Mayonnaise = *Mayo, Mayonnaise sauce | dressing?
		Melitzanosalata
		Mentsuyu = Soba sauce | asia
		Meunière = Meunière sauce | dairy?
		Mexican crema = Crema, Lime crema | dairy
		Mignonette = Mignonette sauce
		Mild sauce | tomato?
		Mint chocolate sauce | dessert dairy?
		*Mint chutney = Green chutney | spicy? dairy? asia
		Mint jelly
		*Mint sauce
		Mint yogurt sauce = Mint yoghurt sauce, Mint mayo | dairy asia?
		*Miracle Whip | dressing?
		Mirin | asia
		Miso = Miso paste, Miso sauce | asia
		Miso dressing | asia dressing
		Mojo = Mojo sauce, Mojo verde, Mojo rojo, Mojo picón | spicy?
		*Mole = *Mole sauce, Mole poblano | tomato? spicy?
		Mole verde = Green mole | spicy?
		Mongolian sauce = Mongolian beef sauce | asia?
		Monkey gland sauce | tomato
		Mornay = *Mornay sauce | dairy
		Mostarda
		Mousseline = Mousseline sauce | dairy
		Muhammara | spicy? asia?
		Mumbo sauce = Mambo sauce | tomato?
		Mushroom gravy
		Mushroom ketchup
		Mushroom sauce = *Creamy mushroom sauce, Cream of mushroom sauce | dairy?
		*Mustard = *Yellow mustard, American mustard
		Mustard cream sauce = Creamy mustard sauce | dairy
		*Nacho cheese = *Nacho cheese sauce, Nacho sauce | spicy? dairy
		Nam jim = Nam chim | spicy asia
		Nam jim jaew = Jaew | spicy asia
		Nam phrik = Nam prik | spicy asia
		Nantua = Nantua sauce | dairy
		Nashville hot sauce = Nashville hot | spicy
		Neapolitan sauce = Napoli sauce, Napolitana sauce, Napoletana | tomato
		Newburg sauce = Lobster Newburg sauce | dairy
		Norma = Alla Norma | tomato
		Normande sauce = Sauce normande | dairy
		Nuoc cham | spicy? asia
		Okonomiyaki sauce = Okonomi sauce | asia
		OK Sauce
		Olive dip | dairy?
		*Olive oil = Extra virgin olive oil | dressing?
		Onion chutney = Caramelised onion chutney, *Caramelized onion chutney, Red onion chutney | asia?
		*Onion gravy
		Onion relish = Caramelised onion relish
		Onion sauce | dairy?
		Orange chicken sauce | spicy? asia?
		Orange dressing = Orange vinaigrette, Citrus dressing, Citrus vinaigrette | dressing
		*Oyster sauce | asia
		Pad Thai sauce | asia
		*Pancake syrup = Aunt Jemima syrup, Table syrup, Mrs. Butterworth's, Log Cabin syrup | dessert
		Pan sauce = Pan gravy
		Parmesan dressing = Creamy Parmesan dressing | dairy dressing
		Parmesan garlic sauce = *Garlic parmesan sauce, Garlic Parmesan | dairy
		*Parsley sauce = Parsley liquor | dairy
		Passata | tomato
		Passion fruit sauce = Passion fruit coulis | dessert
		*Pasta sauce = *Spaghetti sauce | tomato?
		Peach chutney = Mrs Ball's Chutney, Mrs H.S. Ball's Chutney | asia?
		Peach salsa | tomato? spicy?
		Peach sauce | dessert?
		Peanut butter sauce | dessert dairy?
		Peanut chutney | spicy? asia
		Peanut dressing = Thai peanut dressing | asia? dressing
		*Peanut sauce = *Satay sauce, *Satay, Thai peanut sauce | spicy? asia dressing?
		Pebre | tomato? spicy?
		Pecel = Pecel sauce, Gado-gado sauce | spicy asia
		*Pepper = *Black pepper | spicy?
		Peppercorn gravy
		Peppercorn ranch = Peppercorn dressing, Parmesan peppercorn dressing | dairy dressing
		*Peppercorn sauce = Au poivre, Sauce au poivre, Black peppercorn sauce, Creamy peppercorn sauce | dairy
		Pepper jelly = Hot pepper jelly, Jalapeño jelly | spicy?
		Pepper relish
		Périgueux = Périgueux sauce, Truffle sauce
		*Peri-peri = *Peri-peri sauce, *Piri piri, Piri piri sauce, Nando's sauce | spicy
		Persillade
		*Pesto = *Pesto sauce, Basil pesto, Green pesto, Pesto alla genovese | dairy
		Pesto dressing = Pesto vinaigrette | dairy? dressing
		Pesto mayo = Pesto mayonnaise, Pesto aioli | dairy?
		Piccalilli
		Piccata = Piccata sauce, Lemon caper sauce
		Pickapeppa = Pickapeppa sauce | tomato? spicy?
		Pickled ginger = Gari | asia
		Pickle relish = *Sweet relish, Sweet pickle relish, Dill relish, Hot dog relish
		Pickles = Pickled cucumber, Dill pickle, *Gherkin
		*Pico de gallo = Salsa fresca, Salsa cruda | tomato spicy?
		Pikliz | spicy
		Pilpelchuma | spicy asia?
		Pimento cheese = Pimiento cheese | dairy
		Pindjur = Pinjur | tomato
		Pineapple chutney | asia?
		Pineapple salsa | spicy?
		Pineapple sauce = Pineapple topping | dessert?
		Pink sauce = Rosé sauce, Rosa sauce, Parma rosa | tomato? dairy?
		Pipian = Pipián sauce | tomato? spicy?
		Pique sauce = Pique | spicy
		Pistachio sauce | dessert dairy?
		Pistou
		Pizza dip | tomato dairy
		*Pizza sauce | tomato
		*Plum sauce | asia
		Poivrade = Poivrade sauce
		Polynesian sauce
		Pomegranate molasses | asia?
		*Ponzu = Ponzu sauce | asia
		*Poppy seed dressing = *Poppyseed | dressing
		Port sauce = Port wine sauce
		Poutine gravy = Poutine sauce
		Praline sauce = Pecan praline sauce | dessert dairy?
		Pumpkin dip | dessert? dairy
		*Puttanesca = Puttanesca sauce | tomato
		*Queso = *Chile con queso, Queso dip, White queso | tomato? spicy? dairy
		*Ragu = Ragu sauce | tomato
		*Raita = Cucumber raita, Mint raita | dairy asia
		*Ranch dressing = *Ranch, *Ranch dip, *Ranch sauce, *Buttermilk ranch, *Hidden Valley Ranch, Hidden Valley | dairy dressing
		Rangoon dip = Crab rangoon dip | dairy asia?
		*Raspberry sauce = *Raspberry coulis, Raspberry ripple sauce, Melba sauce, Monkey's blood, Raspberry syrup | dessert
		*Raspberry vinaigrette = Raspberry dressing | dressing
		Raspberry vinegar | dressing?
		Ravigote = Ravigote sauce | dressing?
		Rayu = Layu | spicy asia
		Red chili sauce = Red chile sauce, Chile colorado | spicy
		Redcurrant jelly = Redcurrant sauce
		Red-eye gravy
		Red pepper dip = Capsicum dip | dairy?
		Red pepper hummus = Roasted red pepper hummus | asia?
		Red sauce = Red gravy, Sunday sauce, Sunday gravy | tomato
		*Red wine sauce = Red wine jus, Wine sauce
		Red wine vinaigrette = Red wine vinegar dressing | dressing
		Red wine vinegar = Wine vinegar | dressing?
		Reggae Reggae Sauce = *Reggae Reggae | tomato? spicy?
		*Relish = Hamburger relish, Burger relish | tomato?
		*Remoulade = Remoulade sauce | tomato? spicy?
		Rendang sauce = Rendang paste | spicy asia
		Rhubarb chutney | asia?
		Rhubarb sauce = Rhubarb compote | dessert?
		Rice vinegar = Rice wine vinegar | asia
		Robert = Sauce Robert
		Rogan josh = Rogan josh sauce | tomato? spicy? asia
		Romesco = Romesco sauce | tomato
		Rose syrup | dessert? asia?
		Rouille | spicy?
		Rum sauce = Butter rum sauce | dessert dairy?
		*Russian dressing = *~Russian | tomato? spicy? dressing
		*Salad cream = Heinz Salad Cream | dairy? dressing
		Salmoriglio
		*Salsa = *Tomato salsa | tomato spicy?
		Salsa criolla | tomato?
		Salsa golf = Golf sauce | tomato?
		Salsa Lizano = Lizano sauce
		Salsa macha | spicy
		Salsa picante = Picante sauce, Picante | tomato spicy
		Salsa roja = Red salsa, Salsa ranchera, Ranchero sauce | tomato spicy?
		Salsa verde = *Green salsa, Tomatillo salsa, Tomatillo sauce | spicy?
		*Salt = *Table salt, Sea salt
		*Salted caramel = *Salted caramel sauce | dessert dairy
		*Sambal = Sambal oelek, Sambal ulek | spicy asia
		Samurai sauce = Samourai sauce | spicy
		Sauce vierge = Vierge | tomato
		Sausage gravy = *Country gravy, White gravy, Milk gravy, Sawmill gravy, Cream gravy | dairy
		Scampi sauce = Shrimp scampi sauce | dairy?
		Scotch bonnet sauce = Scotch bonnet pepper sauce | spicy
		Seafood boil sauce = Cajun butter sauce, Cajun butter | spicy dairy?
		Secret Aardvark | spicy
		Sesame ginger dressing = Asian sesame dressing, Sesame vinaigrette | asia? dressing
		Sesame oil | asia
		Sesame sauce = Sesame paste, Chinese sesame paste | asia
		*Seven-layer dip = *7 layer dip, Mexican layer dip, Taco dip | tomato? spicy? dairy
		Shacha sauce = Sacha sauce | asia
		Shallot vinaigrette | dressing
		Shatta | spicy asia?
		Shawarma sauce | dairy? asia?
		Shito = Shitor | spicy
		Shrimp dip | dairy
		Shrimp paste = Belacan, Bagoong, Terasi | asia
		Skordalia
		Sloppy Joe sauce = Manwich | tomato
		Smoked mackerel dip | dairy
		Smoked salmon dip = Salmon dip | dairy
		Smoky barbecue sauce = Smokey BBQ sauce | tomato?
		Sofrito | tomato?
		Soubise = Soubise sauce | dairy
		*Sour cream | dairy
		Sour cream and chive dip = *Sour cream and chive, Chive dip, Chive and onion dip | dairy
		Southwest sauce = Chipotle southwest sauce, Baja sauce | spicy
		*Soy sauce = *Soya sauce, *~Soy, Shoyu, Kikkoman | asia
		*Spicy brown mustard = *Brown mustard, *Spicy mustard, Deli mustard | spicy?
		Spicy ketchup | tomato spicy
		Spicy mayo = *Spicy mayonnaise, Sriracha mayo | spicy asia?
		*Spinach dip = *Spinach artichoke dip, *Spinach and artichoke dip | dairy
		*Sriracha = *Sriracha sauce, Rooster sauce | spicy asia
		Sriracha ranch | spicy dairy dressing?
		Ssamjang | spicy? asia
		*Steak sauce | tomato?
		Stir-fry sauce | asia?
		*Strawberry sauce = *Strawberry syrup, Strawberry topping, Strawberry coulis | dessert
		Strawberry vinaigrette | dressing
		Stroganoff = Stroganoff sauce | dairy
		Sukiyaki sauce | asia
		Sun-dried tomato dressing = Sun-dried tomato vinaigrette | tomato dressing
		Sun-dried tomato pesto = Red pesto, Pesto rosso | tomato dairy
		Suprême sauce = Sauce suprême | dairy
		Swedish meatball sauce = Meatball gravy | dairy
		*Sweet and sour sauce = *Sweet and sour, Sweet 'n sour sauce, Sweet 'n sour | tomato? asia
		Sweet Baby Ray's | tomato
		Sweet bean sauce = Tianmian sauce, Tianmianjiang | asia
		*Sweet chili sauce = *~Sweet chili, *~Sweet chilli, *Sweet chilli sauce, Thai sweet chili sauce | spicy? asia
		Sweet onion dressing = Vidalia onion dressing, Vidalia dressing | dressing
		Sweet onion sauce = Sweet onion teriyaki sauce, Sweet onion teriyaki
		Sweet soy sauce = Kecap manis, Ketjap manis | asia
		Szechuan sauce = Sichuan sauce, Schezwan sauce | spicy? asia
		*Tabasco = *Tabasco sauce | spicy
		*Taco sauce | tomato spicy?
		*Tahini = *Tahini sauce, Tahina | asia? dressing?
		Tahini dressing = Lemon tahini dressing | asia? dressing
		Takoyaki sauce | asia
		Tamari = Tamari sauce | asia
		Tamarind paste | asia
		Tamarind sauce = *Tamarind chutney, Imli chutney, Saunth | spicy? asia
		Tandoori sauce = Tandoori paste | spicy? dairy? asia
		Tapatío = Tapatío hot sauce | spicy
		Tapenade = Olive tapenade
		Taramasalata = Taramosalata
		Tarator = Tarator sauce | dairy? asia?
		Tarragon mustard
		*Tartar sauce = *Tartare sauce, *Tartar, Sauce tartare
		Tentsuyu = Tempura sauce, Tempura dipping sauce | asia
		*Teriyaki = *Teriyaki sauce | asia
		Tewkesbury mustard
		*Texas Pete | spicy
		Thai red curry sauce = Red curry sauce, Red curry paste | spicy asia
		Thermidor sauce | dairy
		*Thousand Island dressing = *Thousand Island, Thousand Island sauce | tomato? dressing
		Tiger sauce | spicy?
		Tikka masala = *Tikka masala sauce, Masala sauce | tomato spicy? dairy asia?
		Tirokafteri = Spicy feta dip | spicy? dairy
		Tkemali | asia?
		*Toffee sauce = *Sticky toffee sauce | dessert dairy
		Tomato and basil sauce = Tomato basil sauce | tomato
		*Tomato chutney | tomato spicy? asia?
		Tomato jam | tomato
		*Tomato paste = Tomato purée | tomato
		*Tomato relish | tomato
		*Tomato sauce = Sugo, Pomodoro, Pomodoro sauce | tomato
		Tomato vinaigrette | tomato dressing
		Tonkatsu sauce = Katsu sauce, Bulldog sauce | tomato? asia
		Toum = Toum sauce | asia?
		Toyomansi | asia
		*Treacle = *Molasses, Black treacle | dessert?
		Truffle mayo = Truffle mayonnaise, Truffle aioli
		Truffle oil
		Tteokbokki sauce | spicy asia
		Tuna dip | dairy
		Tuna sauce = Tonnato, Tonnato sauce
		*Turkey gravy
		*Tzatziki = *Tzatziki sauce, Cucumber yogurt dip | dairy
		Valentina = Valentina hot sauce | spicy
		*Vanilla sauce | dessert dairy
		Vegan mayo = Vegan mayonnaise, Vegenaise, Egg-free mayonnaise
		Vegetable dip = Veggie dip | dairy?
		*Velouté = Velouté sauce | dairy?
		*Vinaigrette = *Oil and vinegar, *Vinaigrette dressing | dressing
		Vin blanc sauce = White wine sauce, White wine cream sauce | dairy?
		Vindaloo = Vindaloo sauce | tomato? spicy asia
		*Vinegar = *Malt vinegar, White vinegar | dressing?
		*Vodka sauce = Penne alla vodka sauce | tomato dairy
		Wafu dressing | asia dressing
		Walnut sauce = Salsa di noci | dairy?
		*Wasabi | spicy? asia
		Wasabi mayo | spicy? asia?
		Welsh rarebit sauce = Rarebit sauce | dairy
		Whipped cream = *Squirty cream | dessert dairy
		Whipped feta = Whipped feta dip, Feta dip | dairy
		Whipped ricotta = Ricotta dip | dairy
		Whisky sauce = Whiskey sauce, Bourbon sauce | dairy?
		White bean dip
		White chocolate sauce | dessert dairy
		*Wholegrain mustard = Grain mustard, Stone-ground mustard, Moutarde de Meaux
		*Worcestershire sauce = Worcester sauce, *Worcestershire, Lea & Perrins, Worcs sauce
		Wow-Wow sauce
		Xnipec = Xnipek | spicy
		XO sauce | spicy? asia
		Yakiniku sauce | asia
		Yakisoba sauce | asia
		Yakitori sauce = Tare, Tare sauce | asia
		Yangnyeom sauce = Korean fried chicken sauce | spicy asia
		Yellow bean sauce = Soybean paste, Yellow soybean paste | asia
		Yellowbird | spicy
		Yogurt dressing = Yoghurt dressing | dairy dressing
		*Yogurt sauce = *Yoghurt sauce, Garlic yogurt sauce, Yogurt dip | dairy dressing?
		Yum yum sauce = Yum yum, White sauce for hibachi, Shrimp sauce | tomato? asia?
		Yuzu kosho | spicy asia
		Yuzu sauce = Yuzu ponzu | asia
		Zabaglione = Sabayon, Zabaione | dessert
		Zacusca | tomato
		Zhug = Schug, Skhug, Sahawiq | spicy asia?
	`,
	wrong: [
		{ say: ["Sauce", "Dip", "Dipping sauce", "Condiment", "Dressing", "Salad dressing", "Seasoning", "Spread", "Marinade", "Syrup", "Dessert sauce", "Table sauce", "Chips and dip", "Ice cream sauce", "Ice cream topping", "Cooking sauce", "Stir in sauce", "Finishing sauce", "Mother sauce"], why: "That's a whole group of them. Name one." },
		{ say: ["Salt and pepper", "Salt and vinegar", "Ketchup and mustard", "Ketchup and mayo", "Chips and salsa", "Chips and guacamole"], why: "That's two things. Pick one." },
		{ say: ["Butter", "Peanut butter", "Cream cheese", "Jam", "Jelly", "Marmalade", "Margarine", "Marmite", "Vegemite", "Bovril", "Nutella", "Almond butter", "Pâté", "Strawberry jam", "Raspberry jam", "Grape jelly", "Fish paste", "Cookie butter", "Biscoff spread"], why: "That's a spread for bread, not a sauce or dip." },
		{ say: ["Hot", "Brown", "White", "Red", "Green", "Fish", "Oyster", "Duck", "Plum", "Black bean", "Steak", "Pizza", "Pasta", "Spaghetti", "Burger", "Taco", "Enchilada", "Mushroom", "Peppercorn", "Cranberry", "Apple", "Mint", "Parsley", "Bread", "Curry", "Peanut", "Sesame", "Ginger", "Garlic", "Onion", "French onion", "Tomato", "Tomatoes", "Avocado", "Jalapeño", "Spinach", "Artichoke", "Bean", "Beans", "Crab", "Clam", "Shrimp", "Bacon", "Egg", "Chocolate", "Strawberry", "Raspberry", "Blueberry", "Cherry", "Toffee", "Vanilla", "Lemon", "Lime", "Orange", "Mango", "Peach", "Tamarind", "Chili", "Chilli", "Nacho", "Coffee", "Yogurt", "Yoghurt", "Corn", "Olive"], why: "Say the whole name, as in hot sauce or bean dip." },
		{ say: ["Lettuce", "Cucumber", "Chili pepper", "Coleslaw", "Sauerkraut", "Kimchi", "Olives", "Capers", "Fried onions", "Crispy onions", "Croutons", "Mushy peas"], why: "That goes with the food, but it's not a sauce or dip." },
		{ say: ["Cheese", "Parmesan", "Cheddar", "Mozzarella", "Cottage cheese", "Feta"], why: "That's a cheese, not a sauce." },
		{ say: ["Sugar", "Icing", "Frosting", "Sprinkles", "Ice cream", "Jello", "Milk", "Clotted cream"], why: "That isn't a sauce, dip or condiment." },
		{ say: ["Oregano", "Basil", "Paprika", "Cumin", "Cinnamon", "Garlic powder", "Onion powder", "Curry powder", "Chili powder", "Turmeric", "Garam masala", "Old Bay", "Thyme", "Rosemary", "Cilantro", "Coriander", "Chili flakes", "Red pepper flakes", "MSG", "Five spice", "Za'atar", "Everything bagel seasoning"], why: "That's a herb or spice, not a sauce." },
		{ say: ["Soup", "Tomato soup", "Chowder", "Stew", "Chili con carne", "Ramen", "Broth", "Stock", "Goulash"], why: "That's a dish, not a sauce." },
		{ say: ["Chips", "Crisps", "Tortilla chips", "Nachos", "Fries", "French fries", "Pretzels", "Crackers", "Bread", "Breadsticks", "Pita", "Chicken nuggets", "Mozzarella sticks", "Lasagna"], why: "That's what you'd put the sauce on." },
		{ say: ["Heinz", "Kraft", "Newman's Own", "Dolmio", "Loyd Grossman", "Prego", "Rao's", "Old El Paso", "Patak's", "Sharwood's", "Lee Kum Kee", "Blue Dragon", "Wish-Bone", "Ken's", "Knorr", "Huy Fong", "Sacla"], why: "That's a maker. Name one of its sauces." },
		{ say: ["Applejuice", "Apple juice", "Orange juice", "Lemon juice", "Lime juice", "Water", "Wine", "Beer", "Cooking oil", "Vegetable oil", "Coconut milk"], why: "That's a liquid, but not a sauce." },
	],
	apart: ["Sausage", "Sauté", "Salami", "Salmon", "Pistachio", "Tomatillo", "Tarragon", "Chip", "Dill", "Mayor", "Tartan", "Ajar", "Malt", "Mold", "Mustang", "Sand", "Grape"],
});
