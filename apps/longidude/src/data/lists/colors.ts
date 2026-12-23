import { list } from "../list.ts";

// "red", "green" and "blue" follow Wikipedia's "Shades of" pages. A color between two, such as teal or rust, is marked "?".
// Pinks and browns are not reds, and the ones near red are marked "?". "food", "gem" and "flower" go by what the name comes from, so "Olive green" counts as
// a food. A mix with orange or violet in its name, such as "Burnt orange", is marked "?" there.
export default list({
	id: "colors",
	one: "color",
	source: [
		"https://en.wikipedia.org/wiki/List_of_colors_(alphabetical)",
		"https://en.wikipedia.org/wiki/Shades_of_red",
		"https://en.wikipedia.org/wiki/Shades_of_green",
		"https://en.wikipedia.org/wiki/Shades_of_blue",
		"https://en.wikipedia.org/wiki/List_of_Crayola_crayon_colors",
		"https://www.w3.org/TR/css-color-4/#named-colors",
	],
	checked: "2026-12-22",
	facts: {
		red: { ask: "color that is a shade of red", miss: "That one isn't a red." },
		green: { ask: "color that is a shade of green", miss: "That one isn't a green." },
		blue: { ask: "color that is a shade of blue", miss: "That one isn't a blue." },
		food: { ask: "color named after a food or drink", miss: "That one isn't named after a food or drink." },
		gem: { ask: "color named after a gemstone, metal or rock", miss: "That one isn't named after a gemstone, metal or rock." },
		flower: { ask: "color named after a flower", miss: "That one isn't named after a flower." },
	},
	filler: ["color", "colour"],
	names: `
		*Red | red?
		Alizarin crimson = Alizarin | red
		Barn red | red
		*Blood red | red
		*Bright red | red
		Pastel red | red
		*Brick red = Brick | red
		*Burgundy | red food
		Bordeaux | red food
		Cadmium red | red gem
		Candy apple red = Candy red | red food
		Cardinal red = Cardinal | red
		Carmine | red
		*Cherry red = *Cherry | red food
		Chili red = Chilli red | red food
		Chinese red | red
		Claret | red food
		Coquelicot | red flower
		*Cranberry = Cranberry red | red food
		*Crimson = Crimson red | red
		*Dark red = Deep red | red
		English red | red
		Falu red = Falun red | red
		Fire brick | red
		*Fire engine red = Fire red | red
		Garnet | red gem
		Imperial red | red
		Royal red | red
		Indian red | red
		Lava = Lava red | red gem?
		Light red | red
		Lipstick red | red
		Lobster red = Lobster | red food
		Madder = Rose madder, Madder lake | red flower?
		*Maroon | red
		Marsala | red food
		Merlot | red food
		Neon red | red
		Oxblood | red
		Paprika | red food
		Persian red | red
		Pillar box red = Post box red | red
		Pomegranate | red food
		Poppy = Poppy red | red flower
		Radical red | red
		Rose red | red flower
		Ferrari red = Rosso corsa | red
		*Ruby red = *Ruby | red gem
		Sangria | red food
		*Scarlet = Scarlet red | red
		*Strawberry = Strawberry red | red food
		*Tomato red = *Tomato | red food
		Turkey red | red
		Tuscan red | red
		Venetian red | red
		*Vermilion = Vermillion | red
		Cinnabar | red gem?
		Carnelian = Cornelian | red gem
		Jasper | red gem
		*Wine red = Wine, Wine color | red food
		Rosewood | red?
		Redwood | red?
		Red ochre = Red ocher | red gem?
		Red-brown = Reddish brown | red?
		Orange-red = Red-orange, Reddish orange | red? food?
		Red-violet = Violet-red | red? flower?
		Red-purple = Purple-red | red?
		Cerise = Cerise pink | red? food
		Raspberry = Raspberry red | red? food
		Amaranth = Amaranth red | red? flower
		Rust = Rust red, Rusty red, Rust brown, Rust orange | red?
		Persimmon | red? food
		Coral red | red gem?

		*Pink | red? flower?
		*Hot pink
		*Baby pink
		*Light pink
		Dark pink
		Candy pink | food
		Soft pink
		Raspberry pink | red? food
		Lavender pink | flower
		Pale pink
		Pastel pink
		Bright pink
		Neon pink
		Deep pink
		*Rose = Rose color | red? flower
		Rose pink | flower
		*Salmon pink = *Salmon | red? food
		Light salmon | food
		Dark salmon | red? food
		*Coral = Coral pink | red? gem?
		Light coral | red? gem?
		Living coral | gem?
		*Bubblegum pink = *Bubblegum | food
		Barbie pink
		Blush pink = Blush
		Carnation pink = Carnation | flower
		Cherry blossom pink = Cherry blossom, Sakura, Sakura pink | flower
		Cotton candy = Candy floss | food
		Flamingo pink = Flamingo, Pink flamingo
		*Fuchsia = Fuchsia pink, Hot fuchsia | flower
		*Magenta | red?
		Dark magenta
		Hot magenta
		Viva magenta | red?
		Shocking pink
		Millennial pink
		Dusty pink
		Dusty rose = Dusky rose | red? flower
		Dusky pink
		Old rose | red? flower
		Tea rose | red? flower
		Misty rose | red? flower
		Rose quartz | gem
		Nadeshiko | flower
		Peony = Peony pink | flower
		Hibiscus | flower
		Geranium | red? flower
		Cyclamen | flower
		Camellia | flower
		*Watermelon = Watermelon pink, Watermelon red | red? food
		Wild watermelon | red? food
		Wild strawberry | red? food
		Shrimp = Shrimp pink, Prawn | food
		Rhubarb | red? food
		Grapefruit = Pink grapefruit | food
		Tickle me pink
		Piggy pink
		Pink lemonade | food
		Pink sherbet | food
		Baker-Miller pink
		Mexican pink = Rosa mexicano
		Thulian pink
		Mountbatten pink
		Tango pink
		Champagne pink | food
		Razzmatazz | red?
		Razzle dazzle rose | flower
		Jazzberry jam | food
		Mauvelous
		Dark coral | red? gem?
		Coral orange | gem?
		Puce | red?
		Pale violet red | red? flower?
		Medium violet red | red? flower?
		Lavender blush | flower

		*Orange | food
		*Dark orange | food?
		Light orange | food?
		Bright orange | food?
		Neon orange = Fluorescent orange | food?
		Pastel orange | food?
		*Burnt orange | food?
		Blood orange | red? food
		Safety orange = Hunter orange, Blaze orange, Hi-vis orange | food?
		International orange | food?
		Outrageous orange | food?
		Princeton orange | food?
		Cadmium orange | food? gem
		Orange peel | food
		Sunset orange = Sunset | food?
		Yellow-orange = Orange-yellow | food?
		Atomic tangerine | food
		*Tangerine | food
		Mandarin orange = Mandarin, Clementine, Satsuma | food
		*Apricot | food
		*Peach | food
		Peach puff | food
		Peach fuzz | food
		*Pumpkin orange = Pumpkin | food
		*Carrot orange = Carrot | food
		Neon carrot | food
		Cantaloupe = Melon | food
		Papaya = Papaya orange | food
		Papaya whip | food
		*Mango | food
		Mango tango | food
		Nectarine | food
		Macaroni and cheese = Mac and cheese | food
		Marmalade | food
		Sweet potato | food
		*Amber | gem
		Fire orange = Flame, Flame orange
		Tiger orange = Tiger
		Vivid tangerine | food
		Bittersweet | food? flower?
		*Terracotta | red?
		Tiger's eye | gem
		Tangelo | food
		Titian = Titian red | red?

		*Yellow
		*Light yellow = Pale yellow
		Dark yellow
		Acid yellow
		Royal yellow
		*Bright yellow
		*Neon yellow = Fluorescent yellow
		Pastel yellow
		Golden yellow | gem?
		*Lemon yellow = *Lemon | food
		Lemon chiffon | food
		Laser lemon | food
		*Canary yellow = Canary
		*Mustard yellow = *Mustard | food
		Banana yellow = Banana | food
		Banana mania | food
		Butter yellow = Butter | food
		Buttercream | food
		Buttercup = Buttercup yellow | flower
		Buttermilk | food
		Cadmium yellow | gem
		Chrome yellow | gem
		Citrine | gem
		Citron | food
		Corn yellow = Corn, Maize, Sweetcorn | food
		Cornsilk | food?
		Custard = Custard yellow | food
		*Daffodil yellow = *Daffodil | flower
		Dandelion = Dandelion yellow | flower
		Flax | flower?
		Gamboge
		*Gold = *Golden | gem
		Old gold | gem
		Pale gold = Light gold | gem
		Dark gold | gem
		White gold | gem
		*Rose gold | gem flower?
		Vegas gold | gem
		Harvest gold | gem
		Metallic gold | gem
		Goldenrod | flower
		Dark goldenrod | flower
		Pale goldenrod | flower
		Light goldenrod yellow = Light goldenrod | flower
		*Honey = Honey yellow | food
		Indian yellow
		Imperial yellow
		Jasmine | flower
		Jonquil | flower
		Marigold | flower
		Mimosa = Mimosa yellow | food? flower
		Mellow yellow
		Unmellow yellow
		Mikado yellow
		Naples yellow
		Primrose = Primrose yellow | flower
		*Saffron = Saffron yellow | food flower?
		School bus yellow
		Safety yellow = Hi-vis yellow, High-vis yellow
		Straw = Straw yellow
		Sulfur yellow = Sulphur yellow, Sulfur, Sulphur | gem?
		Sunflower yellow = Sunflower | flower
		Sunshine yellow = Sunshine
		Sunglow
		Topaz | gem
		Curry yellow = Curry | food
		Turmeric | food
		Pineapple = Pineapple yellow | food
		Egg yolk yellow = Egg yolk, Yolk yellow | food
		Yellow ochre = Yellow ocher | gem?
		*Ochre = Ocher | gem?
		*Blonde = Blond
		Platinum blonde = Platinum blond | gem
		Strawberry blonde = Strawberry blond | food
		Dirty blonde = Dirty blond
		Xanthic = Xanthous

		*Green | green?
		*Light green | green
		*Dark green = Deep green | green
		*Bright green | green
		Pale green | green
		*Neon green = Fluorescent green, Highlighter green | green
		Pastel green | green
		Acid green = Toxic green | green
		*Apple green | green food
		Granny Smith apple = Granny Smith | green food
		*Army green = Military green | green
		Artichoke green = Artichoke | green food
		Asparagus = Asparagus green | green food
		*Avocado green = *Avocado | green food
		Bamboo green = Bamboo | green
		Basil green = Basil | green food
		*Bottle green | green
		Brat green | green
		*British racing green = Racing green | green
		Brunswick green | green
		Cactus green = Cactus | green
		Cadmium green | green gem
		Caribbean green | green blue?
		Celadon = Celadon green | green
		Celery = Celery green | green food
		*Chartreuse | green? food
		Chrome green | green gem
		Clover = Clover green | green flower?
		Cucumber = Cucumber green | green food
		Dark olive green | green food
		Dark sea green | green
		Electric green | green
		Electric lime | green food
		*Emerald green = *Emerald | green gem
		Eucalyptus | green
		Fern green = Fern | green
		*Forest green | green
		*Grass green = Grass | green
		Gray-green = Grey-green, Green-gray, Green-grey | green?
		Greenery | green
		Harlequin | green
		Hooker's green | green
		*Hunter green | green
		Inchworm | green
		*Jade green = *Jade | green gem
		Jungle green | green
		*Kelly green | green
		Khaki green = Olive khaki | green
		Kiwi = Kiwi green | green food
		Lawn green | green
		Leaf green | green
		Lettuce green | green food
		*Lime green = *Lime | green food
		Lincoln green | green
		Magic mint | green food
		Malachite = Malachite green | green gem
		Medium sea green | green
		Medium spring green | green
		Midnight green = Eagle green | green
		*Mint green = *Mint | green food
		Mint cream | green? food
		*Moss green = Moss | green
		Mountain meadow | green
		Myrtle green = Myrtle | green flower?
		Nile green = Eau de nil | green
		*Olive green = *Olive | green food
		Olive drab | green food
		Paris green | green
		Parrot green | green
		*Pea green = Pea soup green | green food
		Pear = Pear green | green food
		Peridot | green gem
		Persian green | green
		Phthalo green = Phthalocyanine green | green
		Pickle green = Pickle | green food
		Pine green = Pine | green
		*Pistachio = Pistachio green | green food
		Reseda green = Reseda | green flower?
		Rifle green | green
		*Sage green = *Sage | green food?
		Sap green | green
		Screamin' green = Screaming green | green
		*Sea green | green
		*Seafoam green = *Seafoam | green
		Light sea green | green blue?
		Shamrock green = Shamrock | green
		Slime green | green
		Smaragdine | green gem?
		Spring green | green
		Dark spring green | green
		Olivine | green gem
		Erin | green
		India green | green
		Pakistan green | green
		Spring bud | green
		Spruce green = Spruce | green
		Spearmint | green food
		Tea green | green food
		Matcha = Matcha green | green food
		Verdigris | green? blue? gem?
		Viridian | green
		Wasabi = Wasabi green | green food
		Yellow-green = Green-yellow | green?
		Xanadu | green?
		Bile green | green
		Snot green | green
		Bogey green | green
		Swamp green | green
		Seaweed green = Seaweed | green food?

		*Teal = Teal green, Teal blue | green? blue?
		*Turquoise = Turquoise blue, Turquoise green | green? blue? gem
		Dark turquoise | green? blue? gem
		Medium turquoise | green? blue? gem
		Dark teal = Deep teal | green? blue?
		Light teal | green? blue?
		Light turquoise | green? blue? gem
		Pale turquoise | green? blue? gem
		*Aqua = Aqua blue, Aqua green | green? blue?
		*Aquamarine | green? blue? gem
		Medium aquamarine | green? blue? gem
		*Cyan | green? blue?
		Dark cyan | green? blue?
		Light cyan | blue?
		Blue-green = Green-blue, Bluish green, Greenish blue | green? blue?
		Peacock blue = Peacock, Peacock green | green? blue
		Petrol blue = Petrol | green? blue
		Tiffany blue | green? blue
		*Duck egg blue = Duck egg | green? blue food?
		Robin's egg blue = Robin egg blue, Robin's egg | green? blue
		Cambridge blue | green? blue?
		Eton blue | green? blue?
		Olo | green? blue?

		*Blue | blue?
		*Light blue | blue
		*Dark blue = Deep blue | blue
		Medium blue | blue
		*Bright blue | blue
		Pale blue | blue
		Pastel blue | blue
		Neon blue = Fluorescent blue | blue
		*Baby blue | blue
		*Navy blue = *Navy | blue
		*Royal blue | blue
		*Sky blue | blue
		Light sky blue | blue
		*Deep sky blue | blue
		Air Force blue = ~RAF blue | blue
		Air superiority blue | blue
		Alice blue | blue
		*Azure = Azure blue | blue
		Blizzard blue | blue
		Bluebell = Bluebell blue | blue flower
		Bluetiful | blue
		*Blueberry = Blueberry blue | blue food
		Bleu de France | blue
		Bondi blue | blue
		Cadet blue | blue
		Caribbean blue | blue
		Carolina blue | blue
		Celeste | blue
		*Cerulean = Cerulean blue | blue
		Classic blue | blue
		*Cobalt blue = *Cobalt | blue gem
		Columbia blue | blue
		*Cornflower blue = *Cornflower | blue flower
		Dark slate blue | blue gem
		Delft blue | blue
		Denim blue = Denim, Jeans blue | blue
		Dodger blue | blue
		Duke blue | blue
		Dusty blue = Dusky blue | blue
		Bice = Bice blue | green? blue
		Capri = Capri blue | blue
		Haint blue | blue
		Horizon blue | blue
		Picton blue | blue
		Process blue | blue
		St. Patrick's blue = Saint Patrick's blue | blue
		United Nations blue = ~UN blue | blue
		Vista blue | blue
		Egyptian blue | blue
		*Electric blue | blue
		Forget-me-not blue = Forget-me-not | blue flower
		French blue | blue
		Gentian blue = Gentian | blue flower
		Hague blue | blue
		Hyacinth blue = Hyacinth | blue flower
		*Ice blue = Icy blue | blue
		*Indigo = Indigo blue | blue?
		International Klein blue = Klein blue, ~IKB | blue
		Lapis lazuli = Lapis, Lapis blue | blue gem
		Light steel blue | blue gem
		Majorelle blue | blue
		Maya blue | blue
		Mazarine = Mazarine blue | blue
		Medium slate blue | blue gem
		*Midnight blue = Midnight | blue
		Non-photo blue | blue
		*Ocean blue | blue
		Sea blue = Marine blue, Marine | blue
		Oxford blue | blue
		Pacific blue | blue
		Persian blue | blue
		Phthalo blue = Phthalocyanine blue | blue
		*Powder blue | blue
		Prussian blue = Berlin blue | blue
		*Sapphire blue = *Sapphire | blue gem
		Slate blue | blue gem
		Smalt | blue
		Space cadet | blue
		Steel blue | blue gem
		Tanzanite | blue? gem
		True blue | blue
		*Ultramarine = Ultramarine blue | blue
		Wedgwood blue | blue
		Wild blue yonder | blue
		Woad | blue
		Yale blue | blue
		YInMn blue | blue gem?
		Zaffre = Zaffer | blue gem?
		Glaucous | blue?
		*Blue-gray = Blue-grey, Gray-blue, Grey-blue | blue?
		Storm blue | blue
		Arctic blue | blue
		Glacier blue | blue
		Dark navy = Dark navy blue | blue
		*Periwinkle = Periwinkle blue | blue? flower
		Very peri | blue? flower
		Lavender blue | blue? flower
		Iris | blue? flower
		Blue-violet = Violet-blue | blue? flower?
		Blue-purple = Purple-blue | blue?
		Blurple | blue?

		*Purple
		*Light purple = Pale purple
		*Dark purple = Deep purple
		Medium purple
		Bright purple
		Neon purple
		Pastel purple
		Royal purple
		Electric purple
		Tyrian purple = Imperial purple
		Rebecca purple
		Amethyst | gem
		*Eggplant = *Aubergine | food
		African violet | flower
		Byzantium
		Byzantine
		Dark orchid | flower
		Dark violet = Deep violet | flower?
		Light lavender = Pale lavender | flower
		Dark lavender = Deep lavender | flower
		Light violet = Pale violet | flower?
		Lavender gray = Lavender grey | flower
		*Grape = Grape purple | food
		Heather | flower
		Heliotrope | flower
		*Lavender = Lavender purple | food? flower
		*Lilac | flower
		*Mauve | flower?
		Medium orchid | flower
		*Mulberry | red? food
		*Orchid | flower
		Petunia | flower
		Phlox | flower
		*Plum | food
		Fig | food
		Prune | food
		Beetroot = Beet, Beet red | red? food
		Blackberry | food
		Blackcurrant | food
		Damson | food
		Acai | food
		Pansy purple = Pansy | flower
		Purple Heart
		Purple mountains majesty = Purple mountain majesty
		Purple pizzazz
		Pink-purple = Purple-pink, Pinkish purple
		Thistle | flower
		Ube | food
		Ultra violet | flower?
		*Violet | flower
		Wisteria | flower
		Electric indigo
		Electric violet | flower?
		Crocus | flower
		Verbena | flower
		Fandango
		Eminence
		Caput mortuum | red?

		*Brown
		*Light brown
		*Dark brown
		*Almond | food
		Auburn | red?
		Bay
		Beaver
		Biscuit | food
		Bistre = Bister
		Bole | red?
		*Bronze | gem
		Antique bronze | gem
		*Brass | gem
		Antique brass | gem
		Brown sugar | food
		Brunette
		Burlywood
		*Burnt sienna | red?
		Burnt umber
		Cacao | food
		*Camel = Camel brown
		Cappuccino | food
		*Caramel = Caramel brown | food
		Cayenne | red food
		Cedar
		*Chestnut brown = *Chestnut | red? food
		*Chocolate brown = *Chocolate | food
		Dark chocolate | food
		Milk chocolate | food
		*Cinnamon | food
		Cocoa brown = Cocoa | food
		*Coffee brown = *Coffee | food
		Café au lait | food
		*Espresso | food
		Latte | food
		*Mocha | food
		Mocha mousse | food
		*Copper = Copper brown | red? gem
		Copper red | red? gem
		Cordovan | red?
		Coyote brown = Coyote
		Desert sand
		Dun
		Earth brown = Earth
		Fallow
		Fawn
		Fulvous
		Fuzzy Wuzzy | red?
		*Ginger | food
		Gingerbread | food
		Golden brown | gem?
		Hazel
		Hazelnut | food
		Henna | red?
		*Khaki | green?
		Dark khaki | green?
		Kobicha
		Leather brown = Leather
		Liver | food?
		Mahogany | red?
		Moccasin
		Mud brown = Mud
		*Mushroom | food
		Olive brown | green? food
		Yellow-brown = Yellowish brown
		Orange-brown | food?
		Nutmeg | food
		Oak
		Palomino
		Peanut butter | food
		Pecan | food
		Peru
		Rosy brown | flower?
		Raw sienna
		Raw umber
		Rufous | red?
		Russet = Russet brown | red?
		Saddle brown
		Sandy brown
		Seal brown
		*Sepia
		*Sienna | red?
		Sinopia | red?
		Sorrel | red?
		Suede
		*Tan
		Light tan
		Dark tan
		Clay | gem?
		Teak
		Tawny = Tenné
		*Taupe
		Toast | food
		Toffee | food
		Truffle | food
		Butterscotch | food
		Tumbleweed
		Umber
		Van Dyke brown = Vandyke
		Walnut = Walnut brown | food
		Wenge
		Whiskey = Whisky | food

		*White
		*Off-white
		Alabaster | gem
		Antique white
		Baby powder
		*Beige
		Light beige
		Dark beige
		Bisque | food?
		Blanched almond | food
		Bone white = Bone
		Brilliant white = Bright white, Pure white
		Buff
		*Champagne | food
		Chalk white = Chalk | gem
		Chiffon
		Cloud dancer
		*Coconut | food
		Cosmic latte | food
		*Cream | food
		Clotted cream | food
		Double cream | food
		Ecru
		*Eggshell = Eggshell white | food?
		Eggnog | food
		Floral white | flower?
		Ghost white
		Honeydew = Honeydew green | green? food
		Isabelline
		*Ivory = Ivory white
		Lily white = Lily | flower
		Linen
		Magnolia | flower
		Marble | gem
		Milk white = Milk, Milky white | food
		Navajo white
		*Nude = Flesh, Flesh tone, Skin tone, Skin
		Oatmeal = Oat | food
		Old lace
		Opal | gem
		Oyster = Oyster white | food
		Parchment
		*Pearl white = *Pearl | gem
		Porcelain
		Putty
		Rice white | food
		*Sand | gem?
		Seashell = Shell white
		Sesame | food
		*Snow white = *Snow
		Stone | gem?
		Titanium white | gem
		*Vanilla = French vanilla | food
		*Wheat | food
		White smoke
		Winter white
		Zinc white | gem

		*Black
		Black olive | food
		Blue-black
		Coal black = Coal | gem?
		*Ebony = Ebony black
		Eerie black
		Eigengrau
		Ink black = Ink
		Ivory black
		*Jet black = Jet | gem
		Lamp black
		Licorice = Liquorice | food
		Matte black = Matt black
		*Midnight black
		Obsidian = Obsidian black | gem
		Off-black
		Onyx = Onyx black | gem
		Outer space
		Pitch black
		Raisin = Raisin black | food
		Raven = Raven black
		Rich black
		Sable
		Soot black = Soot
		Vantablack
		Black pearl | gem

		*Gray = *Grey
		*Light gray = *Light grey, Pale gray, Pale grey
		*Dark gray = *Dark grey, Deep gray, Deep grey
		Dim gray = Dim grey
		Medium gray = Medium grey, Mid gray, Mid grey
		Ash gray = Ash, Ash grey
		Battleship gray = Battleship grey
		Cadet gray = Cadet grey
		*Charcoal gray = *Charcoal, *Charcoal grey, Charcoal black
		Concrete gray = Concrete, Concrete grey
		Cool gray = Cool grey
		Warm gray = Warm grey
		Davy's gray = Davy's grey
		Dove gray = Dove, Dove grey
		Elephant's breath
		Elephant gray = Elephant grey
		Feldgrau = Field gray, Field grey | green?
		Flint gray = Flint, Flint grey | gem
		Gainsboro
		Granite gray = Granite, Granite grey | gem
		Graphite gray = Graphite, Graphite grey | gem
		Greige
		Gunmetal gray = Gunmetal, Gunmetal grey | gem
		Iron gray = Iron, Iron grey | gem
		Lead gray = Lead, Lead grey | gem
		Manatee
		Moonstone | gem
		Storm gray = Storm grey, Stormy gray, Stormy grey
		Cement gray = Cement, Cement grey
		Mouse gray = Mouse, Mouse grey
		Nardo gray = Nardo grey
		Nickel | gem
		Payne's gray = Payne's grey
		Pewter | gem
		*Platinum | gem
		Quicksilver | gem
		*Silver = Silver gray, Silver grey | gem
		Chrome | gem
		*Titanium | gem
		*Slate gray = *Slate, *Slate grey | gem
		Dark slate gray = Dark slate grey | gem
		Light slate gray = Light slate grey | gem
		Smoke = Smoke gray, Smoke grey, Smoky gray, Smoky grey
		Steel gray = Steel, Steel grey | gem
		Timberwolf
		Taupe gray = Taupe grey
		Zinc = Zinc gray, Zinc grey | gem
	`,
	wrong: [
		{ say: ["Rainbow", "Multicolored", "Multicoloured", "Multicolor", "Tie-dye", "Technicolor", "Iridescent"], why: "That's many colors at once. Name one." },
		{ say: ["Clear", "Transparent", "Colorless", "Colourless", "See-through"], why: "That means having no color." },
		{ say: ["Light", "Dark", "Pale", "Bright", "Pastel", "Neon", "Fluorescent", "Metallic", "Matte", "Glossy"], why: "That describes a color. Name one." },
		{ say: ["Stripes", "Striped", "Polka dot", "Tartan", "Plaid", "Camouflage", "Camo", "Checkered", "Leopard print"], why: "That's a pattern, not a color." },
		{ say: ["Wood", "Leaf", "Sea", "Water", "Fire", "Paint", "Crayon"], why: "That's a thing, not a color." },
		{ say: ["Infrared", "Microwave", "X-ray"], why: "Nobody can see that one, so it isn't a color." },
		{ say: ["Primary color", "Secondary color", "Warm color", "Cool color"], why: "That's a whole group of colors. Name one." },
	],
});
