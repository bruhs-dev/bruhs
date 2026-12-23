import { list } from "../list.ts";

// "two" is about the usual form of the thing. Carts and trailers come with two wheels or four, so they are marked "?".
// "unpowered" is marked "?" for boats that come both with and without an engine. Craft that only travel in space are "fly?".
export default list({
	id: "vehicles",
	one: "vehicle",
	source: [
		"https://en.wikipedia.org/wiki/Outline_of_vehicles",
		"https://en.wikipedia.org/wiki/Car_body_style",
		"https://en.wikipedia.org/wiki/Truck",
		"https://en.wikipedia.org/wiki/List_of_boat_types",
		"https://en.wikipedia.org/wiki/Horse-drawn_vehicle",
		"https://en.wikipedia.org/wiki/Aircraft",
	],
	checked: "2026-12-22",
	facts: {
		fly: { ask: "vehicle that flies", miss: "That one doesn't fly." },
		water: { ask: "vehicle that goes on or under water", miss: "That one doesn't go on or under water." },
		two: { ask: "vehicle with exactly two wheels", miss: "That one doesn't have exactly two wheels." },
		rails: { ask: "vehicle that runs on rails", miss: "That one doesn't run on rails." },
		unpowered: { ask: "vehicle with no engine or motor", miss: "That one has an engine or a motor." },
		animal: { ask: "vehicle pulled by animals", miss: "That one isn't pulled by animals." },
	},
	names: `
		*Car = *Automobile, Motor car, Motor vehicle, Auto, Motor
		*Sports car
		*Race car = *Racing car
		*Convertible = Cabriolet, Soft top, Drop-top, Drophead coupe
		*Sedan = *Saloon, Saloon car, Four-door
		*Hatchback = Hatch
		*Station wagon = *Estate car, Estate, Shooting brake
		Coupe = Two-door
		Fastback
		Liftback
		Hardtop
		*Limousine = *Limo, Stretch limo, Stretch limousine
		*Sport utility vehicle = *~SUV, Sports utility vehicle
		Crossover = Crossover SUV
		*Minivan = People carrier, Multi-purpose vehicle, ~MPV
		*Pickup truck = *Pickup, Ute, Coupe utility
		*Jeep
		*Four-wheel drive = 4x4, Four by four, Off-roader, Off-road vehicle, ~4WD
		Roadster
		*Supercar
		Hypercar
		*Muscle car
		*Hot rod
		Lowrider
		Dragster = Drag racer
		Stock car
		Rally car
		Formula One car = Formula 1 car, F1 car
		Kit car
		Kei car
		City car = Supermini
		Microcar = Bubble car
		Compact car = Compact
		Family car
		Company car
		Hire car = Rental car
		Vintage car = Classic car, Veteran car, Antique car
		Steam car
		*Electric car = Electric vehicle, ~EV
		*Hybrid car = Hybrid, Plug-in hybrid
		Panel truck
		Self-driving car = Driverless car, Autonomous car, Robotaxi
		Solar car
		Armored car = Armoured car, Armored truck, Armoured truck, Security van
		Getaway car
		Pace car = Safety car
		*Dune buggy = Beach buggy, Sand rail
		*Go-kart = Kart, Go-cart
		Soapbox car = Soapbox, Soapbox racer, Soapbox derby car, Billy cart | unpowered
		Pedal car | unpowered
		*Bumper car = Dodgem
		Clown car
		*Monster truck
		*Hearse = Funeral car
		*Taxi = *Cab, Taxicab, Minicab, Black cab, Yellow cab
		Water taxi = River taxi | water
		Ground effect vehicle = Ekranoplan | fly? water?
		Air taxi = Flying taxi | fly
		*Flying car | fly
		*Golf cart = *Golf buggy, Golf car

		*Van = Delivery van, Panel van, Cargo van
		White van
		Minibus = Shuttle bus, Shuttle
		*Camper van = *Camper, Motor caravan
		*Motorhome = *Recreational vehicle, *~RV
		*Caravan = Travel trailer, Touring caravan, Camping trailer | unpowered two? animal?
		Static caravan = Trailer home, Mobile home | unpowered
		*Trailer | unpowered two?
		Horse box = Horse trailer, Horse float | unpowered? two?
		Fifth wheel = Fifth-wheel trailer | unpowered
		Boat trailer | unpowered two?
		Semi-trailer | unpowered
		Teardrop trailer | unpowered two?
		*Ice cream van = *Ice cream truck
		*Food truck = Burger van, Catering truck, Taco truck
		Bread van = Bread truck
		*Milk float = Milk truck, Milk cart | animal? unpowered?
		*Mail truck = Post van, Mail van, Postal van
		Moving van = Removal van, Moving truck, Removals van, Removal lorry, Pantechnicon
		*Bus = Omnibus, City bus
		*School bus
		*Double-decker bus = *Double-decker
		Single-decker bus = Single-decker
		*Coach = Motor coach, Tour bus | animal?
		Bendy bus = Articulated bus
		Open-top bus
		Trolleybus = Trackless trolley
		Party bus
		Night bus
		Charabanc | animal? unpowered?
		Jeepney
		Matatu
		Dollar van
		Playbus
		Mobile library = Bookmobile
		Airport bus

		*Truck = *Lorry, Heavy goods vehicle, ~HGV
		*Semi-trailer truck = *Articulated lorry, *Semi, Semi truck, Tractor-trailer, *Eighteen-wheeler, Artic, Big rig, 18-wheeler, Juggernaut
		Road train
		Tractor unit
		*Dump truck = *Tipper truck, Dumper truck, Tipper, Tipper lorry, Dumper
		*Garbage truck = *Bin lorry, *Dustcart, Refuse truck, Trash truck, Bin truck, Bin wagon, Rubbish truck, Recycling truck, Garbage lorry
		*Cement mixer = *Concrete mixer, Cement truck, Concrete mixer truck, Mixer truck
		Flatbed truck = Flatbed, Flatbed lorry
		Box truck = Box van, Luton van, Cube van
		*Tow truck = Breakdown truck, Recovery truck, Wrecker, Recovery vehicle
		*Tanker = Tank truck, Tanker truck, Petrol tanker, Fuel tanker, Fuel truck, Gas truck, Water truck | water?
		Refrigerated truck = Refrigerated van, Reefer
		Logging truck = Timber lorry, Log truck, Timber truck
		Coal truck = Coal lorry
		Haul truck = Mining truck
		Livestock truck = Cattle truck
		Car transporter = Car carrier, Transporter
		Low loader = Lowboy
		Delivery truck
		Crane truck = Lorry loader
		Bucket truck = Cherry picker, Aerial work platform
		Skip lorry = Skip loader, Skip truck
		*Snowplow = *Snowplough
		*Gritter = Salt truck, Gritting lorry
		*Street sweeper = Road sweeper
		*Ice resurfacer = Zamboni
		Kei truck

		*Ambulance
		Air ambulance = Medical helicopter | fly
		Water ambulance = Ambulance boat | water
		*Fire engine = *Fire truck, Fire appliance, Pumper
		Ladder truck = Hook and ladder, Turntable ladder
		Fireboat | water
		*Police car = Squad car, Patrol car, Cop car, Panda car, Cruiser, Police cruiser | water?
		Police van = Riot van, Paddy wagon, Black Maria, Prison van
		Police motorcycle = Police motorbike, Police bike | two
		Police helicopter | fly
		Police boat | water
		Unmarked car = Unmarked police car
		*Lifeboat | water unpowered?
		Rescue helicopter | fly

		*Tractor
		*Combine harvester = *Combine
		Harvester
		Hay baler = Baler | unpowered?
		Muck spreader = Manure spreader | unpowered? animal?
		*Bulldozer = Dozer
		*Digger = *Excavator
		Steam shovel = Power shovel
		Trencher
		Mini digger = Mini excavator
		*Backhoe = Backhoe loader, ~JCB
		Front loader = Wheel loader, Loader, Front-end loader, Loading shovel, Bucket loader
		Skid steer loader = Skid steer, Bobcat
		*Crane = Mobile crane
		Crawler crane
		*Forklift = *Forklift truck, Fork truck
		Telehandler
		*Steamroller = *Road roller, Roller
		Grader = Road grader, Motor grader
		Paver = Asphalt paver
		Scraper
		Pile driver
		Reach stacker
		Straddle carrier
		Pallet truck = Pallet jack | unpowered?
		*Ride-on lawn mower = *Riding mower, *Ride-on mower, Lawn tractor, Riding lawn mower, Sit-on mower
		Traction engine
		Steam wagon = Steam lorry
		Steam tractor
		Piste basher = Snow groomer, Snowcat
		Baggage tug = Baggage tractor
		Pushback tug
		Cane harvester

		*Quad bike = *Four-wheeler, *All-terrain vehicle, *~ATV, Quad
		Side-by-side = Utility task vehicle, ~UTV
		*Snowmobile = Ski-doo
		Swamp buggy
		Amphibious vehicle = Amphibious car | water
		Duck boat = Duck bus | water
		Three-wheeler = Three-wheeled car, Trike, Motorized tricycle, Motor tricycle | unpowered?
		*Mobility scooter
		*Wheelchair | unpowered?
		Electric wheelchair = Power chair, Powered wheelchair

		*Motorcycle = *Motorbike | two
		*Dirt bike = Motocross bike, Motocrosser, Trail bike | two
		Chopper | two? fly?
		Superbike | two
		Sportbike = Sports bike | two
		Racing motorcycle | two
		Touring motorcycle = Touring motorbike | two
		Adventure bike | two
		Cruiser motorcycle | two
		Cafe racer | two
		Trials bike | two
		Minibike = Pit bike, Mini moto, Pocket bike | two
		Electric motorcycle = Electric motorbike | two
		*Moped | two
		*Scooter | two unpowered?
		*Motor scooter = Motorized scooter, Motorised scooter | two
		*Electric scooter = E-scooter | two
		Kick scooter = Push scooter, Micro scooter | two unpowered
		*Sidecar = Motorcycle and sidecar, Motorcycle with sidecar, Sidecar motorcycle | unpowered?
		*Segway = Self-balancing scooter | two
		*Hoverboard | two fly?
		Electric skateboard

		*Bicycle = *Bike, Pushbike, Push bicycle, Pedal bike, Cycle | two unpowered
		*Mountain bike | two unpowered
		*Road bike = Racing bike, Racer | two unpowered
		*Electric bike = E-bike, Electric bicycle | two
		*Tandem = *Tandem bicycle, Tandem bike | two unpowered
		*Penny-farthing = High wheeler, Ordinary bicycle | two unpowered
		BMX bike = *~BMX | two unpowered
		Folding bike = Folding bicycle | two unpowered
		Balance bike | two unpowered
		Gravel bike | two unpowered
		Hybrid bike | two unpowered
		Touring bike | two? unpowered?
		Track bike | two unpowered
		Fixed-gear bike = Fixie, Fixed-gear bicycle | two unpowered
		Cyclocross bike | two unpowered
		City bike | two unpowered
		Beach cruiser = Cruiser bike | two unpowered
		Fat bike | two unpowered
		Cargo bike | two? unpowered?
		Dandy horse = Draisienne, Hobby horse | two unpowered
		Boneshaker = Velocipede | two unpowered
		Recumbent bike = Recumbent bicycle, Recumbent | two? unpowered
		Child's bike = Kid's bike | two unpowered
		Rental bike = Hire bike | two unpowered?
		*Tricycle = Tricyclette | unpowered
		*Unicycle | unpowered
		Monowheel | unpowered?
		Electric unicycle
		Velomobile | unpowered?
		Quadricycle | unpowered?
		Pedal kart | unpowered
		Bike trailer | two unpowered
		*Rickshaw = Pulled rickshaw, Jinrikisha | two? unpowered
		Cycle rickshaw = Pedicab, Bike taxi, Trishaw | unpowered
		*Tuk-tuk = Auto rickshaw
		*Skateboard | unpowered
		Longboard | unpowered water?
		*Snowboard | unpowered
		*Surfboard | water unpowered
		Bodyboard = Boogie board | water unpowered
		Windsurfer = Sailboard | water unpowered
		*Paddleboard = Stand-up paddleboard | water unpowered
		Wakeboard | water unpowered
		Pogo stick | unpowered
		Space hopper | unpowered

		*Wheelbarrow = Barrow | unpowered
		*Shopping cart = *Shopping trolley, Supermarket trolley | unpowered
		*Stroller = *Pushchair, Baby buggy | unpowered
		*Baby carriage = *Pram, Perambulator | unpowered
		Handcart = Pushcart | unpowered two?
		Hand truck = Sack truck, Dolly, Sack barrow | two unpowered
		Garden cart | unpowered two?
		Luggage cart = Luggage trolley, Baggage cart, Baggage trolley | unpowered
		*Sedan chair = Litter, Palanquin | unpowered
		Gurney = Stretcher | unpowered
		Invalid carriage
		Bath chair | unpowered
		Radio Flyer = Little red wagon, Toy wagon | unpowered

		*Carriage = *Horse-drawn carriage, *Horse and carriage | animal unpowered rails?
		*Cart = *Horse and cart, Horse cart | animal unpowered two?
		*Wagon = Horse-drawn wagon, Waggon | animal unpowered rails?
		*Chariot | animal unpowered two
		*Stagecoach = Stage | animal unpowered
		Gun carriage | animal unpowered
		Diligence | animal unpowered
		Tarantass | animal unpowered
		Carryall | animal unpowered
		Vis-à-vis | animal unpowered
		Mail coach | animal unpowered
		State coach = Golden coach, Royal coach | animal unpowered
		*Covered wagon = Prairie schooner | animal unpowered
		Conestoga wagon | animal unpowered
		Chuck wagon | animal unpowered
		*Horse and buggy = *Buggy | animal unpowered
		*Horse and trap = Pony and trap, Pony trap, Trap, Pony cart | animal unpowered two?
		*Ox cart = Bullock cart, Ox wagon | animal unpowered two?
		*Donkey cart | animal unpowered two?
		Goat cart | animal unpowered two?
		Dog cart | animal unpowered two
		Hansom cab = Hansom | animal unpowered two
		Hackney carriage = Hackney cab, Hackney coach | animal? unpowered?
		Brougham | animal unpowered
		Landau | animal unpowered
		Barouche | animal unpowered
		Phaeton | animal unpowered
		Surrey | animal unpowered
		Victoria | animal unpowered
		Clarence = Growler | animal unpowered
		Gig | animal unpowered two water?
		Curricle | animal unpowered two
		Chaise = Shay | animal unpowered two?
		Post chaise | animal unpowered
		Tilbury | animal unpowered two
		Sulky | animal unpowered two
		Governess cart | animal unpowered two
		Jaunting car | animal unpowered two
		Tonga = Tanga | animal unpowered two
		Droshky | animal unpowered
		Fiacre | animal unpowered
		Berlin | animal unpowered
		Calash | animal unpowered
		Wagonette | animal unpowered
		Buckboard | animal unpowered
		Brake | animal? unpowered?
		Hay wagon = Hay cart, Haywain, Wain | animal unpowered
		Hayride | animal? unpowered?
		Gypsy caravan = Vardo, Romany caravan, Gypsy wagon | animal unpowered
		Brewer's dray = Dray, Beer wagon | animal unpowered
		Tumbrel = Tumbril | animal unpowered two
		War wagon | animal unpowered
		Troika | animal unpowered
		Travois | animal unpowered
		*Horse-drawn tram = Horsecar, Horse tram | animal unpowered rails
		Horse bus = Horse-drawn omnibus | animal unpowered
		Horse-drawn hearse | animal unpowered
		Horse-drawn boat | animal water unpowered
		*Sleigh = One-horse open sleigh, Horse-drawn sleigh, Reindeer sleigh | animal unpowered
		*Dog sled = *Dog sleigh, Dog sledge, Husky sled | animal unpowered
		*Sled = *Sledge | unpowered animal?
		*Toboggan | unpowered
		*Bobsled = *Bobsleigh | unpowered
		Luge | unpowered
		Skeleton | unpowered
		Snow tube | unpowered
		Rocket sled | rails?
		Kicksled | unpowered
		Ice boat = Ice yacht | unpowered water?
		*Land yacht = Sand yacht | unpowered
		Kite buggy | unpowered

		*Train = *Railway train, Railroad train, Choo-choo | rails
		*Steam train | rails
		*Steam locomotive = *Steam engine | rails
		Tank engine | rails
		*Locomotive = Railway engine, Train engine | rails
		*Freight train = *Goods train, Cargo train | rails
		*Passenger train | rails
		*Bullet train = *High-speed train, Shinkansen | rails
		Express train = Express | rails
		Commuter train | rails
		Sleeper train = Night train, Sleeper | rails
		Electric train | rails
		Diesel train = Diesel locomotive | rails
		Double-decker train | rails
		*Subway train = *Tube train, *Subway, Underground train, Metro train, Metro, Tube | rails
		*Tram = *Streetcar, Tramcar, *Trolley, Trolley car | rails
		Light rail vehicle = Light rail train | rails
		*Monorail | rails
		Maglev = Maglev train | rails?
		Elevated train | rails
		Miniature train = Miniature railway | rails
		Mail train | rails
		Coal train | rails
		Hospital train | rails
		Royal train | rails
		Armored train = Armoured train | rails
		Rail bus | rails
		Railcar | rails
		*Handcar = Pump trolley, Pump car | rails unpowered
		Draisine | rails unpowered?
		*Funicular = Funicular railway, Cliff railway, Inclined railway | rails unpowered?
		Cog train = Rack railway, Cog railway | rails
		*Cable car = Aerial tramway | rails? unpowered?
		*Caboose = Brake van, Guard's van | rails unpowered
		*Railway carriage = *Train carriage, Passenger car, Railroad car, Train car | rails unpowered
		Boxcar | rails unpowered
		Railway wagon = Freight car, Goods wagon | rails unpowered
		Dining car = Restaurant car, Buffet car | rails unpowered
		Sleeping car | rails unpowered
		Tank car = Tank wagon | rails unpowered
		Flatcar | rails unpowered
		Hopper car | rails unpowered
		Coal tender | rails unpowered
		*Mine cart = Mine car | rails unpowered animal?
		Shunter = Switcher, Switch engine | rails
		Ghost train | rails
		Roller coaster = Roller coaster car | rails?
		Land train
		*Chairlift = *Ski lift | unpowered?

		*Airplane = *Plane, *Aeroplane, Aircraft, Fixed-wing aircraft | fly
		*Helicopter | fly
		*Jet = *Jet plane, Jet aircraft | fly
		*Private jet = Business jet, Executive jet | fly
		*Jumbo jet | fly
		*Airliner = *Passenger plane, Jet airliner, Jetliner, Passenger jet | fly
		*Fighter jet = *Fighter plane, *Fighter, Jet fighter, Fighter aircraft | fly
		*Bomber = Bomber plane | fly
		*Stealth bomber | fly
		Stealth fighter = Stealth plane, Stealth jet | fly
		Fighter-bomber | fly
		Dive bomber | fly
		Spy plane = Reconnaissance plane, Reconnaissance aircraft | fly
		Attack helicopter = Helicopter gunship, Gunship | fly
		Jump jet | fly
		Cargo plane = Freighter plane, Transport plane, Cargo aircraft | fly
		Tanker aircraft = Tanker plane | fly
		Warplane = Military aircraft, Combat aircraft | fly
		*Biplane | fly
		Triplane | fly
		Monoplane | fly
		*Seaplane = *Floatplane, Hydroplane | fly water
		Flying boat | fly water
		Light aircraft = Light plane | fly
		*Propeller plane = Prop plane | fly
		Turboprop | fly
		Crop duster = Crop sprayer | fly
		Ski plane | fly
		Bush plane | fly
		Water bomber = Firefighting plane, Air tanker | fly
		Stunt plane = Aerobatic plane | fly
		Supersonic jet = Supersonic plane | fly
		Flying wing | fly
		*Glider = Sailplane | fly unpowered
		*Hang glider | fly unpowered
		*Paraglider | fly unpowered
		Paramotor = Powered paraglider, Powered parachute | fly
		*Parachute | fly? unpowered
		Parasail | fly? unpowered water?
		Wingsuit | fly? unpowered
		*Microlight = *Ultralight, Ultralight aircraft | fly
		Autogyro = Gyrocopter, Gyroplane | fly
		Ornithopter | fly unpowered?
		Tiltrotor | fly
		*Hot air balloon = *Balloon, Gas balloon | fly unpowered
		*Airship = Dirigible, *Blimp | fly
		*Zeppelin | fly
		*Drone = Quadcopter, Unmanned aerial vehicle, ~UAV | fly
		*Jet pack = Rocket pack | fly
		Jet suit | fly
		Human-powered aircraft | fly unpowered

		*Rocket = Rocket ship, Space rocket | fly
		*Spaceship = *Spacecraft, Starship | fly
		*Space shuttle | fly
		Spaceplane | fly
		Space capsule = Capsule | fly?
		Lunar module = Moon lander, Lunar lander, Lander | fly?
		*Moon buggy = Lunar rover, Moon rover, Lunar roving vehicle
		*Mars rover = Rover, Space rover
		Escape pod | fly?
		Space probe = Probe | fly?
		*Satellite | fly?
		*Space station | fly?

		*Boat = Watercraft | water unpowered?
		*Ship = Vessel | water unpowered?
		*Submarine = *Sub | water
		*Nuclear submarine | water
		*U-boat | water
		Submersible = Mini-submarine, Mini sub | water
		Bathyscaphe | water
		Bathysphere = Diving bell | water unpowered
		*Cruise ship = Cruise liner | water
		*Ocean liner = *Liner | water
		*Ferry = *Ferryboat, Car ferry, Passenger ferry | water
		Train ferry | water
		*Yacht = Sailing yacht | water unpowered?
		Superyacht = Megayacht | water
		Motor yacht | water
		*Speedboat = Powerboat, Racing boat, Race boat | water
		*Motorboat | water
		*Sailboat = *Sailing boat | water unpowered?
		*Sailing ship | water unpowered
		*Rowboat = *Rowing boat, Rower | water unpowered
		*Canoe | water unpowered
		*Kayak | water unpowered
		Outrigger canoe = Outrigger | water unpowered
		Dugout canoe = Dugout, Log boat, Pirogue | water unpowered
		Waka | water unpowered
		War canoe | water unpowered
		*Raft | water unpowered
		Life raft | water unpowered?
		*Dinghy | water unpowered?
		*Rubber dinghy = Inflatable boat, Rubber boat, Inflatable, Inflatable dinghy | water unpowered?
		Rigid inflatable boat = ~RIB | water
		Sailing dinghy | water unpowered
		*Catamaran | water unpowered?
		Trimaran | water unpowered?
		*Gondola | water unpowered
		*Punt | water unpowered
		*Barge | water unpowered? animal?
		*Canal boat = *Narrowboat | water unpowered? animal?
		*Houseboat | water unpowered?
		*Tugboat = *Tug, Towboat | water
		*Fishing boat = Fishing vessel | water unpowered?
		*Trawler = Fishing trawler | water
		Whaler = Whaling ship, Whaleboat | water unpowered?
		Shrimp boat | water
		Lobster boat | water
		Factory ship | water
		*Steamboat = *Paddle steamer, *Steamship, Steamer | water
		Riverboat | water
		Showboat | water
		*Pedal boat = *Pedalo, *Paddle boat, Swan boat | water unpowered
		*Jet ski = Personal watercraft, Wave runner, Water scooter | water
		*Hovercraft | water
		Hydrofoil | water
		Jetboat | water
		Airboat = Swamp boat, Fan boat | water
		Pontoon boat = Pontoon | water
		Banana boat | water unpowered?
		Cabin cruiser | water
		Glass-bottom boat | water
		Tour boat = Pleasure boat, Sightseeing boat | water
		Dive boat | water
		Pilot boat | water
		Ski boat = Wakeboard boat | water
		Bass boat | water
		Sea kayak = Ocean kayak | water unpowered
		Faering | water unpowered
		Runabout | water unpowered?
		Lighter | water unpowered?
		Scow | water unpowered?
		Drifter | water unpowered?
		Sharpie | water unpowered?
		Dhoni | water unpowered?
		Widebeam | water
		Luxury yacht | water
		Swift boat | water
		Fast attack craft | water
		Electric boat | water
		Skiff | water unpowered?
		Johnboat | water unpowered?
		Tender = Launch | water unpowered?
		Dragon boat | water unpowered
		Coracle | water unpowered
		Currach | water unpowered?
		Reed boat | water unpowered
		*Longship = *Viking ship, Viking longship, Viking longboat | water unpowered
		Longboat | water unpowered
		Long-tail boat | water
		*Junk = Chinese junk | water unpowered?
		Sampan | water unpowered?
		Dhow | water unpowered?
		Felucca | water unpowered
		Proa | water unpowered
		Galley | water unpowered
		Bireme | water unpowered
		Quinquereme | water unpowered
		Trireme | water unpowered
		*Galleon | water unpowered
		Caravel | water unpowered
		Carrack | water unpowered
		Cog | water unpowered
		Clipper = Clipper ship, Tea clipper | water unpowered
		Schooner | water unpowered?
		Sloop | water unpowered?
		Ketch | water unpowered?
		Yawl | water unpowered?
		Cutter | water unpowered?
		Brig | water unpowered
		Brigantine | water unpowered
		Barque = Bark | water unpowered
		Windjammer | water unpowered
		Lugger | water unpowered?
		Man-of-war = Man-o'-war | water unpowered
		Ship of the line | water unpowered
		Tall ship | water unpowered?
		*Pirate ship | water unpowered?
		Fireship | water unpowered?
		Dory | water unpowered?
		Catboat | water unpowered?
		Fishing smack = Smack | water unpowered?
		Pinnace | water unpowered?
		Wherry | water unpowered?
		Xebec | water unpowered
		Knarr | water unpowered
		Water bike = Water bicycle | water unpowered?
		Umiak | water unpowered
		Racing shell = Racing eight, Scull | water unpowered
		White water raft | water unpowered
		Shikara | water unpowered
		Vaporetto = Water bus | water
		*Cargo ship = Freighter, Cargo boat | water
		*Container ship | water
		*Oil tanker = Supertanker | water
		Collier | water unpowered?
		Packet boat = Packet ship, Mail boat | water unpowered?
		Prison ship | water unpowered?
		Slave ship | water unpowered
		Royal yacht | water unpowered?
		Party boat | water
		Coast guard cutter = Coastguard boat | water
		Bulk carrier | water
		*Icebreaker | water
		Dredger | water
		Cable ship = Cable layer | water
		Hospital ship | water
		Research vessel = Research ship | water
		Training ship | water unpowered?
		Troopship | water
		*Warship = *Naval ship, Navy ship | water unpowered?
		*Battleship | water
		*Aircraft carrier | water
		*Destroyer | water
		*Frigate | water unpowered?
		Corvette | water unpowered?
		Battlecruiser | water
		Dreadnought | water
		Ironclad | water
		Gunboat | water
		Torpedo boat = Motor torpedo boat, PT boat | water
		*Patrol boat | water
		Missile boat | water
		*Minesweeper | water
		Minelayer | water
		Landing craft | water
		Lightship | water unpowered?
		Diver propulsion vehicle = Underwater scooter, Sea scooter | water

		*Tank = Battle tank, Army tank
		Light tank
		Armored personnel carrier = Armoured personnel carrier, Personnel carrier, ~APC
		Half-track
		Armored vehicle = Armoured vehicle, Military vehicle
		Carnival float = Parade float, Float | unpowered?
		Humvee
		Tank destroyer
		Self-propelled gun
		Staff car
		Army truck = Military truck
		Missile launcher
		*Popemobile
	`,
	wrong: [
		{ say: ["Ford", "Toyota", "BMW", "Mercedes", "Audi", "Volkswagen", "Ferrari", "Lamborghini", "Porsche", "Tesla", "Honda", "Nissan", "Volvo", "Kia", "Bentley", "Rolls Royce", "Fiat", "Chevrolet", "Land Rover", "Range Rover", "Mini", "Harley Davidson", "Vespa", "Hummer", "Winnebago"], why: "That's a make, not a kind of vehicle." },
		{ say: ["Concorde", "Boeing 747", "Boeing", "Airbus", "Spitfire", "Cessna", "Air Force One"], why: "That's a make or model of aircraft. Name the kind." },
		{ say: ["Titanic", "Mayflower", "Bismarck", "Queen Mary"], why: "That's one ship. Name the kind." },
		{ say: ["Orient Express", "Flying Scotsman", "Eurostar", "Amtrak"], why: "That's one train or train service. Name the kind." },
		{ say: ["Horse", "Donkey", "Camel", "Elephant", "Mule", "Ox"], why: "That's an animal, not a vehicle." },
		{ say: ["Roller skates", "Skates", "Rollerblades", "Ice skates", "Skis", "Heelys"], why: "You wear those." },
		{ say: ["Elevator", "Lift", "Escalator"], why: "That's part of a building." },
		{ say: ["Batmobile", "TARDIS", "Magic carpet", "Flying carpet", "Broomstick", "Time machine", "Flying saucer", "UFO", "Millennium Falcon", "Thomas the Tank Engine"], why: "That one is made up." },
		{ say: ["Exercise bike", "Rowing machine"], why: "That stays where it is." },
		{ say: ["Lawn mower", "Mower"], why: "Only the kind you ride is a vehicle." },
		{ say: ["Uber", "Lyft"], why: "That's a company that finds you a car." },
		{ say: ["Engine", "Wheel", "Wheels"], why: "That's only part of a vehicle." },
	],
});
