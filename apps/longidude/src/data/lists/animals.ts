import { list } from "../list.ts";

export default list({
	id: "animals",
	one: "animal",
	source: [
		"https://en.wikipedia.org/wiki/List_of_animal_names",
		"https://en.wikipedia.org/wiki/Flightless_bird",
		"https://en.wikipedia.org/wiki/Horn_(anatomy)",
		"https://en.wikipedia.org/wiki/Antler",
		"https://www.wikidata.org/",
		"https://www.marinespecies.org/",
	],
	checked: "2026-12-22",
	facts: {
		fly: { ask: "animal that can fly", miss: "That one can't fly." },
		sea: { ask: "animal that lives in the sea", miss: "That one doesn't live in the sea." },
		horns: { ask: "animal with horns or antlers", miss: "That one has no horns or antlers." },
		bird: { ask: "animal that is a bird", miss: "That one isn't a bird." },
		insect: { ask: "animal that is an insect", miss: "That one isn't an insect." },
		marsupial: { ask: "animal that is a marsupial", miss: "That one isn't a marsupial." },
	},
	names: `
		*Aardvark
		Aardwolf
		Abalone | sea
		Accentor | bird fly
		Addax | horns
		Adder
		Adélie penguin | bird sea?
		*African elephant = African bush elephant
		African grey parrot = African grey, Grey parrot, African gray | bird fly
		African penguin | bird sea?
		Agouti
		*Albatross | bird fly sea?
		*Alligator = *Gator, American alligator
		*Alpaca
		Alpine ibex | horns
		Amazon parrot | bird fly
		Amberjack | sea
		Amur leopard
		*Anaconda = Green anaconda
		Anchovy | sea
		Anemonefish = *Clownfish | sea
		Angel shark | sea
		*Angelfish | sea?
		Anglerfish | sea
		Angora goat | horns
		Anhinga = Darter | bird fly
		Anoa | horns
		Anole
		*Ant | insect fly?
		*Anteater
		Antechinus | marsupial
		*Antelope | horns
		Antlion | insect fly?
		*Ape
		Aphid = Greenfly | insect fly?
		Arapaima
		*Arctic fox
		Arctic hare
		Arctic tern | bird fly sea?
		Arctic wolf
		Argali | horns
		*Armadillo
		Army ant | insect fly?
		Arowana
		Asian elephant = Indian elephant
		Asian hornet | insect fly
		Asp
		Assassin bug = Kissing bug | insect fly?
		Atlas moth | insect fly
		Avocet | bird fly
		Axolotl
		Aye-aye
		Babbler | bird fly
		Babirusa
		*Baboon
		Backswimmer | insect fly
		Bactrian camel
		*Badger
		*Bald eagle | bird fly
		Baleen whale | sea
		Ball python = Royal python
		Bananaquit | bird fly
		Bandicoot | marsupial
		Bank vole
		Bantam | bird fly?
		Banteng | horns
		Barasingha = Swamp deer | horns
		Barbary ape = Barbary macaque
		Barbary sheep = Aoudad | horns
		Barbel
		Barbet | bird fly
		Bark beetle | insect fly
		*Barn owl | bird fly
		Barn swallow | bird fly
		Barnacle | sea
		Barnacle goose | bird fly
		Barracuda | sea
		Barred owl | bird fly
		Barreleye | sea
		Basilisk = Jesus lizard
		Basking shark | sea
		Bass | sea?
		*Bat | fly
		Bat-eared fox
		Beaked whale | sea
		*Bear
		Bearded dragon
		*Beaver
		*Bedbug | insect
		*Bee | insect fly
		Bee-eater | bird fly
		*Beetle | insect fly
		Beluga whale = *Beluga, White whale | sea
		*Bengal tiger
		Betta = Siamese fighting fish, Fighting fish
		Bettong | marsupial
		Bharal = Blue sheep | horns
		Bichir
		Bighorn sheep = Bighorn | horns
		Bilby | marsupial
		Bin chicken = White ibis | bird fly
		Binturong = Bearcat
		Bird | bird? fly?
		Bird of paradise | bird fly
		Birdwing | insect fly
		*Bison = *Buffalo, *American bison, American buffalo | horns
		Bittern | bird fly
		Black ant | insect fly?
		*Black bear = American black bear
		Black grouse | bird fly
		*Black mamba
		*Black panther = *Panther
		Black racer
		Black rat
		Black rhinoceros = Black rhino | horns
		Black swan | bird fly
		Black vulture | bird fly
		*Black widow = *Black widow spider
		Black-backed jackal
		*Blackbird | bird fly
		Blackbuck | horns
		Blackcap | bird fly
		Blackfly | insect fly
		Black-footed cat
		Black-headed gull | bird fly sea?
		Blacktip reef shark | sea
		Blenny | sea
		Blesbok | horns
		Blister beetle | insect fly
		Blobfish | sea
		Blue crab | sea
		*Blue jay | bird fly
		Blue morpho = Morpho butterfly | insect fly
		Blue shark | sea
		Blue tang | sea
		Blue tit | bird fly
		*Blue whale | sea
		Blue wildebeest | horns
		Blue-and-yellow macaw | bird fly
		*Bluebird | bird fly
		Bluebottle = Blowfly | insect fly sea?
		Bluefin tuna | sea
		Bluefish | sea
		Bluegill
		Blue-ringed octopus | sea
		Bluethroat | bird fly
		Blue-tongued skink = Blue-tongue lizard
		*Boa constrictor = *Boa
		*Boar = *Wild boar
		*Bobcat
		Bobolink | bird fly
		Bobwhite | bird fly
		Boll weevil | insect fly
		Bombardier beetle | insect fly?
		Bongo | horns
		Bonito | sea
		Bonobo
		Bontebok | horns
		Booby = Blue-footed booby | bird fly sea?
		Boomslang
		Botfly | insect fly
		*Bottlenose dolphin | sea
		Bowerbird | bird fly
		Bowhead whale | sea
		Box jellyfish | sea
		Box turtle
		Boxfish | sea
		Brain coral | sea
		Brambling | bird fly
		Bream | sea?
		Brent goose | bird fly
		Brimstone = Brimstone butterfly | insect fly
		Brine shrimp
		Brittle star | sea
		Brocket deer | horns
		*Brown bear
		Brown hare
		Brown rat
		Brown recluse = Brown recluse spider
		Brown snake
		Brushtail possum | marsupial
		Buck | horns
		*Budgerigar = *Budgie | bird fly
		Bug | insect? fly?
		Bulbul | bird fly
		*Bull | horns
		Bull shark | sea
		Bullet ant | insect fly?
		Bullfinch | bird fly
		Bullfrog
		Bullhead
		*Bumblebee | insect fly
		Bunting | bird fly
		Burmese python
		Burrowing owl | bird fly
		Burying beetle | insect fly
		Bush cricket = Katydid | insect fly?
		Bushbaby = Galago
		Bushbuck | horns
		Bushmaster
		Bushpig
		Bustard | bird fly
		*Butterfly | insect fly
		Butterflyfish | sea
		Buttonquail | bird fly
		*Buzzard | bird fly
		Cabbage white = Large white | insect fly
		Caddisfly | insect fly
		Caecilian
		Caiman
		Calf
		California sea lion | sea
		*Camel
		Camel spider = Sun spider
		*Canada goose | bird fly
		*Canary | bird fly
		Cane toad
		Canvasback | bird fly
		Cape buffalo = African buffalo | horns
		Capercaillie | bird fly
		Capon | bird
		Capuchin monkey = Capuchin
		*Capybara
		Caracal
		Caracara | bird fly
		*Cardinal | bird fly
		*Carp
		Carpenter ant | insect fly?
		Carpenter bee | insect fly
		Carrier pigeon | bird fly
		Carrion crow | bird fly
		Cassowary | bird
		*Cat = House cat, Domestic cat
		Catbird | bird fly
		*Caterpillar | insect
		*Catfish | sea?
		*Cattle | horns?
		Cattle egret | bird fly
		*Centipede
		Chaffinch | bird fly
		*Chameleon | horns?
		Chamois | horns
		Char = Arctic char | sea?
		*Cheetah
		Chevrotain = Mouse deer
		Chick | bird
		Chickadee | bird fly
		*Chicken | bird fly?
		Chiffchaff | bird fly
		Chimaera = Ghost shark, Ratfish | sea
		*Chimpanzee = *Chimp
		*Chinchilla
		Chinstrap penguin | bird sea?
		*Chipmunk
		Chital = Axis deer | horns
		Chiton | sea
		Chough | bird fly
		Chub
		Chukar | bird fly
		Cicada | insect fly
		Cichlid
		Cinnabar moth | insect fly
		Civet
		*Clam | sea
		Cleaner shrimp | sea
		Click beetle | insect fly
		Clothes moth | insect fly
		Clouded leopard
		Coal tit | bird fly
		Coati = Coatimundi
		Cobia | sea
		*Cobra
		*Cockatiel | bird fly
		*Cockatoo | bird fly
		Sulphur-crested cockatoo | bird fly
		Cockchafer = Maybug | insect fly
		Cockle | sea
		Cock-of-the-rock | bird fly
		*Cockroach | insect fly?
		Coconut crab = Robber crab | sea?
		*Cod | sea
		Coelacanth | sea
		Coley = Saithe | sea
		Collared dove | bird fly
		Colobus monkey = Colobus
		Colorado beetle = Colorado potato beetle | insect fly
		Colossal squid | sea
		Colugo = Flying lemur | fly?
		Comb jelly | sea
		Comma | insect fly
		Common dolphin | sea
		Common frog
		Conch | sea
		*Condor = Andean condor, California condor | bird fly
		Cone snail | sea
		Conger eel | sea
		Conure | bird fly
		Cookiecutter shark | sea
		Cooper's hawk | bird fly
		Coot | bird fly
		Copepod | sea?
		Copperhead
		*Coral | sea
		Coral snake
		Cormorant | bird fly sea?
		Corn snake
		Corncrake | bird fly
		Cotinga | bird fly
		Cottonmouth = Water moccasin
		Cottontail = Cottontail rabbit
		Cotton-top tamarin
		*Cow | horns?
		Cowbird | bird fly
		Cowrie | sea
		*Coyote
		Coypu = Nutria
		*Crab | sea
		Crab spider
		Crake | bird fly
		*Crane | bird fly
		Crane fly | insect fly
		Crappie
		*Crayfish = *Crawfish, Crawdad, Yabby | sea?
		Creeper | bird fly
		*Cricket | insect fly?
		*Crocodile = *Croc | sea?
		Crossbill | bird fly
		*Crow | bird fly
		*Cuckoo | bird fly
		Curlew | bird fly
		Currawong | bird fly
		Cuscus | marsupial
		Cusk | sea
		*Cuttlefish | sea
		Dace
		Daddy longlegs | insect? fly?
		Dall sheep = Dall's sheep | horns
		Dama gazelle | horns
		Damselfish | sea
		Damselfly | insect fly
		Death adder
		Death's-head hawkmoth | insect fly
		Deathwatch beetle | insect fly
		*Deer | horns
		Deer fly | insect fly
		Degu
		Desman
		Dhole
		Diamondback = *Diamondback rattlesnake
		Dik-dik | horns
		*Dingo
		Dipper | bird fly
		Discus
		Diving beetle = Great diving beetle | insect fly
		Dobsonfly | insect fly
		Doe
		*Dog
		Dogfish | sea
		*Dolphin | sea
		*Donkey = *Ass
		Dorcas gazelle | horns
		Dormouse
		Dory = John Dory | sea
		Dotterel | bird fly
		*Dove | bird fly
		Dover sole | sea
		Dragonfish | sea
		*Dragonfly | insect fly
		Drake | bird fly
		Drill
		Dromedary = Dromedary camel, Arabian camel
		Drone | insect fly
		Drongo | bird fly
		Drum | sea?
		*Duck | bird fly
		*Duckling | bird
		Dugong | sea
		Duiker | horns
		*Dung beetle | insect fly
		Dungeness crab | sea
		Dunlin | bird fly
		Dunnart | marsupial
		Dunnock = Hedge sparrow | bird fly
		Dusky dolphin | sea
		Dust mite
		*Eagle | bird fly
		Eagle owl | bird fly
		Eagle ray | sea
		*Earthworm
		*Earwig | insect fly?
		*Echidna = Spiny anteater
		Eclectus parrot | bird fly
		*Eel | sea?
		Egret | bird fly
		Egyptian goose | bird fly
		Eider = Eider duck | bird fly sea?
		Eland = Common eland | horns
		Electric eel
		Electric ray | sea
		*Elephant
		*Elephant seal | sea
		Elephant shrew = Sengi
		*Elk = Wapiti | horns
		Emperor moth | insect fly
		*Emperor penguin | bird sea?
		Emperor scorpion
		Emperor tamarin
		*Emu | bird
		Ermine
		European bison = Wisent | horns
		Ewe | horns?
		*Falcon | bird fly
		Fallow deer | horns
		False killer whale | sea
		False widow
		Fantail | bird fly
		Fawn
		Feather star | sea
		Fennec fox = Fennec
		*Ferret
		Fiddler crab | sea
		Field mouse = Wood mouse
		Field vole
		Fieldfare | bird fly
		Fig wasp | insect fly?
		Fin whale | sea
		*Finch | bird fly
		Fire ant | insect fly?
		Fire salamander
		Firecrest | bird fly
		*Firefly = Lightning bug | insect fly
		Fish | sea?
		Fishing cat
		*Flamingo | bird fly
		Flatworm = Planarian | sea?
		*Flea | insect
		Flea beetle | insect fly?
		Flicker = Northern flicker | bird fly
		*Flounder | sea
		Dab | sea
		*Fly = *Housefly | insect fly
		Flycatcher | bird fly
		Flying ant | insect fly
		*Flying fish | sea fly?
		Flying frog | fly?
		Flying lizard = Draco lizard | fly?
		Flying squirrel | fly?
		Forest elephant
		Fossa
		*Fox
		Francolin | bird fly
		Frigatebird | bird fly sea?
		Frilled lizard = Frill-necked lizard
		Fritillary | insect fly
		*Frog
		Frogfish | sea
		Froghopper = Spittlebug | insect fly?
		Frogmouth = Tawny frogmouth | bird fly
		Fruit bat = *Flying fox | fly
		Fruit fly | insect fly
		Fulmar | bird fly sea?
		Funnel-web spider = Funnel web
		Fur seal | sea
		Gaboon viper
		Gadwall | bird fly
		Galah | bird fly
		Gall wasp | insect fly
		Gander | bird fly
		Gannet | bird fly sea?
		Gar
		Garden snail
		Garden spider = Cross spider
		Garfish | sea
		Garganey | bird fly
		*Garter snake
		Gatekeeper | insect fly
		Gaur = Indian bison | horns
		*Gazelle | horns
		*Gecko
		Gelada
		Gelding
		Gemsbok | horns
		Genet
		Gentoo penguin | bird sea?
		Geoduck | sea
		*Gerbil
		Gerenuk | horns
		Gharial = Gavial
		Giant African snail
		Giant anteater
		Giant clam | sea
		Giant otter
		Giant Pacific octopus | sea
		Giant salamander
		*Giant squid | sea
		Giant tortoise = Galápagos tortoise
		Giant weta | insect
		*Gibbon
		Gila monster
		*Giraffe | horns?
		Glass frog
		Glow-worm | insect fly?
		*Gnat | insect fly
		Gnatcatcher | bird fly
		Goanna
		*Goat = Billy goat | horns
		Goblin shark | sea
		Goby | sea?
		Godwit | bird fly
		Goldcrest | bird fly
		*Golden eagle | bird fly
		Golden jackal
		Golden lion tamarin
		Golden pheasant | bird fly
		Golden plover | bird fly
		Goldeneye | bird fly
		*Goldfinch | bird fly
		*Goldfish
		Goliath beetle | insect fly
		Goliath frog
		Goosander | bird fly
		*Goose | bird fly
		*Gopher
		Goral | horns
		*Gorilla
		Goshawk | bird fly
		Gourami
		Grackle | bird fly
		Grass snake
		*Grasshopper | insect fly
		Grayling
		Great blue heron | bird fly
		Great crested grebe | bird fly
		Great crested newt
		Great grey owl = Great gray owl | bird fly
		Great horned owl = Horned owl | bird fly
		Great tit | bird fly
		*Great white shark = *Great white, White shark | sea
		Greater glider | marsupial fly?
		Grebe | bird fly
		Green iguana
		Green mamba
		Green turtle = Green sea turtle | sea
		Green woodpecker | bird fly
		Greenbottle | insect fly
		Greenfinch | bird fly
		Greenland shark | sea
		Greenshank | bird fly
		Grevy's zebra
		Grey fox = Gray fox
		Grey heron | bird fly
		Grey kangaroo = Gray kangaroo, Eastern grey kangaroo | marsupial
		Grey seal = Gray seal | sea
		*Grey squirrel = *Gray squirrel
		Grey whale = Gray whale | sea
		*Grey wolf = Gray wolf, Timber wolf
		Greylag goose | bird fly
		Griffon vulture | bird fly
		*Grizzly bear = *Grizzly
		Grosbeak | bird fly
		Ground beetle | insect fly?
		Ground squirrel
		*Groundhog = Woodchuck, Whistlepig
		Grouper | sea
		Grouse | bird fly
		Grub | insect
		Grunion | sea
		Grysbok | horns
		Guanaco
		Gudgeon
		Guenon
		Guillemot | bird fly sea?
		*Guinea pig = Cavy
		Guineafowl | bird fly
		*Gull = *Seagull | bird fly sea?
		Gulper eel | sea
		Gundi
		*Guppy
		Gurnard | sea
		Gypsy moth | insect fly
		Gyrfalcon | bird fly
		*Haddock | sea
		Hagfish | sea
		Hairy-nosed wombat | marsupial
		Hake | sea
		*Halibut | sea
		Hamadryas baboon
		Hamerkop | bird fly
		*Hammerhead shark = *Hammerhead | sea
		*Hamster
		Harbour porpoise = Harbor porpoise | sea
		Harbour seal = Harbor seal, Common seal | sea
		*Hare
		Harp seal | sea
		Harpy eagle | bird fly
		Harrier | bird fly
		Hartebeest | horns
		Harvest mouse
		Harvestman
		Hawfinch | bird fly
		*Hawk | bird fly
		Hawk moth = Sphinx moth | insect fly
		Hawksbill turtle = Hawksbill | sea
		*Hedgehog
		Heifer | horns?
		Hellbender
		*Hen | bird fly?
		Hen harrier | bird fly
		Hercules beetle | insect fly horns?
		Hermann's tortoise
		Hermit crab | sea
		*Heron | bird fly
		*Herring | sea
		Herring gull | bird fly sea?
		Highland cow = Highland cattle | horns
		Hind
		Hinny
		*Hippopotamus = *Hippo, River horse
		Hoatzin | bird fly
		Hobby | bird fly
		Hog
		Hognose snake
		Homing pigeon | bird fly
		*Honey badger = Ratel
		Honey possum | marsupial
		*Honeybee | insect fly
		Honeycreeper | bird fly
		Honeyeater | bird fly
		Hooded crow | bird fly
		Hooded seal | sea
		Hookworm
		Hoopoe | bird fly
		*Hornbill | bird fly
		Horned lizard = Horned toad, Horny toad | horns?
		Horned viper | horns?
		*Hornet | insect fly
		*Horse
		*Horsefly | insect fly
		Horseshoe bat | fly
		Horseshoe crab | sea
		House martin | bird fly
		House mouse
		House sparrow | bird fly
		House spider
		Hoverfly | insect fly
		Howler monkey
		*Human = Human being, Person
		Humboldt penguin | bird sea?
		*Hummingbird | bird fly
		*Ruby-throated hummingbird | bird fly
		Hummingbird hawk moth | insect fly
		*Humpback whale = Humpback | sea
		Huntsman spider = Huntsman
		Hutia
		Hydra
		*Hyena = Hyaena
		Hyrax = Rock hyrax, Dassie
		*Ibex | horns
		Ibis | bird fly
		Ichneumon wasp | insect fly
		*Iguana
		*Impala | horns
		Indian rhinoceros = Indian rhino | horns
		Indri
		Inland taipan
		Jabiru | bird fly
		Jacana | bird fly
		*Jackal
		Jackdaw | bird fly
		Jackrabbit
		Jaeger | bird fly sea?
		*Jaguar
		Jaguarundi
		Japanese beetle | insect fly
		Japanese macaque = Snow monkey
		Javan rhinoceros = Javan rhino | horns
		*Jay | bird fly
		*Jellyfish | sea
		Lion's mane jellyfish | sea
		Jerboa
		Jird
		Jumping spider
		Junco | bird fly
		June bug = June beetle | insect fly
		Jungle cat
		Junglefowl | bird fly
		Kagu | bird
		Kakapo | bird
		*Kangaroo = *Roo | marsupial
		Kangaroo rat
		Kea | bird fly
		*Kestrel | bird fly
		Killdeer | bird fly
		Killer bee | insect fly
		*Killer whale = *Orca | sea
		Killifish | sea?
		*King cobra
		King crab | sea
		King penguin | bird sea?
		King prawn | sea
		Kingbird | bird fly
		Kingfish | sea
		*Kingfisher | bird fly
		Kinglet | bird fly
		Kingsnake
		Kinkajou
		Kiskadee | bird fly
		Kit fox
		Kite | bird fly
		*Kitten
		Kittiwake | bird fly sea?
		*Kiwi | bird
		Klipspringer | horns
		Knot | bird fly
		*Koala = *Koala bear | marsupial
		Kodiak bear
		Koi = Koi carp
		*Komodo dragon
		*Kookaburra | bird fly
		Krait
		Krill | sea
		Kudu = Greater kudu | horns
		Lacewing | insect fly
		*Ladybird = *Ladybug, Lady beetle | insect fly
		*Lamb
		Lammergeier = Bearded vulture | bird fly
		Lamprey | sea?
		Lancelet | sea
		Langoustine | sea
		Langur
		Lanternfly = Spotted lanternfly | insect fly
		Lapwing = Peewit | bird fly
		*Lark | bird fly
		Leaf insect | insect fly?
		Leafcutter ant | insect fly?
		Leafhopper | insect fly
		Leatherback turtle = Leatherback, Leatherback sea turtle | sea
		Lechwe | horns
		*Leech
		*Lemming
		Lemon shark | sea
		*Lemur
		*Leopard
		Leopard frog
		Leopard gecko
		Leopard seal | sea
		Leopard shark | sea
		Liger
		Limpet | sea
		Limpkin | bird fly
		Ling | sea
		Lingcod | sea
		Linnet | bird fly
		Linsang
		*Lion
		*Lioness
		*Lionfish | sea
		Little auk = Dovekie | bird fly sea?
		Little owl | bird fly
		Little penguin = Fairy penguin, Little blue penguin | bird sea?
		*Lizard
		*Llama
		Loach
		*Lobster | sea
		*Locust | insect fly
		Loggerhead turtle = Loggerhead, Loggerhead sea turtle | sea
		Long-eared bat | fly
		Long-eared owl | bird fly
		Longhorn = Texas longhorn | horns
		Longhorn beetle | insect fly
		Long-tailed tit | bird fly
		*Loon | bird fly sea?
		Lorikeet = Rainbow lorikeet | bird fly
		Loris
		Lory | bird fly
		Louse = Head louse | insect
		*Lovebird | bird fly
		Lugworm | sea
		Lumpfish = Lumpsucker | sea
		Luna moth | insect fly
		Lungfish
		*Lynx
		Lyrebird | bird fly?
		Macaque
		Macaroni penguin | bird sea?
		*Macaw | bird fly
		*Mackerel | sea
		*Maggot | insect
		*Magpie | bird fly
		Mahi-mahi = Dorado | sea
		Mako shark = Mako | sea
		Malayan tapir
		Mallard | bird fly
		Mamba
		Manakin | bird fly
		*Manatee = Sea cow | sea?
		Mandarin duck | bird fly
		Mandrill
		Maned wolf
		Mangabey
		*Manta ray | sea
		Mantis shrimp | sea
		Mara = Patagonian mara
		Marabou stork = Marabou | bird fly
		*Mare
		Margay
		Marine iguana | sea?
		Markhor | horns
		Marlin = Blue marlin | sea
		Marmoset
		Marmot
		Marsh deer | horns
		Marsh harrier | bird fly
		Marsupial mole | marsupial
		Marten
		Martin | bird fly
		Mason bee | insect fly
		Mayfly | insect fly
		Meadow pipit | bird fly
		Meadowlark | bird fly
		Mealworm | insect
		Mealybug | insect
		*Meerkat
		Megamouth shark | sea
		Melon-headed whale | sea
		Menhaden | sea
		Merganser | bird fly
		Merino = Merino sheep | horns?
		Merlin | bird fly
		*Midge | insect fly
		Midwife toad
		Milk snake
		*Millipede
		*Mink
		Minke whale | sea
		Minnow
		Mistle thrush | bird fly
		Mite
		*Mockingbird | bird fly
		*Mole
		Mole cricket | insect fly?
		Mole rat
		Molly
		*Monarch butterfly = *Monarch | insect fly
		Money spider
		*Mongoose
		Monitor lizard = Monitor
		Monk seal | sea
		*Monkey
		Monkfish | sea
		Moon bear
		Moon jellyfish | sea
		Moorhen | bird fly
		*Moose | horns
		Moray eel = Moray | sea
		*Mosquito = Mozzie | insect fly
		Mosquitofish
		*Moth | insect fly
		Mouflon | horns
		Mountain goat = Rocky Mountain goat | horns
		Mountain gorilla
		Western lowland gorilla = Lowland gorilla
		Mountain hare
		*Mountain lion = *Cougar, *Puma
		Mountain zebra
		Mourning dove | bird fly
		*Mouse
		Mousebird | bird fly
		Mudpuppy
		Mudskipper | sea?
		*Mule
		Mule deer | horns
		Mullet | sea
		Muntjac = Muntjac deer, Barking deer | horns
		Murre | bird fly sea?
		Muscovy duck | bird fly
		Musk deer
		Musk ox | horns
		Muskellunge = Muskie
		Muskrat
		*Mussel | sea
		Mustang
		Mute swan | bird fly
		Myna = Mynah bird, Myna bird, Mynah | bird fly
		*Naked mole rat
		Nanny goat | horns?
		*Narwhal | sea horns?
		Natterjack toad = Natterjack
		Nautilus | sea
		Nematode = Threadworm
		Nene | bird fly
		Neon tetra
		*Newt
		Night heron | bird fly
		Nighthawk | bird fly
		*Nightingale | bird fly
		Nightjar | bird fly
		*Nile crocodile
		Nilgai | horns
		Noctule | fly
		Noddy | bird fly sea?
		Noisy miner | bird fly
		Numbat | marsupial
		Nurse shark | sea
		Nutcracker | bird fly
		Nuthatch | bird fly
		Nyala | horns
		Oarfish | sea
		Oceanic whitetip shark | sea
		Ocelot
		*Octopus | sea
		Oilbird | bird fly
		Okapi | horns?
		Olingo
		Olm
		Onager = Wild ass
		Opah | sea
		*Opossum = Virginia opossum | marsupial
		Orange roughy | sea
		Orange tip | insect fly
		*Orangutan
		Orb weaver = Orb-weaver spider
		Orchid mantis | insect fly?
		Oribi | horns
		Oriole = Baltimore oriole | bird fly
		Oropendola | bird fly
		Oryx = Arabian oryx | horns
		Oscar
		Osprey | bird fly
		*Ostrich | bird
		*Otter | sea?
		Ovenbird | bird fly
		*Owl | bird fly
		*Ox | horns
		*Oyster | sea
		Oystercatcher | bird fly
		Paca
		Pack rat = Woodrat
		Paddlefish
		Pademelon | marsupial
		Painted lady | insect fly
		Painted turtle
		Pallas's cat = Manul
		*Panda = *Giant panda, *Panda bear
		Pangolin = Scaly anteater
		Paper wasp | insect fly
		Parakeet | bird fly
		Pardalote | bird fly
		*Parrot | bird fly
		Parrotfish | sea
		*Partridge | bird fly
		*Peacock = Peafowl | bird fly
		Peacock butterfly | insect fly
		*Peahen | bird fly
		Peccary = Javelina
		*Pelican | bird fly sea?
		*Penguin | bird sea?
		*Perch | sea?
		Père David's deer | horns
		*Peregrine falcon = Peregrine | bird fly
		Petrel | bird fly sea?
		Phalarope | bird fly sea?
		*Pheasant | bird fly
		Phoebe | bird fly
		Pied wagtail | bird fly
		*Pig = Swine
		*Pigeon | bird fly
		Pika
		*Pike
		Pilchard = *Sardine | sea
		Pileated woodpecker | bird fly
		Pilot whale | sea
		Pilotfish | sea
		Pine marten
		Pine squirrel
		Pintail | bird fly
		Pipefish | sea
		Pipistrelle | fly
		Pipit | bird fly
		*Piranha
		Pistol shrimp | sea
		Pit viper
		Pitta | bird fly
		Plaice | sea
		Planthopper | insect fly
		Platy
		*Platypus = *Duck-billed platypus
		Pleco
		Plover | bird fly
		Pochard | bird fly
		Poison dart frog = Poison frog, Dart frog, Poison arrow frog
		*Polar bear | sea?
		Polecat
		Pollock | sea
		Pompano | sea
		Pond skater = Water strider | insect fly?
		*Pony
		*Porcupine
		Porcupinefish | sea
		*Porpoise | sea
		Portuguese man o' war = Man o' war, Portuguese man of war | sea
		*Possum | marsupial
		Pot-bellied pig = Vietnamese pot-bellied pig
		Potoo | bird fly
		Potoroo | marsupial
		Potto
		Prairie chicken | bird fly
		*Prairie dog
		*Prawn | sea
		*Praying mantis = *Mantis | insect fly?
		Proboscis monkey
		Pronghorn | horns
		Przewalski's horse
		Ptarmigan | bird fly
		Pudu | horns
		Puff adder
		*Pufferfish = *Blowfish, Puffer, Fugu | sea
		*Puffin = Atlantic puffin | bird fly sea?
		Puku | horns
		*Puppy
		Purple martin | bird fly
		Pygmy goat | horns
		Pygmy hippopotamus = Pygmy hippo
		Pygmy marmoset
		Pygmy possum | marsupial
		*Python
		*Quail | bird fly
		Queen bee | insect fly
		Quetzal = Resplendent quetzal | bird fly
		Quokka | marsupial
		Quoll | marsupial
		*Rabbit = *Bunny, *Bunny rabbit
		*Raccoon = Racoon
		Raccoon dog = Tanuki
		Ragworm | sea
		Rail | bird fly
		Rainbow trout | sea?
		*Ram | horns
		*Rat
		Rat snake
		*Rattlesnake = Rattler
		*Raven | bird fly
		Ray | sea
		Razor clam | sea
		Razorbill | bird fly sea?
		Red admiral | insect fly
		Red ant | insect fly?
		*Red deer | horns
		*Red fox
		Red grouse | bird fly
		Red kangaroo | marsupial
		Red kite | bird fly
		Red mullet | sea
		*Red panda
		*Red squirrel
		Red wolf
		Redback = Redback spider
		Red-eared slider = Red-eared terrapin
		Red-eyed tree frog
		Red-legged partridge | bird fly
		Redpoll | bird fly
		Redshank | bird fly
		Redstart | bird fly
		Red-tailed hawk | bird fly
		Redwing | bird fly
		Red-winged blackbird | bird fly
		Reed warbler | bird fly
		Reedbuck | horns
		Reef shark | sea
		*Reindeer = *Caribou | horns
		Remora = Suckerfish | sea
		Reticulated python
		Rhea | bird
		Rhebok | horns
		Rhesus monkey = Rhesus macaque
		*Rhinoceros = *Rhino | horns
		Rhinoceros beetle = Rhino beetle | insect fly horns?
		Right whale | sea
		North Atlantic right whale | sea
		Southern right whale | sea
		Ring ouzel | bird fly
		Ringed seal | sea
		Ringtail
		Ringtail possum | marsupial
		Ring-tailed lemur
		Risso's dolphin | sea
		River dolphin = Amazon river dolphin, Pink river dolphin, Pink dolphin, Boto
		River otter
		Roach
		Roadrunner | bird fly
		Roan antelope | horns
		Robber fly | insect fly
		*Robin | bird fly
		Rock dove | bird fly
		Rock python
		Rock wallaby | marsupial
		Rockhopper penguin | bird sea?
		Roe deer | horns
		Roller | bird fly
		Rook | bird fly
		*Rooster = *Cockerel, Cock | bird fly?
		Roseate spoonbill | bird fly
		Rosella | bird fly
		Roundworm
		Rove beetle | insect fly
		Rudd
		Ruff | bird fly
		Ruffe
		Sable
		Sable antelope | horns
		Saiga = Saiga antelope | horns
		Sailfish | sea
		Saki = Saki monkey
		*Salamander
		*Salmon | sea?
		*Saltwater crocodile = Saltie | sea?
		Sambar = Sambar deer | horns
		Sand cat
		Sand dollar | sea
		Sand eel | sea
		Sand lizard
		Sand martin | bird fly
		Sanderling | bird fly
		Sandfly | insect fly
		Sandhill crane | bird fly
		Sandpiper | bird fly
		Saola | horns
		Sapsucker | bird fly
		Yellow-bellied sapsucker | bird fly
		Sawfish | sea
		Sawfly | insect fly
		Scale insect | insect fly?
		*Scallop | sea
		Scarab beetle = Scarab | insect fly
		Scarlet ibis | bird fly
		Scarlet macaw | bird fly
		Scimitar-horned oryx | horns
		*Scorpion
		Scorpionfish | sea
		Screech owl | bird fly
		Sculpin | sea?
		*Sea anemone = Anemone | sea
		*Sea bass | sea
		Sea bream | sea
		Sea cucumber | sea
		Sea dragon = Leafy sea dragon, Weedy sea dragon | sea
		Sea eagle = White-tailed eagle | bird fly
		Sea fan | sea
		Sea hare | sea
		Sea lily | sea
		*Sea lion | sea
		Sea mouse | sea
		*Sea otter | sea
		Sea pen | sea
		*Sea slug = Nudibranch | sea
		Sea snail | sea
		*Sea snake | sea
		Sea spider | sea
		Sea squirt | sea
		*Sea turtle | sea
		*Sea urchin | sea
		*Seahorse | sea
		*Seal | sea
		Secretary bird | bird fly
		Sei whale | sea
		Seriema | bird fly
		Serow | horns
		Serval
		Shad | sea?
		Shag | bird fly sea?
		*Shark | sea
		Shearwater = Manx shearwater | bird fly sea?
		*Sheep | horns?
		Shelduck | bird fly
		Shetland pony
		Shield bug = Stink bug | insect fly
		Shipworm | sea
		Shoebill = Shoebill stork | bird fly
		Short-eared owl | bird fly
		Shoveler | bird fly
		*Shrew
		Shrike | bird fly
		*Shrimp | sea
		Siamang
		*Siberian tiger
		Sidewinder
		Sifaka
		Sika deer | horns
		*Silkworm | insect
		Silverback = Silverback gorilla
		Silverfish | insect
		Siskin | bird fly
		Sitatunga | horns
		Skate | sea
		Skimmer | bird fly
		Skink
		Skipjack tuna = Skipjack | sea
		Skipper | insect fly
		Skua | bird fly sea?
		*Skunk
		Skylark | bird fly
		*Sloth
		Sloth bear
		Slow loris
		Slow-worm
		*Slug
		Small tortoiseshell = Tortoiseshell butterfly | insect fly
		Smelt | sea?
		Smew | bird fly
		Smooth snake
		*Snail | sea?
		*Snake = Serpent | sea?
		Snapper = Red snapper | sea
		Snapping turtle
		Alligator snapping turtle
		Snipe | bird fly
		Snow crab | sea
		Snow goose | bird fly
		*Snow leopard
		Snowshoe hare
		*Snowy owl | bird fly
		Snub-nosed monkey
		Softshell turtle
		*Sole | sea
		Solenodon
		Song thrush | bird fly
		*Sow
		Spadefoot toad
		*Sparrow | bird fly
		Sparrowhawk | bird fly
		Speckled wood | insect fly
		Spectacled bear = Andean bear
		*Sperm whale | sea
		*Spider
		Spider crab | sea
		Japanese spider crab | sea
		Spider monkey
		Spinner dolphin | sea
		Spiny lobster | sea
		Spitting cobra
		*Sponge = Sea sponge | sea
		Spoonbill | bird fly
		*Spotted hyena = Laughing hyena
		Sprat | sea
		*Springbok | horns
		Springtail
		*Squid | sea
		*Squirrel
		Squirrel monkey
		*Stag = Hart | horns
		*Stag beetle | insect fly horns?
		*Stallion
		*Starfish = *Sea star | sea
		Starling | bird fly
		Steenbok | horns
		Steer = Bullock | horns?
		Steller sea lion | sea
		*Stick insect = Walking stick, Phasmid | insect fly?
		Stickleback | sea?
		Stilt | bird fly
		*Stingray | sea
		Stint | bird fly
		*Stoat
		Stock dove | bird fly
		Stonechat | bird fly
		Stonefish | sea
		Stonefly | insect fly
		*Stork | bird fly
		Storm petrel | bird fly sea?
		Striped hyena
		Sturgeon | sea?
		Sugar glider | marsupial fly?
		Sumatran rhinoceros = Sumatran rhino | horns
		Sumatran tiger
		Sun bear
		Sunbird | bird fly
		Sunbittern | bird fly
		Sunfish = Ocean sunfish, Mola mola | sea?
		Suni | horns
		Surgeonfish | sea
		*Swallow | bird fly
		Swallowtail = Swallowtail butterfly | insect fly
		*Swan | bird fly
		*Swift | bird fly
		*Swordfish | sea
		Swordtail
		*Tadpole
		Tahr = Himalayan tahr | horns
		Tailorbird | bird fly
		Taipan
		Takahe | bird
		Takin | horns
		Tamandua
		Tamarin
		Tanager | bird fly
		Tapeworm
		Tapir
		*Tarantula
		Tarantula hawk | insect fly
		Tardigrade = Water bear | sea?
		Tarpon | sea
		Tarsier
		*Tasmanian devil | marsupial
		Tawny owl | bird fly
		Tayra
		Teal | bird fly
		Tench
		Tenrec
		*Termite | insect fly?
		Tern | bird fly sea?
		*Terrapin
		Tetra
		Thomson's gazelle | horns
		Thorny devil = Thorny dragon
		Thrasher | bird fly
		Three-toed sloth
		Thresher shark | sea
		Thrips = Thunderbug, Thunderfly | insect fly?
		*Thrush | bird fly
		*Tick
		*Tiger
		Tiger beetle | insect fly
		Tiger prawn | sea
		Tiger salamander
		*Tiger shark | sea
		Tiger snake
		Tigon
		*Tigress
		Tilapia
		Tilefish | sea
		Tinamou | bird fly
		Tit = Titmouse | bird fly
		Titi = Titi monkey
		*Toad
		Toadfish | sea
		Tokay gecko
		Topi | horns
		*Tortoise
		*Toucan | bird fly
		Towhee | bird fly
		Trapdoor spider
		Tree creeper | bird fly
		*Tree frog
		Tree kangaroo | marsupial
		Tree shrew
		Tree snake
		Tree sparrow | bird fly
		Trevally | sea
		Triggerfish | sea
		Trogon | bird fly
		Tropicbird | bird fly sea?
		*Trout = Brown trout | sea?
		Trumpeter swan | bird fly
		Tsessebe | horns
		Tsetse fly = Tsetse | insect fly
		Tuatara
		Tube worm | sea
		Tufted deer | horns
		Tufted duck | bird fly
		Tui | bird fly
		*Tuna = *Tuna fish | sea
		Turaco | bird fly
		Turbot | sea
		*Turkey = Wild turkey | bird fly?
		Turkey vulture = Turkey buzzard | bird fly
		Turnstone | bird fly
		*Turtle | sea?
		Turtle dove | bird fly
		Twite | bird fly
		Two-toed sloth
		Uakari
		*Vampire bat | fly
		Vampire squid | sea
		Vaquita | sea
		Velvet worm
		Vervet monkey = Vervet
		Vicuña
		*Viper
		Viperfish | sea
		Vireo | bird fly
		Vixen
		*Vole
		*Vulture | bird fly
		Wagtail | bird fly
		Wahoo | sea
		Wall lizard
		*Wallaby | marsupial
		Wallaroo | marsupial
		Walleye
		*Walrus | sea
		Wandering albatross | bird fly sea?
		Warbler | bird fly
		Warthog
		*Wasp | insect fly
		Water boatman | insect fly?
		*Water buffalo | horns
		Water bug = Giant water bug | insect fly?
		Water deer = Chinese water deer
		Water dragon
		Water flea = Daphnia
		Water rail | bird fly
		Water rat
		Water scorpion | insect fly?
		Water snake
		Water spider = Diving bell spider
		Water vole
		Waterbuck | horns
		Waxbill | bird fly
		Waxwing = Cedar waxwing | bird fly
		*Weasel
		Weaver = Weaver bird | bird fly
		Weddell seal | sea
		Weever | sea
		Weevil | insect fly?
		Weka | bird
		Weta | insect
		*Whale | sea
		*Whale shark | sea
		Wheatear | bird fly
		Whelk | sea
		Whimbrel | bird fly
		Whinchat | bird fly
		Whip scorpion = Vinegaroon
		Whip snake
		Whippoorwill | bird fly
		Whirligig beetle | insect fly
		White lion
		*White rhinoceros = White rhino | horns
		White stork | bird fly
		White tiger
		Whitefly | insect fly
		*White-tailed deer = Whitetail deer | horns
		Whitethroat | bird fly
		Whiting | sea
		Whooper swan | bird fly
		Whooping crane | bird fly
		Whydah | bird fly
		Wigeon | bird fly
		Wild dog = African wild dog, Painted dog
		Wild horse
		Wild rabbit
		Wildcat
		*Wildebeest = *Gnu | horns
		Willie wagtail | bird fly
		Willow warbler | bird fly
		Winkle = Periwinkle | sea
		Wobbegong | sea
		*Wolf
		Wolf spider
		Wolffish | sea
		*Wolverine
		*Wombat | marsupial
		Wood ant | insect fly?
		Wood duck | bird fly
		Wood pigeon | bird fly
		Wood warbler | bird fly
		Woodcock | bird fly
		Woodlark | bird fly
		*Woodlouse = Pill bug, Roly-poly, Sowbug
		*Woodpecker | bird fly
		Woodworm | insect
		Woolly monkey
		*Worm | sea?
		Wrasse | sea
		*Wren | bird fly
		*Yak | horns
		Yapok = Water opossum | marsupial
		Yellowfin tuna = Yellowfin | sea
		Yellowhammer | bird fly
		Yellowjacket | insect fly
		Yellowtail | sea
		Zander
		*Zebra
		Zebra finch | bird fly
		Zebrafish
		Zebu | horns
		Zorilla
	`,
	wrong: [
		{
			say: ["Foal", "Colt", "Filly", "Cygnet", "Gosling", "Piglet", "Cub", "Joey", "Kid", "Leveret", "Owlet", "Eaglet", "Kit", "Pup", "Fry", "Hatchling", "Smolt"],
			why: "That's a name for a young animal. Name the animal itself.",
		},
		{
			say: ["Mammal", "Reptile", "Amphibian", "Insect", "Marsupial", "Rodent", "Primate", "Crustacean", "Mollusc", "Mollusk", "Arachnid", "Invertebrate", "Vertebrate", "Dinosaur", "Songbird", "Wader", "Livestock", "Shellfish", "Big cat"],
			why: "That's a whole group of animals. Name one kind.",
		},
		{
			say: ["Dodo", "Woolly mammoth", "Mammoth", "Mastodon", "Tyrannosaurus rex", "T. rex", "Triceratops", "Stegosaurus", "Diplodocus", "Velociraptor", "Pterodactyl", "Megalodon", "Aurochs", "Quagga", "Great auk", "Moa", "Passenger pigeon", "Tasmanian tiger", "Thylacine", "Saber-toothed tiger", "Sabre-toothed tiger", "Saber-toothed cat"],
			why: "That one is extinct.",
		},
		{ say: ["Unicorn", "Dragon", "Phoenix", "Griffin", "Mermaid", "Bigfoot", "Yeti", "Loch Ness monster", "Pegasus", "Jackalope", "Werewolf", "Kraken", "Centaur"], why: "That one is a myth." },
		{
			say: ["Poodle", "Labrador", "Golden retriever", "German shepherd", "Dalmatian", "Bulldog", "French bulldog", "Beagle", "Chihuahua", "Dachshund", "Greyhound", "Husky", "Siberian husky", "Great Dane", "Rottweiler", "Pug"],
			why: "That's a breed of dog.",
		},
		{ say: ["Clydesdale", "Shire horse", "Thoroughbred", "Arabian horse", "Appaloosa", "Racehorse", "Carthorse"], why: "That's a kind of horse." },
		{ say: ["Siamese cat", "Persian cat", "Maine Coon", "Tabby", "Ragdoll", "Siamese", "Sphynx cat"], why: "That's a breed or a coat of cat." },
	],
});
