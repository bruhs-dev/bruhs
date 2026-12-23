import { list } from "../list.ts";

// "bulb" is marked "?" where a plant grows from a rhizome or thick roots, or where only some kinds have a bulb, corm or tuber.
// "woody" is marked "?" for woody climbers and for plants that are only woody at the base.
// "animal" is marked "?" where only some of the names have one, or where people could argue it is there.
// "state" counts the main flower of a state. State wildflowers, and kinds that only cover a state's own flower, are marked "?".
export default list({
	id: "flowers",
	one: "flower",
	source: [
		"https://en.wikipedia.org/wiki/List_of_garden_plants_in_North_America",
		"https://en.wikipedia.org/wiki/List_of_plants_by_common_name",
		"https://en.wikipedia.org/wiki/Cut_flowers",
		"https://en.wikipedia.org/wiki/Ornamental_bulbous_plant",
		"https://en.wikipedia.org/wiki/Asteraceae",
		"https://en.wikipedia.org/wiki/Vine",
		"https://en.wikipedia.org/wiki/List_of_U.S._state_and_territory_flowers",
	],
	checked: "2026-12-22",
	filler: ["flower"],
	facts: {
		bulb: { ask: "flower that grows from a bulb, a corm or a tuber", miss: "That one doesn't grow from a bulb, a corm or a tuber." },
		woody: { ask: "flower that grows on a shrub or a tree", miss: "That one doesn't grow on a shrub or a tree." },
		climb: { ask: "flower that grows on a climbing plant", miss: "That one doesn't climb." },
		daisy: { ask: "flower in the daisy family", miss: "That one isn't in the daisy family." },
		animal: { ask: "flower with an animal in its name", miss: "That one has no animal in its name.", named: /adder|bat\b|bear|bee\b|bird|bluebottle|buck|bull|butterfly|canary|cat|chick|cobra|cock|colt|cow|cox|crab|crane|crow|cub|cuckoo|dog|dragon|elephant|fawn|flamingo|flea|fly|fox|frog|goat|goldfish|goose|hare|hawk|\bhen|hog|horse|hound|kangaroo|kingfisher|lamb|lark|leopard|lion|lizard|lobster|monkey|moth|ox|oyster|parrot|peacock|periwinkle|pheasant|puss|rattlesnake|robin|scorpion|shrimp|skunk|snail|snake|sow|spider|squirrel|stork|swan|tick|tiger|toad|trout|turtle|viper|wolf|zebra/i },
		state: { ask: "flower that is the state flower of a US state", miss: "That one isn't a state flower." },
	},
	names: `
		Abelia | woody
		Abutilon = Flowering maple | woody
		Acacia = Wattle, Golden wattle | woody
		Acanthus = Bear's breeches, Bear's breech | animal?
		African daisy = Osteospermum, Cape daisy | daisy
		*African violet = Saintpaulia
		Agapanthus = African lily, Lily of the Nile | bulb?
		Agave | woody?
		Ageratum = Floss flower | daisy
		Agrimony
		Alkanet
		Allamanda = Golden trumpet | woody? climb?
		Allium = Ornamental onion | bulb
		Almond blossom | woody
		Aloe = Aloe vera | woody?
		Alpine aster | daisy
		Alstroemeria = Peruvian lily, Lily of the Incas, Inca lily | bulb?
		Alyssum = Sweet alyssum, Sweet alison
		*Amaryllis = Hippeastrum | bulb
		American Beauty rose = American Beauty | woody climb? state?
		Angelica
		Angelonia
		Angel's trumpet = Brugmansia | woody
		Anthurium = Flamingo flower, Flamingo lily, Laceleaf | animal?
		*Apple blossom | woody state
		Arnica | daisy
		Arum lily = Arum | bulb?
		Asiatic lily | bulb
		Asphodel | bulb?
		*Aster | daisy
		Astilbe
		Astrantia = Masterwort
		Aubrieta = Aubretia
		Auricula = Bear's ears | animal?
		Autumn crocus = Colchicum, Meadow saffron, Naked ladies | bulb
		Avens = Geum, Wood avens, Herb Bennet
		*Azalea | woody state?
		Baby blue eyes = Nemophila
		*Baby's breath = Gypsophila
		Bacopa
		Balloon flower = Platycodon
		Balsamroot = Arrowleaf balsamroot | daisy
		Banksia | woody
		Beauty bush | woody
		Bee balm = Bergamot, Monarda, Wild bergamot, Oswego tea | animal?
		Bee orchid | bulb animal
		Bee plant = Rocky Mountain bee plant | animal
		*Begonia | bulb?
		*Bellflower = Campanula
		Bells of Ireland
		Bellwort
		Bergenia = Elephant's ears, Elephant ears | animal?
		Betony
		Bidens = Beggarticks, Bur marigold | daisy
		Billy buttons = Craspedia | daisy
		Bindweed = Field bindweed, Convolvulus, Hedge bindweed | climb
		Bird cherry blossom | woody animal
		*Bird of paradise = Crane flower | animal
		Bird's eye primrose | animal
		Bird's-foot trefoil = Bacon and eggs | animal?
		Birthwort | climb?
		Bishop's flower = Ammi
		Bistort
		Bitterroot | state
		Bittersweet = Woody nightshade | climb
		Black bat flower = Bat flower | animal
		Black orchid | bulb?
		*Black-eyed Susan = Rudbeckia, Gloriosa daisy | daisy state climb?
		Black-eyed Susan vine = Thunbergia | climb
		Blackthorn blossom = Blackthorn | woody
		Bladder campion
		Bladder senna | woody
		Blanket flower = Gaillardia, Indian blanket, Firewheel | daisy state?
		Blazing star = Liatris, Gayfeather | bulb daisy
		*Bleeding heart = Dicentra, Lyre flower | bulb?
		Bleeding heart vine | climb woody?
		Blood lily | bulb
		Bloodroot = Bloodwort | bulb?
		Blue daisy = Felicia, Kingfisher daisy | daisy animal?
		Blue flag = Blue flag iris
		Blue poppy = Himalayan blue poppy, Himalayan poppy, Meconopsis
		Blue star = Amsonia
		*Bluebell = Common bluebell, English bluebell, Wild hyacinth | bulb
		Bluebell of Scotland = Scottish bluebell
		Blueberry blossom | woody
		*Bluebonnet = Texas bluebonnet | state
		Blue-eyed grass
		Bluet = Quaker ladies
		Bog asphodel
		Bogbean = Buckbean | animal?
		Boneset | daisy
		Borage = Starflower
		Boronia | woody
		*Bottlebrush = Callistemon | woody
		*Bougainvillea | woody? climb
		Bouvardia | woody
		Bramble | woody? climb?
		Bridal wreath | woody
		Brodiaea = Triteleia, Ithuriel's spear | bulb
		Bromeliad = Guzmania
		Broom = Scotch broom | woody
		Browallia = Amethyst flower
		*Buddleia = Butterfly bush, Buddleja, Summer lilac | woody animal?
		Bugbane
		Bugle = Ajuga, Bugleweed
		Bugloss
		Burdock | daisy
		Burnet rose | woody
		Bush clover
		Bush lily = Clivia, Natal lily | bulb?
		Butterbur | daisy
		*Buttercup = Meadow buttercup | bulb?
		Butterfly lily | animal bulb?
		Butterfly orchid | bulb? animal
		Butterfly pea = Clitoria | climb animal?
		Butterfly weed | animal bulb?
		Butterwort
		Buttonbush | woody
		Cabbage rose | woody
		Cactus flower = Cactus | state?
		Calceolaria = Slipper flower, Lady's purse, Slipperwort | woody?
		*Calendula = Pot marigold | daisy
		*California poppy = Golden poppy | state
		*Calla lily = *Calla, Zantedeschia | bulb?
		Camas = Camassia, Quamash | bulb
		*Camellia = Japonica | woody state
		Campion = Catchfly, Silene | animal?
		Canary creeper = Canary vine | climb animal
		Candytuft = Iberis | woody?
		Canna lily = Canna | bulb?
		Canterbury bells = Canterbury bell
		Cape cowslip = Lachenalia | bulb animal?
		Cape honeysuckle | woody climb?
		Cape marigold = Dimorphotheca | daisy
		Cape primrose = Streptocarpus
		Cardinal climber | climb
		Cardinal flower
		Cardoon | daisy
		*Carnation | state
		Carolina jessamine = Yellow jessamine, Gelsemium | woody? climb state
		Catananche = Cupid's dart | daisy
		Catmint = *Catnip | animal
		Cat's ear | daisy animal
		Cattail = Bulrush, Reedmace | animal?
		Cattleya | bulb?
		Ceanothus = California lilac | woody
		Celandine = Greater celandine
		Celosia
		Centaury
		*Chamomile = Camomile | daisy
		Checkerbloom
		Chenille plant = Red hot cat's tail | animal? woody
		Cherokee rose | woody climb state
		*Cherry blossom = *Sakura, Flowering cherry | woody
		Chickweed | animal
		Chicory | daisy
		China aster | daisy
		China rose | woody
		Chincherinchee | bulb
		Chinese lantern
		Chives = Chive | bulb
		Chocolate cosmos | bulb daisy
		Chocolate vine = Akebia | climb woody?
		Christmas cactus = Easter cactus, Thanksgiving cactus
		*Chrysanthemum = *Mum | daisy
		Cineraria | daisy
		Cinquefoil = Potentilla | woody?
		Cistus = Rock rose | woody
		Clarkia = Godetia, Farewell to spring, Satin flower
		Clary = Clary sage
		*Clematis | woody? climb
		Cleome = Spider flower | animal?
		*Climbing hydrangea | woody? climb
		*Climbing rose = Rambling rose, Rambler rose | woody climb
		*Clover = White clover | state?
		Cobra lily | animal bulb?
		Cockscomb = Coxcomb | animal
		Coltsfoot | daisy animal
		*Columbine = Aquilegia, Granny's bonnet | state
		Comfrey
		Common spotted orchid | bulb
		Compass plant | daisy
		*Coneflower = *Echinacea, Purple coneflower | daisy state?
		Coral bells = Heuchera, Alumroot
		Coral bush | woody
		Coral vine | climb
		*Coreopsis = Tickseed | daisy animal? state?
		Corn marigold | daisy
		Corncockle
		*Cornflower = Bachelor's button, Bluebottle | daisy animal?
		Corpse flower = Titan arum | bulb
		Corydalis = Fumewort | bulb?
		*Cosmos | daisy
		*Cow parsley | animal
		Cowslip | animal
		Crab apple blossom | woody animal
		Cranesbill = Hardy geranium, Meadow cranesbill | animal?
		Creeping Jenny = Moneywort
		Creeping phlox = Moss phlox, Moss pink
		*Crepe myrtle = Crape myrtle | woody
		Crinum = Swamp lily | bulb
		Crocosmia = Montbretia | bulb
		*Crocus | bulb
		Cross vine = Bignonia | climb woody?
		Crossandra = Firecracker flower | woody
		Crown imperial | bulb
		Crown of thorns | woody
		Crown vetch | state? climb?
		Cuckoo flower = Lady's smock | animal?
		Cup and saucer vine = Cathedral bells, Cobaea | climb
		Cup plant | daisy
		Curcuma = Siam tulip | bulb?
		Curry plant | woody? daisy
		*Cyclamen = Sowbread | bulb animal?
		Cymbidium = Boat orchid | bulb?
		Cypress vine | climb
		*Daffodil = *Narcissus, Jonquil, Lent lily | bulb
		*Dahlia | bulb daisy
		*Daisy = Common daisy, English daisy, Lawn daisy, Bellis | daisy
		Damask rose | woody
		Dame's rocket = Sweet rocket, Dame's violet
		*Dandelion | daisy animal?
		Daphne | woody
		Datura = Thornapple, Jimsonweed, Devil's trumpet
		*Daylily | bulb?
		Dead nettle = White dead nettle, Red dead nettle
		*Delphinium
		Dendrobium | bulb?
		Desert marigold | daisy
		*Desert rose = Adenium | woody
		Desert willow | woody
		Deutzia | woody
		Diascia = Twinspur
		Digitalis
		*Dog rose | woody climb? animal
		Dog violet = Common dog violet | animal
		Dog's-tooth violet = Trout lily, Erythronium, Adder's tongue, Fawn lily, Dogtooth violet | bulb animal?
		*Dogwood = Flowering dogwood, Dogwood blossom | woody animal state
		Drumstick primula
		Duranta = Golden dewdrop | woody
		Dutch iris | bulb
		Dutchman's breeches | bulb
		Dutchman's pipe | climb
		Early purple orchid | bulb
		*Easter lily | bulb
		*Edelweiss | daisy
		Elderflower | woody
		Elecampane | daisy
		Epimedium = Barrenwort, Bishop's hat
		Erigeron | daisy
		Eucalyptus flower = Gum blossom, Eucalyptus blossom | woody
		Eupatorium = Hemp agrimony | daisy
		Evening primrose = Oenothera, Sundrops
		Everlasting pea = Perennial pea, Everlasting sweet pea | climb
		Eyebright
		Fairy duster | woody
		Fairy foxglove | animal
		False sunflower = Heliopsis | daisy
		Fan flower = Scaevola
		Feverfew | daisy
		Fiddleneck
		Field scabious
		Fireweed = Rosebay willowherb
		Flame lily = Gloriosa, Gloriosa lily, Glory lily, Climbing lily | bulb climb
		Flame tree = Royal poinciana, Flamboyant | woody
		Flannel flower
		Flax = Linseed, Blue flax
		Fleabane = Mexican fleabane | daisy animal
		Floribunda | woody
		Fly orchid | bulb animal
		*Forget-me-not = Myosotis | state
		*Forsythia = Golden bells | woody
		*Four o'clock flower = Marvel of Peru, Mirabilis | bulb? state?
		*Foxglove | animal
		Foxtail lily = Eremurus, Desert candle | bulb? animal?
		*Frangipani = Plumeria | woody
		*Freesia | bulb
		Fringed gentian
		Fritillary = Fritillaria | bulb animal?
		Frog orchid | bulb animal
		Frogbit | animal
		*Fuchsia | woody
		*Gardenia = Cape jasmine | woody
		Gaura
		Gazania = Treasure flower | daisy
		*Gentian = Gentiana
		*Geranium = Pelargonium | woody?
		*Gerbera = *Gerbera daisy, Barberton daisy, Transvaal daisy | daisy
		Ghost orchid
		Ghost plant = Indian pipe
		Giant hogweed | animal
		Ginger lily = Butterfly ginger, Hedychium, White ginger lily | animal? bulb?
		*Gladiolus = *Gladiola, Gladioli, Sword lily, Glad | bulb
		Globe amaranth = Gomphrena
		Globe artichoke = Artichoke | daisy
		Globe thistle = Echinops | daisy
		Globeflower = Trollius
		Glory bower = Clerodendrum | woody climb?
		Glory of the snow = Chionodoxa | bulb
		Gloxinia | bulb
		Goat's beard = Aruncus | animal?
		Golden marguerite | daisy
		Golden rain = Laburnum, Golden chain | woody
		*Goldenrod = Solidago | daisy state
		Goldenseal | bulb?
		Goldfish plant | animal woody?
		Goldilocks
		*Gorse = Furze, Whin | woody
		*Grape hyacinth = Muscari | bulb
		Grass of Parnassus
		Grevillea | woody
		Ground ivy = Creeping Charlie
		Groundsel | daisy
		Gumweed = Grindelia | daisy
		Hakea | woody
		Hardenbergia | climb
		Harebell | animal
		Hare's-foot clover | animal
		Hawkbit = Autumn hawkbit | daisy animal
		Hawkweed = Orange hawkweed, Fox and cubs | daisy animal
		*Hawthorn blossom = Hawthorn, May blossom | woody state
		Heath = Erica | woody
		*Heather = Ling, Scotch heather | woody
		Hebe | woody
		Heliconia = Lobster claw, False bird of paradise | animal? bulb?
		Heliotrope | woody?
		*Hellebore = Christmas rose, Lenten rose
		Helleborine | bulb?
		Henbane | animal
		Hepatica = Liverwort, Liverleaf
		Herb Robert
		*Hibiscus = Rose mallow, Chinese hibiscus, Shoe flower | woody state
		Himalayan balsam
		Hogweed = Cow parsnip, Common hogweed | animal
		*Hollyhock = Alcea
		Honesty = Lunaria
		*Honeysuckle = Woodbine, Lonicera | woody? climb
		Honeywort = Cerinthe
		Hop = Hops | climb
		Horned poppy = Yellow horned poppy
		Horse chestnut blossom | woody animal
		Horsemint | animal
		Horseradish | animal
		Hosta = Plantain lily
		Hound's tongue | animal
		Houseleek
		Hoya = Wax plant | climb
		*Hyacinth = Dutch hyacinth | bulb
		*Hydrangea = Hortensia, Mophead hydrangea | woody climb?
		Hyssop | woody?
		Ice plant = Livingstone daisy, Mesembryanthemum
		Iceland poppy = Icelandic poppy
		*Impatiens = *Busy Lizzie, Balsam, Touch-me-not
		*Indian paintbrush = Castilleja, Paintbrush, Prairie fire | state
		Indigo = False indigo, Baptisia, Wild indigo
		*Iris = Flag iris, Bearded iris, German iris, Flag | bulb? state
		Ironweed | daisy
		Ivy = Ivy flower | climb woody?
		Ixia = Corn lily, Wand flower | bulb
		Ixora = Jungle geranium, Jungle flame | woody
		Jacaranda | woody
		Jack-go-to-bed-at-noon = Meadow salsify | daisy
		Jack-in-the-pulpit | bulb
		Jacob's ladder = Polemonium
		Jade vine | woody? climb
		*Japanese anemone = Japanese windflower
		Japanese honeysuckle | woody? climb
		Japanese iris
		*Jasmine = Jessamine, Common jasmine | woody? climb
		Jerusalem artichoke = Sunchoke | bulb daisy
		Jerusalem sage | woody?
		Joe-Pye weed | daisy
		Johnny jump up = Heartsease, Wild pansy, Love-in-idleness
		Kalanchoe = Flaming Katy
		*Kangaroo paw | animal
		Kerria = Japanese rose | woody
		Kidney vetch
		King protea | woody
		Kingcup = Marsh marigold
		Knapweed = Hardheads, Black knapweed | daisy
		Knautia
		Kniphofia = *Red hot poker, Torch lily, Tritoma
		Lady Banks' rose = Banksia rose, Banksian rose | woody climb
		Lady's bedstraw
		Lady's mantle = Alchemilla
		*Lady's slipper = Slipper orchid, Lady slipper, Lady slipper orchid, Moccasin flower, Showy lady's slipper, Pink lady's slipper | state
		Lady's tresses | bulb?
		Lamb's ear = Lamb's ears | animal
		*Lantana = Shrub verbena | woody
		*Larkspur | animal
		Lavatera = Tree mallow | woody?
		*Lavender = English lavender, French lavender | woody
		Lemon balm
		Lemon blossom | woody
		Leopard lily | bulb animal
		Leopard's bane = Doronicum | daisy animal?
		Lesser celandine = Pilewort, Fig buttercup | bulb?
		Leucadendron | woody
		Lewisia
		Ligularia | daisy
		*Lilac = Syringa, Common lilac, Purple lilac | woody state
		*Lily | bulb state?
		*Lily of the valley = Muguet | bulb?
		Linaria = Butter-and-eggs
		Lion's tail = Leonotis, Lion's ear | animal? woody?
		Lipstick plant
		Liriope = Lilyturf | bulb?
		Lisianthus = Eustoma, Prairie gentian
		Lizard orchid | bulb animal
		*Lobelia
		London pride
		Loosestrife = Yellow loosestrife, Gooseneck loosestrife | animal?
		Lords-and-ladies = Cuckoo pint, Wild arum | bulb animal?
		*Lotus = Sacred lotus, Lotus flower | bulb?
		Louisiana iris | state?
		*Love-in-a-mist = Nigella, Devil in the bush
		*Love-lies-bleeding = Amaranth, Amaranthus
		Lungwort = Pulmonaria
		*Lupine = Lupin, Wild lupine | state?
		Lychnis = Rose campion, Maltese cross
		Lycoris = Hurricane lily | bulb
		Madonna lily | bulb
		*Magnolia = Southern magnolia, Magnolia blossom, Star magnolia, Saucer magnolia | woody state
		Mahonia = Oregon grape, Oregon grape flower | woody state
		*Mallow = Common mallow, Malva
		Mandevilla = Dipladenia, Rocktrumpet | woody? climb
		*Marguerite = Marguerite daisy, Paris daisy | daisy woody?
		*Marigold = French marigold, African marigold, Tagetes | daisy
		Mariposa lily = Calochortus | bulb state?
		Marsh mallow
		Marsh orchid = Southern marsh orchid | bulb
		Martagon lily = Turk's cap lily, Turk's cap | bulb
		Matilija poppy = Fried egg flower | woody?
		May | woody
		Mayflower = Trailing arbutus | woody? state
		Mayweed | daisy
		Meadow foam = Poached egg plant
		Meadow rue
		Meadowsweet = Queen of the meadow
		Mexican sage | woody?
		Mexican sunflower = Tithonia | daisy
		Michaelmas daisy | daisy
		Mignonette
		Military orchid | bulb
		Milk thistle | daisy
		*Milkweed = Silkweed, Asclepias | state?
		Million bells = Calibrachoa
		Miltonia = Pansy orchid | bulb?
		*Mimosa = Silver wattle | woody
		Mint
		Mistletoe | woody? state?
		Mock orange = Philadelphus | woody state
		Monkey flower = Mimulus | animal? woody?
		Monkey orchid | bulb animal
		*Monkshood = Wolfsbane, Aconite, Aconitum | bulb? animal?
		Moon daisy = Moonpenny | daisy
		Moonflower | climb
		*Morning glory = Ipomoea | climb
		*Moth orchid | animal
		Mountain avens | woody?
		*Mountain laurel = Kalmia, Calico bush | woody state
		Mugwort | daisy
		Mullein = Verbascum, Great mullein, Aaron's rod
		Musk mallow
		Musk rose | woody climb?
		*Myrtle = Common myrtle | woody
		*Nasturtium = Indian cress | climb?
		Nemesia
		Nepeta
		Nerine = Guernsey lily, Bowden lily | bulb
		Nettle = Stinging nettle
		New Guinea impatiens
		Nicotiana = Tobacco flower, Flowering tobacco, Tobacco plant | woody?
		Night-blooming cereus = Queen of the night, Epiphyllum, Orchid cactus | climb?
		Night-blooming jasmine | woody
		Nightshade = Deadly nightshade, Belladonna | woody?
		Obedient plant
		Ohia lehua | woody
		*Oleander = Nerium | woody
		Oncidium = Dancing lady orchid | bulb?
		Opium poppy = Breadseed poppy
		*Orange blossom | woody state
		*Orchid | bulb?
		Orchid tree = Bauhinia | woody
		Oregano = Marjoram
		Oriental lily | bulb
		Oriental poppy
		Oxalis = Wood sorrel, Shamrock | bulb?
		*Oxeye daisy = Dog daisy | daisy animal
		Oxford ragwort | daisy
		Oxlip | animal
		Oxtongue = Bristly oxtongue | daisy animal
		Painted daisy = Pyrethrum | daisy
		*Pansy = Garden pansy
		*Paperwhite = Paperwhite narcissus | bulb
		Parrot tulip | bulb animal
		Parrot's beak = Lotus vine | animal? climb?
		Pasque flower = Pulsatilla, Prairie crocus | state
		*Passionflower = Passion vine, Passiflora, Maypop | climb state?
		*Peace lily = Spathiphyllum | bulb?
		*Peach blossom | woody state
		Peacock orchid = Acidanthera, Abyssinian gladiolus | bulb animal?
		Pear blossom | woody
		Pearl bush | woody
		Penstemon = Beardtongue
		Pentas = Egyptian starcluster | woody?
		*Peony = Paeony, Paeonia | bulb? woody? state
		*Periwinkle = Vinca, Myrtle vine, Creeping myrtle | animal?
		Persian buttercup = *Ranunculus | bulb
		*Petunia = Surfinia
		Phacelia = Scorpionweed | animal?
		Phalaenopsis
		Pheasant's eye = Adonis | bulb? animal?
		*Phlox = Garden phlox
		Pieris = Lily of the valley shrub, Andromeda | woody
		Pincushion flower = Scabious, *Scabiosa
		Pincushion protea = Leucospermum | woody
		Pineapple lily = Eucomis | bulb
		*Pink = Dianthus, Garden pink, Clove pink
		*Pitcher plant
		Plum blossom = Ume blossom | woody
		Plumbago = Leadwort, Cape leadwort | woody climb?
		*Poinsettia = Christmas flower, Christmas star | woody
		Polyanthus = Polyanthus primrose
		*Poppy = *Common poppy, Red poppy, Corn poppy, Field poppy, Flanders poppy, Remembrance poppy | state?
		Portulaca = Moss rose
		Prairie rose = Wild prairie rose | woody state
		Prairie smoke = Old man's whiskers
		Prickly poppy
		*Primrose = English primrose
		*Primula
		*Protea = Sugarbush | woody
		Purple loosestrife
		Purslane
		Pussy willow | woody animal
		Pussytoes | daisy animal
		Pyramidal orchid | bulb
		*Queen Anne's lace = Wild carrot, Bishop's lace
		Queen of the prairie
		Quince blossom = Flowering quince, Chaenomeles | woody
		Rafflesia = Corpse lily
		Ragged robin | animal
		Ragweed | daisy
		Ragwort = Tansy ragwort | daisy
		Rain lily = Zephyr lily, Fairy lily, Zephyranthes | bulb
		Rampion
		Ramsons = Wild garlic, Bear garlic, Bear's garlic, Ramson | bulb animal?
		Rapeseed flower = Canola flower, Rapeseed
		Rattlesnake master | animal
		Red campion
		Red clover | state
		Red valerian
		Regal lily | bulb
		*Rhododendron = Coast rhododendron, Pacific rhododendron | woody state
		Rock cress = Arabis
		*Rose = Garden rose, Hybrid tea rose | woody climb? state
		Rose of Sharon | woody state?
		Rosemary | woody
		Rugosa rose = Beach rose, Rugosa | woody
		Russian vine = Mile-a-minute, Silver lace vine | climb woody?
		Safflower | daisy
		Saffron crocus = Saffron | bulb
		Sagebrush | woody daisy state
		Saguaro blossom = Saguaro cactus blossom, Saguaro | state
		Sainfoin
		Salsify = Oyster plant, Vegetable oyster | daisy animal?
		*Salvia = *Sage, Scarlet sage | woody?
		Sampaguita = Arabian jasmine, Pikake | woody? climb
		Sandwort
		Santolina = Cotton lavender, Lavender cotton | woody? daisy
		Saxifrage = Saxifraga, Rockfoil
		Scarlet pimpernel = Pimpernel, Shepherd's weathervane
		Scilla = Squill, Siberian squill, Spring squill | bulb
		Sea aster | daisy
		Sea campion
		*Sea holly = Eryngium, Eryngo
		Sea lavender = *Statice, Limonium
		Sea pink = Thrift, Armeria, Sea thrift
		Sedum = Stonecrop
		Sego lily | bulb state
		Self-heal = Prunella, Heal-all
		Sensitive plant | woody?
		Shasta daisy | daisy
		Shirley poppy
		Shooting star = Dodecatheon
		Shrimp plant | woody animal
		Siberian iris
		Silk tree = Albizia | woody
		Skullcap
		Skunk cabbage = Swamp lantern | animal? bulb?
		Smoke bush = Smoke tree | woody
		Snail vine | climb animal
		Snakeroot = White snakeroot | daisy animal
		Snake's head fritillary = Snake's head, Checkered lily, Chequered lily | bulb animal?
		*Snapdragon = Antirrhinum | animal?
		Sneezeweed = Helenium | daisy
		Sneezewort | daisy
		Snow on the mountain
		Snowball bush = Viburnum, Guelder rose, Snowball viburnum, Snowball tree | woody
		*Snowdrop = Galanthus | bulb
		Snowflake = Leucojum, Summer snowflake, Spring snowflake | bulb
		Snow-in-summer
		Soapwort = Bouncing Bet
		Solomon's seal = Polygonatum
		Sow thistle | daisy animal
		Sparaxis = Harlequin flower | bulb
		Speedwell = Veronica, Germander speedwell
		*Spider lily = Red spider lily | bulb animal
		Spider orchid | bulb animal
		Spiderwort = Tradescantia | animal?
		Spirea = Spiraea | woody
		Spring beauty = Claytonia | bulb?
		Spring starflower = Ipheion | bulb
		Spurge = Euphorbia, Wood spurge | woody?
		Squirrel corn | bulb animal
		St. John's wort = Saint John's wort, Hypericum | woody?
		Star jasmine = Confederate jasmine | woody? climb
		*Star of Bethlehem = Ornithogalum | bulb
		*Stargazer lily = Stargazer | bulb
		Stephanotis = Madagascar jasmine, Bridal veil | woody? climb
		Sternbergia = Winter daffodil, Autumn daffodil | bulb
		Stitchwort = Greater stitchwort
		*Stock = Gillyflower, Night-scented stock
		Stokes' aster = Stokesia | daisy
		Storksbill | animal
		*Strawflower = Everlasting flower, Everlasting daisy, Everlasting, Paper daisy | daisy
		Strelitzia
		Striped squill = Puschkinia | bulb
		Sturt's desert pea
		Sturt's desert rose | woody
		Sulfur cosmos | daisy
		Sun rose = Helianthemum | woody
		*Sunflower = Common sunflower, Helianthus | daisy state
		Swamp milkweed | state?
		Swan River daisy = Brachyscome | daisy animal?
		Sweet cicely
		*Sweet pea | climb
		Sweet violet = English violet
		*Sweet William
		Sweet woodruff = Woodruff
		Sweetbriar = Eglantine, Eglantine rose | woody climb?
		Sweetshrub = Carolina allspice | woody
		Tansy | daisy
		Tasselflower | daisy
		*Tea rose | woody climb?
		Tea tree flower = Leptospermum, Manuka | woody
		Teasel
		*Thistle = Scotch thistle, Spear thistle, Bull thistle, Creeping thistle | daisy animal?
		Thyme | woody?
		Tiare flower = Tahitian gardenia, Tiare | woody
		Tibouchina = Glory bush, Princess flower | woody
		Tidy tips | daisy
		Tiger flower = Tigridia, Tiger iris, Mexican shell flower | bulb animal?
		*Tiger lily | bulb animal
		Toad lily = Tricyrtis | animal? bulb?
		Toadflax | animal
		Torch ginger
		Torenia = Wishbone flower, Bluewings
		Tormentil
		Traveler's joy = Old man's beard, Traveller's joy | woody? climb
		Tree peony | woody bulb? state?
		Trillium = Wakerobin | animal? bulb? state?
		Trumpet honeysuckle = Coral honeysuckle | woody? climb
		Trumpet lily | bulb
		Trumpet tree = Tabebuia | woody
		*Trumpet vine = Trumpet creeper, Campsis | woody? climb
		Tuberose | bulb
		*Tulip | bulb
		Turtlehead = Chelone | animal?
		Twinflower
		Valerian
		Vanda | climb?
		Vanilla orchid = Vanilla | climb
		*Venus flytrap | animal
		*Verbena = Vervain
		Vetch = Tufted vetch, Common vetch, Bird vetch, Cow vetch | climb animal?
		*Viola
		*Violet = Common violet, Wood violet, Wild violet | state
		Viper's bugloss = Echium, Blueweed | animal?
		Virginia bluebell = Virginia bluebells
		Voodoo lily = Dragon arum | bulb
		Wallflower = Erysimum
		Waratah | woody
		Water crowfoot | animal
		Water hyacinth
		*Water lily = Nymphaea | bulb?
		Water violet
		Watsonia = Bugle lily | bulb
		Waxflower = Geraldton wax | woody
		Weigela | woody
		Welsh poppy
		White campion
		Wild ginger
		Wild rose | woody climb? state
		Willowherb = Great willowherb
		Windflower = *Anemone, Poppy anemone | bulb?
		Winter aconite = Eranthis | bulb
		Winter jasmine | woody climb?
		Wintersweet | woody
		*Wisteria = Wistaria, *Chinese wisteria, Japanese wisteria | woody? climb
		*Witch hazel = Hamamelis | woody
		Woad
		Wood anemone
		Wormwood = Artemisia | daisy woody?
		Yarrow = Achillea, Milfoil | daisy
		Yellow archangel
		Yellow bells = Yellow elder, Tecoma | woody
		Yellow flag = Yellow iris, Yellow flag iris
		Yellow rattle = Hay rattle
		Yesterday, today and tomorrow = Brunfelsia | woody
		Ylang-ylang | woody
		Yucca = Adam's needle, Yucca flower | woody? state
		Zebra plant = Aphelandra | animal? woody?
		*Zinnia | daisy
	`,
	wrong: [
		{ say: ["Fern", "Boston fern", "Maidenhair fern", "Moss"], why: "That one never flowers." },
		{ say: ["Red rose", "White rose", "Pink rose", "Yellow rose", "Blue rose", "Black rose"], why: "Leave the color off. A rose is a rose." },
		{ say: ["Red tulip", "Yellow tulip", "Black tulip", "Pink tulip", "White lily"], why: "Leave the color off." },
		{ say: ["Mushroom", "Toadstool"], why: "That one is a fungus." },
		{ say: ["Sea anemone"], why: "A sea anemone is an animal." },
		{ say: ["Bouquet", "Petal", "Stem", "Bud", "Pollen", "Blossom", "Wildflower", "Bulb", "Corsage", "Posy", "Wreath"], why: "That isn't the name of a flower." },
	],
});
