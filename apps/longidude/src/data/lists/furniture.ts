import { list } from "../list.ts";

// "sit", "sleep" and "keep" go by what the piece is made for. One that is sometimes used that way, such as a couch for
// sleeping on, is marked "?". "table" takes in desks and counters with a table's flat top.
// "keep" is about putting things away. A stand that only holds something up, such as a TV stand, is marked "?".
// Lamps, mirrors and screens are on the list without a star, since people disagree about whether they are furniture.
export default list({
	id: "furniture",
	one: "piece of furniture",
	source: [
		"https://en.wikipedia.org/wiki/List_of_furniture_types",
		"https://en.wikipedia.org/wiki/List_of_chairs",
		"https://en.wikipedia.org/wiki/Table_(furniture)",
		"https://en.wikipedia.org/wiki/Bed",
	],
	checked: "2026-12-22",
	facts: {
		sit: { ask: "piece of furniture made for sitting on", miss: "That one isn't made for sitting on." },
		sleep: { ask: "piece of furniture made for sleeping on", miss: "That one isn't made for sleeping on." },
		keep: { ask: "piece of furniture used for storage", miss: "That one isn't used for storage." },
		table: { ask: "piece of furniture that is a table or a desk", miss: "That one isn't a table or a desk." },
		child: { ask: "piece of furniture made for a baby or a child", miss: "That one isn't made for a baby or a child." },
	},
	names: `
		*Chair | sit
		*Armchair = Sofa chair | sit
		*Rocking chair = Rocker | sit
		*Recliner = Reclining chair, Reclining armchair, La-Z-Boy | sit
		*Office chair = Desk chair, Computer chair, Task chair | sit
		*Swivel chair = Revolving chair | sit
		*Dining chair = *Dining room chair, Kitchen chair | sit
		*Folding chair = Fold-up chair | sit
		*Bean bag = *Bean bag chair | sit
		*Deck chair | sit
		*Lawn chair = Garden chair, Patio chair | sit
		Beach chair | sit
		*Camping chair = Camp chair | sit
		*Gaming chair = Gamer chair | sit
		*High chair | sit child
		*Booster seat = Booster chair | sit child
		Easy chair | sit
		*Lounge chair = Club chair | sit
		Accent chair | sit
		Adirondack chair = Muskoka chair | sit
		Wingback chair = Wing chair, Wingback | sit
		Windsor chair | sit
		Side chair | sit
		Slipper chair | sit
		Corner chair | sit
		Barrel chair = Tub chair | sit
		Bucket chair | sit
		Egg chair | sit
		Ball chair | sit
		Bubble chair | sit
		Butterfly chair | sit
		Papasan chair = Papasan, Moon chair | sit
		Peacock chair | sit
		Tulip chair | sit
		Eames chair = Eames lounge chair | sit
		Barcelona chair | sit
		Wassily chair | sit
		Wishbone chair | sit
		Panton chair | sit
		Morris chair | sit
		Bergère = Bergere chair | sit
		Fauteuil | sit
		Ladder-back chair = Ladderback | sit
		Captain's chair | sit
		Carver chair = Carver | sit
		Parsons chair | sit
		Cantilever chair | sit
		Director's chair | sit
		Stacking chair = Stackable chair | sit
		Plastic chair = Monobloc chair, Monobloc | sit
		*Wicker chair = Cane chair, Rattan chair, Basket chair | sit
		Hanging chair = Swing chair, Hammock chair | sit
		Massage chair | sit
		Lift chair = Riser recliner | sit
		Kneeling chair | sit
		Saddle chair | sit
		Nursing chair = Nursery chair | sit
		Glider = Glider chair | sit
		Barber chair = Barber's chair | sit
		Dentist's chair = Dental chair, Dentist chair | sit
		Shower chair = Shower stool, Shower seat, Bath seat | sit
		Commode chair | sit
		Potty chair = Potty | sit child
		*Electric chair | sit
		Wheelchair | sit
		Sedan chair | sit
		*Throne | sit
		*Kids' chair = *Child's chair, *Children's chair, Toddler chair | sit child
		Inflatable chair | sit
		Reading chair | sit
		Vanity chair = Vanity stool, Dressing table stool | sit
		Saucer chair | sit
		Zaisu = Floor chair | sit
		Porter's chair | sit
		*Stool | sit
		*Bar stool = Counter stool, Breakfast stool, Bar chair | sit
		*Footstool = Footrest | sit?
		*Step stool = Kitchen steps | sit? child?
		Piano stool = Piano bench | sit
		Milking stool | sit
		Three-legged stool | sit
		Camp stool = Folding stool | sit
		*Ottoman | sit? keep?
		Storage ottoman | sit? keep
		*Pouf = *Pouffe, Hassock | sit
		Tuffet | sit
		Floor cushion | sit
		*Bench | sit
		*Park bench | sit
		*Garden bench = Outdoor bench | sit
		Storage bench | sit keep
		Window seat = Window bench | sit
		Hall bench = Entryway bench, Shoe bench | sit keep?
		Dining bench | sit
		Bedroom bench | sit
		Banquette = Breakfast nook, Booth | sit
		Church pew = *Pew | sit
		Settle | sit keep?
		Monks bench | sit keep? table?
		Bleachers | sit
		Weight bench = Workout bench | sit?
		Swing seat = Swing, Porch swing, Garden swing, Swing bench | sit
		Baby swing | sit child
		Baby bouncer = Bouncy chair, Bouncer, Baby rocker | sit child
		Rocking horse | sit child
		*Couch = *Sofa, *Settee | sit sleep?
		*Loveseat = Two-seater sofa, Two-seater | sit
		*Leather sofa = Leather couch | sit sleep?
		*Leather chair = *Leather armchair | sit
		Wooden chair = Wood chair | sit
		Metal chair | sit
		Three-seater sofa = Three-seater | sit sleep?
		*Sectional sofa = Sectional, Sectional couch, Corner sofa, L-shaped sofa, Corner couch, Modular sofa | sit sleep?
		*Sofa bed = Sleeper sofa, Pull-out bed, Pull-out couch, Couch bed, Hide-a-bed, Pull-out sofa, Convertible sofa, Click-clack | sit sleep
		*Futon | sit sleep
		Chesterfield = Chesterfield sofa | sit sleep?
		Davenport | sit? keep? table?
		*Chaise longue = *Chaise lounge, *Chaise | sit sleep?
		*Sun lounger = Lounger, Sunbed, Patio lounger, Pool lounger | sit sleep?
		Divan | sit? sleep keep?
		Daybed | sit sleep
		Fainting couch | sit sleep?
		Canapé | sit
		Reclining sofa = Recliner sofa | sit sleep?
		Garden sofa = Outdoor sofa, Patio sofa | sit
		Love chair = Snuggle chair, Cuddle chair | sit
		Tête-à-tête = Courting bench, Conversation seat | sit
		Gossip bench = Telephone seat, Telephone bench, Telephone table | sit table?

		*Bed | sleep
		*Single bed = *Twin bed, Twin-size bed | sleep
		*Double bed = Full bed, Full-size bed | sleep
		*Queen bed = *Queen-size bed, Queen-sized bed | sleep
		*King bed = *King-size bed, King-sized bed | sleep
		Super king bed = Super king-size bed, California king, California king bed | sleep
		Three-quarter bed = Small double bed | sleep
		*Bunk bed = Bunk | sleep child?
		*Loft bed = Cabin bed, High sleeper, Mid sleeper | sleep child?
		Trundle bed = Truckle bed, Trundle | sleep child?
		Captain's bed | sleep keep
		Storage bed = Ottoman bed | sleep keep
		*Four-poster bed = *Four-poster | sleep
		Canopy bed | sleep
		Sleigh bed | sleep
		Platform bed | sleep
		Panel bed | sleep
		Divan bed | sleep keep?
		Box bed | sleep
		Murphy bed = Wall bed, Fold-down bed, Pull-down bed | sleep
		*Waterbed | sleep
		*Air bed = *Air mattress, Blow-up bed, Inflatable bed, Inflatable mattress, Blow-up mattress | sleep
		*Camp bed = *Camping cot, Folding bed, Army cot, Rollaway bed | sleep
		Guest bed = Spare bed, Z-bed | sleep
		Hospital bed | sleep
		Adjustable bed = Electric bed | sleep
		Heart-shaped bed | sleep
		Bed frame = Bedstead | sleep
		Brass bed | sleep
		Iron bed = Metal bed | sleep
		Slat bed = Slatted bed | sleep
		Upholstered bed | sleep
		Charpoy | sleep
		*Mattress | sleep
		*Box spring | sleep?
		Headboard
		Footboard
		*Hammock | sit? sleep
		*Crib = *Cot, Baby bed, Baby crib, Baby cot, Infant bed | sleep child
		Cot bed | sleep child
		*Cradle = Rocking cradle | sleep child
		*Bassinet = Baby basket | sleep child
		Moses basket | sleep child
		Bedside crib = Co-sleeper, Bedside sleeper, Next-to-me crib, Bedside cot | sleep child
		*Toddler bed = Junior bed | sleep child
		*Kids' bed = *Child's bed, *Children's bed | sleep child
		Car bed = Race car bed | sleep child
		Travel cot = Travel crib, Pack 'n Play | sleep child
		*Playpen | sleep? child
		Dog bed = Cat bed, Pet bed | sleep?
		Cat tree = Cat tower, Scratching post
		Massage table = Massage bed | table
		Examination table = Exam table | table

		*Table | table
		*Dining table = *Dining room table, Dinner table | table
		*Kitchen table | table
		*Coffee table = Cocktail table | table
		*Side table = *End table, Occasional table | table
		Lamp table | table
		Accent table | table
		*Bedside table = *Nightstand, Night table, Bedside cabinet, Bedside stand | table keep
		Console table = Console, Sofa table, Entry table, Hall table, Entryway table | table
		*Folding table = Fold-up table, Card table | table
		*Picnic table = Picnic bench | table sit?
		Patio table = *Garden table, Outdoor table | table
		*Dressing table = Vanity table, *Vanity, Makeup table, Makeup vanity | table keep?
		*Changing table = *Baby changing table, Diaper table | table child keep?
		*Kids' table = *Children's table, Child's table | table child
		High table = Pub table, Bar table | table
		Bistro table | table
		Round table | table
		Glass table | table
		Extending table = Extension table, Expanding table, Extendable table | table
		Drop-leaf table = Gateleg table, Pembroke table | table
		Trestle table | table
		Drum table | table
		Parsons table | table
		Refectory table | table
		Farmhouse table | table
		Pedestal table | table
		Nest of tables = Nesting tables | table
		TV tray table = TV tray, Tray table, TV dinner table | table
		*Conference table = Boardroom table, Meeting table | table
		*Pool table = Billiard table, Snooker table | table
		*Ping-pong table = Table tennis table | table
		Foosball table = Table football table | table
		Air hockey table | table
		Poker table | table
		Chess table = Games table, Game table | table
		Craps table = Casino table | table
		Roulette table | table
		Tea table = Tilt-top table | table
		Butler's table | table
		Wine table | table
		Sewing table | table
		Craft table | table
		Kotatsu | table
		Chabudai | table
		Altar | table
		Operating table | table
		Overbed table = Hospital table, Bed table | table
		Laptop table = Laptop stand, Lap desk, Laptop tray | table?
		Workbench = Work table | table
		Potting bench = Potting table | table
		Water table = Sand table | table child
		Card catalog | keep
		*Desk | table
		*Writing desk = Writing table | table
		*Computer desk = Computer table | table
		Study desk = Study table | table
		Gaming desk | table
		*Standing desk = Stand-up desk, Sit-stand desk | table
		*Office desk = Executive desk, Office table | table
		*School desk = Student desk | table child
		Corner desk = L-shaped desk | table
		Roll-top desk | table keep?
		Pedestal desk = Partners desk, Kneehole desk | table keep?
		Secretary desk = Secretary, Secretaire, Escritoire | table keep?
		Bureau | table? keep
		Drafting table = Drawing table, Drawing board, Drawing desk, Draughtsman's table | table
		Teacher's desk | table
		Reception desk = Front desk | table
		Floating desk | table
		Kitchen island = Island | table? keep?
		Breakfast bar = Kitchen counter, Counter | table?
		Bar = Home bar, Wet bar | table? keep?
		Butcher block = Butcher's block | table?

		*Bookcase = *Bookshelf, Bookshelves | keep
		*Shelf = *Shelves, Shelving unit, Shelving, Storage shelves | keep
		Floating shelf = Wall shelf | keep
		Corner shelf = Corner unit | keep
		Ladder shelf | keep
		Cube shelf = Cube storage, Cubby, Cubbies | keep
		Étagère = Whatnot, Whatnot shelf | keep
		Bracket shelf | keep
		*Cabinet | keep
		*Cupboard | keep
		*Kitchen cabinet = *Kitchen cupboard, Kitchen unit | keep
		*Filing cabinet = File cabinet | keep
		*Medicine cabinet = Bathroom cabinet, Bathroom cupboard | keep
		*China cabinet = Display cabinet, Curio cabinet, China cupboard, China closet, Vitrine | keep
		Corner cabinet = Corner cupboard | keep
		Liquor cabinet = Drinks cabinet, Bar cabinet, Cocktail cabinet | keep
		Gun cabinet = Gun safe | keep
		Storage cabinet = Storage unit | keep
		Shoe cabinet = Shoe cupboard | keep
		*Shoe rack = Shoe shelf | keep
		Linen cupboard = Linen cabinet, Airing cupboard, Linen press | keep
		Vanity unit = Bathroom vanity, Sink cabinet | keep
		Welsh dresser = Kitchen dresser, Hutch, China hutch | keep
		Hoosier cabinet | keep
		Pie safe | keep
		Display case = Showcase | keep
		Trophy case = Trophy cabinet | keep
		*Wardrobe = *Armoire | keep
		Closet = Walk-in closet, Walk-in wardrobe | keep
		Clothes rack = Clothes rail, Garment rack, Hanging rail | keep
		Chifforobe | keep
		Chiffonier | keep
		*Chest of drawers = *Dresser, Drawers, Set of drawers | keep
		Tallboy = Highboy, Chest-on-chest | keep
		Lowboy | keep table?
		Lingerie chest = Semainier | keep
		Commode | keep? sit?
		*Drawer | keep
		*Chest = *Trunk, Storage chest, Storage trunk | keep
		Hope chest = Blanket chest, Cedar chest, Blanket box, Dowry chest, Ottoman box | keep
		Steamer trunk | keep
		Coffer | keep
		*Toy box = *Toy chest | keep child
		Toy shelf = Toy organizer | keep child
		Bathroom shelf | keep
		*Sideboard = Credenza | keep
		*Buffet = Buffet table | keep? table?
		*TV stand = *TV cabinet, TV unit, TV table, Media console, Media unit, TV console, Television stand | keep?
		*Entertainment center = Entertainment unit, Wall unit, Entertainment centre | keep
		*Coat rack = *Coat stand, Hat stand, Hat rack, Coat tree, Hall tree, Hall stand | keep
		Umbrella stand | keep?
		*Magazine rack = Magazine holder, Newspaper rack | keep
		*Wine rack = Wine cabinet | keep
		Spice rack | keep
		Plate rack | keep
		Baker's rack | keep
		Towel rack = Towel rail | keep?
		Quilt rack = Blanket rack, Blanket ladder | keep
		Luggage rack | keep?
		CD rack = DVD rack | keep
		Side cabinet | keep
		Record cabinet = Record player stand, Record stand | keep
		Plant stand = Jardiniere | keep?
		Music stand | keep?
		Printer stand | keep?
		Locker | keep
		*Safe | keep
		Larder = Pantry, Pantry cupboard | keep
		Bar cart = Drinks trolley, Bar trolley, Tea trolley, Tea cart | keep? table?
		Kitchen cart = Serving cart, Kitchen trolley, Hostess trolley | keep? table?
		Cellarette | keep
		Jewelry armoire = Jewellery armoire, Jewelry cabinet | keep
		Laundry hamper = Hamper, Laundry basket | keep
		Deck box = Garden storage box | keep
		Washstand | table? keep?
		Plinth = Pedestal
		Book cart = Book trolley | keep
		Map cabinet = Plan chest, Flat file | keep
		Tool chest = Tool cabinet | keep
		Under-bed drawer = Under-bed storage | keep
		Tansu | keep
		Apothecary cabinet = Apothecary chest | keep

		Clothes valet = Valet stand, Dumb valet
		Room divider = Folding screen, Privacy screen, Dressing screen
		*Mirror = Dressing mirror, Full-length mirror, Cheval mirror, Floor mirror, Standing mirror
		Lamp = Floor lamp, Standard lamp, Table lamp, Standing lamp
		*Grandfather clock = Longcase clock
		Lectern = Podium, Pulpit
		Easel
		Baby gym = Play gym | child
		Baby walker = Walker | sit? child
		Prie-dieu = Kneeler
		Patio umbrella = Parasol
		Baby seat = Floor seat | sit child
		Patio set = Garden set | sit? table?
		Dining set = Dinette, Dining room set | sit? table?
		Three-piece suite = Living room set, Sofa set | sit
	`,
	wrong: [
		{ say: ["Refrigerator", "Fridge", "Freezer", "Oven", "Stove", "Dishwasher", "Washing machine", "Microwave", "Toaster", "Television", "TV", "Radiator"], why: "That's an appliance, not furniture." },
		{ say: ["Carpet", "Rug", "Curtain", "Curtains", "Blinds", "Cushion", "Pillow", "Blanket", "Duvet", "Sleeping bag", "Painting", "Vase"], why: "That's a furnishing, not furniture." },
		{ say: ["Toilet", "Sink", "Bathtub", "Bath", "Shower"], why: "That's a bathroom fixture, not furniture." },
		{ say: ["Door", "Window", "Wall", "Floor", "Ceiling", "Fireplace", "Stairs"], why: "That's part of the house." },
		{ say: ["Bedroom", "Living room", "Kitchen", "Dining room", "Bathroom"], why: "That's a room." },
		{ say: ["Ironing board", "Drying rack", "Clothes horse", "Picture frame", "Clock", "Jewelry box", "Birdcage", "Fish tank"], why: "That's a household item, not furniture." },
		{ say: ["Stroller", "Pram", "Pushchair", "Buggy"], why: "That one is for going out, so it isn't furniture." },
		{ say: ["Small table", "Big table", "Small bed", "Big bed", "Small chair", "Big chair"], why: "That's only a size. Name a kind." },
		{ say: ["IKEA"], why: "That's a shop." },
	],
});
