import { list } from "../list.ts";

// Kinds of insect and species in everyday English. Grubs with a name of their own ("silkworm", "maggot") are in; plain stages
// ("larva") and whole orders are explained in `wrong`, as are spiders and other things that only look like insects.
// "bite" is certain for insects known to sting or bite people, and "?" for those that seldom do or only nip in self-defense.
// "fly" is "?" where only some have wings, such as ants, or where they have them and hardly use them. In "beetle" and "moth"
// the young ones, such as a caterpillar, are "?". "Daddy longlegs" is in for the crane fly, which it means in Britain.
export default list({
	id: "insects",
	one: "insect",
	source: [
		"https://en.wikipedia.org/wiki/List_of_butterflies_of_Great_Britain",
		"https://en.wikipedia.org/wiki/List_of_U.S._state_insects",
		"https://en.wikipedia.org/wiki/List_of_common_household_pests",
		"https://en.wikipedia.org/wiki/Arthropod_bites_and_stings",
		"https://en.wikipedia.org/wiki/Schmidt_sting_pain_index",
		"https://en.wikipedia.org/wiki/Beetle",
	],
	checked: "2026-12-22",
	facts: {
		beetle: { ask: "insect that is a beetle", miss: "That one isn't a beetle." },
		moth: { ask: "insect that is a butterfly or a moth", miss: "That one isn't a butterfly or a moth." },
		bee: { ask: "insect that is a bee, a wasp or an ant", miss: "That one isn't a bee, a wasp or an ant." },
		bite: { ask: "insect that can sting or bite people", miss: "That one doesn't sting or bite people." },
		fly: { ask: "insect that can fly", miss: "That one can't fly." },
		word: { ask: "insect with fly in its name", miss: "There's no fly in that one's usual name.", named: /fly/i },
	},
	names: `
		Acorn weevil = Nut weevil | beetle fly
		Acrobat ant | bee bite fly?
		Adonis blue | moth fly
		Alderfly | fly word
		Ambrosia beetle | beetle fly
		Ambush bug | bite? fly
		American cockroach = Palmetto bug | bite? fly?
		American copper | moth fly
		Angle shades | moth fly
		Anopheles mosquito | bite fly
		*Ant | bee bite fly?
		Antlion = Doodlebug | fly?
		*Aphid = *Greenfly, Plant louse | fly? word
		Apollo = Apollo butterfly | moth fly word
		Argentine ant | bee bite? fly?
		*Army ant | bee bite fly?
		Armyworm | moth?
		Asian honey bee | bee bite fly
		*Asian hornet = Yellow-legged hornet | bee bite fly
		Asian longhorned beetle = Asian longhorn beetle | beetle bite? fly
		Asian tiger mosquito = Tiger mosquito | bite fly
		Asparagus beetle | beetle fly
		*Assassin bug | bite fly?
		Atlas beetle | beetle fly
		*Atlas moth | moth fly
		Backswimmer | bite fly
		Bagworm | moth?
		Bagworm moth | moth fly?
		Bald-faced hornet | bee bite fly
		Baltimore checkerspot | moth fly
		Bark beetle | beetle fly
		Bat bug | bite
		Bat fly | fly? word
		Bean beetle = Mexican bean beetle | beetle fly
		*Bedbug | bite
		*Bee | bee bite fly
		Bee fly | fly word
		Bee hawk moth | moth fly
		Bee wolf | bee bite fly
		*Beetle | beetle bite? fly
		Bess beetle = Betsy beetle | beetle fly
		*Birdwing = Birdwing butterfly | moth fly word
		Biscuit beetle = Drugstore beetle | beetle fly
		Biting midge | bite fly
		*Black ant = Garden ant, Black garden ant | bee bite? fly?
		Black hairstreak | moth fly
		Black swallowtail | moth fly
		*Blackfly = Buffalo gnat | bite fly word
		Blister beetle | beetle bite? fly
		*Blowfly | fly word
		Blue dasher | bite? fly
		*Blue morpho = Morpho butterfly, Morpho, Blue morpho butterfly | moth fly word
		*Bluebottle = Bluebottle fly | fly word
		Bluet | fly
		Body louse = Cootie | bite
		Bogong moth | moth fly
		*Boll weevil | beetle fly
		Bollworm | moth?
		*Bombardier beetle | beetle bite? fly?
		Booklouse
		Bookworm
		*Botfly | bite? fly word
		Box elder bug | fly
		Box tree moth | moth fly
		*Brimstone = Brimstone butterfly | moth fly word
		Brimstone moth | moth fly
		Bristletail
		Brown argus | moth fly
		Brown hairstreak | moth fly
		Brown marmorated stink bug | fly
		Brown-tail moth | moth fly
		Buckeye = Buckeye butterfly | moth fly word
		Budworm | moth?
		Buff-tailed bumblebee | bee bite fly
		Buff-tip | moth fly
		Bull ant = Bulldog ant | bee bite fly?
		*Bullet ant | bee bite fly?
		*Bumblebee | bee bite fly
		Burnet moth = Six-spot burnet | moth fly
		Burying beetle = Sexton beetle | beetle fly
		*Bush cricket = *Katydid | bite? fly?
		*Butterfly | moth fly word
		Cabbage root fly | fly word
		*Cabbage white = *Large white, Cabbage butterfly, Cabbage white butterfly | moth fly word
		*Caddisfly | fly word
		Camberwell beauty = Mourning cloak | moth fly
		Cankerworm | moth?
		Cardinal beetle | beetle fly
		Carolina mantis | bite? fly?
		*Carpenter ant | bee bite fly?
		*Carpenter bee | bee bite fly
		Carpet beetle | beetle fly
		Carrion beetle | beetle fly
		Carrot fly | fly word
		Cat flea | bite
		*Caterpillar | moth? bite?
		Cave cricket = Camel cricket
		Cecropia moth | moth fly
		Chafer | beetle fly
		Chalkhill blue | moth fly
		Chaser = Broad-bodied chaser | bite? fly
		Checkered beetle = Chequered beetle | beetle fly
		Checkerspot | moth fly
		Chequered skipper | moth fly
		Chewing louse = Biting louse
		Chinch bug | bite? fly?
		Chinese mantis | bite? fly?
		Christmas beetle | beetle fly
		*Cicada | bite? fly
		Cicada killer = Cicada killer wasp | bee bite fly
		Cigarette beetle | beetle fly
		Cinnabar moth | moth fly
		Citronella ant = Yellow meadow ant, Meadow ant | bee bite? fly?
		Clearwing moth = Clearwing | moth fly
		Cleopatra | moth fly
		*Click beetle = Click bug | beetle fly
		*Clothes moth | moth fly
		Clouded yellow = Clouded yellow butterfly | moth fly word
		Cloudless sulphur = Cloudless sulfur | moth fly
		Cluster fly | fly word
		Cochineal = Cochineal insect | fly?
		Cockchafer = Maybug | beetle fly
		*Cockroach = *Roach | bite? fly?
		Codling moth | moth fly
		*Colorado beetle = Colorado potato beetle, Potato beetle | beetle fly
		*Comma = Comma butterfly | moth fly word
		*Common blue = Common blue butterfly | moth fly word
		Common wasp | bee bite fly
		Corn borer = European corn borer | moth?
		Corn earworm | moth?
		*Crane fly = Mosquito hawk | fly word
		Crazy ant | bee bite? fly?
		*Cricket | bite? fly?
		Crow butterfly | moth fly word
		Cuckoo bee | bee bite fly
		Cuckoo wasp = Ruby-tailed wasp | bee fly
		Cucumber beetle | beetle fly
		Cutworm | moth?
		Daddy longlegs | fly?
		*Damselfly | fly word
		Dance fly | fly word
		Dark green fritillary | moth fly
		Darkling beetle | beetle fly?
		Darter = Common darter | bite? fly
		*Death's-head hawkmoth = *Death's head moth | moth fly
		*Deathwatch beetle | beetle fly
		*Deer fly | bite fly word
		Demoiselle = Banded demoiselle | fly
		Desert ant = Sahara desert ant | bee bite? fly?
		Desert locust | bite? fly
		Devil's coach horse = Devil's coach-horse beetle | beetle bite? fly
		Diamondback moth | moth fly
		Digger bee | bee bite fly
		Digger wasp | bee bite fly
		*Diving beetle = Great diving beetle, Predaceous diving beetle | beetle bite? fly
		Dobsonfly | bite? fly word
		Dog flea | bite
		Dogface butterfly | moth fly word
		Dor beetle | beetle fly
		*Dragonfly | bite? fly word
		Drain fly = Moth fly, Sewer fly | fly word
		Driver ant = Siafu | bee bite fly?
		*Drone = Drone bee | bee fly
		Drone fly | fly word
		Drywood termite | fly?
		Duke of Burgundy | moth fly
		*Dung beetle | beetle fly
		Dung fly | fly word
		*Earwig | bite? fly?
		Eighty-eight butterfly | moth fly word
		Elephant beetle | beetle fly
		*Elephant hawk moth | moth fly
		Elm bark beetle | beetle fly
		Emerald ash borer | beetle fly
		Emerald moth | moth fly
		*Emperor dragonfly | bite? fly word
		*Emperor moth | moth fly
		Ermine moth | moth fly
		European hornet | bee bite fly
		European mantis | bite? fly?
		Exploding ant | bee bite? fly?
		Eyed hawk moth | moth fly
		Fairyfly = Fairy wasp | bee fly word
		Field cricket | bite? fly?
		Field grasshopper | fly
		Fig beetle = Figeater beetle, Green June beetle | beetle fly
		Fig wasp | bee bite? fly?
		*Fire ant = Red imported fire ant | bee bite fly?
		Firebrat
		Firebug | fly?
		*Firefly = *Lightning bug | beetle fly word
		Fishfly | fly word
		*Flea | bite
		Flea beetle | beetle fly?
		Flesh fly | fly word
		Flour beetle | beetle fly?
		Flour moth | moth fly
		Flower mantis | fly?
		*Fly | bite? fly word
		*Flying ant | bee bite? fly word
		*Fritillary = Fritillary butterfly | moth fly word
		*Froghopper = Spittlebug, Cuckoo spit insect | fly?
		*Fruit fly = Vinegar fly | fly word
		Fungus gnat | fly
		Furniture beetle | beetle fly
		Gall midge | fly
		Gall wasp | bee fly
		Garden bumblebee | bee bite fly
		Garden tiger moth | moth fly
		*Gatekeeper = Hedge brown, Gatekeeper butterfly | moth fly word
		German cockroach | bite? fly?
		German wasp | bee bite fly
		Ghost ant | bee bite? fly?
		Ghost mantis | fly?
		Ghost moth | moth fly
		Giant swallowtail | moth fly
		Giant weta | bite?
		Giraffe weevil | beetle fly
		Glasswing = Glasswing butterfly | moth fly word
		Globe skimmer = Wandering glider | bite? fly
		*Glow-worm | beetle fly?
		*Gnat | bite? fly
		Goat moth | moth fly
		Golden tortoise beetle | beetle fly
		Golden-ringed dragonfly | bite? fly word
		Goliath beetle | beetle fly
		Grain weevil = Wheat weevil | beetle
		*Grasshopper | bite? fly
		Gray hairstreak = Grey hairstreak | moth fly
		Grayling = Grayling butterfly | moth fly word
		Great spangled fritillary | moth fly
		Green ant | bee bite fly?
		Green darner = Darner | bite? fly
		Green hairstreak | moth fly
		Green lacewing | bite? fly
		Green shield bug | fly
		Green tiger beetle | beetle bite? fly
		Green-veined white | moth fly
		*Greenbottle = Greenbottle fly | fly word
		Grizzled skipper | moth fly
		*Ground beetle | beetle bite? fly?
		Groundhopper | fly
		*Grub | beetle?
		Gulf fritillary | moth fly
		*Gypsy moth = Spongy moth | moth fly
		Hairstreak = Hairstreak butterfly | moth fly word
		Harlequin bug = Harlequin cabbage bug | fly
		Harlequin ladybird = Asian lady beetle, Asian ladybug | beetle bite? fly
		Harvester | moth fly
		Harvester ant | bee bite fly?
		*Hawk moth = Sphinx moth | moth fly
		Hawker | bite? fly
		*Head louse = *Head lice | bite
		*Hercules beetle | beetle fly
		Hercules moth | moth fly
		Hessian fly | fly word
		Hide beetle = Skin beetle, Dermestid beetle | beetle fly
		Highland midge | bite fly
		Hissing cockroach = Madagascar hissing cockroach
		Hister beetle = Clown beetle | beetle fly
		*Holly blue = Holly blue butterfly | moth fly word
		Honey ant = Honeypot ant | bee bite? fly?
		*Honeybee | bee bite fly
		Horn fly | bite fly word
		*Hornet | bee bite fly
		Hornet moth | moth fly
		Hornworm = Tomato hornworm, Tobacco hornworm | moth?
		*Horsefly = Gadfly, Cleg | bite fly word
		House cricket | bite? fly?
		*Housefly | fly word
		*Hoverfly = Flower fly | fly word
		Human flea | bite
		*Hummingbird hawk moth = *Hummingbird moth | moth fly
		Ichneumon wasp = Ichneumon fly, Ichneumon | bee bite? fly word
		*Inchworm = Looper | moth?
		Io moth | moth fly
		Ironclad beetle = Diabolical ironclad beetle | beetle
		Ivy bee | bee bite fly
		Jack jumper ant = Jack jumper | bee bite fly?
		*Japanese beetle | beetle fly
		Jersey tiger moth | moth fly
		Jerusalem cricket | bite
		Jewel beetle | beetle fly
		Jewel wasp = Emerald cockroach wasp | bee bite fly
		*June bug = June beetle | beetle fly
		Karner blue | moth fly
		*Killer bee = Africanized bee, African bee | bee bite fly
		*Kissing bug | bite fly?
		Kudzu bug | fly
		Lac insect = Lac bug | fly?
		Lace bug | fly
		*Lacewing | bite? fly
		Lackey moth | moth fly
		*Ladybird = *Ladybug, Lady beetle, Ladybird beetle | beetle bite? fly
		Lake fly = Chironomid | fly word
		*Lanternfly = Spotted lanternfly | fly word
		Larder beetle | beetle fly
		Large blue = Large blue butterfly | moth fly word
		Large copper | moth fly
		Large heath | moth fly
		Large red damselfly | fly word
		Large skipper | moth fly
		Large tortoiseshell | moth fly
		Leaf beetle | beetle fly
		Leaf butterfly = Dead leaf butterfly | moth fly word
		*Leaf insect = Walking leaf, Leaf bug | fly?
		Leaf-footed bug | fly
		*Leafcutter ant | bee bite fly?
		Leafcutter bee = Leafcutting bee | bee bite fly
		*Leafhopper | fly
		Leafminer | moth?
		Leatherjacket
		Leopard moth | moth fly
		Lesser stag beetle | beetle fly
		Lily beetle = Scarlet lily beetle | beetle fly
		Lime hawk moth | moth fly
		*Locust | bite? fly
		Long-tailed blue | moth fly
		Longhorn beetle = Longhorned beetle | beetle bite? fly
		Longwing | moth fly
		*Louse = *Lice | bite
		Louse fly | bite fly? word
		Lovebug | fly
		Lubber grasshopper = Lubber | bite?
		*Luna moth | moth fly
		Madagascan sunset moth = Sunset moth | moth fly
		*Maggot
		Magpie moth | moth fly
		Mantisfly = Mantidfly | fly word
		Map butterfly | moth fly word
		Marbled white = Marbled white butterfly | moth fly word
		March fly | bite? fly word
		Marsh fly = Snail-killing fly | fly word
		Marsh fritillary | moth fly
		*Mason bee = Red mason bee | bee bite fly
		Mason wasp | bee bite fly
		*Mayfly | fly word
		*Meadow brown = Meadow brown butterfly | moth fly word
		Meadow grasshopper | fly?
		*Mealworm | beetle?
		Mealybug | fly?
		Meat ant | bee bite? fly?
		Mediterranean fruit fly = Medfly | fly word
		Metalmark | moth fly
		*Midge | bite fly
		Migratory locust | bite? fly
		Milkweed beetle = Red milkweed beetle | beetle fly
		Milkweed bug | fly
		Mining bee | bee bite fly
		Minotaur beetle | beetle fly
		Minute pirate bug = Flower bug | bite? fly
		Mole cricket | bite? fly?
		*Monarch butterfly = *Monarch | moth fly word
		Moon moth | moth fly
		Mopane worm | moth?
		Mormon cricket | bite?
		*Mosquito = *Mozzie, *Skeeter | bite fly
		*Moth | moth fly
		Mother Shipton | moth fly
		Mountain ringlet | moth fly
		*Mud dauber = Mud wasp | bee bite fly
		*Murder hornet = Asian giant hornet, Giant hornet, Northern giant hornet | bee bite fly
		Musk beetle | beetle fly
		*No-see-um | bite fly
		Oak eggar | moth fly
		Oak processionary moth | moth fly
		Odorous house ant = House ant | bee bite? fly?
		Oil beetle | beetle bite?
		Olive fly = Olive fruit fly | fly word
		Onion fly | fly word
		*Orange tip = Orange tip butterfly | moth fly word
		Orchid bee | bee bite fly
		Orchid mantis | fly?
		Oriental cockroach | bite?
		Owl butterfly | moth fly word
		Owlet moth | moth fly
		Owlfly | fly word
		*Painted lady = Painted lady butterfly | moth fly word
		Palm weevil = Red palm weevil | beetle fly
		Pantry moth = Indian meal moth | moth fly
		*Paper wasp | bee bite fly
		Parasitic wasp = Parasitoid wasp | bee bite? fly
		Pavement ant | bee bite fly?
		*Peacock butterfly = *Peacock | moth fly word
		Peanut bug | fly
		Pearl crescent | moth fly
		Pearl-bordered fritillary | moth fly
		Peppered moth | moth fly
		Periodical cicada | fly
		Phantom midge | fly
		Pharaoh ant | bee bite fly?
		Phylloxera | fly?
		Pine beetle = Mountain pine beetle | beetle fly
		Pipevine swallowtail | moth fly
		Plain tiger | moth fly
		Plant bug = Capsid bug | fly
		Planthopper | fly
		Plasterer bee | bee bite fly
		Plume moth | moth fly
		Polyphemus moth | moth fly
		*Pond skater = *Water strider, Pond strider, Jesus bug | fly?
		Poplar hawk moth | moth fly
		Postman butterfly | moth fly word
		Potato bug | beetle? fly?
		Potter wasp | bee bite fly
		Powderpost beetle | beetle fly
		*Praying mantis = *Mantis | bite? fly?
		Privet hawk moth | moth fly
		Processionary caterpillar | moth? bite?
		Psocid = Bark louse | fly?
		Psyllid | fly
		*Purple emperor = Purple emperor butterfly | moth fly word
		Purple hairstreak | moth fly
		Puss moth | moth fly
		Queen Alexandra's birdwing | moth fly
		*Queen ant | bee bite? fly?
		*Queen bee | bee bite? fly
		Queen butterfly | moth fly word
		Question mark | moth fly
		Rat flea | bite
		Rat-tailed maggot
		*Red admiral = Red admiral butterfly | moth fly word
		*Red ant | bee bite fly?
		Red underwing | moth fly
		Red wasp | bee bite fly
		Red-spotted purple | moth fly
		Red-tailed bumblebee | bee bite fly
		*Rhinoceros beetle = *Rhino beetle | beetle fly
		Rice weevil | beetle fly
		Ringlet = Ringlet butterfly | moth fly word
		*Robber fly = Assassin fly | bite? fly word
		Rose chafer | beetle fly
		Rosy maple moth | moth fly
		Rove beetle | beetle bite? fly
		Rusty patched bumblebee | bee bite fly
		Saddleback caterpillar | moth? bite
		Sand flea = Jigger, Chigoe flea | bite
		Sand wasp | bee bite fly
		*Sandfly | bite fly word
		Satyr | moth fly
		Sawfly | fly word
		Scale insect = Scale | fly?
		*Scarab beetle = *Scarab | beetle fly
		Scarlet tiger moth | moth fly
		Scorpionfly | fly word
		Scotch argus | moth fly
		Screwworm = Screwworm fly | fly? word
		Sea skater
		Seven-spot ladybird = Seven-spotted ladybug | beetle fly
		*Shield bug = *Stink bug | fly
		Silk moth | moth fly
		*Silkworm | moth?
		Silver Y | moth fly
		Silver-studded blue | moth fly
		Silver-washed fritillary | moth fly
		*Silverfish
		Skimmer | bite? fly
		*Skipper = Skipper butterfly | moth fly word
		Small blue | moth fly
		Small copper | moth fly
		Small heath | moth fly
		*Small tortoiseshell = *Tortoiseshell butterfly, *Tortoiseshell | moth fly word
		Small white = Small white butterfly | moth fly word
		Snakefly | fly word
		Snipe fly | bite? fly word
		Snout butterfly | moth fly word
		Snow scorpionfly | word
		Social wasp | bee bite fly
		*Soldier ant | bee bite
		Soldier beetle | beetle fly
		Soldier fly = Black soldier fly | fly word
		Southern hawker | bite? fly
		Spanish fly | beetle fly word
		*Speckled wood = Speckled wood butterfly | moth fly word
		Spicebush swallowtail | moth fly
		Spider beetle | beetle fly?
		Spider wasp | bee bite fly
		Spring azure | moth fly
		Squash bee | bee bite fly
		Squash bug | fly
		St Mark's fly = Hawthorn fly | fly word
		Stable fly | bite fly word
		*Stag beetle | beetle bite? fly
		Stalk-eyed fly | fly word
		*Stick insect = *Walking stick, Phasmid, Stick bug | fly?
		Stingless bee | bee bite? fly
		Stonefly | fly word
		Subterranean termite | fly?
		Sugar ant | bee bite? fly?
		Sulphur butterfly = Sulfur butterfly | moth fly word
		Summer chafer | beetle fly
		Superworm | beetle?
		Swallow-tailed moth | moth fly
		*Swallowtail = *Swallowtail butterfly | moth fly word
		*Sweat bee | bee bite fly
		Swift moth | moth fly
		Tachinid fly | fly word
		*Tarantula hawk = Tarantula hawk wasp | bee bite fly
		Tawny mining bee | bee bite fly
		Tent caterpillar | moth?
		*Termite = White ant | bite? fly?
		Thief ant | bee bite? fly?
		Thorn bug | fly
		Thrips = *Thunderbug, Thunderfly | bite? fly? word
		*Tiger beetle | beetle bite? fly
		Tiger butterfly | moth fly word
		*Tiger moth | moth fly
		Tiger swallowtail = Eastern tiger swallowtail | moth fly
		Titan beetle | beetle bite? fly
		Tortoise beetle | beetle fly
		Trap-jaw ant | bee bite fly?
		Tree bumblebee | bee bite fly
		Tree cricket | fly
		Tree wasp | bee bite fly
		Treehopper | fly
		*Tsetse fly = *Tsetse | bite fly word
		Turtle ant | bee bite? fly?
		Tussock moth | moth fly
		Two-spot ladybird | beetle fly
		Ulysses butterfly = Blue emperor | moth fly word
		Underwing | moth fly
		Vampire moth | moth bite? fly
		Vapourer moth | moth fly
		*Velvet ant = Cow killer | bee bite fly?
		Viceroy = Viceroy butterfly | moth fly word
		Vine weevil | beetle
		Violet ground beetle | beetle
		Vulture bee | bee bite? fly
		Wall brown = Wall | moth fly
		Warble fly | fly word
		*Wasp | bee bite fly
		Wasp beetle | beetle fly
		*Water beetle | beetle fly
		*Water boatman | fly?
		*Water bug = Giant water bug, Toe biter | bite fly?
		Water measurer | fly?
		Water scorpion | bite? fly?
		Water stick insect | bite? fly?
		Wax moth = Greater wax moth | moth fly
		Weaver ant | bee bite fly?
		Webworm = Fall webworm | moth?
		*Weevil = Snout beetle | beetle fly?
		Weta | bite?
		Wheel bug | bite fly
		Whirligig beetle | beetle fly
		White admiral = White admiral butterfly | moth fly word
		White-lined sphinx | moth fly
		White-tailed bumblebee | bee bite fly
		*Whitefly | fly word
		Winter moth | moth fly?
		Wireworm | beetle?
		Witchetty grub | moth?
		Wood ant | bee bite fly?
		Wood wasp = Horntail | bee? fly
		Wood white | moth fly
		*Woodworm | beetle?
		Wool carder bee | bee bite fly
		Woolly aphid | fly?
		*Woolly bear = Woolly bear caterpillar | moth?
		*Worker ant | bee bite
		*Worker bee | bee bite fly
		Yellow fever mosquito | bite fly
		Yellow underwing = Large yellow underwing | moth fly
		*Yellowjacket | bee bite fly
		Yucca moth | moth fly
		Zebra longwing = Zebra butterfly | moth fly word
		Zebra swallowtail | moth fly
	`,
	wrong: [
		{ say: ["Insect", "Bug", "Creepy-crawly", "Minibeast", "Critter", "Black beetle"], why: "Name one kind of insect." },
		{
			say: ["Spider", "Tarantula", "Black widow", "Black widow spider", "Brown recluse", "Wolf spider", "Jumping spider", "House spider", "Huntsman spider", "Redback", "Camel spider", "Money spider"],
			why: "Spiders have eight legs and insects have six, so that's no insect.",
		},
		{ say: ["Scorpion", "Emperor scorpion", "Harvestman", "Vinegaroon", "Whip scorpion", "Pseudoscorpion"], why: "That's an arachnid, a relative of spiders." },
		{ say: ["Tick", "Mite", "Dust mite", "Red spider mite", "Spider mite", "Chigger", "Deer tick", "Dog tick", "Harvest mite", "Scabies"], why: "Ticks and mites are arachnids, not insects." },
		{ say: ["Centipede", "House centipede", "Millipede", "Giant centipede"], why: "Insects have only six legs. That one has many more." },
		{
			say: ["Woodlouse", "Pill bug", "Roly-poly", "Roly-poly bug", "Rolly polly", "Sow bug", "Slater", "Water flea", "Sea louse", "Sandhopper", "Crab", "Shrimp", "Krill", "Lobster", "Crayfish"],
			why: "That's a crustacean, a relative of crabs.",
		},
		{ say: ["Worm", "Earthworm", "Tapeworm", "Ringworm", "Roundworm", "Flatworm", "Leech", "Lugworm", "Nightcrawler", "Hookworm"], why: "That one has no legs, and insects have six." },
		{ say: ["Snail", "Slug"], why: "That's a mollusk, not an insect." },
		{ say: ["Springtail", "Snow flea"], why: "Springtails have six legs, but they aren't counted as insects." },
		{ say: ["Larva", "Larvae", "Pupa", "Nymph", "Chrysalis", "Cocoon", "Egg", "Nit", "Nits", "Imago"], why: "That's a stage in an insect's life, not a kind of insect." },
		{ say: ["Pollinator", "Pest", "Swarm", "Hive", "Colony", "Parasite", "Arthropod", "Lepidoptera", "Coleoptera", "Hymenoptera", "Diptera"], why: "That isn't one kind of insect." },
		{ say: ["Hummingbird", "Bird", "Bat", "Vampire bat", "Swift", "Swallow"], why: "That flies, but it isn't an insect." },
		{ say: ["Frog", "Toad", "Lizard", "Gecko", "Mouse", "Snake"], why: "That one has a backbone, so it isn't an insect." },
		{ say: ["Computer bug", "Millennium bug", "Stomach bug", "Volkswagen Beetle", "Litterbug"], why: "It sounds like one, but that isn't an insect." },
		{ say: ["Jiminy Cricket", "Bee Movie", "Buzz", "Ant-Man", "Spider-Man", "Maya the Bee"], why: "That's a character or a story, not a kind of insect." },
	],
	apart: ["Black rat", "Crown", "Crow", "Crop", "Month", "Mouth", "Myth", "Rice", "Alice", "Life", "Lead", "Goat", "Gall", "Boat", "Aunt", "Greenland", "Silver", "Lion", "Leafwing", "Dampwood termite", "Frit fly", "Giant honey bee", "Ashy mining bee", "Southern darter", "Owl", "Leaf", "Tiger", "Zebra", "Queen", "Hermit"],
	filler: ["common", "european"],
});
