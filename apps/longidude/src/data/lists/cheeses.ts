import { list } from "../list.ts";

export default list({
	id: "cheeses",
	one: "cheese",
	source: [
		"https://en.wikipedia.org/wiki/List_of_cheeses",
		"https://en.wikipedia.org/wiki/List_of_French_cheeses",
		"https://en.wikipedia.org/wiki/List_of_Italian_cheeses",
		"https://en.wikipedia.org/wiki/List_of_British_cheeses",
		"https://en.wikipedia.org/wiki/List_of_blue_cheeses",
		"https://en.wikipedia.org/wiki/List_of_sheep_milk_cheeses",
		"https://en.wikipedia.org/wiki/List_of_goat_cheeses",
	],
	checked: "2026-12-22",
	filler: ["cheese"],
	facts: {
		france: { ask: "cheese from France", miss: "That one isn't from France." },
		italy: { ask: "cheese from Italy", miss: "That one isn't from Italy." },
		britain: { ask: "cheese from Britain", miss: "That one isn't from Britain." },
		blue: { ask: "blue cheese", miss: "That one isn't a blue cheese." },
		ewe: { ask: "cheese made from sheep's or goat's milk", miss: "That one isn't made from sheep's or goat's milk." },
	},
	names: `
		*Cheddar | britain
		*Stilton = Blue Stilton | britain blue
		White Stilton | britain
		*Red Leicester = Leicester | britain
		*Double Gloucester | britain
		Single Gloucester | britain
		Gloucester | britain
		*Cheshire | britain
		Blue Cheshire = Cheshire Blue | britain blue
		*Lancashire | britain
		*Wensleydale | britain ewe? blue?
		Blue Wensleydale = Wensleydale Blue | britain blue
		Derby | britain
		Sage Derby | britain
		*Caerphilly | britain
		Cornish Yarg = Yarg | britain
		Shropshire Blue | britain blue
		Dorset Blue Vinny = Blue Vinny, Dorset Blue, Dorset Blue Vinney | britain blue
		Cornish Blue | britain blue
		Oxford Blue | britain blue
		Yorkshire Blue | britain blue
		Blacksticks Blue = Blacksticks | britain blue
		Devon Blue | britain blue
		Exmoor Blue | britain blue
		Buxton Blue | britain blue
		Brighton Blue | britain blue
		Barkham Blue | britain blue ewe?
		Bath Blue | britain blue
		Isle of Wight Blue | britain blue
		Cote Hill Blue | britain blue
		Blue Monday | britain blue
		Lanark Blue | britain blue ewe
		Dunsyre Blue | britain blue
		Strathdon Blue | britain blue
		Hebridean Blue | britain blue
		Beenleigh Blue | britain blue ewe
		Harbourne Blue | britain blue ewe
		Perl Las | britain blue
		Dovedale | britain blue
		Stichelton | britain blue
		Lymeswold | britain blue
		Renegade Monk | britain blue?
		Stinking Bishop | britain
		Lincolnshire Poacher | britain
		Hereford Hop | britain
		Staffordshire | britain
		Baron Bigod | britain
		Tunworth | britain
		Winslade | britain
		Waterloo | britain
		Wigmore | britain ewe
		Spenwood | britain ewe
		Berkswell | britain ewe
		Sussex Slipcote = Slipcote | britain ewe
		Duddleswell | britain ewe
		Croglin | britain ewe
		Parlick Fell | britain ewe
		Yorkshire Fettle = Fine Fettle Yorkshire, Yorkshire Feta | britain ewe
		Ticklemore | britain ewe
		Golden Cross | britain ewe
		Ragstone | britain ewe
		Dorstone | britain ewe
		Innes Button | britain ewe
		Kidderton Ash | britain ewe
		Pantysgawn | britain ewe
		Cotherstone | britain
		Swaledale | britain ewe?
		Coverdale | britain
		Bath Soft | britain
		Rollright | britain
		Ogleshield | britain
		Cotswold | britain
		Huntsman | britain blue?
		Red Windsor | britain
		Black Bomber | britain
		Y Fenni | britain
		Perl Wen | britain
		Harlech | britain
		Tintern | britain
		Teifi | britain
		Isle of Mull = Mull Cheddar | britain
		Dunlop | britain
		Teviotdale | britain
		Bonchester | britain
		Crowdie | britain
		Caboc | britain
		Sussex Charmer | britain
		Applewood = Smoked Applewood, Applewood smoked | britain
		Mexicana | britain
		Cathedral City | britain
		Pilgrims Choice | britain
		Davidstow | britain
		Godminster | britain
		Cornish Brie | britain
		Somerset Brie | britain
		Dairylea | britain?
		Primula | britain?
		Cashel Blue | blue
		Crozier Blue | blue ewe
		Durrus
		Gubbeen
		Milleens
		Coolea
		Ardrahan
		Cooleeney | ewe?
		Dubliner
		St Tola = Saint Tola | ewe
		Corleggy | ewe
		*Brie | france
		Brie de Meaux | france
		Brie de Melun | france
		Blue Brie | france? blue
		*Camembert = Camembert de Normandie | france
		*Roquefort | france blue ewe
		*Port Salut | france
		*Boursin | france
		Reblochon | france
		Munster = Munster-Géromé | france
		Comté = Gruyère de Comté | france
		Beaufort | france
		Cantal | france
		Salers | france
		Laguiole | france
		Morbier | france
		Abondance | france
		Mimolette | france
		Maroilles = Marolles | france
		Livarot | france
		Pont-l'Évêque | france
		Neufchâtel | france
		Époisses | france
		Langres | france
		Chaource | france
		Coulommiers | france
		Brillat-Savarin | france
		Délice de Bourgogne | france
		Saint-André = St André | france
		Saint-Nectaire = St Nectaire | france
		Saint-Marcellin = St Marcellin | france ewe?
		Saint-Félicien = St Félicien | france ewe?
		Saint-Paulin = St Paulin | france
		Saint Albray = St Albray | france
		Saint Agur = St Agur, Saint Agur Blue | france blue
		Explorateur | france
		Soumaintrain | france
		Chaumes | france
		Caprice des Dieux | france
		Fromager d'Affinois | france
		Carré de l'Est | france
		Cancoillotte | france
		Boulette d'Avesnes | france
		Vieux-Boulogne | france
		Trou du Cru | france
		Pavé d'Auge | france
		Olivet cendré | france
		Boursault | france
		Roulé | france
		Saint Môret = St Môret | france
		Brousse du Rove = Brousse | france ewe
		Gaperon | france
		Mont des Cats | france
		Cîteaux = Abbaye de Cîteaux | france
		Tamié = Abbaye de Tamié | france
		Mont d'Or = Vacherin Mont d'Or | france
		Tomme | france? ewe?
		Tomme de Savoie | france
		Tomme des Pyrénées | france ewe?
		Tome des Bauges | france
		Raclette | france?
		Fromage blanc | france
		Fromage frais | france
		Faisselle | france ewe?
		Bleu d'Auvergne | france blue
		Bleu de Bresse | france blue
		Bleu de Gex | france blue
		Bleu des Causses | france blue
		Bleu du Vercors = Bleu du Vercors-Sassenage | france blue
		Fourme d'Ambert | france blue
		Fourme de Montbrison | france blue
		*Goat's cheese = *Goat cheese, Goats' milk cheese, Goat milk cheese | ewe
		Chèvre | france ewe
		Sheep's cheese = Sheep cheese, Sheep's milk cheese, Sheep milk cheese, Ewe's cheese, Ewe's milk cheese | ewe
		Chevrotin | france ewe
		Chabichou = Chabichou du Poitou | france ewe
		Crottin de Chavignol = Crottin, Chavignol | france ewe
		Valençay | france ewe
		Sainte-Maure = Sainte-Maure de Touraine | france ewe
		Selles-sur-Cher | france ewe
		Pouligny-Saint-Pierre = Pouligny | france ewe
		Bûcheron = Bûche de chèvre | france ewe
		Banon | france ewe
		Rocamadour | france ewe
		Cabécou | france ewe
		Picodon | france ewe
		Pélardon | france ewe
		Charolais | france ewe
		Mâconnais | france ewe
		Rigotte de Condrieu = Rigotte | france ewe
		Chavroux | france ewe
		Brocciu = Broccio | france ewe
		Pérail | france ewe
		Ossau-Iraty | france ewe
		Etorki | france ewe
		P'tit Basque = Petit Basque | france ewe
		Abbaye de Belloc | france ewe
		*Babybel = Mini Babybel | france
		*Laughing Cow = La Vache qui rit | france
		Kiri | france
		*Parmesan = Parmigiano-Reggiano, Parmigiano | italy
		*Mozzarella = Fior di latte | italy
		Buffalo mozzarella = Mozzarella di bufala | italy
		*Ricotta | italy ewe?
		Ricotta salata | italy ewe?
		Pepato | italy ewe
		*Mascarpone | italy
		*Gorgonzola | italy blue
		Dolcelatte | italy blue
		Blu di bufala | italy blue
		*Pecorino | italy ewe
		*Pecorino Romano | italy ewe
		Pecorino Sardo | italy ewe
		Pecorino Toscano | italy ewe
		Pecorino Siciliano | italy ewe
		Fiore Sardo | italy ewe
		Canestrato | italy ewe
		Moliterno | italy ewe
		Marzolino | italy ewe?
		Piacentinu = Piacentinu Ennese | italy ewe
		Casciotta d'Urbino | italy ewe
		Casu marzu = Maggot cheese | italy ewe
		Murazzano | italy ewe
		Caprino | italy ewe?
		La Tur | italy ewe?
		Robiola | italy ewe?
		Caciotta | italy ewe?
		Primo sale | italy ewe?
		Tuma | italy ewe?
		Toma | italy ewe?
		Bra | italy ewe?
		Raschera | italy ewe?
		Castelmagno | italy ewe? blue?
		Bitto | italy ewe?
		Formaggio di fossa | italy ewe?
		Grana Padano = Grana | italy
		*Provolone | italy
		Provola | italy
		Scamorza | italy
		Caciocavallo | italy ewe?
		Burrata | italy
		Stracciatella | italy
		Bocconcini | italy
		Fontina | italy
		Fontal | italy
		Taleggio | italy
		Asiago | italy
		Bel Paese | italy
		Stracchino | italy
		Crescenza | italy
		Squacquerone | italy
		Quartirolo Lombardo = Quartirolo | italy
		Montasio | italy
		Monte Veronese | italy
		Piave | italy
		Ragusano | italy
		Ubriaco = Drunken cheese | italy
		Valtellina Casera | italy
		Vezzena | italy
		Sottocenere | italy
		*Emmental = Emmentaler, Emmenthal, Emmenthaler | france?
		*Gruyère | france?
		*Swiss cheese
		Baby Swiss
		Appenzeller
		Tête de Moine
		Sbrinz
		Vacherin | france?
		Vacherin Fribourgeois = Fribourgeois
		L'Etivaz
		Sap Sago = Schabziger
		Belper Knolle
		*Edam
		*Gouda
		Leerdammer
		Maasdam = Maasdammer
		Leyden = Leiden
		Beemster
		Old Amsterdam
		Prima Donna
		Parrano
		*Limburger = Limburg
		Herve
		Maredsous
		Brussels cheese
		Chimay
		Passendale
		Cambozola | blue
		Bavaria Blu | blue
		Montagnolo | blue
		Österkron | blue
		Quark
		Tilsit = Tilsiter
		Butterkäse
		Bergkäse
		Harzer = Harz, Harzer Käse
		Handkäse
		Weisslacker
		Romadur
		Bavarian smoked = Bruder Basil
		Mondseer
		Liptauer | ewe?
		*Danish Blue = Danablu | blue
		Castello = Castello Blue | blue?
		Mycella | blue
		Saga | blue
		Ädelost | blue
		Aura | blue
		Kraftkar | blue
		Gamalost | blue?
		*Havarti
		Danbo
		Esrom
		Samsø
		Fynbo
		Maribo
		*Jarlsberg
		Brunost = Brown cheese, Norwegian brown cheese | ewe?
		Gjetost = Geitost | ewe
		Snøfrisk | ewe
		Norvegia
		Ridder
		Nøkkelost
		Västerbotten = Västerbottensost
		Prästost
		Herrgårdsost
		Hushållsost
		Grevé
		Leipäjuusto = Bread cheese, Juustoleipä | ewe?
		Svecia
		Oltermanni
		*Manchego | ewe
		Mahón
		Cabrales | blue ewe?
		Valdeón = Queso de Valdeón | blue ewe?
		Picón = Picón Bejes-Tresviso | blue ewe?
		Idiazabal | ewe
		Roncal | ewe
		Zamorano | ewe
		Torta del Casar | ewe
		La Serena | ewe
		Majorero | ewe
		Garrotxa | ewe
		Drunken goat = Murcia al vino | ewe
		Monte Enebro | ewe
		Ibores | ewe
		Payoyo | ewe
		Iberico | ewe?
		Burgos | ewe?
		Mató | ewe?
		Tetilla
		San Simón
		Arzúa-Ulloa
		Serra da Estrela | ewe
		Azeitão | ewe
		Serpa | ewe
		Évora | ewe
		Nisa | ewe
		Castelo Branco | ewe
		São Jorge
		*Feta | ewe
		*Halloumi | ewe?
		Anari | ewe
		Kefalotyri | ewe
		Kefalograviera | ewe
		Graviera | ewe?
		Kasseri | ewe
		Manouri | ewe
		Mizithra = Myzithra | ewe
		Anthotyros = Anthotyro | ewe
		Ladotyri | ewe
		Galotyri | ewe
		Xynotyro | ewe
		Kopanisti | ewe?
		Metsovone | ewe?
		Kashkaval | ewe?
		Sirene | ewe?
		Telemea | ewe?
		Bryndza | ewe?
		Brânză de burduf | ewe?
		Ġbejna | ewe
		Oscypek | ewe
		Oštiepok | ewe?
		Parenica | ewe?
		Pag cheese = Paški sir | ewe
		Niva | blue
		Rokpol | blue
		Hermelín
		Olomoucké tvarůžky = Olomouc cheese
		Twaróg = Tvorog
		Trappist = Trappista
		Sulguni
		Chechil | ewe?
		Beyaz peynir | ewe?
		Tulum | ewe?
		Akkawi | ewe?
		Nabulsi | ewe?
		Areesh
		Rumi | ewe?
		Mish
		Baladi | ewe?
		Basket cheese | ewe?
		Labneh | ewe?
		Jibneh Arabieh | ewe?
		Shanklish | ewe?
		Lighvan | ewe
		Testouri | ewe
		Tzfat = Safed cheese | ewe?
		Domiati
		*Paneer
		Chhena
		Chhurpi
		Bandel
		Rubing | ewe
		Kesong puti | ewe?
		Pule
		Kalari
		Sakura
		*Cottage cheese
		*Cream cheese = Soft cheese
		*Philadelphia = Philly
		Curd cheese = Cheese curds, Curds
		Farmer's cheese = Farmer cheese
		Pot cheese
		*Blue cheese = Bleu cheese | blue
		*American cheese = Kraft Singles
		*Processed cheese = Cheese slices
		*String cheese = Cheestrings, Cheese strings
		Smoked cheese
		*Monterey Jack = *Jack
		*Pepper Jack
		Dry Jack
		*Colby
		Colby-Jack = Cojack
		Marble cheese
		Brick cheese
		Muenster
		Provel
		Hoop cheese
		Pinconning
		Creole cream cheese
		Port wine cheese
		Beer cheese
		Pub cheese
		Cup cheese
		Liederkranz
		Teleme | ewe?
		Velveeta
		Cheez Whiz
		Easy Cheese = Spray cheese
		Maytag Blue | blue
		Point Reyes = Point Reyes Blue | blue
		Rogue River Blue | blue
		Bayley Hazen Blue = Bayley Hazen | blue
		Humboldt Fog | blue? ewe
		Midnight Moon | ewe
		Red Hawk
		Mt. Tam = Mount Tam
		Harbison
		Winnimere
		Oka
		Queso fresco | ewe?
		Queso blanco | ewe?
		Oaxaca = Quesillo
		Cotija
		Panela
		Chihuahua = Queso menonita
		Asadero
		Añejo | ewe?
		Requesón
		Minas
		Coalho
		Requeijão
		Catupiry
		Reggianito
		Cremoso
		Provoleta
		Prato = Queijo prato
		Canastra
		Chanco
		Queso campesino
		Queso Palmita = Palmita
		Cuajada
		Dragon's Breath Blue = Dragon's Breath | blue
		Roaring Forties | blue
		Kikorangi | blue
		Tasty cheese
	`,
	wrong: [
		{ say: ["Queso"], why: "Queso is Spanish for cheese. Name one kind." },
		{ say: ["Fromage", "Formaggio"], why: "That's only the word for cheese. Name one kind." },
		{ say: ["Hard cheese", "Grated cheese", "Sliced cheese"], why: "That fits many cheeses. Name one of them." },
		{ say: ["Tofu", "Bean curd"], why: "Tofu is made from soya beans." },
		{ say: ["Butter", "Margarine"], why: "That's a spread, not a cheese." },
		{ say: ["Yogurt", "Yoghurt", "Kefir", "Sour cream", "Crème fraîche", "Clotted cream", "Buttermilk"], why: "That's made from milk, but it isn't a cheese." },
		{ say: ["Lemon curd"], why: "Lemon curd is a spread made with eggs and butter." },
		{ say: ["Whey"], why: "Whey is the liquid left over from making cheese." },
		{ say: ["Head cheese"], why: "Head cheese is made of meat." },
		{ say: ["Cheesecake"], why: "Cheesecake is a pudding." },
		{ say: ["Fondue", "Macaroni cheese", "Macaroni and cheese", "Mac and cheese", "Welsh rarebit", "Cauliflower cheese", "Quiche", "Grilled cheese", "Nacho cheese", "Pimento cheese"], why: "That's something made with cheese." },
		{ say: ["Saganaki"], why: "Saganaki is a dish of fried cheese." },
		{ say: ["Vegan cheese", "Soy cheese", "Nutritional yeast"], why: "That one isn't made from milk." },
		{ say: ["Cracker", "Ritz"], why: "That goes under the cheese." },
	],
});
