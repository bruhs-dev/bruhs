import { list } from "../list.ts";

// "power" means it runs on electricity, a battery, fuel or compressed air. One sold both ways, such as a drill or a
// lawn mower, is marked "?". "hit" takes in axes and picks, which are swung at things. A tool that shaves or bores,
// such as a plane or a drill, is marked "?" for "cut".
export default list({
	id: "tools",
	one: "tool",
	source: [
		"https://en.wikipedia.org/wiki/List_of_tools_and_equipment",
		"https://en.wikipedia.org/wiki/Template:Hand_tools",
		"https://en.wikipedia.org/wiki/Garden_tool",
		"https://en.wikipedia.org/wiki/Power_tool",
		"https://en.wikipedia.org/wiki/Template:Cutting_and_abrasive_tools",
	],
	checked: "2026-12-22",
	facts: {
		cut: { ask: "tool that cuts", miss: "That one isn't for cutting." },
		garden: { ask: "tool used in the garden", miss: "That one isn't a garden tool." },
		measure: { ask: "tool for measuring or marking", miss: "That one isn't for measuring or marking." },
		hit: { ask: "tool you hit things with", miss: "You don't hit things with that one." },
		turn: { ask: "tool for turning screws, nuts or bolts", miss: "That one isn't for turning screws, nuts or bolts." },
		power: { ask: "tool that needs power, not just your hands", miss: "That one works by hand." },
	},
	names: `
		*Hammer | hit
		*Claw hammer | hit
		*Sledgehammer = Sledge | hit
		*Ball-peen hammer = Ball-pein hammer, Peening hammer | hit
		Cross-peen hammer = Cross-pein hammer | hit
		Lump hammer = Club hammer, Drilling hammer, Mash hammer | hit
		Framing hammer | hit
		Tack hammer = Pin hammer, Upholstery hammer | hit
		Brick hammer = Mason's hammer, Bricklayer's hammer | hit
		Rock hammer = Geologist's hammer, Geological hammer | hit
		Dead-blow hammer | hit
		Soft-faced hammer | hit
		Drywall hammer | hit
		Roofing hammer = Slater's hammer | hit
		Welding hammer = Chipping hammer | hit
		Blacksmith's hammer | hit
		Bush hammer | hit
		Toffee hammer | hit
		Ice hammer | hit
		Meat hammer = Meat mallet, *Meat tenderizer | hit
		*Mallet | hit
		*Rubber mallet = Rubber hammer | hit
		*Wooden mallet = Carpenter's mallet, Wood mallet | hit
		Tent mallet | hit
		Maul = Spike maul | hit
		Splitting maul = Log splitter, Splitting axe | hit cut?
		*Gavel | hit
		Post driver = Fence post driver | hit? garden?
		Pile driver | hit? power
		*Pickaxe = *Pick, Pickax | hit garden?
		Mattock = Pickmattock | hit garden
		Ice pick | hit?
		Slide hammer | hit?
		Hammer tacker = Hammer stapler | hit
		Tamper = Hand tamper, Earth rammer | hit? garden?
		*Jackhammer = Pneumatic drill, Demolition hammer, Kango hammer, Breaker | hit? power
		Air hammer = Pneumatic hammer | hit? power
		Rotary hammer = Rotary hammer drill, ~SDS drill | hit? power
		*Anvil | hit?
		Bradawl = Awl
		Scratch awl = *Scribe, Scriber | measure
		Stitching awl

		*Axe = *Ax | cut hit garden?
		*Hatchet = Hand axe | cut hit garden?
		*Tomahawk | cut hit
		Broadaxe | cut hit
		Fire axe | cut hit
		Felling axe | cut hit garden?
		Ice axe | cut? hit
		Adze | cut hit
		Froe | cut
		*Saw | cut power? garden?
		*Handsaw = Panel saw | cut
		*Hacksaw = Junior hacksaw | cut
		Bow saw | cut garden
		Coping saw | cut
		Fretsaw | cut
		Tenon saw = Backsaw, Dovetail saw | cut
		Crosscut saw | cut
		Rip saw | cut
		Two-man saw = Whipsaw, Pit saw | cut
		Keyhole saw = Drywall saw, Jab saw, Padsaw, Compass saw | cut
		Hole saw = Hole cutter | cut power?
		Japanese saw | cut
		Pruning saw | cut garden
		Pole saw | cut garden power?
		Folding saw | cut garden?
		Wire saw | cut
		Bone saw | cut power?
		*Chainsaw | cut garden power
		*Circular saw = Skill saw, Skilsaw, Buzz saw | cut power
		*Jigsaw = Saber saw, Sabre saw | cut power
		*Table saw = Bench saw | cut power
		Band saw | cut power
		Miter saw = Mitre saw, Chop saw, Drop saw, Compound miter saw | cut power?
		Reciprocating saw = Sawzall | cut power
		Radial arm saw | cut power
		Scroll saw | cut power
		Tile saw = Wet saw | cut power
		Concrete saw = Road saw | cut power
		Track saw = Plunge saw | cut power
		Cold saw | cut power
		Cut-off saw = Disc cutter, Abrasive saw, Stihl saw | cut power
		*Knife | cut
		*Utility knife = *Box cutter, *Stanley knife, Snap-off knife, Carpet knife | cut
		X-Acto knife = Craft knife, Hobby knife | cut
		*Pocket knife = *Penknife, Jackknife | cut
		*Swiss Army knife | cut turn?
		Putty knife = Filling knife, Spackle knife | cut?
		Palette knife | cut?
		Linoleum knife = Lino knife | cut
		Electrician's knife | cut
		Whittling knife = Wood carving knife | cut
		*Kitchen knife = Chef's knife, Carving knife, Bread knife | cut
		Pruning knife = Grafting knife | cut garden
		Drawknife | cut
		Spokeshave | cut?
		Hunting knife = Bowie knife | cut
		*Switchblade = Flick knife | cut
		*Machete | cut garden? hit?
		*Razor = Razor blade, Safety razor, Straight razor | cut power?
		*Scalpel | cut
		*Scissors | cut garden?
		Pinking shears | cut
		Fabric shears = Dressmaking scissors, Tailor's shears, Dressmaker's shears | cut
		Kitchen scissors = Kitchen shears | cut
		Shears | cut garden
		Sheep shears | cut power?
		Hair clippers = Clippers | cut power?
		Tin snips = Snips, Metal snips, Aviation snips | cut
		Metal shears = Metal shear, Alligator shear | cut power?
		*Bolt cutter = Bolt croppers | cut
		*Wire cutter = Diagonal pliers, Side cutter, Diagonal cutter, Dikes, Nippers | cut
		Cable cutter = Cable shears | cut
		Pipe cutter = Tubing cutter, Tube cutter | cut
		Glass cutter | cut
		Tile cutter | cut power?
		Tile nipper | cut
		Paper cutter = Guillotine, Paper trimmer | cut
		Rotary cutter | cut
		Nibbler | cut power?
		Nail clipper = Nail cutter | cut
		Wire stripper | cut?
		*Chisel = Wood chisel | cut
		Cold chisel | cut
		Bolster chisel = Bolster, Brick chisel, Brick bolster | cut
		Gouge | cut
		Graver = Burin | cut
		Engraver = Engraving tool, Engraving pen | cut? power?
		Hot knife = Hot wire cutter, Foam cutter | cut power
		Plasma cutter | cut power
		Laser cutter | cut power
		Water jet cutter | cut power
		Cutting torch = Oxyacetylene torch | cut power?
		Seam ripper | cut
		Mezzaluna | cut
		Pizza cutter = Pizza wheel | cut
		Can opener = Tin opener | cut? power?
		Pencil sharpener | cut? power?

		*Spade | garden
		*Shovel | garden
		Snow shovel | garden?
		Trenching shovel = Entrenching tool | garden?
		*Rake | garden
		*Leaf rake = Lawn rake, Garden rake | garden
		*Hoe = Garden hoe | garden
		Dutch hoe = Push hoe, Scuffle hoe, Stirrup hoe, Hula hoe | garden
		*Trowel | garden
		*Garden trowel = Hand trowel, Hand shovel | garden
		*Garden fork = *Fork, Digging fork | garden
		Hand fork | garden
		*Pitchfork = Hayfork, Manure fork | garden
		Broadfork | garden
		*Wheelbarrow = Barrow | garden
		*Watering can | garden
		*Garden hose = *Hose, Hosepipe, Water hose | garden
		*Sprinkler = Lawn sprinkler, Garden sprinkler | garden
		*Lawn mower = *Mower, Grass cutter, Push mower | garden cut power?
		Riding mower = Ride-on mower, Lawn tractor, Riding lawn mower | garden cut power
		Robotic mower = Robot lawn mower, Robot mower | garden cut power
		*Weed whacker = *Strimmer, String trimmer, Grass trimmer, Weed eater, Line trimmer, Whipper snipper, Trimmer | garden cut power
		Brush cutter | garden cut power
		*Hedge trimmer = Hedge cutter | garden cut power?
		Hedge shears = Hedge clippers, Garden shears, Hedge clipper, Garden clippers | garden cut
		Grass shears | garden cut
		*Pruning shears = Secateurs, Pruners, Hand pruners, Pruner | garden cut
		Loppers = Lopping shears | garden cut
		Tree pruner = Pole pruner | garden cut
		Scythe | garden cut
		*Sickle = Reaping hook | garden cut
		Billhook | garden cut
		Brush hook = Slasher, Bush hook | garden cut
		Hori hori | garden cut
		Garden knife | garden cut
		Edger = Lawn edger, Edging iron, Half-moon edger | garden cut power?
		*Leaf blower = Garden vacuum | garden power
		Rototiller = Tiller, Rotary tiller, Rotavator | garden power
		Cultivator = Hand cultivator, Garden claw | garden power?
		Dibber = Dibble | garden
		Bulb planter | garden
		Weeder = Weed puller, Daisy grubber, Dandelion fork, Weeding tool | garden
		Post hole digger = Clamshell digger | garden
		Auger = Earth auger, Post hole auger | garden? power?
		Lawn aerator = Aerator | garden power?
		Scarifier = Dethatcher, Lawn scarifier | garden power?
		Lawn roller = Garden roller | garden
		Lawn sweeper = Leaf sweeper | garden power?
		Seed spreader = Fertilizer spreader, Spreader, Broadcast spreader | garden
		Seed drill = Seeder, Planter | garden?
		Garden sprayer = Weed sprayer, Backpack sprayer | garden power?
		Wood chipper = Garden shredder, Chipper shredder | garden cut power
		Stump grinder | garden cut? power
		Garden sieve = Riddle, Soil sieve | garden
		Fruit picker = Apple picker | garden
		*Plow = Plough | garden?
		Snow blower = Snow thrower | garden? power
		Litter picker = Grabber, Reacher, Reacher grabber, Trash picker | garden?
		Garden line | garden measure?
		Digging bar = Post hole bar, Spud bar | garden

		*Ruler | measure
		*Tape measure = *Measuring tape | measure
		*Yardstick = Meter stick, Metre stick, Metre rule | measure
		*Spirit level = *Level, Bubble level | measure
		Laser level | measure power
		Laser measure = Laser distance meter, Laser tape measure, Rangefinder | measure power
		*Protractor | measure
		*Compass = Pair of compasses, Compasses, Drawing compass | measure
		Dividers = Beam compass | measure
		Set square = Triangle | measure
		Square = *Carpenter's square, Framing square, Steel square | measure
		T-square | measure
		Speed square = Rafter square | measure
		Combination square | measure
		Try square | measure
		Sliding bevel = Bevel gauge, T-bevel | measure
		*Calipers = Vernier calipers, Digital calipers | measure
		Micrometer | measure
		Feeler gauge | measure
		Depth gauge | measure
		Wire gauge | measure
		Pressure gauge = Tire gauge, Tire pressure gauge, Tyre gauge | measure
		Angle finder = Angle gauge | measure
		Inclinometer = Clinometer | measure
		Dial indicator = Dial gauge | measure
		Marking gauge = Mortise gauge | measure
		Contour gauge = Profile gauge | measure
		Marking knife | measure cut
		Chalk line = Chalk reel, Chalk box, Snap line | measure
		Plumb bob = Plumb line | measure
		Story pole | measure
		*Pencil = *Carpenter's pencil, Marker, Marker pen, Marking pen | measure
		*Pen | measure?
		Center punch = Centre punch | measure hit?
		Measuring wheel = Trundle wheel, Surveyor's wheel | measure
		Straightedge | measure
		Theodolite = Transit | measure
		Dumpy level = Surveyor's level | measure
		*Thermometer = Infrared thermometer | measure power?
		Hygrometer | measure
		Hydrometer | measure
		*Barometer | measure
		Altimeter | measure
		Anemometer | measure power?
		Moisture meter = Damp meter | measure power
		Multimeter = Digital multimeter, Voltmeter, Ohmmeter, Ammeter | measure power?
		Voltage tester = Circuit tester, Line tester, Mains tester, Electrical tester | measure?
		Oscilloscope | measure power
		Light meter | measure power?
		Stud finder = Stud detector | measure? power?
		*Scale = *Scales, Weighing scale, Balance | measure power?
		*Stopwatch = Timer | measure power?
		*Measuring cup = Measuring jug, Measuring spoon | measure
		Rain gauge | measure garden

		*Screwdriver = Flathead screwdriver, Slotted screwdriver, Flathead | turn
		*Phillips screwdriver = Phillips head screwdriver, Phillips head, Crosshead screwdriver | turn
		Torx screwdriver = Star screwdriver, Torx key | turn
		Ratchet screwdriver = Yankee screwdriver | turn
		Stubby screwdriver | turn
		Precision screwdriver = Jeweler's screwdriver, Jeweller's screwdriver | turn
		*Electric screwdriver = Power screwdriver, Cordless screwdriver, Screw gun | turn power
		*Wrench = *Spanner | turn
		*Adjustable wrench = *Adjustable spanner, Crescent wrench, Shifter, Shifting spanner | turn
		*Monkey wrench | turn
		*Allen key = *Allen wrench, Hex key, Hex wrench | turn
		*Socket wrench = Socket spanner, Socket set, Ratchet wrench, *Ratchet, Socket | turn
		Combination wrench = Combination spanner | turn
		Open-end wrench = Open-ended spanner, Open-ended wrench | turn
		Box wrench = Ring spanner, Box-end wrench, Box spanner | turn
		Pipe wrench = Stillson wrench, Plumber's wrench, Stillson | turn?
		Basin wrench | turn
		*Torque wrench | turn
		Impact wrench = Rattle gun, Air wrench | turn power
		Impact driver | turn power?
		Lug wrench = Tire iron, Wheel brace, Wheel wrench | turn
		Strap wrench = Chain wrench | turn?
		Oil filter wrench | turn?
		Crowfoot wrench | turn
		Flare nut wrench = Line wrench | turn
		Nut driver = Nut spinner, Nut runner | turn
		Breaker bar = Knuckle bar | turn
		Pin spanner = C spanner, Hook spanner | turn
		Bike spanner = Bike tool, Bike multi-tool | turn
		Podger = Podger spanner, Spud wrench | turn
		Screw extractor = Bolt extractor | turn
		Tap wrench | turn?
		Tap and die = Tap, Die | cut?
		*Drill = Hand drill, Eggbeater drill | cut? turn? power?
		*Electric drill = *Power drill, *Cordless drill, Drill driver | cut? turn? power
		Hammer drill = Percussion drill | cut? turn? hit? power
		Drill press = Pillar drill, Bench drill | cut? power
		Dental drill | cut? power
		Core drill | cut? power
		Bow drill | cut?
		Brace = Brace and bit | cut? turn?
		Gimlet = Hand auger | cut?
		*Drill bit = Auger bit, Spade bit | cut?
		Countersink | cut?
		Reamer | cut?
		Broach | cut?

		*Pliers = Combination pliers, Lineman's pliers | turn?
		*Needle-nose pliers = Long-nose pliers, Snipe-nose pliers
		Slip-joint pliers | turn?
		Tongue-and-groove pliers = Channel locks, Water pump pliers, Groove joint pliers | turn?
		Locking pliers = Vise-Grips, Mole grips, Mole wrench | turn?
		Circlip pliers = Snap ring pliers
		Round-nose pliers
		Fencing pliers | hit? cut?
		Pincers = End cutters | cut?
		Crimper = Crimping tool, Crimping pliers
		Hog ring pliers
		*Tweezers
		*Tongs
		Forceps
		*Clamp = Cramp
		C-clamp = G-clamp, G-cramp
		Bar clamp = Sash clamp, F-clamp, Pipe clamp
		Spring clamp
		Quick-grip clamp = Trigger clamp
		Band clamp = Strap clamp
		Corner clamp
		Hose clamp = Jubilee clip
		*Vise = *Vice, Bench vise, Bench vice, Woodworking vise
		Third hand = Helping hand, Helping hands
		Suction cup lifter = Glass lifter

		*Crowbar = Pry bar, Wrecking bar, Jemmy, Jimmy bar
		Cat's paw = Nail puller
		*Lever
		Halligan bar = Halligan
		Glass breaker = Window breaker | hit?
		Spudger
		Jaws of Life = Hydraulic rescue tool | cut? power
		Pinch bar

		Hand plane = *Plane, Wood plane, Smoothing plane, Jack plane, Bench plane | cut?
		Block plane | cut?
		Dado plane | cut?
		Router plane | cut?
		Power planer = Electric planer, Planer, Thickness planer, Thicknesser | cut? power
		*File = Metal file, Needle file | cut?
		*Nail file = Emery board
		Rasp | cut?
		Surform | cut?
		*Sandpaper = Emery cloth, Emery paper, Glasspaper, Abrasive paper
		Sanding block
		*Sander = Hand sander, Electric sander | power?
		Belt sander | power
		Orbital sander = Random orbital sander, Palm sander | power
		Disc sander | power
		Floor sander = Drum sander | power
		Detail sander = Mouse sander | power
		Wire brush
		Steel wool = Wire wool
		*Scraper = Paint scraper, Wallpaper scraper
		Card scraper = Cabinet scraper
		Ice scraper
		Whetstone = Sharpening stone, Oilstone, Honing stone
		Knife sharpener = Honing steel, Sharpening steel | power?
		Strop = Razor strop
		Sharpening jig
		Burnisher
		Deburring tool | cut?
		Angle grinder = *Grinder, Side grinder | cut power
		Bench grinder = Grinding wheel, Grindstone | power?
		Die grinder | cut? power
		Rotary tool = Dremel | cut? power
		Oscillating multi-tool = Oscillating tool | cut power
		Polisher = Buffer, Car polisher | power
		Router = Wood router | cut power
		Trim router = Laminate trimmer | cut power
		Lathe = Wood lathe | cut? power?
		Milling machine = Mill | cut power
		Jointer = Surface planer | cut? power
		Biscuit joiner = Biscuit cutter, Plate joiner | cut power
		Spindle moulder = Wood shaper | cut power
		CNC machine = CNC router | cut power
		*3D printer | power
		Wall chaser | cut power

		*Nail gun = Nailer, Brad nailer, Framing nailer, Finish nailer | hit? power
		*Staple gun = Tacker | power?
		*Stapler | power?
		Rivet gun = Riveter, Pop rivet gun, Pop riveter | power?
		*Glue gun = *Hot glue gun | power
		Heat gun = Hot air gun | power
		Caulking gun = Caulk gun, Sealant gun, Silicone gun, Mastic gun, Skeleton gun
		Grease gun | power?
		Spray gun = Paint sprayer, Paint gun, Airless sprayer | power
		Airbrush | power
		*Paintbrush = Brush
		*Paint roller = Roller
		Soldering iron = Soldering gun | power?
		*Blowtorch = Blowlamp, Propane torch, Gas torch | power?
		Welder = Welding machine, Welding torch, Arc welder, ~MIG welder | power
		Air compressor = Compressor | power
		Pressure washer = Power washer, Jet washer | garden? power
		Sandblaster | power
		Shop vac = Shop vacuum, Wet dry vac, Vacuum cleaner, Vacuum | power
		Wallpaper steamer = Steamer | power
		Cement mixer = Concrete mixer | power?
		Concrete vibrator | power
		Floor polisher = Floor buffer | power
		Generator | power
		*Water pump = Pump | garden? power?
		Winch | power?
		Hoist = Chain hoist, Block and tackle, Pulley, Come-along | power?
		*Jack = *Car jack, Bottle jack, Floor jack, Hydraulic jack, Trolley jack, Scissor jack | power?
		Pallet jack = Pallet truck | power?
		Crane | power?
		Engine hoist = Engine crane
		Hand truck = Dolly, Sack truck, Sack barrow

		*Brick trowel = Bricklaying trowel, Masonry trowel, Pointing trowel
		Plastering trowel = Finishing trowel, Plasterer's trowel
		Notched trowel = Tile trowel
		Float = Grout float, Concrete float, Bull float
		Hawk = Plasterer's hawk
		Power trowel | power
		Screed = Screed board
		Taping knife = Drywall knife, Joint knife
		Jointing tool = Brick jointer
		Seam roller = Wallpaper roller
		Wallpaper brush = Paste brush
		Squeegee
		*Plunger
		Drain snake = Plumber's snake, Drain auger, Toilet auger | power?
		Drain rods = Drain rod
		Rebar bender
		Pipe bender = Conduit bender, Tube bender
		Flaring tool
		Fish tape = Fish rod
		Punch down tool = Krone tool
		Cable tester = Network tester | power?
		Hole punch = Paper punch, Leather punch
		Punch = Nail punch, Nail set, Pin punch | hit?
		Pin vise = Pin vice
		Bearing puller = Gear puller, Puller
		Spark plug wrench = Spark plug socket, Plug spanner | turn
		Funnel
		Oil can = Oiler
		Magnetic pickup tool = Pick-up tool, Magnet
		Inspection mirror = Telescopic mirror
		Borescope = Endoscope, Inspection camera | power
		Code reader = Scan tool, ~OBD scanner | power
		Tire pump = Bicycle pump, Bike pump, Foot pump | power?
		Tire lever = Tyre lever
		Creeper = Mechanic's creeper
		Miter box = Mitre box
		Bench hook
		Sawhorse = Trestle
		Workbench = Workmate
		*Ladder = Stepladder, Extension ladder | garden?
		*Toolbox = Tool chest, Tool bag
		*Flashlight = *Torch, Headlamp, Work light, Head torch | power
		*Multi-tool = Leatherman | cut? turn?
		Wedge | hit?
		Shim
		Drift = Drift pin | hit?
		Log peeler = Bark spud, Debarker
		Needle = Sewing needle, Darning needle
		Thimble
		*Sewing machine | power?
		Knitting needle
		Crochet hook
		*Broom = *Push broom, Yard brush | garden?
		Dustpan
		Mop
		Bucket = Pail | garden?
		Tarp = Tarpaulin | garden?
		Corkscrew | turn?
		Bottle opener
		Lock pick
		Nutcracker
		Potato peeler = Peeler, Vegetable peeler | cut
		Grater = Cheese grater | cut?
		Rolling pin
		*Mortar and pestle = Pestle and mortar, Pestle | hit?
		Bellows
		Poker = Fire poker
		Label maker | power?
		Carpet stretcher = Knee kicker
		Branding iron
		*Stethoscope
		*Magnifying glass = Loupe
		*Microscope | power?
		*Telescope
		*Metal detector | power
		Hoof pick
	`,
	wrong: [
		{ say: ["Nail", "Screw", "Bolt", "Nut", "Washer", "Rivet", "Staple", "Tack", "Hinge"], why: "That's a fastener, not a tool." },
		{ say: ["Glue", "Tape", "Duct tape", "Paint", "Wood", "Putty", "Cement", "Oil", "WD-40"], why: "That's a supply you use up, not a tool." },
		{ say: ["Tractor", "Excavator", "Digger", "Bulldozer", "Forklift", "Truck", "Backhoe", "Dump truck"], why: "That's a vehicle, not a tool." },
		{ say: ["Tool belt", "Garage", "Shed", "Tool shed"], why: "That's where the tools are kept." },
		{ say: ["Hard hat", "Safety goggles", "Goggles", "Gloves", "Ear defenders"], why: "That's something you wear to stay safe." },
		{ say: ["Spoon", "Whisk", "Ladle", "Tablespoon", "Teaspoon"], why: "That's a kitchen utensil, not a tool." },
		{ say: ["Hand tool", "Power tool", "Garden tool", "Measuring tool"], why: "That's a whole group of tools. Name one." },
		{ say: ["Black and Decker", "DeWalt", "Makita", "Bosch", "Milwaukee", "Craftsman"], why: "That's a brand of tools." },
	],
});
