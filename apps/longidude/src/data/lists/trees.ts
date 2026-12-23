import { list } from "../list.ts";

// A name that covers many kinds, such as "Oak", counts as native to Britain where any of its kinds is.
// "color" is marked "?" where only another name for the tree fits.
// "state" is marked "?" where a state chose one kind and the name covers more.
export default list({
	id: "trees",
	one: "tree",
	source: [
		"https://en.wikipedia.org/wiki/List_of_trees_and_shrubs_by_taxonomic_family",
		"https://en.wikipedia.org/wiki/List_of_tree_genera",
		"https://en.wikipedia.org/wiki/List_of_trees_of_Great_Britain_and_Ireland",
		"https://en.wikipedia.org/wiki/List_of_U.S._state_and_territory_trees",
	],
	checked: "2026-12-22",
	filler: ["tree"],
	facts: {
		conifer: { ask: "tree that is a conifer", miss: "That one isn't a conifer." },
		crop: { ask: "tree that people grow for fruit or nuts to eat", miss: "That one isn't grown for fruit or nuts to eat." },
		britain: { ask: "tree that is native to Britain", miss: "That one isn't native to Britain." },
		color: { ask: "tree with black, white or red in its name", miss: "That one has no black, white or red in its name.", named: /\b(black|white|red)/i },
		state: { ask: "tree that is the state tree of a US state", miss: "That one isn't a state tree." },
	},
	names: `
		*Acacia = Wattle, Thorn tree
		*Açaí palm = Açaí | crop
		Ackee | crop
		African blackwood | color
		African tulip tree
		*Alder = Common alder, Black alder, European alder | britain color?
		Alder buckthorn = Buckthorn | britain
		Aleppo pine | conifer
		Allspice = Pimento
		*Almond | crop
		American beech
		American chestnut | crop?
		*American elm = White elm | state color?
		American holly | state
		American hornbeam = Musclewood, Ironwood, Blue beech
		American larch = *Tamarack, Eastern larch, Hackmatack | conifer
		American sweetgum = *Sweetgum, Liquidambar
		American sycamore = *Buttonwood, American plane, Buttonball
		Amur maple
		Annatto = Achiote
		*Apple | crop britain?
		*Apricot | crop
		Araucaria | conifer
		Arborvitae = Northern white cedar, Thuja, Eastern arborvitae, Tree of life | conifer color?
		Areca palm = Areca, Betel palm, Betel nut palm, Betel nut | crop?
		Argan | crop?
		Arizona cypress | conifer
		*Ash = Common ash, European ash | britain
		Asian pear = Nashi pear, Nashi | crop
		*Aspen = Trembling aspen, European aspen, Common aspen | britain state?
		Atlas cedar = Blue Atlas cedar | conifer
		Australian mountain ash = Swamp gum, Giant ash
		Austrian pine = Black pine, European black pine, Corsican pine | conifer color?
		*Avocado | crop
		Bald cypress = Swamp cypress | conifer state
		*Balsa
		*Balsam fir = Balsam | conifer
		Balsam poplar = Balm of Gilead
		Bamboo
		Banana | crop
		*Banyan
		*Baobab = Monkey bread tree, Upside-down tree | crop?
		Basswood = American linden, American basswood
		*Bay laurel = *Bay, *Laurel, Sweet bay
		Bay willow | britain
		*Beech = European beech, Common beech | britain
		Bergamot orange = Bergamot | crop?
		Bhutan pine = Himalayan pine, Blue pine | conifer
		Bigleaf magnolia
		Bigleaf maple = Oregon maple
		Bigtooth aspen
		*Birch = White birch | britain state? color?
		Bird cherry | britain
		Bismarck palm
		Bitter orange = Seville orange, Sour orange | crop
		Bitternut hickory = Bitternut
		Black ash | color
		Black cherry = Wild black cherry | crop? color
		Black cottonwood | color
		*Black locust | color
		Black mangrove | color
		Black maple | color
		Black oak | color
		Black poplar | britain color
		Black spruce | conifer color
		Black tupelo = Black gum | color
		*Black walnut | crop color
		Black willow | color
		Blackjack oak | color
		Blackthorn = Sloe | crop? britain color?
		Blackwood | color
		Blood orange | crop
		Bloodwood
		Blue ash
		Blue gum = Tasmanian blue gum
		Blue oak
		*Blue spruce = Colorado blue spruce, Colorado spruce | conifer state
		*Bodhi tree = Sacred fig, Peepal, Pipal, Bo tree
		Boojum
		Bosnian pine | conifer
		Bottle palm
		Bottle tree = Brachychiton
		*Bottlebrush = Callistemon
		Box elder = Boxelder maple, Ash-leaved maple, Manitoba maple
		*Boxwood = *Box, Common box | britain
		*Brazil nut | crop
		Brazilwood = Pernambuco
		Breadfruit | crop
		Brewer spruce = Weeping spruce | conifer
		Bristlecone pine = Great Basin bristlecone pine | conifer state
		Bubinga
		*Buckeye = Ohio buckeye | state
		Bunya pine = Bunya, Bunya-bunya | conifer crop?
		Bur oak = Burr oak | state?
		Butternut = White walnut | crop color?
		Cabbage palm = Sabal palm, *Palmetto, Sabal palmetto, Cabbage palmetto | state
		Cabbage tree = Torbay palm
		*Cacao = *Cocoa, Chocolate tree | crop?
		*Calabash
		Calamansi = Calamondin | crop
		California bay = California laurel, Oregon myrtle
		Callery pear = Bradford pear
		Camellia
		Camelthorn
		Camphor = Camphor laurel
		Canary Island date palm = Canary palm
		Canary Island pine | conifer
		Candlenut = Kukui | crop? state
		Cannonball tree
		Cape chestnut
		*Carob = Locust bean, St. John's bread | crop
		Carolina silverbell = Silverbell
		Cashew = *Cashew nut | crop
		Catalpa = Indian bean tree, Cigar tree
		*Cedar | conifer
		Cedar elm
		*Cedar of Lebanon = Lebanon cedar | conifer
		Celery pine = Celery-top pine | conifer
		Cherimoya = Custard apple | crop
		*Cherry | crop britain
		*Cherry blossom tree = Japanese cherry, Yoshino cherry, Sakura
		*Cherry laurel
		Cherry plum | crop
		*Chestnut = *Sweet chestnut, Spanish chestnut | crop
		Chestnut oak
		China berry = Chinaberry tree, Bead tree, Persian lilac
		Chinese elm = Lacebark elm
		Chokecherry | crop?
		*Christmas tree | conifer?
		Chusan palm = Windmill palm
		Cider gum
		Cinchona = Quinine tree, Fever tree
		*Cinnamon = Cassia bark tree
		Citron | crop
		*Clementine | crop
		Clove = Cloves
		Coast live oak
		Coco de mer = Double coconut
		Cocobolo
		*Coconut palm = *Coconut, *Coco palm | crop
		*Coffee = Coffea | crop?
		Cook pine | conifer
		Coolibah
		*Copper beech = Purple beech | britain?
		Coral tree
		*Cork oak
		Cork tree = Amur cork tree
		Corkscrew willow = Curly willow, Contorted willow
		Cornelian cherry | crop
		*Cottonwood = Eastern cottonwood, Plains cottonwood | state
		Coulter pine | conifer
		Crab apple = Crabapple tree, Wild apple | crop? britain
		Crack willow | britain?
		*Crepe myrtle = Crape myrtle
		Cucumber tree
		Curry tree = Curry leaf tree
		*Cypress = *Italian cypress, Mediterranean cypress | conifer state?
		Cypress pine | conifer
		Damson | crop
		*Date palm = *Date | crop
		Date plum | crop
		*Dawn redwood | conifer color
		Deodar cedar = Deodar, Himalayan cedar | conifer
		Desert willow
		*Dogwood = *Flowering dogwood | britain? state
		*Douglas fir = Oregon pine | conifer state
		Doum palm = Gingerbread tree | crop?
		Dove tree = Handkerchief tree, Ghost tree
		Downy birch | britain
		Dragon tree = Dragon's blood tree, Dracaena
		*Durian | crop
		Dutch elm
		Dwarf birch | britain
		Dwarf pine = Mugo pine, Mountain pine | conifer
		Eastern hemlock = Canadian hemlock | conifer state
		*Ebony
		*Elder = *Elderberry, Black elder | crop? britain color?
		*Elm = Field elm | britain state?
		Engelmann spruce | conifer
		English elm | britain?
		*English oak = Pedunculate oak, Common oak, European oak, French oak | britain
		*Eucalyptus = *Gum tree, *Gum, Eucalypt
		Euonymus = Spindle, Spindle tree | britain
		European larch | conifer
		False acacia = Locust, Robinia
		Fan palm = California fan palm, Desert fan palm, Washingtonia, Mexican fan palm
		Feijoa = Pineapple guava | crop
		Fiddle-leaf fig
		Field maple = Hedge maple | britain
		*Fig = Ficus, Common fig | crop
		*Fir | conifer
		Fishtail palm
		*Flame tree = Royal poinciana, Flamboyant, Poinciana
		Foxtail palm
		Foxtail pine | conifer
		*Frangipani = Plumeria
		Frankincense = Boswellia
		Franklin tree = Franklinia
		*Fraser fir | conifer
		Fremont cottonwood
		Fringe tree
		Gambel oak
		Garry oak = Oregon white oak, Oregon oak | color?
		Ghost gum
		Giant arborvitae | conifer
		*Giant sequoia = *Sequoia, Giant redwood, Wellingtonia, Sierra redwood, Big tree | conifer state color?
		*Ginkgo = *Maidenhair tree, Gingko, Ginkgo biloba | crop?
		Goat willow = Sallow, Great sallow | britain
		Golden larch | conifer
		Golden rain tree = Pride of India
		Golden shower tree = Cassia
		Grand fir | conifer
		Grapefruit | crop
		Gray birch
		Gray pine = Ghost pine | conifer
		Greek fir | conifer
		Green ash = Red ash | color?
		Greengage | crop
		Greenheart
		Grey alder = Gray alder, Speckled alder
		Grey poplar = Gray poplar
		Grey willow = Gray willow | britain
		Guanacaste = Elephant ear tree
		*Guava | crop
		Guelder rose | britain
		Gumbo-limbo = Tourist tree
		Hackberry = Nettle tree
		Hardy rubber tree
		*Hawthorn = *Common hawthorn, May tree, Whitethorn, Quickthorn | crop? britain color?
		*Hazel = *Hazelnut, Common hazel, Filbert, Cobnut | crop britain
		*Hemlock | conifer state?
		Hercules' club = Devil's walking stick
		Hibiscus
		*Hickory | crop?
		Himalayan birch
		Hinoki cypress = Hinoki | conifer
		*Holly = *English holly, European holly, Common holly | britain state?
		Holm oak = Holly oak, Ilex
		*Honey locust
		Hoop pine | conifer
		Hop hornbeam
		*Hornbeam = European hornbeam, Common hornbeam | britain
		*Horse chestnut = *Conker tree, Conker
		Huon pine | conifer
		Ice cream bean = Inga | crop
		Illawarra flame tree
		Incense cedar | conifer
		Iroko
		Ironbark = Red ironbark | color?
		Italian alder
		Jaboticaba | crop
		*Jacaranda
		Jack pine | conifer
		*Jackfruit | crop
		Jambul = Java plum, Jamun | crop
		Japanese black pine | conifer color
		Japanese cedar = Sugi, Cryptomeria | conifer
		Japanese larch | conifer
		*Japanese maple = Acer
		Japanese oak
		Japanese red pine | conifer color
		Japanese white pine | conifer color
		Jarrah
		Jeffrey pine | conifer
		Joshua tree
		Judas tree
		Jujube = Red date, Chinese date | crop color?
		*Juniper = Common juniper | conifer britain
		Kahikatea | conifer
		Kamahi
		Kapok = Ceiba, Silk cotton tree
		Karaka
		Karri
		Katsura = Caramel tree
		Kauri | conifer
		Kentucky coffeetree
		Kermes oak
		Key lime | crop
		Khaya = African mahogany
		King Billy pine | conifer
		King palm = Alexandra palm
		Knobcone pine | conifer
		Koa
		Kola nut = Cola tree, Kola | crop?
		Korean fir | conifer
		Kousa dogwood = Japanese dogwood, Chinese dogwood
		Kowhai
		*Kumquat | crop
		Kurrajong
		*Laburnum = Golden chain tree
		Lacebark pine | conifer
		Lancewood
		Langsat = Lanzones | crop
		*Larch | conifer
		Large-leaved lime = Large-leaved linden | britain
		Laurel oak
		*Lemon | crop
		Lemon-scented gum
		*Leyland cypress = Leylandii | conifer
		Lignum vitae = Guaiacum
		Lilac
		Lilly pilly | crop?
		Limber pine | conifer
		*Lime = *Linden, Common lime, European lime, Tilia | crop? britain
		Lipstick palm = Sealing wax palm
		*Live oak = *Southern live oak | state
		Loblolly pine | conifer state
		*Lodgepole pine | conifer
		Lombardy poplar
		*London plane = *Plane, Plane tree
		Longan | crop
		Longleaf pine | conifer state
		Loquat | crop
		*Lychee = Litchi | crop
		*Macadamia = Macadamia nut | crop
		Macedonian pine | conifer
		Madrone = Arbutus, Madrona | britain?
		Pacific madrone
		*Magnolia = *Southern magnolia, Bull bay | state
		*Mahogany
		Makrut lime = Kaffir lime | crop?
		Mamey sapote = Mamey, Sapote | crop
		Manchineel
		*Mandarin = Mandarin orange, *Tangerine | crop
		*Mango | crop
		Mangosteen | crop
		*Mangrove = Red mangrove | color?
		Manna ash = Flowering ash
		Manzanita
		*Maple | britain state?
		Maritime pine = Cluster pine | conifer
		Marula | crop
		Mastic
		Matai | conifer
		Medlar | crop
		Meranti
		Mesquite = Honey mesquite | crop?
		Metasequoia | conifer
		Midland hawthorn | britain
		*Mimosa = Silver wattle
		Miro | conifer
		Mockernut hickory = Mockernut
		Money tree = Guiana chestnut
		*Monkey puzzle = Monkey tail tree, Chilean pine | conifer crop?
		Monterey cypress | conifer
		Monterey pine = Radiata pine | conifer
		Mopane
		Moreton Bay fig
		Moringa = Drumstick tree | crop?
		Mountain hemlock | conifer
		Mountain mahogany
		*Mulberry = White mulberry, Black mulberry | crop color?
		Mulga
		Myrrh
		*Myrtle
		*Nectarine | crop
		*Neem
		Nikau palm = Nikau
		*Noble fir | conifer
		Noni | crop
		Nordmann fir = Caucasian fir, Nordman fir | conifer
		Norfolk Island pine = Norfolk pine | conifer
		*Norway maple
		*Norway spruce | conifer
		*Nutmeg = Mace | crop?
		*Oak | britain state
		Ohia lehua = Ohia
		*Oil palm = African oil palm | crop?
		*Olive | crop
		*Orange = Sweet orange | crop
		Orchid tree = Bauhinia
		Oregon ash
		Osage orange = Hedge apple, Bois d'arc, Bodark
		Osier | britain?
		Overcup oak
		Pacific dogwood
		Pacific silver fir | conifer
		Pacific yew = Western yew | conifer
		Padauk
		*Palm | crop? state?
		Palo verde = Blue palo verde | state
		*Papaya | crop
		*Paper birch = Canoe birch, American white birch | state color?
		Paper mulberry
		Paperbark = Melaleuca
		Paperbark maple
		Parlor palm = Parlour palm
		Paulownia = Empress tree, Foxglove tree, Princess tree, Kiri
		*Pawpaw = American pawpaw | crop
		*Peach | crop
		Peach palm | crop
		*Pear = Common pear | crop britain?
		*Pecan | crop state
		Pepper tree = Peruvian pepper, Pink pepper
		Peppermint tree = Peppermint gum
		Persian ironwood = Parrotia
		Persian lime = Tahiti lime | crop
		*Persimmon = Kaki, Sharon fruit, American persimmon | crop
		Pignut hickory = Pignut
		*Pin oak
		*Pine | conifer crop? britain state
		Pinyon pine = *Pinyon, Piñon pine, Piñon | conifer crop state
		*Pistachio = Pistachio nut | crop
		Pitch pine | conifer
		Plantain | crop
		*Plum | crop
		Plum yew | conifer
		Pohutukawa = New Zealand Christmas tree
		*Pomegranate | crop
		Pomelo | crop
		Pond cypress | conifer
		*Ponderosa pine = Ponderosa, Western yellow pine | conifer state
		*Poplar | britain state?
		Port Orford cedar = Lawson cypress, Lawson's cypress | conifer
		Post oak
		Prickly ash = Toothache tree
		Privet | britain
		Puriri
		Purple willow | britain
		Purpleheart = Amaranth
		*Pussy willow | britain?
		*Quaking aspen | state
		Quandong | crop?
		Quebracho
		Queen palm
		*Quince | crop
		Quiver tree
		Rain tree = Monkeypod, Saman
		Rainbow eucalyptus = Rainbow gum
		*Rambutan | crop
		Ramin
		Rata
		Red alder | color
		Red buckeye | color
		*Red cedar = Western red cedar, Eastern red cedar | conifer color
		Red fir | conifer color
		Red horse chestnut | color
		*Red maple | state color
		Red mulberry | crop? color
		*Red oak = Northern red oak | state color
		Red pine = Norway pine | conifer state color?
		Red spruce | conifer color
		*Redbud = Eastern redbud | state color
		*Redwood = *Coast redwood, *California redwood, Coastal redwood | conifer state color
		*Rhododendron
		Rimu | conifer
		River birch
		River red gum = Red gum | color
		Rock elm = Cork elm
		Rocky Mountain juniper | conifer
		*Rosewood = Brazilian rosewood
		*Rowan = *Mountain ash, European mountain ash | crop? britain
		Royal palm
		Rubber plant = Rubber fig, India rubber tree
		*Rubber tree = Rubber, Para rubber tree
		Russian olive = Oleaster | crop?
		*Sago palm
		Sal
		Sand pine | conifer
		*Sandalwood
		Santol | crop
		Sapele
		Sapodilla = Chicle tree, Chikoo | crop
		*Sassafras
		Satsuma | crop
		Saucer magnolia
		Sausage tree
		Saw palmetto
		Scarlet oak
		*Scots pine = *Scotch pine, Scottish pine, Caledonian pine | conifer britain
		Screw pine = Pandanus, Pandan, Hala
		Scribbly gum
		Sea buckthorn | crop? britain
		Sea grape
		Serbian spruce | conifer
		Service tree = Sorb tree, True service tree | crop? britain
		Serviceberry = Juneberry, Shadbush, Shadblow, Saskatoon, Amelanchier | crop
		Sessile oak = Durmast oak | britain
		Shagbark hickory = Shagbark | crop?
		*Shea = Shea butter tree | crop?
		Shellbark hickory | crop?
		She-oak = Casuarina, Beefwood, Australian pine
		Shore pine | conifer
		Shortleaf pine | conifer state?
		Shumard oak
		Siberian elm
		Siberian larch | conifer
		Silk floss tree = Floss silk tree
		Silk oak = Silver oak
		Silk tree = Persian silk tree, Pink silk tree
		*Silver birch = Warty birch, Weeping birch | britain
		*Silver fir = European silver fir | conifer
		Silver lime = Silver linden
		*Silver maple
		Silver tree
		*Sitka spruce = Sitka | conifer state
		Slash pine | conifer
		Slippery elm = Red elm | color?
		Small-leaved lime = Little-leaf linden | britain
		Smoke tree
		Snakewood
		Snow gum
		Snowbell = Japanese snowbell
		*Sour cherry = Tart cherry, Morello cherry | crop
		Soursop = Guanabana, Graviola | crop
		Sourwood = Sorrel tree
		Southern beech = Nothofagus
		Southern red oak = Spanish oak | color?
		Spanish fir | conifer
		Spotted gum
		*Spruce | conifer state?
		Star apple = Caimito | crop
		*Star fruit = Carambola | crop
		Star magnolia
		Stewartia
		Stone pine = Umbrella pine, Italian stone pine, Pine nut tree, Parasol pine | conifer crop
		Strangler fig
		Strawberry tree | crop?
		Stringybark
		Striped maple = Moosewood
		Strychnine tree
		Subalpine fir = Alpine fir | conifer
		Sugar apple = Sweetsop | crop
		Sugar gum
		*Sugar maple = Rock maple, Hard maple | state
		Sugar palm
		Sugar pine | conifer
		Sugarberry
		*Sumac = Staghorn sumac | crop?
		Swamp maple = Scarlet maple | state
		Swamp white oak | color
		Sweet birch = Black birch, Cherry birch | color?
		Sweetbay magnolia = Swamp magnolia
		Swiss pine = Swiss stone pine, Arolla pine | conifer
		*Sycamore = Sycamore maple
		Sycamore fig | crop
		Table mountain pine | conifer
		Talipot palm
		Tallow tree = Chinese tallow
		Tamarillo = Tree tomato | crop
		Tamarind | crop
		Tamarisk = Salt cedar
		Tasmanian oak
		Tawa
		Tea tree = Manuka
		*Teak
		Titoki
		Torrey pine | conifer
		Totara | conifer
		Traveler's palm = Traveller's palm
		Tree fern
		Tree of heaven = Ailanthus, Chinese sumac
		Trident maple
		Trumpet tree = Tabebuia, Ipe, Lapacho
		*Tulip tree = *Tulip poplar, Yellow poplar, Tulipwood | state
		Tung = Tung oil tree
		Tupelo = Sour gum
		Turkey oak
		Turkish pine | conifer
		Umbrella thorn = Umbrella thorn acacia
		Umbrella tree = Schefflera
		Upas
		Valley oak
		Vine maple
		Virginia pine | conifer
		*Walnut = *English walnut, Persian walnut, Common walnut | crop
		Water oak
		Water tupelo
		Wax myrtle = Bayberry
		Wax palm
		Wayfaring tree | britain
		Weeping fig = Benjamin fig
		*Weeping willow
		Wenge
		Western hemlock | conifer state
		Western juniper | conifer
		Western larch | conifer
		Western white pine | conifer state color
		Weymouth pine | conifer state
		White alder | color
		White ash = American ash | color?
		White cedar = Atlantic white cedar | conifer color
		White fir = Concolor fir | conifer color?
		White mangrove | color
		*White oak | state color
		*White pine = Eastern white pine | conifer state color
		White poplar = Silver poplar | color?
		White spruce = Canadian spruce, Black Hills spruce | conifer state color?
		White willow | britain? color
		Whitebark pine | conifer color
		Whitebeam = Common whitebeam | britain color
		Wild cherry = Sweet cherry, Gean | crop britain
		Wild plum = American plum | crop?
		Wild service tree = Chequer tree, Checker tree | britain
		*Willow | britain
		Willow oak
		Winged elm
		Wingnut = Caucasian wingnut
		Witch hazel
		Wollemi pine | conifer
		Wych elm = Scots elm | britain
		Yellow birch
		Yellow buckeye
		Yellow cedar = Alaska cedar, Nootka cypress | conifer
		Yellowwood
		Yerba mate
		*Yew = *English yew, Common yew, European yew, Irish yew | conifer britain
		Ylang-ylang = Perfume tree
		Yucca
		Yuzu | crop
		Zebrawood
		Zelkova = Japanese zelkova, Keaki
	`,
	wrong: [
		{ say: ["Family tree", "Shoe tree", "Decision tree"], why: "That one doesn't grow." },
		{ say: ["Mahogany table", "Plywood", "Driftwood", "Timber", "Lumber", "Hardwood", "Softwood"], why: "That's wood, not a kind of tree." },
		{ say: ["Rose", "Ivy", "Grape", "Grapevine", "Blackberry", "Raspberry", "Strawberry", "Blueberry"], why: "That one doesn't grow on a tree." },
		{ say: ["Pineapple"], why: "A pineapple grows on a low plant, not a tree." },
		{ say: ["Evergreen", "Citrus", "Citrus tree", "Conifer", "Deciduous", "Broadleaf", "Fruit tree", "Nut tree", "Palm fruit", "Sapling", "Shrub", "Bush", "Hedge"], why: "That's a whole group. Name one kind." },
		{ say: ["Bonsai"], why: "Bonsai is a way of growing a tree in a pot, not a kind of tree." },
		{ say: ["Vanilla"], why: "Vanilla comes from a climbing orchid." },
		{ say: ["Peanut"], why: "A peanut grows under the ground." },
	],
});
