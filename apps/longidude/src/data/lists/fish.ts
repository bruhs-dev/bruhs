import { list } from "../list.ts";

// "fresh" is marked "?" for fish that move between fresh water and the sea, and for names that cover some of each.
// "animal" is marked "?" for beasts that aren't real and for other fish. Both it and "word" are marked "?" where only another name fits.
export default list({
	id: "fish",
	one: "fish",
	source: [
		"https://en.wikipedia.org/wiki/List_of_fish_by_common_name",
		"https://en.wikipedia.org/wiki/List_of_sharks",
		"https://en.wikipedia.org/wiki/Flatfish",
		"https://en.wikipedia.org/wiki/List_of_freshwater_aquarium_fish_species",
		"https://en.wikipedia.org/wiki/List_of_marine_aquarium_fish_species",
	],
	checked: "2026-12-22",
	filler: ["fish"],
	facts: {
		shark: { ask: "fish that is a shark", miss: "That one isn't a shark." },
		fresh: { ask: "fish that lives in fresh water", miss: "That one doesn't live in fresh water." },
		flat: { ask: "fish that is a flatfish, a ray or a skate", miss: "That one isn't a flatfish, a ray or a skate." },
		animal: { ask: "fish with another animal in its name", miss: "That one has no other animal in its name.", named: /alligator|anemone|asp\b|bat|beagle|beluga|boar|buffalo|bull|bumblebee|butterfly|cardinal|cat|cow|crocodile|cuckoo|dog|dolphin|dragon|duck|eagle|eel|elephant|fox|frog|goat|goose|hawk|hippo|hog|horse|hound|leopard|lion|lizard|monkey|mosquito|parrot|peacock|pelican|penguin|pig|porcupine|pup|rabbit|raccoon|ram\b|rat|roach|robin|rooster|scorpion|sharksucker|sheep|shrimp|snail|snake|snipe|spoonbill|squirrel|tiger|toad|turkey|unicorn|viper|weasel|whale|widow|wolf|zebra/i },
		word: { ask: "fish with the word fish in its name", miss: "That one has no fish in its name.", named: /fish/i },
	},
	names: `
		Achilles tang
		African lungfish | fresh word
		Albacore = Albacore tuna, Longfin tuna
		Alewife | fresh?
		Alfonsino
		Algae eater = Chinese algae eater, Siamese algae eater | fresh
		Alligator gar | fresh animal
		Amberjack
		*Anchovy
		Angel shark | shark
		*Angelfish = Freshwater angelfish | fresh? word
		Angler
		*Anglerfish | word
		Anthias
		Apache trout | fresh
		Arapaima = Pirarucu, Paiche | fresh
		*Archerfish | fresh? word
		Arctic char = Char, Charr | fresh?
		Arctic grayling | fresh
		Arowana = Silver arowana, Bonytongue | fresh animal?
		Asian carp | fresh
		Asp | fresh animal?
		Atka mackerel
		Atlantic cod
		*Atlantic halibut | flat
		Atlantic mackerel
		*Atlantic salmon | fresh?
		Ayu = Sweetfish | fresh? word?
		Bala shark = Silver shark, Tricolor shark | fresh
		Ballan wrasse
		Bamboo shark | shark
		Banjo catfish | fresh animal word
		Barb | fresh
		Barbel | fresh
		*Barracuda
		Barracudina
		*Barramundi = Asian sea bass | fresh?
		Barreleye = Spookfish | word?
		Basa = Pangasius, Swai, Tra, Panga | fresh
		*Basking shark | shark
		*Bass | fresh?
		Bat ray | flat animal
		Batfish | animal word
		Beluga sturgeon = Beluga, Great sturgeon | fresh? animal?
		*Betta = *Siamese fighting fish, *Fighting fish, Fighter fish | fresh word?
		Bichir | fresh
		Bigeye
		Bigeye tuna
		Bighead carp | fresh
		Billfish | word
		Bitterling | fresh
		Black cod = *Sablefish | word?
		Black drum
		Black ghost | fresh
		Black marlin
		Black moor = Telescope goldfish, Telescope eye | fresh word?
		Black sea bass
		Black skirt tetra = Black tetra, Black widow tetra | fresh animal?
		Black swallower
		Blackfin tuna
		Blacknose shark | shark
		*Blacktip reef shark = Blacktip shark | shark
		Bleak | fresh
		Bleeding heart tetra | fresh
		Blenny | fresh?
		Blind shark | shark
		*Blobfish | word
		Blonde ray | flat
		Blood parrot = Parrot cichlid, Blood parrot cichlid | fresh animal
		Bloodfin tetra | fresh
		Blue catfish | fresh animal word
		Blue gourami = Three spot gourami | fresh
		*Blue marlin
		*Blue shark | shark
		Blue tang = Regal tang, Hippo tang, Palette surgeonfish, Royal blue tang | animal? word?
		Blue whiting
		*Bluefin tuna = Bluefin
		Bluefish = Tailor | word?
		*Bluegill | fresh
		Boarfish | animal word
		Bocaccio
		Boesemani rainbow | fresh
		Bombay duck = Bummalo | animal?
		Bonefish | word
		Bonito
		*Bonnethead shark = Bonnethead | shark
		Bowfin = Mudfish | fresh word?
		Boxfish | word
		Bramble shark | shark
		*Bream = Common bream, Carp bream | fresh?
		Brill | flat
		Bristlemouth
		Bristlenose pleco = Bristlenose catfish, Bristlenose | fresh animal? word?
		Broadbill
		Bronze whaler = Copper shark, Bronze whaler shark | shark animal?
		*Brook trout = Speckled trout, Brookie, Squaretail | fresh
		*Brown trout | fresh
		Bubble eye goldfish = Bubble eye | fresh word?
		Buffalo fish = Bigmouth buffalo, Smallmouth buffalo | fresh animal word?
		*Bull shark | shark fresh? animal
		Bull trout | fresh animal
		Bullhead = Miller's thumb, Brown bullhead, Black bullhead, Yellow bullhead | fresh animal?
		Bullhead shark | shark animal
		Bumblebee goby | fresh? animal
		Burbot = Eelpout, Freshwater cod | fresh animal?
		Butterfish | word
		Butterfly ray | flat animal
		*Butterflyfish | animal word
		California halibut | flat
		Candiru = Vampire fish, Toothpick fish | fresh word?
		Capelin
		*Cardinal tetra | fresh animal?
		Cardinalfish = Banggai cardinalfish, Banggai cardinal | animal? word?
		*Carp = Common carp, European carp | fresh
		Carpenter shark | flat fresh?
		Carpet shark | shark
		Cat shark | shark animal
		*Catfish | fresh animal word
		Catla | fresh
		Cavefish = Blind cavefish, Mexican tetra, Blind cave tetra | fresh word?
		Celestial pearl danio = Galaxy rasbora | fresh
		Channel cat | fresh animal
		*Channel catfish | fresh animal word
		Cherry barb | fresh
		Chilean sea bass = Patagonian toothfish, Toothfish | word?
		Chili rasbora | fresh
		Chimaera = Ghost shark, Ratfish | animal? word?
		*Chinook salmon = Chinook, *King salmon | fresh?
		Chromis = Green chromis
		Chub | fresh
		Chub mackerel
		Chum salmon = Chum, Dog salmon, Keta salmon | fresh? animal?
		*Cichlid | fresh
		Cisco = Lake herring | fresh
		Cleaner wrasse = Cleaner fish | word?
		Clown loach | fresh
		Clown pleco | fresh
		Clown triggerfish | word
		Clown wrasse
		*Clownfish = Anemonefish, Clown anemonefish | animal? word
		Cobia = Black kingfish, Black salmon | word?
		*Cod
		Coelacanth
		*Coho salmon = Coho, *Silver salmon | fresh?
		Coley = Saithe, Coalfish | word?
		Comet goldfish = Comet | fresh word?
		*Conger eel = Conger
		Congo tetra | fresh
		Convict cichlid | fresh
		*Cookiecutter shark = Cigar shark | shark
		Copperband butterflyfish | animal word
		Coral beauty
		Coral trout
		Cornetfish | word
		Corydoras = Cory catfish, Cory, Cory cat | fresh animal? word?
		Cow shark | shark animal
		*Cowfish = Longhorn cowfish | animal word
		Cownose ray | flat animal
		*Crappie = Black crappie, White crappie | fresh
		Croaker = Atlantic croaker | fresh?
		Crocodile icefish | animal word
		Crocodile shark | shark animal
		Crucian carp | fresh
		Cuckoo ray | flat animal
		Cuckoo wrasse | animal
		Cusk = Tusk
		Cusk-eel
		Cutlassfish = *Scabbardfish, Ribbonfish, Beltfish | word
		Cutthroat trout | fresh
		*Dab | flat
		Dace | fresh
		*Damselfish | word
		Danio | fresh
		Darter | fresh
		Dealfish | word
		Demoiselle = Damsel
		Denison barb = Roseline shark, Torpedo barb | fresh
		Devil ray | flat
		Diamond tetra | fresh
		Discus | fresh
		Dogface puffer | animal
		*Dogfish = Spiny dogfish | shark animal word
		Dogtooth tuna | animal
		Dojo loach = Weather loach, Weatherfish, Pond loach | fresh word?
		Dolly Varden = Dolly Varden trout | fresh?
		Dorado = Golden dorado | fresh?
		Dottyback
		*Dover sole = Common sole | flat
		Dragon goby = Violet goby | fresh? animal?
		Dragonet = *Mandarinfish, Mandarin goby | word?
		Dragonfish = Deep-sea dragonfish | animal? word
		*Drum = Freshwater drum | fresh?
		Dusky shark | shark
		Dwarf gourami | fresh
		Eagle ray = Spotted eagle ray | flat animal
		*Eel = Freshwater eel, European eel, American eel, Unagi | fresh?
		Electric catfish | fresh animal word
		*Electric eel | fresh
		*Electric ray = Torpedo ray, Torpedo, Numbfish, Crampfish | flat word?
		Elephantfish = *Elephantnose fish | fresh? animal word
		Elver | fresh?
		Ember tetra | fresh
		Emperor
		Emperor angelfish | word
		Emperor tetra | fresh
		Endler's livebearer = Endler, Endler guppy | fresh
		Epaulette shark | shark
		Escolar = Walu, White tuna
		Eulachon = Candlefish, Hooligan, Oolichan | fresh? word?
		*Fangtooth
		Fantail goldfish = Fantail | fresh word?
		Fathead minnow = Rosy red minnow | fresh
		Featherback = Clown knifefish | fresh word?
		Filefish | word
		Finetooth shark | shark
		Fire eel | fresh
		Firefish = Fire goby, Firefish goby | word?
		Firemouth cichlid = Firemouth | fresh
		Flagfish = American flagfish | fresh word
		Flame angelfish | word
		Flashlight fish | word
		*Flatfish | flat fresh? word
		Flathead
		Flathead catfish = Flathead cat | fresh animal word?
		*Flounder = Fluke | flat fresh?
		Flowerhorn = Flowerhorn cichlid | fresh
		*Flying fish | word
		Flying fox = Siamese flying fox | fresh animal
		Flying gurnard
		Foxface = Foxface rabbitfish | animal word?
		French angelfish | word
		Frilled shark = Frill shark | shark
		*Frogfish | animal word
		Frontosa | fresh
		Fusilier
		Gag grouper = Gag
		Galapagos shark | shark
		Galjoen
		*Gar = Garpike, Longnose gar | fresh
		Garden eel
		Garfish = Needlefish | word
		Garibaldi
		*Ghost knifefish = Black ghost knifefish | fresh word
		Giant danio | fresh
		Giant gourami | fresh
		Gila trout | fresh
		Giltthead bream = *Sea bream, Gilthead, Dorade, Orata, Gilthead sea bream
		Gizzard shad | fresh
		Glass catfish = Ghost catfish | fresh animal word
		Glassfish = Indian glassy fish | fresh? word
		Glowlight tetra | fresh
		Goatfish = Red mullet, Rouget | animal? word?
		*Goblin shark | shark
		*Goby | fresh?
		Gold barb | fresh
		Golden trout | fresh
		*Goldfish | fresh word
		*Goliath grouper = Atlantic goliath grouper
		Goosefish | animal word
		*Gourami | fresh
		*Grass carp | fresh
		Grayling | fresh
		Great hammerhead | shark
		*Great white shark = *Great white, White shark, White pointer | shark
		Greenland halibut = Greenland turbot | flat
		Greenland shark = Gurry shark | shark
		Greenling
		Grenadier = Rattail | animal?
		Grey reef shark = Gray reef shark | shark
		*Grouper
		Grunion
		Grunt
		Gudgeon | fresh
		*Guitarfish | flat word
		Gulper eel = *Pelican eel, Umbrella mouth gulper | animal?
		Gulper shark | shark
		Gunnel = Rock gunnel
		*Guppy = Millionfish | fresh word?
		Gurnard = Sea robin | animal?
		*Haddock
		*Hagfish | word
		Hairtail
		*Hake = Merluccid hake
		Halfbeak | fresh?
		*Halibut | flat
		Hamlet
		*Hammerhead shark = *Hammerhead, Hammerhead fish | shark word?
		Harlequin rasbora = Harlequin fish | fresh word?
		Hatchetfish | fresh? word
		Hawkfish | animal word
		*Herring = Atlantic herring, Bloater
		Hilsa = Ilish | fresh?
		Hogfish | animal word
		Hoki = Blue grenadier
		Honey gourami | fresh
		Horn shark | shark
		Horse mackerel = Scad, Jack mackerel | animal?
		Houndshark | shark animal
		Huchen = Danube salmon | fresh
		Humphead wrasse = Napoleon wrasse, Maori wrasse, Napoleon fish | word?
		Humuhumunukunukuāpuaʻa = Reef triggerfish, Picasso triggerfish, Picasso fish | word?
		Icefish | word
		Ide = Orfe, Golden orfe | fresh
		Iridescent shark | fresh
		Jack = Jack crevalle, Crevalle jack
		Jack Dempsey | fresh
		Jawfish | word
		John Dory = Dory, St. Peter's fish, St. Pierre | word?
		Kahawai = Australian salmon
		Kaluga | fresh?
		Killi | fresh?
		Killifish | fresh? word
		King mackerel
		*Kingfish = Yellowtail kingfish | word
		King-of-the-salmon
		*Kipper
		Kissing gourami = Kissing fish | fresh word?
		Kitefin shark | shark
		Knifefish | fresh word
		*Koi = Koi carp, Nishikigoi | fresh
		Kokanee = Kokanee salmon | fresh
		Kribensis = Krib | fresh
		Kuhli loach = Coolie loach | fresh
		Ladyfish = Tenpounder | word?
		Lake sturgeon | fresh
		Lake trout = Mackinaw, Lake char, Togue | fresh
		*Lamprey = Sea lamprey | fresh?
		Lancetfish | word
		Lantern shark = Velvet belly lanternshark, Dwarf lanternshark | shark
		*Lanternfish | word
		*Largemouth bass = Black bass, Bucketmouth | fresh
		Lawnmower blenny
		Leaffish | fresh word
		Leather carp | fresh
		Leatherjacket
		*Lemon shark | shark
		*Lemon sole | flat
		Lemon tetra | fresh
		*Leopard shark | shark animal
		Lesser spotted dogfish = Small-spotted catshark | shark animal word?
		Ling
		Lingcod
		*Lionfish = Turkeyfish, Red lionfish | animal word
		Lionhead goldfish = Lionhead | fresh animal word?
		Lizardfish | animal word
		*Loach | fresh
		Longfin mako = Longfin mako shark | shark
		Lookdown
		Louvar
		Luderick
		Lumpfish | word
		Lumpsucker
		*Lungfish = Australian lungfish | fresh word
		*Mackerel
		*Mahi-mahi = Mahi, Dolphinfish, Common dolphinfish | animal? word?
		Mahseer | fresh
		*Mako shark = Mako, Shortfin mako, Shortfin mako shark | shark
		Mangrove snapper = Gray snapper | fresh?
		*Manta ray = Manta, *Giant manta ray | flat
		Marble trout | fresh
		*Marlin
		Masu salmon = Cherry salmon | fresh?
		Medaka = Japanese rice fish, Ricefish | fresh word?
		Megalodon | shark
		*Megamouth shark = Megamouth | shark
		Mekong giant catfish = Giant catfish | fresh animal word
		Menhaden = Mossbunker, Bunker, Pogy
		Midshipman
		Milkfish = Bangus | fresh? word?
		*Minnow | fresh
		Mirror carp | fresh
		Mojarra
		Mola mola = Mola
		*Molly = Black molly, Sailfin molly, Dalmatian molly, Balloon molly | fresh
		Monkeyface eel = Monkeyface prickleback | animal
		*Monkfish | word
		Mooneye | fresh
		Moonfish | word
		Moorish idol
		*Moray eel = Moray, Green moray, Giant moray | fresh?
		Mosquitofish = Gambusia | fresh animal? word?
		Mudminnow | fresh
		*Mudskipper
		*Mullet = Grey mullet, Gray mullet, Striped mullet | fresh?
		Mummichog | fresh?
		Murray cod | fresh
		*Muskellunge = *Muskie, Musky | fresh
		Mutton snapper | animal?
		Naso tang
		Nassau grouper
		Neon goby
		*Neon tetra = Neon | fresh
		Night shark | shark
		Nile perch = Victoria perch | fresh
		Ninja lanternshark | shark
		Northern snakehead | fresh animal
		*Nurse shark | shark
		Oarfish = King of herrings, Giant oarfish | word?
		Ocean perch = Rosefish, Red perch | word?
		*Ocean sunfish | word
		Oceanic whitetip = Oceanic whitetip shark | shark
		Odessa barb | fresh
		Oilfish | word
		*Opah
		Oranda | fresh
		*Orange roughy = Deep sea perch, Slimehead
		*Oscar = Velvet cichlid | fresh
		Otocinclus = Oto | fresh
		Pacific cod
		*Pacific halibut | flat
		Pacu | fresh
		*Paddlefish = American paddlefish | fresh word
		Paradise fish = Paradise gourami | fresh word?
		*Parrotfish | animal word
		Pea puffer = Dwarf puffer | fresh
		Peacock bass | fresh animal
		Peacock cichlid | fresh animal
		Peacock flounder | flat animal
		Pearl gourami | fresh
		Pearlfish | word
		Pencilfish | fresh word
		Penguin tetra = Penguinfish | fresh animal word?
		*Perch = European perch | fresh
		Permit
		Petrale sole | flat
		Pickerel = Chain pickerel | fresh
		Pictus catfish | fresh animal word
		Pigfish | animal word
		*Pike = *Northern pike, Jackfish | fresh word?
		*Pilchard
		*Pilot fish | word
		Pineapplefish = Pineconefish | word
		Pinfish | word
		*Pink salmon = Humpback salmon, Humpy | fresh?
		*Pipefish | fresh? word
		*Piranha = Red-bellied piranha, Piraña | fresh
		Pirate perch | fresh
		*Plaice | flat
		Platy = Platyfish | fresh word?
		*Pleco = Plecostomus, Suckermouth catfish, Plec | fresh animal? word?
		Pocket shark | shark
		Pogge = Armed bullhead | animal?
		*Pollock = Pollack, Alaska pollock, Walleye pollock
		Pomfret
		*Pompano = Florida pompano
		Porbeagle = Porbeagle shark | shark animal?
		Porcupinefish | animal word
		Porgy = Scup, Red porgy
		Port Jackson shark | shark
		Powan | fresh
		Powder blue tang
		*Puffer = *Fugu | fresh?
		*Pufferfish = *Blowfish, Balloonfish, Globefish, Swellfish | fresh? word
		*Pumpkinseed = Pumpkinseed sunfish | fresh word?
		Pupfish = Devils Hole pupfish, Desert pupfish | fresh animal? word
		Pyjama shark = Pajama shark, Striped catshark | shark animal?
		Queen angelfish | word
		Rabbitfish = Spinefoot | animal? word?
		Raccoon butterflyfish | animal word
		*Rainbow trout | fresh
		*Rainbowfish = Boesemani rainbowfish | fresh word
		Ram cichlid = German blue ram, Blue ram | fresh animal
		Ranchu | fresh
		Rasbora | fresh
		*Ray | flat fresh?
		Red drum = *Redfish, Channel bass | word?
		Red grouper
		*Red snapper
		Redhorse | fresh animal
		Redtail catfish = Red-tailed catfish | fresh animal word
		Red-tailed black shark = Red-tail shark, Red tail black shark, Rainbow shark | fresh
		Reef shark = Caribbean reef shark | shark
		Remora = *Suckerfish, Sharksucker | animal? word?
		Rex sole | flat
		Ribbon eel
		River shark = Ganges shark, Speartooth shark | shark fresh
		River stingray = Freshwater stingray | flat fresh
		*Roach = Common roach | fresh animal?
		Rock bass | fresh
		Rock cod
		Rock salmon = Huss | shark
		Rockfish = Yelloweye rockfish | word
		Rockling
		Rohu | fresh
		Roosterfish | animal word
		Ropefish = Reedfish | fresh animal? word
		Rosy barb | fresh
		Round goby | fresh?
		Royal gramma = Fairy basslet
		Rudd | fresh
		Ruffe = Pope | fresh
		Rummy nose tetra | fresh
		Ryukin | fresh
		Sailfin tang
		*Sailfish | word
		*Salmon | fresh?
		Salmon shark | shark
		Sand dab = Pacific sanddab | flat
		Sand eel = Sand lance
		Sand sole | flat
		Sand tiger shark = Sand tiger, Sand shark, Grey nurse shark, Gray nurse shark, Ragged-tooth shark | shark animal?
		*Sandbar shark | shark
		*Sardine
		Sauger | fresh
		Saury = Pacific saury, Sanma
		*Sawfish = Smalltooth sawfish, Largetooth sawfish | flat fresh? word
		Sawshark | shark
		Scalloped hammerhead | shark
		Scat | fresh?
		*Scorpionfish | animal word
		Sculpin | fresh?
		*Sea bass = European sea bass, European bass, Branzino, Loup de mer
		Sea devil
		*Sea dragon = *Leafy sea dragon, Weedy sea dragon | animal?
		Sea trout | fresh?
		*Seahorse | animal
		Seawolf | animal
		Sergeant major
		Serpae tetra | fresh
		Seven-gill shark = Broadnose sevengill shark | shark
		Severum | fresh
		*Shad = American shad | fresh?
		*Shark | shark fresh?
		Sharpnose shark = Atlantic sharpnose shark | shark
		Sheepshead | animal
		Shiner = Golden shiner | fresh
		Shovelnose ray | flat
		Shrimpfish = Razorfish | animal? word
		Shubunkin | fresh
		*Silky shark | shark
		Silver carp | fresh
		Silver dollar | fresh
		Silverside = Sand smelt, Atlantic silverside | fresh?
		Silvertip shark | shark
		Sixgill shark = Bluntnose sixgill shark | shark
		Six-line wrasse
		*Skate = Common skate, Blue skate, Flapper skate | flat
		*Skipjack tuna = Skipjack
		Sleeper shark | shark
		Slime eel
		Smallmouth bass | fresh
		*Smelt = Rainbow smelt | fresh?
		Smooth dogfish = Smooth-hound, Dusky smooth-hound | shark animal word?
		Snail darter | fresh animal
		Snailfish | animal word
		Snake eel | animal
		*Snakehead | fresh animal
		*Snapper | fresh?
		Snipe eel | animal
		Snipefish | animal word
		Snoek = Thyrsites
		*Snook = Common snook, Robalo | fresh?
		Snowflake eel = Snowflake moray
		*Sockeye salmon = *Sockeye, Red salmon | fresh?
		Soldierfish | word
		*Sole | flat
		Southern flounder | flat fresh?
		Spadefish = Atlantic spadefish | word
		Spanish mackerel
		Sparkling gourami | fresh
		Spinner shark | shark
		Spiny eel | fresh?
		Splake | fresh
		Spoonbill = Spoonbill cat | fresh animal?
		Spot
		Spotted bass | fresh
		Spotted ray | flat
		Spotted seatrout = Speck
		*Sprat = Brisling
		Spurdog | shark animal
		Squeaker = Synodontis, Featherfin squeaker | fresh
		Squirrelfish | animal word
		Stargazer
		Starry flounder | flat fresh?
		*Steelhead = Steelhead trout | fresh?
		Sterlet | fresh
		*Stickleback = Three-spined stickleback, Threespine stickleback, Tiddler | fresh?
		*Stingray = Southern stingray, Blue-spotted stingray, Whip ray | flat fresh?
		Stonecat | fresh animal
		*Stonefish | word
		*Striped bass = Striper | fresh?
		Striped catfish = *Basa fish | fresh word
		Striped marlin
		*Sturgeon = White sturgeon, Atlantic sturgeon | fresh?
		Sucker = White sucker | fresh
		Sumatra barb | fresh
		Summer flounder | flat
		*Sunfish = Green sunfish, Redear sunfish | fresh? word
		*Surgeonfish = Doctorfish | word
		Swamp eel = Rice eel, Asian swamp eel | fresh
		Swell shark | shark
		*Swordfish | word
		*Swordtail | fresh
		Taimen | fresh
		Tang
		*Tarpon = Silver king | fresh?
		Tench | fresh
		*Tetra | fresh
		Thornback ray = Thornback, Thornback skate, Roker | flat
		Threadfin
		*Thresher shark = Thresher, Fox shark | shark animal?
		*Tiger barb | fresh animal
		Tiger muskie = Tiger muskellunge | fresh animal
		*Tiger shark | shark animal
		Tiger trout | fresh animal
		Tigerfish = Goliath tigerfish | fresh animal word
		*Tilapia = Nile tilapia, Mozambique tilapia | fresh
		Tilefish = Golden tilefish | word
		Tinfoil barb | fresh
		Titan triggerfish | word
		Toadfish = Oyster toadfish | animal word
		Tope = School shark, Soupfin shark | shark
		Treefish | word
		Trevally = Giant trevally, Bluefin trevally
		*Triggerfish | word
		Tripletail
		Tripod fish | word
		*Trout | fresh
		Trout-perch | fresh
		Trumpetfish | word
		Trunkfish | animal? word
		*Tuna = Tunny, *Tuna fish | word?
		*Turbot | flat
		Unicornfish = Unicorn tang | animal? word?
		Upside-down catfish | fresh animal word
		Vendace | fresh
		Vermilion snapper
		*Viperfish | animal word
		*Wahoo = Ono
		Walking catfish | fresh animal word
		*Walleye = Yellow pike, Yellow pickerel | fresh
		Warmouth | fresh
		Watchman goby
		Weakfish | word
		Weasel shark | shark animal
		Weever = Lesser weever
		Wels catfish = Wels, Sheatfish, Danube catfish | fresh animal? word?
		*Whale shark | shark animal
		Whiff = Megrim | flat
		White bass | fresh
		White cloud mountain minnow = White cloud | fresh
		White marlin
		White perch | fresh?
		*Whitebait | fresh?
		*Whitefish = Lake whitefish | fresh? word
		Whitespotted bamboo shark | shark
		*Whitetip reef shark | shark
		*Whiting
		Winter flounder = Blackback flounder | flat
		Wobbegong = Wobbegong shark | shark
		Wolf eel | animal
		*Wolffish = Atlantic wolffish | animal word
		*Wrasse
		X-ray tetra = X-ray fish, Pristella tetra | fresh word?
		Yellow bass | fresh
		*Yellow perch | fresh
		Yellow tang
		*Yellowfin tuna = Yellowfin, Ahi, Ahi tuna
		Yellowtail = Japanese amberjack, Hamachi, Buri
		Yellowtail flounder | flat
		Yellowtail snapper
		Yoyo loach | fresh
		Zambezi shark | shark fresh?
		*Zander = Pikeperch | fresh
		Zebra danio = *Zebrafish | fresh animal word?
		Zebra loach | fresh animal
		Zebra pleco = Imperial zebra pleco | fresh animal
		Zebra shark | shark animal
	`,
	wrong: [
		{ say: ["Whale", "Blue whale", "Orca", "Killer whale", "Humpback whale", "Sperm whale", "Beluga whale", "Narwhal"], why: "A whale is a mammal." },
		{ say: ["Dolphin", "Porpoise", "Bottlenose dolphin", "Seal", "Sea lion", "Walrus", "Manatee", "Dugong", "Otter", "Sea otter"], why: "That one is a mammal." },
		{ say: ["Jellyfish", "Jelly fish", "Box jellyfish", "Portuguese man o' war", "Man o' war", "Moon jellyfish"], why: "A jellyfish is related to coral, not to fish." },
		{ say: ["Starfish", "Star fish", "Sea star", "Sea urchin", "Sea cucumber", "Brittle star", "Sand dollar"], why: "That one is related to sea urchins, not to fish." },
		{ say: ["Crab", "Lobster", "Shrimp", "Prawn", "Crayfish", "Crawfish", "Krill", "Barnacle", "Langoustine", "King crab", "Hermit crab"], why: "That one is a crustacean." },
		{ say: ["Squid", "Octopus", "Cuttlefish", "Cuttle fish", "Nautilus", "Clam", "Oyster", "Mussel", "Scallop", "Abalone", "Cockle", "Whelk", "Conch", "Sea slug", "Snail", "Limpet", "Winkle"], why: "That one is a mollusk." },
		{ say: ["Shellfish"], why: "Shellfish are crustaceans and mollusks, not fish." },
		{ say: ["Silverfish", "Silver fish"], why: "A silverfish is an insect." },
		{ say: ["Sea turtle", "Turtle", "Sea snake", "Crocodile", "Alligator"], why: "That one is a reptile." },
		{ say: ["Frog", "Newt", "Tadpole", "Axolotl", "Salamander", "Mudpuppy"], why: "That one is an amphibian." },
		{ say: ["Kingfisher", "Penguin"], why: "That one is a bird." },
		{ say: ["Coral", "Sponge", "Sea anemone", "Anemone", "Plankton", "Seaweed", "Sea sponge"], why: "That one lives in the sea, but it isn't a fish." },
		{ say: ["Fish finger", "Fish fingers", "Fish stick", "Fish sticks", "Fish and chips", "Sushi", "Fishcake", "Caviar", "Roe"], why: "That's food made from fish." },
		{ say: ["Mermaid", "Swedish fish"], why: "Nice try. That one isn't a real fish." },
	],
});
