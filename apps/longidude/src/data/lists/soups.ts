import { list } from "../list.ts";

// In: soups, stews, chowders, broths, chilis, hot pots and noodles served in broth. Out: curries, unless they're usually called a soup or a stew.
// "meat" counts poultry, sausage and bacon but not fish, and is "?" where it may be only the stock, or is often left out. "asia" includes the
// Middle East, and is "?" for soups that many parts of the world make. "veg" goes by the words in the name, and takes a vegetable to be
// what the vegetables list has, so tomatoes, mushrooms and pumpkins count. It's "?" for beans, and where the vegetable comes second.
export default list({
	id: "soups",
	one: "soup or stew",
	source: [
		"https://en.wikipedia.org/wiki/List_of_soups",
		"https://en.wikipedia.org/wiki/List_of_stews",
		"https://en.wikipedia.org/wiki/List_of_vegetable_soups",
		"https://en.wikipedia.org/wiki/List_of_bean_soups",
		"https://en.wikipedia.org/wiki/List_of_fish_and_seafood_soups",
		"https://en.wikipedia.org/wiki/Noodle_soup",
	],
	checked: "2026-12-22",
	facts: {
		fish: { ask: "soup or stew with fish or seafood in it", miss: "That one doesn't have to have fish or seafood in it." },
		noodle: { ask: "soup or stew with noodles or pasta in it", miss: "That one doesn't have to have noodles or pasta in it." },
		bean: { ask: "soup or stew with beans, peas or lentils", miss: "That one doesn't have to have beans, peas or lentils." },
		meat: { ask: "soup or stew with meat in it", miss: "That one doesn't have to have meat in it." },
		asia: { ask: "soup or stew that comes from Asia", miss: "That one doesn't come from Asia." },
		veg: { ask: "soup or stew named after a vegetable", miss: "That one isn't named after a vegetable.", named: /tomato|carrot|onion|leek|potato|mushroom|broccoli|squash|butternut|pumpkin|cabbage|\bpeas?\b|corn|cauliflower|celer|asparagus|spinach|beet|lettuce|cucumber|courgette|zucchini|pepper|chil[ei]|artichoke|parsnip|turnip|kale|watercress|nettle|okra|bamia|garlic|aubergine|eggplant|fennel|escarole|bean|lentil|chickpea|sorrel|pickle|kraut|avocado|lotus|melon|root|veg/i },
	},
	names: `
		Abalone soup | fish asia
		Abgoosht = Dizi | bean meat asia
		Acquacotta
		Afang soup | fish? meat?
		Aguadito | meat?
		Ajiaco | meat
		Ajoblanco = White gazpacho
		Albondigas soup = Sopa de albóndigas | meat
		*Alphabet soup | noodle meat?
		Apple soup
		Artichoke soup = Cream of artichoke soup, Jerusalem artichoke soup | veg
		Ash reshteh | noodle bean asia
		Asopao | fish? meat?
		*Asparagus soup = *Cream of asparagus soup | veg
		*Avgolemono = Greek lemon soup, Greek lemon chicken soup | noodle? meat?
		Avocado soup | veg?
		Bak kut teh = Pork rib soup | meat asia
		*Baked potato soup = *Loaded potato soup, Loaded baked potato soup | meat? veg
		Bakso = Indonesian meatball soup | noodle? meat asia
		Bánh canh | fish? noodle meat? asia
		*Barley soup | meat?
		Batchoy = La Paz batchoy | noodle meat asia
		Bean and bacon soup = Bacon and bean soup | bean meat veg?
		*Bean soup | bean meat? veg?
		*Bean stew | bean meat? veg?
		*Beef and barley soup = *Beef barley soup, Beef and barley stew | meat
		Beef and mushroom soup | meat veg?
		*Beef and vegetable soup = *Vegetable beef soup, Beef and vegetable stew | noodle? bean? meat veg?
		*Beef bourguignon = *Boeuf bourguignon, Beef burgundy | meat veg?
		*Beef broth = Beef stock | meat?
		*Beef noodle soup = Taiwanese beef noodle soup, Lanzhou beef noodle soup | noodle meat asia
		*Beef soup | noodle? meat
		*Beef stew = Beef casserole, Stewed beef | bean? meat
		Beef stroganoff = Stroganoff | meat
		*Beer cheese soup = Beer and cheese soup | meat?
		Beer soup
		Bermuda fish chowder | fish
		Bigos = Hunter's stew, Polish hunter's stew | meat
		*Bird's nest soup | meat? asia
		Birria = Goat birria | meat
		*Bisque | fish?
		*Black bean soup | bean meat? veg?
		Black-eyed pea soup | bean meat? veg?
		Blanquette de veau = Veal blanquette | meat
		Blood soup = Czernina, Duck blood soup | meat?
		Blueberry soup = Bilberry soup, Blåbärssoppa
		Bo kho = Vietnamese beef stew | noodle? meat asia
		Bob chorba = Bulgarian bean soup | bean meat? veg?
		*Bone broth | meat?
		Booyah | bean? meat
		*Borscht = Borsch, *Beet soup, *Beetroot soup | bean? meat? veg
		*Bouillabaisse | fish
		*Bouillon | meat?
		Bourride | fish
		Bread soup | meat?
		*Broccoli and Stilton soup = Broccoli and blue cheese soup, Stilton and broccoli soup | veg
		*Broccoli cheddar soup = *Broccoli cheese soup, Broccoli and cheese soup, Broccoli and cheddar soup, Cheddar broccoli soup | veg
		*Broccoli soup = *Cream of broccoli soup | veg
		Brodetto = Brudet | fish
		*Broth = Stock | fish? meat?
		Brown Windsor soup = Windsor soup | meat
		*Brunswick stew | bean meat
		Budae jjigae = Army stew, Army base stew | noodle bean? meat asia
		Buddha jumps over the wall | fish meat asia
		*Buffalo chicken soup = Buffalo chicken chowder | meat
		Bún bò Huế = Hue beef noodle soup | noodle meat asia
		Bún riêu | fish noodle meat? asia
		Burgoo | bean? meat
		Buridda | fish
		Butter bean soup = Lima bean soup | bean meat? veg?
		*Butternut squash soup = *Butternut soup, Butternut squash bisque | veg
		Cabbage roll soup = Stuffed cabbage soup, Unstuffed cabbage roll soup | meat veg?
		*Cabbage soup = Cabbage stew | meat? veg
		Cacciucco | fish
		Caldeirada = Portuguese fish stew | fish
		Caldillo de congrio = Conger eel soup | fish
		Caldo de camarón = Mexican shrimp soup | fish
		*Caldo de pollo = Mexican chicken soup | meat
		Caldo de queso
		Caldo de res = Mexican beef soup | meat
		Caldo gallego = Galician soup | bean meat
		Caldo tlalpeño | bean meat
		Caldo verde | meat
		Callaloo = Callaloo soup | fish? meat?
		Canh chua = Vietnamese sour soup | fish asia
		Canja = Canja de galinha | noodle? meat
		Carbonnade = Carbonade flamande, Flemish beef stew, Flemish stew | meat
		Carne guisada | meat
		*Carrot and coriander soup = Carrot coriander soup | veg
		*Carrot and ginger soup = *Carrot ginger soup | veg
		Carrot and lentil soup = Lentil and carrot soup | bean veg
		*Carrot soup = Cream of carrot soup | veg
		*Cassoulet | bean meat
		Cauliflower cheese soup = Cauliflower and cheese soup | veg
		*Cauliflower soup = *Cream of cauliflower soup | veg
		Cawl = Welsh lamb stew | meat
		Celeriac soup = Celery root soup | veg
		*Celery soup = *Cream of celery soup | veg
		Champon | fish noodle meat asia
		Chankonabe = Sumo stew | fish? noodle? meat asia
		*Cheese soup = *Cheddar cheese soup, Cheddar soup
		*Cheeseburger soup | meat
		Cherry soup = Sour cherry soup, Hungarian cherry soup
		Chestnut soup
		*Chicken and corn soup = *Chicken and sweetcorn soup, Chicken corn soup, Chicken sweetcorn soup, Sweetcorn and chicken soup | noodle? meat asia? veg?
		*Chicken and dumplings = Chicken and dumpling soup, Chicken dumpling soup | meat
		*Chicken and leek soup | meat veg?
		*Chicken and mushroom soup = Chicken mushroom soup | meat veg?
		*Chicken and rice soup = *Chicken rice soup | meat
		*Chicken and vegetable soup = *Chicken vegetable soup | noodle? bean? meat veg?
		*Chicken and wild rice soup = *Chicken wild rice soup | meat
		*Chicken broth = *Chicken stock | meat?
		Chicken cacciatore = Cacciatore | meat
		*Chicken corn chowder = Chicken and corn chowder | meat veg?
		*Chicken enchilada soup | bean? meat
		*Chicken gnocchi soup = Chicken and gnocchi soup | noodle? meat
		*Chicken gumbo = *Chicken and sausage gumbo | meat
		Chicken mull | meat
		*Chicken noodle soup | noodle meat
		Chicken orzo soup = Lemon chicken orzo soup | noodle meat
		Chicken paprikash | meat
		Chicken pot pie soup | meat
		*Chicken ramen | noodle meat asia
		*Chicken soup | noodle? meat
		*Chicken stew = Chicken casserole | meat
		*Chicken tortilla soup | bean? meat
		*Chickpea soup = Chickpea stew, Garbanzo bean soup | bean meat? veg?
		*Chili = *Chili con carne, *Chilli, *Chilli con carne, Beef chili | bean? meat veg?
		Chili verde = Pork chili verde, Green chile stew | meat veg?
		Cholent = Hamin | bean meat
		Chorba = Shorba, Ciorbă | meat? asia?
		*Chowder | fish?
		Cincinnati chili | noodle? bean? meat
		*Cioppino | fish
		*Clam chowder | fish meat?
		Clam soup | fish
		Cocido = Cocido madrileño | bean meat
		*Cock-a-leekie | meat veg?
		*Coconut curry soup | asia?
		*Coconut soup | fish? meat? asia?
		Cod chowder | fish
		Coddle = Dublin coddle | meat
		Cold borscht = Cold beet soup, Chłodnik, Šaltibarščiai | veg
		Conch chowder | fish
		*Consommé = Beef consommé, Chicken consommé | meat?
		*Coq au vin | meat
		*Corn chowder = *Sweetcorn chowder, Potato corn chowder, Corn and potato chowder | meat? veg
		*Corn soup = *Sweetcorn soup, Cream of corn soup | veg
		Cotriade | fish
		Courgette soup = *Zucchini soup | veg
		Cowboy stew = Cowboy soup | bean meat
		Crab and corn chowder = *Corn and crab chowder, Crab corn chowder | fish veg?
		Crab and corn soup = Crab and sweetcorn soup, Corn and crab soup | fish asia veg?
		*Crab bisque | fish
		Crab chowder | fish
		*Crab soup = Maryland crab soup, *Cream of crab soup, Partan bree | fish
		Crawfish bisque = Crayfish bisque | fish
		*Cream of chicken soup = *Creamy chicken soup | meat
		Cream of shrimp soup | fish
		*Cream of vegetable soup | veg?
		Cream stew = White stew | meat? asia
		*Cucumber soup = Cold cucumber soup | veg
		*Cullen skink | fish
		Curried parsnip soup = Spicy parsnip soup | veg
		*Curry noodle soup | fish? noodle meat? asia
		*Dal = Daal, *Dhal, Dahl | bean asia
		Dashi | fish asia
		Daube = Daube provençale | meat
		Doenjang jjigae = Korean soybean stew, Soybean paste stew | fish? bean? meat? asia
		Doro wat = Ethiopian chicken stew | meat
		Duck noodle soup = Duck soup noodles | noodle meat asia
		*Duck soup | meat
		*Dumpling soup | meat? asia?
		Eel soup | fish
		*Egg drop soup = *Egg flower soup, Egg soup | meat? asia
		Eggplant soup = Aubergine soup, Aubergine stew, Eggplant stew | veg
		Egusi soup | fish? meat?
		Eintopf = German stew | bean? meat?
		Escarole soup = Escarole and bean soup | bean? meat? veg
		*Étouffée = *Crawfish étouffée, Shrimp étouffée | fish
		Fabada = Fabada asturiana | bean meat
		Fasolada = Greek bean soup | bean veg?
		*Feijoada = Brazilian black bean stew | bean meat
		Fennel soup | veg
		Fesenjan | meat asia
		Fifteen bean soup = 15 bean soup | bean meat? veg?
		Fish ball soup = Fish ball noodle soup | fish noodle? asia
		*Fish chowder | fish
		Fish head soup | fish asia
		Fish maw soup | fish asia
		*Fish soup | fish
		*Fish stew = Fisherman's stew | fish
		Fisherman's soup = Halászlé, Hungarian fish soup | fish
		*French onion soup | meat? veg
		Frittatensuppe = Pancake soup, Flädlesuppe | meat?
		Frogmore stew = Low country boil | fish meat veg?
		Fruit soup = Fruktsoppa
		Galbitang = Short rib soup | noodle? meat asia
		Game soup = Game stew | meat
		Gamjatang = Pork bone soup | meat asia
		Garbure | bean? meat
		*Garlic soup = Sopa de ajo | veg
		*Gazpacho
		Gheimeh | bean meat asia
		Ghormeh sabzi = Persian herb stew | bean meat asia
		Goat soup = Goat stew | meat
		Goat water | meat
		*Goulash = *Hungarian goulash, *Beef goulash, Gulasch, Gulyás | noodle? meat
		Green bean soup | bean veg
		Groundnut stew = Peanut stew, Maafe, Peanut soup, Groundnut soup | bean? meat?
		*Guinness stew = Beef and Guinness stew, Irish beef stew, Beef and ale stew, Steak and ale stew | meat
		*Gumbo | fish? meat?
		Guyanese pepperpot | meat
		Hae mee = Prawn mee, Prawn noodle soup | fish noodle meat? asia
		Haleem | bean meat asia
		*Ham and bean soup = *Bean and ham soup, White bean and ham soup | bean meat veg?
		Ham and lentil soup = *Lentil and ham soup | bean meat veg?
		*Ham and potato soup = Potato and ham soup | meat veg?
		*Ham soup = Ham bone soup | bean? meat
		*Hamburger soup = Ground beef soup, Hamburger stew | noodle? bean? meat
		Harira = Moroccan soup | noodle? bean meat?
		Hasenpfeffer | meat
		Hochepot | meat
		*Hot and sour soup | bean? meat? asia
		*Hot pot = Chinese hot pot, Steamboat | fish? noodle? meat? asia
		Inubaran | meat asia
		*Irish stew = Irish lamb stew | meat
		Istrian stew = Jota | bean meat
		Italian sausage soup | noodle? bean? meat
		*Italian wedding soup = *Wedding soup, Minestra maritata | noodle meat
		Jjamppong | fish noodle meat? asia
		Jjigae = Korean stew | fish? meat? asia
		Jugged hare | meat
		Kaldereta = Caldereta | meat asia?
		*Kale soup = Portuguese kale soup | bean? meat? veg
		Kalguksu = Knife-cut noodle soup | fish? noodle meat? asia
		Kapuska | meat? asia?
		Kare-kare | meat asia
		Kenchinjiru | asia
		Khao soi | noodle meat asia
		Kharcho | meat asia?
		Khash | meat
		*Kidney bean soup = Red kidney bean soup, Kidney bean stew | bean meat? veg?
		*Kimchi stew = Kimchi jjigae, *Kimchi soup | fish? meat? asia
		Knoephla soup
		Kuy teav = Hủ tiếu, Phnom Penh noodle soup | fish? noodle meat asia
		Lagman | noodle meat asia
		*Laksa = Curry laksa, Curry mee, Asam laksa | fish? noodle meat? asia
		*Lamb stew = *Mutton stew, Lamb casserole | meat
		*Lancashire hotpot | meat
		*Lasagna soup = Lasagne soup | noodle meat
		Lecsó | meat?
		*Leek and potato soup = *Potato leek soup, *Potato and leek soup, Leek potato soup | veg
		*Leek soup | veg
		*Lemon chicken soup = Chicken lemon soup, Lemon chicken and rice soup | noodle? meat
		Lentil and bacon soup = Bacon and lentil soup | bean meat veg?
		*Lentil soup = *Lentil stew, Green lentil soup, Brown lentil soup | bean meat? asia? veg?
		Lettuce soup = Cream of lettuce soup | veg
		Liver dumpling soup | meat
		*Lobster bisque | fish
		Lobster chowder | fish
		Lobster stew = Lobster soup | fish
		Locro | bean? meat?
		Lohikeitto = Finnish salmon soup, *Salmon soup | fish
		Lomi | noodle meat asia
		Lotus root soup | meat? asia veg
		Luosifen = River snail noodles | noodle asia
		*Macaroni soup | noodle meat?
		Maeuntang = Korean spicy fish stew | fish asia
		Mami | noodle meat asia
		Mandu-guk = Korean dumpling soup | meat asia
		*Manhattan clam chowder = Red clam chowder | fish meat?
		Mannish water | meat
		Matelote | fish
		*Matzo ball soup = *Matzah ball soup | noodle? meat?
		*Meatball soup = Meatball stew | noodle? meat
		Melon soup = Cantaloupe soup
		*Menudo | meat
		*Minestrone | noodle bean meat?
		*Miso ramen | noodle bean? meat? asia
		*Miso soup = *Miso | fish? bean? asia
		*Mock turtle soup | meat
		Mohinga | fish noodle asia
		Mole de olla | meat
		Moqueca = Brazilian fish stew | fish
		*Mulligan stew = Hobo stew | bean? meat
		*Mulligatawny | bean? meat? asia?
		*Mushroom barley soup = Mushroom and barley soup | meat? veg
		*Mushroom soup = *Cream of mushroom soup, *Mushroom stew, Wild mushroom soup, Mushroom bisque | veg
		Mussel soup = Mussel stew, Mussel chowder | fish
		Nabe = Nabemono | fish? meat? asia
		Naengmyeon = Korean cold noodles | noodle meat? asia
		Navarin = Navarin of lamb | meat
		*Navy bean soup = *Senate bean soup | bean meat? veg?
		Nettle soup | veg?
		*New England clam chowder = White clam chowder, Boston clam chowder | fish meat?
		Nihari | meat asia
		Nikujaga | meat asia
		Nilaga | meat asia
		*Noodle soup = Chinese noodle soup | fish? noodle meat? asia?
		Oden | fish asia
		Okra soup = Okra stew, Bamia | fish? meat? asia? veg
		Okroshka | meat?
		Olla podrida | bean meat
		*Onion soup = Cream of onion soup | meat? veg
		*Oxtail soup = Oxtail stew | meat
		Oyster chowder | fish
		*Oyster stew = Oyster soup, Oyster bisque | fish
		Palm nut soup = Banga soup | fish? meat?
		Pappa al pomodoro = Tuscan tomato bread soup | veg
		*Parsnip soup | veg
		*Pasta e fagioli = *Pasta fagioli, Pasta fazool, Pasta and bean soup | noodle bean meat? veg?
		Pasta soup | noodle
		Pasulj = Serbian bean soup | bean meat? veg?
		*Pea and ham soup = *Split pea and ham soup, Ham and pea soup | bean meat veg
		Pea and mint soup = Minted pea soup | bean veg
		*Pea soup = *Green pea soup | bean meat? veg
		Pepper pot = Philadelphia pepper pot | meat veg?
		Pepper soup | fish? meat? veg?
		Peruvian chupe = Chupe, Chupe de camarones | fish
		*Pho = Beef pho, Chicken pho, Phở bò, Phở gà, Vietnamese noodle soup | noodle meat asia
		Pichelsteiner | meat
		*Pickle soup = Dill pickle soup | veg?
		Pork noodle soup | noodle meat asia?
		*Pork stew = Pork casserole | meat
		Pörkölt | meat
		*Pot-au-feu | meat
		Potato and bacon soup = Bacon and potato soup | meat veg?
		Potato cheese soup = Cheesy potato soup, Potato and cheese soup | veg
		*Potato soup = *Cream of potato soup, Potato chowder, Potato stew | meat? veg
		Potée | meat
		Potjiekos | meat
		Pottage = Potage | meat?
		*Pozole = Posole | meat
		Puchero | bean? meat
		*Pumpkin soup = Pumpkin bisque, Cream of pumpkin soup | veg
		*Rabbit stew | meat
		*Ragout | meat?
		*Ramen = *Ramen noodle soup, *Instant ramen, Cup Noodles, Instant noodles | fish? noodle meat? asia
		Ramyeon = Korean ramen | noodle meat? asia
		Rasam | bean? asia
		Rassolnik | meat?
		*Ratatouille
		Ravioli soup | noodle
		Red bean soup = Hong dou tang, Zenzai | bean asia veg?
		*Red lentil soup = Turkish lentil soup | bean asia? veg?
		Red peas soup | bean meat?
		*Red pepper soup = Roasted red pepper soup | veg
		Rhode Island clam chowder = Clear clam chowder | fish meat?
		Ribollita = Tuscan bread soup | bean
		Rice soup | meat? asia?
		Root vegetable soup = Root vegetable stew | veg?
		Saimin | fish? noodle meat? asia?
		*Salmon chowder | fish
		Salmorejo
		*Sambar | bean asia
		Samgyetang = Ginseng chicken soup | meat asia
		Sancocho | meat
		Sauerkraut soup = Kapusniak, Sauerkraut stew | meat? veg?
		Sausage and bean soup = Sausage and bean stew | bean meat
		Sausage and cabbage soup = Cabbage and sausage soup | meat veg?
		Sausage and kale soup = Sausage kale soup, Kale and sausage soup | meat veg?
		Sausage and lentil soup | bean meat
		Sausage and potato soup = Potato and sausage soup | meat veg?
		*Sausage soup = Sausage stew, Sausage casserole | meat
		Sayur asem | asia
		Sayur lodeh | asia
		*Scotch broth | bean? meat
		*Scouse = Lobscouse | meat
		*Seafood bisque | fish
		*Seafood chowder | fish
		*Seafood gumbo = *Shrimp gumbo | fish
		*Seafood soup = Caldo de mariscos, Sopa de mariscos | fish
		*Seafood stew | fish
		*Seaweed soup = Miyeok-guk | fish? meat? asia?
		Seolleongtang = Ox bone soup | noodle? meat asia
		*Shabu-shabu | noodle? meat asia
		*Shark fin soup = Shark's fin soup | fish meat? asia
		Shchi = Russian cabbage soup | meat? veg
		*She-crab soup | fish
		Shio ramen | fish? noodle meat? asia
		Shoyu ramen | fish? noodle meat? asia
		*Shrimp bisque = Prawn bisque | fish
		*Shrimp chowder = Shrimp and corn chowder, Prawn chowder | fish
		*Shrimp soup = Prawn soup | fish
		Shurpa | meat asia
		Sinigang | fish? meat? asia
		Sliced fish soup | fish noodle? asia
		Slumgullion | noodle? meat
		Smoked haddock chowder = Haddock chowder | fish
		*Soba = Soba noodle soup, Soba noodles | fish? noodle asia
		Solyanka | fish? meat?
		Soondubu jjigae = Soft tofu stew, *Tofu soup, Tofu stew | fish? bean? meat? asia
		Sopa de fideo = Fideo soup | noodle
		Sopa de lima = Mexican lime soup | meat
		Sorrel soup = Shchav, Green borscht | veg?
		Soto ayam = Soto, Indonesian chicken soup | noodle? meat asia
		Soup joumou = Haitian pumpkin soup | noodle? meat veg
		Spezzatino = Italian beef stew | meat
		*Spinach soup = Cream of spinach soup | veg
		*Split pea soup = Yellow pea soup, Yellow split pea soup, Swedish pea soup, Dutch pea soup, Snert, Erwtensoep, French Canadian pea soup | bean meat? veg
		Spring vegetable soup | veg?
		*Squash soup = Squash bisque, Acorn squash soup | veg
		Steak and potato soup | meat veg?
		Steak soup | meat
		Stifado = Greek beef stew | meat
		Stone soup | bean? meat?
		Stovies | meat
		Stracciatella = Italian egg drop soup | meat?
		*Stuffed pepper soup | meat veg
		*Sukiyaki | noodle? meat asia
		*Sweet potato soup = Sweet potato bisque, Sweet potato stew | veg
		*Taco soup | bean meat
		*Tagine = *Lamb tagine, Moroccan stew, Tajine, Chicken tagine | meat?
		Tarator = Bulgarian cucumber soup | veg
		Tarhana | asia?
		*Texas chili | meat
		Tharid | meat asia
		Three bean chili = Bean chili | bean meat? veg?
		Three bean soup = Mixed bean soup | bean meat? veg?
		Thukpa = Tibetan noodle soup | noodle meat? asia
		Tinola | meat asia
		Tom kha gai = *Tom kha, Thai coconut soup, Thai coconut chicken soup | meat asia
		*Tom yum = *Tom yum goong, Tom yam | fish? noodle? meat? asia
		Tomato and egg soup = Tomato egg drop soup | asia veg
		Tomato and lentil soup = Lentil and tomato soup | bean veg
		*Tomato and red pepper soup = Roasted red pepper and tomato soup, Red pepper and tomato soup | veg
		Tomato and rice soup = Tomato rice soup | veg
		*Tomato basil soup = *Tomato and basil soup, Tomato basil bisque | veg
		*Tomato bisque | veg
		Tomato florentine soup | noodle? veg
		*Tomato soup = *Cream of tomato soup, *Roasted tomato soup | veg
		Tonjiru = Butajiru | meat asia
		*Tonkotsu ramen = Tonkotsu, Pork ramen | noodle meat asia
		*Tortellini soup = Tortellini in brodo | noodle meat?
		*Tortilla soup = Sopa de tortilla, Sopa azteca | bean? meat?
		*Tripe soup = Tripe stew, Flaki, İşkembe | meat asia?
		Tteokguk = Rice cake soup | meat? asia
		*Turkey and rice soup = Turkey and wild rice soup, Turkey rice soup | meat
		*Turkey chili = Turkey chilli | bean? meat
		*Turkey noodle soup | noodle meat
		*Turkey soup = Turkey stew | noodle? meat
		Turnip soup | veg
		*Turtle soup | fish? meat? asia?
		Tuscan bean soup = *Tuscan white bean soup, Tuscan bean stew | bean veg?
		*Udon = *Udon noodle soup, Udon noodles | fish? noodle meat? asia
		Ukha = Russian fish soup | fish
		Veal stew | meat
		Vegetable barley soup | veg?
		*Vegetable broth = Vegetable stock | veg?
		*Vegetable noodle soup | noodle veg?
		*Vegetable soup = *Veggie soup, Veg soup, Mixed vegetable soup, Roasted vegetable soup, Winter vegetable soup | noodle? bean? veg?
		*Vegetable stew = Veggie stew | bean? veg?
		*Vegetarian chili = *Veggie chili, Vegetarian chilli, Veggie chilli, Vegan chili, Chili sin carne, Black bean chili | bean veg?
		Velouté
		Venison chili | bean? meat
		*Venison stew = Deer stew | meat
		*Vichyssoise = Cold leek and potato soup | veg
		*Watercress soup | veg
		Watermelon gazpacho = Watermelon soup
		Waterzooi | fish? meat?
		White bean and kale soup = Kale and white bean soup | bean veg
		*White bean soup = White bean stew, Cannellini bean soup | bean meat? veg?
		White borscht = Żurek, Sour rye soup | meat
		*White chicken chili = *Chicken chili, Chicken chilli, White chili, White bean chicken chili | bean meat
		Wild rice soup | meat?
		Wine soup
		Winter melon soup | meat? asia veg?
		*Wonton noodle soup = Wonton noodles, Wonton mee | fish? noodle meat? asia
		*Wonton soup | fish? noodle? meat asia
		Yakamein = Old Sober | noodle meat
		*Yogurt soup | asia?
		Yosenabe | fish? meat? asia
		Yukgaejang = Spicy beef soup | meat asia
		Zarzuela | fish
		Zōni | asia
		*Zuppa toscana = Tuscan soup | bean? meat
	`,
	filler: ["soup", "soups", "soop", "soupe"],
	wrong: [
		{ say: ["Soup", "Stew", "Soup of the day", "Homemade soup", "Canned soup"], why: "That's the whole group. Name one kind." },
		{ say: ["Curry", "Chicken curry", "Beef curry", "Green curry", "Thai green curry", "Red curry", "Thai curry", "Katsu curry", "Massaman curry", "Tikka masala", "Chicken tikka masala", "Vindaloo", "Korma", "Rogan josh", "Rendang", "Butter chicken"], why: "That's usually called a curry, not a soup or a stew." },
		{ say: ["Jambalaya", "Paella", "Risotto", "Congee", "Porridge", "Oatmeal", "Grits", "Cream of wheat", "Biryani", "Fried rice"], why: "That's a rice or grain dish, not a soup or a stew." },
		{ say: ["Casserole", "Tuna casserole", "Shepherd's pie", "Cottage pie", "Pot pie", "Meatloaf"], why: "That's baked in a dish. It isn't a soup or a stew." },
		{ say: ["Spaghetti", "Spaghetti bolognese", "Mac and cheese", "Pad thai", "Chow mein", "Lo mein", "Yakisoba", "Chop suey", "Stir fry"], why: "That one doesn't come in a broth." },
		{ say: ["Pot roast", "Pulled pork", "Corned beef", "Roast beef", "Osso buco"], why: "That's a meat dish, not a soup or a stew." },
		{ say: ["Gravy", "Sauce", "Tomato sauce", "Marinara", "Bolognese", "Ragu", "Salsa", "Salsa verde", "Ketchup", "Hummus", "Guacamole", "Fondue", "Queso", "Chili sauce"], why: "That's a sauce or a dip, not a soup or a stew." },
		{ say: ["Salad", "Sandwich", "Chili dog", "Hot dog", "Burger", "Kebab", "Pizza", "Mashed potatoes", "Baked beans", "Refried beans", "Sushi"], why: "You don't need a soup spoon for that one." },
		{ say: ["Cracker", "Crackers", "Crouton", "Croutons", "Bread bowl", "Oyster cracker", "Bouillon cube", "Stock cube", "Grilled cheese"], why: "That goes in a soup or beside it." },
		{ say: ["Campbell's", "Progresso", "Heinz", "Lipton", "Panera", "Knorr", "Maruchan", "Top Ramen", "Baxters"], why: "That's a brand or a shop. Name one of its soups." },
		{ say: ["Cereal", "Tea", "Coffee", "Smoothie", "Water"], why: "That one isn't a soup, even if it comes in a bowl or a cup." },
	],
});
