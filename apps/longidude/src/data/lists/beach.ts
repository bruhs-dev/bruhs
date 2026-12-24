import { list } from "../list.ts";

// In: things, people, animals and buildings at or by a sandy beach in summer, and what people bring along. Out: what is
// only found in deep water, brands, and things people do rather than see.
// "alive" takes in people, plants and what was once alive, such as a shell with "?". "wear" is for clothes and gear.
// "bring" is what people carry to the beach for the day, clothes left out with "?".
export default list({
	id: "beach",
	one: "something you see at the beach",
	source: [
		"https://en.wikipedia.org/wiki/Beach",
		"https://en.wikipedia.org/wiki/Seaside_resort",
		"https://en.wikipedia.org/wiki/Category:Beaches",
	],
	checked: "2026-12-24",
	facts: {
		alive: { ask: "living thing you see at the beach", miss: "That one isn't alive." },
		wear: { ask: "something people wear at the beach", miss: "People don't wear that one." },
		bring: { ask: "something you bring with you to the beach", miss: "You don't bring that one with you." },
		eat: { ask: "something people eat or drink at the beach", miss: "People don't eat or drink that one there." },
	},
	names: `
		*Sand = Grain of sand
		*Sea = *Ocean
		*Water = *Bottled water, *Bottle of water | eat bring?
		*Wave = *Waves, Surf, Breaker
		*Tide = *High tide, *Low tide
		*Sea foam = *Foam
		*Horizon
		*Sun
		*Sunset = *Sunrise
		*Sky
		*Cloud
		*Seagull = *Gull, *Herring gull | alive
		*Pelican | alive
		*Sandpiper = Plover | alive
		*Tern = Oystercatcher, Cormorant | alive
		*Bird = *Seabird | alive
		*Pigeon | alive
		*Puffin = *Penguin | alive
		*Crab | alive eat?
		*Hermit crab | alive
		*Horseshoe crab | alive
		*Lobster | alive eat?
		*Shrimp = *Prawn | alive eat
		*Fish | alive eat?
		*Jellyfish = Man o' war, Portuguese man o' war | alive
		*Starfish = *Sea star | alive
		*Sea urchin = Sand dollar | alive
		*Sea anemone = *Anemone | alive
		*Sea turtle = *Turtle | alive
		*Seal = *Sea lion | alive
		*Dolphin = Porpoise | alive
		*Whale | alive
		*Shark | alive
		*Stingray = *Ray | alive
		*Octopus = *Squid | alive eat?
		*Eel | alive
		*Clam | alive eat
		*Mussel | alive eat
		*Oyster | alive eat
		*Barnacle | alive
		*Limpet = Periwinkle, Whelk, Cockle | alive eat?
		*Snail = *Sea snail | alive
		*Worm = Lugworm | alive
		Sand flea = Sandfly | alive
		*Fly = *Mosquito, *Wasp | alive
		*Coral | alive
		*Seaweed = *Kelp | alive eat?
		*Algae | alive
		*Sponge | alive?
		*Dog = *Puppy | alive bring
		*Horse = *Donkey, *Camel | alive
		*Palm tree = *Palm, Coconut tree | alive
		*Tree = Mangrove | alive
		*Coconut | alive? eat
		*Beach grass = *Grass, *Dune grass, *Sea oats | alive
		*People = *Person, *Beachgoer, *Beachgoers | alive
		*Child = *Kid, *Children, *Kids, *Baby, *Toddler | alive bring?
		*Family = *Friends, *Friend, *Couple | alive bring?
		*Lifeguard | alive
		*Surfer | alive
		*Swimmer | alive
		*Sunbather | alive
		*Tourist = *Vacationer | alive
		*Fisherman = *Angler | alive
		*Diver = *Scuba diver, *Snorkeler | alive
		*Volleyball player | alive
		*Jogger = *Runner | alive
		*Photographer | alive
		*Sailor = *Pirate | alive
		*Vendor = *Ice cream man | alive
		*Mermaid | alive?
		*Seashell = *Shell, Cowrie, *Scallop shell | alive?
		*Conch = *Conch shell | alive?
		*Scallop | alive eat
		*Pearl
		Shark tooth = *Shark's tooth
		Mermaid's purse = Egg case | alive?
		*Driftwood
		*Sea glass = Beach glass
		*Pebble = *Pebbles
		*Rock = *Rocks, *Stone, *Boulder
		*Rock pool = *Tide pool, Tidal pool
		*Cliff
		*Cave = *Sea cave
		*Dune = *Sand dune
		*Sandbar = Sand bank
		*Reef = *Coral reef
		*Island
		*Cove = *Bay, *Lagoon
		*Rip current = Riptide
		*Sea wall = *Breakwater, Groyne, Jetty
		*Pier = *Dock, *Wharf
		*Boardwalk = *Promenade
		*Lighthouse
		*Harbor = *Marina, Harbour
		*Lifeguard tower = *Lifeguard chair, *Lifeguard stand, *Lifeguard station
		*Lifebuoy = *Life preserver, Life ring, Life belt
		*Buoy
		*Flag = *Red flag, *Warning flag
		*Sign = *No swimming sign, Warning sign
		*Boat = *Fishing boat, *Rowboat, Rowing boat
		*Sailboat = Sailing boat, *Catamaran, *Yacht
		*Speedboat = *Motorboat
		*Ship = *Cruise ship
		*Banana boat
		*Jet ski
		*Pedal boat = Paddle boat, Pedalo
		*Kayak = *Canoe | bring
		*Paddle = *Oar | bring
		*Raft = *Dinghy, Inflatable boat | bring
		*Surfboard = *Longboard | bring
		*Boogie board = *Bodyboard, Skimboard | bring
		*Paddleboard = *Stand-up paddleboard | bring
		*Windsurfer = Windsurf board, Sailboard | alive? bring?
		*Parasail = *Kitesurfer, *Parachute, Kiteboard
		*Water skis = *Wakeboard | bring wear?
		*Anchor
		*Shipwreck
		*Message in a bottle = *Treasure chest, *Treasure
		*Net = *Fishing net | bring
		*Fishing rod = *Fishing pole | bring
		*Bait = *Hook, *Fishing line | bring
		*Metal detector | bring
		*Sandcastle = Sand sculpture
		*Bucket = *Pail | bring
		*Spade = *Shovel | bring
		*Bucket and spade | bring
		*Rake = Sand mold | bring
		*Moat = *Hole
		*Footprint = *Footprints
		*Toy = *Beach toy | bring
		*Beach ball | bring
		*Ball = *Football, *Soccer ball | bring
		*Volleyball | bring
		*Volleyball net
		*Frisbee | bring
		*Kite | bring
		*Paddle ball = Beach bat, Beach tennis | bring
		*Cricket bat = *Bat | bring
		*Inflatable = *Inner tube, *Rubber ring, *Lilo, *Pool float, *Float | bring
		*Armbands = *Floaties, Water wings | bring wear
		*Life jacket = Life vest | bring wear
		*Towel = *Beach towel | bring wear?
		*Blanket = *Beach blanket, *Picnic blanket, Beach mat | bring
		*Beach chair = *Deck chair, *Chair | bring
		*Sunbed = *Sun lounger, *Lounge chair, Lounger
		*Beach umbrella = *Umbrella, *Parasol | bring
		*Windbreak = Wind breaker | bring
		*Tent = *Beach tent, Pop-up tent | bring
		*Canopy = *Cabana, Gazebo | bring?
		*Hammock | bring
		*Beach bag = *Bag, *Tote bag, *Backpack | bring wear?
		*Cooler = *Cool box, Esky, Ice chest | bring
		*Ice = Ice pack | bring eat?
		*Picnic basket = *Basket, *Picnic | bring
		*Wagon = Beach cart | bring
		*Stroller = *Pushchair | bring
		*Book = *Magazine | bring
		*Phone = *Cell phone, *Mobile phone | bring
		*Camera | bring
		*Speaker = *Radio, Bluetooth speaker | bring
		*Headphones | bring wear
		*Guitar | bring
		*Cards = *Playing cards | bring
		*Wallet = *Money, *Keys | bring
		*Water bottle | bring
		*Sunscreen = *Sunblock, *Sun cream, *Suntan lotion | bring wear?
		*Tanning oil = Suntan oil | bring wear?
		*Lip balm = *Chapstick | bring wear?
		*Aftersun = *Aloe vera | bring wear?
		*Bug spray = Insect repellent | bring wear?
		*Baby powder | bring
		*Wet wipe = Wet wipes | bring
		*First aid kit = *Band-Aid | bring
		*Swimsuit = *Bathing suit, *Swimming costume, *Swimwear | wear bring?
		*One-piece = One-piece swimsuit | wear bring?
		*Bikini | wear bring?
		Thong = G-string | wear bring?
		*Swim trunks = *Trunks, *Swimming trunks, *Board shorts, *Swim shorts | wear bring?
		*Speedo = Budgie smugglers | wear bring?
		*Wetsuit | wear bring?
		*Rash guard = Rash vest | wear bring?
		*Swim diaper = *Diaper, *Nappy | wear bring
		*Shorts | wear bring?
		*T-shirt = *Shirt | wear bring?
		*Tank top = *Vest | wear bring?
		*Hawaiian shirt | wear bring?
		*Dress = *Sundress | wear bring?
		*Skirt | wear bring?
		*Cover-up = *Sarong, Kaftan, Pareo | wear bring?
		*Hoodie = *Sweatshirt, *Sweater | wear bring
		*Lei = *Hula skirt, *Grass skirt | wear
		*Hat = *Cap, *Baseball cap, *Visor, Bucket hat | wear bring
		*Sun hat = *Straw hat | wear bring
		*Sunglasses = *Shades | wear bring
		*Glasses | wear bring
		*Flip-flops = *Thongs, *Flip-flop | wear bring
		*Sandals = *Sandal | wear bring
		*Water shoes = Aqua shoes | wear bring
		*Shoes = *Shoe, *Crocs, *Sneakers, *Slides | wear bring?
		*Socks | wear bring?
		*Goggles = *Swimming goggles, *Swim goggles | wear bring
		*Snorkel = *Snorkel mask | wear bring
		*Flippers = *Fins, *Swim fins | wear bring
		*Swim cap = Swimming cap | wear bring
		*Oxygen tank = *Scuba tank, Scuba gear | wear? bring?
		*Jewelry = *Necklace, *Anklet, *Bracelet, Shell necklace | wear bring?
		*Watch | wear bring?
		*Earrings = *Ring | wear bring?
		*Tattoo | wear?
		*Sunburn = *Tan, *Suntan, Tan lines | wear?
		*Beach bar = *Tiki bar, *Bar
		*Snack bar = *Cafe, *Restaurant, Beach shack
		*Ice cream truck = *Ice cream van, *Ice cream stand, *Food truck
		*Beach hut = *Hut, *Changing room, Bathhouse
		*Beach house = *House, *Villa
		*Hotel = *Resort
		*Gift shop = *Shop, Surf shop
		*Arcade = *Ferris wheel, *Fair, *Roller coaster
		*Shower = *Outdoor shower
		*Toilet = *Bathroom, *Porta potty, *Restroom
		*Parking lot = *Car park, *Car, *Parking meter
		*Bench = *Picnic table
		*Trash can = *Bin, *Garbage can
		*Trash = *Litter, *Garbage, *Rubbish, *Plastic, *Plastic bag, *Bottle
		Cigarette = Cigarette butt
		*Bicycle = *Bike | bring?
		*Dune buggy = ~ATV, *Quad bike
		*Airplane = *Plane, Banner plane, *Helicopter
		*Bonfire = *Campfire, *Fire pit
		*Barbecue = *Grill, *~BBQ | bring?
		*Tiki torch
		*Binoculars = *Telescope | bring
		*Rope
		*Ice cream = *Ice cream cone, Soft serve | eat
		*Popsicle = *Ice lolly, *Ice pop | eat
		*Snow cone = *Shaved ice, *Slushie | eat
		*Fish and chips | eat
		*Fries = *Chips, *French fries | eat bring?
		*Potato chips = *Crisps | eat bring
		*Hot dog | eat
		*Hamburger = *Burger | eat
		*Sandwich | eat bring
		*Pizza | eat
		*Taco | eat
		*Corn dog = *Corn on the cob | eat
		*Seafood = *Calamari | eat
		*Cotton candy = *Candyfloss | eat
		*Rock candy = Stick of rock, *Saltwater taffy, *Taffy | eat
		*Candy = *Sweets, *Chocolate | eat bring
		*Popcorn = *Pretzel | eat bring
		*Donut = *Doughnut, Funnel cake, Churro | eat
		*Watermelon | eat bring
		*Fruit = *Grapes, *Orange, *Banana, *Apple | eat bring
		*Pineapple = *Mango | eat bring
		*Snack = *Snacks, *Food | eat bring
		*Drink = *Soft drink | eat bring
		*Lemonade | eat bring
		*Soda = *Coke, *Pop | eat bring
		*Juice = *Smoothie | eat bring
		*Iced tea = *Iced coffee, *Coffee | eat bring
		*Beer | eat bring
		*Wine | eat bring
		*Cocktail = *Margarita, *Pina colada, *Mojito | eat
		*Straw
		Nudist | alive
		*Gravel = *Mud
		*Ice cream sandwich = *Milkshake | eat
		Ghost crab = Mole crab | alive
		*Heron = *Flamingo, *Albatross | alive
		*Lizard = *Iguana | alive
		*Diaper bag | bring
		*Clothes | wear bring
		*Bathing cap | wear bring
		*Selfie stick | bring
		*Drone | bring
		*Diving mask = *Mask | wear bring
		*Wedding
	`,
	filler: ["some", "your", "my"],
});
