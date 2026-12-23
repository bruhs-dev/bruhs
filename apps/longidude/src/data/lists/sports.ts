import { list } from "../list.ts";

// "summer" counts sports with official medal events at any Summer Olympics from 1896 to 2024, as listed in the source.
// Sports that were only demonstrated there, that are due in 2028, or that are only in the Paralympics are marked "?".
export default list({
	id: "sports",
	one: "sport",
	source: [
		"https://en.wikipedia.org/wiki/List_of_sports",
		"https://en.wikipedia.org/wiki/Olympic_sports",
		"https://en.wikipedia.org/wiki/Athletics_at_the_Summer_Olympics",
		"https://en.wikipedia.org/wiki/Gymnastics_at_the_Summer_Olympics",
	],
	checked: "2026-12-22",
	facts: {
		ball: { ask: "sport played with a ball", miss: "That one isn't played with a ball." },
		summer: { ask: "sport that has been in the Summer Olympics", miss: "That one hasn't been in the Summer Olympics." },
		snow: { ask: "sport that takes place on snow or ice", miss: "That one doesn't take place on snow or ice." },
		water: { ask: "sport that takes place in or on water", miss: "That one doesn't take place in or on water." },
		fight: { ask: "sport where you fight an opponent", miss: "You don't fight anyone in that one." },
		racket: { ask: "sport played with a racket or a bat", miss: "That one isn't played with a racket or a bat." },
	},
	names: `
		*Football = *Soccer, Association football | ball summer
		*American football = Gridiron, Gridiron football | ball summer?
		Canadian football | ball
		Arena football | ball
		*Flag football | ball summer?
		Touch football | ball
		*Australian rules football = Aussie rules, Aussie rules football, Australian football, Footy, ~AFL | ball summer?
		Gaelic football | ball summer?
		International rules football | ball
		*Rugby = Rugby football | ball summer
		*Rugby union | ball summer
		*Rugby league | ball
		Rugby sevens = Sevens | ball summer
		Touch rugby | ball
		Tag rugby | ball
		Wheelchair rugby = Murderball, Quad rugby | ball summer?
		Beach rugby | ball
		Five-a-side football = Five-a-side, Five-a-side soccer | ball
		Futsal | ball
		Indoor soccer = Indoor football | ball
		Beach soccer = Beach football | ball
		Street football = Street soccer | ball
		Walking football | ball
		Freestyle football | ball
		Blind football = Blind soccer | ball summer?
		Footgolf | ball
		Football tennis = Futnet, Soccer tennis | ball
		Footvolley | ball
		Teqball | ball
		*Basketball | ball summer
		3x3 basketball = Three-on-three basketball | ball summer
		Streetball = Street basketball | ball
		Slamball | ball
		Wheelchair basketball | ball summer?
		Water basketball | ball water
		*Netball | ball
		Korfball | ball summer?
		*Handball = Team handball | ball summer
		Beach handball | ball
		Gaelic handball | ball
		*Volleyball | ball summer
		*Beach volleyball | ball summer
		Sitting volleyball | ball summer?
		Water volleyball | ball water
		Snow volleyball | ball snow
		Sepak takraw = Kick volleyball | ball
		Fistball | ball
		Throwball | ball
		Bossaball | ball
		Tchoukball | ball
		Kin-Ball | ball
		*Dodgeball | ball
		Kickball | ball
		Tetherball | ball
		Swingball | ball racket
		Four square | ball
		Wallball | ball
		Goalball | ball summer?
		Pushball | ball
		Motoball | ball
		Horseball | ball
		Quidditch = Quadball | ball
		Roundnet = Spikeball | ball
		*Baseball | ball summer racket
		*Softball | ball summer racket
		Tee-ball = T-ball | ball racket
		Wiffle ball | ball racket
		Stickball | ball racket?
		*Rounders | ball racket
		Stoolball | ball racket
		Pesapallo = Finnish baseball | ball summer? racket
		*Cricket | ball summer racket
		Indoor cricket | ball racket
		Beach cricket | ball racket
		French cricket | ball racket
		Blind cricket | ball racket
		Twenty20 = ~T20, Twenty20 cricket, T20 cricket | ball racket
		Test cricket | ball racket
		*Tennis = Lawn tennis | ball summer racket
		Wheelchair tennis | ball summer? racket
		Beach tennis | ball racket
		Soft tennis | ball racket
		Real tennis = Court tennis, Royal tennis, Jeu de paume | ball summer racket
		Paddle tennis | ball racket?
		Platform tennis | ball racket?
		*Table tennis = *Ping-pong | ball summer racket
		*Badminton | summer racket
		Ball badminton | ball racket
		Crossminton = Speedminton | racket
		*Squash | ball summer? racket
		Racquetball | ball racket
		Racketball = Squash 57 | ball racket
		Rackets = Racquets | ball summer racket
		*Pickleball | ball racket?
		Padel = Padel tennis | ball racket
		Racketlon | ball racket
		Basque pelota = Pelota | ball summer racket?
		Jai alai | ball summer? racket?
		Fives = Eton fives, Rugby fives | ball
		*Hockey | ball? summer snow?
		*Field hockey | ball summer
		Indoor hockey | ball
		*Ice hockey | summer snow
		Floor hockey | ball?
		Floorball = Unihockey | ball
		Street hockey = Ball hockey | ball?
		Roller hockey = Rink hockey | ball? summer?
		Inline hockey = Roller in-line hockey | ball?
		Unicycle hockey | ball?
		Pond hockey = Shinny | snow
		Para ice hockey = Sledge hockey, Sled hockey | snow
		Underwater hockey = Octopush | water
		Bandy | ball snow
		Broomball | ball snow
		Ringette | snow
		*Lacrosse | ball summer
		Box lacrosse = Indoor lacrosse | ball
		Hurling | ball summer?
		Camogie | ball
		Shinty | ball
		*Polo = Horse polo | ball summer
		*Water polo | ball summer water
		Canoe polo = Kayak polo | ball water
		Bike polo = Bicycle polo, Cycle polo | ball summer?
		Elephant polo | ball
		Snow polo | ball snow
		Polocrosse | ball
		*Golf | ball summer
		Mini golf = Crazy golf, Miniature golf, Putt-putt | ball
		Pitch and putt | ball
		Disc golf = Frisbee golf
		Speed golf | ball
		*Snooker | ball
		*Pool = Eight-ball, Pocket billiards | ball
		Nine-ball | ball
		*Billiards = English billiards | ball
		Carom billiards = Carom, Three-cushion billiards | ball
		*Bowling = Ten-pin bowling | ball summer?
		Duckpin bowling | ball
		Candlepin bowling | ball
		Skittles = Nine-pin bowling, Ninepins | ball
		Lawn bowls = *Bowls, Lawn bowling | ball?
		Boules | ball summer?
		Petanque | ball summer?
		Bocce = Bocce ball | ball
		Boccia | ball summer?
		*Croquet | ball summer
		Gateball | ball
		Roque | ball summer
		Marbles | ball?
		Table football = *Foosball, Table soccer | ball
		Subbuteo | ball
		Air hockey
		Shuffleboard
		*Darts
		Cornhole = Bean bag toss
		Horseshoes = Horseshoe pitching
		Quoits
		Kubb
		Molkky
		Conkers
		Axe throwing = Ax throwing
		Knife throwing
		Hacky sack = Footbag | ball?
		Shuttlecock kicking = Jianzi, Foot badminton
		*Frisbee = Flying disc
		Ultimate frisbee = Ultimate
		Juggling | ball?
		Kabaddi | summer? fight?
		Kho kho
		Chase tag = World Chase Tag, Tag
		Paddleball | ball racket
		Roller derby
		Paintball | ball? fight?
		Airsoft | fight?
		Laser tag | fight?
		Zorbing | ball?

		*Athletics = *Track and field | summer
		*Running | summer
		Jogging
		*Sprinting = Sprint | summer
		Middle-distance running | summer
		Long-distance running = Distance running | summer
		Cross-country running = *Cross country | summer
		*Marathon = Marathon running | summer
		*Half marathon
		Ultramarathon = Ultra running, Ultramarathon running
		Trail running
		Fell running = Hill running
		Mountain running
		Road running | summer?
		Relay race = *Relay, Relay racing, Relay running | summer
		*Hurdles = Hurdling | summer
		Steeplechase = Steeplechasing | summer
		Race walking = Speed walking | summer
		Walking = Power walking | summer?
		*Hiking = Rambling, Trekking, Hillwalking
		*Long jump = Long jumping | summer
		*High jump = High jumping | summer
		*Triple jump = Triple jumping, Hop skip and jump | summer
		*Pole vault = Pole vaulting | summer
		*Javelin = Javelin throw, Javelin throwing | summer
		*Discus = Discus throw, Discus throwing | summer
		*Hammer throw = Hammer, Hammer throwing | ball? summer
		*Shot put = Shot putting | ball? summer
		Caber toss = Tossing the caber, Caber tossing
		*Decathlon | summer
		*Heptathlon | summer
		*Pentathlon | summer
		Modern pentathlon | summer fight? water?
		*Triathlon = Ironman, Ironman triathlon | summer water?
		Duathlon
		Quadrathlon = Quadriathlon | water?
		Aquathlon | water?
		Swimrun | water?
		Winter triathlon | snow
		Wheelchair racing | summer?
		Orienteering
		Adventure racing | water?
		Obstacle course racing = Obstacle racing, ~OCR
		Parkour = Free running
		*Tug of war | summer

		*Gymnastics | summer
		Artistic gymnastics | summer
		*Rhythmic gymnastics | ball? summer
		Acrobatic gymnastics
		Aerobic gymnastics
		Trampolining = *Trampoline, Trampoline gymnastics, Trampolining gymnastics | summer
		Tumbling | summer
		Pommel horse | summer
		Balance beam = Beam | summer
		Parallel bars | summer
		Uneven bars = Asymmetric bars | summer
		Horizontal bar = High bar | summer
		Rope climbing | summer
		Acrobatics
		Aerobics
		Water aerobics = Aqua aerobics, Aquarobics | water
		*Cheerleading
		Baton twirling
		*Dancing = Dance
		Ballroom dancing = Dancesport, Ballroom, Ballroom dance
		*Breakdancing = Breaking, B-boying | summer
		Pole dancing = Pole sports, Pole dance
		Skipping = Jump rope, Rope skipping, Rope jumping
		Double Dutch
		*Yoga
		Calisthenics = Street workout
		CrossFit
		*Weightlifting = Olympic weightlifting | summer
		*Powerlifting
		*Bodybuilding
		Strongman = Strength athletics
		Arm wrestling | fight?
		Wood chopping = Lumberjacking
		Sport stacking = Cup stacking, Speed stacking

		*Boxing = Pugilism | summer fight
		Bare-knuckle boxing | fight
		Chess boxing | fight
		Shadow boxing
		*Kickboxing | fight
		Muay Thai = Thai boxing | fight
		Savate = French boxing | summer? fight
		Lethwei | fight
		*Wrestling | summer fight
		Greco-Roman wrestling | summer fight
		Freestyle wrestling | summer fight
		*Professional wrestling = Pro wrestling | fight
		Mud wrestling | fight
		*Sumo = *Sumo wrestling | summer? fight
		*Judo | summer fight
		*Karate | summer fight
		*Taekwondo | summer fight
		Jujitsu = Jiu-jitsu, Jujutsu | fight
		Brazilian jiu-jitsu = ~BJJ | fight
		*Mixed martial arts = Cage fighting, Ultimate fighting, ~MMA, ~UFC | fight
		*Martial arts | summer? fight
		*Kung fu | fight
		Wushu | summer? fight?
		*Tai chi | fight?
		Aikido | fight?
		Hapkido | fight
		Krav Maga | fight
		Kendo | summer? fight
		Kenjutsu | fight
		Ninjutsu | fight
		Iaido | fight?
		Capoeira | fight?
		Sambo | fight
		Grappling | fight
		Pankration | summer? fight
		Silat = Pencak silat | fight
		Kalaripayattu = Kalari | fight
		Eskrima = Arnis, Kali | fight
		Stick fighting | fight
		*Fencing | summer fight
		Foil = Foil fencing | summer fight
		Epee = Epee fencing | summer fight
		Sabre = Saber, Sabre fencing, Saber fencing | summer fight
		Wheelchair fencing | summer? fight
		Sword fighting = Swordsmanship | summer? fight
		Jousting | fight
		*Bullfighting | fight?

		*Swimming | summer water
		Backstroke | summer water
		Breaststroke | summer water
		Butterfly = Butterfly stroke | summer water
		Freestyle swimming = Front crawl | summer water
		Open water swimming = Marathon swimming, Wild swimming | summer water
		Ice swimming = Winter swimming | snow? water
		*Synchronized swimming = Synchronised swimming, *Artistic swimming, Synchro | summer water
		*Diving = Springboard diving, Platform diving | summer water
		Synchronized diving = Synchronised diving | summer water
		Cliff diving = Cliff jumping | water
		High diving | water
		*Scuba diving = Scuba | water
		Cave diving | water
		Ice diving | snow? water
		Freediving = Apnea | water
		Snorkeling = Snorkelling | water
		Bog snorkelling = Bog snorkeling | water
		Spearfishing | water
		Finswimming | water
		Underwater rugby | water ball
		Lifesaving = Lifeguarding, Surf lifesaving | summer? water
		*Surfing | summer water
		Bodyboarding = Boogie boarding | water
		Bodysurfing | water
		*Windsurfing | summer water
		Kitesurfing = Kiteboarding | summer water
		Wing foiling | water
		Wakeboarding | water
		Wakesurfing | water
		Skimboarding | water
		Kneeboarding | water
		Flyboarding | water
		Paddleboarding = Stand-up paddleboarding, ~SUP | water
		*Water skiing | summer? water
		Barefoot skiing = Barefoot water skiing | water
		*Rowing = Crew | summer water
		Sculling | summer water
		Coastal rowing | summer? water
		*Canoeing | summer water
		*Kayaking | summer water
		Sea kayaking | water
		Whitewater kayaking | summer? water
		Canoe slalom | summer water
		Canoe sprint = Sprint canoeing | summer water
		Outrigger canoeing | water
		Dragon boat racing = Dragon boating | water
		Rafting = Whitewater rafting | water
		*Sailing | summer water
		Yachting = Yacht racing | summer water
		Dinghy sailing = Dinghy racing | summer water
		Boat racing | summer? water
		Powerboat racing = Powerboating, Motorboat racing, Speedboat racing | summer water
		Hydroplane racing | water
		Jet skiing | water
		Tubing | snow? water
		Log rolling | water
		Parasailing | water?
		Canyoning = Canyoneering | water?
		Coasteering | water?
		*Fishing = *Angling | summer? water?
		Fly fishing | water?
		Sea fishing = Deep sea fishing | water?
		Ice fishing | snow water?

		*Skiing = Snow skiing | snow
		*Alpine skiing = Downhill skiing, Downhill | snow
		Cross-country skiing = Nordic skiing | snow
		Freestyle skiing | snow
		Backcountry skiing | snow
		Ski touring = Ski mountaineering, Skimo | snow
		Heliskiing | snow
		Speed skiing | snow
		Telemark skiing = Telemarking | snow
		*Ski jumping | snow
		Ski flying | snow
		Ski cross | snow
		Skijoring | snow
		Mogul skiing = Moguls | snow
		Aerial skiing | snow
		*Slalom | summer? snow water?
		Giant slalom | snow
		Super-G = Super giant slalom | snow
		Slopestyle | summer? snow
		Big air | snow
		Nordic combined | snow
		*Biathlon | snow
		Para-alpine skiing | snow
		Grass skiing
		Roller skiing
		*Snowboarding | snow
		Snowboard cross = Boardercross | snow
		Snowkiting = Kite skiing | snow
		Snowshoeing = Snowshoe running | snow
		Snowmobiling = Snowmobile racing | snow
		Snocross | snow
		Skibobbing = Ski biking, Snow biking | snow
		Yukigassen = Snowball fighting | snow fight?
		*Ice skating = Skating | summer? snow
		*Figure skating | summer snow
		Pair skating = Pairs skating | summer snow
		*Ice dancing = Ice dance | snow
		Synchronized skating = Synchronised skating | snow
		*Speed skating | snow
		Short track speed skating = Short track | snow
		*Bobsleigh = Bobsled, Bobsledding, Bobsleighing | snow
		*Luge | snow
		*Skeleton | snow
		Tobogganing = Toboggan | snow
		Sledding = Sledging | snow
		Dog sledding = Sled dog racing, Mushing, Dogsled racing | snow
		*Curling | snow
		Wheelchair curling | snow
		Ice stock sport = Bavarian curling | snow
		Ice yachting = Ice sailing, Iceboating | snow
		Ice climbing | snow
		Ice racing | snow
		Ice speedway | snow
		Ice cross downhill = Ice cross, Crashed Ice | snow
		Ice cricket | ball snow racket

		*Cycling = Bike racing, Bicycle racing, Cycle racing, Biking | summer
		Road cycling = Road bicycle racing | summer
		*Track cycling | summer
		Keirin | summer
		*Mountain biking = Mountain bike racing | summer
		BMX racing = ~BMX, Bicycle motocross | summer
		BMX freestyle = Freestyle BMX | summer
		Cyclo-cross
		Cycle speedway
		Gravel cycling = Gravel biking, Gravel racing
		Hand cycling | summer?
		Unicycling
		*Skateboarding | summer
		Longboarding
		Mountainboarding
		Sandboarding
		Street luge
		Scootering = Scooter riding
		*Roller skating | summer?
		Inline skating = Rollerblading, Inline speed skating
		*Motor racing = Auto racing, Car racing, Motorsport | summer?
		*Formula One = Formula 1, ~F1, Grand Prix racing
		Formula E
		IndyCar = Indy car racing
		Stock car racing = NASCAR
		Touring car racing
		Sports car racing
		Endurance racing
		*Rallying = Rally driving, Rally racing, Rally
		Rallycross
		Autocross
		Hillclimbing = Hill climb
		Karting = *Go-karting, Kart racing, Go-kart racing
		*Drag racing
		Drifting
		Banger racing
		Demolition derby
		Monster truck racing = Monster trucks
		Truck racing
		Off-road racing = Off-roading
		Dirt track racing
		Tractor pulling
		Lawn mower racing
		Street racing
		*Motorcycle racing = Motorbike racing, Superbike racing, MotoGP | summer?
		*Motocross
		Supercross
		Supermoto
		Enduro
		Speedway = Motorcycle speedway
		Sidecar racing
		Motorcycle trials = Trials riding
		Quad biking = ATV racing, Quad racing
		Soapbox racing = Soapbox derby
		Drone racing
		Air racing
		Aerobatics

		*Skydiving = Parachuting
		Indoor skydiving = Bodyflight
		BASE jumping
		Wingsuit flying
		*Bungee jumping = Bungee
		*Hang gliding
		*Paragliding
		Paramotoring = Powered paragliding
		Gliding | summer?
		Hot air ballooning = Ballooning | summer?
		Kite flying | summer?
		*Climbing = Sport climbing, Competition climbing | summer
		*Rock climbing | summer?
		Bouldering | summer
		Speed climbing | summer
		Lead climbing | summer
		Free climbing
		Free solo climbing = Free soloing, Free solo
		*Mountaineering = Mountain climbing, Alpinism | summer? snow?
		Abseiling = Rappelling
		Caving = Potholing, Spelunking
		Slacklining
		Tightrope walking

		*Archery | summer
		Kyudo | summer?
		*Shooting = Target shooting | summer
		Clay pigeon shooting = Clay shooting, Trap shooting, Skeet shooting, Skeet | summer
		Pistol shooting | summer
		Rifle shooting | summer
		*Hunting
		Fox hunting
		Falconry

		*Horse racing = Flat racing | summer?
		National Hunt racing = Jump racing
		Harness racing = Trotting
		Chariot racing | summer?
		*Horse riding = *Equestrian, Horseback riding, Equestrianism | summer
		*Dressage | summer
		*Show jumping | summer
		Eventing = Three-day eventing | summer
		Equestrian vaulting = Vaulting | summer
		Carriage driving | summer?
		Endurance riding
		Reining
		Gymkhana
		Tent pegging
		Buzkashi
		Hobby horsing
		*Rodeo
		Barrel racing
		Bull riding
		Bronc riding = Bronco riding, Bronco busting
		Steer wrestling = Bulldogging | fight?
		Calf roping = Tie-down roping
		Camel racing
		Greyhound racing = Dog racing
		Dog agility
		Flyball | ball
		Canicross
		Pigeon racing | summer?

		*Chess | summer?
		Bridge = Contract bridge
		Draughts = Checkers
		Esports = Competitive gaming, Video gaming, Gaming
		Cheese rolling
		Wife carrying
		Extreme ironing
		Thumb wrestling = Thumb war | fight?
		Catch wrestling | fight
		Slap fighting | fight
		Pillow fighting | fight
		Jeet Kune Do | fight
		Tang Soo Do | fight
		Kenpo = Kempo | fight
		Indoor rowing | water?
		Indoor cycling = Spinning, Spin
		Big wave surfing | water
		River surfing | water
		Underwater football | ball water
		Sprint kayaking = Kayak sprint | summer water
		Land sailing = Land yachting, Sand yachting
		Kite buggying
		Kite fighting | fight?
		Bass fishing | water?
		Coarse fishing | water?
		Geocaching
		Field archery | summer?
		Standing long jump | summer
		Standing high jump | summer
		Weight throw | summer
		Ski orienteering | snow
		Synchronized trampoline = Synchronised trampoline
	`,
	wrong: [
		{ say: ["Olympics", "Olympic Games", "Paralympics", "Winter Olympics", "Summer Olympics", "Commonwealth Games", "Highland Games"], why: "That's an event with many sports in it." },
		{ say: ["Super Bowl", "World Cup", "Wimbledon", "Tour de France", "World Series", "Grand National", "Ryder Cup"], why: "That's a competition, not a sport." },
		{ say: ["NBA", "NFL", "NHL", "MLB", "Premier League"], why: "That's a league, not a sport." },
		{ say: ["Poker"], why: "Poker is a card game." },
	],
});
