import { list } from "../list.ts";

// Kinds of bird and species in everyday English, wild or kept, living or lost to people. Whole groups ("wader"), breeds of
// chicken, duck or pigeon, and most young ones are explained in `wrong`. Obscure species of a kind that's here are left out.
// "prey" counts owls and vultures. "webbed" is "?" for part-webbed and lobed feet, as on a stork or a coot. "britain" means there
// every year; rare visitors, escapes and birds that have died out there are "?". "flightless" is "?" for heavy farm birds.
// In "color", plain colors are certain, and shades or things that share a color's name (snowy, ruby, teal) are "?".
export default list({
	id: "birds",
	one: "bird",
	source: [
		"https://www.worldbirdnames.org/",
		"https://en.wikipedia.org/wiki/List_of_birds_of_Great_Britain",
		"https://en.wikipedia.org/wiki/List_of_birds_of_the_United_States",
		"https://en.wikipedia.org/wiki/List_of_birds_by_common_name",
		"https://en.wikipedia.org/wiki/Flightless_bird",
		"https://en.wikipedia.org/wiki/Webbed_foot",
	],
	checked: "2026-12-22",
	facts: {
		prey: { ask: "bird of prey, owls included", miss: "That one isn't a bird of prey." },
		flightless: { ask: "bird that can't fly, living or extinct", miss: "That one can fly." },
		webbed: { ask: "bird with webbed feet", miss: "That one doesn't have webbed feet." },
		britain: { ask: "bird that lives wild in Britain", miss: "That one doesn't live wild in Britain." },
		parrot: { ask: "bird in the parrot family", miss: "That one isn't a parrot." },
		color: { ask: "bird with a color in its name", miss: "That one has no color in its name.", named: /\b(?:black|white|red|blue|green|yellow|orange|purple|pink|brown|gr[ae]y|gold|silver|scarlet|crimson|violet|turquoise|lilac|teal|canary|cardinal|tawny|rufous|ruby|ruddy|snowy|sooty|ivory|vermilion|cerulean|indigo|sulphur|sulfur|hyacinth|rose|rosy)|\bbleu\b/i },
	},
	names: `
		Accentor | britain
		Acorn woodpecker
		*Adélie penguin | flightless webbed
		Adjutant = Adjutant stork, Greater adjutant | webbed?
		African fish eagle | prey
		*African grey parrot = *African grey, Grey parrot, Gray parrot, African gray, African gray parrot | parrot color
		African penguin = Jackass penguin | flightless webbed
		*Albatross | webbed britain?
		Alexandrine parakeet | parrot
		*Amazon parrot = Amazon | parrot
		American avocet | webbed?
		American bittern | britain?
		American coot = Mud hen | webbed? britain?
		*American crow
		American dipper = Water ouzel
		American flamingo = Caribbean flamingo | webbed
		*American goldfinch | color
		*American kestrel | prey britain?
		American redstart | britain? color
		*American robin | britain?
		American tree sparrow
		American white pelican | webbed color
		American wigeon = Baldpate | webbed britain?
		American woodcock = Timberdoodle
		*Andean condor | prey
		Anhinga = Darter, Snakebird, Water turkey | webbed
		Ani
		Anna's hummingbird
		Antbird
		Apapane
		Apostlebird
		Aracari
		Archaeopteryx | flightless?
		Arctic skua = Parasitic jaeger | webbed britain
		*Arctic tern | webbed britain
		*Atlantic puffin | webbed britain
		*Auk | webbed britain
		Auklet | webbed
		Australian magpie
		Australian pelican | webbed
		Australian white ibis = Bin chicken | webbed? color
		Australian wood duck = Maned duck | webbed
		Avadavat = Red avadavat, Strawberry finch | color
		*Avocet | webbed? britain
		Babbler
		*Bald eagle = American eagle | prey
		Bald ibis = Northern bald ibis, Waldrapp | webbed?
		Balearic shearwater | webbed britain
		Bali myna = Bali starling, Bali mynah
		*Baltimore oriole | britain?
		Bananaquit
		Bank swallow = Sand martin | britain
		Bantam | flightless?
		Bar-headed goose | webbed britain?
		Bar-tailed godwit | britain
		Barbet
		*Barn owl | prey britain
		*Barn swallow | britain
		*Barnacle goose | webbed britain
		*Barred owl = Hoot owl | prey
		Bateleur | prey
		Bean goose | webbed britain
		Bearded tit = Bearded reedling | britain
		Bee hummingbird
		*Bee-eater | britain?
		Bellbird
		Belted kingfisher | britain?
		Bewick's swan | webbed britain
		*Bird of paradise
		Bishop
		*Bittern | britain
		Black cockatoo | parrot color
		Black duck = American black duck | webbed britain? color
		*Black grouse = Blackcock | britain color
		Black guillemot = Tystie | webbed britain color
		Black kite | prey britain? color
		Black redstart | britain color
		Black robin | color
		Black skimmer | webbed color
		Black stork | webbed? britain? color
		*Black swan | webbed britain? color
		Black tern | webbed britain color
		Black vulture | prey color
		Black-and-white warbler | britain? color
		Black-bellied whistling duck | webbed color
		*Black-capped chickadee | color
		Black-crowned night heron | britain? color
		*Black-headed gull | webbed britain color
		Black-necked grebe = Eared grebe | webbed? britain color
		Black-necked stilt | color
		Black-tailed godwit | britain color
		Black-throated diver = Arctic loon | webbed britain color
		Black-winged stilt | britain? color
		*Blackbird | britain color
		Blackburnian warbler | britain? color?
		*Blackcap | britain color
		Blackpoll warbler | britain? color
		Blue crane | color
		Blue duck = Whio | webbed color
		Blue grosbeak | color
		*Blue jay | color
		Blue magpie | color
		*Blue tit | britain color
		*Blue-and-yellow macaw = Blue-and-gold macaw | parrot color
		*Blue-footed booby | webbed color
		Blue-winged kookaburra | color
		Blue-winged teal | webbed britain? color
		*Bluebird | color
		Bluethroat | britain color
		Bobolink | britain?
		Bobwhite = Bobwhite quail, Northern bobwhite
		Bohemian waxwing | britain
		Bokmakierie
		Boobook = Morepork, Mopoke, Southern boobook | prey
		*Booby | webbed britain?
		Boreal owl = Tengmalm's owl | prey britain?
		Bowerbird
		Brambling | britain
		Brent goose = Brant goose, Brant | webbed britain
		Broadbill
		Brolga
		Brown creeper | color
		Brown kiwi | flightless color
		*Brown pelican | webbed color
		Brown thrasher | britain? color
		Brushturkey = Scrub turkey, Bush turkey
		*Budgerigar = *Budgie | parrot
		Bufflehead | webbed britain?
		Bulbul
		*Bullfinch | britain
		*Bunting | britain
		*Burrowing owl | prey
		Bushtit
		*Bustard | britain?
		Butcherbird
		Buttonquail
		*Buzzard = Common buzzard | prey britain
		Cacique
		Cactus wren
		Caique | parrot
		*California condor | prey
		California gull | webbed
		California quail
		*Canada goose | webbed britain
		Canada jay = Gray jay, Grey jay, Whiskey jack | color
		*Canary = Atlantic canary, Island canary | color?
		Canvasback | webbed britain?
		*Capercaillie | britain
		Capon | flightless?
		Caracara | prey
		*Cardinal = Northern cardinal, Redbird, Red cardinal | color?
		Carolina chickadee
		Carolina parakeet | parrot
		*Carolina wren
		*Carrier pigeon = Messenger pigeon | britain?
		*Carrion crow | britain
		Caspian gull | webbed britain
		Caspian tern | webbed britain?
		*Cassowary | flightless
		Catbird | britain?
		Cattle egret | britain
		*Cedar waxwing | britain?
		Cerulean warbler | color?
		Cetti's warbler | britain
		Chachalaca
		*Chaffinch | britain
		Chat | britain
		*Chick = Baby chick | flightless? britain?
		*Chickadee
		*Chicken = Chook | flightless?
		*Chiffchaff | britain
		Chimney swift | britain?
		Chinstrap penguin | flightless webbed
		Chipping sparrow
		*Chough = Red-billed chough | britain color
		Chuck-will's-widow
		Chukar = Chukar partridge
		Cirl bunting | britain
		Clark's nutcracker
		Cliff swallow | britain?
		*Coal tit | britain
		Cob | webbed britain
		Cock-of-the-rock = Andean cock-of-the-rock
		*Cockatiel | parrot
		*Cockatoo | parrot
		*Collared dove | britain
		Common crane = Eurasian crane | britain
		Common cuckoo = European cuckoo | britain
		Common grackle
		Common gull = Mew gull | webbed britain
		Common kestrel = Windhover | prey britain
		Common kingfisher = European kingfisher, Eurasian kingfisher | britain
		Common loon = Great northern diver | webbed britain
		Common murre = Common guillemot | webbed britain
		Common myna = Indian myna
		Common nighthawk | britain?
		Common nightingale | britain
		Common quail = European quail | britain
		Common raven = Northern raven | britain
		Common redpoll = Mealy redpoll | britain color
		Common redstart | britain color
		Common sandpiper | britain
		Common scoter | webbed britain
		Common snipe | britain
		Common swift | britain
		Common tern | webbed britain
		Common yellowthroat = Yellowthroat | britain? color
		*Condor | prey
		Conure | parrot
		*Cooper's hawk = Chicken hawk | prey
		*Coot | webbed? britain
		Cordon-bleu | color?
		Corella | parrot
		*Cormorant | webbed britain
		Corn bunting | britain
		Corncrake = Land rail | britain
		Cotinga
		Coucal
		Cowbird | britain?
		Crake | britain
		*Crane | britain
		Creeper
		Crested caracara | prey
		Crested pigeon
		Crested tit | britain
		Crimson rosella | parrot color
		Crossbill = Red crossbill | britain color
		*Crow | britain
		Crowned crane
		Crowned eagle | prey
		*Cuckoo | britain
		Curassow
		*Curlew | britain
		Curlew sandpiper | britain
		Currawong
		Dalmatian pelican | webbed britain?
		Dartford warbler | britain
		*Darwin's finch = Galapagos finch
		Dickcissel
		Dipper = White-throated dipper | britain color
		Diver | webbed britain
		*Dodo | flightless
		Dotterel | britain
		Double-crested cormorant | webbed britain?
		*Dove | britain
		Dowitcher | britain?
		*Downy woodpecker
		*Drake | webbed britain
		Drongo
		*Duck | webbed britain
		*Duckling | flightless? webbed britain
		Dunlin | britain
		*Dunnock = Hedge sparrow, Hedge accentor | britain
		*Eagle | prey britain
		*Eagle owl = Eurasian eagle-owl | prey britain?
		*Eastern bluebird | color
		Eastern kingbird | britain?
		Eastern meadowlark
		Eastern rosella | parrot
		Eclectus parrot = Eclectus | parrot
		*Egret | britain
		*Egyptian goose | webbed britain
		Egyptian plover = Crocodile bird
		Egyptian vulture | prey britain?
		*Eider = Eider duck | webbed britain
		*Elephant bird | flightless
		Elf owl | prey
		*Emperor penguin | flightless webbed
		*Emu | flightless
		Eskimo curlew | britain?
		Euphonia
		Eurasian collared dove | britain
		Eurasian jay = European jay | britain
		Eurasian magpie = Common magpie, European magpie | britain
		Eurasian wren = Jenny wren | britain
		European bee-eater | britain?
		European goldfinch | britain color
		European nightjar = Goatsucker, Fern owl | britain
		*European robin = Robin redbreast | britain color
		European roller | britain?
		*European starling = Common starling | britain
		European storm petrel | webbed britain
		Evening grosbeak | britain?
		Fairy tern = White tern | webbed color
		Fairywren
		*Falcon | prey britain
		Fantail
		*Fieldfare | britain
		*Finch | britain
		Firecrest | britain
		Firetail | color?
		Fish eagle | prey
		*Flamingo | webbed
		Flicker
		Flightless cormorant = Galapagos cormorant | flightless webbed
		Flowerpecker
		*Flycatcher | britain
		Francolin
		*Frigatebird = Man-o'-war bird | webbed? britain?
		Frogmouth
		Fruit dove
		Fulmar | webbed britain
		Gadwall | webbed britain
		*Galah | parrot
		Galapagos penguin | flightless webbed
		Gallinule | britain?
		*Gander | webbed britain
		*Gannet = Northern gannet | webbed britain
		Garden warbler | britain
		Garganey | webbed britain
		*Gentoo penguin | flightless webbed
		Giant moa | flightless
		Giant petrel | webbed
		Glaucous gull | webbed britain
		Glossy ibis | webbed? britain?
		Gnatcatcher
		Go-away-bird = Grey go-away-bird | color
		Godwit | britain
		*Goldcrest | britain color
		*Golden eagle | prey britain color
		Golden oriole = Eurasian golden oriole | britain color
		*Golden pheasant | britain? color
		Golden plover | britain color
		Goldeneye | webbed britain color
		*Goldfinch | britain color
		Goosander = Common merganser | webbed britain
		*Goose | webbed britain
		*Goshawk | prey britain
		Gouldian finch
		*Grackle
		Grasshopper warbler | britain
		Gray catbird = Grey catbird | britain? color
		*Great auk | flightless webbed britain?
		Great bittern = Eurasian bittern | britain
		Great black-backed gull | webbed britain color
		*Great blue heron | britain? color
		Great bustard | britain?
		Great cormorant | webbed britain
		*Great crested grebe | webbed? britain
		Great egret = Great white egret | britain color
		Great grey owl = Great gray owl | prey color
		Great grey shrike = Great gray shrike | britain color
		*Great horned owl = Horned owl | prey
		Great shearwater | webbed britain
		Great skua = Bonxie | webbed britain
		*Great spotted woodpecker | britain
		*Great tit | britain
		Greater flamingo | webbed
		Greater rhea | flightless
		Greater roadrunner
		*Grebe | webbed? britain
		Green heron | britain? color
		Green sandpiper | britain color
		*Green woodpecker = Yaffle | britain color
		Green-cheeked conure = Green-cheeked parakeet | parrot color
		Green-winged macaw = Red-and-green macaw | parrot color
		Green-winged teal | webbed britain color
		*Greenfinch | britain color
		Greenshank | britain color
		Grey crowned crane = Gray crowned crane | color
		*Grey heron = Gray heron | britain color
		Grey partridge = Gray partridge, English partridge | britain color
		Grey phalarope = Gray phalarope, Red phalarope | webbed? britain color
		Grey plover = Gray plover, Black-bellied plover | britain color
		Grey wagtail = Gray wagtail | britain color
		*Greylag goose = Greylag, Graylag goose | webbed britain color
		Griffon vulture = Griffon | prey britain?
		Grosbeak | britain?
		Ground hornbill = Southern ground hornbill
		*Grouse | britain
		*Guillemot | webbed britain
		*Guineafowl = Guineahen
		*Gull = *Seagull | webbed britain
		*Gyrfalcon | prey britain?
		Haast's eagle | prey
		Hadada ibis = Hadada | webbed?
		Hairy woodpecker
		Hamerkop | webbed?
		Harlequin duck | webbed britain?
		*Harpy eagle = Harpy | prey
		*Harrier | prey britain
		Harris's hawk = Harris hawk | prey britain?
		Hawfinch | britain
		*Hawk | prey britain
		Hawk owl = Northern hawk owl | prey britain?
		Helmeted guineafowl
		*Hen | flightless?
		Hen harrier | prey britain
		Hermit thrush | britain?
		*Heron | britain
		*Herring gull | webbed britain
		Hoatzin = Stinkbird
		Hobby | prey britain
		*Homing pigeon = Racing pigeon | britain?
		Honey buzzard = European honey buzzard | prey britain
		Honeycreeper
		Honeyeater
		Honeyguide
		Hooded crow = Hoodie | britain
		Hooded merganser | webbed britain?
		*Hoopoe | britain
		*Hornbill
		*House finch
		*House martin | britain
		*House sparrow = English sparrow | britain
		*House wren
		Huia
		Humboldt penguin | flightless webbed
		*Hummingbird
		Hyacinth macaw | parrot color?
		*Ibis | webbed? britain
		Iceland gull | webbed britain
		Iiwi
		Indian peafowl = Blue peafowl | britain? color
		Indian ringneck | parrot
		Indigo bunting | britain? color?
		Ivory gull | webbed britain? color?
		Ivory-billed woodpecker | color?
		Jabiru | webbed?
		Jacamar
		Jacana
		Jack snipe | britain
		*Jackdaw = Western jackdaw | britain
		Jaeger | webbed britain
		Japanese quail
		Java sparrow = Java finch, Rice bird
		*Jay | britain
		*Junco = Dark-eyed junco, Snowbird | britain?
		Junglefowl
		Kagu | flightless?
		Kaka | parrot
		*Kakapo = Owl parrot | flightless parrot
		Kakariki | parrot
		*Kea | parrot
		Keel-billed toucan
		Kereru = New Zealand pigeon
		*Kestrel | prey britain
		*Killdeer | britain?
		King eider | webbed britain?
		King parrot = Australian king parrot | parrot
		*King penguin | flightless webbed
		King vulture | prey
		Kingbird
		*Kingfisher | britain
		Kinglet | britain?
		Kirtland's warbler
		Kiskadee = Great kiskadee
		*Kite | prey britain
		*Kittiwake | webbed britain
		*Kiwi | flightless
		Knot = Red knot | britain color
		Koel
		*Kookaburra = *Laughing kookaburra
		Kori bustard
		Labrador duck | webbed
		Lady Amherst's pheasant | britain?
		Lammergeier = Bearded vulture | prey britain?
		Lanner falcon = Lanner | prey britain?
		Lapland bunting = Lapland longspur | britain
		*Lapwing = Peewit, Green plover | britain color
		*Lark | britain
		Laughing gull | webbed britain?
		Laughingthrush
		Leach's storm petrel = Leach's petrel | webbed britain
		Leaf warbler | britain
		Leiothrix = Red-billed leiothrix, Pekin robin | color
		Lesser black-backed gull | webbed britain color
		Lesser flamingo | webbed
		Lesser redpoll | britain color
		Lesser spotted woodpecker | britain
		Lesser whitethroat | britain color
		Lilac-breasted roller | color
		Lily-trotter
		Limpkin
		*Linnet | britain
		Little auk = Dovekie | webbed britain
		Little egret | britain
		Little grebe = Dabchick | webbed? britain
		Little gull | webbed britain
		*Little owl | prey britain
		Little penguin = Fairy penguin, Little blue penguin, Blue penguin | flightless webbed color
		Little ringed plover | britain
		Little stint | britain
		Little tern | webbed britain
		Loggerhead shrike
		Long-eared owl | prey britain
		Long-tailed duck = Oldsquaw | webbed britain
		Long-tailed skua = Long-tailed jaeger | webbed britain
		*Long-tailed tit = Bumbarrel | britain
		Longspur
		*Loon | webbed britain
		*Lorikeet | parrot
		Lory | parrot
		*Lovebird | parrot
		*Lyrebird
		*Macaroni penguin | flightless webbed
		*Macaw | parrot
		Magellanic penguin | flightless webbed
		Magnolia warbler | britain?
		*Magpie | britain
		Magpie goose | webbed?
		Magpie-lark = Peewee, Mudlark
		Magpie-robin = Oriental magpie-robin
		*Mallard = Mallard duck | webbed britain
		Malleefowl
		Manakin
		*Mandarin duck | webbed britain
		Manx shearwater | webbed britain
		*Marabou stork = Marabou | webbed?
		Marsh harrier | prey britain
		Marsh tit | britain
		Marsh warbler | britain
		Martial eagle | prey
		*Martin | britain
		Meadow pipit | britain
		*Meadowlark
		Mediterranean gull | webbed britain
		Merganser | webbed britain
		*Merlin = Pigeon hawk | prey britain
		*Mistle thrush = Stormcock | britain
		*Moa | flightless
		*Mockingbird | britain?
		Monk parakeet = Quaker parrot, Quaker parakeet | parrot
		Montagu's harrier | prey britain
		*Moorhen | britain
		Motmot
		Mountain bluebird | color
		*Mourning dove | britain?
		Mousebird
		Munia = Mannikin
		Murre | webbed britain
		Murrelet | webbed britain?
		*Muscovy duck | webbed britain?
		*Mute swan | webbed britain
		*Myna = Mynah bird, Myna bird, Mynah
		Nene = Hawaiian goose | webbed?
		Nicobar pigeon
		Night heron | britain?
		Nighthawk
		*Nightingale | britain
		*Nightjar | britain
		Noddy | webbed
		Noisy miner
		Northern flicker
		Northern harrier = Marsh hawk | prey britain?
		Northern mockingbird | britain?
		Northern parula = Parula, Parula warbler | britain?
		Northern wheatear | britain
		Nutcracker = Spotted nutcracker | britain?
		*Nuthatch = Eurasian nuthatch | britain
		Oilbird
		*Oriole | britain
		Oropendola
		Ortolan bunting = Ortolan | britain?
		*Osprey = Fish hawk | prey britain
		*Ostrich | flightless
		Ovenbird | britain?
		*Owl | prey britain
		Owl finch
		Owlet | prey
		*Oxpecker = Red-billed oxpecker | color
		*Oystercatcher | britain
		Painted bunting
		Palm cockatoo | parrot
		*Parakeet | britain parrot
		Pardalote
		*Parrot | britain? parrot
		Parrot crossbill | britain
		Parrotlet | parrot
		*Partridge | britain
		*Passenger pigeon | britain?
		Peach-faced lovebird = Rosy-faced lovebird | parrot color?
		*Peacock = Peafowl | britain?
		*Peahen | britain?
		Pectoral sandpiper | britain
		*Pelican | webbed britain?
		Pen | webbed britain
		*Penguin | flightless webbed
		*Peregrine falcon = *Peregrine, Duck hawk | prey britain
		*Petrel | webbed britain
		Pewee
		Phainopepla
		Phalarope | webbed? britain
		*Pheasant | britain
		Philippine eagle = Monkey-eating eagle | prey
		Phoebe
		Pied avocet | webbed? britain
		Pied flycatcher | britain
		*Pied wagtail = White wagtail, Water wagtail | britain color
		*Pigeon | britain
		*Pileated woodpecker
		Pine siskin
		Pink flamingo | webbed color
		Pink-footed goose | webbed britain color
		Pintail | webbed britain
		Pinyon jay
		Pionus | parrot
		Piping plover
		Pipit | britain
		Pitta
		*Plover | britain
		Pochard | webbed britain
		Pomarine skua = Pomarine jaeger | webbed britain
		Poorwill
		Potoo
		*Prairie chicken = Greater prairie chicken
		Prion | webbed
		Prothonotary warbler
		*Ptarmigan = Rock ptarmigan | britain
		*Puffin | webbed britain
		Pukeko = Australasian swamphen
		Purple finch | color
		Purple heron | britain? color
		*Purple martin | britain? color
		Purple sandpiper | britain color
		Pygmy owl | prey
		Pyrrhuloxia
		*Quail | britain
		Quelea = Red-billed quelea | color
		*Quetzal
		Rail | britain
		*Rainbow lorikeet | parrot
		*Raven | britain
		*Razorbill | webbed britain
		*Red grouse = Moorcock | britain color
		Red junglefowl | color
		*Red kite | prey britain color
		Red-backed shrike | britain color
		Red-bellied woodpecker | color
		Red-breasted merganser | webbed britain color
		Red-breasted nuthatch | britain? color
		Red-crested pochard | webbed britain color
		Red-crowned crane = Japanese crane | color
		Red-eyed vireo | britain? color
		Red-footed booby | webbed britain? color
		*Red-headed woodpecker | color
		Red-legged partridge = French partridge | britain color
		Red-necked grebe | webbed? britain color
		Red-necked phalarope | webbed? britain color
		Red-shouldered hawk | prey color
		*Red-tailed hawk | prey color
		Red-throated diver = Red-throated loon | webbed britain color
		*Red-winged blackbird | britain? color
		Redhead | webbed britain? color
		Redpoll | britain color
		Redshank | britain color
		Redstart | britain color
		*Redwing | britain color
		Reed bunting | britain
		Reed warbler | britain
		Reedling | britain
		Resplendent quetzal
		*Rhea | flightless
		Rifleman
		Ring dove = Barbary dove | britain?
		Ring ouzel = Ring ousel, Ouzel | britain
		Ring-billed gull | webbed britain?
		*Ring-necked parakeet = Rose-ringed parakeet | britain parrot color?
		Ring-necked pheasant = Common pheasant | britain
		Ringed plover | britain
		*Roadrunner
		*Robin | britain
		*Rock dove = Rock pigeon, Feral pigeon, City pigeon, Street pigeon | britain
		Rock pipit | britain
		*Rockhopper penguin | flightless webbed
		Roller | britain?
		*Rook | britain
		*Rooster = *Cockerel, Cock | flightless?
		Rose-breasted grosbeak | britain? color?
		Roseate spoonbill | webbed? color?
		Roseate tern | webbed britain color?
		*Rosella | parrot
		Rosy finch | color?
		Rough-legged buzzard = Rough-legged hawk | prey britain
		Royal penguin | flightless webbed
		Ruby-crowned kinglet | britain? color?
		*Ruby-throated hummingbird | color?
		Ruddy duck | webbed britain? color?
		Ruff = Reeve | britain
		*Ruffed grouse
		Rufous hummingbird | color?
		Rüppell's vulture | prey
		Sabine's gull | webbed britain
		Sacred ibis | webbed? britain?
		Saddleback = Tieke
		Sage grouse = Sage hen
		Saker falcon = Saker | prey britain?
		Sanderling | britain
		Sandgrouse | britain?
		*Sandhill crane | britain?
		*Sandpiper | britain
		Sandwich tern | webbed britain
		Sapsucker | britain?
		Sarus crane
		Saw-whet owl | prey
		*Scarlet ibis | webbed? color
		*Scarlet macaw | parrot color
		*Scarlet tanager | britain? color
		Scaup = Greater scaup | webbed britain
		Scissor-tailed flycatcher
		Scops owl | prey britain?
		Scoter | webbed britain
		Scottish crossbill | britain
		Screamer | webbed?
		*Screech owl | prey
		Scrub jay
		*Secretary bird | prey
		Sedge warbler | britain
		Seriema | prey?
		Serin | britain?
		Shag | webbed britain
		Shama = White-rumped shama | color
		Sharp-shinned hawk | prey
		*Shearwater | webbed britain
		Sheathbill = Snowy sheathbill | color?
		Shelduck | webbed britain
		Shikra | prey
		*Shoebill = Shoebill stork
		Shore lark = Horned lark | britain
		Short-eared owl | prey britain
		Shoveler | webbed britain
		*Shrike | britain
		Silver gull | webbed color
		Silvereye = Wax-eye | color
		Siskin | britain
		Skimmer | webbed
		*Skua | webbed britain
		*Skylark | britain
		Slavonian grebe = Horned grebe | webbed? britain
		Smew | webbed britain
		*Snipe | britain
		*Snow bunting | britain
		*Snow goose | webbed britain?
		Snow petrel | webbed
		Snowy egret | britain? color?
		*Snowy owl | prey britain? color?
		Society finch = Bengalese finch
		Song sparrow | britain?
		*Song thrush = Mavis, Throstle | britain
		Sooty shearwater | webbed britain color?
		Sora | britain?
		Southern cassowary | flightless
		*Sparrow | britain
		*Sparrowhawk = Eurasian sparrowhawk | prey britain
		Spix's macaw | parrot
		Spoon-billed sandpiper
		*Spoonbill | webbed? britain
		Spotted crake | britain
		Spotted flycatcher | britain
		*Spotted owl | prey
		Spotted redshank | britain color
		Spur-winged goose | webbed
		*Starling | britain
		Steamer duck | flightless? webbed
		Steller's jay
		Steller's sea eagle | prey
		Stilt | britain?
		Stint | britain
		Stock dove = Stock pigeon | britain
		Stone curlew = Thick-knee | britain
		Stonechat = European stonechat | britain
		*Stork | webbed? britain
		Storm petrel | webbed britain
		Sugarbird = Cape sugarbird
		*Sulphur-crested cockatoo = Sulfur-crested cockatoo | parrot color?
		Summer tanager | britain?
		Sun conure = Sun parakeet | parrot
		Sunbird
		Sunbittern
		Superb fairywren = Blue wren | color
		Superb lyrebird
		Surfbird
		*Swallow | britain
		Swallow-tailed kite | prey
		Swamphen = Purple swamphen | britain? color
		*Swan | webbed britain
		*Swift | britain
		Swiftlet
		Sword-billed hummingbird
		Tailorbird
		Takahe | flightless
		*Tanager
		Tawny frogmouth | color?
		*Tawny owl = Brown owl | prey britain color?
		*Teal | webbed britain color?
		Temminck's stint | britain
		*Tern | webbed britain
		Terror bird | flightless
		Thrasher | britain?
		*Thrush | britain
		Tinamou
		*Tit | britain
		*Titmouse
		Toco toucan
		Tomtit | britain?
		*Toucan
		Toucanet
		Towhee | britain?
		Tragopan
		*Tree creeper = Eurasian treecreeper | britain
		Tree pipit | britain
		*Tree sparrow = Eurasian tree sparrow | britain
		Tree swallow | britain?
		Trogon
		Tropicbird | webbed britain?
		Troupial
		Trumpeter
		*Trumpeter swan | webbed
		*Tufted duck | webbed britain
		Tufted puffin | webbed britain?
		*Tufted titmouse
		Tui
		Tundra swan | webbed britain
		Turaco = Lourie
		*Turkey | flightless?
		*Turkey vulture = Turkey buzzard | prey
		Turnstone = Ruddy turnstone | britain color?
		*Turtle dove | britain
		Twite | britain
		Umbrella cockatoo = White cockatoo | parrot color
		Umbrellabird
		Vampire finch
		Veery | britain?
		Velvet scoter | webbed britain
		Verdin
		Vermilion flycatcher | color?
		Victoria crowned pigeon
		Vireo | britain?
		*Vulture | prey britain?
		*Wagtail | britain
		Wallcreeper | britain?
		Wandering albatross | webbed
		*Warbler | britain
		Water pipit | britain
		Water rail | britain
		Waterthrush | britain?
		Waxbill
		*Waxwing | britain
		*Weaver = Weaver bird
		Wedge-tailed eagle | prey
		Weka | flightless
		Western bluebird | color
		Western kingbird
		Western meadowlark
		Western tanager
		Wheatear | britain
		Whimbrel | britain
		Whinchat | britain
		Whipbird = Eastern whipbird
		*Whippoorwill
		Whistling duck | webbed
		Whistling swan | webbed
		White dove | britain? color
		White ibis = American white ibis | webbed? color
		*White pelican = Great white pelican | webbed britain? color
		*White stork | webbed? britain color
		White-bellied sea eagle | prey color
		White-breasted nuthatch | color
		White-crowned sparrow | britain? color
		White-eye | color
		White-fronted goose | webbed britain color
		*White-tailed eagle = Sea eagle, White-tailed sea eagle, Erne | prey britain color
		White-throated sparrow | britain? color
		White-winged dove | color
		Whitethroat | britain color
		Whooper swan | webbed britain
		*Whooping crane
		Whydah
		Widowbird = Long-tailed widowbird
		Wigeon | webbed britain
		*Wild turkey
		Willet | webbed?
		*Willie wagtail
		Willow grouse = Willow ptarmigan
		Willow tit | britain
		Willow warbler | britain
		Wilson's warbler | britain?
		Winter wren
		*Wood duck = Carolina duck | webbed britain?
		*Wood pigeon | britain
		Wood sandpiper | britain
		Wood stork | webbed?
		Wood thrush | britain?
		Wood warbler | britain
		*Woodcock | britain
		Woodlark | britain
		*Woodpecker | britain
		*Wren | britain
		Wryneck | britain?
		*Yellow wagtail | britain color
		*Yellow warbler = American yellow warbler | britain? color
		Yellow-bellied sapsucker | britain? color
		Yellow-browed warbler | britain? color
		Yellow-eyed penguin | flightless webbed color
		Yellow-legged gull | webbed britain color
		Yellow-rumped warbler = Myrtle warbler, Butterbutt | britain? color
		*Yellowhammer | britain color
		Yellowlegs | britain? color
		*Zebra finch
	`,
	wrong: [
		{ say: ["Bird", "Wild bird", "Wild duck", "Wild goose", "White swan"], why: "Name one kind of bird." },
		{ say: ["Night owl"], why: "That's someone who stays up late." },
		{
			say: ["Raptor", "Bird of prey", "Songbird", "Seabird", "Water bird", "Waterfowl", "Wildfowl", "Wader", "Wading bird", "Shorebird", "Game bird", "Landfowl", "Fowl", "Poultry", "Passerine", "Perching bird", "Ratite", "Flightless bird", "Garden bird", "Migratory bird", "Diving duck", "Sea duck", "Dabbling duck", "Corvid", "Flock"],
			why: "That's a whole group of birds. Name one kind.",
		},
		{
			say: ["Cygnet", "Gosling", "Eaglet", "Fledgling", "Nestling", "Hatchling", "Baby bird", "Poult", "Pullet", "Squab", "Eyas", "Squeaker"],
			why: "That's a name for a young bird. Name the bird itself.",
		},
		{
			say: ["Rhode Island Red", "Leghorn", "Silkie", "Orpington", "Buff Orpington", "Plymouth Rock", "Blue Hen", "Delaware Blue Hen", "Sussex", "Wyandotte", "Brahma", "Cochin", "Ayam Cemani", "Australorp", "Marans", "Cornish hen"],
			why: "That's a breed of chicken.",
		},
		{ say: ["Aylesbury duck", "Pekin duck", "Peking duck", "Indian runner duck", "Runner duck", "Khaki Campbell", "Call duck"], why: "That's a breed of duck." },
		{ say: ["Fantail pigeon", "Pouter", "Pouter pigeon", "Tumbler", "Tumbler pigeon", "Jacobin pigeon"], why: "That's a breed of pigeon." },
		{ say: ["Phoenix", "Griffin", "Gryphon", "Thunderbird", "Firebird", "Roc", "Hippogriff", "Cockatrice", "Pegasus", "Simurgh", "Jabberwock"], why: "That one is a myth." },
		{
			say: ["Big Bird", "Donald Duck", "Daffy Duck", "Daisy Duck", "Tweety", "Tweety Pie", "Woody Woodpecker", "Woodstock", "Hedwig", "Iago", "Zazu", "Foghorn Leghorn", "Angry Birds", "Jemima Puddle-Duck", "Pingu", "Chicken Little", "Rubber duck"],
			why: "That's a character or a toy. Name a real kind of bird.",
		},
		{ say: ["Bat", "Fruit bat", "Flying fox", "Flying squirrel", "Sugar glider", "Platypus", "Duck-billed platypus"], why: "That's a mammal, not a bird." },
		{ say: ["Butterfly", "Moth", "Bee", "Dragonfly", "Ladybird", "Ladybug", "Wasp", "Birdwing"], why: "That's an insect, not a bird." },
		{ say: ["Pterodactyl", "Pterosaur", "Pteranodon", "Quetzalcoatlus"], why: "That's a flying reptile, not a bird." },
		{ say: ["Dinosaur", "Velociraptor", "Microraptor"], why: "That's a dinosaur, not a kind of bird." },
		{ say: ["Flying fish"], why: "That's a fish, not a bird." },
		{ say: ["Egg", "Nest", "Feather", "Wing", "Wings", "Beak", "Bill", "Talon", "Plumage"], why: "That's something a bird has, not a kind of bird." },
		{ say: ["Airplane", "Aeroplane", "Plane", "Jet", "Helicopter", "Drone"], why: "That's a machine." },
		{ say: ["Shuttlecock", "Birdie", "Jailbird", "Scarecrow", "Weathercock", "Kiwi fruit", "Kiwifruit"], why: "It sounds like one, but that isn't a bird." },
	],
	apart: ["Moose", "Marten", "Beaver", "Kit", "Cork", "Stark", "African Black Duck", "African Yellow Warbler", "Ashy Woodpecker", "Banded Kingfisher", "Bank Myna", "Bar-bellied Woodpecker", "Barbuda Warbler", "Bay-backed Shrike", "Black Guan", "Black Heron", "Black-headed Bulbul", "Black-headed Duck", "Black-necked Crane", "Black-necked Stork", "Blackstart", "Blue Finch", "Blue-billed Teal", "Blue-winged Goose", "Broad-billed Hummingbird", "Brown Thornbill", "Choco Toucan", "Common Iora", "Common Rosefinch", "Crab plover", "Crested Kingfisher", "Crowned Hornbill", "Crowned pigeon", "Fan-tailed Widowbird", "Fig parrot", "Fire-bellied Woodpecker", "Forktail", "Giant Coua", "Giant Grey Shrike", "Grace's Warbler", "Great Green Macaw", "Great-billed Heron", "Green Catbird", "Green Inca", "Green Junglefowl", "Green Pheasant", "Green-legged Partridge", "Grey Antbird", "Grey Fantail", "Grey Junglefowl", "Grey Tit", "Grey-backed Shrike", "Grey-cheeked Parakeet", "Grey-headed Woodpecker", "Grey-winged Blackbird", "Ground Woodpecker", "Heart-spotted Woodpecker", "Hooded Grebe", "Iora", "Least Storm Petrel", "Lineated Woodpecker", "Little Heron", "Little Swift", "Long-legged Buzzard", "Long-tailed Hawk", "Long-tailed Myna", "Long-tailed Sibia", "Maroon Woodpecker", "Marsh Babbler", "Masked Duck", "Northern Brownbul", "Pale Flycatcher", "Philippine Eagle-Owl", "Pine Flycatcher", "Puffbird", "Radde's Warbler", "Rapa Shearwater", "Red Warbler", "Red-necked Crake", "Red-necked Woodpecker", "Red-tailed Shrike", "Reed Cormorant", "Riflebird", "Rock Sandpiper", "Rockrunner", "Rose-fronted Parakeet", "Rosefinch", "Rosy Pipit", "Serra Finch", "Silverbill", "Sind Sparrow", "Southern Boubou", "Spotted Owlet", "Swainson's Warbler", "Swan Goose", "Terek Sandpiper", "Thornbill", "Tui Parakeet", "Western Bluebill", "Western Bowerbird", "Western Rosella", "Western Whipbird", "Whistling Dove", "White-crowned Parrot", "White-rumped Hawk", "White-throated Swallow", "White-tipped Dove", "White-winged Coot", "White-winged Duck", "Woodstar", "Yellow Tit"],
	filler: ["common", "european", "eurasian", "northern"],
});
