import { list } from "../list.ts";

// Island groups count as well as single islands. "country" is sure for members of the United Nations made up of islands.
// "uk" and "usa" include their overseas territories. The Channel Islands and the Isle of Man belong to the Crown, so they are "uk?".
// The Bahamas and Turks and Caicos lie in the Atlantic but are usually counted with the Caribbean, so they are "caribbean?".
export default list({
	id: "islands",
	one: "island",
	source: [
		"https://en.wikipedia.org/wiki/List_of_islands_by_population",
		"https://en.wikipedia.org/wiki/List_of_island_countries",
		"https://en.wikipedia.org/wiki/List_of_islands_of_Greece",
		"https://en.wikipedia.org/wiki/List_of_Caribbean_islands",
		"https://en.wikipedia.org/wiki/List_of_islands_of_the_British_Isles",
		"https://en.wikipedia.org/wiki/List_of_islands_of_the_United_States",
		"https://en.wikipedia.org/wiki/List_of_islands_of_Scotland",
		"https://en.wikipedia.org/wiki/List_of_islands_of_England",
		"https://en.wikipedia.org/wiki/List_of_islands_in_the_Mediterranean",
	],
	checked: "2026-12-22",
	facts: {
		caribbean: { ask: "island in the Caribbean", miss: "That one isn't in the Caribbean." },
		med: { ask: "island in the Mediterranean", miss: "That one isn't in the Mediterranean." },
		country: { ask: "island or island group that is a country", miss: "That one isn't a country of its own." },
		uk: { ask: "island that belongs to the United Kingdom", miss: "That one doesn't belong to the United Kingdom." },
		greece: { ask: "island that belongs to Greece", miss: "That one doesn't belong to Greece." },
		usa: { ask: "island that belongs to the United States", miss: "That one doesn't belong to the United States." },
	},
	names: `
		*Antigua and Barbuda | caribbean country
		*Antigua | caribbean country?
		Barbuda | caribbean
		*Bahamas | caribbean? country
		*Bahrain | country
		*Barbados | caribbean country
		*Cape Verde = Cabo Verde | country
		Comoros | country
		*Cuba | caribbean country
		*Cyprus | med country
		*Dominica | caribbean country
		*Dominican Republic | caribbean? country?
		*Haiti | caribbean? country?
		Hispaniola | caribbean
		East Timor = Timor-Leste | country?
		Timor
		*Fiji | country
		*Grenada | caribbean country
		Carriacou | caribbean
		*Iceland | country
		*Indonesia | country
		*Ireland = Emerald Isle | country uk?
		*Jamaica | caribbean country
		*Japan | country
		Kiribati | country
		*Madagascar | country
		*Maldives | country
		*Malta | med country
		Gozo | med
		Comino | med
		Marshall Islands | country
		*Mauritius | country
		Rodrigues
		Micronesia = Federated States of Micronesia | country
		Nauru | country
		*New Zealand = Aotearoa | country
		Palau | country
		Papua New Guinea | country?
		*Philippines | country
		*Saint Kitts and Nevis = *St Kitts and Nevis | caribbean country
		Saint Kitts = St Kitts | caribbean
		Nevis | caribbean
		*Saint Lucia = *St Lucia | caribbean country
		*Saint Vincent and the Grenadines = *St Vincent and the Grenadines | caribbean country
		Saint Vincent = St Vincent | caribbean country?
		Grenadines | caribbean
		Guanaja | caribbean
		Morant Cays | caribbean
		Isla de Coche | caribbean
		Cubagua | caribbean
		La Tortuga | caribbean
		Los Testigos | caribbean
		Isla Bastimentos | caribbean
		Bocas del Toro | caribbean
		Contadora
		Mustique | caribbean
		Bequia | caribbean
		Union Island | caribbean
		Canouan | caribbean
		*Samoa | country
		São Tomé and Príncipe | country
		São Tomé
		Príncipe
		*Seychelles | country
		Mahé
		Praslin
		La Digue
		*Singapore | country
		Sentosa
		Solomon Islands | country
		Guadalcanal
		Malaita
		*Sri Lanka = Ceylon | country
		*Taiwan = Formosa | country?
		*Tonga | country
		*Trinidad and Tobago | caribbean country
		*Trinidad | caribbean
		*Tobago | caribbean
		*Tuvalu | country
		Vanuatu | country
		*Great Britain = *Britain | uk country?
		*United Kingdom = ~UK | uk country?
		*British Isles | uk?

		Anguilla | caribbean uk
		*Aruba | caribbean country?
		Bonaire | caribbean
		*Curaçao | caribbean country?
		*British Virgin Islands = ~BVI | caribbean uk
		*Virgin Islands | caribbean uk? usa?
		US Virgin Islands = United States Virgin Islands | caribbean usa
		Tortola | caribbean uk
		Virgin Gorda | caribbean uk
		Anegada | caribbean uk
		Jost Van Dyke | caribbean uk
		Necker Island | caribbean? uk? usa?
		Saint Thomas = St Thomas | caribbean usa
		Saint Croix = St Croix | caribbean usa
		Saint John = St John | caribbean usa
		*Cayman Islands = *Caymans | caribbean uk
		*Grand Cayman | caribbean uk
		Little Cayman | caribbean uk
		Cayman Brac | caribbean uk
		Guadeloupe | caribbean
		Basse-Terre | caribbean
		Grande-Terre | caribbean?
		Martinique | caribbean
		Montserrat | caribbean uk
		*Puerto Rico | caribbean usa
		Vieques | caribbean usa
		Culebra | caribbean usa
		Saba | caribbean
		Sint Eustatius = Statia, St Eustatius | caribbean
		Saint Barthélemy = St Barts, Saint Barts | caribbean
		Saint Martin = St Martin, Sint Maarten, St Maarten | caribbean country?
		Turks and Caicos = Turks and Caicos Islands | caribbean? uk
		Grand Turk | caribbean? uk
		Providenciales | caribbean? uk
		New Providence | caribbean?
		Grand Bahama | caribbean?
		Bimini | caribbean?
		Eleuthera | caribbean?
		Exuma = Exumas, Great Exuma | caribbean?
		Andros | med? greece? caribbean?
		Abaco | caribbean?
		San Salvador | caribbean?
		Paradise Island | caribbean?
		Cozumel | caribbean
		Isla Mujeres | caribbean
		Holbox | caribbean?
		Roatán | caribbean
		Utila | caribbean
		Bay Islands | caribbean
		Ambergris Caye | caribbean
		Caye Caulker | caribbean
		Corn Islands | caribbean
		San Andrés | caribbean
		Providencia | caribbean
		San Blas Islands | caribbean
		Margarita Island = Isla Margarita | caribbean
		Los Roques | caribbean
		*Tortuga | caribbean
		Isla de la Juventud = Isle of Youth | caribbean
		Norman Island | caribbean uk
		Peter Island | caribbean uk
		Cooper Island | caribbean uk
		Water Island | caribbean usa
		Little Saint James = Little St James | caribbean usa
		Mayreau | caribbean
		Petit St Vincent | caribbean
		Tobago Cays | caribbean
		Gonâve = La Gonâve | caribbean
		Marie-Galante | caribbean
		La Désirade | caribbean
		Les Saintes = Îles des Saintes | caribbean
		Klein Bonaire | caribbean
		Cayo Coco | caribbean
		Cayo Largo | caribbean
		Cayo Santa Maria | caribbean
		Cayo Guillermo | caribbean
		Swan Islands | caribbean
		Isla Saona = Saona Island | caribbean
		Isla Catalina | caribbean
		Harbour Island | caribbean?
		Inagua = Great Inagua | caribbean?
		Cat Island | caribbean? usa?
		Navassa Island | caribbean usa?
		*West Indies | caribbean uk? usa?
		Lesser Antilles = Antilles | caribbean uk? usa?
		Greater Antilles | caribbean
		Windward Islands | caribbean
		Leeward Islands | caribbean uk? usa?

		*Greek Islands | med? greece?
		*Crete | med greece
		*Corfu = Kerkyra | med greece
		*Rhodes = Rodos | med greece
		*Kos | med greece
		*Mykonos | med greece
		*Santorini = Thera, Thira | med greece
		*Zakynthos = *Zante | med greece
		*Kefalonia = *Cephalonia | med greece
		*Lesbos = Lesvos | med greece
		Chios | med greece
		Samos | med greece
		Naxos | med greece
		Paros | med greece
		Antiparos | med greece
		Ios | med greece
		Milos = Melos | med greece
		Skiathos | med greece
		Skopelos | med greece
		Alonnisos = Alonissos | med greece
		Skyros | med greece
		Lefkada = Lefkas | med greece
		*Ithaca = Ithaki | med greece
		Paxos = Paxi | med greece
		Antipaxos | med greece
		Kythira = Kythera, Cythera | med greece
		Antikythera | med greece
		Hydra | med greece
		Poros | med greece
		Spetses | med greece
		Aegina | med greece
		Salamis = Salamina | med greece
		Agistri | med greece
		Euboea = Evia | med greece
		Thasos = Thassos | med greece
		Samothrace = Samothraki | med greece
		Lemnos = Limnos | med greece
		Patmos | med greece
		Leros | med greece
		Lipsi = Leipsoi | med greece
		Kalymnos | med greece
		Karpathos | med greece
		Kasos | med greece
		Symi | med greece
		Tilos | med greece
		Nisyros | med greece
		Halki = Chalki | med greece
		Telendos | med greece
		Astypalaia | med greece
		Kastellorizo | med greece
		Ikaria = Icaria | med greece
		Fournoi | med greece
		Psara | med greece
		Tinos | med greece
		Syros | med greece
		Kea | med greece
		Kythnos | med greece
		Serifos | med greece
		Sifnos | med greece
		Kimolos | med greece
		Folegandros | med greece
		Sikinos | med greece
		Anafi | med greece
		Amorgos | med greece
		Koufonisia | med greece
		Schoinoussa | med greece
		Iraklia | med greece
		Donousa | med greece
		Therasia | med greece
		Delos | med greece
		Spinalonga | med greece
		Gavdos | med greece
		Elafonisi | med greece
		Elafonisos | med greece
		Meganisi | med greece
		Skorpios | med greece
		Othonoi | med greece
		Agathonisi | med greece
		Makronisos = Makronissos | med greece
		Gyaros | med greece
		Cyclades | med greece
		Dodecanese | med greece
		Sporades | med greece
		Ionian Islands | med greece
		Saronic Islands | med greece
		Aegean Islands | med greece?
		Pserimos | med greece
		Arki = Arkoi | med greece
		Marathi | med greece
		Farmakonisi | med greece
		Levitha | med greece
		Kyra Panagia | med greece
		Chrissi = Chrysi, Gaidouronisi | med greece
		Dia | med greece
		Nea Kameni | med greece
		Ereikoussa = Erikoussa | med greece
		Mathraki | med greece
		Vido | med greece
		Pontikonisi = Mouse Island | med greece
		Sphacteria | med greece
		Oinousses = Inousses | med greece
		Antipsara | med greece
		Ammouliani | med greece
		Polyaigos | med greece
		Saria | med greece
		Kinaros | med greece
		Keros | med greece
		Gramvousa = Imeri Gramvousa | med greece
		Trizonia | med greece
		Agios Efstratios = Ai Stratis | med greece
		Kastos | med greece
		Dokos | med greece
		Spetsopoula | med greece
		Gyali = Yali | med greece
		Tragonisi | med greece
		Rineia = Rhenia | med greece
		Despotiko | med greece
		Peristera | med greece
		Gioura | med greece
		Ro | med greece
		Kalamos | med greece

		*Sicily = Sicilia | med
		*Sardinia = Sardegna | med
		*Corsica = Corse | med
		*Capri | med
		Ischia | med
		Procida | med
		*Elba | med
		Giglio | med
		Montecristo | med
		Lampedusa | med
		Pantelleria | med
		Lipari | med
		*Stromboli | med
		Vulcano | med
		Salina | med
		Aeolian Islands | med
		Panarea | med
		Ponza | med
		Favignana | med
		Aegadian Islands = Egadi Islands | med
		Ustica | med
		*Murano | med
		*Burano | med
		Torcello | med
		Giudecca | med
		Lido = Lido di Venezia | med
		La Maddalena | med
		*Majorca = *Mallorca | med
		*Menorca = Minorca | med
		*Ibiza = Eivissa | med
		Formentera | med
		Cabrera | med
		*Balearic Islands = Balearics | med
		*Canary Islands = *Canaries
		*Tenerife
		*Lanzarote
		*Gran Canaria
		*Fuerteventura
		La Palma
		La Gomera
		El Hierro
		La Graciosa
		*Madeira
		Porto Santo
		*Azores
		São Miguel
		Terceira
		Pico = Pico Island
		Faial
		Berlengas
		Hvar | med
		Brač | med
		Korčula | med
		Krk | med
		Vis | med
		Pag | med
		Rab | med
		Cres | med
		Lošinj | med
		Mljet | med
		Lokrum | med
		Šolta | med
		Brijuni = Brioni | med
		Elaphiti Islands | med
		Djerba | med
		Kerkennah Islands | med
		Bozcaada = Tenedos | med
		Gökçeada = Imbros | med
		Princes' Islands | med?
		Büyükada | med?
		Heybeliada | med?
		Arwad | med
		Île de Ré
		Oléron = Île d'Oléron
		Belle-Île = Belle Isle | usa?
		Noirmoutier
		Île d'Yeu
		Porquerolles | med
		Port-Cros | med
		Île Sainte-Marguerite = Sainte-Marguerite | med
		Château d'If = Île d'If | med
		Ushant = Ouessant
		*Mont Saint-Michel
		Île de la Cité
		Île Saint-Louis

		*Lindisfarne = Holy Island | uk
		*Isle of Wight | uk
		*Anglesey = Isle of Anglesey, Ynys Môn | uk
		*Isle of Man = Mann | uk?
		*Jersey | uk?
		*Guernsey | uk?
		Alderney | uk?
		Sark | uk?
		Herm | uk?
		Jethou | uk?
		Brecqhou | uk?
		*Channel Islands | uk? usa?
		*Isles of Scilly = *Scilly Isles, Scilly Islands | uk
		Tresco | uk
		Bryher | uk
		Lundy | uk
		Isle of Sheppey = Sheppey | uk
		Isle of Thanet = Thanet | uk?
		Hayling Island | uk
		Portsea Island | uk
		Brownsea Island | uk
		Canvey Island | uk
		Mersea Island | uk
		Foulness | uk
		Isle of Portland = Portland | uk
		Isle of Purbeck | uk?
		Isle of Dogs | uk?
		Isle of Grain | uk?
		Isle of Ely | uk?
		Walney Island | uk
		Piel Island | uk
		Farne Islands | uk
		Coquet Island | uk
		Hilbre Island | uk
		St Michael's Mount | uk
		Burgh Island | uk
		Osea Island | uk
		Northey Island | uk
		Eel Pie Island | uk
		Looe Island | uk
		Steep Holm | uk
		Flat Holm | uk
		Barry Island | uk?
		Caldey Island = Caldey | uk
		Skomer | uk
		Skokholm | uk
		Ramsey Island | uk
		Bardsey Island | uk
		Puffin Island | uk?
		*Isle of Skye = *Skye | uk
		*Orkney = *Orkney Islands, Orkneys | uk
		*Shetland = *Shetland Islands, Shetlands | uk
		*Hebrides = Scottish Isles | uk
		*Outer Hebrides = Western Isles | uk
		Inner Hebrides | uk
		Lewis and Harris | uk
		Isle of Lewis | uk
		Isle of Harris | uk
		North Uist | uk
		South Uist | uk
		Benbecula | uk
		Barra | uk
		Eriskay | uk
		Vatersay | uk
		Berneray | uk
		Isle of Mull = *Mull | uk
		Isle of Arran = *Arran | uk
		Isle of Bute = *Bute | uk
		Islay | uk
		Jura | uk
		Iona | uk
		Tiree | uk
		Coll | uk
		Colonsay | uk
		Oronsay | uk
		Gigha | uk
		Rum = Isle of Rum | uk
		Eigg | uk
		Muck | uk
		Canna | uk
		Small Isles | uk
		Raasay | uk
		Scalpay | uk
		Staffa | uk
		Lismore | uk
		Kerrera | uk
		Ulva | uk
		Luing | uk
		Scarba | uk
		Great Cumbrae = Cumbrae | uk
		Ailsa Craig | uk
		*St Kilda = Saint Kilda, Hirta | uk
		Rockall | uk?
		Bass Rock | uk
		Isle of May | uk
		Inchcolm | uk
		Summer Isles | uk
		Gruinard Island | uk
		Hoy | uk
		Sanday | uk
		Stronsay | uk
		Westray | uk
		Papa Westray | uk
		Rousay | uk
		South Ronaldsay | uk
		North Ronaldsay | uk
		Unst | uk
		Yell | uk
		Fetlar | uk
		Whalsay | uk
		Bressay | uk
		Foula | uk
		Fair Isle | uk
		Mousa | uk
		Thorney Island | uk
		Sully Island | uk
		Copeland Islands | uk
		Mingulay | uk
		Pabbay | uk
		Sandray | uk
		Taransay | uk
		Handa | uk
		Flannan Isles | uk
		Monach Islands | uk
		Shiant Isles | uk
		North Rona | uk
		Sula Sgeir | uk
		Burray | uk
		Shapinsay | uk
		Eday | uk
		Flotta | uk
		Graemsay | uk
		Egilsay | uk
		Wyre | uk
		Papa Stour | uk
		Muckle Roe | uk
		Out Skerries | uk
		Little Cumbrae | uk
		Inchmurrin | uk
		Inchkeith | uk
		Cramond Island | uk
		Davaar Island | uk
		Easdale | uk
		Seil | uk
		Soay | uk
		Rona | uk
		Sanda | uk
		Shuna | uk
		Eilean Donan | uk
		Muckle Flugga | uk
		Northern Isles | uk
		Great Bernera | uk
		Stroma | uk
		Swona | uk
		St Agnes | uk
		St Martin's | uk
		St Mary's | uk
		Gugh | uk
		Rathlin Island | uk
		Aran Islands
		Inishmore = Inis Mór
		Inisheer = Inis Oírr
		Inishmaan = Inis Meáin
		Achill Island
		Arranmore
		Inishturk
		Sherkin Island
		Dursey Island
		Saltee Islands
		Omey Island
		North Bull Island = Bull Island
		Tory Island
		Clare Island
		Inishbofin
		Skellig Michael = Skelligs, Skellig Islands
		Blasket Islands = Great Blasket
		Valentia Island
		Bere Island
		Cape Clear Island = Clear Island
		Garnish Island
		Dalkey Island
		Lambay Island
		Ireland's Eye
		Spike Island

		*Greenland | country?
		*Faroe Islands = Faroes | country?
		Heimaey
		Surtsey
		Westman Islands = Vestmannaeyjar
		Zealand = Sjælland
		Funen = Fyn
		Bornholm
		Lolland
		Falster
		Amager
		Ærø
		Fanø
		Samsø
		Langeland
		Gotland
		Öland
		Fårö
		Åland = Åland Islands
		Svalbard
		Spitsbergen
		*Lofoten = Lofoten Islands
		Jan Mayen
		Hitra
		Senja
		Sylt
		Rügen
		Heligoland
		Usedom
		Borkum
		Norderney
		Föhr
		Fehmarn
		Frisian Islands
		Texel
		Terschelling
		Ameland
		Vlieland
		Schiermonnikoog
		Walcheren
		Saaremaa
		Hiiumaa
		Muhu
		Suomenlinna
		Kizhi
		Kotlin
		Novaya Zemlya
		Franz Josef Land
		Wrangel Island
		Sakhalin
		Kuril Islands = Kurils
		Snake Island
		Margaret Island

		*Newfoundland
		*Prince Edward Island = ~PEI
		Cape Breton Island = Cape Breton
		*Vancouver Island
		*Baffin Island
		Ellesmere Island
		Victoria Island
		Banks Island
		Devon Island
		Axel Heiberg Island
		Southampton Island
		King William Island
		Somerset Island
		Bylot Island
		Haida Gwaii = Queen Charlotte Islands
		Salt Spring Island
		Gulf Islands
		Galiano Island
		Pender Island
		Bowen Island
		Quadra Island
		Hornby Island
		Granville Island
		Toronto Islands = Centre Island
		Thousand Islands | usa?
		Manitoulin Island
		Pelee Island
		Wolfe Island
		Anticosti Island
		Magdalen Islands
		Île d'Orléans
		Montreal Island = Island of Montreal
		Sable Island
		Grand Manan
		Campobello Island
		Deer Island | usa?
		Fogo Island
		Oak Island | usa?
		McNabs Island
		Saint Pierre and Miquelon = St Pierre and Miquelon

		*Hawaii = *Hawaiian Islands | usa
		*Big Island = Hawaii Island | usa
		*Maui | usa
		*Oahu | usa
		*Kauai | usa
		Molokai | usa
		Lanai | usa
		Niihau | usa
		Kahoolawe | usa
		Molokini | usa
		*Long Island | usa caribbean?
		*Manhattan | usa
		*Staten Island | usa
		*Ellis Island | usa
		*Liberty Island | usa
		*Coney Island | usa
		Roosevelt Island | usa
		Governors Island | usa
		Randalls Island | usa
		Rikers Island | usa
		Fire Island | usa
		Shelter Island | usa
		Block Island | usa
		City Island | usa
		Hart Island | usa
		North Brother Island | usa
		Fishers Island | usa
		Gardiners Island | usa
		Fisher Island | usa
		Star Island | usa
		Theodore Roosevelt Island | usa
		Peaks Island | usa
		Deer Isle | usa
		Matinicus | usa
		Isles of Shoals | usa
		Swans Island | usa
		Conanicut Island = Jamestown | usa
		Prudence Island | usa
		Topsail Island | usa
		Pawleys Island | usa
		Folly Island = Folly Beach | usa
		Edisto Island | usa
		Ossabaw Island | usa
		Skidaway Island | usa
		Wilmington Island | usa
		Palm Beach | usa
		Hutchinson Island | usa
		Singer Island | usa
		Gasparilla Island | usa
		Cedar Key | usa
		St George Island | usa
		Useppa Island | usa
		Dry Tortugas | usa
		Avery Island | usa
		Matagorda Island | usa
		Bois Blanc Island | usa
		Drummond Island | usa
		Manitou Islands | usa
		Harsens Island | usa
		Fidalgo Island | usa
		Shaw Island | usa
		Blake Island | usa
		Sauvie Island | usa
		Santa Barbara Island | usa
		Anacapa Island | usa
		San Miguel Island | usa
		Farallon Islands | usa
		Terminal Island | usa
		Mare Island | usa
		Yerba Buena Island | usa
		Baranof Island | usa
		Admiralty Island | usa
		Chichagof Island | usa
		Prince of Wales Island | usa
		Revillagigedo Island | usa
		Afognak | usa
		Kiska | usa
		Adak | usa
		Amchitka | usa
		St Paul Island | usa
		Rota | usa
		Absecon Island | usa
		Ford Island | usa
		Three Mile Island | usa
		Goat Island | usa
		Baker Island | usa
		Howland Island | usa
		Jarvis Island | usa
		Ship Island | usa
		Tilghman Island | usa
		Poplar Island | usa
		Chandeleur Islands | usa
		Hog Island | usa
		Fripp Island | usa
		Johns Island | usa
		James Island | usa
		Hunting Island | usa
		Antelope Island | usa
		Mud Island | usa
		Pelican Island | usa
		*Alcatraz | usa
		Angel Island | usa
		*Treasure Island | usa
		*Catalina Island = Santa Catalina | usa
		Santa Cruz | usa?
		San Clemente Island | usa
		San Nicolas | usa
		Coronado | usa
		Balboa Island | usa
		Alameda | usa
		*Martha's Vineyard | usa
		*Nantucket | usa
		Chappaquiddick | usa
		Cuttyhunk | usa
		Plum Island | usa
		Aquidneck Island = Rhode Island | usa
		Mount Desert Island | usa
		Monhegan | usa
		Vinalhaven | usa
		Assateague Island | usa
		Chincoteague | usa
		Tangier Island | usa
		Smith Island | usa
		Kent Island | usa
		Long Beach Island | usa
		Roanoke Island | usa
		Hatteras Island | usa
		Ocracoke | usa
		Bald Head Island | usa
		*Outer Banks | usa
		Hilton Head Island = Hilton Head | usa
		Kiawah Island | usa
		Isle of Palms | usa
		Sullivan's Island | usa
		Parris Island | usa
		Daufuskie Island | usa
		Tybee Island | usa
		Jekyll Island | usa
		St Simons Island = Saint Simons | usa
		Sapelo Island | usa
		Cumberland Island | usa
		Sea Island | usa
		Amelia Island | usa
		*Key West | usa
		*Florida Keys = Keys | usa
		Key Largo | usa
		Islamorada | usa
		Marathon Key = Marathon | usa
		Big Pine Key | usa
		Key Biscayne | usa
		Miami Beach | usa
		Sanibel Island | usa
		Captiva Island | usa
		Marco Island | usa
		Anna Maria Island | usa
		Siesta Key | usa
		Longboat Key | usa
		Merritt Island | usa
		Pine Island | usa
		Santa Rosa Island | usa
		Dauphin Island | usa
		Grand Isle | usa
		Galveston = Galveston Island | usa
		Padre Island = South Padre Island | usa
		Mustang Island | usa
		Mackinac Island | usa
		Isle Royale | usa
		Beaver Island | usa
		Grosse Ile | usa
		South Bass Island = Put-in-Bay | usa
		Kelleys Island | usa
		Washington Island | usa
		Madeline Island | usa
		Apostle Islands | usa
		Whidbey Island | usa
		Orcas Island | usa
		San Juan Islands = San Juan Island | usa
		Lopez Island | usa
		Bainbridge Island | usa
		Vashon Island | usa
		Mercer Island | usa
		Camano Island | usa
		Kodiak Island = Kodiak | usa
		Aleutian Islands = Aleutians | usa
		Unalaska | usa
		Attu | usa
		Nunivak Island | usa
		Saint Lawrence Island | usa
		Pribilof Islands | usa
		Little Diomede | usa
		Big Diomede
		*Guam | usa
		Saipan | usa
		Tinian | usa
		Northern Mariana Islands = Mariana Islands | usa
		American Samoa | usa
		Tutuila | usa
		*Midway = Midway Atoll, Midway Island | usa
		Wake Island | usa
		Johnston Atoll | usa
		Palmyra Atoll | usa

		*Galápagos = *Galápagos Islands
		*Easter Island = Rapa Nui
		*Falkland Islands = *Falklands, Islas Malvinas | uk
		East Falkland | uk
		West Falkland | uk
		*Tierra del Fuego
		Cape Horn = Hornos Island
		Chiloé = Chiloé Island
		Robinson Crusoe Island
		Juan Fernández Islands
		South Georgia = South Georgia and the South Sandwich Islands | uk
		South Sandwich Islands | uk
		Elephant Island
		Deception Island
		Ross Island
		South Shetland Islands
		South Orkney Islands
		Bouvet Island
		Fernando de Noronha
		Marajó
		Ilha Grande
		Ilhabela
		Florianópolis = Santa Catarina
		Devil's Island
		Isabela
		Cocos Island
		Coiba
		Clipperton Island
		Taquile

		*Bermuda | uk
		*Saint Helena = *St Helena | uk
		*Ascension Island | uk
		*Tristan da Cunha | uk
		Gough Island | uk
		Inaccessible Island | uk
		*Zanzibar
		Pemba
		Mafia Island
		Unguja
		Lamu
		Mombasa
		Socotra
		*Réunion
		Mayotte
		Anjouan
		Grande Comore
		Nosy Be
		Bazaruto
		*Robben Island
		Gorée
		Bioko
		Annobón
		Bijagós Islands
		Sal
		Boa Vista
		Santiago
		Santo Antão
		Lagos Island
		Banana Island
		Dahlak Archipelago
		Kerguelen = Kerguelen Islands, Desolation Islands
		Crozet Islands
		Prince Edward Islands
		Heard Island
		Chagos Islands = Chagos Archipelago | uk?
		*Diego Garcia | uk?
		*Pitcairn Islands = Pitcairn | uk
		Henderson Island | uk
		Christmas Island
		Cocos Islands = Keeling Islands
		Aldabra
		Lakshadweep
		Andaman Islands
		Nicobar Islands
		Andaman and Nicobar Islands
		North Sentinel Island = Sentinel Island
		Elephanta Island
		Diu
		Majuli
		Rameswaram = Pamban Island
		Bhola Island
		St Martin's Island
		Malé
		Hormuz
		Kish Island
		Qeshm
		Masirah
		Yas Island
		Saadiyat Island
		*Palm Jumeirah = The Palm
		The World islands
		Failaka
		Abu Dhabi
		Muharraq

		*Bali
		*Java
		*Sumatra
		*Borneo = Kalimantan
		*Sulawesi = Celebes
		*Lombok
		Gili Islands = Gilis
		Gili Trawangan
		*Komodo
		Flores
		Sumba
		Sumbawa
		Nusa Penida
		Nusa Lembongan
		Rinca
		Madura
		Ambon
		Seram
		Buru
		Halmahera
		Ternate
		Tidore
		Moluccas = Maluku Islands, *Spice Islands
		Banda Islands
		Raja Ampat
		Nias
		Batam
		Bintan
		Bangka
		Belitung
		Guimaras
		Basilan
		Biak
		Buton
		Mentawai Islands
		Siberut
		Tanimbar Islands
		Samosir
		Enggano
		Alor
		Rote
		*Krakatoa = Krakatau
		*New Guinea
		New Britain
		New Ireland
		Bougainville
		Manus Island
		Trobriand Islands
		Luzon
		Mindanao
		Visayas
		*Boracay
		*Cebu
		*Palawan
		Bohol
		Leyte
		Samar
		Negros
		Panay
		Mindoro
		Masbate
		Siargao
		Siquijor
		Camiguin
		Coron
		Corregidor
		Jolo
		Mactan
		Penang
		*Langkawi
		Tioman
		Redang
		Perhentian Islands
		Labuan
		Sipadan
		Pangkor
		*Phuket
		*Koh Samui = Ko Samui
		*Koh Phangan = Ko Pha-ngan
		*Phi Phi Islands = *Koh Phi Phi, Ko Phi Phi
		*Koh Tao = Ko Tao
		Koh Lanta = Ko Lanta
		Koh Chang = Ko Chang
		Koh Samet = Ko Samet
		Koh Lipe = Ko Lipe
		Koh Kood = Ko Kut
		Similan Islands
		James Bond Island
		Koh Rong
		Phú Quốc
		Con Dao
		Cat Ba
		*Hong Kong = *Hong Kong Island
		Lantau
		Lamma
		Cheung Chau
		Tsing Yi
		Taipa
		*Hainan
		Xiamen = Amoy
		Gulangyu
		Zhoushan
		Chongming
		Kinmen = Quemoy
		Matsu Islands
		Penghu = Pescadores
		Green Island
		Orchid Island
		Paracel Islands
		*Spratly Islands
		Senkaku Islands = Diaoyu Islands
		Honshu
		Hokkaido
		Kyushu
		Shikoku
		*Okinawa
		*Iwo Jima
		Ishigaki
		Miyako
		Iriomote
		Yakushima
		Tanegashima
		Tsushima
		Sado
		Awaji
		Naoshima
		Miyajima = Itsukushima
		Enoshima
		Odaiba
		Hashima = Gunkanjima, Battleship Island
		Ogasawara Islands = Bonin Islands
		Ryukyu Islands
		Amami Oshima
		Rishiri
		*Jeju = Jeju Island
		Ulleungdo
		Dokdo = Takeshima, Liancourt Rocks
		Geoje
		Nami Island
		Yeongjong

		*Tasmania
		*Kangaroo Island
		*Fraser Island = K'gari
		*Whitsunday Islands = *Whitsundays, Whitsunday Island
		*Hamilton Island
		Hayman Island
		Daydream Island
		Magnetic Island
		Lizard Island
		Great Keppel Island
		Heron Island
		Lady Elliot Island
		Moreton Island
		Bribie Island
		North Stradbroke Island = Stradbroke Island
		Phillip Island
		French Island
		King Island
		Flinders Island
		Bruny Island
		Maria Island
		Sarah Island
		Rottnest Island = Rottnest
		Lord Howe Island
		Norfolk Island
		Macquarie Island
		Cockatoo Island
		Tiwi Islands
		Bathurst Island
		Melville Island
		Groote Eylandt
		*Torres Strait Islands
		Thursday Island
		*North Island
		*South Island
		Stewart Island = Rakiura
		Waiheke Island
		Great Barrier Island
		Rangitoto
		Kapiti Island
		White Island = Whakaari
		Chatham Islands
		Auckland Islands
		*Tahiti
		*Bora Bora
		Moorea
		Huahine
		Raiatea
		Taha'a
		Rangiroa
		Fakarava
		Mururoa = Moruroa
		Tetiaroa
		*French Polynesia
		Society Islands
		Tuamotus
		Marquesas Islands = Marquesas
		Nuku Hiva
		Hiva Oa
		Gambier Islands
		*New Caledonia
		Loyalty Islands
		Lifou
		*Cook Islands | country?
		*Rarotonga
		Aitutaki
		Niue | country?
		Tokelau
		Wallis and Futuna
		Wallis
		Futuna
		Viti Levu
		Vanua Levu
		Taveuni
		Mamanuca Islands
		Yasawa Islands
		Upolu
		Savai'i
		Tongatapu
		Vava'u
		Hunga Tonga
		Espiritu Santo
		Tanna
		Efate
		Tarawa
		Gilbert Islands
		Kiritimati
		*Bikini Atoll = *Bikini
		Kwajalein
		Majuro
		Enewetak
		Funafuti
		Caroline Islands
		Chuuk = Truk
		Pohnpei
		Yap
		Kosrae
		Koror
		Peleliu
		Babeldaob
		Polynesia | usa?
		Melanesia
	`,
	wrong: [
		{ say: ["Australia"], why: "Australia is counted as a continent, not an island." },
		{ say: ["Antarctica", "Africa", "Europe", "Asia", "North America", "South America"], why: "That's a continent." },
		{ say: ["England", "Scotland", "Wales"], why: "That's only part of the island of Great Britain." },
		{ say: ["Northern Ireland"], why: "That's only part of the island of Ireland." },
		{ say: ["Florida", "Italy", "Korea", "South Korea", "Cornwall", "Baja California", "Yucatán"], why: "That one is joined to the mainland." },
		{ say: ["Denmark", "Malaysia"], why: "Part of that country is on the mainland." },
		{ say: ["Gibraltar", "Monaco"], why: "That one is joined to the mainland of Europe." },
		{ say: ["Belize", "Cancún", "Guyana", "Suriname", "Honduras", "Panama", "Costa Rica"], why: "That one is on the mainland of the Americas." },
		{ say: ["Brooklyn", "Queens"], why: "That's one end of Long Island." },
		{ say: ["Brunei"], why: "Brunei is a small part of the island of Borneo." },
		{ say: ["Venice"], why: "Venice is a city spread over many islands. Name one of them." },
		{ say: ["Atlantis", "Avalon", "Neverland", "Skull Island", "Isla Nublar", "Love Island", "Fantasy Island", "Craggy Island", "Sodor", "Gilligan's Island", "Amity Island", "Azkaban", "Shutter Island"], why: "That one is made up." },
		{ say: ["Havana", "Honolulu", "Waikiki", "Kingston", "Palma", "Valletta", "Magaluf", "Punta Cana", "Montego Bay", "Nassau"], why: "That's a town on an island. Name the island." },
		{ say: ["Caribbean", "Caribbean Islands", "Mediterranean", "Pacific", "Great Barrier Reef"], why: "That's not an island. Name one there." },
		{ say: ["Desert island", "Tropical island", "Traffic island", "Kitchen island", "Atoll", "Barrier island"], why: "That's a kind of island. Name a real one." },
	],
	filler: ["island", "islands", "isle", "isles"],
});
