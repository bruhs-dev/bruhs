import { list } from "../list.ts";

// Real rivers only: no lakes, canals, seas or straits, though the Humber and the East River are in, as people call them
// rivers. "River" is left off a name unless it follows an ordinary word, a first name or a city, as in "Yellow River". Rivers
// that share a name are one entry, and a fact is "?" when it holds only for a lesser one of them. "border" is a river that
// crosses or marks a border between two members of the United Nations, so the ones between England, Scotland and Wales are
// "?". "capital" is today's national capitals. Edinburgh, Cardiff and Belfast are "?".
export default list({
	id: "rivers",
	one: "river",
	source: [
		"https://en.wikipedia.org/wiki/List_of_river_systems_by_length",
		"https://en.wikipedia.org/wiki/List_of_drainage_basins_by_area",
		"https://en.wikipedia.org/wiki/List_of_rivers_of_Europe",
		"https://en.wikipedia.org/wiki/List_of_longest_rivers_of_the_United_States",
		"https://en.wikipedia.org/wiki/Major_rivers_of_the_United_Kingdom",
		"https://en.wikipedia.org/wiki/List_of_rivers_of_England",
	],
	checked: "2026-12-22",
	facts: {
		europe: { ask: "river in Europe", miss: "That one isn't in Europe." },
		britain: { ask: "river in Britain or Ireland", miss: "That one isn't in Britain or Ireland." },
		usa: { ask: "river in the United States", miss: "That one isn't in the United States." },
		asiafrica: { ask: "river in Asia or Africa", miss: "That one isn't in Asia or Africa." },
		border: { ask: "river that touches more than one country", miss: "That one stays in one country." },
		capital: { ask: "river that runs through a country's capital", miss: "That one doesn't run through a country's capital." },
	},
	names: `
		*Aare = Aar | europe capital
		Acheron | europe
		Adige = Etsch | europe
		*Aire | europe britain
		Aisne | europe
		Akerselva | europe capital
		*Alabama | usa
		Albany River
		*Allegheny | usa
		Allier | europe
		Altamaha | usa
		Alzette | europe border capital
		*Amazon | border
		Amber | europe britain
		*American River | usa
		*Amstel | europe capital
		Amu Darya = Oxus | asiafrica border
		*Amur = Heilong Jiang | asiafrica border
		*Anacostia | usa capital
		Androscoggin | usa
		Angara | asiafrica
		Aniene | europe capital
		Animas | usa
		Annan | europe britain
		Apalachicola | usa
		Apurímac
		Araguaia
		Aras = Araxes | europe? asiafrica border
		Ardèche | europe
		*Arkansas | usa
		*Arno | europe
		Arun | europe britain asiafrica? border?
		Ashley River | usa
		Assiniboine
		Atbara | asiafrica border
		Atchafalaya | usa
		*Athabasca
		Au Sable | usa
		Avoca | europe britain
		*Avon | europe britain usa?
		Awash | asiafrica
		Axe | europe britain
		Ayr | europe britain
		Bagmati | asiafrica border capital
		*Bann | europe britain
		Barada | asiafrica capital
		Barrow | europe britain
		Beas | asiafrica
		Benue | asiafrica border
		Berezina | europe
		Big Thompson | usa
		*Bighorn | usa
		Biobío
		Bitterroot | usa
		*Black River | europe? britain? usa asiafrica? border?
		Black Volta | asiafrica border
		Black Warrior | usa
		Blackfoot | usa
		*Blackwater | europe britain usa?
		*Blue Nile | asiafrica border capital
		Bogotá River | capital
		Boise River | usa
		*Bow River
		*Boyne | europe britain
		*Brahmaputra | asiafrica border
		Branco
		*Brandywine = Brandywine Creek | usa
		*Brazos | usa
		Brent | europe britain capital
		*Brisbane River
		*Bronx River | usa
		Buffalo River | usa asiafrica?
		Bug = Western Bug | europe border
		Burdekin
		Bure | europe britain
		Buriganga | asiafrica capital
		Bush | europe britain
		Cache la Poudre = Poudre | usa
		Calder | europe britain
		Caledon = Mohokare | asiafrica border capital
		Caloosahatchee | usa
		*Cam | europe britain
		Camel | europe britain
		Canadian River | usa
		Cape Fear | usa
		Caquetá = Japurá | border
		Caroní
		Carson River | usa
		Catawba | usa
		Cauca
		Cedar River | usa
		Chagres
		*Chao Phraya | asiafrica capital
		Charente | europe
		Chari = Shari | asiafrica border capital
		*Charles River | usa
		*Chattahoochee | usa
		Chattooga | usa
		Chenab | asiafrica border
		Cher | europe
		*Cherwell | europe britain
		Cheyenne River | usa
		*Chicago River | usa
		Chindwin | asiafrica
		Chobe = Kwando, Cuando | asiafrica border
		Choluteca | capital
		Churchill
		Ciliwung | asiafrica capital
		Cimarron | usa
		Clark Fork | usa
		Clearwater | usa
		Clutha
		Clwyd | europe britain
		*Clyde | europe britain
		Cocker | europe britain
		Colne | europe britain
		*Colorado | usa border
		*Columbia | usa border
		Concord River | usa
		*Congo = Zaire | asiafrica border capital
		*Connecticut | usa border?
		*Conwy = Conway | europe britain
		Cooper River | usa
		Coosa | usa
		Coquet | europe britain
		Corrib | europe britain
		Courantyne = Corentyne | border
		Crocodile River | asiafrica
		Cross River | asiafrica border
		Crouch | europe britain
		Cuanza = Kwanza | asiafrica
		*Cumberland | usa
		Cunene = Kunene | asiafrica border
		*Cuyahoga | usa
		Dâmbovița | europe capital
		*Dan | usa asiafrica?
		Dane | europe britain
		*Danube = Donau | europe border capital
		Darent = Darenth | europe britain
		Dargle | europe britain
		*Darling
		*Dart | europe britain
		Daugava = Western Dvina | europe border capital
		Deben | europe britain
		*Dee | europe britain border?
		*Delaware | usa
		Demerara | capital
		*Derwent | europe britain
		*Des Moines River | usa
		Des Plaines | usa
		Deschutes | usa
		Desna | europe border
		*Detroit River | usa border
		Deveron | europe britain
		*Dnieper = Dnipro | europe border capital
		*Dniester | europe border
		Dodder | europe britain capital
		Dolores | usa
		*Don | europe britain
		Donets = Seversky Donets | europe border
		Doon | europe britain
		*Dordogne | europe
		Doubs | europe border
		*Douro = Duero | europe border
		*Dove | europe britain
		Dovey = Dyfi | europe britain
		Drava = Drau | europe border
		Drin | europe border
		Drina | europe border
		Duddon | europe britain
		Durance | europe
		Duwamish | usa
		Earn | europe britain
		*East River | usa
		Ebbw | europe britain
		*Ebro | europe
		*Eden | europe britain
		Edisto | usa
		Eel River | usa
		*Elbe = Labe | europe border
		Elwha | usa
		Ely | europe britain capital?
		Ems | europe border?
		*Erne | europe britain border
		Esk | europe britain border?
		Essequibo
		Etowah | usa
		*Euphrates | asiafrica border
		Evenlode | europe britain
		*Exe | europe britain
		Fal | europe britain
		Feather River | usa
		Findhorn | europe britain
		Finn | europe britain border
		Fitzroy
		Flathead | usa border
		Fleet | europe britain capital
		*Flint River | usa
		Fly River | border
		*Forth | europe britain
		Fowey | europe britain
		Fox River | usa
		*Foyle | europe britain border
		*Fraser
		French Broad | usa
		Frome | europe britain
		Gallatin | usa
		*Gambia | asiafrica border capital?
		*Ganges = *Ganga | asiafrica border
		*Garonne | europe border
		Gatineau
		Gauley | usa
		Genesee | usa
		*Gila | usa
		Gironde | europe
		Glomma = Glåma | europe
		Godavari | asiafrica
		Göta älv = Gota | europe
		Grand River | usa
		Great Fish River | asiafrica
		*Great Ouse | europe britain
		Great Pee Dee = Pee Dee | usa
		*Green River | usa
		*Guadalquivir | europe
		*Guadalupe | usa
		Guadiana | europe border
		Guaire | capital
		Guaporé = Iténez | border
		Gunnison | usa
		Hackensack | usa
		*Han | asiafrica border? capital
		Harlem River | usa
		Havel | europe capital
		Hawkesbury
		Helmand | asiafrica border
		Hiwassee | usa
		Hodder | europe britain
		Hoh | usa
		Hood River | usa
		*Hooghly = Hugli | asiafrica
		Housatonic | usa
		Hrazdan | europe? asiafrica capital
		Huai | asiafrica
		Huangpu = Whangpoo | asiafrica
		*Hudson | usa
		Hull | europe britain
		*Humber | europe britain
		Humboldt | usa
		Hunter
		Huron River | usa
		Hutt
		*Iguazu = Iguaçu, Iguassu | border
		IJssel | europe
		Ili | asiafrica border
		*Illinois | usa
		Imjin | asiafrica border
		Indigirka | asiafrica
		*Indus | asiafrica border
		*Inn | europe border
		Iowa | usa
		*Irrawaddy = Ayeyarwady, Irawadi | asiafrica border?
		Irtysh | asiafrica border
		Irwell | europe britain
		Isar | europe border
		Isère | europe
		Ishim | asiafrica border capital
		*Isis | europe britain
		Isonzo = Soča | europe border
		Itchen | europe britain
		James River | usa
		Jefferson River | usa
		Jhelum | asiafrica border
		John Day | usa
		*Jordan | usa? asiafrica border
		Jubba = Juba | asiafrica border?
		Juniata | usa
		Juruá | border
		*Kabul River | asiafrica border capital
		Kafue | asiafrica
		Kagera | asiafrica border
		Kalamazoo River | usa
		Kallang | asiafrica capital
		Kama | europe
		Kamo | asiafrica
		Kanawha | usa
		*Kansas = Kaw | usa
		Kapuas | asiafrica
		Karun | asiafrica
		Kasai | asiafrica border
		Kaveri = Cauvery, Kaweri | asiafrica
		Kelani | asiafrica capital?
		Kelvin | europe britain
		Kenai | usa
		Kennebec | usa
		Kennet | europe britain
		Kent | europe britain
		*Kentucky | usa
		Kern | usa
		Kissimmee | usa
		*Klamath | usa
		Klang | asiafrica capital
		*Klondike
		Kolyma | asiafrica
		Kootenay = Kootenai | usa border
		Kosi = Koshi | asiafrica border
		Krishna | asiafrica
		Kuban | europe
		Kura = Mtkvari | europe? asiafrica border capital
		Kuskokwim | usa
		*Kwai = *Khwae | asiafrica
		Kızılırmak = Halys | asiafrica
		Lachlan
		Lackawanna | usa
		*Lagan | europe britain capital?
		*Lea | europe britain capital
		Lech | europe border
		*Lee | europe britain
		Lehigh | usa
		Lempa | border
		*Lena | asiafrica
		Leven | europe britain
		Li = Li Jiang | asiafrica
		Liao | asiafrica
		Liard
		*Liffey | europe britain capital
		Limmat | europe
		*Limpopo | asiafrica border
		Litani | asiafrica
		*Little Bighorn | usa
		Little Colorado | usa
		Little Missouri | usa
		Little Tennessee | usa
		Ljubljanica | europe capital
		Logone | asiafrica border capital
		*Loire | europe
		*Los Angeles River = *~LA River | usa
		*Lot | europe
		Lualaba | asiafrica
		Lugg | europe britain border?
		Lune | europe britain
		Lys = Leie | europe border
		Machángara | capital
		*Mackenzie
		*Madeira | border
		Madison River | usa
		Madre de Dios | border
		*Magdalena
		Mahanadi | asiafrica
		Mahaweli | asiafrica
		*Main | europe britain?
		Maipo
		Mamoré | border
		Manawatu
		Manistee | usa
		Manzanares | europe capital
		Mapocho | capital
		*Mara | asiafrica border
		Marañón
		Maritsa = Evros | europe border
		*Marne | europe capital?
		Maumee | usa
		Meander = Büyük Menderes | asiafrica
		*Medway | europe britain
		Meghna | asiafrica
		*Mekong | asiafrica border capital
		Merced | usa
		*Merrimack | usa
		*Mersey | europe britain
		*Meuse = Maas | europe border
		*Miami River | usa
		Miljacka | europe capital
		Milk River | usa border
		Milwaukee River | usa
		Minho = Miño | europe border
		*Minnesota | usa
		Miramichi
		*Mississippi | usa
		*Missouri | usa
		*Mobile River | usa
		*Mohawk | usa
		Mojave | usa
		Mole | europe britain
		Molonglo | capital
		Monnow | europe britain border?
		*Monongahela | usa
		Morava = March | europe border
		*Moselle = Mosel | europe border
		*Moskva = *Moscow River | europe capital
		Motagua | border
		Moy | europe britain
		*Murray
		Murrumbidgee
		*Mystic River | usa
		Nairobi River | asiafrica capital
		Nantahala | usa
		*Napa River | usa
		Napo | border
		Narmada | asiafrica
		Narva | europe border
		Neath | europe britain
		Neches | usa
		Neckar | europe
		Neisse = Nysa, Lusatian Neisse | europe border
		Nelson
		Neman = Nemunas, Memel | europe border
		*Nene | europe britain
		Neretva | europe border
		Neris | europe border capital
		*Ness | europe britain
		Neuse | usa
		*Neva | europe
		New River | usa
		*Niagara | usa border
		Nidd | europe britain
		*Niger | asiafrica border capital
		*Nile | asiafrica border capital
		Niobrara | usa
		Nith | europe britain
		Nore | europe britain
		North Platte | usa
		North Saskatchewan
		Northern Dvina | europe
		Notwane | asiafrica border capital?
		Nueces | usa
		*Ob | asiafrica
		Ocoee | usa
		Oconee | usa
		*Oder = Odra | europe border
		Ogooué | asiafrica border
		*Ohio | usa
		Oise | europe border
		Oka | europe asiafrica?
		Okanagan = Okanogan | usa border
		*Okavango = Cubango | asiafrica border
		Olifants | asiafrica border
		Omo | asiafrica
		*Orange River = Gariep | asiafrica border
		Ord
		*Orinoco | border
		Orontes | asiafrica border
		*Orwell | europe britain
		Osage | usa
		*Ottawa River | capital
		Otter | europe britain
		Ouachita | usa
		*Ouse | europe britain
		Ozama | capital
		Padma | asiafrica border?
		*Paraguay | border capital
		*Paraná | border
		Parnaíba
		Parramatta
		Parrett | europe britain
		Pasig | asiafrica capital
		Passaic | usa
		Patapsco | usa
		Patuxent | usa
		Peace River | usa?
		*Pearl River = Zhu Jiang | usa? asiafrica
		Pechora | europe
		*Pecos | usa
		Pend Oreille | usa border
		*Penobscot | usa
		Perfume River | asiafrica
		Piave | europe
		Piddle | europe britain
		Pilcomayo | border
		Piscataqua | usa
		*Platte | usa
		Plym | europe britain
		*Po | europe
		Porcupine | usa border
		*Potomac | usa capital
		*Powder River | usa
		Pripyat = Prypiat | europe border
		Prut | europe border
		Purus | border
		Putumayo | border
		Rainy River | usa border
		Rapidan | usa
		*Rappahannock | usa
		Raritan | usa
		Ravensbourne | europe britain capital
		Ravi | asiafrica border
		Red Deer River
		*Red River | usa asiafrica border capital
		Red River of the North | usa border
		Red River of the South | usa
		Republican River | usa
		*Rhine = Rhein | europe border capital?
		Rhondda | europe britain
		*Rhône | europe border
		*Ribble | europe britain
		Richelieu
		Rideau | capital
		Rímac | capital
		*Rio Grande = Rio Bravo | usa border
		*Rio Negro | border
		*River Plate = *Río de la Plata | border capital?
		*Roanoke = Staunton | usa
		Rock River | usa
		Roding | europe britain capital
		*Rogue River | usa
		Rother | europe britain
		Rouge River | usa
		*Rubicon | europe usa?
		Rufiji | asiafrica
		*Ruhr | europe
		*Russian River | usa
		Ruvuma = Rovuma | asiafrica border
		Saale | europe
		Saar = Sarre | europe border
		*Sabine | usa
		Saco | usa
		*Sacramento River | usa
		Saginaw River | usa
		Saguenay
		Salinas River | usa
		*Salmon River | usa
		Salt River | usa
		Salween = Thanlwin | asiafrica border
		Sambre | europe border
		San Antonio River | usa
		*San Joaquin | usa
		*San Juan | usa border?
		Sangamon | usa
		*Santa Ana River | usa
		Santa Cruz River | usa border
		Santee | usa
		São Francisco
		*Saône | europe
		*Saskatchewan
		*Sava | europe border capital
		*Savannah River | usa
		Save River | asiafrica border
		Scheldt = Schelde, Escaut | europe border
		*Schuylkill | usa
		Scioto | usa
		*Seine | europe capital
		Selenga = Selenge | asiafrica border
		*Senegal | asiafrica border
		Senne = Zenne | europe capital
		Sepik | border
		*Severn | europe britain usa? border?
		*Shannon | europe britain
		Shatt al-Arab = Arvand Rud | asiafrica border
		Shebelle = Shabelle | asiafrica border
		*Shenandoah | usa
		Shire | asiafrica border
		Shoshone | usa
		*Singapore River | asiafrica capital
		Skagit | usa border
		Skeena
		Slaney | europe britain
		Slave River
		Smith River | usa
		*Snake River | usa
		Snoqualmie | usa
		*Snowy River
		Soar | europe britain
		*Somme | europe
		Songhua = Sungari | asiafrica
		Souris | usa border
		South Platte | usa
		South Saskatchewan
		Southern Bug | europe
		*Spey | europe britain
		Spokane River | usa
		*Spree | europe capital
		*St. Clair = Saint Clair | usa border
		*St. Croix = Saint Croix | usa border
		St. Francis = Saint Francis | usa
		*St. John = Saint John | usa border
		*St. Johns = Saint Johns | usa
		St. Joseph River = Saint Joseph River | usa
		*St. Lawrence = *Saint Lawrence | usa border
		St. Louis River = Saint Louis River | usa
		St. Marys = Saint Marys | usa border
		Stanislaus | usa
		Stikine | usa border
		*Stour | europe britain
		Struma = Strymon | europe border
		Suir | europe britain
		Sumida | asiafrica capital
		Suriname | capital
		Susitna | usa
		*Susquehanna | usa
		Sutlej | asiafrica border
		*Suwannee = *Swanee | usa
		Svislach | europe capital
		Swale | europe britain
		*Swan River | usa?
		Syr Darya = Jaxartes | asiafrica border
		Taedong | asiafrica capital
		*Taff | europe britain capital?
		*Tagus = Tejo, Tajo | europe border capital
		Tallahatchie | usa
		Tallapoosa | usa
		Tama | asiafrica capital
		*Tamar | europe britain
		Tana | europe asiafrica border
		Tanana | usa border?
		Tapajós
		Tapti = Tapi | asiafrica
		Tarim | asiafrica
		*Tarn | europe
		Taw | europe britain
		Tawe | europe britain
		*Tay | europe britain
		*Tees | europe britain
		Teesta = Tista | asiafrica border
		Teifi | europe britain
		Teign | europe britain
		Teme | europe britain border?
		*Tennessee | usa
		Terek | europe asiafrica? border
		*Test | europe britain
		Teviot | europe britain
		*Thames | europe britain usa? capital
		Thompson
		*Tiber = Tevere | europe capital
		Ticino | europe border
		*Tigris | asiafrica border capital
		Tijuana River | usa border
		Tisza = Theiss | europe border
		Tocantins
		Tolka | europe britain capital
		Tombigbee | usa
		Tone | europe britain asiafrica
		Tonle Sap | asiafrica capital
		Torrens
		Torridge | europe britain
		Towy = Tywi | europe britain
		*Trent | europe britain
		*Trinity | usa
		*Truckee | usa
		Tugela = Thukela | asiafrica
		Tumen | asiafrica border
		Tummel | europe britain
		Tuolumne | usa
		Tuul = Tula | asiafrica capital
		*Tweed | europe britain border?
		Tyburn | europe britain capital
		*Tyne | europe britain
		Ubangi = Oubangui | asiafrica border capital
		Ucayali
		Umpqua | usa
		*Ural | europe? asiafrica? border
		Ure | europe britain
		Urubamba
		*Uruguay | border
		*Usk | europe britain
		Ussuri | asiafrica border
		Usumacinta | border
		Vaal | asiafrica
		Vardar = Axios | europe border capital
		Verde | usa
		Verdigris | usa
		Victoria Nile | asiafrica
		Virgin River | usa
		*Vistula = Wisła | europe capital
		*Vltava = Moldau | europe border? capital
		*Volga | europe
		*Volta | asiafrica border?
		Vyrnwy | europe britain border?
		*Wabash | usa
		*Waikato
		Walla Walla River | usa
		Wandle | europe britain capital
		Wanganui = Whanganui
		Wansbeck | europe britain
		Washita | usa
		Water of Leith = Leith | europe britain capital?
		Waveney | europe britain
		*Wear | europe britain
		Weaver | europe britain
		Welland | europe britain
		Wensum | europe britain
		*Weser | europe
		Wey | europe britain
		*Wharfe | europe britain
		*White Nile | asiafrica border capital
		*White River | usa
		White Volta | asiafrica border
		Wien River = Wienfluss | europe capital
		*Willamette | usa
		Wind River | usa
		Windrush | europe britain
		Winnipeg River
		*Wisconsin | usa
		Witham | europe britain
		Withlacoochee | usa
		*Wye | europe britain usa? border?
		Wyre | europe britain
		Xi = Xi Jiang | asiafrica
		*Xingu
		Yakima River | usa
		*Yalu = Amnok | asiafrica border
		Yampa | usa
		*Yamuna = Jumna, Jamuna | asiafrica capital
		Yangon River = Rangoon River | asiafrica capital?
		*Yangtze = Yangzi, Chang Jiang | asiafrica
		Yaqui | usa? border?
		Yare | europe britain
		Yarkon | asiafrica
		Yarlung Tsangpo | asiafrica
		*Yarra
		Yazoo | usa
		*Yellow River = Huang He, Hwang Ho | asiafrica
		*Yellowstone | usa
		*Yenisei = Yenisey | asiafrica border?
		Yeo | europe britain
		York River | usa
		Youghiogheny | usa
		Yser = IJzer | europe border
		Ystwyth | europe britain
		Yuba | usa
		*Yukon | usa border
		Zab = Great Zab | asiafrica border
		*Zambezi | asiafrica border
	`,
	filler: ["river", "rivers"],
	wrong: [
		{ say: ["Stream", "Lake", "Pond", "Sea", "Ocean", "Water", "Creek", "Brook", "Tributary", "Estuary", "Delta", "Waterfall", "Rapids", "Canal", "Lazy river", "Underground river"], why: "That's a kind of water, not one river. Name one." },
		{ say: ["Lake Superior", "Lake Victoria", "Lake Erie", "Lake Ontario", "Lake Huron", "Lake Michigan", "Lake Tahoe", "Loch Ness", "Loch Lomond", "Windermere", "Lake Como", "Lake Geneva", "Lough Neagh", "Lake Titicaca", "Lake Tanganyika", "Michigan", "Superior", "Erie", "Ontario", "Tahoe", "Okeechobee", "Titicaca"], why: "That's a lake, not a river." },
		{ say: ["Suez Canal", "Panama Canal", "Erie Canal", "Grand Canal", "Manchester Ship Canal", "Regent's Canal"], why: "That's a canal, not a river." },
		{ say: ["Atlantic", "Pacific", "Red Sea", "Black Sea", "Dead Sea", "Mediterranean", "Caspian Sea", "North Sea", "Irish Sea", "Baltic", "Caribbean", "English Channel", "Solent", "Bosphorus", "Bosporus", "Dardanelles", "Gulf of Mexico", "Hudson Bay", "Chesapeake", "Chesapeake Bay", "Puget Sound", "The Wash", "Solway Firth", "Firth of Forth", "Thames Estuary", "Severn Estuary"], why: "That's part of the sea, not a river." },
		{ say: ["Niagara Falls", "Victoria Falls", "Angel Falls"], why: "That's a waterfall. Name a river." },
		{ say: ["Everglades", "Okefenokee", "Grand Canyon", "Sahara", "Amazon rainforest", "Everest", "Niger Delta", "Nile Delta", "Three Gorges", "Hoover Dam", "Aswan"], why: "That's a place near a river. Name the river." },
		{ say: ["London", "Paris", "Rome", "Egypt", "Cairo", "New York", "New Orleans", "Brazil", "China", "India", "Africa", "Germany", "Vienna", "Prague", "Berlin", "Florida", "Texas", "California", "England", "Sydney", "Washington", "Virginia", "Georgia", "Nevada", "Nigeria", "Canada", "Mexico", "Peru", "Spain", "Oxford", "Cambridge", "Dublin", "Budapest"], why: "That's a place, not a river. Name a river there." },
		{ say: ["Styx", "Lethe", "River of Dreams", "Moon River", "Old Man River", "Ol' Man River", "Anduin", "Withywindle"], why: "That's from a story or a song, not a real river." },
		{ say: ["River Phoenix", "River Song", "River Island", "Joan Rivers", "Riverdale", "Riverdance"], why: "That one only has river in its name." },
	],
	apart: ["North", "South", "West", "Bank", "Tiger"],
});
